<script lang="ts">
	// QR page: always opens on My QR. Phones (under 760px) also get a Scan tab that switches to camera
	// mode and a Bump tab that teaches bumping phones to swap V Cards (Try it opens the bump sheet);
	// PC shows My QR only and never starts the camera.
	import { onMount } from 'svelte';
	import { encode } from 'uqr';
	import BumpDemo from '#lib/BumpDemo.svelte';
	import Ready from '#lib/Ready.svelte';
	import Skeleton from '#lib/Skeleton.svelte';
	import QrScanner from '#lib/QrScanner.svelte';
	import { startBump } from '#lib/bump.svelte.js';
	import { t } from '#lib/i18n.svelte.js';
	import { active, profileUrl } from '#lib/profile.svelte.js';

	// My QR shares the active profile
	const me = $derived(active());
	const qr = $derived(encode(profileUrl(me), { ecc: 'M', border: 0 }));
	// Dark modules as one path of 1x1 squares
	const modules = $derived(qr.data.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : ''))).join(''));

	type Tab = 'my' | 'scan' | 'bump';
	const ORDER: Tab[] = ['my', 'scan', 'bump'];
	let tab = $state<Tab>('my');
	const tabs = $derived<[Tab, string][]>([
		['my', t('nav_my_qr')],
		['scan', t('qr_scan')],
		['bump', t('bump_tab')]
	]);

	function onKey(e: KeyboardEvent) {
		if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
		const step = e.key === 'ArrowRight' ? 1 : ORDER.length - 1;
		tab = ORDER[(ORDER.indexOf(tab) + step) % ORDER.length];
		document.getElementById(`tab-${tab}`)?.focus();
	}

	// Growing to PC width closes the scanner (which stops the camera)
	onMount(() => {
		const pc = matchMedia('(width >= 760px)');
		const reset = () => pc.matches && (tab = 'my');
		pc.addEventListener('change', reset);
		return () => pc.removeEventListener('change', reset);
	});
</script>

<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))] flex-col items-center gap-8 py-8 max-nav:pt-0">
	<!-- svelte-ignore a11y_interactive_supports_focus -->
	<div role="tablist" tabindex="-1" aria-label={t('nav_qr')} onkeydown={onKey} class="flex w-full max-w-[400px] gap-0.5 rounded-sm border border-line p-0.5 nav:hidden max-nav:w-auto max-nav:max-w-none max-nav:self-stretch max-nav:-mx-(--layout-gutter) max-nav:rounded-none max-nav:border-x-0 max-nav:border-t-0">
		{#each tabs as [id, label] (id)}
			<button
				type="button"
				role="tab"
				id="tab-{id}"
				aria-selected={tab === id}
				aria-controls="panel-{id}"
				tabindex={tab === id ? 0 : -1}
				onclick={() => (tab = id)}
				class="label h-10 flex-1 rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink aria-selected:bg-brand-tint aria-selected:text-brand-ink"
			>
				{label}
			</button>
		{/each}
	</div>

	{#if tab === 'my'}
		<div id="panel-my" role="tabpanel" aria-labelledby="tab-my" class="my-auto flex flex-col items-center gap-5 text-center">
			<!-- Always dark on light so any camera can read it, whatever the app theme -->
			<div data-theme="white" class="rounded-md bg-ground p-5 shadow-float">
				{#snippet qrSkeleton()}<Skeleton w="min(64vw,260px)" ratio="1" />{/snippet}
				<Ready skeleton={qrSkeleton}>
				<svg
					role="img"
					aria-label={t('qr_label').replace('{name}', me.name)}
					viewBox="0 0 {qr.size} {qr.size}"
					shape-rendering="crispEdges"
					class="block size-[min(64vw,260px)]"
				>
					<path d={modules} fill="var(--ink)" />
				</svg>
				</Ready>
			</div>
			<div>
				<p class="heading-sm">{me.name}</p>
				<p class="body-sm text-ink-muted">{me.occupation}</p>
			</div>
			<p class="body-sm max-w-[320px] text-ink-muted">{t('qr_hint')}</p>
		</div>
	{:else if tab === 'scan'}
		<div id="panel-scan" role="tabpanel" aria-labelledby="tab-scan" class="w-full max-w-[400px] nav:hidden">
			<QrScanner />
		</div>
	{:else}
		<!-- Fits between the bars without scrolling: page height minus the section padding, tab list and gap -->
		<div
			id="panel-bump"
			role="tabpanel"
			aria-labelledby="tab-bump"
			class="flex h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h)-138px)] min-h-[360px] w-full max-w-[400px] flex-col items-center gap-3 text-center nav:hidden"
		>
			<h1 class="heading-lg">{t('bump_title')}</h1>
			<p class="body-sm max-w-[300px] text-ink-muted">{t('bump_line')}</p>
			<!-- Try it sits inside the stage, so the stage (and the phones in it) gets the full height -->
			<div class="relative min-h-0 w-full flex-1">
				{#snippet stageSkeleton()}<Skeleton h="100%" class="rounded-lg" />{/snippet}
				<Ready skeleton={stageSkeleton}><BumpDemo /></Ready>
				<div data-theme="black" class="absolute inset-x-0 bottom-4 flex justify-center">
					<button type="button" onclick={startBump} class="vc-btn vc-btn--primary">{t('try_it')}</button>
				</div>
			</div>
		</div>
	{/if}
</section>
