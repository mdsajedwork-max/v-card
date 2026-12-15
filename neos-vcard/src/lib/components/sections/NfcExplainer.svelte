<script lang="ts">
	// Section 3: what NFC is. Section 2's front card follows the scroll down, turns into an X-ray line
	// drawing of itself (outline, logo, name, plus the coil and chip inside), lands centred and the text rises in.
	// Fully scroll-linked (q is a pure function of scrollY): stop scrolling and it freezes, scroll up and
	// it reverses. Without JS or with reduced motion it renders the final state.
	import { onMount, tick } from 'svelte';
	import { snapPoints } from '#lib/snap.js';
	import NfcCard from '#lib/components/ui/NfcCard.svelte';
	import NfcLineArt from '#lib/components/ui/NfcLineArt.svelte';
	import HandLineArt from '#lib/components/ui/HandLineArt.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { variants } from '#lib/data/cards.js';

	const front = variants[variants.length - 1]; // the card that ends section 2 in front
	const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
	const span = (a: number, b: number) => clamp((q - a) / (b - a)); // 0..1 within [a, b] of q

	let animated = $state(false);
	let q = $state(1); // 0..1 progress; 1 = final state (fallback)
	let y = $state(0);
	let secH = $state(0);

	const el = {} as Record<'section' | 'stage' | 'slot', HTMLElement>;
	// document/viewport geometry, measured on load and resize only
	const geo = { s0: 0, s3: 0, nav: 72, pin: 0, P: 1, hold: 0, slotOff: 0, slotX: 0, slotW: 1, cx2: 0, cy2: 0, w2: 1 };

	function measure() {
		if (!el.section || !el.stage || !el.slot) return;
		const sy = scrollY;
		geo.nav = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
		const step = innerHeight * (innerWidth < 640 ? 0.8 : 1);
		geo.P = 1.5 * step; // pinned scroll that drives the animation
		geo.hold = 200; // then a short hold (~2 wheel notches) before the next section
		const stageH = el.stage.offsetHeight;
		secH = stageH + geo.P + geo.hold;
		geo.s3 = el.section.getBoundingClientRect().top + sy;
		geo.s0 = geo.s3 - innerHeight; // section 3 top at the viewport bottom = section 2 unpins
		geo.pin = geo.s3 - geo.nav;
		const gr = el.stage.getBoundingClientRect();
		const sr = el.slot.getBoundingClientRect();
		geo.slotOff = sr.top - gr.top + sr.height / 2; // slot centre within the stage
		geo.slotX = sr.left + sr.width / 2;
		geo.slotW = el.slot.offsetWidth;
		// section 2's front card at rest, in viewport coordinates while section 2 is pinned
		const stack = document.querySelector<HTMLElement>('#cards [data-stack]');
		const stage2 = document.querySelector<HTMLElement>('#cards [data-stage]');
		if (stack && stage2) {
			const r = stack.getBoundingClientRect();
			const g = stage2.getBoundingClientRect();
			geo.w2 = stack.offsetWidth;
			geo.cx2 = r.left + r.width / 2;
			geo.cy2 = geo.nav + (r.top - g.top) + r.height / 2;
		}
	}

	let raf = 0;
	function update() {
		raf = 0;
		y = scrollY;
		q = clamp((y - geo.s0) / (geo.pin + geo.P - geo.s0));
		const s2 = document.getElementById('cards');
		if (s2) s2.toggleAttribute('data-handoff', q > 0); // hides section 2's front card (CSS below)
	}
	const onScroll = () => {
		if (!raf) raf = requestAnimationFrame(update);
	};

	// Card offset from its landing slot: starts on section 2's front card, eases into the slot
	const cardStyle = $derived.by(() => {
		if (!animated) return '';
		const e = ease(clamp(q / 0.35));
		// where section 2's front card is now (pinned until s0, then scrolling away)
		const startY = geo.cy2 - Math.max(0, y - geo.s0);
		// where the slot is now (scrolling in, pinned, then scrolling out)
		const slotY =
			y < geo.pin ? geo.s3 + geo.slotOff - y : y <= geo.pin + geo.P + geo.hold ? geo.nav + geo.slotOff : geo.s3 + geo.P + geo.hold + geo.slotOff - y;
		const dx = (1 - e) * (geo.cx2 - geo.slotX) + Math.sin(e * Math.PI) * 30;
		const dy = (1 - e) * (startY - slotY);
		const sc = geo.w2 / geo.slotW + (1 - geo.w2 / geo.slotW) * e;
		const rot = -Math.sin(e * Math.PI) * 6;
		return `transform: translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg) scale(${sc}); visibility:${q > 0 ? 'visible' : 'hidden'}`;
	});

	const colour = $derived(animated ? 1 - span(0.2, 0.65) : 0); // coloured face fades out
	const draw = $derived(animated ? span(0.2, 0.7) : 1); // line art draws in
	const pulse = $derived(animated ? span(0.85, 1) : 0);
	const hands = $derived(animated ? span(0.36, 0.98) : 1); // hands trace themselves bottom-to-top, slowly, after the card lands
	// settled once the text has risen (q 0.85): title lights up orange, chip beams now and then
	// (time-based, not scroll-linked). Starts while the visitor is still reading, not at the exit.
	const settled = $derived(!animated || q >= 0.85);
	const rise = (a: number, b: number) => {
		const v = animated ? ease(span(a, b)) : 1;
		return `opacity:${v}; transform:translateY(${(1 - v) * 12}px)`;
	};

	onMount(() => {
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) return;
		animated = true;
		const unsnap = snapPoints(() => ({ points: [geo.pin + geo.P] }));
		let ro: ResizeObserver | undefined;
		tick().then(() => {
			measure();
			update();
			ro = new ResizeObserver(() => {
				measure();
				update();
			});
			ro.observe(document.body);
		});
		addEventListener('scroll', onScroll, { passive: true });
		return () => {
			unsnap();
			removeEventListener('scroll', onScroll);
			ro?.disconnect();
			cancelAnimationFrame(raf);
			document.getElementById('cards')?.removeAttribute('data-handoff');
		};
	});
