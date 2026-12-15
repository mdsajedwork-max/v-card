<script lang="ts">
	// V Card logo (static/Vcard Logo 1.svg). White parts follow currentColor; --logo-accent / --logo-muted override the orange and grey (e.g. on orange card faces).
	import { logoPaths } from '#lib/data/logo-paths.js';
	let { label = 'V Card', class: cls = '' }: { label?: string; class?: string } = $props();
	const fills = {
		ink: 'currentColor',
		accent: 'var(--logo-accent, var(--brand))',
		muted: 'var(--logo-muted, var(--ink-muted))'
	};
</script>

<svg viewBox="0 0 122 24" fill="none" xmlns="http://www.w3.org/2000/svg" role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={!label || undefined} class={cls}>
	{#each logoPaths as p}
		<path d={p.d} fill={fills[p.part]} />
	{/each}
</svg>
