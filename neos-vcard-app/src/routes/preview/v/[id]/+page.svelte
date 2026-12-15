<script lang="ts">
	// The visitor page: what someone who is not signed in sees after tapping a card, scanning a QR or a
	// bump. A bar that stays at the top (the logo, and Get your own, which opens the landing page in a new
	// tab), the person's public profile as Preview shows it, and a bottom bar: Save contact (a contact
	// file the phone adds to its contacts) and Share. id: a sample person or one of the user's profiles;
	// anything else opens login. Signed in, Home (the app has its own views).
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowRight01Icon, Share08Icon, UserAdd01Icon } from '@hugeicons/core-free-icons';
	import Logo from '#lib/Logo.svelte';
	import ProfilePreview from '#lib/ProfilePreview.svelte';
	import { personById, profileOf } from '#lib/bump.svelte.js';
	import { t } from '#lib/i18n.svelte.js';
	import { href, short } from '#lib/links.js';
	import { store } from '#lib/profile.svelte.js';
	import { session } from '#lib/session.svelte.js';
	import { downloadVcard } from '#lib/vcard.js';

	const LANDING = 'https://neos-vcard.vercel.app';

	let { data } = $props();
	const mine = $derived(store.profiles.find((x) => x.id === data.id));
	const person = $derived(mine ? undefined : personById(data.id));
	const p = $derived(mine ?? (person && profileOf(person)));
	let note = $state('');

	// Get your own: outlined at first; at 3s a glowing line traces its border, then it fills (primary) with
	// a glow ring that comes back every 8s. Reduced motion: it just fills at 3s.
	let cta = $state<'quiet' | 'trace' | 'lit'>('quiet');
	onMount(() => {
		const still = document.documentElement.classList.contains('reduced') || matchMedia('(prefers-reduced-motion: reduce)').matches;
		const timers = [setTimeout(() => (cta = still ? 'lit' : 'trace'), 3000)];
		if (!still) timers.push(setTimeout(() => (cta = 'lit'), 4200));
		return () => timers.forEach(clearTimeout);
	});

	$effect(() => {
		if (!session.ready) return;
		if (session.signedIn) goto('/preview', { replaceState: true });
		else if (!p) goto('/preview/login', { replaceState: true });
	});

	function flash(text: string) {
		note = text;
		setTimeout(() => (note = ''), 3000);
	}
	function save() {
		if (!p) return;
		downloadVcard(p);
		flash(t('vis_saved'));
	}
	// Name, occupation and every way to reach them, one per line (as PersonProfile shares)
	async function share() {
		if (!p) return;
		const lines = [p.name, p.occupation, p.phone, p.email, ...p.links.map((l) => short(href(l.kind, l.value)))].filter(Boolean);
		const shared = { title: t('share_title').replace('{name}', p.name), text: lines.join('\n') };
		if (navigator.canShare?.(shared)) return navigator.share(shared).catch(() => {});
		try {
			await navigator.clipboard.writeText(shared.text);
			flash(t('details_copied'));
		} catch {
			flash(t('copy_details_failed'));
		}
	}
</script>

<svelte:head><title>{p ? `${p.name} · V Card` : 'V Card'}</title></svelte:head>

{#if p && !session.signedIn}
	<header class="sticky top-0 z-20 border-b border-line bg-ground pt-[env(safe-area-inset-top)]">
		<div class="vc-frame flex h-(--layout-nav-h) items-center justify-between gap-3">
			<Logo label="V Card" class="h-6 w-auto shrink-0" />
			<a href={LANDING} target="_blank" rel="noopener" class="vc-btn {cta === 'lit' ? 'vc-btn--primary cta-glow' : 'vc-btn--secondary'} relative h-10 shrink-0 px-4">
				{#if cta === 'trace'}
					<svg aria-hidden="true" class="trace pointer-events-none absolute inset-0 size-full overflow-visible"><rect width="100%" height="100%" pathLength="1" /></svg>
				{/if}
				{t('vis_get_own')}
				<HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={1.5} />
			</a>
		</div>
	</header>

	<main class="vc-frame flex flex-col items-center pt-6 pb-[calc(69px+env(safe-area-inset-bottom)+32px)]">
		<div class="w-full max-w-[720px]">
			{#if mine}
				<ProfilePreview p={mine} face={mine.face} />
			{:else if person}
				<ProfilePreview {p} face={person.face} finish={person.finish} texture={person.texture} />
			{/if}
		</div>
	</main>

	<div class="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ground pb-[env(safe-area-inset-bottom)]">
		<p aria-live="polite" class="caption text-center text-ink-muted empty:hidden {note ? 'pt-2' : ''}">{note}</p>
		<div class="vc-frame grid grid-cols-2 gap-2 py-3 nav:flex nav:justify-center">
			<button type="button" onclick={save} class="vc-btn vc-btn--primary w-full nav:w-auto">
				<HugeiconsIcon icon={UserAdd01Icon} size={20} strokeWidth={1.5} />
				{t('vis_save')}
			</button>
			<button type="button" onclick={share} class="vc-btn vc-btn--secondary w-full nav:w-auto">
				<HugeiconsIcon icon={Share08Icon} size={20} strokeWidth={1.5} />
				{t('share')}
			</button>
		</div>
	</div>
{/if}

<style>
	/* The line drawing itself once round the button's border, glowing */
	.trace rect {
		fill: none;
		stroke: var(--brand);
		stroke-width: 2;
		rx: var(--radius-sm);
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
		filter: drop-shadow(0 0 4px var(--brand));
		animation: trace 1.2s var(--ease-out) forwards;
	}
	@keyframes trace {
		to {
			stroke-dashoffset: 0;
		}
	}
	/* A soft glow ring as it fills, then again every 8s */
	.cta-glow {
		animation: cta-glow 8s var(--ease-out) infinite;
	}
	@keyframes cta-glow {
		0% {
			box-shadow: 0 0 0 0 color-mix(in srgb, var(--brand) 45%, transparent);
		}
		12% {
			box-shadow: 0 0 0 12px transparent;
		}
		100% {
			box-shadow: 0 0 0 12px transparent;
		}
	}
	:global(html.reduced) .cta-glow {
		animation: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.cta-glow {
			animation: none;
		}
	}
</style>
