<script lang="ts">
	// "Tap your gear", as a looping line animation built from the landing page's "One tap. That's NFC."
	// art: the X-ray card (NfcLineArt) and the hand holding a phone (HandLineArt). Each loop the card and
	// hand trace themselves in, the phone rises to the card, a signal runs round the coil while ripples
	// spread from the touch, then the hand pulls back and it all fades and starts again. Under reduced
	// motion it is one still frame of the phone touching the card. Decorative: the page says what to do.
	// progress: drive the loop from outside (0..1, as one pass) instead of its own clock (CardIntro).
	import { onMount } from 'svelte';
	import HandLineArt from '#lib/HandLineArt.svelte';
	import NfcLineArt from '#lib/NfcLineArt.svelte';

	let { name = '', meta = '', progress, class: cls = 'max-w-[320px]' }: { name?: string; meta?: string; progress?: number; class?: string } = $props();

	const LOOP = 4600; // ms
	const clamp = (v: number) => Math.min(1, Math.max(0, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
	let loop = $state(0.5); // 0..1 through the loop; 0.5 = touching, the still frame
	const s = $derived(progress ?? loop);
	const at = (a: number, b: number) => clamp((s - a) / (b - a));

	const draw = $derived(at(0, 0.28)); // lines trace in
	const reach = $derived(ease(at(0.3, 0.42)) - ease(at(0.66, 0.78))); // 0 away, 1 touching
	const pulse = $derived(at(0.42, 0.66)); // signal round the coil
	const ripple = $derived(at(0.42, 0.62));
	const fade = $derived(1 - at(0.9, 1));

	onMount(() => {
		if (progress !== undefined || document.documentElement.classList.contains('reduced') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let raf = 0;
		const t0 = performance.now();
		const frame = (now: number) => {
			loop = ((now - t0) % LOOP) / LOOP;
			raf = requestAnimationFrame(frame);
		};
		raf = requestAnimationFrame(frame);
		return () => cancelAnimationFrame(raf);
	});
</script>

<div aria-hidden="true" class="relative mx-auto aspect-[4/5] w-full {cls} overflow-hidden text-ink" style="opacity:{fade}">
	<!-- The card near the top, smaller than the hand; the phone's top edge meets its lower middle at the touch -->
	<div class="absolute inset-x-[18%] top-[4%]">
		<NfcLineArt t={draw} pulse={pulse > 0 && pulse < 1 ? pulse : 0} beaming={pulse > 0 && pulse < 1} {name} {meta} />
	</div>

	<!-- Ripples from the touch point -->
	{#each [0, 0.35] as lag (lag)}
		{@const r = clamp((ripple - lag) / (1 - lag))}
		{#if r > 0 && r < 1}
			<span
				class="pointer-events-none absolute top-[36%] left-1/2 size-16 rounded-full border-2 border-brand"
				style="transform: translate(-50%, -50%) scale({0.4 + r * 2.2}); opacity:{1 - r}"
			></span>
		{/if}
	{/each}

	<!-- The hand comes from below; reach lifts it so the phone's top touches the card -->
	<div
		class="absolute top-[33%] left-[-23%] h-[120%] origin-bottom"
		style="aspect-ratio:1278/1760; transform: translateY({(1 - reach) * 16}%) rotate({-8 + reach * 4}deg)"
	>
		<HandLineArt reveal={draw} />
	</div>
</div>
