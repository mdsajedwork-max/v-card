<script lang="ts">
	// An app screen (360 x 800) as line art, traced top to bottom with glowing brand-colour tips.
	// `paths` come from src/lib/data/screens.json, generated once from static/Home.svg and
	// static/post detais.svg (fills, gradients, blurred layers and photos dropped; photos become frames).
	let { paths = [], t = 1 }: { paths?: { d: string; y: number; tf?: string }[]; t?: number } = $props();

	const BEAM = 0.05;
	const clamp = (v: number) => Math.min(1, Math.max(0, v));
	// each path starts by its height on the screen (top first) and draws over 0.3 of t
	const len = (y: number) => clamp((t - (y / 800) * 0.7) / 0.3);
</script>

<svg viewBox="0 0 360 800" preserveAspectRatio="xMidYMid slice" class="block h-full w-full" fill="none" aria-hidden="true">
	<g stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">
		{#each paths as p}
			{@const L = len(p.y)}
			{#if L > 0}
				<path d={p.d} transform={p.tf} pathLength="1" class="ln" style="stroke-dashoffset:{1 - L}" />
				{#if L < 1}
					<path d={p.d} transform={p.tf} pathLength="1" class="tip" style="stroke-dasharray:{BEAM} 2; stroke-dashoffset:{BEAM - L}" />
				{/if}
			{/if}
		{/each}
	</g>
</svg>

<style>
	.ln {
		stroke-dasharray: 1;
	}
	.tip {
		stroke: var(--brand);
		stroke-width: 2.4;
		filter: drop-shadow(0 0 3px var(--brand));
	}
</style>
