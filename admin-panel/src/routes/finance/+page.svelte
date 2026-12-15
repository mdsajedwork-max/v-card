<script lang="ts">
	// Finance overview: money in the range (revenue, collected, pending cash on delivery, refunds, MRR) against
	// the period before, revenue over time, where it came from and how it was paid, and subscription movement.
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { parseRange, rangeQuery, todayIso, trend, type Range, type Unit } from '#lib/analytics.ts';
	import { byMethod, bySource, METHODS, pendingCod, revenueSeries, SOURCES, totals } from '#lib/finance.ts';
	import { movement, mrrAt } from '#lib/subscriptions.ts';
	import { moneyFor, previous } from '#lib/finance.svelte.js';
	import KpiTile from '#lib/KpiTile.svelte';
	import BarChart from '#lib/BarChart.svelte';
	import RangePicker from '#lib/RangePicker.svelte';

	const today = todayIso();
	const now = Date.now();
	const range = $derived(parseRange(page.url.searchParams, today));
	function setRange(r: Range) {
		const u = new URL(page.url.href);
		u.search = rangeQuery(r);
		goto(u, { replace: true, reset: false });
	}

	const cur = $derived(moneyFor(range.from, range.to, today, now));
	const prev = $derived.by(() => {
		const p = previous(range.from, range.to);
		return moneyFor(p.from, p.to, today, now);
	});
	const sum = $derived(totals(cur.events));
	const sumBefore = $derived(totals(prev.events));
	const figures = $derived({
		revenue: [sum.revenue, sumBefore.revenue],
		collected: [sum.collected, sumBefore.collected],
		pending: [pendingCod(cur.orders, cur.end), pendingCod(prev.orders, prev.end)],
		refunds: [-sum.refunds, -sumBefore.refunds],
		mrr: [mrrAt(cur.subs, cur.end), mrrAt(cur.subs, prev.end)]
	} as Record<string, [number, number]>);
	const sources = $derived(bySource(cur.events));
	const methods = $derived(byMethod(cur.events));
	const move = $derived(movement(cur.subs, cur.start, cur.end));
	const chart = $derived(revenueSeries(cur.events, range.from, range.to));

	// Numbers, money and dates in the panel's language
	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const num = $derived(new Intl.NumberFormat(loc, { maximumFractionDigits: 0 }));
	const compact = $derived(new Intl.NumberFormat(loc, { notation: 'compact', maximumFractionDigits: 1 }));
	const taka = (n: number) => `${n < 0 ? '−' : ''}৳${Math.abs(n) >= 100_000 ? compact.format(Math.abs(n)) : num.format(Math.abs(n))}`;
	const pct = (n: number) => `${num.format(Math.abs(n))}%`;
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
	const bars = $derived(
		chart.buckets.map((b) => ({ label: new Intl.DateTimeFormat(loc, { ...fmts[chart.unit], timeZone: 'UTC' }).format(utc(b.start, b.hour)), value: b.value }))
	);
	const alt = $derived.by(() => {
		const top = bars.reduce((a, b) => (b.value > a.value ? b : a), bars[0] ?? { label: '', value: 0 });
		return `${t('fin_revenue')} ${taka(sum.revenue)}. ${top.label}: ${taka(top.value)}.`;
	});

	const tiles: { key: string; label: Key }[] = [
		{ key: 'revenue', label: 'fin_revenue' },
		{ key: 'collected', label: 'fin_collected' },
		{ key: 'pending', label: 'fin_pending' },
		{ key: 'refunds', label: 'fin_refunds' },
		{ key: 'mrr', label: 'fin_mrr' }
	];
	const share = (part: number, whole: number) => (whole > 0 ? part / whole : 0);
</script>

<svelte:head>
	<title>{t('finance')} · {t('app')}</title>
</svelte:head>

