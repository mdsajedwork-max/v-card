<script lang="ts">
	// Orders: every order placed in the range (#lib/orders.ts, in step with the Dashboard), found by stage,
	// payment and search, 25 a page, each opening in a side panel to track it and move it on or cancel it.
	// Range, filters, page and the open order live in the address; stage changes last until reload.
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { untrack } from 'svelte';
	import { fly } from 'svelte/transition';
	import { SvelteSet } from 'svelte/reactivity';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon, Search01Icon } from '@hugeicons/core-free-icons';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { parseRange, rangeQuery, todayIso, type Range } from '#lib/analytics.ts';
	import { catalogue } from '#lib/catalogue.ts';
	import { bulkPlan, filterOrders, maskPhone, ordersIn, pageOf, PAYS, stageCounts, STATUSES, totalOf, type Order, type Pay, type Reason, type Status } from '#lib/orders.ts';
	import { advanceMany, cancelMany, withChanges } from '#lib/orders.svelte.js';
	import { reasonLabel, store } from '#lib/settings.svelte.js';
	import RangePicker from '#lib/RangePicker.svelte';
	import Segmented from '#lib/Segmented.svelte';
	import OrderPanel from '#lib/OrderPanel.svelte';

	const today = todayIso();
	const now = Date.now();

	// From the address
	const q = $derived(page.url.searchParams);
	const range = $derived(parseRange(q, today));
	const stage = $derived<Status | 'all'>((STATUSES as string[]).includes(q.get('stage') ?? '') ? (q.get('stage') as Status) : 'all');
	const pay = $derived<Pay | 'all'>((PAYS as string[]).includes(q.get('pay') ?? '') ? (q.get('pay') as Pay) : 'all');
	const search = $derived(q.get('q') ?? '');

	// Same history entry; a new filter goes back to page 1
	function patch(p: Record<string, string | null>, keepPage = false) {
		const u = new URL(page.url.href);
		for (const [k, v] of Object.entries(p)) {
			if (v) u.searchParams.set(k, v);
			else u.searchParams.delete(k);
		}
		if (!keepPage) u.searchParams.delete('page');
		goto(u, { replace: true, reset: false });
	}
	function setRange(r: Range) {
		const u = new URL(page.url.href);
		for (const k of ['range', 'from', 'to', 'page']) u.searchParams.delete(k);
		new URLSearchParams(rangeQuery(r)).forEach((v, k) => u.searchParams.set(k, v));
		goto(u, { replace: true, reset: false });
	}

	// Orders with this page's stage changes laid over them
	const all = $derived(ordersIn(range.from, range.to, today, now));
	const live = $derived(all.map(withChanges));
	const counts = $derived(stageCounts(live));
	const found = $derived(filterOrders(live, { stage, pay, q: search }));
	const pg = $derived(pageOf(found, Number(q.get('page'))));
	const open = $derived(q.get('order') ? (live.find((o) => o.no === q.get('order')) ?? null) : null);

	// Search: typed text reaches the address after a short pause
	let text = $state(page.url.searchParams.get('q') ?? '');
	let timer: ReturnType<typeof setTimeout>;
	function typed(v: string) {
		text = v;
		clearTimeout(timer);
		timer = setTimeout(() => patch({ q: v.trim() || null }), 250);
	}
	function clearAll() {
		text = '';
		patch({ stage: null, pay: null, q: null });
	}

	let listTop = $state<HTMLElement>();
	function toPage(n: number) {
		patch({ page: n > 1 ? String(n) : null }, true);
		listTop?.scrollIntoView({ block: 'start', behavior: document.documentElement.classList.contains('reduced') ? 'auto' : 'smooth' });
	}

	// Numbers, money and dates in the panel's language
	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const num = $derived(new Intl.NumberFormat(loc));
	const taka = (n: number) => `৳${num.format(n)}`;
	const when = $derived(new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }));
	const period = $derived.by(() => {
		const f = new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
		const d = (iso: string) => new Date(`${iso}T00:00:00Z`);
		return range.from === range.to ? f.format(d(range.from)) : f.formatRange(d(range.from), d(range.to));
	});
	const value = $derived(live.reduce((a, o) => (o.stage === 'cancelled' ? a : a + totalOf(o)), 0));
	const tabs = $derived((['all', ...STATUSES] as const).map((s) => ({ v: s, label: `${s === 'all' ? t('all') : t(`stage_${s}`)} ${num.format(counts[s])}` })));

	const productName = (id: string) => {
		const p = catalogue.find((x) => x.id === id)!;
		return `${t(`name_${p.name}` as Key)} ${t(`type_${p.type}`)}`;
	};
	const firstItem = (o: Order) => `${productName(o.items[0].id)} × ${num.format(o.items[0].qty)}`;
	// Bulk: chosen orders (kept across pages), and which of them each action applies to
	const selected = new SvelteSet<string>();
	const chosen = $derived(live.filter((o) => selected.has(o.no)));
	const plan = $derived(bulkPlan(chosen));
	const onPage = $derived(pg.items.map((o) => o.no));
	const allOnPage = $derived(onPage.length > 0 && onPage.every((n) => selected.has(n)));
	const someOnPage = $derived(onPage.some((n) => selected.has(n)));
	function togglePage() {
		const add = !allOnPage;
		for (const n of onPage) {
			if (add) selected.add(n);
			else selected.delete(n);
		}
	}
	// A new range or filter starts a fresh selection
	$effect(() => {
		[range.from, range.to, stage, pay, search];
		untrack(() => selected.clear());
	});

	let bulk = $state<HTMLDialogElement>();
	let bulkMode = $state<'advance' | 'cancel'>('advance');
	let bulkReason = $state<Reason | ''>('');
	let done = $state('');
	function askBulk(m: 'advance' | 'cancel') {
		bulkMode = m;
		bulkReason = '';
		bulk?.showModal();
	}
	function applyBulk() {
		if (bulkMode === 'cancel' && !bulkReason) return;
		const n = bulkMode === 'advance' ? advanceMany(plan.advance) : cancelMany(plan.cancel, bulkReason as Reason);
		selected.clear();
		bulk?.close();
		done = t('bulk_done').replace('{n}', num.format(n));
	}

	const dot = (s: Status) => (s === 'delivered' ? 'bg-positive' : s === 'cancelled' ? 'bg-critical' : 'bg-brand');
	const bulkNote = $derived.by(() => {
		const skipped = chosen.length - (bulkMode === 'advance' ? plan.advance.length : plan.cancel.length);
		const skip = skipped > 0 ? t(bulkMode === 'advance' ? 'skip_next' : 'skip_cancel').replace('{n}', num.format(skipped)) : '';
		return [skip, bulkMode === 'cancel' ? t('no_undo') : ''].filter(Boolean).join(' ');
	});
