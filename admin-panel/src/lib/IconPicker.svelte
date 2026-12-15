<script lang="ts">
	// Pick any icon from the Hugeicons free library: search by name (words in any order, e.g. "money bag"),
	// see the matches as a grid, 120 at a time with Show more. Only the icons on screen are fetched.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Search01Icon } from '@hugeicons/core-free-icons';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { ALL_ICONS, iconLabel, iconOf } from '#lib/iconlib.svelte.js';

	let { value, onpick, suggested = [] }: { value: string; onpick: (name: string) => void; suggested?: string[] } = $props();

	const STEP = 120;
	let query = $state('');
	let shown = $state(STEP);
	// Search text for each name, built once
	const haystack = ALL_ICONS.map((n) => `${iconLabel(n)} ${n.toLowerCase()}`);

	// Every word must appear; with no search, the current and suggested icons come first
	const matches = $derived.by(() => {
		const words = query.toLowerCase().split(/\s+/).filter(Boolean);
		if (!words.length) return [...new Set([value, ...suggested, ...ALL_ICONS])];
		return ALL_ICONS.filter((_, i) => words.every((w) => haystack[i].includes(w)));
	});
	const num = $derived(new Intl.NumberFormat(i18n.lang === 'bn' ? 'bn-BD' : 'en-US'));
	const current = $derived(iconOf(value));
</script>

<div class="flex flex-col gap-3">
	<div class="flex items-center gap-3">
		<span aria-hidden="true" class="grid size-12 shrink-0 place-items-center rounded-sm border border-brand bg-brand-tint text-brand-ink">
			{#if current}<HugeiconsIcon icon={current} size={24} strokeWidth={1.5} />{/if}
		</span>
		<label class="relative flex min-w-0 flex-1 items-center">
			<span class="sr-only">{t('icon_search')}</span>
			<HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.5} class="pointer-events-none absolute left-3 text-ink-subtle" />
			<input
				type="search"
				bind:value={query}
				oninput={() => (shown = STEP)}
				placeholder={t('icon_search')}
				class="label h-10 w-full rounded-sm border border-line-control bg-surface-card pr-3 pl-10 text-ink placeholder:font-normal placeholder:text-ink-subtle hover:border-ink-muted"
			/>
		</label>
	</div>
	<p aria-live="polite" class="caption text-ink-subtle">{t('icons_found').replace('{n}', num.format(matches.length))} · {iconLabel(value)}</p>
	<div role="radiogroup" aria-label={t('type_icon')} class="grid max-h-64 grid-cols-8 gap-1 overflow-y-auto pr-1">
		{#each matches.slice(0, shown) as n (n)}
			{@const icon = iconOf(n)}
			<label
				title={iconLabel(n)}
				class="grid aspect-square cursor-pointer place-items-center rounded-sm border text-ink-muted transition-colors duration-(--dur-fast) hover:border-ink-muted hover:text-ink has-[:checked]:border-brand has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-(--focus-ring) {value === n ? 'border-brand' : 'border-line'}"
			>
				<input type="radio" name="icon-pick" value={n} checked={value === n} onchange={() => onpick(n)} class="sr-only" aria-label={iconLabel(n)} />
				{#if icon}<HugeiconsIcon {icon} size={18} strokeWidth={1.5} />{:else}<span aria-hidden="true" class="size-[18px] rounded-sm bg-surface-sunken"></span>{/if}
			</label>
		{/each}
	</div>
	{#if matches.length > shown}
		<button type="button" onclick={() => (shown += STEP)} class="label h-9 w-fit rounded-sm px-3 text-brand-ink hover:bg-brand-tint">{t('show_more')}</button>
	{/if}
</div>
