<script lang="ts">
	import type { Snippet } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowRight01Icon, Cancel01Icon, CodeIcon, Copy01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { css, facts, round, type Decl, type Sides } from './read';
	import { colorTokens, radiusToken, type Match } from './tokens';
	import { code, type Lang } from './code';
	import { capture, prompt, type El, type Note } from './notes';

	let {
		selected,
		tick,
		onpick,
		notes = $bindable([]),
		page = '',
		mock = null,
		device = '',
		onshow
	}: {
		selected: Element | null;
		tick: number;
		onpick: (el: Element) => void;
		notes?: Note[];
		page?: string;
		mock?: string | null;
		device?: string;
		onshow?: (n: Note) => void;
	} = $props();

	// Notes for the agent: one draft for the selected element, many notes across pages
	let draft = $state('');
	function add() {
		if (!selected || !draft.trim()) return;
		notes.push(capture(selected as unknown as El, page, mock, draft.trim()));
		draft = '';
	}
	const noteKey = (e: KeyboardEvent) => (e.ctrlKey || e.metaKey) && e.key === 'Enter' && (e.preventDefault(), add());

	const info = $derived.by(() => {
		void tick;
		return selected ? facts(selected) : null;
	});

	let msg = $state('');
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy(text: string) {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			// Clipboard API refused (permissions, insecure context): fall back to a hidden selection
			const ta = Object.assign(document.createElement('textarea'), { value: text });
			ta.style.cssText = 'position:fixed;opacity:0';
			document.body.append(ta);
			ta.select();
			document.execCommand('copy');
			ta.remove();
		}
		msg = t('ins_copied');
		clearTimeout(timer);
		timer = setTimeout(() => (msg = ''), 1500);
	}

	const n = (v: number) => String(round(v));

	const LANGS: [Lang, string][] = [
		['css', 'CSS'],
		['tailwind', 'Tailwind'],
		['flutter', 'Flutter']
	];
	const LANG_KEY = 'vc-ins-code';
	let lang = $state<Lang>('css');
	try {
		const saved = localStorage.getItem(LANG_KEY) as Lang | null;
		if (saved && saved in code) lang = saved;
	} catch {
		// storage blocked: start on CSS
	}
	function pickLang(l: Lang) {
		lang = l;
		try {
			localStorage.setItem(LANG_KEY, l);
		} catch {
			// storage blocked: choice lasts for this page only
		}
	}
	// Code stays closed until asked for; once open it stays open for later selections
	let showCode = $state(false);
	const snippet = $derived(info && showCode ? code[lang](info) : '');
</script>

