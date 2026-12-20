<script lang="ts">
	// Edit one profile section of the profile shown on Me, on a copy: Save tidies it (blank rows dropped,
	// an entry needs a title) and writes it back, or drops the section when nothing is left; close, back
	// or Escape drop the changes. Entry sections: one block per entry with labels that fit the section;
	// item sections: one line per item (Enter adds the next, a pasted "a, b, c" splits). Same sticky
	// header as New post; no bottom navigation, like the CV editor.
	import { onMount, tick } from 'svelte';
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon, ArrowUp01Icon, Cancel01Icon, Delete02Icon, PlusSignIcon } from '@hugeicons/core-free-icons';
	import { sectionName } from '#lib/ProfileSections.svelte';
	import VisibilityMenu from '#lib/VisibilityMenu.svelte';
	import { blankEntry } from '#lib/cv-prefill.js';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { blankSection, clean, SECTION_DEFS, type ProfileSection } from '#lib/profile-sections.js';
	import { shown } from '#lib/profile.svelte.js';

	let { data } = $props();
	// svelte-ignore state_referenced_locally
	const key = data.key;
	const def = SECTION_DEFS[key];
	const name = sectionName(key);
	// A copy taken once: a new section starts with one empty entry or item ready to fill in
	const existing = shown().sections[key];
	const draft = $state<ProfileSection>(existing ? ($state.snapshot(existing) as ProfileSection) : blankSection(key));
	if (!existing) {
		if (def.kind === 'entries') draft.entries.push(blankEntry());
		else draft.items.push('');
	}

	let errors = $state<string[]>([]);
	let form: HTMLFormElement;
	let ask = $state<HTMLDialogElement>();
	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');

	const back = () => goto('/preview/me', { replaceState: true });
	async function submit(e: SubmitEvent) {
		e.preventDefault();
		const r = clean(key, draft);
		errors = r.errors;
		if (errors.length) {
			await tick();
			form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
			return;
		}
		const p = shown();
		if (r.section) p.sections[key] = r.section;
		else delete p.sections[key];
		back();
	}
	function removeSection() {
		delete shown().sections[key];
		ask?.close();
		back();
	}
	function move<T>(list: T[], i: number, by: -1 | 1) {
		[list[i], list[i + by]] = [list[i + by], list[i]];
	}
	async function addItem(at = draft.items.length) {
		draft.items.splice(at, 0, '');
		await tick();
		form.querySelector<HTMLInputElement>(`#item-${at}`)?.focus();
	}
	async function addEntry() {
		draft.entries.push(blankEntry());
		await tick();
		form.querySelector<HTMLInputElement>(`#title-${draft.entries.at(-1)!.id}`)?.focus();
	}
	// A list pasted into an empty item becomes one item each
	function paste(e: ClipboardEvent, i: number) {
		const parts = (e.clipboardData?.getData('text') ?? '').split(/[,\n]/).map((x) => x.trim()).filter(Boolean);
		if (draft.items[i].trim() || parts.length < 2) return;
		e.preventDefault();
		draft.items.splice(i, 1, ...parts);
	}
	onMount(() => form.querySelector<HTMLElement>('input:not([type="hidden"])')?.focus());

	const field =
		'h-11 w-full min-w-0 rounded-sm border bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
	const area =
		'field-sizing-content block min-h-24 w-full resize-none rounded-sm border border-line-control bg-ground px-3 py-2.5 text-ink focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
	const icon =
		'grid size-10 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent';
	const addBtn = 'label inline-flex h-10 w-fit items-center gap-2 rounded-sm px-2 text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-brand-tint';
	const labelCls = 'caption text-ink-muted';
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && !e.defaultPrevented && !ask?.open && back()} />

