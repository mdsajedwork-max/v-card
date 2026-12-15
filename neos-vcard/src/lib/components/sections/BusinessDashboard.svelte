<script lang="ts">
	// Section 6: business dashboard. A white product-UI panel on the off-white band (no line art).
	// Pinned: the panel lifts in, step 1 builds the owner's analytics (counters, chart, map, activity),
	// step 2 slides the switch to the business portal (talent search). Calm, scroll-linked, reversible.
	// Without JS or with reduced motion both views render fully built, one under the other.
	import { onMount, tick } from 'svelte';
	import { snapPoints } from '#lib/snap.js';
	import { t } from '#lib/i18n.svelte.js';
	import { kpis, series, cities, activity, candidates } from '#lib/data/dashboard.js';
	import { faceStyle } from '#lib/faces.js';

	const LEAD = 0.4;
	const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
	const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

	let animated = $state(false);
	let raw = $state(LEAD + 2);
	let secH = $state(0);
	const el = {} as Record<'section' | 'stage', HTMLElement>;
	const geo = { pinAt: 0, step: 1 };

	function measure() {
		if (!el.section || !el.stage) return;
		const nav = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
		geo.step = innerHeight * (innerWidth < 640 ? 0.8 : 1);
		geo.pinAt = el.section.getBoundingClientRect().top + scrollY - nav;
		secH = el.stage.offsetHeight + (2 + LEAD) * geo.step + 200; // + short hold at the end
	}
	let raf = 0;
	const update = () => {
		raf = 0;
		raw = (scrollY - geo.pinAt) / geo.step;
	};
	const onScroll = () => {
		if (!raf) raf = requestAnimationFrame(update);
	};

	const E = $derived(animated ? ease(clamp((raw + 0.6) / (LEAD + 0.6))) : 1); // entry
	const Ep = $derived(animated ? ease(clamp((raw + 0.3) / (LEAD + 0.3))) : 1); // phone enters just after the panel
	const A = $derived(animated ? clamp(raw - LEAD) : 1); // step 1: analytics builds
	const B = $derived(animated ? clamp(raw - LEAD - 1) : 0); // step 2: switch to the portal
	// key phrase turns orange and glows the moment the analytics numbers start rising
	const lit = $derived(!animated || A > 0.02);
	const inRow = (v: number, a: number, b: number) => {
		const x = ease(span(v, a, b));
		return `opacity:${x}; transform:translateY(${(1 - x) * 8}px)`;
	};

	// Avatars (panel and phone) show faces from /profiles.svg (one sheet, 5x3 grid); fixed picks per row
	const face = faceStyle;
	const actFaces = [1, 4, 6];
	const candFaces = [8, 11, 13];

	// chart geometry (600 x 160)
	const max = Math.max(...series) * 1.1;
	const pts = series.map((v, i) => [(i / (series.length - 1)) * 600, 160 - (v / max) * 160]);
	const linePath = 'M' + pts.map((p) => p.join(' ')).join('L');
	const areaPath = `${linePath}L600 160L0 160Z`;

	onMount(() => {
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) return;
		animated = true;
		const unsnap = snapPoints(() => ({ points: [1, 2].map((k) => geo.pinAt + (LEAD + k) * geo.step) })); // entering lands with the analytics built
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
		};
	});
</script>

