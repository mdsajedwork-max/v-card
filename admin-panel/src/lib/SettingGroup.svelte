<script lang="ts">
	// A settings group, the shape every Settings page is built from: the group's name (and an optional short
	// line and action) on the left, its settings in a hairline card on the right; stacked on narrow screens.
	// Rows inside are SettingRow; `pad` gives a padded body for forms, lists and tables instead.
	import type { Snippet } from 'svelte';

	let { id, title, desc = '', pad = false, action, children }: { id: string; title: string; desc?: string; pad?: boolean; action?: Snippet; children: Snippet } =
		$props();
</script>

<section aria-labelledby="{id}-title" class="grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
	<div class="flex flex-col gap-1 lg:pt-4">
		<h2 id="{id}-title" class="heading-sm text-ink">{title}</h2>
		{#if desc}<p id="{id}-desc" class="body-sm text-ink-muted">{desc}</p>{/if}
		{#if action}<div class="mt-3">{@render action()}</div>{/if}
	</div>
	<div class="min-w-0 rounded-md border border-line bg-surface-card {pad ? 'p-5' : ''}">{@render children()}</div>
</section>