<!-- A thin bar that grows from the left; transform only -->
{#snippet meter(f: number, tone = 'bg-brand')}
	<span aria-hidden="true" class="block h-1.5 min-w-0 flex-1 overflow-hidden rounded-sm bg-surface-sunken">
		<span class="block h-full origin-left rounded-sm {tone} transition-transform duration-(--dur-slow) ease-(--ease-out)" style="transform: scaleX({f})"></span>
	</span>
{/snippet}

{#snippet split(title: Key, rows: { label: string; value: number }[], total: number)}
	<section class="flex flex-col gap-(--block-gap)">
		<h2 class="heading-sm text-ink">{t(title)}</h2>
		<ul class="flex flex-col">
			{#each rows as r, i (r.label)}
				<li class="flex items-center gap-4 border-b border-line py-3">
					<span class="label w-36 shrink-0 truncate text-ink">{r.label}</span>
					{@render meter(share(r.value, total), i === 0 ? 'bg-brand' : 'bg-ink-subtle')}
					<span class="caption w-10 text-right text-ink-subtle tabular-nums">{pct(Math.round(share(r.value, total) * 100))}</span>
					<span class="label w-24 text-right text-ink tabular-nums">{taka(r.value)}</span>
				</li>
			{/each}
		</ul>
	</section>
{/snippet}

<div class="flex flex-col gap-(--section-gap)">
	<header class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
		<div class="flex flex-col gap-1">
			<h1 class="heading-lg text-ink">{t('finance')}</h1>
			<p class="body-sm text-ink-muted">{period}</p>
		</div>
		<RangePicker name="fin-range" {range} {today} onchange={setRange} />
	</header>

	<!-- Five figures split by hairlines; growing refunds or pending cash read as bad news -->
	<dl class="grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line md:grid-cols-5">
		{#each tiles as k, i (k.key)}
			{@const [v, before] = figures[k.key]}
			{@const change = trend(v, before)}
			<div class={i === tiles.length - 1 ? 'col-span-2 md:col-span-1' : ''}>
				<KpiTile label={t(k.label)} value={v} show={taka} {change} invert={k.key === 'refunds' || k.key === 'pending'} pct={pct(change)} vs={t('vs_prev')} />
			</div>
		{/each}
	</dl>

	<section class="flex flex-col gap-6">
		<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
			<h2 class="heading-sm text-ink">{t('fin_chart')}</h2>
			<p class="body-sm text-ink-muted">{taka(sum.revenue)} · {t(`unit_${chart.unit}`)}</p>
		</div>
		<BarChart {bars} {alt} fmt={taka} />
	</section>

	<div class="grid gap-12 border-t border-line pt-(--section-gap) lg:grid-cols-2 lg:gap-16">
		{@render split('fin_by_source', SOURCES.map((s) => ({ label: t(`src_${s}`), value: sources[s] })).sort((a, b) => b.value - a.value), sum.revenue)}
		{@render split('fin_by_method', METHODS.map((m) => ({ label: t(`pay_${m}`), value: methods[m] })).sort((a, b) => b.value - a.value), sum.revenue)}
	</div>

	<section class="flex flex-col gap-(--block-gap) border-t border-line pt-(--section-gap)">
		<h2 class="heading-sm text-ink">{t('fin_movement')}</h2>
		<dl class="grid grid-cols-1 gap-px overflow-hidden border-y border-line bg-line sm:grid-cols-3">
			{#each [{ label: 'fin_new' as Key, value: `+${num.format(move.added)}` }, { label: 'fin_cancelled' as Key, value: `−${num.format(move.cancelled)}` }, { label: 'fin_net' as Key, value: `${move.net >= 0 ? '+' : '−'}৳${num.format(Math.abs(move.net))}` }] as m (m.label)}
				<div class="flex flex-col gap-2 bg-ground px-(--row-pad) py-5">
					<dt class="caption text-ink-muted">{t(m.label)}</dt>
					<dd class="text-[28px] leading-9 font-light text-ink tabular-nums">{m.value}</dd>
				</div>
			{/each}
		</dl>
	</section>
</div>
