<script lang="ts">
	// App top bar: logo home link left; from 760px the main destinations as links on the right (phones
	// use BottomNav); the Settings gear and the Notifications bell at the far right at every width (on phones on the Shop tab, My orders and the cart instead).
	import { navigating, page } from '$app/state';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { DeliveryTruck01Icon, Settings02Icon } from '@hugeicons/core-free-icons';
	import CartButton from '#lib/CartButton.svelte';
	import Logo from '#lib/Logo.svelte';
	import Notifications from '#lib/Notifications.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { ui } from '#lib/ui.svelte.js';
	import { isActive, nav } from '#lib/nav.js';

	const SETTINGS = '/preview/me/settings';
	const onSettings = $derived(isActive(SETTINGS, page.url.pathname));

	// Hidden under 760px while the profile preview is open (it is a full-screen stranger's view on phones)
	let { hideOnPhone = false }: { hideOnPhone?: boolean } = $props();
</script>

<header class="bar sticky top-0 z-20 border-b border-line bg-ground" class:max-nav:hidden={hideOnPhone}>
	<div class="vc-frame flex h-(--layout-nav-h) items-center gap-6">
		<a href="/preview" class="rounded-sm text-ink" aria-label={t('home')}>
			<Logo label="" class="block h-5 w-auto" />
		</a>
		<nav aria-label={t('nav_label')} class="ml-auto hidden nav:block">
			<ul class="flex gap-6">
				{#each nav as d (d.href)}
					{@const on = isActive(d.href, navigating.to?.url.pathname ?? page.url.pathname)}
					<li>
						<a
							href={d.href}
							aria-current={on ? 'page' : undefined}
							class="label rounded-sm transition-colors duration-(--dur-base) ease-(--ease-out) {on ? 'text-brand-ink' : 'text-ink-muted hover:text-ink'}"
						>
							{t(d.key)}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		{#if ui.shop}
			<a href="/preview/orders" aria-label={t('ord_title')} class="ml-auto grid size-10 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink nav:hidden">
				<HugeiconsIcon icon={DeliveryTruck01Icon} size={20} strokeWidth={1.5} />
			</a>
			<CartButton class="-mr-2 size-10! text-ink-muted! hover:text-ink! nav:hidden" />
		{/if}
		<a
			href={SETTINGS}
			aria-label={t('me_settings')}
			aria-current={onSettings ? 'page' : undefined}
			class="-mr-2 ml-auto grid size-10 shrink-0 place-items-center rounded-sm transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken nav:ml-0 {ui.shop ? 'max-nav:hidden' : ''} {onSettings ? 'text-brand-ink' : 'text-ink-muted hover:text-ink'}"
		>
			<HugeiconsIcon icon={Settings02Icon} size={20} strokeWidth={1.5} />
		</a>
		<div class="contents" class:max-nav:hidden={ui.shop}><Notifications /></div>
	</div>
</header>

<style>
	.bar {
		transition:
			background-color var(--dur-slow) var(--ease-out),
			border-color var(--dur-slow) var(--ease-out);
	}
</style>
