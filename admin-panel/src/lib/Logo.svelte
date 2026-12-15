<script lang="ts">
	// V Card logo (from logo-paths.ts). White parts follow currentColor, so it reads on both themes;
	// --logo-accent / --logo-muted override the orange and grey (e.g. on orange card faces).
	// Paths of the word "CARD" (starting right of the V, x > 28) carry `logo-word`, so the collapsed
	// sidebar can hide the word and keep the whole V. `trace` (a run number, 0 for none) redraws the logo
	// as line art: each outline traces in brand orange, then the fills come back.
	import { logoPaths } from '#lib/logo-paths.js';
	let { label = 'V Card', class: cls = '', trace = 0 }: { label?: string; class?: string; trace?: number } = $props();
	const fills = {
		ink: 'currentColor',
		accent: 'var(--logo-accent, var(--brand))',
		muted: 'var(--logo-muted, var(--ink-muted))'
	};
	const isWord = (d: string) => parseFloat(d.slice(1)) > 28;
</script>

<svg viewBox="0 0 122 24" fill="none" role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={!label || undefined} class={cls}>
	{#key trace}
		{#each logoPaths as p, i}
			<path
				d={p.d}
				fill={fills[p.part]}
				pathLength="1"
				class="{isWord(p.d) ? 'logo-word' : ''} {trace ? 'trace' : ''}"
				style={trace ? `animation-delay: ${i * 60}ms, ${i * 60 + 1100}ms` : undefined}
			/>
		{/each}
	{/key}
</svg>

<style>
	path {
		transition: opacity var(--dur-slow) var(--ease-out);
	}
	/* Line art: the outline draws in, then the fill returns and the line fades */
	.trace {
		stroke: var(--brand);
		stroke-width: 0.35;
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
		fill-opacity: 0;
		animation:
			logo-draw 1.2s var(--ease-out) both,
			logo-fill 0.5s var(--ease-out) both;
	}
	@keyframes logo-draw {
		to {
			stroke-dashoffset: 0;
		}
	}
	@keyframes logo-fill {
		to {
			fill-opacity: 1;
			stroke-opacity: 0;
		}
	}
</style>
