<script lang="ts">
	// CV builder for one profile. With no CV yet: pick one of the eight templates, and the CV is created
	// filled in from the profile. Then: template, CV language and photo; name and headline; every section
	// in order (rename, move, remove with Undo; add and remove fields, items and entries); add your own
	// section. A live preview sits beside it from 760px, and on a Preview tab on phones. Changes apply as
	// you type. No top bar or bottom navigation; View CV opens the CV page.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon, ArrowLeft01Icon, ArrowUp01Icon, Cancel01Icon, Delete02Icon, PlusSignIcon } from '@hugeicons/core-free-icons';
	import CvScaled from '#lib/CvScaled.svelte';
	import { blankEntry, customField, newSection } from '#lib/cv-prefill.js';
	import { isUsual, TEMPLATES, templateOf, type Kind, type TemplateId } from '#lib/cv-templates.js';
	import { createCv, cvs, draftCv, moveSection, removeSection, setTemplate, undo, undoRemove } from '#lib/cv.svelte.js';
	import { t, type Key } from '#lib/i18n.svelte.js';
	import { store } from '#lib/profile.svelte.js';

	let { data } = $props();
	const p = $derived(store.profiles.find((x) => x.id === data.id));
	const cv = $derived(cvs[data.id]);
	// The picker shows this profile's own CV in every template; nothing is stored until one is picked
	const drafts = $derived(p && !cv ? TEMPLATES.map((tpl) => ({ tpl, draft: draftCv(p, tpl.id) })) : []);

	let tab = $state<'edit' | 'preview'>('edit');
	let adding = $state(false);
	let newTitle = $state('');
	let newKind = $state<Exclude<Kind, 'fields'>>('text');

	// Undo shows for 5s after a section is removed
	$effect(() => {
		if (!undo.section) return;
		const id = setTimeout(() => Object.assign(undo, { cv: null, section: null }), 5000);
		return () => clearTimeout(id);
	});

	function addSection() {
		if (!cv || !newTitle.trim()) return;
		cv.sections.push(newSection(undefined, newKind, newTitle.trim()));
		newTitle = '';
		adding = false;
	}

	const tk = (k: string) => t(k as Key);
	const field =
		'h-11 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
	const area =
		'field-sizing-content block min-h-24 w-full resize-none rounded-sm border border-line-control bg-ground px-3 py-2.5 text-ink focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
	const icon =
		'grid size-10 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent';
	const addBtn =
		'label inline-flex h-10 w-fit items-center gap-2 rounded-sm px-2 text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-brand-tint';
	const labelCls = 'caption text-ink-muted';
</script>

