<script lang="ts">
	// New post, a page of its own (from the + button on Feed): a bar with Close, the title and Post, then
	// who is posting, the type (a search box that drops down and filters), then (once a type is picked) the post-art looks for that type with
	// None, the title on the card and a live preview, and the caption in a large text area. No top bar or
	// bottom navigation. Posting puts it at the top of the feed and goes back there; Close and Escape go
	// back without posting.
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon, Cancel01Icon } from '@hugeicons/core-free-icons';
	import { store } from '#lib/profile.svelte.js';
	import { faceStyle } from '#lib/faces.js';
	import PostArt from '#lib/post-art/PostArt.svelte';
	import SearchSelect from '#lib/SearchSelect.svelte';
	import { looksFor } from '#lib/post-art/index.js';
	import { addPost, mine, POST_TYPES, type PostType } from '#lib/feed.svelte.js';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';

	const MAX = 1500;
	// Post as: the active profile by default; with more than one profile the row is a dropdown
	let asId = $state(store.activeId);
	const author = $derived(mine(store.profiles.some((p) => p.id === asId) ? asId : store.activeId));
	let type = $state<PostType | null>(null);
	let text = $state('');
	let area: HTMLTextAreaElement;
	// Post art: the first look of the type is picked for you; '' is None. The title starts as the type's
	// headline until the user types their own.
	let look = $state('');
	let title = $state('');
	let titled = false;
	const looks = $derived(type ? looksFor(type) : []);
	function pickType(k: PostType) {
		type = k;
		look = looksFor(k)[0]?.id ?? '';
		if (!titled) title = t(`post_head_${k}`);
	}

	const valid = $derived(!!type && !!text.trim() && (!look || !!title.trim()));
	const left = $derived(t('chars_left').replace('{n}', (MAX - text.length).toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en')));

	const back = () => goto('/preview/feed', { replaceState: true });
	function submit(e: SubmitEvent) {
		e.preventDefault();
		if (!valid) return;
		addPost(type!, text.trim(), look || undefined, look ? title.trim() : undefined, author);
		back();
	}
	onMount(() => area.focus());

</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && back()} />

<form onsubmit={submit} aria-labelledby="new-post-title" class="flex min-h-dvh flex-col">
	<header class="sticky top-0 z-10 border-b border-line bg-ground">
		<div class="vc-frame mx-auto flex h-(--layout-nav-h) max-w-[720px] items-center gap-2">
			<button
				type="button"
				onclick={back}
				aria-label={t('close')}
				class="-ml-2 grid size-11 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
			>
				<HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.5} />
			</button>
			<h1 id="new-post-title" class="heading-sm flex-1">{t('compose_new')}</h1>
			<button type="submit" disabled={!valid} class="vc-btn vc-btn--primary">{t('post')}</button>
		</div>
	</header>

	<div class="vc-frame mx-auto flex w-full max-w-[720px] flex-1 flex-col gap-6 py-6">
		<!-- With several profiles a native select covers the whole row (keyboard and screen readers come free) -->
		<div class="relative flex items-center gap-3 rounded-sm {store.profiles.length > 1 ? 'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)' : ''}">
			<span aria-hidden="true" class="block size-11 shrink-0 rounded-full" style={faceStyle(author.face)}></span>
			<span class="flex min-w-0 flex-1 flex-col">
				<span class="label truncate">{author.name}</span>
				<span class="caption truncate text-ink-muted">{author.occupation}</span>
			</span>
			{#if store.profiles.length > 1}
				<span aria-hidden="true" class="grid size-11 shrink-0 place-items-center text-ink-muted">
					<HugeiconsIcon icon={ArrowDown01Icon} size={20} strokeWidth={1.5} />
				</span>
				<select bind:value={asId} aria-label={t('post_as')} class="absolute inset-0 cursor-pointer opacity-0">
					{#each store.profiles as p (p.id)}
						<option value={p.id}>{p.label} · {p.name} · {p.occupation}</option>
					{/each}
				</select>
			{/if}
		</div>

		<!-- Many types: a search box that drops down and filters, not chips -->
		<SearchSelect
			options={POST_TYPES.map((k) => [k, t(`post_${k}`), t(`post_head_${k}`)] as [string, string, string])}
			value={type}
			label={t('compose_type')}
			placeholder={t('compose_type_pick')}
			empty={t('compose_type_none')}
			onpick={(k) => pickType(k as PostType)}
		/>

		{#if type}
			<fieldset class="flex min-w-0 flex-col gap-3">
				<legend class="caption mb-2 text-ink-muted">{t('post_look')}</legend>
				<!-- Live minis of this type's looks, then None; scrolls sideways on narrow screens -->
				<div class="-mx-(--layout-gutter) flex gap-2 overflow-x-auto px-(--layout-gutter) pb-1 [scrollbar-width:none] nav:mx-0 nav:px-0">
					{#each looks as l (l.id)}
						<button
							type="button"
							aria-pressed={look === l.id}
							aria-label={t(`look_${l.motif}`)}
							onclick={() => (look = l.id)}
							class="w-24 shrink-0 rounded-md p-0.5 ring-2 ring-transparent transition-shadow duration-(--dur-base) ease-(--ease-out) aria-pressed:ring-brand"
						>
							<PostArt look={l.id} size="mini" />
						</button>
					{/each}
					<button
						type="button"
						aria-pressed={!look}
						onclick={() => (look = '')}
						class="caption grid w-24 shrink-0 place-items-center rounded-md border border-dashed border-line-control text-ink-muted ring-2 ring-transparent aria-pressed:ring-brand"
					>
						{t('look_none')}
					</button>
				</div>
				{#if look}
					<label class="flex flex-col gap-2">
						<span class="caption text-ink-muted">{t('post_card_title')}</span>
						<input
							bind:value={title}
							oninput={() => (titled = true)}
							maxlength="60"
							required
							class="h-11 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none"
						/>
					</label>
					<PostArt {look} {title} eyebrow={t(`post_${type}`)} />
				{/if}
			</fieldset>
		{/if}

		<div class="flex flex-1 flex-col">
			<label for="compose-text" class="sr-only">{t('compose_text')}</label>
			<textarea
				id="compose-text"
				bind:this={area}
				bind:value={text}
				maxlength={MAX}
				placeholder={t('compose_entry')}
				aria-describedby="compose-left"
				class="body-lg min-h-48 w-full flex-1 resize-none bg-transparent text-ink placeholder:text-ink-subtle focus:outline-none"
			></textarea>
			<p id="compose-left" class="caption border-t border-line pt-2 text-right text-ink-muted tabular-nums">{left}</p>
		</div>
	</div>
</form>
