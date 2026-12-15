<script lang="ts">
	// The cart: each item with its price and how many (one fewer / one more, Remove), the total, and Place
	// order, which opens Checkout. Empty: a way back to the shop.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, Delete02Icon, MinusSignIcon, PlusSignIcon } from '@hugeicons/core-free-icons';
	import { nameOf } from '#lib/GearAdd.svelte';
	import { cart, setQty, subtotal, taka } from '#lib/cart.svelte.js';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { byId, priceOf } from '#lib/products.js';

	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const step =
		'grid size-11 place-items-center rounded-sm border border-line text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken';
</script>

<svelte:head><title>{t('cart')} · V Card</title></svelte:head>

<section class="vc-frame flex min-h-dvh flex-col items-center pt-[env(safe-area-inset-top)] pb-[calc(24px+env(safe-area-inset-bottom))]">
	<div class="flex w-full max-w-[560px] flex-1 flex-col">
		<header class="flex h-14 items-center gap-1">
			<a href="/preview/gears?tab=shop" aria-label={t('back')} class="-ml-2 grid size-11 place-items-center rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
				<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			</a>
			<h1 class="label truncate">{t('cart')}</h1>
		</header>

		{#if cart.items.length}
			<ul class="flex flex-col">
				{#each cart.items as item (item.id)}
					{@const [name, detail] = nameOf(byId(item.id))}
					<li class="flex flex-wrap items-center justify-between gap-3 border-b border-line py-4">
						<a href="/preview/shop/{item.id}" class="flex min-w-0 flex-col gap-0.5 rounded-sm">
							<span class="label text-ink">{name}</span>
							<span class="body-sm text-ink-muted">{detail} · {taka(priceOf(byId(item.id)))}</span>
						</a>
						<div class="flex items-center gap-2">
							<button type="button" onclick={() => setQty(item.id, item.qty - 1)} aria-label="{t('cart_fewer')}: {name}" class={step}>
								<HugeiconsIcon icon={MinusSignIcon} size={20} strokeWidth={1.5} />
							</button>
							<span class="label w-6 text-center tabular-nums">{num(item.qty)}</span>
							<button type="button" onclick={() => setQty(item.id, item.qty + 1)} aria-label="{t('cart_more')}: {name}" class={step}>
								<HugeiconsIcon icon={PlusSignIcon} size={20} strokeWidth={1.5} />
							</button>
							<button type="button" onclick={() => setQty(item.id, 0)} aria-label="{t('cart_remove')}: {name}" class="grid size-11 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-critical">
								<HugeiconsIcon icon={Delete02Icon} size={20} strokeWidth={1.5} />
							</button>
						</div>
					</li>
				{/each}
			</ul>
			<div class="flex flex-col gap-4 pt-5">
				<p class="flex justify-between"><span class="label">{t('co_subtotal')}</span><span class="label tabular-nums">{taka(subtotal())}</span></p>
				<p class="body-sm -mt-2 text-ink-muted">{t('co_delivery_later')}</p>
				<a href="/preview/checkout" class="vc-btn vc-btn--primary w-full">{t('cart_checkout')}</a>
			</div>
		{:else}
			<div class="flex flex-1 flex-col items-center justify-center gap-4 text-center">
				<p class="body-lg text-ink-muted">{t('cart_empty')}</p>
				<a href="/preview/gears?tab=shop" class="vc-btn vc-btn--primary">{t('cart_browse')}</a>
			</div>
		{/if}
	</div>
</section>
