<script lang="ts">
	// Section 5: How it works. Pinned; vertical scroll slides a track of five step panels sideways, one per
	// step. The centred panel traces its line art in (orange tips) and plays its orange motion; the timeline's
	// progress line follows. Pure function of scroll position (freezes on stop, reverses on scroll up).
	// Without JS or with reduced motion: a static vertical list.
	import { onMount, tick } from 'svelte';
	import { snapPoints } from '#lib/snap.js';
	import StepArt from '#lib/components/ui/StepArt.svelte';
	import { t } from '#lib/i18n.svelte.js';

	const STEPS = 5;
	const LEAD = 0.5; // headline + timeline + first drawing before step 01 is settled
	const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

	let animated = $state(false);
	let raw = $state(LEAD + STEPS); // scroll progress in steps from the pin point
	let secH = $state(0);
	let frameW = $state(0);
	let mobile = $state(false);

	const el = {} as Record<'section' | 'stage', HTMLElement>;
	const geo = { pinAt: 0, step: 1 };

	function measure() {
		if (!el.section || !el.stage) return;
		const nav = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
		geo.step = innerHeight * (innerWidth < 640 ? 0.8 : 1);
		geo.pinAt = el.section.getBoundingClientRect().top + scrollY - nav;
		secH = el.stage.offsetHeight + (STEPS - 1 + LEAD) * geo.step + 200; // + short hold after step 05
		mobile = innerWidth < 860;
	}
	let raf = 0;
	const update = () => {
		raf = 0;
		raw = (scrollY - geo.pinAt) / geo.step;
		// scrolling back drops the colour from panels that move right of the centre
		reached = Math.min(reached, Math.floor(clamp(raw - LEAD, -1, STEPS - 1) + 0.02));
	};
	// Colour finish: a panel colours once it rests at the centre (~120ms without scrolling) and keeps it while
	// later panels play; `reached` is the last coloured panel.
	let reached = $state(-1);
	let rest = 0;
	const settle = () => {
		clearTimeout(rest);
		rest = setTimeout(() => {
			const k = Math.round(fx);
			if (Math.abs(fx - k) < 0.02) reached = Math.max(reached, k);
		}, 120);
	};
	const onScroll = () => {
		if (!raf) raf = requestAnimationFrame(update);
		settle();
	};

	// fx < 0 while the first panel is still drawing in; f is the track position (0..4)
	const fx = $derived(clamp(raw - LEAD, -1, STEPS - 1));
	const f = $derived(Math.max(0, fx));
	const active = $derived(Math.round(f));
	const enter = $derived(animated ? clamp((raw + 0.6) / (LEAD + 0.6)) : 1); // headline + timeline in

	// track geometry: panel width P, gap G; the active panel is centred in the frame
	const G = $derived(mobile ? 16 : 24);
	const P = $derived(mobile ? frameW : Math.min(560, frameW * 0.6));
	const shift = $derived((frameW - P) / 2 - f * (P + G));

	const panel = (i: number) => {
		if (!animated) return { o: 1, t: 1, m: 1 };
		const d = Math.abs(i - fx);
		if (i < fx) return { o: 1 - Math.min(1, d) * 0.65, t: 1, m: 1 }; // passed: stays drawn, reverses only on scroll up
		return {
			o: 1 - Math.min(1, d) * 0.65,
			t: clamp(1.15 - d * 1.4), // lines trace in as the panel nears the centre
			m: clamp((1 - d) * 2 - 1) // orange motion in the last half of arrival
		};
	};
	// Card outlines may run past the frame lines; their content only shows inside them.
	// Panel i's left edge in frame coordinates is shift + i * (P + G); the content box sits inside the padding.
	const clip = (i: number) => {
		const pad = mobile ? 20 : 24;
		const left = shift + i * (P + G);
		const l = Math.max(0, -left - pad);
		const r = Math.max(0, left + P - frameW - pad);
		return `clip-path: inset(-8px ${r}px -8px ${l}px)`;
	};
	const rise = () => {
		const v = ease(clamp(enter * 1.4));
		return `opacity:${v}; transform:translateY(${(1 - v) * 12}px)`;
	};

	onMount(() => {
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) return;
		animated = true;
		const unsnap = snapPoints(() => ({ points: Array.from({ length: STEPS }, (_, k) => geo.pinAt + (LEAD + k) * geo.step) }));
		let ro: ResizeObserver | undefined;
		tick().then(() => {
			measure();
			update();
			settle();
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
			clearTimeout(rest);
		};
	});
