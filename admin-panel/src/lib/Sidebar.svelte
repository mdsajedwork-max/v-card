<script lang="ts" module>
	// The main sections, shared with the breadcrumb so both show the same icons
	import { DashboardSquare01Icon, Message01Icon, PackageIcon, Wallet01Icon, Settings01Icon, ShoppingBasket01Icon } from '@hugeicons/core-free-icons';
	import type { Key } from '#lib/i18n.svelte.js';

	export const items: { href: string; label: Key; icon: typeof DashboardSquare01Icon }[] = [
		{ href: '/dashboard', label: 'dashboard', icon: DashboardSquare01Icon },
		{ href: '/products', label: 'products', icon: ShoppingBasket01Icon },
		{ href: '/feed', label: 'feed', icon: Message01Icon },
		{ href: '/orders', label: 'orders', icon: PackageIcon },
		{ href: '/finance', label: 'finance', icon: Wallet01Icon }
	];
	export const bottom: typeof items = [{ href: '/settings', label: 'settings', icon: Settings01Icon }];
</script>

<script lang="ts">
	// Sidebar menu: pages at the top, Settings pinned to the bottom. Used in the desktop aside and in the phone drawer.
	// In the aside (.rail) a collapsed sidebar hides the labels visually (app.css); title gives the hover tooltip.
	import { here } from '#lib/nav.svelte.js';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { canSee } from '#lib/settings.ts';
	import { team } from '#lib/settings.svelte.js';

	let { onselect }: { onselect?: () => void } = $props();

</script>

{#snippet list(group: typeof items, cls = '')}
	<ul class="flex flex-col gap-1 {cls}">
		{#each group as d (d.href)}
			{@const on = here() === d.href || here().startsWith(d.href + '/')}
			<li>
				<a
					href={d.href}
					onclick={onselect}
					title={t(d.label)}
					aria-current={on ? 'page' : undefined}
					class="label flex h-(--row-h) items-center gap-3 rounded-sm px-3 transition-colors duration-(--dur-base) ease-(--ease-out) relative {on ? 'font-medium text-brand before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-pill before:bg-brand' : 'text-ink-muted hover:bg-surface-sunken hover:text-ink'}"
				>
					<HugeiconsIcon icon={d.icon} size={20} strokeWidth={on ? 2 : 1.5} class="shrink-0" />
					<span class="rail-label truncate">{t(d.label)}</span>
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<nav aria-label={t('nav_main')} class="flex h-full min-h-0 flex-1 flex-col p-3">
	<!-- A role preview shows only the sections that role can open -->
	{@render list(items.filter((d) => canSee(team.preview, d.href)))}
	{@render list(bottom.filter((d) => canSee(team.preview, d.href)), 'mt-auto border-t border-line pt-3')}
</nav>
