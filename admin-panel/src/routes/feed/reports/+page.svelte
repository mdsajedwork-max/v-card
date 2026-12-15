<script lang="ts">
	// Reports: reported profiles and posts by status, reason and search, 25 a page, each opening a panel with
	// every report, the history and the actions. Filters, page and the open item live in the address.
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon, Search01Icon } from '@hugeicons/core-free-icons';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { todayIso } from '#lib/analytics.ts';
	import { pageOf } from '#lib/orders.ts';
	import { PEOPLE } from '#lib/feed.ts';
	import { filterItems, ITEM_STATUSES, lastAt, mainReason, REASONS, reportsUpTo, statusCounts, type Item, type ItemStatus, type ReportReason } from '#lib/moderation.ts';
	import { resolveType } from '#lib/posttypes.ts';
	import { types, withItemChanges } from '#lib/feedadmin.svelte.js';
	import Segmented from '#lib/Segmented.svelte';
	import ReportPanel from '#lib/ReportPanel.svelte';

	const today = todayIso();
	const now = Date.now();
	const q = $derived(page.url.searchParams);
	const status = $derived<ItemStatus | 'all'>((ITEM_STATUSES as readonly string[]).includes(q.get('status') ?? '') ? (q.get('status') as ItemStatus) : 'open');
	const reason = $derived<ReportReason | 'all'>((REASONS as readonly string[]).includes(q.get('reason') ?? '') ? (q.get('reason') as ReportReason) : 'all');
	const search = $derived(q.get('q') ?? '');

	function patch(p: Record<string, string | null>, keepPage = false) {
		const u = new URL(page.url.href);
		for (const [k, v] of Object.entries(p)) {
			if (v) u.searchParams.set(k, v);
			else u.searchParams.delete(k);
		}
		if (!keepPage) u.searchParams.delete('page');
		goto(u, { replace: true, reset: false });
	}

	const name = (i: Item) => PEOPLE[i.person][0];
	const items = $derived(reportsUpTo(today, now).map(withItemChanges));
	const counts = $derived(statusCounts(items));
	const found = $derived(filterItems(items, { status, reason, q: search }, name));
	const pg = $derived(pageOf(found, Number(q.get('page'))));
	const open = $derived(q.get('item') ? (items.find((i) => i.id === q.get('item')) ?? null) : null);
	const typeName = (id: string) => {
		const ty = types.list.find((x) => x.id === resolveType(id, types.moved));
		return ty ? ty[i18n.lang] : id;
	};

	let text = $state(page.url.searchParams.get('q') ?? '');
	let timer: ReturnType<typeof setTimeout>;
	function typed(v: string) {
		text = v;
		clearTimeout(timer);
		timer = setTimeout(() => patch({ q: v.trim() || null }), 250);
	}

	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const num = $derived(new Intl.NumberFormat(loc));
	const when = $derived(new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }));
	const tabs = $derived(ITEM_STATUSES.map((s) => ({ v: s, label: `${t(`is_${s}`)} ${num.format(counts[s])}` })));
	const dot = (s: ItemStatus) => (s === 'open' ? 'bg-critical' : s === 'reviewing' ? 'bg-brand' : s === 'actioned' ? 'bg-positive' : 'bg-ink-subtle');
</script>

