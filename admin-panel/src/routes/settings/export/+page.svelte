<script lang="ts">
	// Data & export: CSV downloads of orders, the revenue ledger and subscribers for the range, built from the
	// sample data with this page's changes (stages, cancellations, refunds) applied.
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Download04Icon } from '@hugeicons/core-free-icons';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { parseRange, rangeQuery, todayIso, type Range } from '#lib/analytics.ts';
	import { csvName, ledgerCsv, ordersCsv, subscribersCsv } from '#lib/csv.ts';
	import { moneyFor } from '#lib/finance.svelte.js';
	import RangePicker from '#lib/RangePicker.svelte';
	import SettingGroup from '#lib/SettingGroup.svelte';
	import SettingRow from '#lib/SettingRow.svelte';

	const today = todayIso();
	const now = Date.now();
	const range = $derived(parseRange(page.url.searchParams, today));
	function setRange(r: Range) {
		const u = new URL(page.url.href);
		u.search = rangeQuery(r);
		goto(u, { replace: true, reset: false });
	}

	const money = $derived(moneyFor(range.from, range.to, today, now));
	const sets = $derived([
		{ id: 'orders', name: 'exp_orders' as Key, hint: 'exp_orders_hint' as Key, rows: money.orders.filter((o) => o.at >= money.start && o.at <= money.end), build: ordersCsv },
		{ id: 'ledger', name: 'exp_ledger' as Key, hint: 'exp_ledger_hint' as Key, rows: money.events, build: ledgerCsv },
		{ id: 'subscribers', name: 'exp_subs' as Key, hint: 'exp_subs_hint' as Key, rows: money.subs.filter((s) => s.started >= money.start && s.started <= money.end), build: subscribersCsv }
	]);
	const num = $derived(new Intl.NumberFormat(i18n.lang === 'bn' ? 'bn-BD' : 'en-US'));

	// Build the file on click and hand it to the browser
	function download(set: (typeof sets)[number]) {
		const blob = new Blob([(set.build as (r: typeof set.rows) => string)(set.rows)], { type: 'text/csv;charset=utf-8' });
		const a = document.createElement('a');
		a.href = URL.createObjectURL(blob);
		a.download = csvName(set.id, range.from, range.to);
		a.click();
		setTimeout(() => URL.revokeObjectURL(a.href), 1000);
	}
</script>

<svelte:head>
	<title>{t('set_export')} · {t('settings')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<h1 class="heading-lg text-ink">{t('set_export')}</h1>

	<SettingGroup id="g-range" title={t('sg_range')} pad>
		<RangePicker name="export-range" {range} {today} onchange={setRange} />
	</SettingGroup>

	<SettingGroup id="g-files" title={t('sg_files')} desc={t('sg_files_d')}>
		{#each sets as s (s.id)}
			<SettingRow id="exp-{s.id}" name={t(s.name)} hint={t(s.hint)}>
				<div class="flex items-center gap-4">
					<span class="caption text-ink-subtle tabular-nums">{t('n_rows').replace('{n}', num.format(s.rows.length))}</span>
					<button
						type="button"
						onclick={() => download(s)}
						aria-label="{t('download')}: {t(s.name)}"
						class="label inline-flex h-10 items-center gap-2 rounded-sm border border-line-control px-4 text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-brand hover:bg-brand-tint active:scale-[0.98]"
					>
						<HugeiconsIcon icon={Download04Icon} size={18} strokeWidth={1.5} />
						{t('download')}
					</button>
				</div>
			</SettingRow>
		{/each}
	</SettingGroup>
</div>
