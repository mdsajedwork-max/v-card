<script lang="ts">
	// Dashboard: gear sold, activated and tapped, revenue and order stages for the range in the address
	// (?range=7d or ?from=&to=, default 30 days). Numbers come from #lib/analytics.ts (sample data).
	// Layout: title and period with the range control, a hairline stat row, then sections split by hairlines.
	// Motion: bars and numbers glide when the range changes.
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { fly } from 'svelte/transition';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { dayNum, isoOf, parseRange, rangeQuery, series, summary, todayIso, trend, STAGES, type Bucket, type Metrics, type Range, type Unit } from '#lib/analytics.ts';
	import KpiTile from '#lib/KpiTile.svelte';
	import BarChart from '#lib/BarChart.svelte';
	import RangePicker from '#lib/RangePicker.svelte';
	import { COMMON, feedSeries, feedSummary, sponsored } from '#lib/feed.ts';

	const today = todayIso();
	const range = $derived(parseRange(page.url.searchParams, today));
	const data = $derived(summary(range.from, range.to, today));
	const chart = $derived(series(range.from, range.to, today));

	function setRange(r: Range) {
		const u = new URL(page.url.href);
		u.search = rangeQuery(r);
		// Same entry in history; keep scroll and focus on the control
		goto(u, { replace: true, reset: false });
	}

	// Numbers and dates in the panel's language (Bangla digits in Bangla)
	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const num = $derived(new Intl.NumberFormat(loc, { maximumFractionDigits: 0 }));
	const compact = $derived(new Intl.NumberFormat(loc, { notation: 'compact', maximumFractionDigits: 1 }));
	const dec = $derived(new Intl.NumberFormat(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
	const big = (n: number) => (n >= 100_000 ? compact.format(n) : num.format(n));
	const pct = (n: number) => `${num.format(Math.abs(n))}%`;
	const fill = (key: Key, vars: Record<string, string>) => Object.entries(vars).reduce((s, [k, v]) => s.replace(`{${k}}`, v), t(key));
	const motion = () => (document.documentElement.classList.contains('reduced') ? 0 : 1);

	const utc = (iso: string, hour = 0) => new Date(`${iso}T${String(hour).padStart(2, '0')}:00:00Z`);
	const period = $derived.by(() => {
		const f = new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
		return range.from === range.to ? f.format(utc(range.from)) : f.formatRange(utc(range.from), utc(range.to));
	});

	const fmts: Record<Unit, Intl.DateTimeFormatOptions> = {
		hour: { hour: 'numeric' },
		day: { month: 'short', day: 'numeric' },
		week: { month: 'short', day: 'numeric' },
		month: { month: 'short', year: 'numeric' }
	};
	const when = (b: Bucket) => new Intl.DateTimeFormat(loc, { ...fmts[chart.unit], timeZone: 'UTC' }).format(utc(b.start, b.hour));
	const bars = $derived(chart.buckets.map((b) => ({ label: when(b), value: b.value })));
	const alt = $derived.by(() => {
		const top = chart.buckets.reduce((a, b) => (b.value > a.value ? b : a), chart.buckets[0]);
		return fill('chart_alt', { total: num.format(data.now.taps), when: top ? when(top) : '', value: num.format(top?.value ?? 0) });
	});

	const tiles: { key: keyof Metrics; label: Key; show: (n: number) => string }[] = [
		{ key: 'sold', label: 'kpi_sold', show: (n) => big(n) },
		{ key: 'active', label: 'kpi_active', show: (n) => big(n) },
		{ key: 'taps', label: 'kpi_taps', show: (n) => big(n) },
		{ key: 'ratio', label: 'kpi_ratio', show: (n) => dec.format(n) },
		{ key: 'revenue', label: 'kpi_revenue', show: (n) => `৳${big(n)}` }
	];

	const ratioMax = $derived(Math.max(0.1, ...data.types.map((r) => r.ratio)));
	const best = $derived(data.types.reduce((a, b) => (b.ratio > a.ratio ? b : a)));
	const stageMax = $derived(Math.max(1, ...STAGES.map((s) => data.stages[s])));

	// Feed: posts, types and sponsored posts for the same range
	const feed = $derived(feedSummary(range.from, range.to, today));
	const feedBefore = $derived.by(() => {
		const len = dayNum(range.to) - dayNum(range.from) + 1;
		return feedSummary(isoOf(dayNum(range.from) - len), isoOf(dayNum(range.from) - 1), today);
	});
	const feedChart = $derived(feedSeries(range.from, range.to, today));
	const feedBars = $derived(feedChart.buckets.map((b) => ({ label: new Intl.DateTimeFormat(loc, { ...fmts[feedChart.unit], timeZone: 'UTC' }).format(utc(b.start, b.hour)), value: b.value })));
	const feedAlt = $derived.by(() => {
		const top = feedBars.reduce((a, b) => (b.value > a.value ? b : a), feedBars[0] ?? { label: '', value: 0 });
		return t('feed_alt').replace('{total}', num.format(feed.posts)).replace('{when}', top.label).replace('{value}', num.format(top.value));
	});
	const ads = $derived(sponsored(range.from, range.to, today));
	const feedTiles: { key: 'posts' | 'authors' | 'likes' | 'comments'; label: Key }[] = [
		{ key: 'posts', label: 'feed_posts' },
		{ key: 'authors', label: 'feed_authors' },
		{ key: 'likes', label: 'feed_likes' },
		{ key: 'comments', label: 'feed_comments' }
	];
	const typeRows = $derived(feed.byType.filter((r) => (COMMON as readonly string[]).includes(r.type)));
	const otherRows = $derived(feed.byType.filter((r) => !(COMMON as readonly string[]).includes(r.type)).sort((a, b) => b.posts - a.posts));
	const otherPosts = $derived(otherRows.reduce((a, r) => a + r.posts, 0));
	const typeMax = $derived(Math.max(1, ...typeRows.map((r) => r.posts), otherPosts));
	let otherOpen = $state(false);

</script>

<svelte:head>
	<title>{t('dashboard')} · {t('app')}</title>
</svelte:head>

<!-- A thin bar that grows from the left; transform only, so it animates without reflow -->
{#snippet meter(f: number, tone = 'bg-brand')}
	<span aria-hidden="true" class="block h-1.5 min-w-0 flex-1 overflow-hidden rounded-sm bg-surface-sunken">
		<span class="block h-full origin-left rounded-sm {tone} transition-transform duration-(--dur-slow) ease-(--ease-out)" style="transform: scaleX({f})"></span>
	</span>
{/snippet}

{#snippet heading(title: Key, note?: string)}
	<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
		<h2 class="heading-sm text-ink">{t(title)}</h2>
		{#if note}<p class="body-sm text-ink-muted">{note}</p>{/if}
	</div>
{/snippet}

<div class="flex flex-col gap-(--section-gap)">
	<!-- Header: title, the period it covers, and the range control -->
	<header class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
		<div class="flex flex-col gap-1">
			<h1 class="heading-lg text-ink">{t('dashboard')}</h1>
			<p class="body-sm text-ink-muted">{period}</p>
		</div>
		<RangePicker name="dash-range" {range} {today} onchange={setRange} />
	</header>

	<!-- Stat row: five figures split by hairlines (gap-px over the line colour) -->
	<dl class="grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line md:grid-cols-5">
		{#each tiles as k, i (k.key)}
			<div class={i === tiles.length - 1 ? 'col-span-2 md:col-span-1' : ''}>
				<KpiTile
					label={t(k.label)}
					value={data.now[k.key]}
					show={k.show}
					change={trend(data.now[k.key], data.before[k.key])}
					pct={pct(trend(data.now[k.key], data.before[k.key]))}
					vs={t('vs_prev')}
				/>
			</div>
		{/each}
	</dl>

	<!-- Taps over time, beside how much each gear type is used -->
	<div class="grid gap-12 lg:grid-cols-3">
		<section class="flex flex-col gap-6 lg:col-span-2">
			{@render heading('chart_taps', `${fill('n_taps', { n: num.format(data.now.taps) })} · ${t(`unit_${chart.unit}`)}`)}
			<BarChart {bars} {alt} fmt={(n) => num.format(n)} />
		</section>

		<section class="flex flex-col gap-6 lg:border-l lg:border-line lg:pl-12">
			{@render heading('ratio_by_type')}
			<ul class="flex flex-col gap-5">
				{#each data.types as r (r.type)}
					<li class="flex flex-col gap-2">
						<div class="flex items-baseline justify-between gap-3">
							<span class="label text-ink">{t(`type_${r.type}`)}</span>
							<span class="text-2xl font-light text-ink tabular-nums">{dec.format(r.ratio)}</span>
						</div>
						<div class="flex items-center gap-3">
							{@render meter(r.ratio / ratioMax, r.type === best.type ? 'bg-brand' : 'bg-ink-subtle')}
							<span class="caption w-20 text-right text-ink-subtle tabular-nums">{fill('n_active', { n: big(r.active) })}</span>
						</div>
					</li>
				{/each}
			</ul>
			<p class="body-sm text-ink-muted">{fill('most_used', { type: t(`type_${best.type}`), ratio: dec.format(best.ratio) })}</p>
		</section>
	</div>

	<!-- Orders placed in the range, by where they are now -->
	<section class="flex flex-col gap-(--block-gap) border-t border-line pt-(--section-gap)">
		{@render heading('orders_stage')}
		<ul class="flex flex-col">
			{#each STAGES as s (s)}
				<li class="flex items-center gap-3 border-b border-line py-3">
					<span class="label w-32 shrink-0 truncate text-ink">{t(`stage_${s}`)}</span>
					{@render meter(data.stages[s] / stageMax, s === 'delivered' ? 'bg-brand' : 'bg-ink-subtle')}
					<span class="label w-14 text-right text-ink tabular-nums">{num.format(data.stages[s])}</span>
				</li>
			{/each}
		</ul>
	</section>

	<!-- Feed: the app's career feed for the same range -->
	<section aria-labelledby="feed-title" class="flex flex-col gap-(--section-gap) border-t border-line pt-(--section-gap)">
		<h2 id="feed-title" class="heading-sm text-ink">{t('feed')}</h2>

		<dl class="grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line md:grid-cols-4">
			{#each feedTiles as k (k.key)}
				{@const change = trend(feed[k.key], feedBefore[k.key])}
				<KpiTile label={t(k.label)} value={feed[k.key]} show={(n) => big(n)} {change} pct={pct(change)} vs={t('vs_prev')} />
			{/each}
		</dl>

		<div class="grid gap-12 lg:grid-cols-3">
			<section class="flex flex-col gap-6 lg:col-span-2">
				{@render heading('feed_chart', `${t('n_posts').replace('{n}', num.format(feed.posts))} · ${t(`unit_${feedChart.unit}`)}`)}
				<BarChart bars={feedBars} alt={feedAlt} fmt={(n) => num.format(n)} />
			</section>

			<!-- By type: the five common types, then Other, which opens to the rest -->
			<section class="flex flex-col gap-5 lg:border-l lg:border-line lg:pl-12">
				{@render heading('feed_by_type')}
				<ul class="flex flex-col gap-4">
					{#each typeRows as r, i (r.type)}
						<li class="flex flex-col gap-1.5">
							<div class="flex items-baseline justify-between gap-3">
								<span class="label truncate text-ink">{t(`ptype_${r.type}`)}</span>
								<span class="caption text-ink-subtle tabular-nums">{num.format(r.posts)}</span>
							</div>
							{@render meter(r.posts / typeMax, i === 0 ? 'bg-brand' : 'bg-ink-subtle')}
						</li>
					{/each}
					<li class="flex flex-col gap-1.5">
						<button type="button" aria-expanded={otherOpen} onclick={() => (otherOpen = !otherOpen)} class="flex items-baseline justify-between gap-3 rounded-sm text-left">
							<span class="label flex items-center gap-1 text-ink">
								<HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.5} class="text-ink-subtle transition-transform duration-(--dur-base) ease-(--ease-out) {otherOpen ? 'rotate-90' : ''}" />
								{t('feed_other')}
							</span>
							<span class="caption text-ink-subtle tabular-nums">{num.format(otherPosts)}</span>
						</button>
						{@render meter(otherPosts / typeMax, 'bg-ink-subtle')}
						{#if otherOpen}
							<ul in:fly={{ y: -4, duration: 200 * motion() }} class="mt-2 flex flex-col">
								{#each otherRows as r (r.type)}
									<li class="caption flex justify-between gap-3 border-b border-line py-1.5 text-ink-muted">
										<span class="truncate">{t(`ptype_${r.type}`)}</span>
										<span class="tabular-nums">{num.format(r.posts)}</span>
									</li>
								{/each}
							</ul>
						{/if}
					</li>
				</ul>
			</section>
		</div>

		<!-- Sponsored posts -->
		<section class="flex flex-col gap-(--block-gap) border-t border-line pt-(--section-gap)">
			{@render heading('feed_sponsored')}
			<table class="w-full text-left">
				<thead>
					<tr class="caption border-b border-line text-ink-muted">
						<th scope="col" class="py-2 font-medium">{t('feed_sponsored')}</th>
						<th scope="col" class="py-2 text-right font-medium">{t('feed_views')}</th>
						<th scope="col" class="py-2 text-right font-medium">{t('kpi_taps')}</th>
						<th scope="col" class="py-2 text-right font-medium">{t('tap_rate')}</th>
					</tr>
				</thead>
				<tbody>
					{#each ads as a (a.ad)}
						<tr class="border-b border-line">
							<th scope="row" class="label py-3 font-normal text-ink">{t(`ad_${a.ad}`)}</th>
							<td class="body-sm py-3 text-right text-ink tabular-nums">{big(a.views)}</td>
							<td class="body-sm py-3 text-right text-ink tabular-nums">{big(a.taps)}</td>
							<td class="label py-3 text-right text-ink tabular-nums">{dec.format(a.rate)}%</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</section>
	</section>
</div>
