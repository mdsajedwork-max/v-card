<script lang="ts">
	// Bar chart in plain HTML/CSS: one button per bar, so hover, focus and arrow keys read a value out.
	// Only one bar is in the tab order (roving tabindex); the readout line shows the chosen bar, and holds the
	// chart summary for screen readers only.
	let { bars, alt, fmt }: { bars: { label: string; value: number }[]; alt: string; fmt: (n: number) => string } = $props();

	let sel = $state(-1);
	let els: HTMLButtonElement[] = $state([]);
	const max = $derived(Math.max(1, ...bars.map((b) => b.value)));
	const focusAt = $derived(sel >= 0 && sel < bars.length ? sel : bars.length - 1);
	const ticks = $derived([...new Set([0, Math.floor((bars.length - 1) / 2), bars.length - 1])]);

	// A new range resets the readout
	$effect(() => {
		bars;
		sel = -1;
	});

	function key(e: KeyboardEvent, i: number) {
		const next = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: bars.length - 1 }[e.key];
		if (next === undefined) return;
		e.preventDefault();
		sel = Math.max(0, Math.min(bars.length - 1, next));
		els[sel]?.focus();
	}
</script>

<div class="flex flex-col gap-6">
	<p aria-live="polite" class="body-sm min-h-5 text-ink-muted">
		{#if sel >= 0 && bars[sel]}<span class="text-ink">{bars[sel].label}</span> · <span class="tabular-nums">{fmt(bars[sel].value)}</span>{:else}<span class="sr-only">{alt}</span>{/if}
	</p>
	<div class="relative flex h-56 items-end gap-px border-b border-line" onpointerleave={() => (sel = -1)} role="presentation">
		<!-- Quarter gridlines and the top value -->
		{#each [0.25, 0.5, 0.75, 1] as g (g)}
			<span aria-hidden="true" class="pointer-events-none absolute inset-x-0 border-t border-dashed border-line" style="bottom: {g * 100}%"></span>
		{/each}
		<span aria-hidden="true" class="caption pointer-events-none absolute -top-5 right-0 text-ink-subtle tabular-nums">{fmt(max)}</span>
		{#each bars as b, i (i)}
			<button
				bind:this={els[i]}
				type="button"
				tabindex={i === focusAt ? 0 : -1}
				aria-label="{b.label}: {fmt(b.value)}"
				onpointerenter={() => (sel = i)}
				onfocus={() => (sel = i)}
				onkeydown={(e) => key(e, i)}
				class="group relative flex h-full min-w-0 flex-1 cursor-default items-end focus-visible:outline-offset-0"
			>
				<!-- Full-height bar scaled from the baseline, so a new range grows bars instead of reflowing them -->
				<span
					class="block h-full w-full origin-bottom rounded-t-sm transition-[transform,background-color] duration-(--dur-slow) ease-(--ease-out) {sel === i ? 'bg-brand' : 'bg-ink-subtle/35'}"
					style="transform: scaleY({Math.max(0.01, b.value / max)})"
				></span>
			</button>
		{/each}
	</div>
	<div aria-hidden="true" class="caption relative h-4 text-ink-subtle">
		{#each ticks as i (i)}
			<span
				class="absolute top-0 whitespace-nowrap"
				style={i === 0 ? 'left: 0' : i === bars.length - 1 ? 'right: 0' : `left: ${((i + 0.5) / bars.length) * 100}%; transform: translateX(-50%)`}
			>{bars[i]?.label}</span>
		{/each}
	</div>
</div>
