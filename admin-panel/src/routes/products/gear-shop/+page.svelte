<script lang="ts">
	// Gear shop: which active products the app's Shop shows and in what order, beside a phone preview.
	// The list is one grid (position, product, order, shown) so every row lines up under its header.
	import { tick } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon, ArrowUp01Icon } from '@hugeicons/core-free-icons';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { move } from '#lib/products.ts';
	import { active, byId, catalog, materialOf, nameOf, typeName } from '#lib/products.svelte.js';
	import ProductThumb from '#lib/ProductThumb.svelte';
	import PhoneFrame from '#lib/PhoneFrame.svelte';
	import Switch from '#lib/Switch.svelte';

	const num = $derived(new Intl.NumberFormat(i18n.lang === 'bn' ? 'bn-BD' : 'en-US'));
	const rows = $derived(catalog.shop.map((s) => ({ ...s, p: byId(s.id)! })).filter((r) => r.p));
	const shown = $derived(rows.filter((r) => r.on));
	const addable = $derived(active().filter((p) => !catalog.shop.some((s) => s.id === p.id)));

	async function shift(i: number, dir: -1 | 1) {
		const id = catalog.shop[i].id;
		catalog.shop = move(catalog.shop, i, dir);
		await tick();
		const same = document.getElementById(`shop-${dir < 0 ? 'up' : 'down'}-${id}`) as HTMLButtonElement | null;
		(same && !same.disabled ? same : document.getElementById(`shop-${dir < 0 ? 'down' : 'up'}-${id}`))?.focus();
	}
	const iconBtn =
		'grid size-9 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink disabled:pointer-events-none disabled:opacity-30';
	// position · product · order · shown
	const cols = 'grid grid-cols-[2rem_minmax(0,1fr)_auto_3.5rem] items-center gap-x-4';
</script>

<svelte:head>
	<title>{t('prod_shop')} · {t('products')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<header class="flex flex-wrap items-end justify-between gap-4">
		<div class="flex flex-col gap-1">
			<h1 class="heading-lg text-ink">{t('prod_shop')}</h1>
			<p class="body-sm text-ink-muted tabular-nums">{t('n_shown').replace('{n}', num.format(shown.length)).replace('{total}', num.format(rows.length))}</p>
		</div>
		{#if addable.length}
			<select
				value=""
				aria-label={t('add_to_list')}
				onchange={(e) => {
					if (e.currentTarget.value) catalog.shop.push({ id: e.currentTarget.value, on: true });
					e.currentTarget.value = '';
				}}
				class="label h-10 w-64 rounded-sm border border-line-control bg-surface-card pr-8 pl-3 text-ink hover:border-ink-muted"
			>
				<option value="">+ {t('add_to_list')}</option>
				{#each addable as p (p.id)}<option value={p.id}>{nameOf(p)} · {typeName(p)}</option>{/each}
			</select>
		{/if}
	</header>

	<div class="grid items-start gap-(--section-gap) lg:grid-cols-[minmax(0,1fr)_auto] xl:gap-16">
		<section class="flex min-w-0 flex-col gap-3">
			<div role="presentation" class="{cols} caption border-b border-line pb-2 text-ink-muted">
				<span class="text-right">#</span>
				<span>{t('col_product')}</span>
				<span class="text-center">{t('col_position')}</span>
				<span class="text-right">{t('col_shown')}</span>
			</div>
			<ol>
				{#each rows as r, i (r.id)}
					{@const locked = r.on && shown.length === 1}
					<li class="{cols} border-b border-line py-3 transition-opacity duration-(--dur-base) {r.on ? '' : 'opacity-50'}">
						<span class="caption text-right text-ink-subtle tabular-nums">{num.format(i + 1)}</span>
						<span class="flex min-w-0 items-center gap-4">
							<ProductThumb product={r.p} class="w-16 shrink-0" />
							<span class="flex min-w-0 flex-col">
								<span class="label truncate text-ink">{nameOf(r.p)}</span>
								<span class="caption truncate text-ink-muted tabular-nums">{typeName(r.p)} · ৳{num.format(r.p.price)}</span>
							</span>
						</span>
						<span class="flex items-center">
							<button id="shop-up-{r.id}" type="button" aria-label="{t('move_up')}: {nameOf(r.p)}" disabled={i === 0} onclick={() => shift(i, -1)} class={iconBtn}>
								<HugeiconsIcon icon={ArrowUp01Icon} size={18} strokeWidth={1.5} />
							</button>
							<button id="shop-down-{r.id}" type="button" aria-label="{t('move_down')}: {nameOf(r.p)}" disabled={i === rows.length - 1} onclick={() => shift(i, 1)} class={iconBtn}>
								<HugeiconsIcon icon={ArrowDown01Icon} size={18} strokeWidth={1.5} />
							</button>
						</span>
						<span class="flex justify-end">
							<Switch checked={r.on} label="{t('show_in_shop')}: {nameOf(r.p)}" {locked} lockedBy="shop-locked" onchange={(on) => (catalog.shop[i].on = on)} />
						</span>
					</li>
				{/each}
			</ol>
			{#if shown.length === 1}<p id="shop-locked" class="caption text-ink-subtle">{t('last_shown')}</p>{/if}
		</section>

		<aside class="flex justify-center lg:sticky lg:top-[calc(var(--layout-nav-h)+var(--page-pad))]">
			<PhoneFrame screen={t('prod_shop')}>
				<div class="flex h-10 shrink-0 items-center border-b border-line px-4"><span class="label text-ink">{t('gears')}</span></div>
				<ul class="flex min-h-0 flex-1 flex-col overflow-y-auto px-4">
					{#each shown as r (r.id)}
						<li class="flex items-center gap-3 border-b border-line py-3 last:border-b-0">
							<ProductThumb product={r.p} class="w-14 shrink-0" />
							<span class="flex min-w-0 flex-1 flex-col">
								<span class="label truncate text-ink">{nameOf(r.p)}</span>
								<span class="caption truncate text-ink-muted">{materialOf(r.p)}</span>
							</span>
							<span class="label shrink-0 text-ink tabular-nums">৳{num.format(r.p.price)}</span>
						</li>
					{/each}
				</ul>
			</PhoneFrame>
		</aside>
	</div>
</div>
