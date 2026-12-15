<script lang="ts">
	// Meet V Card's scene, played like a short product video over the dot field, one GSAP timeline a loop
	// (about 12 s), filmed by a moving camera (the whole scene tilts and pans, the dot
	// field drifting behind it for depth; it never zooms, so every card keeps Home's size and corners): the bamboo card flies in fast at an angle (blurred while it
	// moves, a ripple where it lands) and flows straight into one spin; the other designs unfold from behind it into the landing hero's fan; a glow
	// runs along the fan; one card slides up out of it (never through another card) while the rest dim and drop back, comes to the front, turns to X-ray line art and a phone
	// taps it (GearTapLoop, driven from here, with a ripple at the touch); it fills back with colour and
	// drops back into the fan, which gathers behind bamboo and fades before the next loop. The tapped
	// card changes each loop. onbeat reports each beat for the page's caption; onfirstplay fires when the
	// first loop ends. Paused while the page is hidden. Under reduced motion: the fan held still at the
	// tap. Decorative: the page carries the words.
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import DotMatrix from '#lib/DotMatrix.svelte';
	import GearTapLoop from '#lib/GearTapLoop.svelte';
	import NfcCard, { type Finish } from '#lib/NfcCard.svelte';
	import { catalogue } from '#lib/products.js';

	export type Beat = 'drop' | 'fan' | 'tap' | 'open';
	// For the Shop hero: playing (false stops it; true again restarts from the top), paused (holds it where
	// it is), onend after every loop, onprogress through each loop (0..1), and hero (smaller cards)
	let {
		name = '',
		onbeat,
		onfirstplay,
		onend,
		onprogress,
		playing = true,
		paused = false,
		hero = false
	}: {
		name?: string;
		onbeat?: (b: Beat) => void;
		onfirstplay?: () => void;
		onend?: () => void;
		onprogress?: (p: number) => void;
		playing?: boolean;
		paused?: boolean;
		hero?: boolean;
	} = $props();
	let ctl: { restart: () => void; stop: () => void; hold: (on: boolean) => void } | null = null;
	$effect(() => (playing ? ctl?.restart() : ctl?.stop()));
	$effect(() => ctl?.hold(paused));

	// Fan slots (-2..2), bamboo in the middle; the tapped card goes ember, sun, matte, peach
	const SLOT: Record<Finish, number> = { umber: 0, matte: -1, ember: 1, peach: -2, sun: 2 };
	const TAPS: Finish[] = ['ember', 'sun', 'matte', 'peach'];
	const cards = catalogue.flatMap((p) => (p.type === 'card' ? [p] : []));

	let stage: HTMLDivElement;
	let camera: HTMLDivElement;
	let field: HTMLDivElement;
	let matrix: DotMatrix;
	const outer: HTMLDivElement[] = []; // place, fade, blur
	const spin: HTMLDivElement[] = []; // the turn (and the face that hides behind the line art)
	const sheen: HTMLSpanElement[] = [];
	const glow: HTMLSpanElement[] = [];
	let tapping = $state(false);
	let p = $state(0); // tap progress, 0..1

	const at = (f: Finish) => cards.findIndex((c) => c.finish === f);
	const ripple = (el: HTMLElement, amp: number) => {
		const s = stage.getBoundingClientRect();
		const c = el.getBoundingClientRect();
		matrix.ripple(amp, c.left + c.width / 2 - s.left, c.top + c.height / 2 - s.top);
	};

	onMount(() => {
		const cw = () => outer[0].offsetWidth;
		const slot = (i: number) => {
			const k = SLOT[cards[i].finish];
			// Upright, like a hand of playing cards: each turned on end and spread round a pivot below the hand,
			// so a strip of every card shows
			const a = (k * (matchMedia('(width >= 760px)').matches ? 12 : 9) * Math.PI) / 180;
			const r = cw() * 0.9;
			return { x: r * Math.sin(a), y: r * (1 - Math.cos(a)), rotation: 90 + (a * 180) / Math.PI };
		};
		// Out of the pack: the same slot slid up along the card's own length, far enough (with the rest
		// dropped back) to clear every card in front of it
		const pulled = (i: number) => {
			const { x, y, rotation } = slot(i);
			const a = ((rotation - 90) * Math.PI) / 180;
			return { x: x + cw() * 0.6 * Math.sin(a), y: y - cw() * 0.6 * Math.cos(a), rotation };
		};
		const drop = () => cw() * 0.5;
		const depth = (i: number) => 10 - 2 * Math.abs(SLOT[cards[i].finish]); // the middle card on top
		const lift = { x: 0, y: () => -cw() * 0.12, rotation: 0 };
		gsap.set(outer, { xPercent: -50, yPercent: -50, zIndex: depth });
		gsap.set(spin, { transformPerspective: 900 });
		gsap.set(camera, { transformPerspective: 1200, transformOrigin: '50% 46%' });

		if (document.documentElement.classList.contains('reduced')) {
			const t = at(TAPS[0]);
			outer.forEach((el, i) => gsap.set(el, i === t ? { ...lift, y: lift.y(), zIndex: 20, autoAlpha: 1 } : { ...slot(i), y: slot(i).y + drop(), autoAlpha: 0.35 }));
			gsap.set(spin[t], { autoAlpha: 0 });
			tapping = true;
			p = 0.5; // the touch
			onbeat?.('tap');
			onfirstplay?.();
			return;
		}

		const b = at('umber');
		const others = cards.map((_, i) => i).filter((i) => i !== b);
		const byReach = cards.map((_, i) => i).sort((x, y) => Math.abs(SLOT[cards[x].finish]) - Math.abs(SLOT[cards[y].finish]));
		let tl: gsap.core.Timeline | null = null;
		let loop = 0;

		const play = (n: number) => {
			const t = at(TAPS[n % TAPS.length]);
			const rest = cards.map((_, i) => i).filter((i) => i !== t);
			const o = { p: 0 };
			const turn = gsap.utils.random(1.3, 1.6);
			tapping = false;
			p = 0;
			tl = gsap.timeline({
				onUpdate: () => onprogress?.(tl?.progress() ?? 0),
				onComplete: () => {
					if (n === 0) onfirstplay?.();
					onend?.();
					play(n + 1);
				}
			});
			loop = n;
			tl.set(outer, { x: 0, y: 0, rotation: 0, autoAlpha: 0, filter: 'blur(0px)' }, 0)
				.set(spin, { rotationX: 0, rotationY: 0, autoAlpha: 1 }, 0)
				.set(glow, { autoAlpha: 0 }, 0)

				// CAMERA: starts close and tilted, follows the card in, pulls back to reveal the fan, drifts,
				// pushes in on the tap, pulls back, and swings away as the scene fades
				.fromTo(camera, { rotationX: 16, rotationY: -22, x: () => cw() * 0.3, y: () => cw() * 0.12 }, { rotationX: 6, rotationY: -8, x: 0, y: 0, duration: 2.4, ease: 'power2.out' }, 0)
				.to(camera, { rotationX: 0, rotationY: 0, duration: 1.6, ease: 'power3.inOut' }, 2)
				.to(camera, { rotationX: -2, rotationY: 5, duration: 1.3, ease: 'sine.inOut' }, 3.4)
				.to(camera, { rotationX: 4, rotationY: 0, y: () => cw() * 0.1, duration: 1, ease: 'power3.inOut' }, 4.3)
				.to(camera, { rotationY: -4, duration: 3.7, ease: 'sine.inOut' }, 5.3)
				.to(camera, { rotationX: 0, rotationY: 0, y: 0, duration: 0.9, ease: 'power3.inOut' }, 9.5)
				.to(camera, { rotationX: 10, rotationY: 14, duration: 1, ease: 'power2.in' }, 11)
				// The dot field moves less than the cards, so it reads as far behind them
				.fromTo(field, { scale: 1.08, x: () => cw() * 0.1 }, { scale: 1, x: 0, duration: 4, ease: 'power2.out' }, 0)
				.to(field, { scale: 1.04, duration: 4, ease: 'sine.inOut' }, 4.3)
				.to(field, { scale: 1, duration: 1.5, ease: 'power2.inOut' }, 9.5)

				// ENTRANCE: bamboo flies in from high on the left, tilted and blurred, lands with a ripple, and
				// flows on into one full spin as it straightens up; a sheen as it faces front again
				.call(() => onbeat?.('drop'), [], 0)
				.fromTo(
					outer[b],
					{ x: () => -cw() * 1.4, y: () => -stage.offsetHeight * 0.85, autoAlpha: 1, filter: 'blur(10px)' },
					{ x: 0, y: 0, filter: 'blur(0px)', duration: 1.05, ease: 'expo.out' },
					0
				)
				// Each property is one unbroken tween, so the fly-in hands over to the spin without a seam
				.fromTo(outer[b], { rotation: -26 }, { rotation: 0, duration: 1.8, ease: 'expo.out' }, 0)
				.fromTo(spin[b], { rotationX: 55 }, { rotationX: 0, duration: 1.8, ease: 'expo.out' }, 0)
				.fromTo(spin[b], { rotationY: -40 }, { rotationY: 360, duration: 0.5 + turn, ease: 'power2.inOut' }, 0)
				.call(() => ripple(outer[b], 1.6), [], 0.32)
				.set(outer[b], { filter: 'none' }, 1.05) // keep the spin in 3D
				.fromTo(sheen[b], { xPercent: -100 }, { xPercent: 100, duration: 1, ease: 'power1.inOut' }, turn)

				// UNFOLD: bamboo stands on end and the others fan out from behind it, nearest first
				.call(() => onbeat?.('fan'), [], 2.2)
				.set(others.map((i) => outer[i]), { autoAlpha: 1 }, 2.2)
				.to(byReach.map((i) => outer[i]), { x: (k: number) => slot(byReach[k]).x, y: (k: number) => slot(byReach[k]).y, rotation: (k: number) => slot(byReach[k]).rotation, duration: 0.8, ease: 'back.out(1.4)', stagger: 0.08 }, 2.2)

				// HOLD: a glow along the fan, left to right
				.to([...cards.keys()].sort((x, y) => SLOT[cards[x].finish] - SLOT[cards[y].finish]).map((i) => glow[i]), { autoAlpha: 1, duration: 0.35, yoyo: true, repeat: 1, stagger: 0.1, ease: 'sine.inOut' }, 3.2)

				// X-RAY: the card slides up out of the pack along its own length, staying behind the cards in front
				// of it, while the rest dim and drop back; only once it is clear does it come to the front, turn
				// flat and settle, so it never passes through another card. Then it turns to line art and is tapped
				.call(() => onbeat?.('tap'), [], 4.3)
				.to(rest.map((i) => outer[i]), { y: (k: number) => slot(rest[k]).y + drop(), autoAlpha: 0.35, duration: 0.7, ease: 'power2.inOut' }, 4.3)
				.to(outer[t], { ...pulled(t), duration: 0.7, ease: 'power2.inOut' }, 4.3)
				.set(outer[t], { zIndex: 20 }, 5)
				.to(outer[t], { ...lift, duration: 0.7, ease: 'power3.inOut' }, 5)
				.call(() => (tapping = true), [], 5.7)
				.to(spin[t], { autoAlpha: 0, duration: 0.7, ease: 'power1.out' }, 5.7)
				.to(o, { p: 0.9, duration: 3.3, ease: 'none', onUpdate: () => (p = o.p) }, 5.7)
				.call(() => ripple(outer[t], 2.2), [], 7.25) // the phone meets the card (0.42 of the tap)
				.call(() => onbeat?.('open'), [], 7.7)

				// RETURN: colour fills back in; the card goes back above its place, drops behind the cards in front
				// while clear of them, and slides back in as the pack rises into place
				.to(spin[t], { autoAlpha: 1, duration: 0.6, ease: 'power1.inOut' }, 9)
				.to(o, { p: 1, duration: 0.4, ease: 'none', onUpdate: () => (p = o.p) }, 9)
				.call(() => (tapping = false), [], 9.45)
				.to(outer[t], { ...pulled(t), duration: 0.7, ease: 'power3.inOut' }, 9.5)
				.set(outer[t], { zIndex: depth(t) }, 10.2)
				.to(outer[t], { ...slot(t), duration: 0.6, ease: 'power2.inOut' }, 10.2)
				.to(rest.map((i) => outer[i]), { y: (k: number) => slot(rest[k]).y, autoAlpha: 1, duration: 0.6, ease: 'power2.inOut' }, 10.2)

				// GATHER: the fan folds back behind bamboo, then it all fades
				.to(others.map((i) => outer[i]), { x: 0, y: 0, rotation: 90, duration: 0.6, ease: 'power3.in' }, 11)
				.to(outer, { autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 11.5);
		};
		if (playing) play(0);
		ctl = {
			restart: () => {
				tl?.kill();
				play(loop + 1);
			},
			stop: () => tl?.pause(),
			hold: (on) => (on ? tl?.pause() : playing && tl?.resume())
		};

		const onVisible = () => (document.hidden ? tl?.pause() : playing && !paused && tl?.resume());
		document.addEventListener('visibilitychange', onVisible);
		return () => {
			ctl = null;
			tl?.kill();
			document.removeEventListener('visibilitychange', onVisible);
		};
	});
</script>

<div bind:this={stage} aria-hidden="true" class="stage relative w-full overflow-hidden select-none" class:hero>
	<div bind:this={field} class="absolute inset-0 will-change-transform">
		<DotMatrix bind:this={matrix} cx={0.5} cy={0.41} radius={0.7} strength={0.25} />
	</div>
	<div bind:this={camera} class="absolute inset-0 will-change-transform">
	{#each cards as c, i (c.id)}
		<div bind:this={outer[i]} class="invisible absolute top-(--cy) left-1/2 w-(--cw) will-change-transform">
			<span bind:this={glow[i]} class="glow invisible pointer-events-none absolute inset-0 rounded-lg"></span>
			<div bind:this={spin[i]} class="relative [transform-style:preserve-3d]">
				<div class="relative overflow-hidden rounded-lg [backface-visibility:hidden]">
					<NfcCard {name} meta="" finish={c.finish} texture={c.texture} />
					<span bind:this={sheen[i]} class="sheen pointer-events-none absolute inset-0 -translate-x-full"></span>
				</div>
				{#if c.finish === 'umber'}
					<!-- The back, seen half way through the spin -->
					<div class="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]"><NfcCard finish={c.finish} texture={c.texture} /></div>
				{/if}
			</div>
		</div>
	{/each}
	{#if tapping}
		<!-- The X-ray card and the tapping phone, lined up over the lifted card (0.12 card widths up) -->
		<div class="tap pointer-events-none absolute left-1/2 z-[30] -translate-x-1/2">
			<GearTapLoop {name} progress={p} class="max-w-none" />
		</div>
	{/if}
	</div>
</div>

<style>
	.stage {
		--cw: min(340px, 100vw - 32px); /* Home's card: 340px on phones, 420px from 760px */
		--cy: calc(var(--cw) * 0.6); /* room above for the upright fan */
		height: calc(var(--cw) * 1.4);
		background-image: radial-gradient(45% 40% at 50% 41%, color-mix(in srgb, var(--brand) 14%, transparent), transparent 75%);
	}
	/* GearTapLoop's card is 64% of its width, 4% down a 4:5 box: sized and placed so it sits on the lifted card */
	.tap {
		width: calc(var(--cw) / 0.64);
		top: calc(var(--cy) - var(--cw) * 0.5138);
	}
	.stage.hero {
		--cw: min(260px, 100vw - 32px);
	}
	@media (width >= 760px) {
		.stage {
			--cw: 420px;
		}
		.stage.hero {
			--cw: 340px;
		}
	}
	.glow {
		box-shadow: 0 0 36px color-mix(in srgb, var(--brand) 55%, transparent);
	}
	.sheen {
		background: linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, 0.35) 50%, transparent 70%);
	}
</style>
