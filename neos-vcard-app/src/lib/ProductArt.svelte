<script lang="ts">
	// What a product looks like. Cards use the real V Card face (live = the owner's motion); other types
	// sit on a stage with the card's proportions so tiles line up. Decorative: the parent carries the label.
	// ponytail: drawn stand-ins for tags and keychains until real product art exists.
	import Logo from '#lib/Logo.svelte';
	import NfcCard from '#lib/NfcCard.svelte';
	import type { Colour, Product } from '#lib/products.js';
	import { profile, type Profile } from '#lib/profile.svelte.js';

	// who: the profile the card prints (the active one unless the gear is tied to another)
	let { product: p, live = false, who = profile }: { product: Product; live?: boolean; who?: Profile } = $props();

	const fills: Record<Colour, string> = {
		white: 'bg-art-cream text-art-matte',
		black: 'bg-art-matte text-art-cream',
		ember: 'bg-art-ember text-on-brand mono-logo'
	};
</script>

{#snippet nfc(cls: string)}
	<svg class={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
		<path d="M8.5 7.5a6 6 0 0 1 0 9" /><path d="M12 5a9.5 9.5 0 0 1 0 14" /><path d="M15.5 2.5a13 13 0 0 1 0 19" />
		<circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none" />
	</svg>
{/snippet}

{#if p.type === 'card'}
	<NfcCard name={who.name} meta={who.occupation} finish={p.finish} texture={p.texture} {live} />
{:else}
	<div aria-hidden="true" class="grid aspect-[1.586] w-full place-items-center rounded-lg bg-surface-sunken">
		{#if p.type === 'tag'}
			<!-- Sized by width: a % height can't resolve against a height that comes from aspect-ratio -->
			<span class="grid aspect-square w-[35%] place-items-center rounded-full shadow-card ring-1 ring-line {fills[p.colour]}">
				{@render nfc('w-[30%]')}
			</span>
		{:else}
			<!-- Lies flat: ring hole on the left, logo and NFC mark along the fob -->
			<span class="relative flex aspect-[2.4] w-[58%] items-center justify-end gap-[8%] rounded-lg pr-[9%] shadow-card {fills[p.colour]}">
				<span class="absolute left-[7%] aspect-square h-[28%] rounded-full bg-surface-sunken"></span>
				<Logo label="" class="h-auto w-[44%]" />
				{@render nfc('w-[11%]')}
			</span>
		{/if}
	</div>
{/if}

<style>
	/* On orange the logo's orange parts take the ink colour so they stay visible */
	.mono-logo {
		--logo-accent: currentColor;
	}
</style>
