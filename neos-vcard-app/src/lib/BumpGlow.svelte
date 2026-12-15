<script lang="ts">
	// The bump moment, on every app page: a thin orange line of light sweeps along the top edge of the
	// screen and fades, while a ripple of 0s and 1s (DotMatrix) runs out from the top centre over the top half
	// of the screen, fading by the middle; then the other person's profile opens (PersonProfile). Neither
	// takes focus or touches: the page stays still and usable.
	// Screen readers hear "Cards swapped with <name>". GSAP sweep (power3.out); skipped under reduced motion.
	// sweep(done): the same moment for a simulated gear tap (the layout opens the gear's link in done).
	import { gsap } from 'gsap';
	import DotMatrix from '#lib/DotMatrix.svelte';
	import { bump, endBump, meet } from '#lib/bump.svelte.js';
	import { t } from '#lib/i18n.svelte.js';

	let glow: HTMLSpanElement;
	let field: HTMLDivElement;
	let matrix: DotMatrix;
	let tl: gsap.core.Timeline | null = null;

	// Every bump changes bump.key, so a new bump restarts the sweep even if one is still running
	$effect(() => {
		if (bump.key) play();
	});

	function play() {
		if (document.documentElement.classList.contains('reduced')) {
			tl?.kill();
			meet(); // no sweep to wait for: the profile opens at once
			gsap.delayedCall(4, endBump); // keep the announcement up briefly, no motion
			return;
		}
		sweep(() => {
			meet(); // the person's profile opens once the line has swept
			endBump();
		});
	}

	export function sweep(done: () => void) {
		tl?.kill();
		if (document.documentElement.classList.contains('reduced')) return done();
		tl = gsap
			.timeline({ onComplete: done })
			.fromTo(glow, { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, duration: 0.6, ease: 'power3.out' })
			.to(glow, { autoAlpha: 0, duration: 0.5 }, 0.6)
			// The matrix comes up with the line, rings from the top centre, and fades a little after it
			.fromTo(field, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: 'power2.out' }, 0)
			.call(() => matrix.ripple(2.2), [], 0.05)
			.call(() => matrix.ripple(1.1), [], 0.3)
			.to(field, { autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 0.8);
	}
</script>

<!-- Top half of the screen, fading to nothing by the middle; under the line, over the page -->
<div bind:this={field} aria-hidden="true" class="field pointer-events-none fixed inset-x-0 top-0 z-50 h-[50dvh] opacity-0">
	<DotMatrix bind:this={matrix} cx={0.5} cy={0} radius={1.1} strength={0.35} />
</div>
<span bind:this={glow} aria-hidden="true" class="glow pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] opacity-0"></span>
<p aria-live="polite" class="sr-only">{bump.person ? t('bump_announce').replace('{name}', bump.person.name) : ''}</p>

<style>
	.field {
		visibility: hidden;
		mask-image: linear-gradient(to bottom, #000 10%, transparent);
	}
	/* A thin line of light along the top edge, with a soft bloom, swept in from the left */
	.glow {
		transform-origin: left center;
		background: linear-gradient(90deg, transparent, var(--brand) 20%, var(--brand) 80%, transparent);
		box-shadow: 0 0 18px 4px color-mix(in srgb, var(--brand) 55%, transparent);
	}
</style>
