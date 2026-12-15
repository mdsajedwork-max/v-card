<script lang="ts">
	// Section 7: the V Card app. Pinned; the Home and post-details screens trace in as line art (top to
	// bottom, orange tips), the real screens are revealed through a soft top-to-bottom mask while the
	// lines dissolve, then a resume sheet slides out of the Home phone and builds while the stats count.
	// Scroll-linked and reversible. Without JS or with reduced motion: real screens + finished resume.
	import { onMount, tick } from 'svelte';
	import { snapPoints } from '#lib/snap.js';
	import PhoneLineArt from '#lib/components/ui/PhoneLineArt.svelte';
	import ScreenLineArt from '#lib/components/ui/ScreenLineArt.svelte';
	import { t } from '#lib/i18n.svelte.js';

	type Path = { d: string; y: number; tf?: string };
	const LEAD = 0.4;
	const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
	const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

	let animated = $state(false);
	let raw = $state(3 + LEAD);
	let secH = $state(0);
	let lines = $state<{ home: Path[]; post: Path[] }>({ home: [], post: [] });
	const el = {} as Record<'section' | 'stage', HTMLElement>;
	const geo = { pinAt: 0, step: 1 };

	function measure() {
		if (!el.section || !el.stage) return;
		const nav = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
		geo.step = innerHeight * (innerWidth < 640 ? 0.8 : 1);
		geo.pinAt = el.section.getBoundingClientRect().top + scrollY - nav;
		secH = el.stage.offsetHeight + (3 + LEAD) * geo.step + 200; // + short hold at the end
	}
	let raf = 0;
	const update = () => {
		raf = 0;
		raw = (scrollY - geo.pinAt) / geo.step;
	};
	const onScroll = () => {
		if (!raf) raf = requestAnimationFrame(update);
	};

	const D = $derived(animated ? clamp((raw + 0.6) / (LEAD + 1.6)) : 1); // draw: entry + step 1
	const R = $derived(animated ? clamp(raw - LEAD - 1) : 1); // reveal: step 2
	const C = $derived(animated ? clamp(raw - LEAD - 2) : 1); // resume: step 3
	const lit = $derived(!animated || C > 0.3);

	// mouse parallax + tilt (fine pointer, no reduced motion): -0.5..0.5 across the stage
	let mx = $state(0);
	let my = $state(0);
	const canMove = () =>
		matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
	function onMove(e: PointerEvent) {
		if (!canMove()) return;
		// measured against the visible stage, so the pointer works anywhere in the section
		const r = (el.stage ?? (e.currentTarget as HTMLElement)).getBoundingClientRect();
		hover = true;
		mx = (e.clientX - r.left) / r.width - 0.5;
		my = (e.clientY - r.top) / r.height - 0.5;
	}
	const onLeave = () => {
		mx = my = 0;
		hover = false;
	};

	// Binary matrix behind the section: 0s and 1s (stable per cell); near the pointer they grow and glow orange
	const cv: { c?: HTMLCanvasElement } = {};
	let hover = $state(false);
	function paint() {
		const c = cv.c;
		const g = c?.getContext('2d');
		if (!c || !g) return;
		const dpr = devicePixelRatio || 1;
		const w = c.clientWidth;
		const h = c.clientHeight;
		if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
			c.width = Math.round(w * dpr);
			c.height = Math.round(h * dpr);
		}
		g.setTransform(dpr, 0, 0, dpr, 0, 0);
		g.clearRect(0, 0, w, h);
		const px = (mx + 0.5) * w;
		const py = (my + 0.5) * h;
		const S = 22; // grid spacing
		const REACH = 180; // glow radius around the pointer
		g.textAlign = 'center';
		g.textBaseline = 'middle';
		let size = 0;
		for (let j = 0, y = S / 2; y < h; j++, y += S)
			for (let i = 0, x = S / 2; x < w; i++, x += S) {
				const k = hover ? Math.max(0, 1 - Math.hypot(x - px, y - py) / REACH) : 0;
				const s = Math.round(9 + k * k * 7);
				if (s !== size) g.font = `500 ${(size = s)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
				g.fillStyle = k > 0 ? `rgba(243,146,77,${0.08 + k * 0.5})` : 'rgba(255,255,255,0.05)';
				const bit = (Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1; // fixed pseudo-random digit per cell
				g.fillText(Math.abs(bit) < 0.5 ? '0' : '1', x, y);
			}
	}
	let paintRaf = 0;
	$effect(() => {
		void mx, my, hover; // repaint when the pointer moves
		cancelAnimationFrame(paintRaf);
		paintRaf = requestAnimationFrame(paint);
	});
	// depth: back phone drifts least, resume most; Home phone and resume tilt toward the pointer
	const depth = (k: number, tilt = 0) =>
		`translate3d(${mx * 14 * k}px, ${my * 10 * k}px, 0) perspective(1000px) rotateY(${mx * tilt}deg) rotateX(${-my * tilt}deg)`;

	// soft top-to-bottom masks: colour arrives where the lines dissolve (no scan line)
	const edge = $derived(R * 130 - 30);
	const colourMask = $derived(`mask-image:linear-gradient(to bottom,#000 ${edge}%,transparent ${edge + 30}%)`);
	const lineMask = $derived(`mask-image:linear-gradient(to bottom,transparent ${edge}%,#000 ${edge + 30}%)`);
	const rise = (v: number) => {
		const x = ease(v);
		return `opacity:${x}; transform:translateY(${(1 - x) * 10}px)`;
	};
	const row = (i: number) => rise(span(C, 0.25 + i * 0.09, 0.45 + i * 0.09));

	const experience = [
		{ role: 'CEO, NeosCoder Ltd', when: 'Jan 2026 – Present', feed: true },
		{ role: 'Head of Product, NeosCoder', when: '2021 – 2025' },
		{ role: 'Product Manager, BrainStation 23', when: '2018 – 2021' }
	];

	onMount(() => {
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) return;
		animated = true;
		const unsnap = snapPoints(() => ({ points: [geo.pinAt + (LEAD + 3) * geo.step] })); // line art, real mockup and CV in one scroll
		import('#lib/data/screens.json').then((m) => (lines = m.default as typeof lines)); // lazy: ~70KB gz
		let ro: ResizeObserver | undefined;
		tick().then(() => {
			measure();
			update();
			ro = new ResizeObserver(() => {
				measure();
				update();
				paint();
			});
			ro.observe(document.body);
		});
		addEventListener('scroll', onScroll, { passive: true });
		return () => {
			unsnap();
			removeEventListener('scroll', onScroll);
			ro?.disconnect();
			cancelAnimationFrame(raf);
		};
	});
</script>

{#snippet phone(src: string, paths: Path[], cv: boolean)}
	<PhoneLineArt t={animated ? span(D, 0, 0.35) : 1} fill="#0e0e0f" lines={animated ? 1 - 0.7 * R : 0.3}>
		<div class="relative h-full w-full bg-[#1c1c1c]">
			<img {src} alt="" loading="lazy" width="360" height="800" class="absolute inset-0 h-full w-full object-cover" style={animated ? colourMask : undefined} />
			{#if animated && R < 1}
				<div class="absolute inset-0 bg-ground text-ink" style={lineMask}>
					<ScreenLineArt {paths} t={span(D, 0.2, 1)} />
				</div>
			{/if}
			{#if cv}
				<!-- the CV tile lights up: the resume comes from here -->
				<span class="cv-tile" style="opacity:{animated ? Math.min(1, C * 6) : 1}"></span>
			{/if}
		</div>
	</PhoneLineArt>
{/snippet}

<section
	bind:this={el.section}
	id="app"
	data-theme="black"
	onpointermove={onMove}
	onpointerleave={onLeave}
	aria-labelledby="app-title"
	style={animated && secH ? `height:${secH}px` : undefined}
>
	<div bind:this={el.stage} class="relative {animated ? 'sticky top-(--layout-nav-h) h-[calc(100dvh-var(--layout-nav-h))] overflow-x-clip' : ''}">
		<canvas bind:this={cv.c} class="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true"></canvas>
		<div class="vc-frame relative grid h-full content-center items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 {animated ? 'py-6' : 'py-24'}">
			<!-- copy + stats -->
			<div style={animated ? rise(clamp((raw + 0.6) / 0.8)) : undefined}>
				<h2 id="app-title" class="heading-lg max-md:text-[24px] max-md:leading-[30px]">
					<span class="font-medium">{t('app_title')}</span>
					<span class="text-ink-muted">{t('app_more')[0]}<span class="claim" class:lit>{t('app_more')[1]}</span></span>
				</h2>
				<p class="mt-4 max-w-(--layout-readable) text-ink-muted max-md:hidden">{t('app_body')}</p>
				<ul class="mt-6 grid max-w-[420px] grid-cols-2 border-y border-line md:mt-8">
					{#each t('app_stats') as s, i}
						{@const v = animated ? ease(span(C, 0.15, 0.7)) : 1}
						<li class="stat border-l border-line px-4 py-4 first:border-l-0 first:pl-0 md:py-5">
							<p class="idx text-[32px] leading-none font-bold text-ink opacity-15">0{i + 1}</p>
							<p class="val mt-2 text-[28px] leading-none font-light tracking-tight tabular-nums md:text-[34px]">
								{i === 0 ? Math.round(99 * v) : Math.round(60 * (1 - v))}{s.unit}
							</p>
							<p class="caption mt-2 text-ink-muted">{s.label}</p>
						</li>
					{/each}
				</ul>
				<div class="mt-6 flex items-center gap-4 max-md:hidden">
					<a href="#app" class="vc-btn vc-btn--secondary">{t('app_cta')}</a>
					<span class="caption text-ink-subtle">{t('app_platforms')}</span>
				</div>
			</div>

			<!-- phones + resume -->
			<div class="stage relative mx-auto w-full" role="img" aria-label={t('app_screens_label')}>
				<div class="ph ph-post text-ink max-md:hidden" style="transform:{depth(0.5)}">{@render phone('/post%20detais.png', lines.post, false)}</div>
				<div class="ph ph-home text-ink" style="transform:{depth(1, 6)}">{@render phone('/Home.png', lines.home, true)}</div>

				<!-- resume: a PDF generated from the profile; slides out of the Home phone, then builds -->
				<div
					data-theme="white"
					class="sheet"
					style={animated
						? `opacity:${span(C, 0, 0.2)}; transform:${depth(1.6, 8)} translateX(${(1 - ease(span(C, 0, 0.45))) * -60}%) rotate(${2 * ease(span(C, 0, 0.45))}deg)`
						: `transform:${depth(1.6, 8)} rotate(2deg)`}
				>
					<span class="glare" style="--gx:{(mx + 0.5) * 100}%; --gy:{(my + 0.5) * 100}%" aria-hidden="true"></span>
					<div class="file">
						<span class="pdf">PDF</span>
						<span class="min-w-0 flex-1 truncate">Tahmid_Alam_CV.pdf</span>
						<svg viewBox="0 0 16 16" class="size-[4.4cqw] shrink-0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M3 13h10" /></svg>
					</div>
					<div class="page">
						<div class="flex items-center gap-[3.5cqw]" style={row(0)}>
							<span class="photo"></span>
							<span class="min-w-0">
								<span class="block text-[7.4cqw] leading-tight font-medium tracking-tight">Tahmid Alam</span>
								<span class="block text-[4.2cqw] text-ink-muted">MD-CEO · NeosCoder Ltd</span>
								<span class="block font-mono text-[3.2cqw] text-ink-subtle">Dhaka · vcard.me/tahmid</span>
							</span>
						</div>
						<span class="mt-[4cqw] block h-[0.6cqw] w-[14cqw] rounded-pill bg-brand" style={row(1)}></span>
						<p class="hd mt-[4cqw]" style={row(1)}>{t('app_cv').exp_h}</p>
						{#each experience.slice(0, 2) as x, i}
							<div class="mt-[2.6cqw] border-l-2 pl-[2.6cqw] {x.feed ? 'border-brand' : 'border-line'}" style={row(2 + i)}>
								<p class="flex items-baseline justify-between gap-[2cqw] text-[4.4cqw] leading-snug font-medium">
									<span class="truncate">{x.role}</span>
									<span class="shrink-0 font-mono text-[3.2cqw] font-normal text-ink-subtle">{x.when}</span>
								</p>
								{#if x.feed}<p class="text-[3.4cqw] text-brand-ink">{t('app_cv').from_feed}</p>{/if}
							</div>
						{/each}
						<p class="hd mt-[4.5cqw]" style={row(4)}>{t('app_cv').skills_h}</p>
						<p class="mt-[1.8cqw] flex flex-wrap gap-[1.6cqw]" style={row(4)}>
							{#each ['Leadership', 'Product', 'Strategy', 'SaaS'] as sk}<span class="rounded-sm border border-line px-[2cqw] py-[0.8cqw] text-[3.6cqw]">{sk}</span>{/each}
						</p>
						<p class="foot" style={row(5)}>{t('app_cv').footer}</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.stage {
		height: min(560px, 66vh);
		max-width: 720px;
	}
	/* two phones stacked on the left (post details behind), resume on the right */
	.ph {
		position: absolute;
		transition: transform var(--dur-slow) var(--ease-out);
		top: 0;
		bottom: 0;
	}
	.ph-post {
		left: 0;
		top: 8%;
		bottom: -8%;
		z-index: 1;
	}
	.ph-home {
		left: 21%;
		z-index: 2;
	}
	.glare {
		position: absolute;
		inset: 0;
		z-index: 1;
		pointer-events: none;
		background: radial-gradient(circle at var(--gx) var(--gy), rgba(255, 255, 255, 0.5), transparent 50%);
		mix-blend-mode: soft-light;
	}
	.stat .idx,
	.stat .val {
		transition:
			opacity var(--dur-base) var(--ease-out),
			color var(--dur-base) var(--ease-out);
	}
	.stat:hover .idx {
		opacity: 0.35;
	}
	.stat:hover .val {
		color: var(--brand);
	}
	.cv-tile {
		position: absolute;
		left: 51.1%;
		top: 48.3%;
		width: 21.1%;
		height: 10%;
		border: 2px solid var(--brand);
		border-radius: 14%;
		box-shadow:
			0 0 10px var(--brand),
			inset 0 0 8px color-mix(in srgb, var(--brand) 50%, transparent);
	}
	.sheet {
		position: absolute;
		right: 0;
		top: 50%;
		z-index: 3;
		width: 44%;
		margin-top: -38%;
		overflow: hidden;
		border-radius: 8px;
		background: var(--surface-card);
		color: var(--ink);
		box-shadow: var(--shadow-lift);
		container-type: inline-size;
		will-change: transform, opacity;
	}
	.file {
		display: flex;
		align-items: center;
		gap: 2.4cqw;
		padding: 2.6cqw 4cqw;
		border-bottom: 1px solid var(--line);
		background: var(--surface-sunken);
		font-family: var(--font-mono);
		font-size: 3.4cqw;
		color: var(--ink-muted);
	}
	.pdf {
		padding: 0.6cqw 1.8cqw;
		border-radius: 1.2cqw;
		background: var(--brand);
		color: var(--on-brand);
		font-size: 3cqw;
		font-weight: 600;
	}
	.page {
		position: relative;
		aspect-ratio: 1 / 1.3;
		padding: 6cqw 6.5cqw;
	}
	.photo {
		flex: none;
		width: 15cqw;
		height: 15cqw;
		border-radius: 50%;
		/* face from the Home screen's profile photo (360x800 screen, crop ~ x30-150, y130-250) */
		background: url('/Home.png') 12.5% 19% / 300% auto no-repeat;
		box-shadow: 0 0 0 1px var(--line);
	}
	.hd {
		font-family: var(--font-mono);
		font-size: 3.2cqw;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--ink-subtle);
	}
	.foot {
		position: absolute;
		left: 6.5cqw;
		right: 6.5cqw;
		bottom: 4.5cqw;
		padding-top: 2cqw;
		border-top: 1px solid var(--line);
		font-family: var(--font-mono);
		font-size: 3cqw;
		color: var(--ink-subtle);
	}
	@media (width < 860px) {
		.stage {
			height: min(400px, 52vh);
		}
		.ph-home {
			left: 2%;
		}
		.sheet {
			width: 54%;
			margin-top: -30%;
		}
	}
	.claim {
		transition: color 600ms var(--ease-out);
	}
	.claim.lit {
		color: var(--brand);
		animation: claim-glow 1800ms var(--ease-out);
	}
	@keyframes claim-glow {
		30% {
			text-shadow:
				0 0 14px var(--brand),
				0 0 32px color-mix(in srgb, var(--brand) 60%, transparent);
		}
	}
</style>
