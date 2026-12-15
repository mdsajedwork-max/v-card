<script lang="ts">
	// A gear's own link (in its NFC chip and QR), opened from a tap outside the app or a scan. The user's
	// new gear opens the Add a gear page at set-up; their own gear shows the profile people reach
	// through it; someone else's gear or an unknown code gets a plain message.
	// ponytail: everyone in this mock is the signed-in owner, so "a stranger" is shown as the owner's
	// profile preview; real visitors need the backend's owner lookup.
	// Signed out (the page is open then so it can decide): the user's own card and a card linked to another
	// account open the visitor page for the profile they show; an empty card is remembered for after
	// sign-in, then login opens; an unknown code opens login. Nothing shows meanwhile.
	import { goto } from '$app/navigation';
	import { nameOf } from '#lib/GearAdd.svelte';
	import ProfilePreview from '#lib/ProfilePreview.svelte';
	import { codes, lookupGear, remember } from '#lib/gear.svelte.js';
	import { session } from '#lib/session.svelte.js';
	import { t } from '#lib/i18n.svelte.js';
	import { byId } from '#lib/products.js';
	import { sharedBy } from '#lib/profile.svelte.js';

	let { data } = $props();
	const outcome = $derived(lookupGear(data.code));
	const addUrl = $derived(`/preview/gears/add?code=${data.code}`);
	$effect(() => {
		if (!session.ready) return;
		if (!session.signedIn) {
			const owner = outcome.kind === 'mine' ? sharedBy(outcome.gear.id).id : outcome.kind === 'other' ? codes[data.code.toUpperCase()]?.owner : undefined;
			if (owner) return void goto(`/preview/v/${owner}`, { replaceState: true });
			if (outcome.kind === 'new') remember({ code: data.code, product: outcome.product });
			goto('/preview/login', { replaceState: true });
		} else if (outcome.kind === 'new') goto(addUrl, { replaceState: true });
	});
</script>

<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))] flex-col items-center py-8">
	<div class="flex w-full max-w-[720px] flex-col gap-4">
		{#if !session.signedIn}
			<!-- On the way to login -->
		{:else if outcome.kind === 'mine'}
			<ProfilePreview p={sharedBy(outcome.gear.id)} />
		{:else if outcome.kind === 'new'}
			{@const product = byId(outcome.product)}
			<h1 class="heading-lg">{nameOf(product)[0]}</h1>
			<p class="body-lg text-ink-muted">{t('gear_add_body_qr')}</p>
			<a href={addUrl} class="vc-btn vc-btn--primary w-full nav:w-fit">{t('gear_add')}</a>
		{:else}
			<h1 class="heading-lg">{t('gear_not_found')}</h1>
			<p class="body-lg text-ink-muted">{t(outcome.kind === 'other' ? 'gear_other' : 'gear_not_found_body')}</p>
			<a href="/preview/gears" class="vc-btn vc-btn--secondary w-full nav:w-fit">{t('my_gears')}</a>
		{/if}
	</div>
</section>

