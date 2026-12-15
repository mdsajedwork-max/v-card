<script lang="ts">
	// The Shop tab's hero: a black stage holding two animated slides side by side, Meet V Card
	// (CardIntro) and Your name, engraved (CardEngrave). Only the current slide plays; when it ends the
	// row glides to the next, which starts from the top, and after the last it comes back round. A bar per
	// slide fills as it plays; tapping a bar or swiping moves to that slide and restarts it. Paused while
	// the hero is off screen or the tab is hidden. Under reduced motion the slides are still and change
	// only by a bar or a swipe. It sits flush under the Gears tabs, with only the bars over its foot.
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import CardEngrave from '#lib/CardEngrave.svelte';
	import CardIntro from '#lib/CardIntro.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { profile } from '#lib/profile.svelte.js';

	const SLIDES = ['hero_slide_1', 'hero_slide_2'] as const;
	let cur = $state(0);
	let progress = $state([0, 0]);
	let seen = $state(true);
	let hidden = $state(false);
	const paused = $derived(!seen || hidden);
	let root: HTMLElement;
	let track: HTMLDivElement;

	function go(i: number) {
		cur = (i + SLIDES.length) % SLIDES.length;
		progress = [0, 0];
		gsap.to(track, { xPercent: -100 * cur, duration: 0.7, ease: 'power3.inOut', overwrite: true });
	}
	const report = (k: number) => (p: number) => {
		if (k === cur) progress[k] = p;
	};

	// Swipe: a sideways drag of 40px or more
	let startX: number | null = null;
	const down = (e: PointerEvent) => (startX = e.clientX);
	const up = (e: PointerEvent) => {
		if (startX === null) return;
		const dx = e.clientX - startX;
		startX = null;
		if (Math.abs(dx) >= 40) go(cur + (dx < 0 ? 1 : -1));
	};

	onMount(() => {
		const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.25 });
		io.observe(root);
		const onVisible = () => (hidden = document.hidden);
		document.addEventListener('visibilitychange', onVisible);
		return () => {
			io.disconnect();
			document.removeEventListener('visibilitychange', onVisible);
		};
	});
</script>

<section bind:this={root} data-theme="black" aria-label={t('hero_label')} class="relative -mt-6 overflow-hidden bg-ground text-ink max-nav:-mx-(--layout-gutter) nav:rounded-b-md">
	<div class="overflow-hidden [touch-action:pan-y]" onpointerdown={down} onpointerup={up} onpointercancel={() => (startX = null)} role="presentation">
		<div bind:this={track} class="flex">
			<div class="w-full shrink-0"><CardIntro hero name={profile.name} playing={cur === 0} {paused} onend={() => go(1)} onprogress={report(0)} /></div>
			<div class="w-full shrink-0"><CardEngrave playing={cur === 1} {paused} onend={() => go(0)} onprogress={report(1)} /></div>
		</div>
	</div>

	<!-- Story bars over the foot of the stage: the playing slide's fills as it plays -->
	<div class="absolute inset-x-5 bottom-3 flex gap-2">
		{#each SLIDES as key, k (key)}
			<button type="button" onclick={() => go(k)} aria-label={t(key)} aria-current={k === cur ? 'true' : undefined} class="flex h-6 flex-1 items-center rounded-sm">
				<span class="block h-1 w-full overflow-hidden rounded-full bg-line">
					<span class="block h-full rounded-full bg-brand" style="width:{k === cur ? Math.round(progress[k] * 100) : 0}%"></span>
				</span>
			</button>
		{/each}
	</div>
</section>
