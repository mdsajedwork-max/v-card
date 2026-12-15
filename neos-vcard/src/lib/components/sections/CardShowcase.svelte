<script lang="ts">
	// Section 2: card variants. Scrolling out of the hero carries the fan cards along a wavy path into a
	// stack; the section then pins and each scroll step flips the front card back in 3D to show the next
	// variant, with the spec panel in sync. Everything is a pure function of scroll position, so it reverses.
	// Without JS or with reduced motion it renders as a static list.
	import { onMount, tick } from 'svelte';
	import { snapPoints } from '#lib/snap.js';
	import NfcCard from '#lib/components/ui/NfcCard.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import { ArrowRight01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { variants, swatch } from '#lib/data/cards.js';


	// Types the text in place: chars start transparent (layout never shifts) and reveal one by one.
	function type(node: HTMLElement, delay = 0) {
		const text = node.textContent ?? '';
		if (!animated || matchMedia('(prefers-reduced-motion: reduce)').matches || !text) return;
		node.setAttribute('aria-label', text);
		node.textContent = '';
		const chars = [...text].map((c) => {
			const s = document.createElement('span');
			s.textContent = c;
			s.style.opacity = '0';
			s.setAttribute('aria-hidden', 'true');
			node.append(s);
			return s;
		});
		const per = Math.min(25, 450 / chars.length);
		const t0 = setTimeout(() => chars.forEach((c, i) => setTimeout(() => (c.style.opacity = '1'), i * per)), delay);
		return { destroy: () => clearTimeout(t0) };
	}

	const N = variants.length;
	const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

	let animated = $state(false);
	let p = $state(0); // showcase progress 0..N-1
	let tr = $state(0); // hero -> stack travel 0..1
	let secH = $state(0);
	const current = $derived(clamp(Math.round(p), 0, N - 1));

	const el = {} as Record<'section' | 'stage' | 'stack', HTMLElement>;
	// Layout measured on load/resize, never inside the frame loop. Positions are document coordinates.
	const geo = {
		pinAt: 1,
		step: 1,
		cardW: 1,
		sx: 0,
		sy: 0,
		fan: [] as { x: number; y: number; w: number; rot: number; hidden: boolean }[],
		glow: null as null | { x: number; y: number; w: number; h: number } // hero glow, doc coords
	};
	let heroFan: HTMLElement | null = null;
	let heroGlow: HTMLElement | null = null;

	function measure() {
		if (!el.section || !el.stack) return;
		const y0 = scrollY;
		const nav = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
		geo.step = innerHeight * (innerWidth < 640 ? 0.8 : 1);
		// one step per card change, then a short hold (~2 wheel notches) on the last card before section 3
		secH = innerHeight - nav + (N - 1) * geo.step + 200;
		const top = el.section.getBoundingClientRect().top + y0;
		geo.pinAt = Math.max(1, top - nav);
		const sr = el.stack.getBoundingClientRect();
		const gr = el.stage.getBoundingClientRect();
		geo.cardW = el.stack.offsetWidth;
		geo.sx = sr.left + sr.width / 2;
		geo.sy = top + (sr.top - gr.top) + sr.height / 2; // stage at its natural (unpinned) position
		const g = heroGlow?.getBoundingClientRect();
		geo.glow = g ? { x: g.left + g.width / 2, y: g.top + g.height / 2 + y0, w: g.width, h: g.height } : null;
		measureFan(y0);
	}

	// Fan start points. Skipped while the intro is still animating the fan (cards are stacked then);
	// update() retries on the first scroll after the intro.
	function measureFan(y0 = scrollY) {
		const stage = document.querySelector<HTMLElement>('#hero .stage');
		if (!stage || stage.getAnimations({ subtree: true }).length) {
			geo.fan = [];
			return;
		}
		const centre = document.querySelector<HTMLElement>('#hero [data-fan-i="0"]');
		geo.fan = variants.map((v) => {
			const slot = document.querySelector<HTMLElement>(`#hero [data-fan-i="${v.fanI}"]`);
			const hidden = !slot?.offsetParent;
			const s = hidden ? centre : slot;
			const r = s?.getBoundingClientRect();
			return r
				? { x: r.left + r.width / 2, y: r.top + r.height / 2 + y0, w: s!.offsetWidth, rot: hidden ? 0 : v.fanI * 6, hidden }
				: { x: geo.sx, y: geo.sy, w: geo.cardW, rot: 0, hidden: true };
		});
	}

	function update() {
		raf = 0;
		const y = scrollY;
		if (!geo.fan.length && y > 0) measureFan(y);
		tr = clamp(y / geo.pinAt);
		p = clamp((y - geo.pinAt) / geo.step, 0, N - 1);
		if (heroFan) heroFan.style.visibility = tr > 0 ? 'hidden' : '';
		if (heroGlow) heroGlow.style.visibility = tr > 0 ? 'hidden' : '';
	}
	let raf = 0;
	const onScroll = () => {
		if (!raf) raf = requestAnimationFrame(update);
	};

	// Which side faces the viewer: decided from the flip angle, not CSS backface-visibility
	// (Chrome and Firefox disagree on that inside scroll-driven 3D transforms).
	function showsBack(k: number) {
		const rel = k - p;
		if (!(rel > -1 && rel < 0)) return false;
		return Math.cos((-360 * ease(-rel) * Math.PI) / 180) < 0;
	}

	function cardStyle(k: number) {
		const rel = k - p;
		let tf: string;
		let op = 1;
		let z: number;
		if (rel > -1 && rel < 0) {
			// front card lifts up, tumbles over once (QR back shows at the top of the arc) and drops into the back slot
			const f = ease(-rel);
			const back = N - 1;
			const h = geo.cardW / 1.586;
			const arc = Math.sin(f * Math.PI);
			const y = -14 * back * f - arc * (h + 60); // clears the stack at the top of the arc
			const x = arc * 28; // drifts slightly right on the way over
			tf = `translate3d(${x}px, ${y}px, ${-60 * arc}px) rotateX(${-360 * f}deg) rotate(${6 * arc}deg) scale(${1 - 0.04 * back * f})`;
			z = f < 0.5 ? 2 * N + 1 : 0; // above the stack while rising, behind it once over the top
		} else {
			// resting in the stack; flipped cards sit at the back and move forward as others flip
			const d = rel >= 0 ? rel : rel + N;
			tf = `translateY(${-14 * d}px) scale(${1 - 0.04 * d})`;
			z = Math.round(2 * (N - d));
		}
		const f = geo.fan[k]; // empty until the first measure() after mount
		if (tr < 1 && f) {
			// hero -> stack: staggered, eased, swaying along a curved path
			const e = ease(clamp((tr - k * 0.1) / (1 - (N - 1) * 0.1)));
			const sc0 = f.w / (geo.cardW * (1 - 0.04 * k));
			const sc = sc0 + (1 - sc0) * e;
			const ox = (f.x - geo.sx) * (1 - e) + Math.sin(e * Math.PI) * 40 * (k % 2 ? 1 : -1);
			const oy = (f.y - (geo.sy - 14 * k)) * (1 - e);
			const rot = f.rot * (1 - e) + Math.sin(e * 2 * Math.PI) * 8;
			tf = `translate3d(${ox}px, ${oy}px, 0) rotate(${rot}deg) scale(${sc}) ${tf}`;
			if (f.hidden) op *= e;
		}
		return `transform:${tf}; opacity:${op}; z-index:${z}; visibility:${tr > 0 ? 'visible' : 'hidden'}`;
	}

	// Order button takes the active card's colour: [fill, text]
	const sw = (k: number) => swatch[variants[k].finish];
	// Base colour under the wave: stays the previous card's until the new colour has swept across
	let base = $state(0);

	// Section 2's glow (behind the stack) starts exactly where the hero glow is and travels with the cards
	const glowStyle = $derived.by(() => {
		const g = geo.glow;
		if (!g || !el.stack) return `opacity:${tr > 0 ? 1 : 0}`;
		const e = ease(tr);
		const sw = el.stack.offsetWidth * 1.3; // glow box below is the stack plus 15% each side
		const sh = el.stack.offsetHeight * 1.3;
		const dx = (g.x - geo.sx) * (1 - e);
		const dy = (g.y - geo.sy) * (1 - e);
		const sx = g.w / sw + (1 - g.w / sw) * e;
		const sy = g.h / sh + (1 - g.h / sh) * e;
		return `opacity:${tr > 0 ? 1 : 0}; transform: translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
	});

	// Manual flip of the front card (tap, click, keyboard, sideways swipe/drag): turns side to side on an inner
	// layer the scroll never touches; faces swap at the midpoint. Only while resting on a card; resets on scroll.
	const FLIP = 600;
	let flipped = $state(false);
	let showBack = $state(false);
	let dir = $state(1);
	let hinted = $state(false);
	let fine = $state(false);
	let swapT = 0;
	const resting = $derived(tr >= 1 && Math.abs(p - Math.round(p)) < 0.01);
	function turn(to: boolean) {
		flipped = to;
		clearTimeout(swapT);
		swapT = setTimeout(() => (showBack = to), FLIP / 2);
	}
	function flip(d = 1) {
		if (!resting) return;
		dir = d;
		hinted = true;
		turn(!flipped);
	}
	$effect(() => {
		if (!resting && flipped) turn(false);
	});
	let px = 0;
	let py = 0;
	let pressed = false;
	const onDown = (e: PointerEvent) => {
		px = e.clientX;
		py = e.clientY;
		pressed = true;
	};
	const onUp = (e: PointerEvent) => {
		if (!pressed) return;
		pressed = false;
		const dx = e.clientX - px;
		const dy = e.clientY - py;
		if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) flip(Math.sign(dx));
		else if (Math.hypot(dx, dy) < 8) flip(1);
	};
	const onKey = (e: KeyboardEvent) => {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		e.preventDefault();
		flip(1);
	};

	function focusVariant(k: number) {
		scrollTo({ top: geo.pinAt + k * geo.step });
	}

	onMount(() => {
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) return;
		animated = true;
		const unsnap = snapPoints(() => ({ points: variants.map((_, k) => geo.pinAt + k * geo.step) }));
		fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
		heroFan = document.querySelector('#hero .fan');
		heroGlow = document.querySelector('#hero .glow');
		let ro: ResizeObserver | undefined;
		tick().then(() => {
			measure();
			update();
			// body size changes on resize, font load and language switch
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
			clearTimeout(swapT);
			if (heroFan) heroFan.style.visibility = '';
			if (heroGlow) heroGlow.style.visibility = '';
		};
	});
</script>

{#snippet specs(k: number)}
	{@const v = t('variants')[k]}
	<div class="flex items-center gap-3">
		<p class="caption text-ink-subtle tabular-nums">{#key k}<span class="" use:type>{k + 1}</span>{/key} / {N}</p>
		<div class="flex gap-1" aria-hidden="true">
			{#each variants as _, i}
				<span class="h-1 w-6 rounded-pill transition-colors duration-500 {i === k ? 'bg-brand' : 'bg-line'}"></span>
			{/each}
		</div>
	</div>
	<h3 class="mt-2 text-[22px] leading-7 font-bold tracking-tight md:text-[28px] md:leading-9">{#key k}<span class="block" use:type>{v.name}</span>{/key}</h3>
	<p class="label mt-1 text-brand-ink">{#key k}<span class="block" use:type={60}>{v.material}</span>{/key}</p>
	<p class="mt-2 max-w-(--layout-readable) text-ink-muted max-md:body-sm md:mt-3 [@media(max-height:700px)]:max-md:hidden">{#key k}<span class="block" use:type={120}>{v.desc}</span>{/key}</p>
	<dl class="mt-4 max-w-[420px] border-t border-line max-md:grid max-md:grid-cols-2 max-md:gap-x-4 md:mt-6">
		{#each v.specs as [label, value], i}
			<div class="flex justify-between gap-4 border-b border-line py-2.5 max-md:flex-col max-md:gap-0 max-md:py-1.5">
				<dt class="text-ink-muted max-md:caption">{label}</dt>
				<dd class="text-right max-md:body-sm max-md:text-left">{#key k}<span class="block" use:type={180 + i * 40}>{value}</span>{/key}</dd>
			</div>
		{/each}
	</dl>
	<ul class="mt-5 flex flex-wrap gap-x-5 gap-y-2 max-md:hidden">
		{#each t('shared') as s}
			<li class="body-sm flex items-center gap-1.5 text-ink-muted">
				<span class="grid size-5 place-items-center rounded-pill bg-brand-tint text-brand-ink"><Icon icon={Tick02Icon} size={12} /></span>
				{s}
			</li>
		{/each}
	</ul>
	<div class="mt-4 flex flex-wrap items-center gap-4 md:mt-7 md:gap-5">
		<p><span class="text-[22px] leading-none font-light tabular-nums md:text-[28px]">{#key k}<span class="inline-block" use:type={300}>{variants[k].price}</span>{/key}</span> <span class="caption text-ink-subtle">{t('one_time')}</span></p>
		<a
			href="#programs"
			class="vc-btn wave-btn relative overflow-hidden"
			style="background:{sw(animated ? base : k)[0]}; color:{sw(k)[1]}"
			onfocus={() => animated && focusVariant(k)}
		>
			{#key k}
				<span class="wave" style="background:{sw(k)[0]}" onanimationend={() => (base = k)} aria-hidden="true"></span>
			{/key}
			<span class="relative">{t('order_this')}</span>
			<span class="vc-chev relative inline-flex"><Icon icon={ArrowRight01Icon} size={16} /></span>
		</a>
	</div>
{/snippet}

{#snippet heading()}
	<h2 id="cards-title" class="heading-lg max-md:text-[24px] max-md:leading-[30px]">
		<span class="block font-medium">{t('showcase_claim')}</span>
		<span class="block text-ink-muted">{t('showcase_more')}</span>
	</h2>
{/snippet}

<section
	bind:this={el.section}
	id="cards"
	data-theme="white"
	aria-labelledby="cards-title"
	style={animated && secH ? `height:${secH}px` : undefined}
>
	{#if animated}
		<div bind:this={el.stage} data-stage class="sticky top-(--layout-nav-h) h-[calc(100dvh-var(--layout-nav-h))]">
			<div class="vc-frame grid h-full content-center items-center gap-5 py-4 md:grid-cols-2 md:gap-16 md:py-6">
				<div class="order-2 md:order-1">
					{@render heading()}
					<p class="sr-only" aria-live="polite">{t('variants')[current].name}</p>
					<div class="mt-4 md:mt-8">{@render specs(current)}</div>
				</div>
				<div class="order-1 flex justify-center md:order-2 md:justify-end">
					<div
						bind:this={el.stack}
						data-stack
						class="relative mt-10 aspect-[1.586] w-full max-w-[240px] cursor-pointer touch-pan-y select-none [perspective:1200px] md:mt-6 md:max-w-[420px]"
						role="button"
						tabindex="0"
						aria-label={t('flip_card')}
						aria-pressed={flipped}
						onpointerdown={onDown}
						onpointerup={onUp}
						onpointercancel={() => (pressed = false)}
						onkeydown={onKey}
					>
						<div class="glow pointer-events-none absolute -inset-[15%] rounded-full" style={glowStyle} aria-hidden="true"></div>
						{#each variants as v, k}
							<div
								class="scard absolute inset-0"
								class:back={showsBack(k)}
								class:manual={k === current && showBack}
								style={cardStyle(k)}
								data-front-card={k === N - 1 || undefined}
							>
								<div class="turn" style={k === current ? `transform:perspective(1200px) rotateY(${flipped ? dir * 180 : 0}deg)` : undefined}>
									<div class="face face-front"><NfcCard finish={v.finish} texture={v.texture} name={v.name} meta={v.meta} tilt={k === current} /></div>
									<div class="face face-back"><NfcCard side="back" finish={v.finish} texture={v.texture} tilt={false} /></div>
								</div>
							</div>
						{/each}
						<p class="hint" class:off={hinted} aria-hidden="true">{t(fine ? 'flip_hint_mouse' : 'flip_hint_touch')}</p>
					</div>
				</div>
			</div>
		</div>
	{:else}
		<!-- Static list: no JS or reduced motion -->
		<div class="vc-frame py-16 sm:py-24">
			{@render heading()}
			{#each variants as v, k}
				<div class="mt-12 grid items-center gap-8 border-t border-line pt-12 md:grid-cols-2 md:gap-16">
					<div class="mx-auto w-full max-w-[380px] md:order-2">
						<NfcCard finish={v.finish} texture={v.texture} name={v.name} meta={v.meta} />
					</div>
					<div class="md:order-1">{@render specs(k)}</div>
				</div>
			{/each}
		</div>
	{/if}
</section>

<style>
	/* same look as the hero glow */
	.glow {
		background: var(--glow-brand);
		filter: blur(64px);
		will-change: transform;
	}
	/* Colour sweeps in from left to right, no fade */
	.wave {
		position: absolute;
		inset: 0;
		clip-path: inset(0 100% 0 0);
		animation: wave 650ms var(--ease-in-out) forwards;
	}
	@keyframes wave {
		to {
			clip-path: inset(0 0 0 0);
		}
	}
	.wave-btn {
		transition:
			color 0ms linear 320ms,
			transform var(--dur-fast) var(--ease-out),
			filter var(--dur-fast) var(--ease-out);
	}
	.wave-btn:hover {
		filter: brightness(1.08);
	}
	.scard {
		will-change: transform;
		transform-origin: 50% 50%;
	}
	/* two-sided card: only the side facing the viewer is shown */
	.face {
		position: absolute;
		inset: 0;
	}
	.face-back {
		transform: scaleY(-1); /* upright again once the card has turned over */
		visibility: hidden;
	}
	.scard.back .face-back {
		visibility: visible;
	}
	.scard.back .face-front {
		visibility: hidden;
	}
	/* manual flip: side-to-side turn on an inner layer; back mirrored for the Y axis */
	.turn {
		position: absolute;
		inset: 0;
		transition: transform 600ms var(--ease-in-out);
	}
	.scard.manual .face-front {
		visibility: hidden;
	}
	.scard.manual .face-back {
		visibility: visible;
		transform: scaleX(-1);
	}
	.hint {
		position: absolute;
		top: calc(100% + 18px);
		left: 0;
		right: 0;
		text-align: center;
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 10px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--ink-subtle);
		transition: opacity var(--dur-slow) var(--ease-out);
	}
	.hint.off {
		opacity: 0;
	}
</style>
