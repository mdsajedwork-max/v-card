<script lang="ts">
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { labelOf, type Box, type Kind } from './flow';
	import { ARROW, HANDOVER, outline, paint } from './shapes';
	import { project } from './project.svelte';

	// Right panel for the node selected on the map: what it is, and buttons that open it in the preview
	let { box, onopen }: { box: Box | null; onopen: (url: string) => void } = $props();

	const withMock = (page: string, m?: string) => (m ? `${page}${page.includes('?') ? '&' : '?'}mock=${encodeURIComponent(m)}` : page);
	const first = $derived(box?.mocks.includes('default') ? 'default' : box?.mocks[0]);
	const flow = $derived(box && project.file.flows.find((f) => f.nodes.some((n) => n.id === box.id)));
	const label = (id: string) => {
		const n = flow?.nodes.find((n) => n.id === id);
		return n ? labelOf(n) : id;
	};
	const branches = $derived(flow?.edges.filter(([from]) => from === box?.id) ?? []);

	// Legend: drawn with the map's own outlines and paint, so the key always matches
	type State = { broken?: boolean; current?: boolean; selected?: boolean };
	const SHAPES: [Kind, string, string, State?][] = [
		['root', t('key_root'), t('key_root_text')],
		['flow', t('key_flow'), t('key_flow_text')],
		['menu', t('key_menu'), t('key_menu_text')],
		['section', t('key_section'), t('key_section_text')],
		['panel', t('key_panel'), t('key_panel_text')],
		['action', t('key_action'), t('key_action_text')],
		['system', t('key_system'), t('key_system_text')],
		['decision', t('key_decision'), t('key_decision_text')],
		['result', t('key_result'), t('key_result_text')],
		['orphan', t('key_orphan'), t('key_orphan_text')],
		['menu', t('key_broken'), t('key_broken_text'), { broken: true }],
		['menu', t('key_current'), t('key_current_text'), { current: true }],
		['menu', t('key_selected'), t('key_selected_text'), { selected: true }]
	];
	const KIND_NAME: Record<Kind, string> = {
		menu: t('key_menu'),
		section: t('key_section'),
		panel: t('key_panel'),
		action: t('key_action'),
		system: t('key_system'),
		decision: t('key_decision'),
		result: t('key_result'),
		root: t('key_root'),
		flow: t('key_flow'),
		orphan: t('key_orphan')
	};
	const LINES: [string, string | undefined, string, string][] = [
		[ARROW, undefined, t('key_arrow'), t('key_arrow_text')],
		[HANDOVER, '5 4', t('key_handover'), t('key_handover_text')]
	];
</script>

<aside class="flex w-[300px] shrink-0 flex-col gap-6 overflow-y-auto border-l border-line p-6" aria-label={t('map_panel')}>
	{#if !box}
		<p class="text-ink-muted">{t('map_node_empty')}</p>
	{:else}
		<section class="flex flex-col gap-1">
			<h2 class="caption text-ink-muted">{flow?.title ?? t('map_unmapped')} · {KIND_NAME[box.kind]}</h2>
			<p class="text-lg leading-7 font-medium">{box.label}</p>
			{#if box.page}<code class="caption break-all text-ink-subtle">{box.page}</code>{/if}
		</section>

		{#if box.broken}
			<p class="caption text-critical">{t('map_broken')}</p>
		{:else if box.page}
			<button type="button" class="vc-btn vc-btn--secondary w-full" onclick={() => onopen(withMock(box.page!, first))}>
				{t('map_open')}
				<HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={1.5} />
			</button>
		{/if}

		{#if box.mocks.length && !box.broken}
			<section class="flex flex-col gap-2">
				<h3 class="caption text-ink-muted">{t('map_states')}</h3>
				<ul class="flex flex-col gap-1">
					{#each box.mocks as m (m)}
						<li>
							<button
								type="button"
								onclick={() => onopen(withMock(box.page!, m))}
								class="label flex h-10 w-full items-center justify-between rounded-sm px-3 text-ink-muted transition-colors hover:bg-brand-tint hover:text-brand-ink"
							>
								{m}
								<HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.5} />
							</button>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		{#if branches.length}
			<section class="flex flex-col gap-2">
				<h3 class="caption text-ink-muted">{t('map_branches')}</h3>
				<ul class="flex flex-col gap-1">
					{#each branches as [, to, lbl], i (i)}
						<li class="label flex items-center gap-2">
							{#if lbl}<span class="caption rounded-pill border border-line px-2 py-0.5 text-ink-muted">{lbl}</span>{/if}
							<span class="truncate">{label(to)}</span>
						</li>
					{/each}
				</ul>
			</section>
		{/if}
	{/if}

	<details class="mt-auto border-t border-line pt-4" open={!box}>
		<summary class="caption cursor-pointer text-ink-muted hover:text-ink">{t('key_title')}</summary>
		<ul class="mt-3 flex flex-col gap-3">
			{#each SHAPES as [kind, name, text, state] (name)}
				{@const p = paint(kind, state)}
				<li class="flex items-start gap-3">
					<svg class="shrink-0" width="40" height="24" aria-hidden="true">
						<path d={outline(kind, 40, 24)} fill={p.fill} stroke={p.stroke} stroke-width={Math.min(p.width, 2.5)} stroke-dasharray={p.dash} />
					</svg>
					<span class="min-w-0"><span class="label block">{name}</span><span class="caption block text-ink-muted">{text}</span></span>
				</li>
			{/each}
			{#each LINES as [color, dash, name, text] (name)}
				<li class="flex items-start gap-3">
					<svg class="mt-1.5 shrink-0" width="40" height="12" aria-hidden="true">
						<path d="M2,6 H32" stroke={color} stroke-width="1.5" stroke-dasharray={dash} />
						<path d="M31,2 L39,6 L31,10 z" fill={color} />
					</svg>
					<span class="min-w-0"><span class="label block">{name}</span><span class="caption block text-ink-muted">{text}</span></span>
				</li>
			{/each}
			<li class="flex items-start gap-3">
				<svg class="shrink-0" width="40" height="18" aria-hidden="true">
					<path d="M2,3 C38,3 38,15 10,15" fill="none" stroke={ARROW} stroke-width="1.5" />
					<path d="M10,11 L2,15 L10,19 z" fill={ARROW} />
				</svg>
				<span class="min-w-0"><span class="label block">{t('key_return')}</span><span class="caption block text-ink-muted">{t('key_return_text')}</span></span>
			</li>
			<li class="flex items-start gap-3">
				<span class="grid w-10 shrink-0 place-items-center"><span class="caption grid size-[18px] place-items-center rounded-full border border-line-control text-ink-muted">-</span></span>
				<span class="min-w-0"><span class="label block">{t('key_fold')}</span><span class="caption block text-ink-muted">{t('key_fold_text')}</span></span>
			</li>
			<li class="flex items-start gap-3">
				<span class="caption mt-0.5 w-10 shrink-0 text-center text-ink-muted">drag</span>
				<span class="min-w-0"><span class="label block">{t('key_zoom')}</span><span class="caption block text-ink-muted">{t('key_zoom_text')}</span></span>
			</li>
			<li class="flex items-start gap-3">
				<span class="caption mt-0.5 w-10 shrink-0 rounded-sm bg-ground-alt text-center text-ink-muted">yes</span>
				<span class="min-w-0"><span class="label block">{t('key_label')}</span><span class="caption block text-ink-muted">{t('key_label_text')}</span></span>
			</li>
		</ul>
	</details>
</aside>
