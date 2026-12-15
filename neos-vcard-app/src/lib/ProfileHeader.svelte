<script lang="ts">
	// Top of the profile, shared by Me, its Preview and a profile met by a bump: the person's V Card as a
	// cover (with its motion), the photo overlapping it, then name and occupation. The card prints the
	// city only when this audience may see the address. middle: optional content centred on the photo's
	// row, under the card (a contact's profile pages). actions: optional controls on the photo's row,
	// right side (Me puts Edit profile and Preview there). title: replaces the name (Me puts the profile
	// switcher there). tag: the profile type, after the occupation (owner only). p, face, finish and texture default to the user's profile on Me and its photo; with no
	// card showing that profile it gets the virtual card.
	import type { Snippet } from 'svelte';
	import NfcCard, { type Finish, type Texture } from '#lib/NfcCard.svelte';
	import Ready from '#lib/Ready.svelte';
	import Skeleton from '#lib/Skeleton.svelte';
	import { faceStyle, type Face } from '#lib/faces.js';
	import VirtualCard from '#lib/VirtualCard.svelte';
	import { cardFor } from '#lib/gear.svelte.js';
	import { profile, store, visible, type Audience, type Profile } from '#lib/profile.svelte.js';
	import { t } from '#lib/i18n.svelte.js';

	let {
		audience,
		actions,
		middle,
		title,
		tag,
	paused = false,
		p = profile,
		face = profile.face,
		finish,
		texture
	}: { audience: Audience; actions?: Snippet; middle?: Snippet; title?: Snippet; tag?: string; paused?: boolean; p?: Profile; face?: Face; finish?: Finish; texture?: Texture } = $props();

	// Someone else's card comes with them (finish, texture); one of the user's own profiles shows the card
	// that shows it (cardFor). Neither: the virtual card, so the photo always overlaps a card.
	const ownId = $derived.by(() => {
		const id = (p as { id?: string }).id;
		return id && store.profiles.some((x) => x.id === id) ? id : '';
	});
	const cover = $derived(finish && texture ? { finish, texture } : ownId ? cardFor(ownId) : null);
	const meta = $derived(visible('address', audience, p) && p.address.city ? `${p.occupation} · ${p.address.city}` : p.occupation);
</script>

<div>
	{#if cover}
		{#snippet cardSkeleton()}<Skeleton ratio="1.586" />{/snippet}
		<Ready skeleton={cardSkeleton}><NfcCard name={p.name} {meta} finish={cover.finish} texture={cover.texture} live /></Ready>
	{:else}
		<VirtualCard name={p.name} {meta} />
	{/if}
	<div class="relative z-10 -mt-11 flex items-end justify-between gap-2 pl-5">
		<span aria-hidden="true" class="block size-[88px] shrink-0 rounded-full ring-4 ring-(--ground)" style={faceStyle(face)}></span>
		<!-- One line, never wrapping: the photo pokes 44px above the row, and the 44px actions stay below the card -->
		{#if middle}<div class="absolute bottom-0 left-1/2 flex h-11 -translate-x-1/2 items-center">{@render middle()}</div>{/if}
		{#if actions}<div class="flex shrink-0 items-center justify-end gap-1">{@render actions()}</div>{/if}
	</div>
	<div class="mt-3 flex flex-col gap-1">
		{#if title}{@render title()}{:else}<h1 class="heading-lg">{p.name}</h1>{/if}
		<p class="body-lg flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-muted">
			{p.occupation}
			{#if tag}<span class="caption rounded-sm bg-surface-sunken px-2 py-1">{tag}</span>{/if}
			{#if paused}<span class="caption rounded-sm bg-brand-tint px-2 py-1 text-brand-ink">{t('del_paused_tag')}</span>{/if}
		</p>
	</div>
</div>
