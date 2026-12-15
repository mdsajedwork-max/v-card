<script lang="ts">
	// Post types: the app's 28 types with names in both languages, icon, three recommended motions and posts in
	// 30 days. Edit or add a type in a dialog (icon from the whole Hugeicons library, searchable); delete moves its posts to a type you pick (one type always stays).
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Delete02Icon, PlusSignIcon } from '@hugeicons/core-free-icons';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { dayNum, isoOf, todayIso } from '#lib/analytics.ts';
	import { postsOn } from '#lib/feed.ts';
	import { DEFAULT_MOVE, ICON_NAMES, MOTIONS, resolveType, validateType, type Motion, type PostTypeDef } from '#lib/posttypes.ts';
	import { removeType, saveType, types } from '#lib/feedadmin.svelte.js';
	import { iconOf } from '#lib/iconlib.svelte.js';
	import IconPicker from '#lib/IconPicker.svelte';

	const today = todayIso();
	const counts = $derived.by(() => {
		const c: Record<string, number> = {};
		for (let dn = dayNum(today); dn > dayNum(today) - 30; dn--) for (const p of postsOn(isoOf(dn), today)) {
			const k = resolveType(p.type, types.moved);
			c[k] = (c[k] ?? 0) + 1;
		}
		return c;
	});
	const num = $derived(new Intl.NumberFormat(i18n.lang === 'bn' ? 'bn-BD' : 'en-US'));

	// Edit or add
	let editor = $state<HTMLDialogElement>();
	let draft = $state<PostTypeDef | null>(null);
	let isNew = $state(false);
	let tried = $state(false);
	const errors = $derived(draft ? validateType(draft, types.list) : {});
	const errText = { required: 'err_required', taken: 'err_taken', three: 'err_three' } as const;
	function edit(ty: PostTypeDef | null) {
		isNew = !ty;
		tried = false;
		draft = ty ? structuredClone($state.snapshot(ty)) : { id: `type-${Date.now().toString(36)}`, en: '', bn: '', icon: 'News01Icon', motions: ['burst', 'rise', 'signal'], palettes: ['coral', 'indigo', 'green'], origin: 'new' };
		editor?.showModal();
	}
	function save() {
		tried = true;
		if (!draft || Object.keys(errors).length) return;
		saveType($state.snapshot(draft) as PostTypeDef);
		editor?.close();
	}

	// Delete, moving its posts
	let remover = $state<HTMLDialogElement>();
	let leaving = $state<PostTypeDef | null>(null);
	let to = $state(DEFAULT_MOVE);
	function askDelete(ty: PostTypeDef) {
		leaving = ty;
		to = ty.id === DEFAULT_MOVE || !types.list.some((x) => x.id === DEFAULT_MOVE) ? (types.list.find((x) => x.id !== ty.id)?.id ?? '') : DEFAULT_MOVE;
		remover?.showModal();
	}
	function confirmDelete() {
		if (leaving) removeType(leaving.id, to);
		leaving = null;
		remover?.close();
	}
	const field = 'label h-10 w-full rounded-sm border bg-surface-card px-3 text-ink hover:border-ink-muted';
</script>

