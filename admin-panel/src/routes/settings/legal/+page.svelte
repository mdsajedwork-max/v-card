<script lang="ts">
	// Legal: write the privacy policy, terms of service and refund policy in English and Bangla with a live
	// preview, save drafts, publish (both languages needed) and restore earlier versions. Each document keeps
	// its own unsaved edits while switching between documents and languages.
	import { fade } from 'svelte/transition';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { DOCS, MIN_BODY, publishProblems, render, words, type Doc, type Text } from '#lib/legal.ts';
	import { legal, publish, saveDraft, type Version } from '#lib/legal.svelte.js';
	import Segmented from '#lib/Segmented.svelte';

	type Lang = 'en' | 'bn';
	let doc = $state<Doc>('privacy');
	let lang = $state<Lang>('en');
	// Unsaved text per document, seeded from what is saved
	let drafts = $state(Object.fromEntries(DOCS.map((d) => [d, { en: { ...legal[d].en }, bn: { ...legal[d].bn } }])) as Record<Doc, { en: Text; bn: Text }>);
	const draft = $derived(drafts[doc]);
	const saved = $derived(legal[doc]);
	const dirty = $derived(JSON.stringify(draft) !== JSON.stringify({ en: saved.en, bn: saved.bn }));
	const problems = $derived(publishProblems(draft));
	const html = $derived(render(draft[lang].body));
	const motion = () => (document.documentElement.classList.contains('reduced') ? 0 : 1);

	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const num = $derived(new Intl.NumberFormat(loc));
	const when = $derived(new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }));
	const langName = (l: Lang) => (l === 'en' ? 'English' : 'বাংলা');

	let ask = $state<HTMLDialogElement>();
	let note = $state('');
	function save() {
		saveDraft(doc, $state.snapshot(draft));
		note = t('saved');
	}
	function confirmPublish() {
		publish(doc, $state.snapshot(draft));
		ask?.close();
		note = t('legal_published_note');
	}
	const restore = (v: Version) => {
		drafts[doc] = { en: { ...v.en }, bn: { ...v.bn } };
		note = '';
	};
	const discard = () => (drafts[doc] = { en: { ...saved.en }, bn: { ...saved.bn } });
</script>

