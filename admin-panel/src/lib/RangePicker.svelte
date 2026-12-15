<script lang="ts">
	// The range control shared by Dashboard and Orders: presets on the segmented control; Custom adds two
	// dates (never before the sample data or after today, and in order). The page keeps it in the address.
	import { fly } from 'svelte/transition';
	import { t } from '#lib/i18n.svelte.js';
	import { presetRange, PRESETS, START, type Preset, type Range } from '#lib/analytics.ts';
	import Segmented from '#lib/Segmented.svelte';

	let { name, range, today, onchange }: { name: string; range: Range; today: string; onchange: (r: Range) => void } = $props();

	const setRange = (r: Range) => onchange(r);
	const pick = (v: Preset) => onchange(v === 'custom' ? { preset: 'custom', from: range.from, to: range.to } : presetRange(v, today));
	const presets = $derived([...PRESETS, 'custom' as const].map((v) => ({ v, label: t(`range_${v}`) })));
	const motion = () => (document.documentElement.classList.contains('reduced') ? 0 : 1);
</script>

<div class="flex flex-col gap-3 lg:items-end">
	<Segmented {name} label={t('range')} options={presets} value={range.preset} onpick={pick} />
	{#if range.preset === 'custom'}
		<div in:fly={{ y: -6, duration: 200 * motion() }} class="flex flex-wrap items-center gap-3">
			<label class="body-sm flex items-center gap-2 text-ink-muted">
				{t('range_from')}
				<input
					type="date"
					min={START}
					max={range.to}
					value={range.from}
					onchange={(e) => setRange({ preset: 'custom', from: e.currentTarget.value, to: range.to })}
					class="label h-9 rounded-sm border border-line-control bg-surface-card px-3 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-ink-muted"
				/>
			</label>
			<label class="body-sm flex items-center gap-2 text-ink-muted">
				{t('range_to')}
				<input
					type="date"
					min={range.from}
					max={today}
					value={range.to}
					onchange={(e) => setRange({ preset: 'custom', from: range.from, to: e.currentTarget.value })}
					class="label h-9 rounded-sm border border-line-control bg-surface-card px-3 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-ink-muted"
				/>
			</label>
		</div>
	{/if}
</div>