<svelte:head>
	<title>{t('fm_types')} · {t('feed')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<h1 class="heading-lg text-ink">{t('fm_types')}</h1>
		<button type="button" onclick={() => edit(null)} class="label inline-flex h-11 items-center gap-2 rounded-sm bg-brand px-5 text-on-brand hover:bg-brand-hover active:scale-[0.98]">
			<HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={1.5} />
			{t('add_type')}
		</button>
	</div>

	<ul>
		{#each types.list as ty (ty.id)}
			<li class="flex items-center gap-4 border-b border-line py-3">
				<button type="button" onclick={() => edit(ty)} class="group flex min-w-0 flex-1 items-center gap-4 rounded-sm text-left">
					<span aria-hidden="true" class="grid size-10 shrink-0 place-items-center rounded-sm border border-line text-ink-muted group-hover:border-brand group-hover:bg-brand-tint group-hover:text-brand-ink">
						{#if iconOf(ty.icon)}<HugeiconsIcon icon={iconOf(ty.icon)!} size={20} strokeWidth={1.5} />{/if}
					</span>
					<span class="flex min-w-0 flex-1 flex-col">
						<span class="label truncate text-ink group-hover:text-brand-ink">{ty[i18n.lang]} <span class="font-normal text-ink-subtle">· {ty[i18n.lang === 'en' ? 'bn' : 'en']}</span></span>
						<span class="flex flex-wrap gap-1 pt-1">
							{#each ty.motions as m (m)}<span class="caption rounded-sm bg-surface-sunken px-1.5 text-ink-muted">{t(`motion_${m}`)}</span>{/each}
						</span>
					</span>
					<span class="caption hidden text-ink-subtle tabular-nums sm:block">{t('posts_30d').replace('{n}', num.format(counts[ty.id] ?? 0))}</span>
				</button>
				<button type="button" disabled={types.list.length <= 1} onclick={() => askDelete(ty)} aria-label="{t('delete_type')}: {ty[i18n.lang]}" class="grid size-9 shrink-0 place-items-center rounded-sm text-ink-subtle hover:bg-surface-sunken hover:text-critical disabled:pointer-events-none disabled:opacity-30">
					<HugeiconsIcon icon={Delete02Icon} size={18} strokeWidth={1.5} />
				</button>
			</li>
		{/each}
	</ul>
	{#if types.list.length <= 1}<p class="caption text-ink-subtle">{t('last_type')}</p>{/if}
</div>

<!-- Edit or add a type -->
<dialog bind:this={editor} aria-labelledby="type-title" class="m-auto w-[520px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-0 text-ink backdrop:bg-art-matte/40">
	{#if draft}
		<form
			novalidate
			onsubmit={(e) => {
				e.preventDefault();
				save();
			}}
			class="flex flex-col gap-5 p-6"
		>
			<h2 id="type-title" class="heading-sm text-ink">{isNew ? t('add_type') : t('edit_type')}</h2>
			<div class="grid gap-3 sm:grid-cols-2">
				{#each ['en', 'bn'] as const as l (l)}
					<label class="flex flex-col gap-1">
						<span class="caption text-ink-muted">{t('f_name')} · {t(`lang_${l}`)}</span>
						<input bind:value={draft[l]} lang={l} aria-invalid={tried && !!errors[l]} class="{field} {tried && errors[l] ? 'border-critical' : 'border-line-control'}" />
						{#if tried && errors[l]}<span class="caption text-critical">{t(errText[errors[l]!])}</span>{/if}
					</label>
				{/each}
			</div>
			<div class="flex flex-col gap-2">
				<span class="caption text-ink-muted">{t('type_icon')}</span>
				<IconPicker value={draft.icon} suggested={ICON_NAMES} onpick={(n) => (draft!.icon = n)} />
			</div>
			<fieldset class="flex flex-col gap-2">
				<legend class="caption mb-1 text-ink-muted">{t('type_motions')}</legend>
				<div class="grid grid-cols-3 gap-2">
					{#each [0, 1, 2] as k (k)}
						<select value={draft.motions[k]} onchange={(e) => (draft!.motions[k] = e.currentTarget.value as Motion)} aria-label="{t('type_motions')} {k + 1}" class="{field} border-line-control pr-8">
							{#each MOTIONS as m (m)}<option value={m}>{t(`motion_${m}`)}</option>{/each}
						</select>
					{/each}
				</div>
				{#if tried && errors.motions}<span class="caption text-critical">{t('err_three')}</span>{/if}
			</fieldset>
			<div class="flex justify-end gap-3">
				<button type="button" onclick={() => editor?.close()} class="label h-10 rounded-sm px-4 text-ink-muted hover:bg-surface-sunken hover:text-ink">{t('go_back')}</button>
				<button type="submit" class="label h-10 rounded-sm bg-brand px-4 text-on-brand hover:bg-brand-hover">{t('save')}</button>
			</div>
		</form>
	{/if}
</dialog>

<!-- Delete, choosing where its posts go -->
<dialog bind:this={remover} aria-labelledby="del-type" class="m-auto w-[380px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-6 text-ink backdrop:bg-art-matte/40">
	{#if leaving}
		<h2 id="del-type" class="heading-sm text-ink">{t('delete_type_q').replace('{type}', leaving[i18n.lang])}</h2>
		<label class="mt-4 flex flex-col gap-1">
			<span class="caption text-ink-muted">{t('move_posts_to')}</span>
			<select bind:value={to} class="label h-10 rounded-sm border border-line-control bg-surface-card pr-8 pl-3 text-ink">
				{#each types.list.filter((x) => x.id !== leaving!.id) as ty (ty.id)}<option value={ty.id}>{ty[i18n.lang]}</option>{/each}
			</select>
		</label>
		<p class="body-sm mt-3 text-ink-muted">{t('no_undo')}</p>
	{/if}
	<div class="mt-6 flex justify-end gap-3">
		<button type="button" onclick={() => ((leaving = null), remover?.close())} class="label h-10 rounded-sm px-4 text-ink-muted hover:bg-surface-sunken hover:text-ink">{t('go_back')}</button>
		<button type="button" onclick={confirmDelete} class="label h-10 rounded-sm border border-critical px-4 text-critical hover:bg-surface-sunken">{t('delete_type')}</button>
	</div>
</dialog>
