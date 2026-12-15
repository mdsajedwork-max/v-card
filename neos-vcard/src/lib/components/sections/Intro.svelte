<script lang="ts">
	// Page intro: an edge-to-edge hash of hairlines frames a card-shaped cell, the black card lands in it,
	// then the lines travel to the header border and frame lines, uncovering the page, and the card
	// glides into the centre of the hero fan. Plays on every load; any input skips it.
	import { onMount } from 'svelte';
	import NfcCard from '#lib/components/ui/NfcCard.svelte';
	import NfcLineArt from '#lib/components/ui/NfcLineArt.svelte';

	const EASE = 'cubic-bezier(0.22, 0.8, 0.24, 1)';

	let done = $state(false);
	let running = $state(false);
	let artT = $state(0); // X-ray line art draw progress (time-driven during the intro)
	// element refs (panels p*, line movers m*, lines l*, cell cover, card copy, its colour fill and line art)
	const el = {} as Record<
		'pTop' | 'pBottom' | 'pLeft' | 'pRight' | 'mTop' | 'mBottom' | 'mLeft' | 'mRight' | 'lTop' | 'lBottom' | 'lLeft' | 'lRight' | 'cover' | 'card' | 'fill' | 'art',
		HTMLElement
	>;

	onMount(() => {
		const { pTop, pBottom, pLeft, pRight, mTop, mBottom, mLeft, mRight, lTop, lBottom, lLeft, lRight, cover, card, fill, art } = el;
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) {
			done = true;
			return;
		}
		running = true;
		history.scrollRestoration = 'manual';
		scrollTo(0, 0);
		const prevOverflow = html.style.overflow;
		html.style.overflow = 'hidden';

		// Measure the real layout so the end state matches the page at any viewport size
		const vh = innerHeight;
		const cell = cover.getBoundingClientRect();
		const header = document.querySelector('header');
		const headerY = header ? header.getBoundingClientRect().bottom - 1 : 72;
		const frame = document.querySelector('#hero .vc-frame')?.getBoundingClientRect();
		const frameL = frame?.left ?? 0;
		const frameR = frame?.right ?? innerWidth;
		const centre = document.querySelector<HTMLElement>('[data-intro-card]');
		const target = centre?.firstElementChild?.getBoundingClientRect();
		const slots = [...document.querySelectorAll<HTMLElement>('[data-intro-slot]')].filter((s) => s.offsetParent);
		const stacked = centre ? getComputedStyle(centre).transform : 'none';
		const finals = slots.map((s) => getComputedStyle(s).transform);
		const heroItems = [...document.querySelectorAll<HTMLElement>('#hero [data-intro]')];
		const headerItems = [...document.querySelectorAll<HTMLElement>('[data-intro-header]')];

		const anims: Animation[] = [];
		const A = (el: Element, kf: Keyframe[] | PropertyIndexedKeyframes, o: KeyframeAnimationOptions) => {
			anims.push(el.animate(kf, { easing: EASE, fill: 'both', ...o }));
		};
		const move = (els: Element[], to: string, delay: number, duration: number) =>
			els.forEach((el) => A(el, [{ transform: 'none' }, { transform: to }], { delay, duration }));
		const settle = (items: HTMLElement[], start: number, duration: number) =>
			items.forEach((el, i) =>
				A(el, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], {
					delay: start + i * 60,
					duration,
					fill: 'backwards'
				})
			);

		// 1. Hash lines draw in from the screen edges (staggered)
		A(lTop, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 600 });
		A(lBottom, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 600, delay: 80 });
		A(lLeft, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 600, delay: 160 });
		A(lRight, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 600, delay: 240 });

		// 2. Black card lands in the middle cell
		// 2. The card forms in the cell: X-ray line art traces itself (same as section 3), then the black
		//    card fills in over it. Everything after this is shifted by D.
		const D = 800;
		A(card, [{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'scale(1)' }], { delay: 400, duration: 400 });
		const t0 = performance.now();
		let artRaf = 0;
		const drawArt = (now: number) => {
			artT = Math.min(1, Math.max(0, (now - t0 - 450) / 1050));
			if (artT < 1) artRaf = requestAnimationFrame(drawArt);
		};
		artRaf = requestAnimationFrame(drawArt);
		A(fill, { opacity: [0, 1] }, { delay: 1500, duration: 450 });
		A(art, { opacity: [1, 0] }, { delay: 1650, duration: 350 });

		// 3. Lines (and the white panels behind them) travel to their layout spots, uncovering the page
		move([mTop, pTop], `translateY(${headerY - (cell.top - 1)}px)`, 1100 + D, 900);
		move([mBottom, pBottom], `translateY(${vh - cell.bottom + 2}px)`, 1100 + D, 900);
		move([mLeft, pLeft], `translateX(${frameL - (cell.left - 1)}px)`, 1100 + D, 900);
		move([mRight, pRight], `translateX(${frameR - 1 - cell.right}px)`, 1100 + D, 900);
		A(pTop, { opacity: [1, 0] }, { delay: 2000 + D, duration: 300 }); // header shows once its border line is in place
		settle(heroItems, 1100 + D, 700);
		settle(headerItems, 2000 + D, 500);

		// 4. Card glides into the fan centre; the other cards fan out from behind it
		A(cover, { opacity: [1, 0] }, { delay: 1400 + D, duration: 1 });
		if (target) {
			const dx = target.left + target.width / 2 - (cell.left + cell.width / 2);
			const dy = target.top + target.height / 2 - (cell.top + cell.height / 2);
			A(card, [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${target.width / cell.width})` }], {
				delay: 1400 + D,
				duration: 600,
				fill: 'forwards' // don't override the landing animation before it starts
			});
		}
		if (centre) A(centre, { opacity: [0, 0] }, { duration: 2000 + D, fill: 'none' }); // real card appears on handover
		slots.forEach((s, i) =>
			A(
				s,
				[
					{ opacity: 0, transform: stacked },
					{ opacity: 1, transform: stacked, offset: 0.1 },
					{ opacity: 1, transform: finals[i] }
				],
				{ delay: 1950 + D, duration: 600, fill: 'backwards' }
			)
		);

		// Any input or resize skips to the final state
		const skip = () => {
			cancelAnimationFrame(artRaf);
			artT = 1;
			anims.forEach((a) => a.finish());
		};
		const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
		events.forEach((e) => addEventListener(e, skip, { passive: true }));
		// A real resize skips too. Hiding the scrollbar (overflow: hidden above) or a mobile address bar
		// collapsing also fires resize, so ignore small changes or the intro would end before it starts.
		const w0 = innerWidth, h0 = innerHeight;
		const onResize = () => {
			if (Math.abs(innerWidth - w0) > 40 || Math.abs(innerHeight - h0) > 120) skip();
		};
		addEventListener('resize', onResize, { passive: true });

		let cleaned = false;
		const cleanup = () => {
			if (cleaned) return;
			cleaned = true;
			events.forEach((e) => removeEventListener(e, skip));
			removeEventListener('resize', onResize);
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
	<div class="vc-intro" class:is-running={running} aria-hidden="true">
		<div class="panel p-top" bind:this={el.pTop}></div>
		<div class="panel p-bottom" bind:this={el.pBottom}></div>
		<div class="panel p-left" bind:this={el.pLeft}></div>
		<div class="panel p-right" bind:this={el.pRight}></div>
		<div class="cell" bind:this={el.cover}></div>

		<div class="mv h m-top" bind:this={el.mTop}><span class="ln" bind:this={el.lTop}></span></div>
		<div class="mv h m-bottom" bind:this={el.mBottom}><span class="ln" bind:this={el.lBottom}></span></div>
		<div class="mv v m-left" bind:this={el.mLeft}><span class="ln" bind:this={el.lLeft}></span></div>
		<div class="mv v m-right" bind:this={el.mRight}><span class="ln" bind:this={el.lRight}></span></div>

		<div class="cell icard" bind:this={el.card}>
			<div class="absolute inset-0 opacity-0" bind:this={el.fill}>
				<NfcCard finish="matte" name="Tahmid Rahman" meta="Product Lead · Dhaka" tilt={false} />
			</div>
			<div class="relative text-ink" bind:this={el.art}>
				<NfcLineArt t={artT} name="Tahmid Rahman" meta="Product Lead · Dhaka" />
			</div>
		</div>
	</div>
{/if}

<style>
	/* Hidden without JS or with reduced motion (classes set inline in app.html) */
	.vc-intro {
		display: none;
		position: fixed;
		inset: 0;
		z-index: 100;
		--cw: min(340px, 72vw);
		--ch: calc(var(--cw) / 1.586);
	}
	:global(html.js:not(.reduced)) .vc-intro {
		display: block;
		/* safety net: if the script never runs, get out of the way */
		animation: intro-safety 400ms 4s forwards;
	}
	.vc-intro.is-running {
		animation: none;
	}
	@keyframes intro-safety {
		to {
			opacity: 0;
			visibility: hidden;
		}
	}

	.panel {
		position: absolute;
		background: var(--ground);
	}
	.p-top,
	.p-bottom {
		left: 0;
		right: 0;
		height: calc(50% - var(--ch) / 2);
	}
	.p-top {
		top: 0;
	}
	.p-bottom {
		bottom: 0;
	}
	.p-left,
	.p-right {
		top: 0;
		bottom: 0;
		width: calc(50% - var(--cw) / 2);
	}
	.p-left {
		left: 0;
	}
	.p-right {
		right: 0;
	}

	.cell {
		position: absolute;
		left: calc(50% - var(--cw) / 2);
		top: calc(50% - var(--ch) / 2);
		width: var(--cw);
		height: var(--ch);
		background: var(--ground);
	}
	.icard {
		background: none;
		opacity: 0;
	}

	.mv {
		position: absolute;
	}
	.h {
		left: 0;
		right: 0;
		height: 1px;
	}
	.v {
		top: 0;
		bottom: 0;
		width: 1px;
	}
	.m-top {
		top: calc(50% - var(--ch) / 2 - 1px);
	}
	.m-bottom {
		top: calc(50% + var(--ch) / 2);
	}
	.m-left {
		left: calc(50% - var(--cw) / 2 - 1px);
	}
	.m-right {
		left: calc(50% + var(--cw) / 2);
	}
	.ln {
		display: block;
		width: 100%;
		height: 100%;
		background: var(--line);
	}
	.h .ln {
		transform: scaleX(0);
	}
	.v .ln {
		transform: scaleY(0);
	}
	.m-top .ln {
		transform-origin: left;
	}
	.m-bottom .ln {
		transform-origin: right;
	}
	.m-left .ln {
		transform-origin: top;
	}
	.m-right .ln {
		transform-origin: bottom;
	}
</style>