</script>

<section
	bind:this={el.section}
	id="how"
	data-theme="white"
	aria-labelledby="how-title"
	style={animated && secH ? `height:${secH}px` : undefined}
>
	<div
		bind:this={el.stage}
		class={animated ? 'sticky top-(--layout-nav-h) h-[calc(100dvh-var(--layout-nav-h))] overflow-x-clip' : ''}
	>
		<div class="vc-frame flex h-full flex-col justify-center {animated ? 'py-6' : 'py-24'}">
			<h2 id="how-title" class="heading-lg text-center max-md:text-[24px] max-md:leading-[30px]" style={rise()}>
				<span class="font-medium">{t('how_claim')}</span>
				<span class="text-ink-muted">{t('how_more')}</span>
			</h2>

			{#if animated}
				<!-- timeline: 01-05 on a hairline, orange progress to the current step -->
				<div class="relative mx-auto mt-8 w-full max-w-[640px] md:mt-10" aria-hidden="true">
					<div class="absolute top-1/2 right-[10%] left-[10%] h-px origin-left bg-line" style="transform:scaleX({enter})"></div>
					<div
						class="absolute top-1/2 left-[10%] h-px w-[80%] origin-left bg-brand"
						style="transform:scaleX({f / (STEPS - 1)}); box-shadow:0 0 8px var(--brand)"
					></div>
					<ol class="relative grid grid-cols-5">
						{#each t('how_steps') as _, i}
							<li class="flex justify-center">
								<span
									class="num grid size-9 place-items-center rounded-pill border bg-ground text-[11px] transition-colors duration-(--dur-slow)
										{i <= active ? 'border-brand text-brand-ink' : 'border-line text-ink-subtle'}"
									class:on={i === active}
									style="opacity:{clamp(enter * 2 - i * 0.15)}"
								>0{i + 1}</span>
							</li>
						{/each}
					</ol>
				</div>
			{/if}

			<!-- track (animated) or vertical list (fallback) -->
			<div class="mt-8 md:mt-10" bind:clientWidth={frameW}>
				<ol
					class={animated ? 'flex items-stretch' : 'grid gap-6 md:grid-cols-2'}
					style={animated ? `gap:${G}px; transform:translateX(${shift}px)` : undefined}
				>
					{#each t('how_steps') as s, i}
						{@const st = panel(i)}
						<li
							class="panel flex shrink-0 flex-col rounded-md border border-line bg-surface-card p-5 md:p-6"
							style={animated ? `width:${P}px; opacity:${st.o}` : undefined}
						>
							<div class="flex h-full flex-col" style={animated ? clip(i) : undefined}>
							<div class="mx-auto w-full max-w-[420px] text-ink">
								<StepArt
									step={i + 1}
									t={st.t}
									m={st.m}
									done={!animated || i <= reached}
									role={t('how_role')}
									roleOld={t('how_role_old')}
									roleNew={t('how_role_new')}
								/>
							</div>
							<p class="mt-4 text-[32px] leading-none font-bold text-ink opacity-15">0{i + 1}</p>
							<h3 class="heading-sm mt-1">{s.title}</h3>
							<p class="body-sm mt-1 text-ink-muted">{s.line}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>
		</div>
	</div>
</section>

<style>
	.panel {
		will-change: opacity;
	}
	.num.on {
		box-shadow: 0 0 0 4px var(--brand-tint);
	}
</style>
