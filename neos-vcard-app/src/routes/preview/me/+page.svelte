<script lang="ts">
	// Me: the user's profile, with Edit profile and Preview beside the photo. Preview shows the stranger's view with a
	// bar fixed to the bottom (Edit profile, Close) in place of the app's bottom navigation. Settings is
	// the gear in the top bar. The name is the profile switcher; New profile there opens the editor on
	// a new profile (creating) instead of the active one. Picking an inactive profile there opens it here
	// (viewing) with its own Edit and Preview, no bottom navigation, and a bar fixed to the bottom with
	// Set active and Back. Adding a gear with a new profile lands here with pairing.draft: the editor opens
	// on it, and on close the gear is added, tied to the new profile when saved, else on the default one.
	import { onMount, tick } from 'svelte';
	import { goto } from '$app/navigation';
	import { addGear, pairing } from '#lib/gear.svelte.js';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Edit02Icon, Tick02Icon, ViewIcon } from '@hugeicons/core-free-icons';
	import ProfileEditor from '#lib/ProfileEditor.svelte';
	import ProfileSwitcher from '#lib/ProfileSwitcher.svelte';
	import ProfilePreview from '#lib/ProfilePreview.svelte';
	import ProfileView from '#lib/ProfileView.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { setActive, viewing, type Mine } from '#lib/profile.svelte.js';
	import { ui } from '#lib/ui.svelte.js';

	type Mode = 'view' | 'edit' | 'preview';
	let mode = $state<Mode>('view');
	let addLink = $state(false); // editor opens with a new link ready (from Add link on the profile)
	let creating = $state<Mine>();
	let editBtn = $state<HTMLButtonElement>();
	let previewBtn = $state<HTMLButtonElement>();

	// The layout hides the bottom navigation while previewing, editing or looking at an inactive profile
	// (which has its own bar); cleared when leaving the page too, along with the inactive profile
	$effect(() => {
		ui.previewing = mode === 'preview';
		ui.editing = mode === 'edit' || !!viewing.id;
		return () => {
			ui.previewing = false;
			ui.editing = false;
		};
	});
	$effect(() => () => (viewing.id = ''));

	async function back(to: HTMLButtonElement | undefined) {
		mode = 'view';
		await tick();
		to?.focus();
	}
	function edit(withNewLink = false, draft?: Mine) {
		addLink = withNewLink;
		creating = draft;
		mode = 'edit';
		scrollTo(0, 0);
	}
	const textBtn =
		'label inline-flex h-11 items-center gap-1.5 rounded-sm px-2 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink';

	let pairedTo = '';
	onMount(() => {
		if (pairing.draft) edit(false, pairing.draft);
		pairing.draft = null;
	});
	function closeEditor() {
		const g = pairing.pending;
		if (!g) return back(editBtn);
		addGear(g.code, g.product, pairedTo || 'active');
		pairing.defaulted = !pairedTo;
		pairing.pending = null;
		pairedTo = '';
		mode = 'view';
		goto('/preview/gears');
	}

	function preview() {
		mode = 'preview';
		scrollTo(0, 0);
	}
	// Open an inactive profile here, or go back to the active one (p undefined)
	function open(p?: Mine) {
		viewing.id = p?.id ?? '';
		mode = 'view';
		scrollTo(0, 0);
	}
	function activate() {
		setActive(viewing.id);
		open();
	}
</script>

<!-- Beside the photo, under the cover: icon and text, no button box -->
{#snippet actions()}
	<button bind:this={editBtn} type="button" onclick={() => edit()} class={textBtn}>
		<HugeiconsIcon icon={Edit02Icon} size={20} strokeWidth={1.5} />
		<!-- Short on phones so both actions fit beside the photo -->
		<span class="nav:hidden">{t('edit')}</span><span class="hidden nav:inline">{t('edit_profile')}</span>
	</button>
	<button bind:this={previewBtn} type="button" onclick={() => preview()} class={textBtn}>
		<HugeiconsIcon icon={ViewIcon} size={20} strokeWidth={1.5} />
		{t('preview')}
	</button>
{/snippet}

{#snippet title()}<ProfileSwitcher onnew={(draft) => edit(false, draft)} onpeek={open} />{/snippet}

<svelte:window onkeydown={(e) => mode === 'preview' && e.key === 'Escape' && back(previewBtn)} />

<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))] flex-col items-center py-8">
	<div class="flex w-full max-w-[720px] flex-col gap-6">
		{#if mode === 'edit'}
			{#key creating}<ProfileEditor {addLink} {creating} onsaved={(id) => (pairedTo = id)} onclose={closeEditor} />{/key}
		{:else if mode === 'preview'}
			<ProfilePreview />
		{:else}
			<ProfileView audience="owner" onaddlink={() => edit(true)} {actions} {title} />
		{/if}
	</div>
</section>

{#if mode === 'preview'}
	<!-- Fixed to the bottom in place of the app's bottom navigation, above the home indicator -->
	<div class="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ground pb-[env(safe-area-inset-bottom)]">
		<div class="vc-frame grid grid-cols-2 gap-2 py-3 nav:flex nav:justify-center">
			<button type="button" onclick={() => edit()} class="vc-btn vc-btn--primary w-full nav:w-auto">
				<HugeiconsIcon icon={Edit02Icon} size={20} strokeWidth={1.5} />
				{t('edit_profile')}
			</button>
			<button type="button" onclick={() => back(previewBtn)} class="vc-btn vc-btn--secondary w-full nav:w-auto">{t('close')}</button>
		</div>
	</div>
{:else if mode === 'view' && viewing.id}
	<!-- An inactive profile: make it the one strangers see, or go back to the active one -->
	<div class="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ground pb-[env(safe-area-inset-bottom)]">
		<div class="vc-frame grid grid-cols-2 gap-2 py-3 nav:flex nav:justify-center">
			<button type="button" onclick={activate} class="vc-btn vc-btn--primary w-full nav:w-auto">
				<HugeiconsIcon icon={Tick02Icon} size={20} strokeWidth={1.5} />
				{t('make_active')}
			</button>
			<button type="button" onclick={() => open()} class="vc-btn vc-btn--secondary w-full nav:w-auto">{t('back')}</button>
		</div>
	</div>
{/if}
