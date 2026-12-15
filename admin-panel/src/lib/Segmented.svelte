<script lang="ts" generics="V extends string">
	// Segmented control (design system): native radios (arrow keys for free) under one brand-tint thumb that
	// slides to the hovered item, then back to the selected one. The selected label is brand-ink.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import type { IconSvgElement } from '@hugeicons/svelte';

	let {
		name,
		options,
		value,
		onpick,
		label,
		labelledby,
		describedby
	}: {
		name: string;
		options: { v: V; label: string; icon?: IconSvgElement }[];
		value: V;
		onpick: (v: V) => void;
		label?: string;
		labelledby?: string;
		describedby?: string;
	} = $props();

	let box = $state<HTMLElement>();
	let thumb = $state({ x: 0, w: 0 });
	let ready = $state(false);

	function place(el: HTMLElement | null | undefined) {
		if (el) thumb = { x: el.offsetLeft, w: el.offsetWidth };
	}
	const selected = () => box?.querySelector<HTMLElement>('label:has(:checked)');

	// Follow the selection and any size change (language, text size, density); no slide on first placement
	$effect(() => {
		value;
		place(selected());
		if (!box) return;
		const ro = new ResizeObserver(() => place(selected()));
		ro.observe(box);
		requestAnimationFrame(() => (ready = true));
		return () => ro.disconnect();
	});
</script>

<div
	role="radiogroup"
	aria-label={label}
	aria-labelledby={labelledby}
	aria-describedby={describedby}
	class="max-w-full shrink-0 overflow-x-auto rounded-sm border border-line bg-surface-card p-0.5 [scrollbar-width:none]"
>
<!-- Pointer tracking lives on this wrapper; the radios stay the only focus targets -->
<div bind:this={box} role="presentation" onpointerleave={() => place(selected())} class="relative flex gap-0.5">
	<span
		aria-hidden="true"
		class="absolute inset-y-0 left-0 rounded-sm bg-brand-tint {ready ? 'transition-[transform,width] duration-(--dur-slow) ease-(--ease-out)' : ''}"
		style="width: {thumb.w}px; transform: translateX({thumb.x}px)"
	></span>
	{#each options as o (o.v)}
		<label
			onpointerenter={(e) => place(e.currentTarget)}
			class="label relative flex h-9 flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm px-3 whitespace-nowrap text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)"
		>
			<input type="radio" class="sr-only" {name} value={o.v} checked={value === o.v} onchange={() => onpick(o.v)} />
			{#if o.icon}<HugeiconsIcon icon={o.icon} size={18} strokeWidth={1.5} />{/if}
			{o.label}
		</label>
	{/each}
</div>
</div>