</script>

<section
	bind:this={el.section}
	id="nfc"
	data-theme="black"
	aria-labelledby="nfc-title"
	class="relative z-10"
	style={animated && secH ? `height:${secH}px` : undefined}
>
	<div
		bind:this={el.stage}
		class="{animated ? 'sticky top-(--layout-nav-h) h-[calc(100dvh-var(--layout-nav-h))]' : ''} relative overflow-visible"
	>
		<!-- Hands with phones reaching for the card from outside the frame lines (wide screens only) -->
		<div class="hands pointer-events-none absolute inset-0 text-ink" aria-hidden="true">
			<div class="hand hand-l"><HandLineArt reveal={hands} /></div>
			<div class="hand hand-r"><div class="h-full -scale-x-100"><HandLineArt reveal={hands} /></div></div>
		</div>
		<div class="vc-frame flex h-full flex-col items-center justify-center gap-6 text-center md:gap-8 {animated ? 'py-10' : 'py-24'}">
			<h2 id="nfc-title" class="heading-lg max-md:text-[26px] max-md:leading-[32px]" style={rise(0.6, 0.72)}>
				<span class="claim font-medium" class:lit={settled}>{t('nfc_claim')}</span>
				<span class="text-ink-muted">{t('nfc_more')}</span>
			</h2>

			<div bind:this={el.slot} class="relative w-[min(480px,78vw)] max-md:w-[min(300px,78vw)] min-[1024px]:max-[1455px]:w-[360px]">
				<div class="card relative" style={cardStyle} role="img" aria-label={t('nfc_art_label')}>
					{#if colour > 0}
						<div class="absolute inset-0" style="opacity:{colour}">
							<NfcCard finish={front.finish} texture={front.texture} name={front.name} meta={front.meta} tilt={false} />
						</div>
					{/if}
					<div class="relative text-ink">
						<NfcLineArt t={draw} {pulse} beaming={settled} name={front.name} meta={front.meta} />
					</div>
				</div>
			</div>

			<div class="w-full max-w-[760px]">
				<p class="mx-auto max-w-(--layout-readable) text-ink-muted max-md:body-sm" style={rise(0.68, 0.8)}>{t('nfc_body')}</p>
				<!-- facts as hairline cells (design system StatRow pattern) -->
				<ul class="mt-6 grid grid-cols-3 border-y border-line md:mt-8">
					{#each t('nfc_facts') as f, i}
						<li class="border-l border-line px-3 py-4 text-left first:border-l-0 md:px-6 md:py-6" style={rise(0.72 + i * 0.04, 0.84 + i * 0.04)}>
							<p class="text-[11px] leading-4 text-brand-ink" aria-hidden="true">0{i + 1}</p>
							<p class="mt-2 text-[26px] leading-none font-light tracking-tight tabular-nums md:text-[34px]">{f.stat}</p>
							<p class="caption mt-2 text-ink-muted">{f.label}</p>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>

<style>
	/* Hands reach for the card. Desktop (>= 1456px): outside the 1264px frame (line at 50% +/- 632px),
	   16px clear of it. Laptop (1024-1455px): no room outside the frame, so they sit at the screen edges with the
	   outer third of each hand cut off (phone side ~210px in from the edge); the card is 360px there.
	   Tablets and phones: hidden. Each pivots on its phone tip, so the tilt swings the arm outward. */
	.hands {
		display: none;
		overflow: clip;
		--hx: calc(50vw - 210px); /* distance from the centre to the hand's phone side */
		--hh: 62%; /* hand height */
		--ht: 24%; /* hand top */
	}
	@media (min-width: 1024px) {
		.hands {
			display: block;
		}
	}
	@media (min-width: 1456px) {
		.hands {
			--hx: calc(632px + 16px);
			--hh: 64%;
			--ht: 24%;
		}
	}
	.hand {
		position: absolute;
		top: var(--ht);
		height: var(--hh);
		aspect-ratio: 1278 / 1760; /* the art's cropped viewBox */
	}
	/* shifted in by 8% of the hand's width so the fingers sit close to the line / card;
	   the phone's top corner leans slightly past it */
	.hand-l {
		right: calc(50% + var(--hx));
		transform-origin: 100% 0;
		transform: translateX(8%) rotate(10deg);
	}
	.hand-r {
		left: calc(50% + var(--hx));
		transform-origin: 0 0;
		transform: translateX(-8%) rotate(-10deg);
	}
	/* "One tap." turns orange and glows for a moment once the animation has settled */
	.claim {
		transition: color 600ms var(--ease-out);
	}
	.claim.lit {
		color: var(--brand);
		animation: claim-glow 1800ms var(--ease-out);
	}
	@keyframes claim-glow {
		0% {
			text-shadow: 0 0 0 transparent;
		}
		30% {
			text-shadow:
				0 0 14px var(--brand),
				0 0 32px color-mix(in srgb, var(--brand) 60%, transparent);
		}
		100% {
			text-shadow: 0 0 0 transparent;
		}
	}
	.card {
		will-change: transform;
		transform-origin: 50% 50%;
	}
	/* while the card is handed over, section 2's own front card is hidden */
	:global(#cards[data-handoff] [data-front-card]) {
		visibility: hidden !important;
	}
</style>
