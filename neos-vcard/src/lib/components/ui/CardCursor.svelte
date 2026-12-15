<script lang="ts">
	// NFC reader cursor: an exact brand dot (the "tag") plus a lagging ring (the "field"). Over clickable things the
	// field widens and pulses like a reader searching for a tag; a press sends out tap ripples. Mouse only; off for
	// touch and reduced motion.
	import { onMount } from 'svelte';

	const ref: { dot?: HTMLDivElement; ring?: HTMLDivElement } = {};
	let on = $state(false);
	let hover = $state(false);
	let down = $state(false);
	let shown = $state(false);

	onMount(() => {
		if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		on = true;
		const html = document.documentElement;
		html.classList.add('card-cursor');

		let tx = innerWidth / 2, ty = innerHeight / 2; // pointer
		let x = tx, y = ty; // ring, lags behind
		let raf = 0;

		const place = (el: HTMLElement | undefined, px: number, py: number) =>
			el && (el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`);
		const frame = () => {
			x += (tx - x) * 0.18;
			y += (ty - y) * 0.18;
			place(ref.ring, x, y);
			raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(frame) : 0;
		};
		const move = (e: PointerEvent) => {
			if (e.pointerType !== 'mouse') return;
			tx = e.clientX;
			ty = e.clientY;
			place(ref.dot, tx, ty);
			shown = true;
			hover = !!(e.target as Element).closest?.('a, button, [role="button"], label, select, summary');
			if (!raf) raf = requestAnimationFrame(frame);
		};
		const press = (e: PointerEvent) => {
			if (e.pointerType !== 'mouse') return;
			down = true;
			// two staggered ripples, like a tag tapping a reader
			for (const d of [0, 120]) {
				const r = document.createElement('span');
				r.className = 'tap-ripple';
				r.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;animation-delay:${d}ms`;
				r.onanimationend = () => r.remove();
				document.body.append(r);
			}
		};
		const release = () => (down = false);
		const leave = () => (shown = false);

		addEventListener('pointermove', move, { passive: true });
		addEventListener('pointerdown', press, { passive: true });
		addEventListener('pointerup', release, { passive: true });
		document.addEventListener('pointerleave', leave);
		return () => {
			removeEventListener('pointermove', move);
			removeEventListener('pointerdown', press);
			removeEventListener('pointerup', release);
			document.removeEventListener('pointerleave', leave);
			cancelAnimationFrame(raf);
			html.classList.remove('card-cursor');
		};
	});
</script>

{#if on}
	<div bind:this={ref.ring} class="layer" class:shown aria-hidden="true">
		<div class="ring" class:hover class:down></div>
	</div>
	<div bind:this={ref.dot} class="layer" class:shown aria-hidden="true">
		<div class="dot" class:hover class:down></div>
	</div>
{/if}

<style>
	.layer {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 1000;
		pointer-events: none;
		opacity: 0;
		transition: opacity var(--dur-base) var(--ease-out);
		will-change: transform;
	}
	.layer.shown {
		opacity: 1;
	}
	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--brand);
		box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.85);
		transition: transform var(--dur-slow) var(--ease-spring);
	}
	.dot.hover {
		transform: scale(0.6);
	}
	.dot.down {
		transform: scale(1.5);
	}
	.ring {
		position: relative;
		width: 34px;
		height: 34px;
		border-radius: 50%;
		border: 1.5px solid color-mix(in srgb, var(--brand) 55%, transparent);
		transition:
			transform var(--dur-slow) var(--ease-spring),
			background-color var(--dur-base) var(--ease-out);
	}
	/* reader searching: field widens, tints and sends out a slow pulse */
	.ring.hover {
		transform: scale(1.5);
		background: color-mix(in srgb, var(--brand) 12%, transparent);
	}
	.ring.hover::after {
		content: '';
		position: absolute;
		inset: -1.5px;
		border-radius: 50%;
		border: 1.5px solid var(--brand);
		animation: field 1.4s var(--ease-out) infinite;
	}
	.ring.down {
		transform: scale(0.8);
	}
	@keyframes field {
		to {
			transform: scale(1.7);
			opacity: 0;
		}
	}
	:global(.tap-ripple) {
		position: fixed;
		z-index: 999;
		width: 20px;
		height: 20px;
		margin: -10px 0 0 -10px;
		border-radius: 50%;
		border: 2px solid var(--brand);
		pointer-events: none;
		animation: tap 700ms var(--ease-out) both;
	}
	@keyframes tap {
		from {
			transform: scale(0.4);
			opacity: 0.9;
		}
		to {
			transform: scale(4.5);
			opacity: 0;
		}
	}
	/* hide the native pointer while the card cursor is active; keep the text caret in fields */
	:global(html.card-cursor),
	:global(html.card-cursor *) {
		cursor: none !important;
	}
	:global(html.card-cursor input),
	:global(html.card-cursor textarea),
	:global(html.card-cursor [contenteditable]) {
		cursor: text !important;
	}
</style>
