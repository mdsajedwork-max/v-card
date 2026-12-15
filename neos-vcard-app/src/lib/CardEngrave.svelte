<script lang="ts">
	// The Shop hero's second scene, "Your name, engraved" (about 8 s), over the dot field: a blank matte
	// card glides in at an angle; an orange laser beam runs along the name line and the user's name burns
	// in letter by letter (glowing orange, cooling to the card's ink); the logo and NFC mark trace in; the
	// card turns over to an engraved QR of the profile link, turns front again with a ripple, and holds.
	// playing: false stops it, true again starts it from the top; paused holds it where it is; onend after
	// each play, onprogress through it. Letters are real text split by grapheme, so Bangla stays whole.
	// Under reduced motion: the engraved card, still. Decorative: the hero carries the words.
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { encode } from 'uqr';
	import DotMatrix from '#lib/DotMatrix.svelte';
	import NfcCard from '#lib/NfcCard.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { active, profileUrl } from '#lib/profile.svelte.js';

	let {
		playing = true,
		paused = false,
		onend,
		onprogress
	}: { playing?: boolean; paused?: boolean; onend?: () => void; onprogress?: (p: number) => void } = $props();

	const name = $derived(active().name.trim() || t('your_name'));
	const letters = $derived([...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(name)].map((s) => s.segment));
	const qr = $derived(encode(profileUrl(active()), { ecc: 'M', border: 0 }));
	const modules = $derived(qr.data.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : ''))).join(''));

	let stage: HTMLDivElement;
	let card: HTMLDivElement;
	let flip: HTMLDivElement;
	let face: HTMLDivElement;
	let beam: HTMLSpanElement;
	let line: HTMLSpanElement;
	let matrix: DotMatrix;
	let ctl: { restart: () => void; stop: () => void; hold: (on: boolean) => void } | null = null;
	$effect(() => (playing ? ctl?.restart() : ctl?.stop()));
	$effect(() => ctl?.hold(paused));

	const ripple = () => {
		const s = stage.getBoundingClientRect();
		const c = card.getBoundingClientRect();
		matrix.ripple(1.8, c.left + c.width / 2 - s.left, c.top + c.height / 2 - s.top);
	};

	onMount(() => {
		const chars = () => [...line.querySelectorAll<HTMLSpanElement>('[data-ch]')];
		const marks = () => [...face.querySelectorAll<SVGElement>('.card > svg')];
		gsap.set(flip, { transformPerspective: 1000 });
		if (document.documentElement.classList.contains('reduced')) return;

		let tl: gsap.core.Timeline | null = null;
		const play = () => {
			const ch = chars();
			const o = { q: 0 };
			// The beam sits on the letter being burnt
			const aim = () => {
				const i = Math.min(ch.length - 1, Math.floor(o.q * ch.length));
				const el = ch[i];
				if (el) gsap.set(beam, { x: el.offsetLeft + el.offsetWidth * ((o.q * ch.length) % 1) });
				ch.forEach((c, k) => {
					if (k < o.q * ch.length && !c.dataset.lit) {
						c.dataset.lit = '1';
						gsap.fromTo(c, { color: 'var(--brand)', textShadow: '0 0 10px var(--brand)', opacity: 1 }, { color: 'var(--art-cream)', textShadow: '0 0 0px transparent', duration: 0.9, ease: 'power2.out' });
					}
				});
			};
			ch.forEach((c) => delete c.dataset.lit);
			tl = gsap.timeline({ onUpdate: () => onprogress?.(tl?.progress() ?? 0), onComplete: () => onend?.() });
			tl.set(ch, { opacity: 0, color: 'var(--art-cream)', textShadow: 'none' }, 0)
				.set(marks(), { opacity: 0 }, 0)
				.set(beam, { autoAlpha: 0, x: 0 }, 0)
				.set(flip, { rotationY: 0 }, 0)
				// GLIDE: in from the right at an angle, blurred while it is fast
				.fromTo(card, { x: () => stage.offsetWidth * 0.7, rotation: 6, autoAlpha: 0, filter: 'blur(8px)' }, { x: 0, rotation: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1, ease: 'expo.out' }, 0)
				.fromTo(flip, { rotationY: -35 }, { rotationY: 0, duration: 1.2, ease: 'expo.out' }, 0)
				.set(card, { filter: 'none' }, 1)
				// LASER: the name, letter by letter, at an even pace
				.to(beam, { autoAlpha: 1, duration: 0.2 }, 1)
				.to(o, { q: 1, duration: Math.min(2, 0.12 * ch.length + 0.4), ease: 'none', onUpdate: aim }, 1.1)
				.to(beam, { autoAlpha: 0, duration: 0.25 }, '>')
				// MARKS: the logo and NFC mark burn in the same way
				.fromTo(marks(), { opacity: 0, filter: 'drop-shadow(0 0 6px var(--brand))' }, { opacity: 1, filter: 'drop-shadow(0 0 0px transparent)', duration: 0.8, stagger: 0.2, ease: 'power2.out' }, 3.2)
				// TURN: to the engraved QR on the back, then front again with a ripple
				.to(flip, { rotationY: 180, duration: 1.1, ease: 'power2.inOut' }, 4.2)
				.to(flip, { rotationY: 360, duration: 1.1, ease: 'power2.inOut' }, 5.6)
				.call(ripple, [], 6.5)
				// HOLD
				.to({}, { duration: 1.2 }, 6.8);
		};
		play();
		ctl = {
			restart: () => {
				tl?.kill();
				play();
			},
			stop: () => tl?.pause(),
			hold: (on) => (on ? tl?.pause() : playing && tl?.resume())
		};
		if (!playing) ctl.stop();
		return () => {
			ctl = null;
			tl?.kill();
		};
	});
