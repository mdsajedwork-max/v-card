<script lang="ts">
	// Load splash: the V Card logo traces itself in hairlines (V first, then C A R D, overlapping),
	// crossfades to the solid logo, holds, and fades out. Runs on the Web Animations API, so nothing
	// re-renders per frame; any input skips it. Hidden without JS or with reduced motion (app.html).
	import { onMount } from 'svelte';
	import { logoPaths } from '#lib/logo-paths.js';

	const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
	const shapes = logoPaths.slice(0, 6); // C, A, R, D, V left, V right
	const marks = logoPaths.slice(6); // tiny NEOS marks: too small to trace, they fade in instead
	const DRAW = [300, 420, 540, 660, 0, 120]; // stroke start (ms), same order as shapes

	let done = $state(false);
	let running = $state(false);
	const el = {} as Record<'root' | 'logo', HTMLElement> & Record<'lines' | 'fills' | 'neos', SVGGElement>;

	onMount(() => {
		const { root, logo, lines, fills, neos } = el;
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) {
			done = true;
			return;
		}
		running = true;
		const prevOverflow = html.style.overflow;
		html.style.overflow = 'hidden';

		const anims: Animation[] = [];
		const A = (el: Element, kf: PropertyIndexedKeyframes, delay: number, duration: number, easing = EASE) => {
			anims.push(el.animate(kf, { delay, duration, easing, fill: 'both' }));
		};

		// 1. Outlines draw (V strokes 600ms, letters 700ms), 2. NEOS marks fade in,
		// 3. solid logo crossfades over the outlines, 4. hold, then fade out with a slight scale-down
		[...lines.children].forEach((p, i) => A(p, { strokeDashoffset: [1, 0] }, DRAW[i], i < 4 ? 700 : 600));
		A(neos, { opacity: [0, 1] }, 1150, 300, 'ease-out');
		A(fills, { opacity: [0, 1] }, 1300, 500, 'ease-in-out');
		A(lines, { opacity: [1, 0] }, 1450, 350, 'ease-in-out');
		A(logo, { transform: ['scale(1)', 'scale(0.98)'] }, 2100, 300, 'ease-in');
		A(root, { opacity: [1, 0] }, 2100, 300, 'ease-in');

		// Any input skips to the end
		const skip = () => anims.forEach((a) => a.finish());
		const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
		events.forEach((e) => addEventListener(e, skip, { passive: true }));

		let cleaned = false;
		const cleanup = () => {
			if (cleaned) return;
			cleaned = true;
			events.forEach((e) => removeEventListener(e, skip));
			html.style.overflow = prevOverflow;
			done = true;
		};
		Promise.all(anims.map((a) => a.finished)).then(cleanup, cleanup);
		return () => {
			anims.forEach((a) => a.cancel());
			cleanup();
		};
	});
</script>

{#if !done}
	<div class="splash" class:is-running={running} aria-hidden="true" bind:this={el.root}>
		<div class="logo" bind:this={el.logo}>
			<svg viewBox="0 0 122 24" class="block h-auto w-full overflow-visible">
				<g class="lines" bind:this={el.lines}>
					{#each shapes as p}<path d={p.d} pathLength="1" class={p.part} />{/each}
				</g>
				<g class="fills" bind:this={el.fills}>
					{#each shapes as p}<path d={p.d} class={p.part} />{/each}
				</g>
				<g class="fills" bind:this={el.neos}>
					{#each marks as p}<path d={p.d} class={p.part} />{/each}
				</g>
			</svg>
		</div>
	</div>
{/if}

<style>
	.splash {
		display: none;
		position: fixed;
		inset: 0;
		z-index: 100;
		place-items: center;
		background: var(--ground);
	}
	:global(html.js:not(.reduced)) .splash {
		display: grid;
		/* safety net: if the script never runs, get out of the way */
		animation: splash-safety 400ms 4s forwards;
	}
	.splash.is-running {
		animation: none;
	}
	@keyframes splash-safety {
		to {
			opacity: 0;
			visibility: hidden;
		}
	}

	.logo {
		width: min(60vw, 280px);
	}
	.accent {
		color: var(--brand);
	}
	.muted {
		color: var(--ink-muted);
	}
	.ink {
		color: var(--ink);
	}
	.lines path {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.25;
		stroke-linecap: round;
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
	}
	.fills {
		opacity: 0;
	}
	.fills path {
		fill: currentColor;
	}
</style>
