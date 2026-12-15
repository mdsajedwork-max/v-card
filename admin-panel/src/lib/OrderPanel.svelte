<script lang="ts">
	// One order in a side panel (native <dialog>: focus trap, Escape and focus return for free), sliding in
	// from the right: tracking timeline, items and totals, payment, phone and address, and the only stage
	// moves (next stage, or cancel before the courier), each behind a small confirmation dialog.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowRight01Icon, Cancel01Icon } from '@hugeicons/core-free-icons';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { STAGES } from '#lib/analytics.ts';
	import { catalogue } from '#lib/catalogue.ts';
	import { canCancel, NEXT, totalOf, type Order, type Reason, type Status } from '#lib/orders.ts';
	import { advance, cancel } from '#lib/orders.svelte.js';
	import { reasonById, reasonLabel, store } from '#lib/settings.svelte.js';

	let { order, onclose }: { order: Order | null; onclose: () => void } = $props();

	let panel = $state<HTMLDialogElement>();
	let ask = $state<HTMLDialogElement>();
	let mode = $state<'advance' | 'cancel'>('advance');
	let reason = $state<Reason | ''>('');

	$effect(() => {
		if (!panel) return;
		if (order && !panel.open) panel.showModal();
		else if (!order && panel.open) panel.close();
	});

	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const num = $derived(new Intl.NumberFormat(loc));
	const when = $derived(new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }));
	const taka = (n: number) => `৳${num.format(n)}`;
	const stageName = (s: Status) => t(`stage_${s}`);
	// "Mark as out for delivery": stage names sit mid-sentence in English
	const inSentence = (s: string) => (i18n.lang === 'en' ? s.toLowerCase() : s);
	const productName = (id: string) => {
		const p = catalogue.find((x) => x.id === id)!;
		return `${t(`name_${p.name}` as Key)} ${t(`type_${p.type}`)}`;
	};
	const next = $derived(order ? NEXT[order.stage] : null);

	function open(m: 'advance' | 'cancel') {
		mode = m;
		reason = '';
		ask?.showModal();
	}
	function confirm() {
		if (!order) return;
		if (mode === 'advance') advance(order);
		else if (reason) cancel(order, reason);
		ask?.close();
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={panel}
	aria-labelledby="order-title"
	onclose={onclose}
	onclick={(e) => e.target === panel && panel?.close()}
	class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[440px] max-w-full translate-x-full border-l border-line bg-ground p-0 text-ink transition-transform duration-(--dur-slow) ease-(--ease-out) backdrop:bg-art-matte/40 open:flex open:translate-x-0 open:flex-col starting:open:translate-x-full"
>
	{#if order}
		<header class="flex h-(--layout-nav-h) shrink-0 items-center justify-between gap-3 border-b border-line px-6">
			<div class="flex min-w-0 items-baseline gap-3">
				<h2 id="order-title" class="heading-sm text-ink tabular-nums">{order.no}</h2>
				<span class="body-sm text-ink-muted">{stageName(order.stage)}</span>
			</div>
			<button
				type="button"
				onclick={() => panel?.close()}
				aria-label={t('close')}
				class="grid size-10 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink"
			>
				<HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.5} />
			</button>
		</header>

		<div class="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-6 py-6">
			<!-- Tracking: every stage, with the time it was reached -->
			<section class="flex flex-col gap-4">
				<h3 class="caption text-ink-muted">{t('tracking')}</h3>
				<ol class="flex flex-col">
					{#each STAGES as s, k (s)}
						{@const at = order.history[k]}
						{@const reached = at !== undefined}
						{@const current = reached && k === order.history.length - 1 && order.stage !== 'cancelled'}
						<li class="relative flex gap-3 pb-5 last:pb-0">
							{#if k < STAGES.length - 1 || order.stage === 'cancelled'}
								<span aria-hidden="true" class="absolute top-4 bottom-0 left-[7px] w-px {order.history[k + 1] !== undefined ? 'bg-brand' : 'bg-line'}"></span>
							{/if}
							<span
								aria-hidden="true"
								class="relative mt-0.5 size-4 shrink-0 rounded-full border-2 transition-colors duration-(--dur-slow) ease-(--ease-out) {reached ? 'border-brand bg-brand' : 'border-line-control bg-ground'} {current ? 'ring-4 ring-brand-tint' : ''}"
							></span>
							<div class="flex min-w-0 flex-1 items-baseline justify-between gap-3">
								<span class="label {reached ? 'text-ink' : 'text-ink-subtle'}">{stageName(s)}</span>
								<span class="caption text-right tabular-nums {reached ? 'text-ink-muted' : 'text-ink-subtle'}">{reached ? when.format(at) : t('not_yet')}</span>
							</div>
						</li>
					{/each}
					{#if order.stage === 'cancelled'}
						<li class="relative flex gap-3">
							<span aria-hidden="true" class="mt-0.5 size-4 shrink-0 rounded-full border-2 border-critical bg-critical"></span>
							<div class="flex min-w-0 flex-1 items-baseline justify-between gap-3">
								<span class="label text-critical">{t('cancelled_for').replace('{reason}', reasonById(order.reason!))}</span>
								<span class="caption text-right text-ink-muted tabular-nums">{when.format(order.cancelledAt!)}</span>
							</div>
						</li>
					{/if}
				</ol>
			</section>

			<!-- Items and totals -->
			<section class="flex flex-col gap-2">
				<h3 class="caption text-ink-muted">{t('col_items')}</h3>
				<ul class="flex flex-col">
					{#each order.items as l (l.id)}
						<li class="flex items-baseline justify-between gap-3 border-b border-line py-2">
							<span class="label text-ink">{productName(l.id)} <span class="font-normal text-ink-muted">× {num.format(l.qty)}</span></span>
							<span class="label text-ink tabular-nums">{taka(l.price * l.qty)}</span>
						</li>
					{/each}
					<li class="flex items-baseline justify-between gap-3 border-b border-line py-2">
						<span class="body-sm text-ink-muted">{t('delivery')}</span>
						<span class="body-sm text-ink-muted tabular-nums">{taka(order.delivery)}</span>
					</li>
					<li class="flex items-baseline justify-between gap-3 py-2">
						<span class="label text-ink">{t('col_total')}</span>
						<span class="text-xl font-light text-ink tabular-nums">{taka(totalOf(order))}</span>
					</li>
				</ul>
			</section>

			<!-- Payment and where it goes -->
			<dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
				<dt class="body-sm text-ink-muted">{t('payment')}</dt>
				<dd class="label text-ink">{t(`pay_${order.pay}`)}</dd>
				<dt class="body-sm text-ink-muted">{t('phone')}</dt>
				<dd class="label text-ink tabular-nums"><a href="tel:{order.phone}" class="rounded-sm hover:text-brand-ink">{order.phone}</a></dd>
				<dt class="body-sm text-ink-muted">{t('address')}</dt>
				<dd class="label text-ink">{order.address}</dd>
			</dl>
		</div>

		<!-- The only moves: the next stage, or cancel before the courier has it -->
		{#if next || canCancel(order.stage)}
			<footer class="flex shrink-0 flex-wrap items-center gap-3 border-t border-line px-6 py-4">
				{#if next}
					<button
						type="button"
						onclick={() => open('advance')}
						class="group label inline-flex h-11 items-center gap-2 rounded-sm bg-brand px-5 text-on-brand transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-brand-hover active:scale-[0.98] active:bg-brand-press"
					>
						{t('mark_as').replace('{stage}', inSentence(stageName(next)))}
						<HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={1.5} class="transition-transform duration-(--dur-base) ease-(--ease-out) group-hover:translate-x-[3px]" />
					</button>
				{/if}
				{#if canCancel(order.stage)}
					<button
						type="button"
						onclick={() => open('cancel')}
						class="label h-11 rounded-sm border border-line-control px-5 text-critical transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken"
					>
						{t('cancel_order')}
					</button>
				{/if}
			</footer>
		{/if}

		<!-- Confirmation; cancelling also needs a reason -->
		<dialog bind:this={ask} aria-labelledby="ask-title" class="m-auto w-[360px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-0 text-ink backdrop:bg-art-matte/40">
			<form
				method="dialog"
				class="flex flex-col gap-4 p-6"
				onsubmit={(e) => {
					e.preventDefault();
					confirm();
				}}
			>
				<h3 id="ask-title" class="heading-sm text-ink">
					{mode === 'advance' && next
						? t('confirm_advance').replace('{no}', order.no).replace('{stage}', inSentence(stageName(next)))
						: t('confirm_cancel').replace('{no}', order.no)}
				</h3>
				{#if mode === 'cancel'}
					<fieldset class="flex flex-col gap-1">
						<legend class="caption mb-1 text-ink-muted">{t('cancel_reason')}</legend>
						{#each store.reasons as r (r.id)}
							<label class="label flex h-9 cursor-pointer items-center gap-3 rounded-sm px-2 text-ink hover:bg-surface-sunken">
								<input type="radio" name="reason" value={r.id} bind:group={reason} required class="accent-(--brand)" />
								{reasonLabel(r)}
							</label>
						{/each}
					</fieldset>
				{/if}
				<p class="body-sm text-ink-muted">{t('no_undo')}</p>
				<div class="flex flex-wrap justify-end gap-3">
					<button type="button" onclick={() => ask?.close()} class="label h-10 rounded-sm px-4 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink">
						{t('go_back')}
					</button>
					<button
						type="submit"
						disabled={mode === 'cancel' && !reason}
						class="label h-10 rounded-sm px-4 transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 {mode === 'cancel'
							? 'border border-critical text-critical hover:bg-surface-sunken'
							: 'bg-brand text-on-brand hover:bg-brand-hover'}"
					>
						{mode === 'cancel' ? t('cancel_order') : t('confirm')}
					</button>
				</div>
			</form>
		</dialog>
	{/if}
</dialog>
