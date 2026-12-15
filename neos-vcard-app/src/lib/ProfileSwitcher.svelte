<script lang="ts">
	// The profile's name on Me as a switcher: name and chevron (the profile type sits by the occupation). It opens the
	// user's profiles (a bottom sheet under 760px, a dropdown under the name from 760px): picking another
	// profile opens it on Me (onpeek) to look at, edit or preview before Set active, and picking the
	// active one goes back to it; rename or delete one (delete asks first; the last profile has no delete), or start a new
	// profile, empty or as a copy, while under the limit. onnew gets the new profile to fill in. Native
	// popover: Escape and a tap outside close it, and focus goes back to the name. Each row also says
	// whether that profile is offered to people who save the user (Public) or not (Hidden); tap to flip.
	import { tick } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon, ArrowLeft01Icon, Copy01Icon, Delete02Icon, FileAddIcon, Globe02Icon, PencilEdit02Icon, PlusSignIcon, Tick02Icon, ViewOffSlashIcon } from '@hugeicons/core-free-icons';
	import { faceStyle } from '#lib/faces.js';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { MAX_PROFILES } from '#lib/profile-rules.js';
	import { deleteCv } from '#lib/cv.svelte.js';
	import { deleteProfile, draftProfile, profile, renameProfile, setVisibility, store, type Mine } from '#lib/profile.svelte.js';

	let { onnew, onpeek }: { onnew: (draft: Mine) => void; onpeek: (p?: Mine) => void } = $props();

	type View = { at: 'list' } | { at: 'new' } | { at: 'rename'; p: Mine } | { at: 'delete'; p: Mine };
	let view = $state<View>({ at: 'list' });
	let label = $state('');
	let menu = $state<HTMLDivElement>();
	let trigger = $state<HTMLButtonElement>();

	const full = $derived(store.profiles.length >= MAX_PROFILES);
	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const close = () => menu?.hidePopover();

	async function go(v: View) {
		view = v;
		if (v.at === 'rename') label = v.p.label;
		await tick();
		menu?.querySelector<HTMLElement>('[data-first]')?.focus();
	}
	function pick(p: Mine) {
		close();
		onpeek(p.id === store.activeId ? undefined : p);
	}
	function start(from?: Mine) {
		close();
		onnew(draftProfile(from));
	}

	const row =
		'flex min-h-14 w-full items-center gap-3 px-4 py-2.5 text-left transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken';
	const iconBtn =
		'grid size-11 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink';
	const field =
		'h-11 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
</script>

<h1 class="heading-lg">
	<button
		bind:this={trigger}
		type="button"
		popovertarget="profile-switcher"
		aria-label="{profile.name}, {profile.label}. {t('switch_profile')}"
		class="-ml-1 inline-flex max-w-full items-center gap-2 rounded-sm px-1 text-left transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-brand-ink"
	>
		<span class="truncate">{profile.name}</span>
		<span class="grid shrink-0 text-ink-muted"><HugeiconsIcon icon={ArrowDown01Icon} size={20} strokeWidth={1.5} /></span>
	</button>
</h1>

<!-- Bottom sheet on phones; from 760px a dropdown placed under the name when it opens -->
<div
	bind:this={menu}
	id="profile-switcher"
	popover
	onbeforetoggle={(e) => {
		if (e.newState !== 'open' || !menu) return;
		view = { at: 'list' };
		const r = trigger?.getBoundingClientRect();
		const pc = matchMedia('(width >= 760px)').matches;
		Object.assign(menu.style, pc && r ? { top: `${r.bottom + 8}px`, left: `${r.left}px` } : { top: '', left: '' });
	}}
	class="m-0 w-full flex-col overflow-hidden border-line bg-surface-card p-0 text-ink shadow-float backdrop:bg-ink/40 open:flex max-nav:inset-x-0 max-nav:top-auto max-nav:bottom-0 max-nav:max-w-none max-nav:rounded-t-lg max-nav:border-t max-nav:pb-[env(safe-area-inset-bottom)] nav:inset-auto nav:w-[360px] nav:rounded-md nav:border nav:backdrop:bg-transparent"
