<script lang="ts">
	import Icon from '#lib/components/ui/Icon.svelte';
	import { ArrowDown01Icon } from '@hugeicons/core-free-icons';

	type Row = { title: string; desc: string; icon: any; href: string };
	let { label, rows, id }: { label: string; rows: Row[]; id: string } = $props();

	let open = $state(false);
	let root: HTMLElement;
	let trigger: HTMLButtonElement;
	let timer: ReturnType<typeof setTimeout>;

	function show() {
		clearTimeout(timer);
		open = true;
	}
	// 120ms grace so moving from trigger to panel doesn't close it
	function hide() {
		timer = setTimeout(() => (open = false), 120);
	}

	function onKey(e: KeyboardEvent) {
		if (open && e.key === 'Escape') {
			open = false;
			trigger.focus();
		}
	}
	function onDocClick(e: MouseEvent) {
		if (open && !root.contains(e.target as Node)) open = false;
	}
</script>

<svelte:window onkeydown={onKey} onclick={onDocClick} />

<div
	bind:this={root}
	class="relative"
	role="presentation"
	onpointerenter={(e) => e.pointerType === 'mouse' && show()}
	onpointerleave={(e) => e.pointerType === 'mouse' && hide()}
	onfocusout={(e) => !root.contains(e.relatedTarget as Node) && (open = false)}
>
	<button
		bind:this={trigger}
		type="button"
		aria-expanded={open}
		aria-controls={id}
		onclick={() => (open = !open)}
		class="label inline-flex h-10 items-center gap-1 rounded-sm px-3 text-ink transition-colors duration-(--dur-fast) hover:bg-surface-sunken"
	>
		{label}
		<span class="inline-flex transition-transform duration-(--dur-base) ease-(--ease-out) {open ? 'rotate-180' : ''}">
			<Icon icon={ArrowDown01Icon} size={16} />
		</span>
	</button>

	<div
		{id}
		class="panel absolute top-full left-0 z-30 mt-2 w-[340px] rounded-md border border-line bg-surface-card p-2 shadow-float
			{open ? 'is-open' : ''}"
		inert={!open}
	>
		<ul>
			{#each rows as r}
				<li>
					<a
						href={r.href}
						onclick={() => (open = false)}
						class="row flex items-start gap-3 rounded-sm p-3 transition-colors duration-(--dur-fast) hover:bg-brand-tint"
					>
						<span class="tile grid size-10 shrink-0 place-items-center rounded-sm border border-line text-brand-ink">
							<Icon icon={r.icon} size={20} />
						</span>
						<span>
							<span class="label block text-ink">{r.title}</span>
							<span class="body-sm block text-ink-muted">{r.desc}</span>
						</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</div>

<style>
	.panel {
		opacity: 0;
		transform: translateY(6px);
		visibility: hidden;
		transition:
			opacity var(--dur-base) var(--ease-out),
			transform var(--dur-base) var(--ease-out),
			visibility 0s linear var(--dur-base);
	}
	.panel.is-open {
		opacity: 1;
		transform: none;
		visibility: visible;
		transition-delay: 0s;
	}
	.tile {
		transition:
			transform var(--dur-base) var(--ease-spring),
			background-color var(--dur-fast),
			border-color var(--dur-fast);
	}
	.row:hover .tile {
		transform: scale(1.06);
		border-color: var(--brand);
		background: var(--surface-card);
	}
</style>
