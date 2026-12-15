<script lang="ts">
	// A product at a glance: a card's face, a tag as a round swatch, a keychain as a rounded square with a ring.
	import CardFace from '#lib/CardFace.svelte';
	import type { Product } from '#lib/products.ts';

	let { product, class: cls = 'w-16' }: { product: Product; class?: string } = $props();
</script>

<span aria-hidden="true" class="grid shrink-0 place-items-center {cls}">
	{#if product.face}
		<CardFace face={product.face} class="rounded-sm" />
	{:else}
		<span
			class="block aspect-square w-[62%] border border-line {product.type === 'tag' ? 'rounded-full' : 'rounded-md ring-2 ring-line-control ring-offset-2 ring-offset-ground'}"
			style="background:{product.colour}"
		></span>
	{/if}
</span>