</script>

<svelte:head>
	<title>{t('orders')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap)">
	<header class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
		<div class="flex flex-col gap-1">
			<h1 class="heading-lg text-ink">{t('orders')}</h1>
			<p aria-live="polite" class="sr-only">{done}</p>
			<p class="body-sm text-ink-muted">
				{period} · {t('orders_summary').replace('{n}', num.format(live.length)).replace('{total}', taka(value))}
			</p>
		</div>
		<RangePicker name="orders-range" {range} {today} onchange={setRange} />
	</header>

	<!-- Find: stage tabs with counts, then search and payment -->
	<div class="flex flex-col gap-4">
		<Segmented name="order-stage" label={t('col_stage')} options={tabs} value={stage} onpick={(v) => patch({ stage: v === 'all' ? null : v })} />
		<div class="flex flex-wrap items-center gap-3">
			<label class="relative flex min-w-0 flex-1 items-center sm:max-w-sm">
				<span class="sr-only">{t('search_orders')}</span>
				<HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.5} class="pointer-events-none absolute left-3 text-ink-subtle" />
				<input
					type="search"
					value={text}
					oninput={(e) => typed(e.currentTarget.value)}
					placeholder={t('search_orders')}
					class="label h-10 w-full rounded-sm border border-line-control bg-surface-card pr-10 pl-10 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) placeholder:font-normal placeholder:text-ink-subtle hover:border-ink-muted [&::-webkit-search-cancel-button]:hidden"
				/>
				{#if text}
					<button type="button" onclick={() => typed('')} aria-label={t('clear_search')} class="absolute right-1 grid size-8 place-items-center rounded-sm text-ink-muted hover:bg-surface-sunken hover:text-ink">
						<HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.5} />
					</button>
				{/if}
			</label>
			<label class="flex items-center">
				<span class="sr-only">{t('payment')}</span>
				<select
					value={pay}
					onchange={(e) => patch({ pay: e.currentTarget.value === 'all' ? null : e.currentTarget.value })}
					class="label h-10 rounded-sm border border-line-control bg-surface-card pr-8 pl-3 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-ink-muted"
				>
					<option value="all">{t('pay_any')}</option>
					{#each PAYS as p (p)}<option value={p}>{t(`pay_${p}`)}</option>{/each}
				</select>
			</label>
		</div>
	</div>

	<!-- The list: secondary columns step aside below 860px (they are in the panel) -->
	<section bind:this={listTop} class="flex scroll-mt-[calc(var(--layout-nav-h)+1rem)] flex-col">
		{#if pg.items.length}
			<table class="w-full text-left">
				<thead>
					<tr class="caption border-b border-line text-ink-muted">
						<th scope="col" class="w-10 py-2">
							<input
								type="checkbox"
								aria-label={t('select_page')}
								checked={allOnPage}
								onchange={togglePage}
								{@attach (el: HTMLInputElement) => {
									el.indeterminate = someOnPage && !allOnPage;
								}}
								class="size-4 cursor-pointer accent-(--brand)"
							/>
						</th>
						<th scope="col" class="py-2 font-medium">{t('col_order')}</th>
						<th scope="col" class="hidden py-2 font-medium md:table-cell">{t('col_placed')}</th>
						<th scope="col" class="hidden py-2 font-medium md:table-cell">{t('col_items')}</th>
						<th scope="col" class="hidden py-2 font-medium lg:table-cell">{t('payment')}</th>
						<th scope="col" class="py-2 text-right font-medium">{t('col_total')}</th>
						<th scope="col" class="py-2 pl-6 font-medium">{t('col_stage')}</th>
					</tr>
				</thead>
				<tbody>
					{#each pg.items as o (o.no)}
						<tr class="border-b border-line transition-colors duration-(--dur-fast) ease-(--ease-out) hover:bg-ground-alt {selected.has(o.no) ? 'bg-brand-tint' : ''}">
							<td>
								<input
									type="checkbox"
									aria-label={t('select_order').replace('{no}', o.no)}
									checked={selected.has(o.no)}
									onchange={(e) => (e.currentTarget.checked ? selected.add(o.no) : selected.delete(o.no))}
									class="size-4 cursor-pointer accent-(--brand)"
								/>
							</td>
							<th scope="row" class="py-2.5 font-normal">
								<button
									id="row-{o.no}"
									type="button"
									onclick={() => patch({ order: o.no }, true)}
									class="group flex flex-col items-start rounded-sm text-left"
								>
									<span class="label flex items-center gap-1 text-ink tabular-nums group-hover:text-brand-ink">
										{o.no}
										<HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.5} class="opacity-0 transition-[opacity,transform] duration-(--dur-base) ease-(--ease-out) group-hover:translate-x-[3px] group-hover:opacity-100" />
									</span>
									<span class="caption text-ink-subtle tabular-nums">{maskPhone(o.phone)}</span>
								</button>
							</th>
							<td class="body-sm hidden text-ink-muted tabular-nums md:table-cell">{when.format(o.at)}</td>
							<td class="body-sm hidden text-ink md:table-cell">
								{firstItem(o)}
								{#if o.items.length > 1}<span class="text-ink-subtle"> {t('more_items').replace('{n}', num.format(o.items.length - 1))}</span>{/if}
							</td>
							<td class="body-sm hidden text-ink-muted lg:table-cell">{t(`pay_${o.pay}`)}</td>
							<td class="label text-right text-ink tabular-nums">{taka(totalOf(o))}</td>
							<td class="pl-6">
								<span class="body-sm inline-flex items-center gap-2 whitespace-nowrap text-ink">
									<span aria-hidden="true" class="size-2 rounded-full {dot(o.stage)}"></span>
									{t(`stage_${o.stage}`)}
								</span>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>

			<!-- Paging -->
			<nav aria-label={t('page_of').replace('{n}', num.format(pg.page)).replace('{total}', num.format(pg.pages))} class="flex items-center justify-between gap-3 pt-4">
				<span class="body-sm text-ink-muted">{t('page_of').replace('{n}', num.format(pg.page)).replace('{total}', num.format(pg.pages))}</span>
				<div class="flex gap-2">
					{#each [{ n: pg.page - 1, label: 'prev_page', icon: ArrowLeft01Icon, off: pg.page <= 1 }, { n: pg.page + 1, label: 'next_page', icon: ArrowRight01Icon, off: pg.page >= pg.pages }] as b (b.label)}
						<button
							type="button"
							disabled={b.off}
							onclick={() => toPage(b.n)}
							aria-label={t(b.label as Key)}
							class="grid size-10 place-items-center rounded-sm border border-line text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-brand hover:bg-brand-tint hover:text-brand-ink disabled:pointer-events-none disabled:opacity-40"
						>
							<HugeiconsIcon icon={b.icon} size={18} strokeWidth={1.5} />
						</button>
					{/each}
				</div>
			</nav>
		{:else}
			<div class="flex flex-col items-start gap-3 border-y border-line py-10">
				<p class="body-lg text-ink-muted">{t('no_orders')}</p>
				<button type="button" onclick={clearAll} class="label h-10 rounded-sm border border-line-control px-4 text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-brand-tint">
					{t('clear_filters')}
				</button>
			</div>
		{/if}
		<!-- Bulk bar: floats over the foot of the list while orders are chosen -->
		{#if selected.size}
			<div
				transition:fly={{ y: 12, duration: document.documentElement.classList.contains('reduced') ? 0 : 200 }}
				class="sticky bottom-4 z-20 mx-auto mt-4 flex w-fit max-w-full flex-wrap items-center gap-2 rounded-md border border-line bg-surface-card px-3 py-2 shadow-float"
			>
				<span class="label px-2 text-ink tabular-nums">{t('n_selected').replace('{n}', num.format(selected.size))}</span>
				<button
					type="button"
					disabled={!plan.advance.length}
					onclick={() => askBulk('advance')}
					class="group label inline-flex h-9 items-center gap-2 rounded-sm bg-brand px-4 text-on-brand transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-brand-hover active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40"
				>
					{t('bulk_next')}
					<HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.5} class="transition-transform duration-(--dur-base) ease-(--ease-out) group-hover:translate-x-[3px]" />
				</button>
				<button
					type="button"
					disabled={!plan.cancel.length}
					onclick={() => askBulk('cancel')}
					class="label h-9 rounded-sm border border-line-control px-4 text-critical transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken disabled:pointer-events-none disabled:opacity-40"
				>
					{t('bulk_cancel')}
				</button>
				<button type="button" onclick={() => selected.clear()} aria-label={t('clear_selection')} class="grid size-9 place-items-center rounded-sm text-ink-muted hover:bg-surface-sunken hover:text-ink">
					<HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.5} />
				</button>
			</div>
		{/if}
	</section>
</div>

<!-- Bulk confirmation: says how many change and how many are skipped; cancelling needs one reason -->
<dialog bind:this={bulk} aria-labelledby="bulk-title" class="m-auto w-[380px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-0 text-ink backdrop:bg-art-matte/40">
	<form
		method="dialog"
		class="flex flex-col gap-4 p-6"
		onsubmit={(e) => {
			e.preventDefault();
			applyBulk();
		}}
	>
		<h2 id="bulk-title" class="heading-sm text-ink">
			{bulkMode === 'advance'
				? t('confirm_bulk_next').replace('{n}', num.format(plan.advance.length))
				: t('confirm_bulk_cancel').replace('{n}', num.format(plan.cancel.length))}
		</h2>
		{#if bulkMode === 'cancel'}
			<fieldset class="flex flex-col gap-1">
				<legend class="caption mb-1 text-ink-muted">{t('cancel_reason')}</legend>
				{#each store.reasons as r (r.id)}
					<label class="label flex h-9 cursor-pointer items-center gap-3 rounded-sm px-2 text-ink hover:bg-surface-sunken">
						<input type="radio" name="bulk-reason" value={r.id} bind:group={bulkReason} required class="accent-(--brand)" />
						{reasonLabel(r)}
					</label>
				{/each}
			</fieldset>
		{/if}
		{#if bulkNote}<p class="body-sm text-ink-muted">{bulkNote}</p>{/if}
		<div class="flex flex-wrap justify-end gap-3">
			<button type="button" onclick={() => bulk?.close()} class="label h-10 rounded-sm px-4 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink">
				{t('go_back')}
			</button>
			<button
				type="submit"
				disabled={bulkMode === 'cancel' && !bulkReason}
				class="label h-10 rounded-sm px-4 transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 {bulkMode === 'cancel'
					? 'border border-critical text-critical hover:bg-surface-sunken'
					: 'bg-brand text-on-brand hover:bg-brand-hover'}"
			>
				{bulkMode === 'cancel' ? t('bulk_cancel') : t('confirm')}
			</button>
		</div>
	</form>
</dialog>

<OrderPanel order={open} onclose={() => patch({ order: null }, true)} />
