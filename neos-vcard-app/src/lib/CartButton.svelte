<script lang="ts">
	// The cart icon with how many items are in it; opens the cart.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ShoppingCart01Icon } from '@hugeicons/core-free-icons';
	import { cartCount } from '#lib/cart.svelte.js';
	import { i18n, t } from '#lib/i18n.svelte.js';

	let { class: cls = '' }: { class?: string } = $props();
	const n = $derived(cartCount());
</script>

<a
	href="/preview/cart"
	aria-label={n ? t('cart_n').replace('{n}', n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en')) : t('cart')}
	class="relative grid size-11 shrink-0 place-items-center rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken {cls}"
>
	<HugeiconsIcon icon={ShoppingCart01Icon} size={20} strokeWidth={1.5} />
	{#if n}
		<span aria-hidden="true" class="caption absolute top-1 right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-brand px-1 text-on-brand tabular-nums">
			{n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en')}
		</span>
	{/if}
</a>
