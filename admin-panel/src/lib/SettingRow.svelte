<script lang="ts">
	// A setting row inside a SettingGroup card: name and hint on the left, the control on the right (stacked on
	// phones).
	// The name and hint carry ids (`<id>-label`, `<id>-hint`) so a control can point at them.
	import type { Snippet } from 'svelte';

	let { id, name, hint = '', children }: { id: string; name: string; hint?: string; children: Snippet } = $props();
</script>

<div class="flex flex-col gap-3 border-t border-line px-5 py-(--row-pad) first:border-t-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
	<div class="flex min-w-0 flex-col">
		<span id="{id}-label" class="label text-ink">{name}</span>
		{#if hint}<span id="{id}-hint" class="body-sm text-ink-muted">{hint}</span>{/if}
	</div>
	<div class="flex min-w-0 shrink-0 flex-col gap-1 sm:items-end">{@render children()}</div>
</div>