>
	{#if view.at === 'list'}
		<h2 class="label border-b border-line px-4 py-3">{t('profiles')}</h2>
		<ul class="divide-y divide-line">
			{#each store.profiles as p, i (p.id)}
				{@const on = p.id === store.activeId}
				{@const pub = p.visibility === 'public'}
				<li class="flex items-center pr-2">
					<button type="button" onclick={() => pick(p)} aria-current={on ? 'true' : undefined} data-first={i === 0 ? '' : undefined} class="{row} min-w-0 flex-1">
						<span aria-hidden="true" class="block size-10 shrink-0 rounded-full" style={faceStyle(p.face)}></span>
						<span class="flex min-w-0 flex-1 flex-col">
							<span class="label truncate">{p.label}</span>
							<span class="caption truncate text-ink-muted">{p.name} · {p.occupation}</span>
						</span>
						{#if on}
							<span class="caption flex shrink-0 items-center gap-1 text-brand-ink">
								<HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2} />
								<!-- Just the tick on phones, so the name keeps its room -->
								<span class="max-nav:sr-only">{t('profile_active')}</span>
							</span>
						{/if}
					</button>
					<button
						type="button"
						aria-pressed={pub}
						aria-label={t('offer_profile').replace('{name}', p.label)}
						title={t('offer_profile_hint')}
						onclick={() => setVisibility(p.id, pub ? 'hidden' : 'public')}
						class="caption flex h-7 w-[84px] shrink-0 items-center gap-1 rounded-sm border border-line px-1.5 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-line-control hover:text-ink"
					>
						<HugeiconsIcon icon={pub ? Globe02Icon : ViewOffSlashIcon} size={14} strokeWidth={1.5} />
						<span class="truncate">{t(pub ? 'vis_public' : 'vis_hidden')}</span>
					</button>
					<button type="button" onclick={() => go({ at: 'rename', p })} aria-label={t('rename_profile').replace('{name}', p.label)} class={iconBtn}>
						<HugeiconsIcon icon={PencilEdit02Icon} size={20} strokeWidth={1.5} />
					</button>
					{#if store.profiles.length > 1}
						<button type="button" onclick={() => go({ at: 'delete', p })} aria-label={t('delete_profile').replace('{name}', p.label)} class={iconBtn}>
							<HugeiconsIcon icon={Delete02Icon} size={20} strokeWidth={1.5} />
						</button>
					{/if}
				</li>
			{/each}
		</ul>
		<div class="border-t border-line p-2">
			{#if full}
				<p class="body-sm px-2 py-2 text-ink-muted">{t('profile_limit').replace('{n}', num(MAX_PROFILES))}</p>
			{:else}
				<button type="button" onclick={() => go({ at: 'new' })} class="label flex h-11 w-full items-center gap-2 rounded-sm px-2 text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-brand-tint">
					<HugeiconsIcon icon={PlusSignIcon} size={20} strokeWidth={1.5} />
					{t('new_profile')}
				</button>
			{/if}
		</div>
	{:else}
		<div class="flex items-center gap-1 border-b border-line px-2 py-1.5">
			<button type="button" onclick={() => go({ at: 'list' })} aria-label={t('back')} class={iconBtn}>
				<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			</button>
			<h2 class="label">
				{view.at === 'new' ? t('new_profile') : view.at === 'rename' ? t('rename') : t('delete_profile_q').replace('{name}', view.p.label)}
			</h2>
		</div>

		{#if view.at === 'new'}
			<p class="body-sm px-4 pt-3 text-ink-muted">{t('new_profile_how')}</p>
			<ul class="divide-y divide-line">
				<li>
					<button type="button" onclick={() => start()} data-first class={row}>
						<span aria-hidden="true" class="grid size-10 shrink-0 place-items-center rounded-sm bg-surface-sunken text-ink-muted">
							<HugeiconsIcon icon={FileAddIcon} size={20} strokeWidth={1.5} />
						</span>
						<span class="flex min-w-0 flex-col">
							<span class="label">{t('start_empty')}</span>
							<span class="caption text-ink-muted">{t('start_empty_hint')}</span>
						</span>
					</button>
				</li>
				{#each store.profiles as p (p.id)}
					<li>
						<button type="button" onclick={() => start(p)} class={row}>
							<span aria-hidden="true" class="grid size-10 shrink-0 place-items-center rounded-sm bg-surface-sunken text-ink-muted">
								<HugeiconsIcon icon={Copy01Icon} size={20} strokeWidth={1.5} />
							</span>
							<span class="flex min-w-0 flex-col">
								<span class="label truncate">{t('copy_profile').replace('{name}', p.label)}</span>
								<span class="caption text-ink-muted">{t('copy_profile_hint')}</span>
							</span>
						</button>
					</li>
				{/each}
			</ul>
		{:else if view.at === 'rename'}
			{@const p = view.p}
			<form
				onsubmit={(e) => {
					e.preventDefault();
					renameProfile(p.id, label);
					go({ at: 'list' });
				}}
				class="flex flex-col gap-4 p-4"
			>
				<div class="flex flex-col gap-2">
					<label for="profile-label" class="caption text-ink-muted">{t('profile_type')}</label>
					<input id="profile-label" bind:value={label} data-first maxlength="24" autocomplete="off" class={field} />
				</div>
				<div class="flex justify-end gap-2">
					<button type="button" onclick={() => go({ at: 'list' })} class="vc-btn vc-btn--secondary">{t('cancel')}</button>
					<button type="submit" disabled={!label.trim()} class="vc-btn vc-btn--primary">{t('save')}</button>
				</div>
			</form>
		{:else}
			{@const p = view.p}
			<div class="flex flex-col gap-4 p-4">
				<p class="body-sm text-ink-muted">{t('delete_profile_body')}</p>
				<div class="flex justify-end gap-2">
					<button type="button" onclick={() => go({ at: 'list' })} data-first class="vc-btn vc-btn--secondary">{t('cancel')}</button>
					<button
						type="button"
						onclick={() => {
							if (deleteProfile(p.id)) deleteCv(p.id); // its CV goes with it
							go({ at: 'list' });
						}}
						class="vc-btn bg-critical text-ground hover:opacity-90"
					>
						{t('delete')}
					</button>
				</div>
			</div>
		{/if}
	{/if}
</div>
