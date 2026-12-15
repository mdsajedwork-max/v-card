<script lang="ts">
	// A career post: author, type tag, text (clamped to 4 lines with See more), counts, then Like,
	// Comment (opens the comments under the post) and Share (a link out of the app, never a repost).
	// Tapping an author's photo or name opens their profile; the user's own opens on Me (that profile).
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Comment01Icon, SentIcon, Share08Icon, ThumbsUpIcon } from '@hugeicons/core-free-icons';
	import { faceStyle } from '#lib/faces.js';
	import { openPerson } from '#lib/bump.svelte.js';
	import PostArt from '#lib/post-art/PostArt.svelte';
	import Ready from '#lib/Ready.svelte';
	import Skeleton from '#lib/Skeleton.svelte';
	import { addComment, ago, postUrl, toggleLike, type Person, type Post } from '#lib/feed.svelte.js';
	import { store, viewing } from '#lib/profile.svelte.js';
	import { i18n, t } from '#lib/i18n.svelte.js';

	let { post: p }: { post: Post } = $props();

	function openAuthor(a: Person, el: HTMLElement) {
		if (!a.profileId) return openPerson(a, el);
		viewing.id = a.profileId === store.activeId ? '' : a.profileId;
		goto('/preview/me');
		scrollTo(0, 0);
	}

	let open = $state(false); // comments
	let all = $state(false); // all comments, not just the latest two
	let expanded = $state(false);
	let clamped = $state(false);
	let draft = $state('');
	let note = $state(''); // share feedback, announced
	let body: HTMLParagraphElement;

	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const when = (at: number) => ago(at, i18n.lang, t('just_now'));
	const shown = $derived(all ? p.comments : p.comments.slice(-2));

	// See more only when the text really is cut; measure again once web fonts have loaded
	onMount(() => {
		const measure = () => (clamped = body.scrollHeight > body.clientHeight + 1);
		measure();
		document.fonts?.ready.then(measure);
	});

	function send() {
		const text = draft.trim();
		if (!text) return;
		addComment(p, text);
		draft = '';
	}

	// Device share sheet where there is one; otherwise copy the link
	async function share() {
		const url = postUrl(p.id);
		const data = { title: t('share_title').replace('{name}', p.author.name), url };
		if (navigator.canShare?.(data)) {
			await navigator.share(data).catch(() => {}); // cancelled: nothing to do
			return;
		}
		let ms = 2000;
		try {
			await navigator.clipboard.writeText(url);
			note = t('link_copied');
		} catch {
			note = t('copy_failed').replace('{url}', url);
			ms = 8000;
		}
		setTimeout(() => (note = ''), ms);
	}

	const btn =
		'label flex h-11 items-center justify-center gap-2 rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink';
	const field =
		'h-11 min-w-0 flex-1 rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
</script>

