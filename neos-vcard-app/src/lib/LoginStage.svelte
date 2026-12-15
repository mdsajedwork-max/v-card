<script lang="ts">
	// The login stage: a dark stage where the user's V Card, drawn as X-ray line art over a faint 0/1
	// field, wakes up as they sign in. It traces itself in on open; the typed phone or email traces onto its
	// name line and every keystroke ripples the field; focusing the password pulses the NFC mark and turns
	// the card slightly away (showing the password turns it back). shake() for a failed sign-in;
	// success() fills the line art into the real card with a ripple, then lifts it away, and resolves when
	// done. Under reduced motion: the finished card, still. Decorative: the form carries everything.
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import DotMatrix from '#lib/DotMatrix.svelte';
	import NfcCard from '#lib/NfcCard.svelte';
	import NfcLineArt from '#lib/NfcLineArt.svelte';
	import { cardFor } from '#lib/gear.svelte.js';
	import { store } from '#lib/profile.svelte.js';

	let { name = '', focus = null, shown = false }: { name?: string; focus?: 'id' | 'password' | null; shown?: boolean } = $props();

	// The user's own card face (the card of their active profile), for the moment it fills with colour
	const own = cardFor(store.activeId);
	const face = own ? { finish: own.finish, texture: own.texture } : { finish: 'matte' as const, texture: 'pvc' as const };
	const label = $derived(name.trim().slice(0, 24));

	let stage: HTMLDivElement;
	let card: HTMLDivElement;
	let art: HTMLDivElement;
	let real: HTMLDivElement;
	let matrix: DotMatrix;
	let t = $state(1);
	let pulse = $state(0);
	let still = $state(true);
	let pulsing: gsap.core.Tween | null = null;

	const ripple = (amp: number) => {
		const s = stage.getBoundingClientRect();
		const c = card.getBoundingClientRect();
		matrix.ripple(amp, c.left + c.width / 2 - s.left, c.top + c.height / 2 - s.top);
	};

	onMount(() => {
		still = document.documentElement.classList.contains('reduced');
		if (still) {
			gsap.set(art, { autoAlpha: 0 });
			gsap.set(real, { autoAlpha: 1 });
			return;
		}
		const o = { v: 0 };
		t = 0;
		const tw = gsap.to(o, { v: 1, duration: 1.4, ease: 'power1.inOut', onUpdate: () => (t = o.v) });
		return () => tw.kill();
	});

	// A ripple for each keystroke in the id field (the first run only records the starting text)
	let last: string | null = null;
	$effect(() => {
		if (last === null) return void (last = name);
		if (name === last) return;
		last = name;
		if (!still) ripple(0.8);
	});

	// Password focused: the NFC signal loops and the card turns slightly away, unless the password is shown
	$effect(() => {
		const onPassword = focus === 'password';
		const away = onPassword && !shown;
		if (still || !card) return;
		gsap.to(card, { rotationY: away ? -18 : 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
		pulsing?.kill();
		pulse = 0;
		if (onPassword) {
			const o = { v: 0 };
			pulsing = gsap.to(o, { v: 1, duration: 1.6, repeat: -1, ease: 'none', onUpdate: () => (pulse = o.v) });
		}
	});

	export function shake() {
		if (still) return;
		gsap.fromTo(card, { x: 0 }, { keyframes: { x: [-8, 8, -5, 5, 0] }, duration: 0.4, ease: 'power1.inOut' });
	}

	export function success(): Promise<void> {
		if (still) return Promise.resolve();
		pulsing?.kill();
		pulse = 0;
		return new Promise((done) => {
			gsap
				.timeline({ onComplete: () => done() })
				.to(card, { rotationY: 0, duration: 0.2, ease: 'power2.out' }, 0)
				.to(art, { autoAlpha: 0, duration: 0.4 }, 0)
				.to(real, { autoAlpha: 1, duration: 0.4 }, 0)
				.call(() => ripple(2.2), [], 0.15)
				.to(card, { y: -40, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 0.65);
		});
	}
</script>

<div bind:this={stage} data-theme="black" aria-hidden="true" class="stage relative grid place-items-center overflow-hidden bg-ground">
	<DotMatrix bind:this={matrix} cx={0.5} cy={0.5} radius={0.7} strength={0.25} />
	<div bind:this={card} class="card relative">
		<div bind:this={real} class="opacity-0"><NfcCard name={label} meta="" finish={face.finish} texture={face.texture} /></div>
		<div bind:this={art} class="absolute inset-0 text-ink"><NfcLineArt {t} {pulse} name={label} /></div>
	</div>
</div>

<style>
	.stage {
		perspective: 900px;
		height: 100%;
		transition: height var(--dur-slow) var(--ease-out);
	}
	.card {
		width: min(78%, 360px);
		transition: width var(--dur-slow) var(--ease-out);
	}
	/* Phones: the stage sits under the form */
	@media (width < 760px) {
		.stage {
			height: 38dvh;
		}
	}
	.stage {
		/* A soft brand glow behind the card */
		background-image: radial-gradient(50% 45% at 50% 50%, color-mix(in srgb, var(--brand) 14%, transparent), transparent 75%);
	}
</style>
