<script lang="ts">
	// Edit or add a product in a side panel (native <dialog>, slides in from the right like the order panel).
	// Works on a copy; Save writes it to the catalogue only when every field is valid. Cards get a face
	// built from colours with a live preview and contrast readout; tags and keychains get one colour.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Cancel01Icon, Delete02Icon, PlusSignIcon } from '@hugeicons/core-free-icons';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { blank, BRAND, contrast, INK_MIN, isHex, LOGO_MIN, MAX_SPECS, SVG_MAX, TEXTURES, TYPES, validate, type Field, type Product, type Type } from '#lib/products.ts';
	import ProductThumb from '#lib/ProductThumb.svelte';
	import { nameOf, remove, restore, retire, save } from '#lib/products.svelte.js';
	import CardFace from '#lib/CardFace.svelte';
	import Segmented from '#lib/Segmented.svelte';

	let { product, isNew, onclose }: { product: Product | null; isNew: boolean; onclose: () => void } = $props();

	let panel = $state<HTMLDialogElement>();
	let ask = $state<HTMLDialogElement>();
	let p = $state<Product | null>(null);
	let tried = $state(false);

	// A fresh copy each time a product opens
	$effect(() => {
		p = product ? structuredClone($state.snapshot(product)) : null;
		tried = false;
		if (!panel) return;
		if (product && !panel.open) panel.showModal();
		else if (!product && panel.open) panel.close();
	});

	const errors = $derived(p ? validate(p) : {});
	const valid = $derived(Object.keys(errors).length === 0);
	// Required fields speak up after a save attempt; colour problems show at once
	const err = (f: Field) => (tried || ['bg', 'ink', 'logo', 'colour'].includes(f) ? errors[f] : undefined);
	const message = (f: Field) => {
		const e = err(f);
		return e === 'required' ? t('err_required') : e === 'price' ? t('err_price') : e === 'hex' ? t('err_hex') : '';
	};
	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const ratio = (n: number) => new Intl.NumberFormat(loc, { maximumFractionDigits: 1, minimumFractionDigits: 1 }).format(n);

	function setType(type: Type) {
		if (!p || p.type === type) return;
		const next = blank(type, p.id);
		p = { ...next, text: p.text, price: p.price };
	}
	// Design: colours (the built-in face or swatch) or an uploaded SVG, which turns the colour controls off
	let svgError = $state('');
	function setMode(m: 'colours' | 'svg') {
		if (!p) return;
		svgError = '';
		if (m === 'svg') p.design ??= '';
		else delete p.design;
	}
	async function upload(e: Event & { currentTarget: HTMLInputElement }) {
		const file = e.currentTarget.files?.[0];
		e.currentTarget.value = '';
		if (!file || !p) return;
		svgError = '';
		const text = await file.text();
		if (!/\.svg$/i.test(file.name) && file.type !== 'image/svg+xml') return void (svgError = t('err_svg_type'));
		if (file.size > SVG_MAX) return void (svgError = t('err_svg_size'));
		if (!/<svg[\s>]/i.test(text)) return void (svgError = t('err_svg_type'));
		// ponytail: kept as a data URL in memory; store the file on a server once there is a backend
		p.design = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(text)))}`;
	}
	function addSpec() {
		if (!p || p.text.en.specs.length >= MAX_SPECS) return;
		p.text.en.specs.push(['', '']);
		p.text.bn.specs.push(['', '']);
	}
	function removeSpec(i: number) {
		if (!p) return;
		p.text.en.specs.splice(i, 1);
		p.text.bn.specs.splice(i, 1);
	}
	function submit() {
		tried = true;
		if (!p || !valid) return;
		save($state.snapshot(p) as Product);
		panel?.close();
	}
	const field = 'label h-10 w-full rounded-sm border bg-surface-card px-3 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-ink-muted';
	const border = (f: Field) => (err(f) ? 'border-critical' : 'border-line-control');
	const langs = ['en', 'bn'] as const;
</script>

<!-- Text in both languages side by side (stacked on phones) -->
{#snippet bilingual(label: Key, key: 'name' | 'material' | 'desc', area = false)}
	{#if p}
		<fieldset class="flex flex-col gap-2">
			<legend class="caption mb-2 text-ink-muted">{t(label)}</legend>
			<div class="grid gap-3 sm:grid-cols-2">
				{#each langs as l (l)}
					{@const f = `name_${l}` as Field}
					<label class="flex flex-col gap-1">
						<span class="caption text-ink-subtle">{t(`lang_${l}`)}</span>
						{#if area}
							<textarea bind:value={p.text[l][key]} rows="3" lang={l} class="{field} h-auto border-line-control py-2 font-normal"></textarea>
						{:else}
							<input bind:value={p.text[l][key]} lang={l} aria-invalid={key === 'name' && !!err(f)} class="{field} {key === 'name' ? border(f) : 'border-line-control'}" />
						{/if}
						{#if key === 'name' && err(f)}<span class="caption text-critical">{message(f)}</span>{/if}
					</label>
				{/each}
			</div>
		</fieldset>
	{/if}
{/snippet}

<!-- A colour: picker plus typed hex -->
{#snippet colour(label: Key, value: string, set: (v: string) => void, f: Field)}
	<label class="flex flex-col gap-1">
		<span class="caption text-ink-muted">{t(label)}</span>
		<span class="flex items-center gap-2">
			<input
				type="color"
				value={isHex(value) ? value.toLowerCase() : '#000000'}
				oninput={(e) => set(e.currentTarget.value)}
				aria-label={t(label)}
				class="h-10 w-12 shrink-0 cursor-pointer rounded-sm border border-line-control bg-surface-card p-1"
			/>
			<input
				value={value}
				oninput={(e) => set(e.currentTarget.value.trim())}
				maxlength="7"
				spellcheck="false"
				aria-invalid={!!err(f)}
				class="{field} w-28 font-mono {err(f) === 'hex' ? 'border-critical' : 'border-line-control'}"
			/>
		</span>
		{#if err(f) === 'hex'}<span class="caption text-critical">{t('err_hex')}</span>{/if}
	</label>
{/snippet}

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={panel}
	aria-labelledby="product-title"
	{onclose}
	onclick={(e) => e.target === panel && panel?.close()}
	class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[560px] max-w-full translate-x-full border-l border-line bg-ground p-0 text-ink transition-transform duration-(--dur-slow) ease-(--ease-out) backdrop:bg-art-matte/40 open:flex open:translate-x-0 open:flex-col starting:open:translate-x-full"
>
	{#if p}
		<header class="flex h-(--layout-nav-h) shrink-0 items-center justify-between gap-3 border-b border-line px-6">
			<h2 id="product-title" class="heading-sm truncate text-ink">{isNew ? t('new_product') : nameOf(p) || t('edit_product')}</h2>
			<button type="button" onclick={() => panel?.close()} aria-label={t('close')} class="grid size-10 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink">
				<HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.5} />
			</button>
		</header>

		<form
			id="product-form"
			novalidate
			onsubmit={(e) => {
				e.preventDefault();
				submit();
			}}
			class="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-6 py-6"
		>
			{#if isNew}
				<div class="flex flex-col gap-2">
					<span id="type-label" class="caption text-ink-muted">{t('f_type')}</span>
					<Segmented name="product-type" labelledby="type-label" options={TYPES.map((v) => ({ v, label: t(`type_${v}`) }))} value={p.type} onpick={setType} />
				</div>
			{/if}

			<!-- Design: built from colours, or an uploaded SVG (no colour changes then) -->
			<div class="flex flex-col gap-2">
				<span id="design-label" class="caption text-ink-muted">{t('f_design')}</span>
				<Segmented
					name="design-mode"
					labelledby="design-label"
					options={[{ v: 'colours' as const, label: t('design_colours') }, { v: 'svg' as const, label: t('design_svg') }]}
					value={p.design !== undefined ? 'svg' : 'colours'}
					onpick={setMode}
				/>
			</div>

			{#if p.design !== undefined}
				<section class="flex flex-col gap-4">
					{#if p.design}
						<ProductThumb product={p} class="mx-auto w-full max-w-[340px]" />
					{:else}
						<div class="mx-auto grid w-full max-w-[340px] place-items-center rounded-lg border border-dashed border-line-control bg-surface-sunken px-6 text-center {p.type === 'card' ? 'aspect-[1.586]' : 'aspect-square max-w-[200px]'}">
							<span class="body-sm text-ink-muted">{t('svg_empty')}</span>
						</div>
					{/if}
					<label class="flex flex-col items-start gap-1">
						<span class="label inline-flex h-10 cursor-pointer items-center rounded-sm border border-line-control px-4 text-ink hover:bg-surface-sunken has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)">
							{p.design ? t('svg_replace') : t('svg_upload')}
							<input type="file" accept=".svg,image/svg+xml" onchange={upload} class="sr-only" />
						</span>
						<span class="caption text-ink-subtle">{t(p.type === 'card' ? 'svg_hint_card' : 'svg_hint_round')}</span>
						{#if svgError}
							<span aria-live="polite" class="caption text-critical">{svgError}</span>
						{:else if tried && err('design')}
							<span aria-live="polite" class="caption text-critical">{t('err_svg_required')}</span>
						{/if}
					</label>
				</section>
			<!-- Face first for cards: it is what people see -->
			{:else if p.face}
				{@const face = p.face}
				{@const inkRatio = isHex(face.bg) && isHex(face.ink) ? contrast(face.ink, face.bg) : 0}
				{@const logoRatio = isHex(face.bg) ? contrast(BRAND, face.bg) : 0}
				<section class="flex flex-col gap-4">
					<h3 class="caption text-ink-muted">{t('face')}</h3>
					<div class="mx-auto w-full max-w-[340px]"><CardFace {face} class="shadow-card" /></div>
					<div class="grid gap-4 sm:grid-cols-2">
						{@render colour('f_bg', face.bg, (v) => (face.bg = v), 'bg')}
						<div class="flex flex-col gap-1">
							{@render colour('f_ink', face.ink, (v) => (face.ink = v), 'ink')}
							{#if inkRatio}
								<span aria-live="polite" class="caption {inkRatio >= INK_MIN ? 'text-positive' : 'text-critical'}">
									{(inkRatio >= INK_MIN ? t('contrast_ok') : t('contrast_low')).replace('{ratio}', ratio(inkRatio)).replace('{min}', ratio(INK_MIN))}
								</span>
							{/if}
						</div>
					</div>
					<div class="flex flex-col gap-2">
						<span id="logo-label" class="caption text-ink-muted">{t('f_logo')}</span>
						<Segmented name="face-logo" labelledby="logo-label" options={[{ v: 'brand' as const, label: t('logo_brand') }, { v: 'ink' as const, label: t('logo_ink') }]} value={face.logo} onpick={(v) => (face.logo = v)} />
						{#if err('logo')}
							<span aria-live="polite" class="caption text-critical">{t('logo_low').replace('{min}', ratio(LOGO_MIN)).replace('{ratio}', ratio(logoRatio))}</span>
						{/if}
					</div>
					<div class="flex flex-col gap-2">
						<span id="texture-label" class="caption text-ink-muted">{t('f_texture')}</span>
						<Segmented name="face-texture" labelledby="texture-label" options={TEXTURES.map((v) => ({ v, label: t(`tex_${v}`) }))} value={face.texture} onpick={(v) => (face.texture = v)} />
					</div>
				</section>
			{:else if p.colour !== undefined}
				<section class="flex items-end gap-4">
					<span aria-hidden="true" class="size-16 shrink-0 border border-line {p.type === 'tag' ? 'rounded-full' : 'rounded-md'}" style="background:{isHex(p.colour) ? p.colour : 'transparent'}"></span>
					{@render colour('f_colour', p.colour, (v) => (p!.colour = v), 'colour')}
				</section>
			{/if}

			{@render bilingual('f_name', 'name')}
			{@render bilingual('f_material', 'material')}
			{@render bilingual('f_desc', 'desc', true)}

			<!-- Specs: one row per spec, label and value in both languages -->
			<fieldset class="flex flex-col gap-3">
				<legend class="caption mb-2 text-ink-muted">{t('f_specs')}</legend>
				{#each p.text.en.specs as _, i (i)}
					<div class="flex items-start gap-2 border-b border-line pb-3">
						<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
							{#each langs as l (l)}
								<div class="grid grid-cols-2 gap-2">
									<input bind:value={p.text[l].specs[i][0]} lang={l} aria-label="{t('f_label')} · {t(`lang_${l}`)}" placeholder={t('f_label')} class="{field} border-line-control font-normal" />
									<input bind:value={p.text[l].specs[i][1]} lang={l} aria-label="{t('f_value')} · {t(`lang_${l}`)}" placeholder={t('f_value')} class="{field} border-line-control" />
								</div>
							{/each}
						</div>
						<button type="button" onclick={() => removeSpec(i)} aria-label={t('remove_spec')} class="grid size-10 shrink-0 place-items-center rounded-sm text-ink-muted hover:bg-surface-sunken hover:text-critical">
							<HugeiconsIcon icon={Delete02Icon} size={18} strokeWidth={1.5} />
						</button>
					</div>
				{/each}
				{#if p.text.en.specs.length < MAX_SPECS}
					<button type="button" onclick={addSpec} class="label inline-flex h-9 w-fit items-center gap-2 rounded-sm px-2 text-brand-ink hover:bg-brand-tint">
						<HugeiconsIcon icon={PlusSignIcon} size={16} strokeWidth={1.5} />
						{t('add_spec')}
					</button>
				{/if}
			</fieldset>

			<label class="flex flex-col gap-1">
				<span class="caption text-ink-muted">{t('f_price')}</span>
				<span class="relative flex w-44 items-center">
					<span aria-hidden="true" class="label pointer-events-none absolute left-3 text-ink-muted">৳</span>
					<input
						type="number"
						inputmode="numeric"
						min="1"
						step="1"
						value={p.price || ''}
						oninput={(e) => (p!.price = e.currentTarget.valueAsNumber || 0)}
						aria-invalid={!!err('price')}
						class="{field} pl-7 tabular-nums {border('price')}"
					/>
				</span>
				{#if err('price')}<span class="caption text-critical">{message('price')}</span>{/if}
			</label>
		</form>

		<footer class="flex shrink-0 flex-wrap items-center gap-3 border-t border-line px-6 py-4">
			<button
				type="submit"
				form="product-form"
				class="label h-11 rounded-sm bg-brand px-5 text-on-brand transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-brand-hover active:scale-[0.98] {tried && !valid ? 'opacity-60' : ''}"
			>
				{t('save')}
			</button>
			{#if !isNew && product}
				{#if product.status === 'active'}
					<button type="button" onclick={() => (retire(product.id), panel?.close())} class="label h-11 rounded-sm border border-line-control px-5 text-ink-muted hover:bg-surface-sunken hover:text-ink">{t('retire')}</button>
				{:else}
					<button type="button" onclick={() => (restore(product.id), panel?.close())} class="label h-11 rounded-sm border border-line-control px-5 text-brand-ink hover:bg-brand-tint">{t('restore')}</button>
				{/if}
				{#if product.origin === 'new'}
					<button type="button" onclick={() => ask?.showModal()} class="label ml-auto h-11 rounded-sm px-4 text-critical hover:bg-surface-sunken">{t('delete')}</button>
				{/if}
			{/if}
		</footer>

		<dialog bind:this={ask} aria-labelledby="del-title" class="m-auto w-[360px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-6 text-ink backdrop:bg-art-matte/40">
			<h3 id="del-title" class="heading-sm text-ink">{t('confirm_delete').replace('{name}', nameOf(p))}</h3>
			<div class="mt-6 flex justify-end gap-3">
				<button type="button" onclick={() => ask?.close()} class="label h-10 rounded-sm px-4 text-ink-muted hover:bg-surface-sunken hover:text-ink">{t('go_back')}</button>
				<button
					type="button"
					onclick={() => {
						if (product) remove(product.id);
						ask?.close();
						panel?.close();
					}}
					class="label h-10 rounded-sm border border-critical px-4 text-critical hover:bg-surface-sunken">{t('delete')}</button
				>
			</div>
		</dialog>
	{/if}
</dialog>
