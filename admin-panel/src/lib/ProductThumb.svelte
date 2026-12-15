<script lang="ts">
	// A product at a glance: a card's face, a tag as a round swatch, a keychain as a rounded square with a ring.
	// An uploaded SVG design fills the same shape instead of the colours. It is drawn with <img>, so any
	// script inside the SVG never runs.
	import CardFace from '#lib/CardFace.svelte';
	import type { Product } from '#lib/products.ts';

	let { product, class: cls = 'w-16' }: { product: Product; class?: string } = $props();
	const shape = $derived(product.type === 'tag' ? 'rounded-full' : 'rounded-md ring-2 ring-line-control ring-offset-2 ring-offset-ground');
</script>

<span aria-hidden="true" class="grid shrink-0 place-items-center {cls}">
	{#if product.design}
		{#if product.type === 'card'}
			<img src={product.design} alt="" class="block aspect-[1.586] w-full rounded-sm border border-line object-cover" />
		{:else}
			<img src={product.design} alt="" class="block aspect-square w-[62%] border border-line object-cover {shape}" />
		{/if}
	{:else if product.face}
		<CardFace face={product.face} class="rounded-sm" />
	{:else}
		<span class="block aspect-square w-[62%] border border-line {shape}" style="background:{product.colour}"></span>
	{/if}
</span>
