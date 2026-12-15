<script lang="ts">
	import { tick } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { MinusSignIcon, PlusSignIcon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { layout, matches, type Box } from './flow';
	import { ARROW, HANDOVER, inset, outline, paint } from './shapes';
	import { project } from './project.svelte';

	// Full-canvas mind map. Clicking a node only selects it; MapNode.svelte on the right offers "Open page".
	let { current, picked, onpick }: { current: string; picked: string | null; onpick: (b: Box | null) => void } = $props();

	const folded = new SvelteSet<string>();
	const map = $derived(layout(project.file, project.routes, folded, { root: t('map_root'), unmapped: t('map_unmapped') }));

	const flip = (key: string) => (folded.has(key) ? folded.delete(key) : folded.add(key));
	const here = (b: Box) => !!b.page && !b.page.includes('[') && matches(b.page.split('?')[0], current);

	// Zoom: mouse wheel or pinch zooms around the pointer; buttons step, reset and fit
	const MIN = 0.2;
	const MAX = 2;
	let z = $state(1);
	let scroller = $state<HTMLDivElement>();
	const clampZ = (n: number) => Math.min(MAX, Math.max(MIN, n));

	async function zoomTo(n: number, px = (scroller?.clientWidth ?? 0) / 2, py = (scroller?.clientHeight ?? 0) / 2) {
		const el = scroller;
		if (!el) return;
		const [cx, cy] = [(el.scrollLeft + px) / z, (el.scrollTop + py) / z];
		z = clampZ(n);
		await tick();
		el.scrollLeft = cx * z - px;
		el.scrollTop = cy * z - py;
	}
	const fit = () => scroller && (z = clampZ(Math.min(1, (scroller.clientWidth - 64) / map.w, (scroller.clientHeight - 64) / map.h)));

	$effect(() => {
		const el = scroller;
		if (!el) return;
		// Mouse wheel zooms (pan is drag); Shift + wheel keeps scrolling sideways
		const wheel = (e: WheelEvent) => {
			if (e.shiftKey) return;
			e.preventDefault();
			const r = el.getBoundingClientRect();
			zoomTo(z * Math.exp(-e.deltaY * 0.002), e.clientX - r.left, e.clientY - r.top);
		};
		el.addEventListener('wheel', wheel, { passive: false });
		return () => el.removeEventListener('wheel', wheel);
	});

	let fitted = false;
	$effect(() => {
		if (fitted || !scroller || !map.boxes.length) return;
		fitted = true;
		fit();
	});

	// Drag empty canvas to pan; a press without movement clears the selection
	let pan = $state<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);
	function down(e: PointerEvent & { currentTarget: HTMLElement }) {
		if (e.button !== 0 || (e.target as Element).closest('button')) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		pan = { x: e.clientX, y: e.clientY, left: e.currentTarget.scrollLeft, top: e.currentTarget.scrollTop, moved: false };
	}
	function move(e: PointerEvent & { currentTarget: HTMLElement }) {
		if (!pan) return;
		const [dx, dy] = [e.clientX - pan.x, e.clientY - pan.y];
		if (Math.abs(dx) + Math.abs(dy) > 3) pan.moved = true;
		e.currentTarget.scrollLeft = pan.left - dx;
		e.currentTarget.scrollTop = pan.top - dy;
	}
	function up() {
		if (pan && !pan.moved) onpick(null);
		pan = null;
	}

	const caption = (b: Box) =>
		b.broken ? t('map_broken') : b.kind === 'orphan' ? t('map_orphan') : b.kind === 'flow' ? `${b.mocks[0]} ${t('map_pages')}` : b.start ? `${t('map_start')} · ${b.page}` : b.page;
	const ctl = 'grid size-9 place-items-center rounded-sm text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink';
</script>

