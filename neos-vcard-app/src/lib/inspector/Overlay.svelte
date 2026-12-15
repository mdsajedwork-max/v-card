<script lang="ts">
	import { distances, rectOf, round, type Rect, type Sides } from './read';
	import { t } from '#lib/i18n.svelte.js';

	// Drawn by the shell over the scaled frame; rects are preview CSS px, so positions multiply by scale
	// while labels keep the real numbers. tick re-reads geometry after scroll, resize or zoom.
	let {
		scale,
		hovered,
		selected,
		tick,
		pins = [],
		onpin
	}: {
		scale: number;
		hovered: Element | null;
		selected: Element | null;
		tick: number;
		pins?: { n: number; el: Element }[];
		onpin?: (el: Element) => void;
	} = $props();

	const geo = $derived.by(() => {
		void tick;
		const sel = selected && rectOf(selected);
		const hov = hovered && hovered !== selected ? rectOf(hovered) : null;
		const cs = selected && selected.ownerDocument.defaultView!.getComputedStyle(selected);
		const four = (p: string) => ['top', 'right', 'bottom', 'left'].map((d) => Math.max(0, parseFloat(cs!.getPropertyValue(p.replace('*', d))) || 0)) as Sides;
		return {
			sel,
			hov,
			margin: cs ? four('margin-*') : null,
			padding: cs ? four('padding-*') : null,
			lines: sel && hov ? distances(sel, hov) : []
		};
	});

	const box = (r: Rect, grow: Sides = [0, 0, 0, 0]) =>
		`left:${(r.x - grow[3]) * scale}px;top:${(r.y - grow[0]) * scale}px;width:${(r.w + grow[1] + grow[3]) * scale}px;height:${(r.h + grow[0] + grow[2]) * scale}px`;
	const widths = (s: Sides) => s.map((n) => `${n * scale}px`).join(' ');
	const size = (r: Rect) => `${round(r.w)} x ${round(r.h)}`;
	// Note pins sit on the top-left corner of each noted element
	const spots = $derived.by(() => {
		void tick;
		return pins.map((p) => ({ ...p, r: rectOf(p.el) }));
	});
</script>

<div class="pointer-events-none absolute inset-0 overflow-hidden rounded-lg" aria-hidden="true">
	{#if geo.sel && geo.margin && geo.padding}
		<!-- Margin and padding drawn as coloured borders around the element's box -->
		<div
			class="absolute border-solid"
			style="{box(geo.sel, geo.margin)};border-width:{widths(geo.margin)};border-color:color-mix(in srgb, var(--art-sun) 35%, transparent)"
		></div>
		<div
			class="absolute border-solid"
			style="{box(geo.sel)};border-width:{widths(geo.padding)};border-color:color-mix(in srgb, var(--positive) 25%, transparent)"
		></div>
		<div class="absolute outline-1 -outline-offset-1 outline-brand" style={box(geo.sel)}></div>
	{/if}

	{#if geo.hov && hovered}
		<div class="absolute outline-1 -outline-offset-1 outline-ink-muted outline-dashed" style={box(geo.hov)}></div>
		{#if !geo.lines.length}
			<span
				class="caption absolute rounded-sm bg-ink px-1 whitespace-nowrap text-ground tabular-nums"
				style:left="{geo.hov.x * scale}px"
				style:top="{Math.max(0, geo.hov.y * scale - 18)}px"
			>
				{hovered.tagName.toLowerCase()} {size(geo.hov)}
			</span>
		{/if}
	{/if}

	{#each geo.lines as l, i (i)}
		{@const flat = l.y1 === l.y2}
		<div
			class="absolute bg-critical"
			style:left="{Math.min(l.x1, l.x2) * scale}px"
			style:top="{Math.min(l.y1, l.y2) * scale}px"
			style:width={flat ? `${Math.abs(l.x2 - l.x1) * scale}px` : '1px'}
			style:height={flat ? '1px' : `${Math.abs(l.y2 - l.y1) * scale}px`}
		></div>
		<span
			class="caption absolute -translate-1/2 rounded-sm bg-ink px-1 text-ground tabular-nums"
			style:left="{((l.x1 + l.x2) / 2) * scale}px"
			style:top="{((l.y1 + l.y2) / 2) * scale}px">{l.value}</span
		>
	{/each}
</div>

<!-- Outside the aria-hidden layer: pins are real buttons -->
<div class="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
	{#each spots as p (p.n)}
		<button
			type="button"
			aria-label="{t('notes_pin')} {p.n}"
			onclick={() => onpin?.(p.el)}
			class="caption pointer-events-auto absolute grid size-5 -translate-1/2 place-items-center rounded-full bg-brand-ink text-ground tabular-nums shadow-sm ring-2 ring-ground"
			style:left="{p.r.x * scale}px"
			style:top="{p.r.y * scale}px">{p.n}</button
		>
	{/each}
</div>
