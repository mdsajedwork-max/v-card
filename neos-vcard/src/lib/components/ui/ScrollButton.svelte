<script lang="ts">
	// Floating round button, bottom right. At the top of the page it is Play: a smooth automatic scroll
	// down the page (a guided tour through every scroll animation); while playing it shows Pause, and any
	// manual scroll, key or touch stops it. Away from the top it is Up: smooth scroll back to the top.
	// Under reduced motion there is no auto-scroll; the button only appears as Up.
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import { PlayIcon, PauseIcon, ArrowUp01Icon } from '@hugeicons/core-free-icons';
	import { i18n } from '#lib/i18n.svelte.js';
	import { restPoints } from '#lib/snap.js';

	const SPEED = 260; // auto-scroll, px per second
	const TOP = 40; // "at the top" threshold
	const HOLD = 1600; // pause on each rest point so settle-driven finishes (e.g. How it works colour) play

	let atTop = $state(true);
	let playing = $state(false);
	let reduced = $state(false);
	let ready = $state(false);
	let progress = $state(0); // page scrolled, 0..1 (drives the ring while playing)

	const mode = $derived(playing ? 'pause' : atTop ? 'play' : 'up');
	const label = $derived(
		i18n.lang === 'bn'
			? { play: 'পেজ ট্যুর চালু করুন', pause: 'ট্যুর থামান', up: 'উপরে যান' }[mode]
			: { play: 'Play page tour', pause: 'Pause tour', up: 'Back to top' }[mode]
	);

	let raf = 0;
	let last = 0;
	let holdUntil = 0;
	function tickScroll(now: number) {
		if (!playing) return;
		const dt = last ? Math.min(64, now - last) : 16;
		last = now;
		if (now < holdUntil) {
			raf = requestAnimationFrame(tickScroll);
			return;
		}
		const max = document.documentElement.scrollHeight - innerHeight;
		if (scrollY >= max - 1) return stop();
		const y = scrollY;
		let next = Math.min(max, y + (SPEED * dt) / 1000);
		const stopAt = restPoints().find((p) => p > y + 1 && p <= next);
		if (stopAt !== undefined) {
			next = stopAt;
			holdUntil = now + HOLD;
		}
		scrollTo(0, next);
		raf = requestAnimationFrame(tickScroll);
	}
	function play() {
		playing = true;
		last = 0;
		holdUntil = 0;
		raf = requestAnimationFrame(tickScroll);
	}
	function stop() {
		playing = false;
		cancelAnimationFrame(raf);
	}
	function onClick() {
		if (mode === 'play') play();
		else if (mode === 'pause') stop();
		else scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
	}

	onMount(() => {
		reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const onScroll = () => {
			atTop = scrollY < TOP;
			const max = document.documentElement.scrollHeight - innerHeight;
			progress = max > 0 ? Math.min(1, scrollY / max) : 0;
		};
		// any manual input ends the tour (the button's own click is handled before this fires)
		const interrupt = (e: Event) => {
			if (playing && !(e.target as Element).closest?.('.scroll-btn')) stop();
		};
		onScroll();
		ready = true;
		addEventListener('scroll', onScroll, { passive: true });
		const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
		inputs.forEach((e) => addEventListener(e, interrupt, { passive: true }));
		return () => {
			stop();
			removeEventListener('scroll', onScroll);
			inputs.forEach((e) => removeEventListener(e, interrupt));
		};
	});
</script>

{#if ready && !(reduced && mode === 'play')}
	<button type="button" class="scroll-btn" class:playing aria-label={label} onclick={onClick}>
		<!-- while playing, the border is a progress ring: filled = scrolled, empty = what's left -->
		<svg class="ring" viewBox="0 0 52 52" aria-hidden="true">
			<circle cx="26" cy="26" r="25" pathLength="1" class="fill" style="stroke-dashoffset:{1 - progress}" />
		</svg>
		{#each ['play', 'pause', 'up'] as m}
			<span class="ic" class:on={mode === m} aria-hidden="true">
				<Icon icon={m === 'play' ? PlayIcon : m === 'pause' ? PauseIcon : ArrowUp01Icon} size={20} />
			</span>
		{/each}
	</button>
{/if}

<style>
	.scroll-btn {
		position: fixed;
		right: 24px;
		bottom: 24px;
		z-index: 40;
		display: grid;
		place-items: center;
		width: 52px;
		height: 52px;
		border: 1px solid rgba(255, 255, 255, 0.18);
		border-radius: 50%;
		background: #0a0a0a;
		color: #fff;
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
		transition:
			background-color var(--dur-base) var(--ease-out),
			color var(--dur-base) var(--ease-out),
			translate var(--dur-base) var(--ease-out),
			box-shadow var(--dur-base) var(--ease-out);
	}
	.scroll-btn:hover {
		translate: 0 -2px;
		background: var(--brand);
		color: var(--on-brand);
		box-shadow: 0 12px 32px color-mix(in srgb, var(--brand) 40%, transparent);
	}
	/* no square outline after a click; keyboard focus gets a round orange ring instead */
	.scroll-btn:focus {
		outline: none;
	}
	.scroll-btn:focus-visible {
		box-shadow:
			0 0 0 3px #0a0a0a,
			0 0 0 5px var(--brand);
	}
	.scroll-btn:active {
		scale: 0.96;
	}
	/* progress ring on the border, shown while playing */
	.ring {
		position: absolute;
		inset: -1px;
		width: calc(100% + 2px);
		height: calc(100% + 2px);
		rotate: -90deg; /* start at the top, fill clockwise */
		fill: none;
		opacity: 0;
		transition: opacity var(--dur-base) var(--ease-out);
		pointer-events: none;
	}
	.playing .ring {
		opacity: 1;
	}
	.ring .fill {
		stroke: var(--brand);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-dasharray: 1;
		filter: drop-shadow(0 0 3px var(--brand));
	}
	.scroll-btn.playing {
		border-color: transparent;
	}
	/* icons cross-fade and turn as the mode changes */
	.ic {
		grid-area: 1 / 1;
		display: inline-flex;
		opacity: 0;
		scale: 0.6;
		rotate: -45deg;
		transition:
			opacity var(--dur-base) var(--ease-out),
			scale var(--dur-slow) var(--ease-spring),
			rotate var(--dur-slow) var(--ease-out);
	}
	.ic.on {
		opacity: 1;
		scale: 1;
		rotate: 0deg;
	}
	@media (width < 640px) {
		.scroll-btn {
			right: 16px;
			bottom: 16px;
			width: 46px;
			height: 46px;
		}
	}
</style>