<!-- Analytics view; `a` drives the build (1 = built) -->
{#snippet analytics(a: number)}
	<div class="grid gap-3">
		<div class="grid grid-cols-3 gap-2 md:gap-3">
			{#each t('biz_kpis') as k, i}
				{@const kp = kpis[i]}
				<div class="min-w-0 rounded-md border border-line p-2.5 md:p-4">
					<p class="caption truncate text-ink-muted">{k.label}</p>
					<p class="mt-1 text-[20px] leading-none font-light tracking-tight tabular-nums md:text-[30px]">
						{#if kp.value === null}
							<span style="opacity:{span(a, 0.1, 0.4)}">{t('biz_global')}</span>
						{:else}
							{Math.round(kp.value * ease(span(a, 0, 0.5)))}{kp.suffix}
						{/if}
					</p>
					<p class="caption mt-1.5 truncate max-md:text-[10px] {i === 1 ? 'text-ink-muted' : 'text-brand-ink'}" style="opacity:{span(a, 0.35, 0.55)}">{k.sub}</p>
				</div>
			{/each}
		</div>

		<div class="grid gap-3 md:grid-cols-[1.6fr_1fr]">
			<!-- views over time -->
			<div class="rounded-md border border-line p-3 md:p-4">
				<p class="caption text-ink-muted">{t('biz_chart')}</p>
				<div class="relative mt-3 h-[72px] md:h-[130px]">
					{#each [0, 1, 2, 3] as g}
						<span class="absolute inset-x-0 h-px bg-line" style="top:{(g / 3) * 100}%"></span>
					{/each}
					<svg viewBox="0 0 600 160" preserveAspectRatio="none" class="absolute inset-0 h-full w-full" style="clip-path:inset(-4px {(1 - span(a, 0.2, 0.75)) * 100}% -4px 0)">
						<path d={areaPath} fill="var(--brand-tint)" />
						<path d={linePath} fill="none" stroke="var(--brand)" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
					</svg>
				</div>
				<div class="mt-2 flex justify-between font-mono text-[10px] text-ink-subtle">
					{#each t('biz_months') as m}<span>{m}</span>{/each}
				</div>
			</div>
			<!-- dot map + top cities (desktop) -->
			<div class="rounded-md border border-line p-3 max-md:hidden md:p-4">
				<p class="caption text-ink-muted">{t('biz_map')}</p>
				<div class="mt-3 flex gap-4">
					<div class="dots relative aspect-square w-[45%] shrink-0">
						{#each cities as c, i}
							{@const on = span(a, 0.3 + i * 0.07, 0.45 + i * 0.07)}
							<span
								class="city absolute size-2.5 rounded-pill"
								style="left:{c.x}%; top:{c.y}%; transform:translate(-50%,-50%) scale({0.6 + on * 0.6}); background:{on > 0.5 ? 'var(--brand)' : 'var(--line-control)'}"
							></span>
						{/each}
					</div>
					<ul class="min-w-0 flex-1 space-y-1">
						{#each cities.slice(0, 4) as c, i}
							<li class="caption flex justify-between gap-2" style={inRow(a, 0.35 + i * 0.07, 0.55 + i * 0.07)}>
								<span class="truncate">{c.name}</span><span class="text-ink-muted tabular-nums">{c.count}</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>

		<!-- recent activity -->
		<div class="rounded-md border border-line">
			<p class="caption border-b border-line px-3 py-2 text-ink-muted md:px-4">{t('biz_activity')}</p>
			<table class="w-full text-left text-[13px]">
				<thead>
					<tr class="font-mono text-[10px] text-ink-subtle uppercase">
						{#each t('biz_cols') as h, i}<th class="px-3 py-1.5 font-normal md:px-4 {i === 2 ? 'max-md:hidden' : ''}">{h}</th>{/each}
					</tr>
				</thead>
				<tbody>
					{#each activity.slice(0, 3) as r, i}
						<tr class="border-t border-line {i === 2 ? 'max-md:hidden' : ''}" style={inRow(a, 0.5 + i * 0.1, 0.72 + i * 0.1)}>
							<td class="px-3 py-2 md:px-4">
								<span class="flex items-center gap-2">
									<span class="avatar" style={face(actFaces[i])}></span><span class="truncate">{r.name}</span>
								</span>
							</td>
							<td class="px-3 py-2 text-ink-muted md:px-4">{t('biz_actions')[r.action]}</td>
							<td class="px-3 py-2 text-ink-muted max-md:hidden md:px-4">{r.city}</td>
							<td class="px-3 py-2 font-mono text-[11px] text-ink-subtle md:px-4">{r.time}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
{/snippet}

<!-- Business portal view; `b` drives the build (1 = built) -->
{#snippet portal(b: number)}
	<div class="grid gap-3">
		<div class="flex flex-wrap items-center gap-2">
			<div class="flex h-9 min-w-[200px] flex-1 max-md:basis-full items-center gap-2 rounded-sm border border-line-control px-3 text-[13px]">
				<svg viewBox="0 0 16 16" class="size-4 text-ink-subtle" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" stroke-linecap="round" /></svg>
				<span style="opacity:{span(b, 0.25, 0.45)}">{t('biz_search')}</span>
			</div>
			{#each t('biz_chips') as c, i}
				{@const on = span(b, 0.35 + i * 0.06, 0.5 + i * 0.06) > 0.5}
				<span class="caption rounded-sm border px-2.5 py-1.5 transition-colors duration-(--dur-base) {on ? 'border-brand bg-brand text-on-brand' : 'border-line text-ink-muted'}">{c}</span>
			{/each}
		</div>
		<p class="caption text-ink-muted" style="opacity:{span(b, 0.4, 0.6)}">{t('biz_matches')}</p>
		<div class="rounded-md border border-line">
			<table class="w-full text-left text-[13px]">
				<thead>
					<tr class="font-mono text-[10px] text-ink-subtle uppercase">
						{#each t('biz_cand_cols') as h, i}<th class="px-3 py-1.5 font-normal md:px-4 {i >= 2 ? 'max-md:hidden' : ''}">{h}</th>{/each}
						<th class="px-3 md:px-4"></th>
					</tr>
				</thead>
				<tbody>
					{#each candidates as c, i}
						<tr class="border-t border-line {i === 2 ? 'max-md:hidden' : ''}" style={inRow(b, 0.5 + i * 0.12, 0.75 + i * 0.1)}>
							<td class="px-3 py-2.5 md:px-4">
								<span class="flex items-center gap-2">
									<span class="avatar" style={face(candFaces[i])}></span><span class="truncate font-medium">{c.name}</span>
								</span>
							</td>
							<td class="px-3 py-2.5 text-ink-muted md:px-4">{c.role}</td>
							<td class="px-3 py-2.5 text-ink-muted tabular-nums max-md:hidden md:px-4">{c.years} {t('biz_years')}</td>
							<td class="px-3 py-2.5 max-md:hidden md:px-4">
								<span class="flex gap-1">
									{#each c.skills as s}<span class="caption rounded-sm bg-surface-sunken px-1.5 py-0.5">{s}</span>{/each}
								</span>
							</td>
							<td class="px-3 py-2.5 text-right md:px-4"><span class="caption text-brand-ink">{t('biz_view')}</span></td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
{/snippet}

<!-- Phone companion (large screens): compact analytics, cross-fading to the portal by `b` -->
{#snippet phone(a: number, b: number)}
	<div class="phone shadow-float" aria-hidden="true">
		<div class="screen">
			<span class="notch"></span>
			<p class="flex items-center justify-between px-[7cqw] pt-[4cqw] text-[3.6cqw] font-medium tabular-nums">
				9:41<span class="flex items-center gap-[1.5cqw] text-ink-muted"><span class="size-[1.8cqw] rounded-pill bg-positive"></span>{t('biz_live')}</span>
			</p>
			<p class="mt-[5cqw] flex items-center justify-between px-[6cqw] text-[4.6cqw] font-medium">
				<span class="flex items-center gap-[2cqw]"><span class="size-[2.4cqw] rounded-pill bg-brand"></span>V Card</span>
				<span class="text-[3.4cqw] font-normal text-ink-muted">{t('biz_nav')[b > 0.5 ? 3 : 0]}</span>
			</p>
			<div class="mt-[4cqw] grid px-[5cqw]">
				<!-- analytics -->
				<div class="[grid-area:1/1] grid content-start gap-[3cqw]" style="opacity:{1 - span(b, 0, 0.4)}">
					<div class="grid grid-cols-2 gap-[3cqw]">
						{#each [0, 2] as i}
							{@const kp = kpis[i]}
							<div class="min-w-0 rounded-[3cqw] border border-line p-[3cqw]">
								<p class="truncate text-[3cqw] text-ink-muted">{t('biz_kpis')[i].label}</p>
								<p class="mt-[1cqw] text-[7cqw] leading-none font-light tabular-nums">{Math.round((kp.value ?? 0) * ease(span(a, 0, 0.5)))}{kp.suffix}</p>
							</div>
						{/each}
					</div>
					<div class="rounded-[3cqw] border border-line p-[3cqw]">
						<p class="text-[3cqw] text-ink-muted">{t('biz_chart')}</p>
						<svg viewBox="0 0 600 160" preserveAspectRatio="none" class="mt-[2cqw] block h-[16cqw] w-full overflow-visible">
							<path d={areaPath} fill="var(--brand-tint)" style="opacity:{span(a, 0.3, 0.7)}" />
							<path d={linePath} pathLength="1" fill="none" stroke="var(--brand)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-dasharray="1" style="stroke-dashoffset:{1 - span(a, 0.1, 0.6)}" />
						</svg>
					</div>
					<p class="text-[3.2cqw] text-ink-muted">{t('biz_activity')}</p>
					{#each activity.slice(0, 3) as r, i}
						<div class="flex items-center gap-[2.5cqw]" style={inRow(a, 0.5 + i * 0.1, 0.72 + i * 0.1)}>
							<span class="pface" style={face(actFaces[i])}></span>
							<span class="min-w-0 flex-1">
								<span class="block truncate text-[3.6cqw] font-medium">{r.name}</span>
								<span class="block truncate text-[3cqw] text-ink-muted">{t('biz_actions')[r.action]}</span>
							</span>
							<span class="font-mono text-[2.8cqw] text-ink-subtle">{r.time}</span>
						</div>
					{/each}
				</div>
				<!-- portal -->
				<div class="[grid-area:1/1] grid content-start gap-[3cqw]" style="opacity:{span(b, 0.3, 0.7)}">
					<div class="flex items-center gap-[2cqw] rounded-[3cqw] border border-line-control px-[3cqw] py-[2.4cqw] text-[3.4cqw]">
						<svg viewBox="0 0 16 16" class="size-[3.6cqw] text-ink-subtle" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" stroke-linecap="round" /></svg>
						<span style="opacity:{span(b, 0.25, 0.45)}">{t('biz_search')}</span>
					</div>
					<div class="flex flex-wrap gap-[1.5cqw]">
						{#each t('biz_chips') as c, i}
							{@const on = span(b, 0.35 + i * 0.06, 0.5 + i * 0.06) > 0.5}
							<span class="rounded-[2cqw] border px-[2cqw] py-[1cqw] text-[2.8cqw] {on ? 'border-ink bg-ink text-ground' : 'border-line text-ink-muted'}">{c}</span>
						{/each}
					</div>
					<p class="text-[3cqw] text-ink-muted" style="opacity:{span(b, 0.4, 0.6)}">{t('biz_matches')}</p>
					{#each candidates as c, i}
						<div class="flex items-center gap-[2.5cqw] border-t border-line pt-[3cqw]" style={inRow(b, 0.5 + i * 0.12, 0.75 + i * 0.1)}>
							<span class="pface" style={face(candFaces[i])}></span>
							<span class="min-w-0 flex-1">
								<span class="block truncate text-[3.6cqw] font-medium">{c.name}</span>
								<span class="block truncate text-[3cqw] text-ink-muted">{c.role} · {c.years} {t('biz_years')}</span>
							</span>
							<span class="text-[2.8cqw] text-brand-ink">{t('biz_view')}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
{/snippet}

<!-- Dashboard panel: sidebar + top bar + content. `nav` = active sidebar item -->
{#snippet panel(nav: number, content: import('svelte').Snippet)}
	<div class="overflow-hidden rounded-md border border-line bg-surface-card shadow-float md:grid md:grid-cols-[170px_1fr]">
		<aside class="border-r border-line p-4 max-md:hidden">
			<p class="flex items-center gap-1.5 text-[14px] font-medium"><span class="size-2 rounded-pill bg-brand"></span>V Card</p>
			<ul class="mt-6 space-y-1">
				{#each t('biz_nav') as n, i}
					<li class="label rounded-sm px-2.5 py-1.5 transition-colors duration-(--dur-slow) {i === nav ? 'bg-brand-tint text-brand-ink' : 'text-ink-muted'}">{n}</li>
				{/each}
			</ul>
		</aside>
		<div class="min-w-0">
			<div class="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
				<p class="label">{t('biz_nav')[nav]}</p>
				<div class="flex items-center gap-3">
					<span class="caption rounded-sm border border-dashed border-line-control px-2 py-0.5 text-ink-subtle">{t('biz_sample')}</span>
					<span class="caption text-ink-muted max-sm:hidden">{t('biz_range')}</span>
					<span class="caption flex items-center gap-1.5 text-ink-muted"><span class="size-1.5 rounded-pill bg-positive"></span>{t('biz_live')}</span>
				</div>
			</div>
			<div class="p-3 md:p-4">{@render content()}</div>
		</div>
	</div>
{/snippet}

{#snippet analyticsContent()}{@render analytics(A)}{/snippet}
{#snippet portalContent()}{@render portal(animated ? B : 1)}{/snippet}
{#snippet bothContent()}
	<div class="grid">
		<div class="[grid-area:1/1]" style="opacity:{1 - span(B, 0, 0.4)}" inert={B > 0.5}>{@render analytics(A)}</div>
		<div class="[grid-area:1/1]" style="opacity:{span(B, 0.3, 0.7)}" inert={B <= 0.5}>{@render portal(B)}</div>
	</div>
{/snippet}

<section
	bind:this={el.section}
	id="business"
	data-theme="white"
	aria-labelledby="business-title"
	class="bg-ground-alt"
	style={animated && secH ? `height:${secH}px` : undefined}
>
	<div bind:this={el.stage} class={animated ? 'sticky top-(--layout-nav-h) h-[calc(100dvh-var(--layout-nav-h))]' : ''}>
		<div class="vc-frame flex h-full flex-col justify-center {animated ? 'py-5' : 'py-24'}">
			<h2
				id="business-title"
				class="heading-lg text-center max-md:text-[24px] max-md:leading-[30px]"
				style="opacity:{E}; transform:translateY({(1 - E) * 12}px)"
			>
				<span class="font-medium">{t('biz_claim')[0]}<span class="claim" class:lit>{t('biz_claim')[1]}</span></span>
				<span class="text-ink-muted max-md:hidden">{t('biz_more')}</span>
			</h2>

			{#if animated}
				<div class="mt-6 flex flex-wrap items-center justify-between gap-3 md:mt-8" style="opacity:{E}">
					<!-- segmented switch with one sliding thumb -->
					<div class="relative grid grid-cols-2 rounded-sm bg-surface-sunken p-0.5" role="presentation">
						<span class="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-sm bg-brand" style="transform:translateX({B * 100}%)"></span>
						{#each t('biz_tabs') as tab, i}
							<span class="label relative px-4 py-1.5 text-center transition-colors duration-(--dur-base) {(i === 1) === B > 0.5 ? 'text-on-brand' : 'text-ink-muted'}">{tab}</span>
						{/each}
					</div>
					<div class="flex gap-2 max-md:hidden">
						<a href="#business" class="vc-btn vc-btn--secondary max-sm:hidden">{t('biz_cta1')}</a>
						<a href="#business" class="vc-btn vc-btn--secondary">{t('biz_cta2')}</a>
					</div>
				</div>
				<div class="relative mt-4 max-h-[min(600px,66vh)]" style="opacity:{E}; transform:translateY({(1 - E) * 24}px)">
					<div class="lg:mr-24">{@render panel(B > 0.5 ? 3 : 0, bothContent)}</div>
					<div class="absolute right-0 -bottom-8 hidden lg:block" style="opacity:{Ep}; transform:translateY({(1 - Ep) * 40}px)">
						{@render phone(A, B)}
					</div>
				</div>
			{:else}
				<!-- fallback: both views fully built, stacked -->
				<h3 class="label mt-10 text-ink-muted">{t('biz_tabs')[0]}</h3>
				<div class="relative mt-3">
					<div class="lg:mr-24">{@render panel(0, analyticsContent)}</div>
					<div class="absolute right-0 -bottom-8 hidden lg:block">{@render phone(1, 0)}</div>
				</div>
				<h3 class="label mt-10 text-ink-muted">{t('biz_tabs')[1]}</h3>
				<div class="relative mt-3">
					<div class="lg:mr-24">{@render panel(3, portalContent)}</div>
					<div class="absolute right-0 -bottom-8 hidden lg:block">{@render phone(1, 1)}</div>
				</div>
				<div class="mt-8 flex justify-center gap-2">
					<a href="#business" class="vc-btn vc-btn--secondary">{t('biz_cta1')}</a>
					<a href="#business" class="vc-btn vc-btn--secondary">{t('biz_cta2')}</a>
				</div>
			{/if}
		</div>
	</div>
</section>

<style>
	.phone {
		width: clamp(160px, min(14vw, 28vh), 210px);
		aspect-ratio: 9 / 19;
		padding: 5px;
		border-radius: 32px;
		background: var(--ink);
	}
	.screen {
		position: relative;
		container-type: inline-size;
		height: 100%;
		overflow: hidden;
		border-radius: 27px;
		background: var(--surface-card);
		color: var(--ink);
	}
	.notch {
		position: absolute;
		top: 2.4cqw;
		left: 50%;
		width: 24cqw;
		height: 5.6cqw;
		margin-left: -12cqw;
		border-radius: 999px;
		background: var(--ink);
	}
	.pface {
		flex: none;
		width: 8cqw;
		height: 8cqw;
		border-radius: 50%;
		background-color: var(--surface-sunken);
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
	.avatar {
		display: grid;
		place-items: center;
		flex: none;
		width: 22px;
		height: 22px;
		border: 1px solid var(--line-control);
		border-radius: 50%;
		font-size: 9px;
		font-weight: 500;
	}
	/* dot-grid map backdrop */
	.dots {
		background-image: radial-gradient(var(--line) 1.2px, transparent 1.3px);
		background-size: 9px 9px;
	}
	.city {
		transition: background-color var(--dur-base);
	}
</style>