<!-- White and borderless on the off-white page; edge to edge on phones, a rounded card from 760px -->
<article aria-labelledby="by-{p.id}" class="flex flex-col gap-4 overflow-hidden bg-surface-card p-5 max-nav:-mx-(--layout-gutter) nav:rounded-md">
	<header class="flex items-start gap-3">
		<button
			type="button"
			onclick={(e) => openAuthor(p.author, e.currentTarget)}
			class="group flex min-w-0 flex-1 items-start gap-3 rounded-sm text-left"
		>
			<span aria-hidden="true" class="block size-10 shrink-0 rounded-full" style={faceStyle(p.author.face)}></span>
			<span class="min-w-0 flex-1">
				<span id="by-{p.id}" class="label block truncate text-ink group-hover:underline">{p.author.name}</span>
				<span class="body-sm block truncate text-ink-muted">{p.author.occupation} · {p.author.city} · {when(p.at)}</span>
			</span>
		</button>
		<span class="caption inline-flex h-7 shrink-0 items-center rounded-sm bg-brand-tint px-2.5 text-brand-ink">{t(`post_${p.type}`)}</span>
	</header>

	<div>
		<!-- Post art, when the post has a look: the card above the caption -->
		<!-- The art runs to both sides of the post, no margin -->
		{#if p.look}<div class="-mx-5 mb-3">
				{#snippet artSkeleton()}<Skeleton ratio="1.91" class="rounded-none" />{/snippet}
				<Ready skeleton={artSkeleton}><PostArt look={p.look} title={p.title} eyebrow={t(`post_${p.type}`)} flush /></Ready>
			</div>{/if}
		<p bind:this={body} class="whitespace-pre-line text-ink" class:line-clamp-4={!expanded}>{p.text}</p>
		{#if clamped && !expanded}
			<button type="button" onclick={() => (expanded = true)} class="label mt-1 rounded-sm text-ink-muted hover:text-ink">{t('see_more')}</button>
		{/if}
	</div>

	{#if p.likes || p.comments.length}
		<p class="body-sm text-ink-muted">
			{t('likes_n').replace('{n}', num(p.likes))} · {t('comments_n').replace('{n}', num(p.comments.length))}
		</p>
	{/if}

	<!-- Same small space above (to the hairline) and below (to the card edge) the buttons -->
	<div class="grid grid-cols-3 gap-1 border-t border-line pt-1 {open ? '' : '-mb-4'}">
		<button type="button" aria-pressed={p.liked} onclick={() => toggleLike(p)} class="like {btn} {p.liked ? 'bg-brand-tint text-brand-ink hover:bg-brand-tint hover:text-brand-ink' : ''}">
			<span class="ico grid"><HugeiconsIcon icon={ThumbsUpIcon} size={20} strokeWidth={p.liked ? 2 : 1.5} /></span>
			{t('like')}
		</button>
		<button type="button" aria-expanded={open} aria-controls="comments-{p.id}" onclick={() => (open = !open)} class={btn}>
			<HugeiconsIcon icon={Comment01Icon} size={20} strokeWidth={1.5} />
			{t('comment')}
		</button>
		<button type="button" onclick={share} class={btn}>
			<HugeiconsIcon icon={Share08Icon} size={20} strokeWidth={1.5} />
			{t('share')}
		</button>
	</div>
	<p aria-live="polite" class="body-sm break-all text-brand-ink empty:hidden">{note}</p>

	{#if open}
		<div id="comments-{p.id}" class="flex flex-col gap-3 border-t border-line pt-4">
			{#if !all && p.comments.length > 2}
				<button type="button" onclick={() => (all = true)} class="label w-fit rounded-sm text-ink-muted hover:text-ink">
					{t('view_all').replace('{n}', num(p.comments.length))}
				</button>
			{/if}
			{#if shown.length}
				<ul class="flex flex-col gap-3">
					{#each shown as c (c.id)}
						<li class="flex gap-3">
							<button
								type="button"
								tabindex="-1"
								aria-hidden="true"
								onclick={(e) => openAuthor(c.author, e.currentTarget)}
								class="block size-8 shrink-0 rounded-full"
								style={faceStyle(c.author.face)}
							></button>
							<div class="min-w-0 flex-1 rounded-md bg-surface-sunken px-3 py-2">
								<p class="label text-ink">
									<button type="button" onclick={(e) => openAuthor(c.author, e.currentTarget)} class="rounded-sm text-left hover:underline">{c.author.name}</button>
									<span class="body-sm text-ink-muted">· {when(c.at)}</span>
								</p>
								<p class="body-sm whitespace-pre-line text-ink">{c.text}</p>
							</div>
						</li>
					{/each}
				</ul>
			{/if}
			<form
				class="flex gap-2"
				onsubmit={(e) => {
					e.preventDefault();
					send();
				}}
			>
				<label for="reply-{p.id}" class="sr-only">{t('write_comment')}</label>
				<input id="reply-{p.id}" bind:value={draft} autocomplete="off" placeholder={t('write_comment')} class={field} />
				<button
					type="submit"
					aria-label={t('send')}
					disabled={!draft.trim()}
					class="grid size-11 shrink-0 place-items-center rounded-sm bg-brand text-on-brand transition-opacity duration-(--dur-base) disabled:opacity-40"
				>
					<HugeiconsIcon icon={SentIcon} size={20} strokeWidth={1.5} />
				</button>
			</form>
		</div>
	{/if}
</article>

<style>
	/* Like press: the thumb dips and springs back (instant with reduced motion) */
	.like .ico {
		transition: transform var(--dur-fast) var(--ease-spring);
	}
	.like:active .ico {
		transform: scale(0.82);
	}
</style>
