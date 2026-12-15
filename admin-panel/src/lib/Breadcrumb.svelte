<script lang="ts">
	// Breadcrumb from the route: each path prefix that is a menu entry becomes a crumb with that entry's
	// name and icon; the last crumb is the current page. Follows the page being opened, like the menus.
	import { here } from '#lib/nav.svelte.js';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { bottom, items } from '#lib/Sidebar.svelte';
	import { SUB } from '#lib/sections.ts';

	// Every menu entry, main and sub, by path: its name and icon
	const entries = new Map([...items, ...bottom, ...Object.values(SUB).flat()].map((s) => [s.href, s]));

	const crumbs = $derived.by(() => {
		const parts = here().split('/').filter(Boolean);
		return parts
			.map((_, i) => '/' + parts.slice(0, i + 1).join('/'))
			.filter((href) => entries.has(href))
			.map((href) => ({ href, label: t(entries.get(href)!.label), icon: entries.get(href)!.icon }));
	});
</script>

{#if crumbs.length}
	<nav aria-label={t('nav_breadcrumb')} class="min-w-0">
		<ol class="label flex items-center gap-2">
			{#each crumbs as c, i (c.href)}
				<li class="flex items-center gap-2">
					{#if i}<span aria-hidden="true" class="text-ink-subtle">/</span>{/if}
					{#if i === crumbs.length - 1}
						<span aria-current="page" class="flex min-w-0 items-center gap-2 text-ink">
							{#if c.icon}<HugeiconsIcon icon={c.icon} size={18} strokeWidth={1.5} class="shrink-0" />{/if}
							<span class="truncate">{c.label}</span>
						</span>
					{:else}
						<a href={c.href} class="flex min-w-0 items-center gap-2 rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
							{#if c.icon}<HugeiconsIcon icon={c.icon} size={18} strokeWidth={1.5} class="shrink-0" />{/if}
							<span class="truncate">{c.label}</span>
						</a>
					{/if}
				</li>
			{/each}
		</ol>
	</nav>
{/if}
