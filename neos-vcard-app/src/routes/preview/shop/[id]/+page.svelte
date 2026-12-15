<script lang="ts">
	// A shop product as a page of its own (from Shop's Details or Order): Back and the cart at the top, the
	// gear large, then its name, price, description and (cards) the landing page's specs; Add to cart and
	// Order fixed at the bottom. Order puts it in the cart (once) and opens the cart. Gear that can't be
	// ordered yet shows Coming soon instead.
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon } from '@hugeicons/core-free-icons';
	import CartButton from '#lib/CartButton.svelte';
	import { nameOf } from '#lib/GearAdd.svelte';
	import ProductArt from '#lib/ProductArt.svelte';
	import { addToCart, inCart, taka } from '#lib/cart.svelte.js';
	import { cardSpecs } from '#lib/card-specs.js';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { byId, orderUrl, priceOf } from '#lib/products.js';

	let { data } = $props();
	const p = $derived(byId(data.id));
	const [name, detail] = $derived(nameOf(p));
	const spec = $derived(p.type === 'card' ? cardSpecs[i18n.lang === 'bn' ? 'bn' : 'en'][p.finish] : null);
	const about = $derived(t(`gear_about_${p.type === 'card' ? p.texture : p.type}`));
	const orderable = $derived(!!orderUrl(p));
	let note = $state('');

	function add() {
		addToCart(p.id);
		note = t('cart_added');
		setTimeout(() => (note = ''), 2500);
	}
	function order() {
		if (!inCart(p.id)) addToCart(p.id);
		goto('/preview/cart');
	}
</script>

<svelte:head><title>{name} · V Card</title></svelte:head>

<section class="vc-frame flex min-h-dvh flex-col items-center pt-[env(safe-area-inset-top)] pb-[calc(69px+env(safe-area-inset-bottom)+24px)]">
	<div class="flex w-full max-w-[560px] flex-col">
		<header class="flex h-14 items-center gap-1">
			<a href="/preview/gears?tab=shop" aria-label={t('back')} class="-ml-2 grid size-11 place-items-center rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
				<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			</a>
			<p class="label truncate">{t('shop')}</p>
			<CartButton class="-mr-2 ml-auto" />
		</header>

		<div class="flex flex-col gap-6 pt-2">
			<div class="mx-auto w-full max-w-[420px]"><ProductArt product={p} live={p.type === 'card'} /></div>
			<div class="flex flex-col gap-1">
				<h1 class="heading-lg">{name}</h1>
				<p class="body-lg text-ink-muted">{detail} · {taka(priceOf(p))}</p>
			</div>
			{#if spec}<p class="body-lg text-ink">{spec.desc}</p>{/if}
			<p class="body-lg text-ink-muted">{about}</p>
			{#if spec}
				<div class="flex flex-col gap-2">
					<h2 class="label">{t('specs')}</h2>
					<dl class="flex flex-col">
						{#each spec.specs as [k, v] (k)}
							<div class="flex justify-between gap-4 border-t border-line py-3">
								<dt class="body-sm text-ink-muted">{k}</dt>
								<dd class="body-sm text-right text-ink">{v}</dd>
							</div>
						{/each}
					</dl>
				</div>
			{/if}
			<p aria-live="polite" class="body-sm text-brand-ink empty:hidden">{note}</p>
		</div>
	</div>
</section>

<div class="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ground pb-[env(safe-area-inset-bottom)]">
	<div class="vc-frame mx-auto grid max-w-[560px] grid-cols-2 gap-2 py-3 nav:px-0">
		{#if orderable}
			<button type="button" onclick={add} class="vc-btn vc-btn--secondary w-full">{t('cart_add')}</button>
			<button type="button" onclick={order} class="vc-btn vc-btn--primary w-full">{t('order')}</button>
		{:else}
			<button type="button" disabled class="vc-btn col-span-2 w-full cursor-default border border-line bg-surface-sunken text-ink-muted">{t('coming_soon')}</button>
		{/if}
	</div>
</div>
