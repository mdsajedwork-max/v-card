<script lang="ts">
	// A section's second menu flush against the main sidebar, with the open page beside it (Settings,
	// Manage app). A tab row on phones, a sticky column from 860px.
	import type { Snippet } from 'svelte';
	import { changingPage, here } from '#lib/nav.svelte.js';
	import PageSkeleton from '#lib/PageSkeleton.svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import type { IconSvgElement } from '@hugeicons/svelte';
	import { t, type Key } from '#lib/i18n.svelte.js';

	let { label, items, children }: { label: Key; items: { href: string; label: Key; icon: IconSvgElement }[]; children: Snippet } = $props();
</script>

<!-- Cancel main's padding so the menu meets the sidebar edge -->
<div class="-mx-(--layout-gutter) -my-(--page-pad) flex min-h-[calc(100dvh-var(--layout-nav-h))] flex-col md:flex-row">
	<nav
		aria-label={t(label)}
		class="shrink-0 overflow-x-auto border-b border-line bg-ground-alt p-3 [scrollbar-width:none] md:sticky md:top-(--layout-nav-h) md:h-[calc(100dvh-var(--layout-nav-h))] md:w-56 md:border-r md:border-b-0"
	>
		<ul class="flex gap-1 md:flex-col">
			{#each items as d (d.href)}
				{@const on = here() === d.href}
				<li class="shrink-0">
					<a
						href={d.href}
						aria-current={on ? 'page' : undefined}
						class="label flex h-(--row-h) items-center gap-3 rounded-sm px-3 whitespace-nowrap transition-colors duration-(--dur-base) ease-(--ease-out) relative {on ? 'font-medium text-brand before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-pill before:bg-brand' : 'text-ink-muted hover:bg-surface-sunken hover:text-ink'}"
					>
						<HugeiconsIcon icon={d.icon} size={20} strokeWidth={on ? 2 : 1.5} />
						{t(d.label)}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
	<!-- The page fills the body; its content sits directly in it -->
	<div class="min-w-0 flex-1 px-(--layout-gutter)">
		{#if changingPage()}<PageSkeleton />{:else}{@render children()}{/if}
	</div>
</div>
