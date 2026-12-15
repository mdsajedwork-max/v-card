<script module lang="ts">
	export type Finish = 'matte' | 'ember' | 'peach' | 'sun' | 'umber';
	export type Texture = 'pvc' | 'metal' | 'bamboo';
</script>

<script lang="ts">
	// NFC card front face, copied from the landing page (../neos-vcard NfcCard.svelte) without the QR
	// back side. variant 'band' is a 64px strip of the same face (finish, material, logo, NFC mark, no
	// name) for the top of a panel that clips it. `live` (the owner's own card) brings motion: from
	// 760px the landing tilt and glare follow a hovering pointer; under 760px a calm showcase loop sways
	// the card while a sheen passes, paused off screen and held after a tap. No motion with reduced
	// motion. Decorative: the parent carries the label.
	import { onMount } from 'svelte';
	import Logo from '#lib/Logo.svelte';

	let {
		name = '',
		meta = '',
		finish = 'matte',
		texture = 'pvc',
		variant = 'face',
		live = false
	}: { name?: string; meta?: string; finish?: Finish; texture?: Texture; variant?: 'face' | 'band'; live?: boolean } =
		$props();
	const band = $derived(variant === 'band');

	// Dark faces keep the orange logo; light/orange faces render it in one dark ink so it stays visible.
	const faces: Record<Finish, string> = {
		matte: 'bg-art-matte text-art-cream',
		ember: 'bg-art-ember text-on-brand mono-logo',
		peach: 'bg-art-peach text-on-brand mono-logo',
		sun: 'bg-art-sun text-on-brand mono-logo',
		umber: 'bg-art-umber text-art-cream'
	};

	let el: HTMLDivElement;
	let rx = $state(0);
	let ry = $state(0);
	let gx = $state(50);
	let gy = $state(30);
	let offscreen = $state(false);
	let held = $state(false);

	const canTilt = () =>
		live &&
		!document.documentElement.classList.contains('reduced') &&
		matchMedia('(width >= 760px) and (hover: hover) and (pointer: fine)').matches;

	function onMove(e: PointerEvent) {
		if (!canTilt()) return;
		const r = el.getBoundingClientRect();
		const px = (e.clientX - r.left) / r.width;
		const py = (e.clientY - r.top) / r.height;
		ry = (px - 0.5) * 18; // ±9deg
		rx = (0.5 - py) * 18;
		gx = px * 100;
		gy = py * 100;
	}
	function onLeave() {
		rx = ry = 0;
		gx = 50;
		gy = 30;
	}
	// A tap stops the phone showcase where it is
	const onDown = () => {
		if (live && matchMedia('(width < 760px)').matches) held = true;
	};

	onMount(() => {
		if (!live) return;
		const io = new IntersectionObserver(([entry]) => (offscreen = !entry.isIntersecting));
		io.observe(el);
		return () => io.disconnect();
	});
</script>

<div
	bind:this={el}
	aria-hidden="true"
	onpointermove={live ? onMove : undefined}
	onpointerleave={live ? onLeave : undefined}
	onpointerdown={live ? onDown : undefined}
	class="card relative overflow-hidden text-left {faces[finish]} {band
		? 'h-16 w-full'
		: 'aspect-[1.586] w-full rounded-lg shadow-card'}"
	class:is-live={live}
	class:is-paused={offscreen || held}
	style="--rx:{rx}deg; --ry:{ry}deg; --gx:{gx}%; --gy:{gy}%"
>
	{#if texture !== 'pvc'}<span class="tex-{texture} absolute inset-0"></span>{/if}
	<span class="glare absolute inset-0"></span>
	{#if live}<span class="sheen absolute inset-0"></span>{/if}
	<Logo label="" class="absolute h-auto {band ? 'top-4 left-5 w-[72px]' : 'top-[9%] left-[7%] w-[30%]'}" />
	<svg
		class="absolute {band ? 'top-3.5 right-5 w-4' : 'top-[8%] right-[7%] w-[8.5%]'}"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.5"
		stroke-linecap="round"
	>
		<path d="M8.5 7.5a6 6 0 0 1 0 9" /><path d="M12 5a9.5 9.5 0 0 1 0 14" /><path d="M15.5 2.5a13 13 0 0 1 0 19" />
		<circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none" />
	</svg>
	{#if !band}
		<span class="absolute bottom-[9%] left-[7%]">
			<span class="block text-[clamp(14px,6.2cqw,22px)] leading-tight font-normal tracking-tight">{name}</span>
			<span class="block text-[clamp(10px,3.6cqw,13px)] opacity-75">{meta}</span>
		</span>
	{/if}
</div>

<style>
	.card {
		container-type: inline-size;
		--logo-muted: color-mix(in srgb, currentColor 70%, transparent);
	}
	.mono-logo {
		--logo-accent: currentColor;
	}
	/* Material shows in the surface: brushed grain for metal, wood grain for bamboo */
	.tex-metal {
		background:
			repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.09) 0 1px, transparent 1px 3px),
			linear-gradient(115deg, rgba(255, 255, 255, 0.12), transparent 45%, rgba(0, 0, 0, 0.06));
	}
	.tex-bamboo {
		background:
			repeating-radial-gradient(ellipse 140% 40% at 15% 115%, rgba(0, 0, 0, 0.14) 0 1.5px, transparent 1.5px 9px),
			repeating-linear-gradient(8deg, rgba(255, 255, 255, 0.04) 0 2px, transparent 2px 14px);
	}
	.glare {
		background: radial-gradient(circle at var(--gx) var(--gy), rgba(255, 255, 255, 0.22), transparent 55%);
		transition: background var(--dur-base) var(--ease-out);
	}

	/* Tilt (from 760px; the handler only sets angles there) */
	.is-live {
		transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
		transition: transform var(--dur-slow) var(--ease-out);
	}

	/* Showcase loop under 760px: sway, and a sheen across the face in the middle third */
	.sheen {
		display: none;
		background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.18) 50%, transparent 65%);
		mix-blend-mode: soft-light;
		opacity: 0;
	}
	@media (width < 760px) {
		:global(html:not(.reduced)) .is-live {
			animation: showcase 6s ease-in-out infinite;
		}
		:global(html:not(.reduced)) .is-live .sheen {
			display: block;
			animation: sheen 6s ease-in-out infinite;
		}
		.is-paused,
		.is-paused .sheen {
			animation-play-state: paused;
		}
	}
	@keyframes showcase {
		0%,
		100% {
			transform: perspective(900px) rotateX(0deg) rotateY(0deg);
		}
		25% {
			transform: perspective(900px) rotateX(4deg) rotateY(-12deg);
		}
		50% {
			transform: perspective(900px) rotateX(0deg) rotateY(0deg);
		}
		75% {
			transform: perspective(900px) rotateX(-3deg) rotateY(12deg);
		}
	}
	@keyframes sheen {
		0%,
		33% {
			opacity: 0;
			transform: translateX(-120%);
		}
		40%,
		60% {
			opacity: 1;
		}
		67%,
		100% {
			opacity: 0;
			transform: translateX(120%);
		}
	}
</style>
