<script lang="ts">
	// Phone in white line art (same style as the X-ray card and hands): body, screen, notch and buttons
	// trace themselves in as `t` goes 0 -> 1, each line led by a glowing brand-colour tip.
	// Screen content goes in `children`, laid over the screen area. `fill` gives the body a solid colour
	// (so phones behind don't show through the bezel); `lines` fades the outline once a real screen shows.
	import type { Snippet } from 'svelte';

	let {
		t = 1,
		fill = 'none',
		lines = 1,
		children
	}: { t?: number; fill?: string; lines?: number; children?: Snippet } = $props();

	const W = 200;
	const H = 410;
	const BEAM = 0.05;
	const clamp = (v: number) => Math.min(1, Math.max(0, v));
	const len = (a: number, b: number) => clamp((t - a) / (b - a));
	const rr = (x: number, y: number, w: number, h: number, r: number) =>
		`M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

	const strokes: [string, number, number][] = [
		[rr(1, 1, W - 2, H - 2, 32), 0, 0.55], // body
		[rr(9, 9, W - 18, H - 18, 25), 0.15, 0.7], // screen
		[rr(76, 18, 48, 12, 6), 0.55, 0.8], // notch
		['M-1.5 96V124 M-1.5 136V176', 0.6, 0.85], // volume buttons
		['M201.5 120V172', 0.65, 0.9] // power button
	];
</script>

{#snippet line(d: string, a: number, b: number)}
	{@const L = len(a, b)}
	<path {d} pathLength="1" class="ln" style="stroke-dashoffset:{1 - L}" />
	{#if L > 0 && L < 1}
		<path {d} pathLength="1" class="beam" style="stroke-dasharray:{BEAM} 2; stroke-dashoffset:{BEAM - L}" />
	{/if}
{/snippet}

<div class="relative aspect-[200/410] h-full">
	<svg viewBox="0 0 {W} {H}" class="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
		{#if fill !== 'none'}<path d={strokes[0][0]} {fill} />{/if}
		<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2" opacity={lines}>
			{#each strokes as [d, a, b]}
				{@render line(d, a, b)}
			{/each}
		</g>
	</svg>
	<!-- screen area: 9/200 inset, rounded like the drawn screen -->
	<div class="absolute top-[2.2%] right-[4.5%] bottom-[2.2%] left-[4.5%] overflow-hidden rounded-[14%/6.4%]">
		{@render children?.()}
	</div>
</div>

<style>
	.ln {
		stroke-dasharray: 1;
	}
	.beam {
		stroke: var(--brand);
		stroke-width: 2.6;
		filter: drop-shadow(0 0 3px var(--brand)) drop-shadow(0 0 6px var(--brand));
	}
</style>