<svelte:head>
	<title>{t('fm_reports')} · {t('feed')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<h1 class="heading-lg text-ink">{t('fm_reports')}</h1>

	<div class="flex flex-col gap-4">
		<Segmented name="report-status" label={t('col_status')} options={tabs} value={status === 'all' ? 'open' : status} onpick={(v) => patch({ status: v === 'open' ? null : v })} />
		<div class="flex flex-wrap items-center gap-3">
			<label class="relative flex min-w-0 flex-1 items-center sm:max-w-sm">
				<span class="sr-only">{t('search_reports')}</span>
				<HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.5} class="pointer-events-none absolute left-3 text-ink-subtle" />
				<input type="search" value={text} oninput={(e) => typed(e.currentTarget.value)} placeholder={t('search_reports')} class="label h-10 w-full rounded-sm border border-line-control bg-surface-card pr-10 pl-10 text-ink placeholder:font-normal placeholder:text-ink-subtle hover:border-ink-muted [&::-webkit-search-cancel-button]:hidden" />
				{#if text}
					<button type="button" onclick={() => typed('')} aria-label={t('clear_search')} class="absolute right-1 grid size-8 place-items-center rounded-sm text-ink-muted hover:bg-surface-sunken hover:text-ink">
						<HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.5} />
					</button>
				{/if}
			</label>
			<label class="flex items-center">
				<span class="sr-only">{t('col_reason')}</span>
				<select value={reason} onchange={(e) => patch({ reason: e.currentTarget.value === 'all' ? null : e.currentTarget.value })} class="label h-10 rounded-sm border border-line-control bg-surface-card pr-8 pl-3 text-ink hover:border-ink-muted">
					<option value="all">{t('reason_any')}</option>
					{#each REASONS as r (r)}<option value={r}>{t(`rp_${r}` as Key)}</option>{/each}
				</select>
			</label>
		</div>
	</div>

	<section class="flex flex-col">
		{#if pg.items.length}
			<table class="w-full text-left">
				<thead>
					<tr class="caption border-b border-line text-ink-muted">
						<th scope="col" class="py-2 font-medium">{t('col_item')}</th>
						<th scope="col" class="hidden py-2 font-medium md:table-cell">{t('col_reason')}</th>
						<th scope="col" class="py-2 text-right font-medium">{t('col_reports')}</th>
						<th scope="col" class="hidden py-2 pl-6 font-medium lg:table-cell">{t('col_last_report')}</th>
						<th scope="col" class="py-2 pl-6 font-medium">{t('col_status')}</th>
					</tr>
				</thead>
				<tbody>
					{#each pg.items as i (i.id)}
						<tr class="border-b border-line transition-colors duration-(--dur-fast) ease-(--ease-out) hover:bg-ground-alt">
							<th scope="row" class="py-3 font-normal">
								<button type="button" onclick={() => patch({ item: i.id }, true)} class="group flex max-w-md flex-col items-start rounded-sm text-left">
									<span class="label flex items-center gap-1 text-ink group-hover:text-brand-ink">
										{name(i)} <span class="caption font-normal text-ink-subtle">· {t(`kind_${i.kind}`)}</span>
										<HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.5} class="opacity-0 transition-[opacity,transform] duration-(--dur-base) ease-(--ease-out) group-hover:translate-x-[3px] group-hover:opacity-100" />
									</span>
									{#if i.post}<span class="caption line-clamp-1 text-ink-muted">{i.post.text}</span>{/if}
								</button>
							</th>
							<td class="body-sm hidden py-3 text-ink-muted md:table-cell">{t(`rp_${mainReason(i)}` as Key)}</td>
							<td class="label py-3 text-right text-ink tabular-nums">{num.format(i.reports.length)}</td>
							<td class="body-sm hidden py-3 pl-6 text-ink-muted tabular-nums lg:table-cell">{when.format(lastAt(i))}</td>
							<td class="py-3 pl-6">
								<span class="body-sm inline-flex items-center gap-2 whitespace-nowrap text-ink">
									<span aria-hidden="true" class="size-2 rounded-full {dot(i.status)}"></span>
									{t(`is_${i.status}`)}
								</span>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
			<nav aria-label={t('page_of').replace('{n}', num.format(pg.page)).replace('{total}', num.format(pg.pages))} class="flex items-center justify-between gap-3 pt-4">
				<span class="body-sm text-ink-muted">{t('page_of').replace('{n}', num.format(pg.page)).replace('{total}', num.format(pg.pages))}</span>
				<div class="flex gap-2">
					{#each [{ n: pg.page - 1, label: 'prev_page' as Key, icon: ArrowLeft01Icon, off: pg.page <= 1 }, { n: pg.page + 1, label: 'next_page' as Key, icon: ArrowRight01Icon, off: pg.page >= pg.pages }] as b (b.label)}
						<button type="button" disabled={b.off} onclick={() => patch({ page: b.n > 1 ? String(b.n) : null }, true)} aria-label={t(b.label)} class="grid size-10 place-items-center rounded-sm border border-line text-ink-muted hover:border-brand hover:bg-brand-tint hover:text-brand-ink disabled:pointer-events-none disabled:opacity-40">
							<HugeiconsIcon icon={b.icon} size={18} strokeWidth={1.5} />
						</button>
					{/each}
				</div>
			</nav>
		{:else}
			<div class="flex flex-col items-start gap-3 border-y border-line py-10">
				<p class="body-lg text-ink-muted">{t('no_reports')}</p>
				<button type="button" onclick={() => ((text = ''), patch({ reason: null, q: null }))} class="label h-10 rounded-sm border border-line-control px-4 text-brand-ink hover:bg-brand-tint">{t('clear_filters')}</button>
			</div>
		{/if}
	</section>
</div>

<ReportPanel item={open} {typeName} onclose={() => patch({ item: null }, true)} />