<!-- ATS-friendly (one reading column) or Design-forward -->
{#snippet badge(ats: boolean)}
	<span class="caption inline-flex h-6 items-center rounded-sm px-2 {ats ? 'bg-surface-sunken text-ink-muted' : 'bg-brand-tint text-brand-ink'}">
		{ats ? t('cv_ats') : t('cv_design')}
	</span>
{/snippet}

<svelte:head><title>{t('cv_edit')}</title></svelte:head>

<div class="min-h-dvh bg-ground-alt">
	<header class="sticky top-0 z-20 border-b border-line bg-ground">
		<div class="vc-frame mx-auto flex h-(--layout-nav-h) max-w-[1200px] items-center gap-2">
			<a href="/preview/me" aria-label={t('back')} class="-ml-2 grid size-11 place-items-center rounded-sm text-ink-muted hover:text-ink">
				<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			</a>
			<h1 class="heading-sm min-w-0 flex-1 truncate">{cv ? t('cv_edit') : t('cv_pick')}</h1>
			{#if cv}<a href="/preview/cv/{data.id}" class="vc-btn vc-btn--primary">{t('cv_view')}</a>{/if}
		</div>
	</header>

	{#if !p}
		<p class="body-lg py-16 text-center text-ink-muted">{t('cv_none')}</p>
	{:else if !cv}
		<!-- Step 1: pick a template; the CV is created filled in from this profile -->
		<main class="vc-frame mx-auto flex max-w-[960px] flex-col gap-6 py-8">
			<p class="body-lg text-ink-muted">{t('cv_pick_hint')}</p>
			<ul class="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 nav:grid-cols-4">
				{#each drafts as { tpl, draft } (tpl.id)}
					<li>
						<button
							type="button"
							onclick={() => createCv(p, tpl.id)}
							class="group flex h-full w-full flex-col gap-3 rounded-md border border-line bg-surface-card p-3 text-left transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-brand-ink"
						>
							<!-- This profile's CV in this template, top of the first page -->
							<span aria-hidden="true" class="block max-h-[360px] overflow-hidden rounded-sm bg-ground-alt p-2 sm:max-h-[300px]">
								<CvScaled cv={draft} face={p.face} />
							</span>
							<span class="flex flex-wrap items-center gap-2">
								<span class="label">{tk(`cv_t_${tpl.id}`)}</span>
								{@render badge(tpl.ats)}
							</span>
							<span class="body-sm text-ink-muted">{tk(`cv_t_${tpl.id}_d`)}</span>
						</button>
					</li>
				{/each}
			</ul>
		</main>
	{:else}
		<!-- Phones: Edit and Preview tabs, pinned under the builder's top bar -->
		<div class="sticky top-(--layout-nav-h) z-10 flex gap-0.5 border-b border-line bg-ground p-0.5 nav:hidden">
			{#each [['edit', t('cv_tab_edit')], ['preview', t('cv_tab_preview')]] as [k, l] (k)}
				<button
					type="button"
					aria-pressed={tab === k}
					onclick={() => (tab = k as 'edit' | 'preview')}
					class="label h-10 flex-1 rounded-sm text-ink-muted aria-pressed:bg-brand-tint aria-pressed:text-brand-ink">{l}</button
				>
			{/each}
		</div>

		<main class="vc-frame mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-8 py-6 nav:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
			<div class="flex min-w-0 flex-col {tab === 'preview' ? 'max-nav:hidden' : ''}">
				<!-- Look: template, language, photo -->
				<section class="flex flex-col gap-4 pb-6">
					<label class="flex min-w-0 flex-col gap-2">
						<span class="flex items-center gap-2"><span class={labelCls}>{t('cv_template')}</span>{@render badge(templateOf(cv.template).ats)}</span>
						<select value={cv.template} onchange={(e) => setTemplate(cv, e.currentTarget.value as TemplateId)} class={field}>
							{#each TEMPLATES as tpl (tpl.id)}<option value={tpl.id}>{tk(`cv_t_${tpl.id}`)}</option>{/each}
						</select>
					</label>
					<div class="flex flex-wrap items-end gap-4">
						<fieldset class="flex flex-col gap-2">
							<legend class="{labelCls} mb-2">{t('cv_language')}</legend>
							<div class="flex gap-0.5 rounded-sm border border-line p-0.5">
								{#each [['en', 'English'], ['bn', 'বাংলা']] as [k, l] (k)}
									<label class="label flex h-10 cursor-pointer items-center rounded-sm px-4 text-ink-muted has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink">
										<input type="radio" class="sr-only" name="cv-lang" value={k} bind:group={cv.lang} />{l}
									</label>
								{/each}
							</div>
						</fieldset>
						<label class="flex h-12 cursor-pointer items-center gap-3">
							<span class="label">{t('cv_photo')}</span>
							<input type="checkbox" role="switch" bind:checked={cv.photo} class="peer sr-only" />
							<span
								aria-hidden="true"
								class="relative h-6 w-10 shrink-0 rounded-pill bg-line-control transition-colors duration-(--dur-base) ease-(--ease-out) peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--focus-ring) after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-ground after:shadow-float after:transition-transform after:duration-(--dur-base) peer-checked:after:translate-x-4"
							></span>
						</label>
					</div>
					<div class="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
						<label class="flex min-w-0 flex-col gap-2"><span class={labelCls}>{t('cv_name')}</span><input bind:value={cv.name} class={field} /></label>
						<label class="flex min-w-0 flex-col gap-2"><span class={labelCls}>{t('cv_headline')}</span><input bind:value={cv.headline} class={field} /></label>
					</div>
				</section>

				<!-- Sections, split by hairlines -->
				{#each cv.sections as s, i (s.id)}
					<section class="flex flex-col gap-3 border-t border-line py-5" aria-label={s.title || (s.key ? tk(`cv_s_${s.key}`) : '')}>
						<div class="flex items-center gap-1">
							<input
								bind:value={s.title}
								placeholder={s.key ? tk(`cv_s_${s.key}`) : t('cv_section_title')}
								aria-label={t('cv_section_title')}
								class="label h-10 min-w-0 flex-1 rounded-sm border border-transparent bg-transparent px-2 text-ink placeholder:text-ink focus:border-line-control focus:bg-ground focus:outline-none"
							/>
							<button type="button" onclick={() => moveSection(cv, i, -1)} disabled={i === 0} aria-label={t('cv_move_up')} class={icon}>
								<HugeiconsIcon icon={ArrowUp01Icon} size={20} strokeWidth={1.5} />
							</button>
							<button type="button" onclick={() => moveSection(cv, i, 1)} disabled={i === cv.sections.length - 1} aria-label={t('cv_move_down')} class={icon}>
								<HugeiconsIcon icon={ArrowDown01Icon} size={20} strokeWidth={1.5} />
							</button>
							<button type="button" onclick={() => removeSection(cv, i)} aria-label={t('cv_remove_section')} class={icon}>
								<HugeiconsIcon icon={Delete02Icon} size={20} strokeWidth={1.5} />
							</button>
						</div>
						{#if !isUsual(cv.template, s.key)}
							<p class="caption w-fit rounded-sm bg-surface-sunken px-2 py-1 text-ink-muted">{t('cv_unusual')}</p>
						{/if}

						{#if s.kind === 'text'}
							<textarea bind:value={s.text} aria-label={s.title || (s.key ? tk(`cv_s_${s.key}`) : '')} class={area}></textarea>
						{:else if s.kind === 'bullets'}
							{#each s.bullets as _, b (b)}
								<div class="flex items-center gap-1">
									<input bind:value={s.bullets[b]} class={field} />
									<button type="button" onclick={() => s.bullets.splice(b, 1)} aria-label={t('cv_remove')} class={icon}>
										<HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.5} />
									</button>
								</div>
							{/each}
							<button type="button" onclick={() => s.bullets.push('')} class={addBtn}>
								<HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={1.5} />{t('cv_add_item')}
							</button>
						{:else if s.kind === 'fields'}
							{#each s.fields as f, j (f.id)}
								<div class="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] items-center gap-2">
									{#if f.key}
										<span class="body-sm truncate text-ink-muted">{tk(`cv_f_${f.key}`)}</span>
									{:else}
										<input bind:value={f.label} placeholder={t('cv_field_label')} aria-label={t('cv_field_label')} class={field} />
									{/if}
									<input bind:value={f.value} aria-label={f.key ? tk(`cv_f_${f.key}`) : f.label} class={field} />
									<button type="button" onclick={() => s.fields.splice(j, 1)} aria-label={t('cv_remove')} class={icon}>
										<HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.5} />
									</button>
								</div>
							{/each}
							<button type="button" onclick={() => s.fields.push(customField())} class={addBtn}>
								<HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={1.5} />{t('cv_add_field')}
							</button>
						{:else}
							{#each s.entries as e, j (e.id)}
								<div class="flex flex-col gap-2 border-l-2 border-line pl-3">
									<div class="flex items-center gap-1">
										<input bind:value={e.title} placeholder={t('cv_entry_title')} aria-label={t('cv_entry_title')} class="{field} label" />
										<button type="button" onclick={() => s.entries.splice(j, 1)} aria-label={t('cv_remove')} class={icon}>
											<HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.5} />
										</button>
									</div>
									<div class="grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2">
										<input bind:value={e.org} placeholder={t('cv_entry_org')} aria-label={t('cv_entry_org')} class={field} />
										<input bind:value={e.place} placeholder={t('cv_entry_place')} aria-label={t('cv_entry_place')} class={field} />
										<label class="flex min-w-0 flex-col gap-1"><span class={labelCls}>{t('cv_entry_start')}</span><input type="month" bind:value={e.start} class={field} /></label>
										<label class="flex min-w-0 flex-col gap-1"><span class={labelCls}>{t('cv_entry_end')}</span><input type="month" bind:value={e.end} class={field} /></label>
									</div>
									<textarea bind:value={e.text} placeholder={t('cv_entry_text')} aria-label={t('cv_entry_text')} class={area}></textarea>
								</div>
							{/each}
							<button type="button" onclick={() => s.entries.push(blankEntry())} class={addBtn}>
								<HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={1.5} />{t('cv_add_entry')}
							</button>
						{/if}
					</section>
				{/each}

				<!-- Add your own section -->
				<div class="border-t border-line py-5">
					{#if adding}
						<form
							onsubmit={(e) => {
								e.preventDefault();
								addSection();
							}}
							class="flex flex-col gap-3"
						>
							<label class="flex min-w-0 flex-col gap-2"><span class={labelCls}>{t('cv_section_title')}</span><input bind:value={newTitle} class={field} /></label>
							<fieldset class="flex flex-col gap-2">
								<legend class="{labelCls} mb-2">{t('cv_kind')}</legend>
								<div class="flex flex-wrap gap-2">
									{#each [['text', t('cv_kind_text')], ['bullets', t('cv_kind_bullets')], ['entries', t('cv_kind_entries')]] as [k, l] (k)}
										<label class="caption inline-flex h-9 cursor-pointer items-center rounded-sm border border-line px-3 text-ink-muted has-[:checked]:border-transparent has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink">
											<input type="radio" class="sr-only" name="cv-kind" value={k} bind:group={newKind} />{l}
										</label>
									{/each}
								</div>
							</fieldset>
							<div class="flex gap-2">
								<button type="button" onclick={() => (adding = false)} class="vc-btn vc-btn--secondary">{t('cancel')}</button>
								<button type="submit" disabled={!newTitle.trim()} class="vc-btn vc-btn--primary">{t('cv_add')}</button>
							</div>
						</form>
					{:else}
						<button type="button" onclick={() => (adding = true)} class={addBtn}>
							<HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={1.5} />{t('cv_add_section')}
						</button>
					{/if}
				</div>
			</div>

			<!-- Live preview -->
			<div class="{tab === 'edit' ? 'max-nav:hidden' : ''} nav:sticky nav:top-[calc(var(--layout-nav-h)+24px)] nav:self-start">
				<p class="caption mb-3 text-ink-muted max-nav:hidden">{t('cv_tab_preview')} · {tk(`cv_t_${templateOf(cv.template).id}`)}</p>
				<CvScaled {cv} face={p.face} />
			</div>
		</main>
	{/if}

	{#if undo.section && undo.cv === cv}
		<div role="status" class="fixed inset-x-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-30 mx-auto flex max-w-[420px] items-center justify-between gap-3 rounded-md bg-ink px-4 py-2 text-ground shadow-float">
			<span class="body-sm">{t('cv_removed')}</span>
			<button type="button" onclick={undoRemove} class="label h-10 rounded-sm px-2 text-brand">{t('cv_undo')}</button>
		</div>
	{/if}
</div>