<svelte:head>
	<title>{t('set_legal')} · {t('settings')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<header class="flex flex-col gap-1">
		<h1 class="heading-lg text-ink">{t('set_legal')}</h1>
		<p class="body-sm text-ink-muted">{t('legal_intro')}</p>
	</header>

	<!-- Which document and language, and where the document stands -->
	<div class="rounded-md border border-line bg-surface-card">
		<div class="flex flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between">
			<Segmented name="legal-doc" label={t('set_legal')} options={DOCS.map((d) => ({ v: d, label: t(`doc_${d}`) }))} value={doc} onpick={(v) => ((doc = v), (note = ''))} />
			<Segmented name="legal-lang" label={t('language')} options={[{ v: 'en' as const, label: 'English' }, { v: 'bn' as const, label: 'বাংলা' }]} value={lang} onpick={(v) => (lang = v)} />
		</div>
		<div class="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-5 py-3">
			<span class="caption rounded-sm px-2 py-0.5 {saved.status === 'published' ? 'bg-brand-tint text-brand-ink' : 'bg-surface-sunken text-ink-muted'}">{t(`legal_${saved.status}`)}</span>
			<span class="caption text-ink-subtle tabular-nums">{t('legal_updated').replace('{date}', when.format(saved.updated))}</span>
			{#if saved.publishedAt}<span class="caption text-ink-subtle tabular-nums">{t('legal_published_on').replace('{date}', when.format(saved.publishedAt))}</span>{/if}
			{#if dirty}<span class="caption text-brand-ink">{t('legal_unsaved')}</span>{/if}
		</div>
	</div>

	{#key `${doc}-${lang}`}
		<div in:fade={{ duration: 150 * motion() }} class="grid items-start gap-10 xl:grid-cols-2">
			<!-- Editor -->
			<section class="flex flex-col gap-4">
				<label class="flex flex-col gap-1">
					<span class="caption text-ink-muted">{t('legal_title')} · {langName(lang)}</span>
					<input bind:value={drafts[doc][lang].title} lang={lang} class="label h-11 rounded-sm border border-line-control bg-surface-card px-3 text-ink hover:border-ink-muted" />
				</label>
				<label class="flex flex-col gap-1">
					<span class="caption text-ink-muted">{t('legal_body')} · {langName(lang)}</span>
					<textarea bind:value={drafts[doc][lang].body} lang={lang} rows="20" spellcheck="true" class="body-sm rounded-sm border border-line-control bg-surface-card p-3 font-mono text-ink hover:border-ink-muted"></textarea>
				</label>
				<p class="caption text-ink-subtle">{t('legal_format')} · {t('legal_words').replace('{n}', num.format(words(draft[lang].body)))}</p>
			</section>

			<!-- Live preview -->
			<section aria-label={t('legal_preview')} class="flex flex-col gap-4 rounded-lg bg-ground-alt p-8 xl:sticky xl:top-[calc(var(--layout-nav-h)+2rem)]">
				<span class="caption text-ink-subtle">{t('legal_preview')} · {langName(lang)}</span>
				<h2 class="heading-sm text-ink" lang={lang}>{draft[lang].title || '—'}</h2>
				<!-- render() escapes all text first, so only its own tags are HTML -->
				<div class="prose body-sm text-ink" lang={lang}>{@html html}</div>
			</section>
		</div>
	{/key}

	<!-- Save, publish (both languages complete), discard -->
	<div class="flex flex-col gap-3 border-t border-line pt-(--section-gap)">
		{#if problems.length}
			<ul class="caption flex flex-col gap-1 text-ink-muted">
				{#each problems as p (p.lang + p.field)}
					<li>{langName(p.lang)}: {t(p.field === 'title' ? 'legal_need_title' : 'legal_need_body').replace('{n}', num.format(MIN_BODY))}</li>
				{/each}
			</ul>
		{/if}
		<div class="flex flex-wrap items-center justify-end gap-3">
			<span aria-live="polite" class="body-sm mr-auto text-positive">{note}</span>
			{#if dirty}<button type="button" onclick={discard} class="label h-11 rounded-sm px-4 text-ink-muted hover:bg-surface-sunken hover:text-critical">{t('legal_discard')}</button>{/if}
			<button type="button" disabled={!dirty} onclick={save} class="label h-11 rounded-sm border border-line-control px-5 text-ink hover:bg-surface-sunken disabled:pointer-events-none disabled:opacity-40">{t('legal_save')}</button>
			<button
				type="button"
				disabled={problems.length > 0 || (!dirty && saved.status === 'published')}
				onclick={() => ask?.showModal()}
				class="label h-11 rounded-sm bg-brand px-5 text-on-brand transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-brand-hover active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40"
			>
				{t('legal_publish')}
			</button>
		</div>
	</div>

	<!-- Saved versions, newest first; restoring loads one into the editor for review -->
	<section class="flex flex-col gap-(--block-gap)">
		<h2 class="heading-sm text-ink">{t('legal_versions')}</h2>
		{#if saved.versions.length}
			<ol class="rounded-md border border-line bg-surface-card">
				{#each saved.versions as v, i (v.at + '-' + i)}
					<li class="flex items-center gap-4 border-t border-line px-5 py-3 first:border-t-0">
						<span class="body-sm flex-1 text-ink tabular-nums">{when.format(v.at)}</span>
						{#if v.published}<span class="caption rounded-sm bg-brand-tint px-1.5 text-brand-ink">{t('legal_published')}</span>{/if}
						<button type="button" onclick={() => restore(v)} class="label h-9 rounded-sm px-3 text-brand-ink hover:bg-brand-tint">{t('restore')}</button>
					</li>
				{/each}
			</ol>
		{:else}
			<p class="body-sm text-ink-muted">{t('legal_no_versions')}</p>
		{/if}
	</section>
</div>

<dialog bind:this={ask} aria-labelledby="pub-title" class="m-auto w-[380px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-6 text-ink backdrop:bg-art-matte/40">
	<h2 id="pub-title" class="heading-sm text-ink">{t('legal_confirm').replace('{doc}', t(`doc_${doc}`))}</h2>
	<p class="body-sm mt-3 text-ink-muted">{t('legal_confirm_hint')}</p>
	<div class="mt-6 flex justify-end gap-3">
		<button type="button" onclick={() => ask?.close()} class="label h-10 rounded-sm px-4 text-ink-muted hover:bg-surface-sunken hover:text-ink">{t('go_back')}</button>
		<button type="button" onclick={confirmPublish} class="label h-10 rounded-sm bg-brand px-4 text-on-brand hover:bg-brand-hover">{t('legal_publish')}</button>
	</div>
</dialog>

<style>
	.prose :global(h3) {
		margin: 1.25rem 0 0.5rem;
		font-weight: 500;
		font-size: 15px;
		color: var(--ink);
	}
	.prose :global(p) {
		margin: 0.5rem 0;
		color: var(--ink-muted);
	}
	.prose :global(ul) {
		margin: 0.5rem 0;
		padding-left: 1.25rem;
		list-style: disc;
		color: var(--ink-muted);
	}
	.prose :global(strong) {
		font-weight: 500;
		color: var(--ink);
	}
</style>
