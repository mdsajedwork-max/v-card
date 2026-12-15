<script lang="ts">
	// Two tabs: For you (every post) and Saved contacts (only posts by people the user has saved). A
	// floating + button opens New post as a page of its own. For you also carries the two sponsored posts,
	// each once, at places picked at random when the page opens (never first, at least five posts apart).
	import { onMount } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { PlusSignIcon } from '@hugeicons/core-free-icons';
	import SponsoredPost, { ADS } from '#lib/SponsoredPost.svelte';
	import FeedPost from '#lib/FeedPost.svelte';
	import { feed } from '#lib/feed.svelte.js';
	import { t } from '#lib/i18n.svelte.js';
	import { allContacts, isBlocked } from '#lib/saved.svelte.js';

	type Tab = 'all' | 'saved';
	let tab = $state<Tab>('all');
	const savedNames = $derived(new Set(allContacts().map((c) => c.name)));
	const visible = $derived(feed.posts.filter((p) => !isBlocked(p.author.name)));
	const shown = $derived(tab === 'all' ? visible : visible.filter((p) => savedNames.has(p.author.name)));
	const rand = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));
	// Picked in the browser, not in the prerendered page, so the two never disagree
	let ads = $state(ADS);
	let after = $state<number[]>([]);
	onMount(() => {
		const first = rand(2, 5); // after this many posts
		ads = Math.random() < 0.5 ? ADS : [...ADS].reverse();
		after = [first, first + rand(5, 9)];
	});
	// Fewer posts than that: both still show, the later one at the end
	const adsAfter = (i: number) => ads.filter((_, k) => k < after.length && Math.min(after[k], shown.length) === i + 1);
	const tabs = $derived<[Tab, string][]>([
		['all', t('feed_for_you')],
		['saved', t('contacts_title')]
	]);
</script>

<!-- The nav already names the page, so the heading is for screen readers only. Off-white page with
     white posts; on phones the tabs and posts run edge to edge, split by a strip of the page colour. -->
<div class="bg-ground-alt">
<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))] flex-col items-center py-10 max-nav:pt-0">
	<!-- Same gap between the tabs and the first post as between posts -->
	<div class="flex w-full max-w-[640px] flex-col gap-2 nav:gap-4">
		<h1 class="sr-only">{t('nav_feed')}</h1>
		<fieldset>
			<legend class="sr-only">{t('nav_feed')}</legend>
			<div class="flex gap-0.5 rounded-sm border border-line bg-ground p-0.5 max-nav:-mx-(--layout-gutter) max-nav:rounded-none max-nav:border-x-0 max-nav:border-t-0">
				{#each tabs as [k, label] (k)}
					<label
						class="label flex h-10 flex-1 cursor-pointer items-center justify-center rounded-sm px-3 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)"
					>
						<input type="radio" class="sr-only" name="feed-tab" value={k} checked={tab === k} onchange={() => (tab = k)} />
						{label}
					</label>
				{/each}
			</div>
		</fieldset>
		{#if shown.length}
			<div class="flex flex-col gap-2 nav:gap-4">
				{#each shown as post, i (post.id)}
					<FeedPost {post} />
					{#if tab === 'all'}{#each adsAfter(i) as ad (ad.id)}<SponsoredPost {ad} />{/each}{/if}
				{/each}
			</div>
		{:else}
			<p class="body-lg py-10 text-ink-muted">{t('feed_none')}</p>
		{/if}
	</div>
</section>
</div>

<!-- New post: floating above the bottom navigation, bottom right -->
<a
	href="/preview/feed/new"
	aria-label={t('compose_new')}
	class="fixed right-4 bottom-[calc(var(--bottom-nav-h,0px)+16px)] z-10 grid size-14 place-items-center rounded-full bg-brand text-on-brand shadow-float transition-transform duration-(--dur-base) ease-(--ease-out) hover:scale-105 active:scale-95 nav:right-8 nav:bottom-8"
>
	<HugeiconsIcon icon={PlusSignIcon} size={24} strokeWidth={2} />
</a>