<!-- Move up, move down and remove for one entry or item -->
{#snippet tools(list: unknown[], i: number, removeLabel: string)}
	<div class="flex shrink-0 items-center">
		<button type="button" onclick={() => move(list, i, -1)} disabled={i === 0} aria-label={t('cv_move_up')} title={t('cv_move_up')} class={icon}>
			<HugeiconsIcon icon={ArrowUp01Icon} size={18} strokeWidth={1.5} />
		</button>
		<button type="button" onclick={() => move(list, i, 1)} disabled={i === list.length - 1} aria-label={t('cv_move_down')} title={t('cv_move_down')} class={icon}>
			<HugeiconsIcon icon={ArrowDown01Icon} size={18} strokeWidth={1.5} />
		</button>
		<button type="button" onclick={() => list.splice(i, 1)} aria-label={removeLabel} title={removeLabel} class="{icon} hover:text-critical">
			<HugeiconsIcon icon={Delete02Icon} size={18} strokeWidth={1.5} />
		</button>
	</div>
{/snippet}

<form bind:this={form} onsubmit={submit} novalidate aria-labelledby="section-title" class="flex min-h-dvh flex-col">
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
			<h1 id="section-title" class="heading-sm flex-1 truncate">{name}</h1>
			<button type="submit" class="vc-btn vc-btn--primary">{t('save')}</button>
		</div>
	</header>

	<div class="vc-frame mx-auto flex w-full max-w-[720px] flex-1 flex-col gap-6 py-6">
		<div class="flex flex-col gap-2 border-b border-line pb-4">
			<div class="flex items-center justify-between gap-3">
				<p class={labelCls}>{t('ps_who')}</p>
				<VisibilityMenu value={draft.vis} {name} onpick={(v) => (draft.vis = v)} />
			</div>
			{#if key === 'references'}<p class="body-sm text-ink-muted">{t('ps_ref_hint')}</p>{/if}
		</div>

		{#if def.kind === 'entries'}
			<ol class="flex flex-col">
				{#each draft.entries as e, i (e.id)}
					{@const bad = errors.includes(e.id)}
					<li class="flex flex-col gap-3 border-b border-line pb-5 not-first:pt-5">
						<div class="flex items-center justify-between gap-2">
							<p class="label text-ink">{t('ps_entry').replace('{n}', num(i + 1))}</p>
							{@render tools(draft.entries, i, t('ps_remove_entry'))}
						</div>
						<label class="flex flex-col gap-1">
							<span class={labelCls}>{t(def.title as Key)}</span>
							<input
								id="title-{e.id}"
								bind:value={e.title}
								aria-invalid={bad}
								aria-describedby={bad ? `err-${e.id}` : undefined}
								class="{field} {bad ? 'border-critical' : 'border-line-control'}"
							/>
							{#if bad}<span id="err-{e.id}" class="caption text-critical">{t('ps_required')}</span>{/if}
						</label>
						<div class="grid gap-3 nav:grid-cols-2">
							<label class="flex min-w-0 flex-col gap-1">
								<span class={labelCls}>{t(def.org as Key)}</span>
								<input bind:value={e.org} class="{field} border-line-control" />
							</label>
							{#if def.place}
								<label class="flex min-w-0 flex-col gap-1">
									<span class={labelCls}>{t(def.place as Key)}</span>
									<input bind:value={e.place} type={def.link ? 'url' : 'text'} inputmode={def.link ? 'url' : undefined} class="{field} border-line-control" />
								</label>
							{/if}
						</div>
						{#if def.dates === 'range'}
							<div class="grid grid-cols-2 gap-3">
								<label class="flex min-w-0 flex-col gap-1"><span class={labelCls}>{t('cv_entry_start')}</span><input type="month" bind:value={e.start} class="{field} border-line-control" /></label>
								<label class="flex min-w-0 flex-col gap-1"><span class={labelCls}>{t('cv_entry_end')}</span><input type="month" bind:value={e.end} class="{field} border-line-control" /></label>
							</div>
							<p class="caption -mt-1 text-ink-subtle">{t('ps_end_hint')}</p>
						{:else if def.dates === 'single'}
							<label class="flex w-1/2 min-w-0 flex-col gap-1 pr-1.5"><span class={labelCls}>{t('sf_date')}</span><input type="month" bind:value={e.start} class="{field} border-line-control" /></label>
						{/if}
						{#if def.text}
							<label class="flex flex-col gap-1">
								<span class={labelCls}>{t('sf_text')}</span>
								<textarea bind:value={e.text} class={area}></textarea>
							</label>
						{/if}
					</li>
				{/each}
			</ol>
			<button type="button" onclick={addEntry} class={addBtn}>
				<HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={1.5} />
				{t('ps_add_entry')}
			</button>
		{:else}
			<div class="flex flex-col gap-2">
				<p class="caption text-ink-subtle">{t('ps_items_hint')}</p>
				<ol class="flex flex-col gap-2">
					{#each draft.items as _, i (i)}
						<li class="flex items-center gap-1">
							<input
								id="item-{i}"
								bind:value={draft.items[i]}
								aria-label={t('ps_item').replace('{n}', num(i + 1))}
								onkeydown={(e) => {
									if (e.key === 'Enter') {
										e.preventDefault();
										addItem(i + 1);
									}
								}}
								onpaste={(e) => paste(e, i)}
								class="{field} border-line-control"
							/>
							{@render tools(draft.items, i, t('ps_remove_item'))}
						</li>
					{/each}
				</ol>
				<button type="button" onclick={() => addItem()} class={addBtn}>
					<HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={1.5} />
					{t('ps_add_item')}
				</button>
			</div>
		{/if}

		{#if existing}
			<div class="mt-auto border-t border-line pt-4">
				<button type="button" onclick={() => ask?.showModal()} class="label h-11 rounded-sm px-2 text-critical transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
					{t('ps_remove')}
				</button>
			</div>
		{/if}
	</div>
</form>

<!-- Remove section: a bottom sheet on phones, a centred panel from 760px (as Block on a person's profile) -->
<dialog
	bind:this={ask}
	aria-labelledby="remove-title"
	class="m-0 mt-auto w-full max-w-none rounded-t-lg border-t border-line bg-surface-card p-0 text-ink shadow-float backdrop:bg-ink/40 nav:m-auto nav:max-w-[440px] nav:rounded-lg nav:border"
>
	<div class="flex flex-col gap-4 p-5 pb-[calc(20px+env(safe-area-inset-bottom))]">
		<h2 id="remove-title" class="heading-sm">{t('ps_remove_q').replace('{name}', name)}</h2>
		<p class="body-sm text-ink-muted">{t('ps_remove_note')}</p>
		<div class="grid grid-cols-2 gap-2">
			<button type="button" onclick={() => ask?.close()} class="vc-btn vc-btn--secondary w-full">{t('cancel')}</button>
			<button type="button" onclick={removeSection} class="vc-btn w-full bg-critical text-ground hover:opacity-90">{t('delete')}</button>
		</div>
	</div>
</dialog>
