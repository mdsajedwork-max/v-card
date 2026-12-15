<script lang="ts">
	// My orders, from the Shop tab: every order with its number, date, total and the stage it is at. ?no=
	// opens one order's tracking: a timeline from Order placed to Delivered (done, current, still to come),
	// what is in it, where it is going and how it is paid. The stage follows the clock (orders.svelte.ts).
	// The query is read after hydration because the page is prerendered without one.
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
	import { nameOf } from '#lib/GearAdd.svelte';
	import { taka } from '#lib/cart.svelte.js';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { orders, reachedAt, STAGES, stageAt, totalOf } from '#lib/orders.svelte.js';
	import { byId } from '#lib/products.js';

	let now = $state(Date.now());
	let ready = $state(false);
	onMount(() => {
		ready = true;
		const id = setInterval(() => (now = Date.now()), 2000);
		return () => clearInterval(id);
	});
	const no = $derived(ready ? page.url.searchParams.get('no') : null);
	const open = $derived(no ? orders.find((o) => o.no === no) : undefined);

	const locale = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-GB');
	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const day = (ms: number) => new Date(ms).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
	const time = (ms: number) => new Date(ms).toLocaleString(locale, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
	const count = (o: (typeof orders)[number]) => o.items.reduce((n, i) => n + i.qty, 0);
	const chip = (done: boolean) => (done ? 'bg-surface-sunken text-ink-muted' : 'bg-brand-tint text-brand-ink');
</script>

<svelte:head><title>{open ? open.no : t('ord_title')} · V Card</title></svelte:head>

<section class="vc-frame flex min-h-dvh flex-col items-center pt-[env(safe-area-inset-top)] pb-[calc(24px+env(safe-area-inset-bottom))]">
	<div class="flex w-full max-w-[560px] flex-1 flex-col">
		<header class="flex h-14 items-center gap-1">
			<a href={open ? '/preview/orders' : '/preview/gears?tab=shop'} aria-label={t('back')} class="-ml-2 grid size-11 place-items-center rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
				<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			</a>
			<h1 class="label truncate">{open ? t('co_order_no').replace('{n}', open.no) : t('ord_title')}</h1>
		</header>

		{#if open}
			{@const at = stageAt(open, now)}
			<div class="flex flex-col gap-6 pt-2">
				<div class="flex flex-col gap-1">
					<p class="heading-lg" aria-live="polite">{t(`ord_stage_${STAGES[at]}`)}</p>
					<p class="body-sm text-ink-muted">{day(open.at)} · {taka(totalOf(open))}</p>
				</div>

				<!-- The timeline: a dot per stage on one line; done stages filled, the current one ringed -->
				<ol class="flex flex-col">
					{#each STAGES as s, i (s)}
						{@const done = i <= at}
						<li class="relative flex gap-4 pb-6 last:pb-0" aria-current={i === at ? 'step' : undefined}>
							{#if i < STAGES.length - 1}<span aria-hidden="true" class="absolute top-6 bottom-0 left-[11px] w-0.5 {i < at ? 'bg-brand' : 'bg-line'}"></span>{/if}
							<span aria-hidden="true" class="relative grid size-6 shrink-0 place-items-center rounded-full {done ? 'bg-brand text-on-brand' : 'border-2 border-line bg-ground'} {i === at ? 'ring-4 ring-brand-tint-strong' : ''}">
								{#if done}<HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.5} />{/if}
							</span>
							<span class="flex min-w-0 flex-col gap-0.5">
								<span class="label {done ? 'text-ink' : 'text-ink-muted'}">{t(`ord_stage_${s}`)}</span>
								{#if done}<span class="body-sm text-ink-muted">{t(`ord_hint_${s}`)}</span><span class="caption text-ink-subtle">{time(reachedAt(open, i))}</span>{/if}
							</span>
						</li>
					{/each}
				</ol>

				<div class="flex flex-col gap-3 rounded-md border border-line bg-surface-card p-4">
					<ul class="flex flex-col gap-2 border-b border-dashed border-line pb-3">
						{#each open.items as item (item.id)}
							{@const [n, d] = nameOf(byId(item.id))}
							<li class="flex justify-between gap-3">
								<span class="min-w-0"><span class="body-sm block text-ink">{n} × {num(item.qty)}</span><span class="caption block text-ink-muted">{d}</span></span>
								<span class="body-sm shrink-0 tabular-nums">{taka(item.price * item.qty)}</span>
							</li>
						{/each}
					</ul>
					<p class="flex justify-between"><span class="body-sm text-ink-muted">{t('co_delivery')}</span><span class="body-sm tabular-nums">{taka(open.delivery)}</span></p>
					<p class="flex justify-between border-t border-dashed border-line pt-3"><span class="label">{t('co_total')}</span><span class="heading-sm tabular-nums">{taka(totalOf(open))}</span></p>
					<p class="caption text-ink-muted">{t(open.pay === 'cod' && at < STAGES.length - 1 ? 'co_due' : 'co_paid')} · {t(`co_${open.pay}`)}</p>
				</div>

				<div class="flex flex-col gap-1">
					<p class="caption text-ink-muted">{t('ord_deliver_to')}</p>
					<p class="body-sm text-ink">{open.address}</p>
					<p class="body-sm text-ink-muted">{open.phone}</p>
				</div>
			</div>
		{:else if orders.length}
			<ul class="flex flex-col gap-2 pt-2">
				{#each orders as o (o.no)}
					{@const at = stageAt(o, now)}
					<li>
						<a href="/preview/orders?no={o.no}" class="flex items-center justify-between gap-3 rounded-md border border-line bg-surface-card p-4 transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
							<span class="flex min-w-0 flex-col gap-0.5">
								<span class="label text-ink">{o.no}</span>
								<span class="body-sm text-ink-muted">{day(o.at)} · {t('ord_items_n').replace('{n}', num(count(o)))} · {taka(totalOf(o))}</span>
							</span>
							<span class="caption inline-flex h-7 shrink-0 items-center rounded-sm px-2.5 {chip(at === STAGES.length - 1)}">{t(`ord_stage_${STAGES[at]}`)}</span>
						</a>
					</li>
				{/each}
			</ul>
		{:else}
			<div class="flex flex-1 flex-col items-center justify-center gap-4 text-center">
				<p class="body-lg text-ink-muted">{t('ord_none')}</p>
				<a href="/preview/gears?tab=shop" class="vc-btn vc-btn--primary">{t('cart_browse')}</a>
			</div>
		{/if}
	</div>
</section>
