<script lang="ts">
	// "We detected a new gear": the empty card tapped while signed out (gear.svelte.ts remembered it), offered
	// after sign-in. The product, its name and code, Add it and Not now. After login, Add it opens Add a gear
	// at set-up for it (the user picks the profile it shows) and Not now opens Home. In onboarding
	// (`onboarding`, after Meet V Card), Add it adds it to the new account's profile and goes on to the basic
	// profile step; Not now and Skip go to the Add a gear step. Leaving the page forgets the card either way;
	// with nothing remembered it goes where Not now would.
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { nameOf } from '#lib/GearAdd.svelte';
	import ProductArt from '#lib/ProductArt.svelte';
	import SkipLink from '#lib/SkipLink.svelte';
	import { addGear, forget, found, type Found } from '#lib/gear.svelte.js';
	import { t } from '#lib/i18n.svelte.js';
	import { byId } from '#lib/products.js';

	let { onboarding = false }: { onboarding?: boolean } = $props();
	const later = $derived(onboarding ? '/preview/welcome/gear' : '/preview');

	let card = $state<Found | null>(null);
	const product = $derived(card && byId(card.product));

	onMount(() => {
		card = found();
		if (!card) goto(later, { replaceState: true });
		return forget;
	});

	function add() {
		if (!card) return;
		if (onboarding) {
			addGear(card.code, card.product, 'active');
			goto('/preview/welcome/profile', { replaceState: true });
		} else goto(`/preview/gears/add?code=${card.code}`, { replaceState: true });
	}
</script>

<svelte:head><title>{t('found_title')} · V Card</title></svelte:head>

<section class="vc-frame flex min-h-dvh flex-col items-center pt-[env(safe-area-inset-top)]">
	<div class="flex w-full max-w-[560px] flex-1 flex-col">
		<header class="flex h-14 items-center">
			{#if onboarding}<SkipLink href={later} class="ml-auto shrink-0" />{/if}
		</header>

		{#if card && product}
			{@const [name, detail] = nameOf(product)}
			<div class="flex flex-1 flex-col gap-8 py-6">
				<div class="flex flex-1 flex-col items-center justify-center gap-6">
					<div class="w-full max-w-[400px]"><ProductArt {product} /></div>
					<div class="flex flex-col items-center gap-2 text-center">
						<h1 class="heading-lg">
							{t('found_title')}
							<span class="text-ink-muted">{t('found_ask')}</span>
						</h1>
						<p class="body-sm text-ink-muted">{name} · {detail} · <span class="tabular-nums">{card.code}</span></p>
					</div>
				</div>
				<div class="flex flex-col gap-2 pb-[env(safe-area-inset-bottom)]">
					<button type="button" onclick={add} class="vc-btn vc-btn--primary w-full">{t('found_add')}</button>
					<a href={later} class="vc-btn vc-btn--secondary w-full">{t('found_later')}</a>
				</div>
			</div>
		{/if}
	</div>
</section>
