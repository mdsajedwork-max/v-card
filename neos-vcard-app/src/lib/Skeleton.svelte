<script lang="ts">
	// A placeholder for something not ready yet: a line of text, a circle (a photo) or a block (a card, the
	// QR, post art). Give it the real part's size so nothing moves when the real part replaces it. A soft
	// shimmer runs across it; still under reduced motion. Hidden from screen readers.
	let {
		shape = 'block',
		w = '100%',
		h = '1rem',
		ratio,
		class: cls = ''
	}: { shape?: 'line' | 'circle' | 'block'; w?: string; h?: string; ratio?: string; class?: string } = $props();
</script>

<span
	aria-hidden="true"
	class="sk {shape} {cls}"
	style:width={w}
	style:height={ratio ? undefined : h}
	style:aspect-ratio={ratio}
></span>

<style>
	.sk {
		display: block;
		flex-shrink: 0;
		border-radius: var(--radius-sm);
		background: linear-gradient(
			90deg,
			var(--surface-sunken) 0%,
			color-mix(in srgb, var(--surface-sunken) 55%, var(--ground)) 50%,
			var(--surface-sunken) 100%
		);
		background-size: 200% 100%;
		animation: sk 1.4s linear infinite;
	}
	.line {
		border-radius: 999px;
	}
	.circle {
		border-radius: 50%;
	}
	.block {
		border-radius: var(--radius-md);
	}
	:global(html.reduced) .sk {
		animation: none;
	}
	@keyframes sk {
		from {
			background-position: 100% 0;
		}
		to {
			background-position: -100% 0;
		}
	}
</style>
