<script lang="ts">
	// V Card logo (from logo-paths.ts). White parts follow currentColor, so it reads on both themes;
	// --logo-accent / --logo-muted override the orange and grey (e.g. on orange card faces).
	import { logoPaths } from '#lib/logo-paths.js';
	let { label = 'V Card', class: cls = '' }: { label?: string; class?: string } = $props();
	const fills = {
		ink: 'currentColor',
		accent: 'var(--logo-accent, var(--brand))',
		muted: 'var(--logo-muted, var(--ink-muted))'
	};
</script>

<svg viewBox="0 0 122 24" fill="none" role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={!label || undefined} class={cls}>
	{#each logoPaths as p}
		<path d={p.d} fill={fills[p.part]} />
	{/each}
</svg>