<div class="relative min-h-0 flex-1">
	<div
		bind:this={scroller}
		role="presentation"
		class="absolute inset-0 touch-none overflow-auto bg-ground-alt select-none {pan?.moved ? 'cursor-grabbing' : 'cursor-grab'}"
		style="background-image: radial-gradient(var(--line) 1px, transparent 1px); background-size: 16px 16px"
		onpointerdown={down}
		onpointermove={move}
		onpointerup={up}
		onpointercancel={up}
	>
		{#if !map.boxes.length}
			<p class="p-8 text-ink-muted">{t('map_empty')}</p>
		{:else}
			<div class="flex min-h-full min-w-full p-8">
				<div class="relative m-auto shrink-0" style:width="{map.w * z}px" style:height="{map.h * z}px">
					<div class="absolute top-0 left-0 origin-top-left" style:width="{map.w}px" style:height="{map.h}px" style:transform="scale({z})">
						<svg class="pointer-events-none absolute inset-0" width={map.w} height={map.h} aria-hidden="true">
							<defs>
								{#each [['map-arrow', ARROW], ['map-handover', HANDOVER]] as [id, fill] (id)}
									<marker {id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
										<path d="M0,0 L8,4 L0,8 z" {fill} />
									</marker>
								{/each}
							</defs>
							{#each map.links as l (l.key)}
								<path
									d={l.d}
									fill="none"
									stroke={l.handover ? HANDOVER : ARROW}
									stroke-width="1.5"
									stroke-dasharray={l.handover ? '5 4' : undefined}
									marker-end="url(#{l.handover ? 'map-handover' : 'map-arrow'})"
								/>
							{/each}
						</svg>
						{#each map.links as l (l.key)}
							{#if l.label}
								<span
									class="caption pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-sm bg-ground-alt px-1 text-ink-muted"
									style:left="{l.lx}px"
									style:top="{l.ly}px">{l.label}</span
								>
							{/if}
						{/each}

						{#each map.boxes as b (b.key)}
							{@const p = paint(b.kind, { broken: b.broken, current: here(b), selected: picked === b.key })}
							<button
								type="button"
								aria-pressed={picked === b.key}
								onclick={() => onpick(b)}
								class="group absolute flex cursor-pointer flex-col items-center justify-center text-center {inset(b.kind)}"
								style:left="{b.x}px"
								style:top="{b.y}px"
								style:width="{b.w}px"
								style:height="{b.h}px"
								style:color={b.broken ? 'var(--critical)' : p.text}
							>
								<svg class="absolute inset-0 transition-[filter] group-hover:brightness-95" width={b.w} height={b.h} aria-hidden="true">
									<path d={outline(b.kind, b.w, b.h)} fill={p.fill} stroke={p.stroke} stroke-width={p.width} stroke-dasharray={p.dash} />
								</svg>
								<span class="relative max-w-full {b.kind === 'root' ? 'text-base leading-5 font-medium' : 'label truncate'}">{b.label}</span>
								{#if b.page || b.kind === 'flow' || b.kind === 'orphan'}
									<span class="caption relative max-w-full truncate opacity-75">{caption(b)}</span>
								{/if}
							</button>
							{#if b.kids}
								<button
									type="button"
									aria-label={b.folded ? t('map_expand') : t('map_collapse')}
									aria-expanded={!b.folded}
									onclick={() => flip(b.key)}
									class="absolute grid size-[18px] cursor-pointer place-items-center rounded-full border border-line-control bg-ground text-ink-muted hover:border-ink hover:text-ink"
									style:left="{b.x + b.w - 9}px"
									style:top="{b.y + b.h / 2 - 9}px"
								>
									<HugeiconsIcon icon={b.folded ? PlusSignIcon : MinusSignIcon} size={12} strokeWidth={2} />
								</button>
							{/if}
						{/each}
					</div>
				</div>
			</div>
		{/if}
	</div>

	<div class="absolute right-4 bottom-4 flex items-center gap-0.5 rounded-sm border border-line bg-ground p-0.5 shadow-sm">
		<button type="button" aria-label={t('map_zoom_out')} class={ctl} onclick={() => zoomTo(z / 1.2)}>
			<HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={1.5} />
		</button>
		<button type="button" aria-label={t('map_zoom_reset')} class="caption h-9 w-12 rounded-sm tabular-nums text-ink-muted hover:bg-surface-sunken hover:text-ink" onclick={() => zoomTo(1)}>
			{Math.round(z * 100)}%
		</button>
		<button type="button" aria-label={t('map_zoom_in')} class={ctl} onclick={() => zoomTo(z * 1.2)}>
			<HugeiconsIcon icon={PlusSignIcon} size={16} strokeWidth={1.5} />
		</button>
		<button type="button" class="label h-9 rounded-sm px-3 text-ink-muted hover:bg-surface-sunken hover:text-ink" onclick={fit}>{t('sim_fit')}</button>
	</div>
</div>