{#snippet value(text: string, cls = '')}
	<button type="button" onclick={() => copy(text)} class="rounded-sm px-1 text-left break-all transition-colors hover:bg-surface-sunken {cls}">{text}</button>
{/snippet}

{#snippet chip(m: Match)}
	{#each [m.token, m.util].filter(Boolean) as text (text)}
		<button type="button" onclick={() => copy(text!)} class="caption rounded-sm bg-brand-tint px-1.5 py-0.5 text-brand-ink">{text}</button>
	{/each}
{/snippet}

<!-- Section header: off-white bar with a hairline below, separating each section from the next -->
{#snippet head(title: string, text?: string, label: string = t('ins_copy_css'))}
	<div class="flex h-10 items-center justify-between border-b border-line bg-ground-alt px-5">
		<h3 class="caption text-ink">{title}</h3>
		{#if text}
			<button
				type="button"
				onclick={() => copy(text)}
				class="caption flex items-center gap-1 rounded-sm px-1.5 py-1 text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink"
			>
				<HugeiconsIcon icon={Copy01Icon} size={14} strokeWidth={1.5} />
				{label}
			</button>
		{/if}
	</div>
{/snippet}

{#snippet rows(decls: Decl[], extra?: Snippet<[Decl]>)}
	<dl class="body-sm grid grid-cols-[96px_1fr] gap-x-2 gap-y-1.5">
		{#each decls as d (d[0])}
			<dt class="py-0.5 text-ink-muted">{d[0]}</dt>
			<dd class="flex flex-wrap items-center gap-1 tabular-nums">
				{@render value(d[1])}
				{@render extra?.(d)}
			</dd>
		{/each}
	</dl>
{/snippet}

{#snippet layer(name: string, s: Sides, tint: string, inner: Snippet)}
	<div class="relative rounded-sm border border-dashed border-line-control px-7 py-6 text-center" style:background={tint}>
		<span class="caption absolute top-1 left-1.5 text-ink-muted">{name}</span>
		<span class="absolute top-1 left-1/2 -translate-x-1/2">{@render value(n(s[0]), 'caption tabular-nums')}</span>
		<span class="absolute top-1/2 right-1 -translate-y-1/2">{@render value(n(s[1]), 'caption tabular-nums')}</span>
		<span class="absolute bottom-1 left-1/2 -translate-x-1/2">{@render value(n(s[2]), 'caption tabular-nums')}</span>
		<span class="absolute top-1/2 left-1 -translate-y-1/2">{@render value(n(s[3]), 'caption tabular-nums')}</span>
		{@render inner()}
	</div>
{/snippet}

{#snippet notesList()}
	<section class="border-b border-line" aria-label={t('notes_title')}>
		<div class="flex h-10 items-center justify-between gap-2 border-b border-line bg-ground-alt px-5">
			<h3 class="caption text-ink">{t('notes_title')} ({notes.length})</h3>
			{#if notes.length}
				<span class="flex items-center gap-1">
					<button
						type="button"
						onclick={() => (notes = [])}
						class="caption rounded-sm px-1.5 py-1 text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink">{t('notes_clear')}</button
					>
					<button
						type="button"
						onclick={() => copy(prompt(notes, device))}
						class="caption flex items-center gap-1 rounded-sm bg-brand-tint px-1.5 py-1 text-brand-ink transition-colors hover:bg-brand hover:text-ink"
					>
						<HugeiconsIcon icon={Copy01Icon} size={14} strokeWidth={1.5} />
						{t('notes_copy')}
					</button>
				</span>
			{/if}
		</div>
		{#if !notes.length}
			<p class="body-sm px-5 py-4 text-ink-muted">{t('notes_empty')}</p>
		{:else}
			<ol class="flex flex-col divide-y divide-line">
				{#each notes as n, i (n.id)}
					<li class="flex gap-2 px-5 py-3">
						<span class="caption mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-ink text-ground tabular-nums">{i + 1}</span>
						<div class="flex min-w-0 flex-1 flex-col gap-1">
							<button
								type="button"
								title={t('notes_show')}
								disabled={n.page !== page}
								onclick={() => onshow?.(n)}
								class="caption truncate text-left text-ink-muted enabled:hover:text-brand-ink"
							>
								{n.page}{n.mock ? ` · ${n.mock}` : ''} · &lt;{n.tag}&gt; {n.text}
							</button>
							<textarea
								bind:value={n.note}
								rows="2"
								aria-label="{t('notes_edit')} {i + 1}"
								class="body-sm w-full resize-y rounded-sm border border-transparent bg-transparent px-1 py-0.5 text-ink hover:border-line focus:border-line-control"
							></textarea>
						</div>
						<button
							type="button"
							aria-label="{t('notes_remove')} {i + 1}"
							onclick={() => notes.splice(i, 1)}
							class="grid size-7 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors hover:bg-surface-sunken hover:text-critical"
						>
							<HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={1.5} />
						</button>
					</li>
				{/each}
			</ol>
		{/if}
	</section>
{/snippet}

<aside aria-label={t('ins_panel')} class="flex w-[300px] shrink-0 flex-col border-l border-line">
	<div class="flex min-h-0 flex-1 flex-col overflow-y-auto">
		{#if !info}
			<p class="body-sm px-5 py-6 text-ink-muted">{t('ins_empty')}</p>
			{@render notesList()}
		{:else}
			<section class="border-b border-line">
				<div class="flex h-10 items-center justify-between gap-2 border-b border-line bg-ground-alt px-5">
					<h3 class="caption text-ink">{t('ins_element')}</h3>
					<p class="caption flex items-center gap-1.5 tabular-nums">
						<span class="rounded-sm bg-brand-tint px-1.5 py-0.5 text-brand-ink">{info.label}</span>
						<span class="text-ink-muted">{n(info.w)} x {n(info.h)}</span>
					</p>
				</div>
				<div class="px-5 py-3">
					<!-- Ancestor path: each step selectable, chevrons between, current step in the active colour -->
					<nav aria-label={t('ins_path')}>
						<ol class="flex flex-wrap items-center gap-y-1">
							{#each info.path as el, i (i)}
								<li class="flex items-center">
									{#if i}<span class="px-0.5 text-ink-subtle" aria-hidden="true"><HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={1.5} /></span>{/if}
									<button
										type="button"
										onclick={() => onpick(el)}
										aria-current={el === info.el ? 'location' : undefined}
										class="caption h-6 rounded-sm px-1.5 text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink aria-[current]:bg-brand-tint aria-[current]:text-brand-ink"
										>{el.tagName.toLowerCase()}</button
									>
								</li>
							{/each}
						</ol>
					</nav>
				</div>
			</section>

			<section class="border-b border-line">
				<div class="flex h-10 items-center border-b border-line bg-ground-alt px-5">
					<label for="ins-note" class="caption text-ink">{t('notes_field')}</label>
				</div>
				<div class="flex flex-col gap-2 px-5 py-4">
					<textarea
						id="ins-note"
						bind:value={draft}
						onkeydown={noteKey}
						rows="2"
						placeholder={t('notes_placeholder')}
						class="body-sm w-full resize-y rounded-sm border border-line-control bg-ground px-3 py-2 text-ink placeholder:text-ink-subtle"
					></textarea>
					<button type="button" class="vc-btn vc-btn--secondary w-full" disabled={!draft.trim()} onclick={add}>{t('notes_add')}</button>
				</div>
			</section>

			{@render notesList()}

			<section class="border-b border-line">
				<div class="flex h-10 items-center justify-between border-b border-line bg-ground-alt px-5">
					<h3 class="caption text-ink">{t('ins_code')}</h3>
					<button
						type="button"
						aria-expanded={showCode}
						aria-controls="ins-code"
						onclick={() => (showCode = !showCode)}
						class="caption flex items-center gap-1 rounded-sm px-1.5 py-1 text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink"
					>
						<HugeiconsIcon icon={CodeIcon} size={14} strokeWidth={1.5} />
						{showCode ? t('ins_hide_code') : t('ins_show_code')}
					</button>
				</div>
				<div id="ins-code" hidden={!showCode} class="flex flex-col gap-3 px-5 py-4">
					<fieldset>
						<legend class="sr-only">{t('ins_code_lang')}</legend>
						<div class="flex gap-0.5 rounded-sm border border-line p-0.5">
							{#each LANGS as [v, label] (v)}
								<label
									class="label flex h-8 flex-1 cursor-pointer items-center justify-center rounded-sm text-ink-muted transition-colors hover:text-ink has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)"
								>
									<input type="radio" class="sr-only" name="ins-code" value={v} checked={lang === v} onchange={() => pickLang(v)} />
									{label}
								</label>
							{/each}
						</div>
					</fieldset>
					<div class="relative">
						<pre class="caption max-h-72 overflow-auto rounded-sm bg-ground-alt p-3 pr-10 font-mono whitespace-pre text-ink ring-1 ring-line"><code>{snippet}</code></pre>
						<button
							type="button"
							aria-label={t('ins_copy_code')}
							title={t('ins_copy_code')}
							onclick={() => copy(snippet)}
							class="absolute top-1.5 right-1.5 grid size-7 place-items-center rounded-sm bg-ground text-ink-muted ring-1 ring-line transition-colors hover:text-ink"
						>
							<HugeiconsIcon icon={Copy01Icon} size={14} strokeWidth={1.5} />
						</button>
					</div>
				</div>
			</section>

			<section class="border-b border-line">
				{@render head(t('ins_box'), css(info.box))}
				{#snippet content()}
					<div class="caption inline-block rounded-sm bg-surface-card px-2 py-1 tabular-nums ring-1 ring-line">
						{@render value(`${n(info!.w)} x ${n(info!.h)}`, 'caption')}
					</div>
				{/snippet}
				{#snippet padding()}
					{@render layer(t('ins_padding'), info!.padding, 'color-mix(in srgb, var(--positive) 15%, var(--ground))', content)}
				{/snippet}
				{#snippet border()}
					{@render layer(t('ins_border'), info!.border, 'var(--ground)', padding)}
				{/snippet}
				<div class="px-5 py-4">
					{@render layer(t('ins_margin'), info.margin, 'color-mix(in srgb, var(--art-sun) 25%, var(--ground))', border)}
				</div>
			</section>

			<section class="border-b border-line">
				{@render head(t('ins_layout'), css(info.layout))}
				<div class="px-5 py-4">{@render rows(info.layout)}</div>
			</section>

			<section class="border-b border-line">
				{@render head(t('ins_type'), css(info.type))}
				<div class="flex flex-col gap-3 px-5 py-4">
					{#if info.utility}
						<div class="flex flex-wrap gap-1">{@render chip({ token: info.utility })}</div>
					{/if}
					{@render rows(info.type)}
				</div>
			</section>

			{#if info.colors.length}
				<section class="border-b border-line">
					{@render head(t('ins_colour'), css(info.colors.map((c) => [c.prop, c.hex] as Decl)))}
					{#snippet tokens(d: Decl)}
						{@const matches = colorTokens(info!.el, d[0], d[1])}
						{#each matches as m (m.token)}{@render chip(m)}{:else}<span class="caption text-critical">{t('ins_no_token')}</span>{/each}
					{/snippet}
					<dl class="body-sm grid grid-cols-[96px_1fr] gap-x-2 gap-y-2 px-5 py-4">
						{#each info.colors as c (c.prop)}
							<dt class="py-0.5 text-ink-muted">{c.prop}</dt>
							<dd class="flex flex-wrap items-center gap-1 tabular-nums">
								<span class="size-4 shrink-0 rounded-sm ring-1 ring-line" style:background={c.hex}></span>
								{@render value(c.hex)}
								{@render tokens([c.prop, c.hex])}
							</dd>
						{/each}
					</dl>
				</section>
			{/if}

			{#if info.appearance.length}
				<section class="border-b border-line">
					{@render head(t('ins_appearance'), css(info.appearance))}
					{#snippet radius(d: Decl)}
						{#if d[0] === 'border-radius'}
							{@const m = radiusToken(d[1])}
							{#if m}{@render chip(m)}{:else}<span class="caption text-critical">{t('ins_no_token')}</span>{/if}
						{/if}
					{/snippet}
					<div class="px-5 py-4">{@render rows(info.appearance, radius)}</div>
				</section>
			{/if}

			{#if info.classes.length}
				<section class="border-b border-line">
					{@render head(t('ins_classes'), info.classes.join(' '), t('ins_copy_classes'))}
					<div class="body-sm flex flex-wrap gap-1 px-5 py-4">
						{#each info.classes as c (c)}
							<button type="button" onclick={() => copy(c)} class="rounded-sm bg-surface-sunken px-1.5 py-0.5 transition-colors hover:text-brand-ink">{c}</button>
						{/each}
					</div>
				</section>
			{/if}
		{/if}

		<p class="caption mt-auto border-t border-line bg-ground-alt px-5 py-4 text-ink-muted">{t('ins_note')} {t('ins_not_simulated')}</p>
	</div>
	<p aria-live="polite" class="caption h-8 shrink-0 border-t border-line px-5 leading-8 {msg ? 'text-positive' : 'text-transparent'}">{msg}</p>
</aside>
