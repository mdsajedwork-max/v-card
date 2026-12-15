<script lang="ts">
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Cancel01Icon, Search01Icon } from '@hugeicons/core-free-icons';
	import AlphaIndex from '#lib/AlphaIndex.svelte';
	import ContactRow, { ROW_GRID } from '#lib/ContactRow.svelte';
	import HomeHero from '#lib/HomeHero.svelte';
	import Ready from '#lib/Ready.svelte';
	import Skeleton from '#lib/Skeleton.svelte';
	import { onMount } from 'svelte';
	import { group, LETTERS, matches } from '#lib/contacts.js';
	import { allContacts, extrasOf } from '#lib/saved.svelte.js';
	import { t } from '#lib/i18n.svelte.js';

	let query = $state('');
	let input = $state<HTMLInputElement>();

	const contacts = $derived(allContacts()); // sample contacts plus anyone saved after a bump
	// A contact matches when its default profile or any other saved profile of theirs does
	const sections = $derived(group(contacts.filter((c) => [c, ...extrasOf(c)].some((p) => matches(p, query)))));
	const present = $derived(new Set(group(contacts).map(([l]) => l)));

	// The first screen of rows paints first; the rest of the list follows once that has painted, with row
	// skeletons in between
	const FIRST = 10;
	let more = $state(false);
	onMount(() => {
		let id = requestAnimationFrame(() => (id = requestAnimationFrame(() => (more = true))));
		return () => cancelAnimationFrame(id);
	});
	const shown = $derived.by(() => {
		if (more) return sections;
		let left = FIRST;
		const out: typeof sections = [];
		for (const [l, list] of sections) {
			if (left <= 0) break;
			out.push([l, list.slice(0, left)]);
			left -= list.length;
		}
		return out;
	});
</script>

{#snippet rowSkeleton()}
	<div class="flex items-center gap-3 py-3">
		<Skeleton shape="circle" w="40px" h="40px" />
		<div class="flex flex-1 flex-col gap-2"><Skeleton shape="line" w="45%" h="12px" /><Skeleton shape="line" w="30%" h="10px" /></div>
	</div>
{/snippet}

<!-- The hero's card, numbers and field start after the page has painted; its skeleton holds the space -->
{#snippet heroSkeleton()}
	<div class="border-b border-line bg-surface-card">
		<div class="vc-frame flex min-h-[50dvh] flex-col items-center justify-center gap-6 pt-8 pb-6 nav:min-h-0 nav:py-12">
			<div class="w-full max-w-[340px]"><Skeleton ratio="1.586" /></div>
			<div class="grid w-full max-w-[340px] grid-cols-3 gap-3">
				{#each [0, 1, 2] as i (i)}<div class="flex flex-col items-center gap-2"><Skeleton shape="line" w="60%" h="22px" /><Skeleton shape="line" w="80%" h="10px" /></div>{/each}
			</div>
		</div>
	</div>
{/snippet}

<!-- The hero on a white band, then the contacts on the off-white ground below a hairline -->
<Ready skeleton={heroSkeleton}><HomeHero /></Ready>
<div class="bg-ground-alt">
<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))] flex-col gap-6 py-6">
	{#if contacts.length}
		<!-- The nav already names the page; the heading is for screen readers only -->
		<h1 class="sr-only">{t('contacts_title')}</h1>

		<!-- Sticks under the top bar once scrolled to, on a solid band edge to edge so the list slides under it -->
		<div class="sticky top-(--layout-nav-h) z-10 -mx-(--layout-gutter) bg-ground-alt px-(--layout-gutter) py-2">
		<div class="relative w-full">
			<label for="contact-search" class="sr-only">{t('search_label')}</label>
			<span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-muted">
				<HugeiconsIcon icon={Search01Icon} size={20} strokeWidth={1.5} />
			</span>
			<input
				bind:this={input}
				bind:value={query}
				id="contact-search"
				type="search"
				autocomplete="off"
				placeholder={t('search_placeholder')}
				class="h-11 w-full rounded-sm border border-line-control bg-ground pr-11 pl-11 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none [&::-webkit-search-cancel-button]:hidden"
			/>
			{#if query}
				<button
					type="button"
					aria-label={t('search_clear')}
					onclick={() => {
						query = '';
						input?.focus();
					}}
					class="absolute inset-y-0 right-0.5 my-auto grid size-10 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
				>
					<HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.5} />
				</button>
			{/if}
		</div>
		</div>

		<!-- Full width, with room on the right for the A-Z rail (hidden while searching); on phones the rail
		     sits in the page gutter against the edge so the list keeps its width -->
		<div class="relative w-full pr-8 max-nav:pr-2">
			{#if sections.length}
				<!-- Column names for the table layout from 860px -->
				<div aria-hidden="true" class="caption hidden border-b border-line pb-2 text-ink-subtle {ROW_GRID}">
					<span class="pl-[52px]">{t('col_name')}</span>
					<span>{t('col_occupation')}</span>
					<span>{t('col_city')}</span>
					<span>{t('col_contact')}</span>
					<span></span>
				</div>
				{#each shown as [l, list] (l)}
					<!-- The page keeps 24px of scroll padding; 36px more clears the sticky search band (60px) so a jump
					     lands right under it -->
					<section id="letter-{l}" aria-labelledby="h-{l}" class="scroll-mt-[36px]">
						<!-- Sticks just under the sticky search band (60px), beneath it -->
						<h2 id="h-{l}" class="caption sticky top-[calc(var(--layout-nav-h)+60px)] z-[5] border-b border-line bg-ground-alt py-2 text-ink-muted">{l}</h2>
						<ul>
							{#each list as c (c.id)}
								<ContactRow contact={c} />
							{/each}
						</ul>
					</section>
				{/each}
				{#if !more}{#each [0, 1, 2] as i (i)}{@render rowSkeleton()}{/each}{/if}
			{:else}
				<p aria-live="polite" class="body-lg py-10 text-ink-muted">{t('search_none').replace('{q}', query)}</p>
			{/if}

			{#if !query}
				<div class="absolute inset-y-0 right-0 w-6 max-nav:-right-(--layout-gutter)">
					<div class="sticky top-[calc(var(--layout-nav-h)+68px)] h-[min(560px,calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h)-76px))]">
						<AlphaIndex letters={LETTERS} {present} />
					</div>
				</div>
			{/if}
		</div>
	{:else}
		<div class="my-auto flex flex-col gap-2">
			<h1 class="heading-lg">{t('contacts_empty')}</h1>
			<p class="body-lg text-ink-muted">{t('contacts_empty_body')}</p>
		</div>
	{/if}
</section>
</div>