</script>

<div bind:this={stage} aria-hidden="true" class="stage relative w-full overflow-hidden select-none">
	<DotMatrix bind:this={matrix} cx={0.5} cy={0.5} radius={0.7} strength={0.25} />
	<div bind:this={card} class="absolute top-1/2 left-1/2 w-(--cw) -translate-x-1/2 -translate-y-1/2">
		<div bind:this={flip} class="relative [transform-style:preserve-3d]">
			<!-- Front: the matte card with the name drawn over its name line -->
			<div bind:this={face} class="relative [container-type:inline-size] [backface-visibility:hidden]">
				<NfcCard finish="matte" texture="pvc" />
				<span bind:this={line} class="absolute bottom-[9%] left-[7%] text-[clamp(14px,6.2cqw,22px)] leading-tight tracking-tight whitespace-pre text-art-cream">
					{#each letters as c, i (i)}<span data-ch>{c}</span>{/each}
					<span bind:this={beam} class="beam invisible absolute top-[-20%] left-0 h-[140%] w-0.5 rounded-full bg-brand"></span>
				</span>
			</div>
			<!-- Back: the profile's QR, engraved in the card's ink -->
			<div class="absolute inset-0 grid [transform:rotateY(180deg)] place-items-center overflow-hidden rounded-lg bg-art-matte shadow-card [backface-visibility:hidden]">
				<svg viewBox="0 0 {qr.size} {qr.size}" class="aspect-square w-[42%]" shape-rendering="crispEdges"><path d={modules} fill="var(--art-cream)" /></svg>
			</div>
		</div>
	</div>
</div>

<style>
	.stage {
		--cw: min(260px, 100vw - 32px);
		height: calc(var(--cw) * 1.4);
		background-image: radial-gradient(45% 40% at 50% 50%, color-mix(in srgb, var(--brand) 14%, transparent), transparent 75%);
	}
	@media (width >= 760px) {
		.stage {
			--cw: 340px;
		}
	}
	.beam {
		box-shadow:
			0 0 8px var(--brand),
			0 0 18px color-mix(in srgb, var(--brand) 60%, transparent);
	}
</style>
