<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { auth } from '#lib/auth.svelte.js';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Cancel01Icon } from '@hugeicons/core-free-icons';
	import Sidebar from '#lib/Sidebar.svelte';
	import TopBar from '#lib/TopBar.svelte';
	import { initTheme } from '#lib/theme.svelte.js';
	import { initPrefs } from '#lib/prefs.svelte.js';
	import { initLang, t } from '#lib/i18n.svelte.js';
	import { team } from '#lib/settings.svelte.js';
	import { leavingSection, preloadAll } from '#lib/nav.svelte.js';
	import PageSkeleton from '#lib/PageSkeleton.svelte';

	let { children } = $props();

	// Theme: keep data-theme in sync with the saved choice and, on System, the device
	$effect(() => initTheme());
	// Density, text size, motion and sidebar: same, from Appearance settings
	$effect(() => initPrefs());
	$effect(() => initLang());
	$effect(preloadAll);

	let drawer = $state<HTMLDialogElement>();
	let open = $state(false);

	// Native dialog: focus trap, Escape and focus return come for free
	function openDrawer() {
		drawer?.showModal();
		open = true;
	}
	function closeDrawer() {
		drawer?.close();
	}

	// Signed out: every page but Sign in sends you there, and back here after
	const signinPage = $derived(page.url.pathname === '/signin');
	$effect(() => {
		if (!auth.signedIn && !signinPage) goto(`/signin?to=${encodeURIComponent(page.url.pathname + page.url.search)}`, { replaceState: true });
	});

	// Close on navigation
	$effect(() => {
		page.url.pathname;
		closeDrawer();
	});
</script>

{#if signinPage}
	{@render children()}
{:else if auth.signedIn}
<TopBar {open} onmenu={openDrawer} />

<!-- Role preview: the sidebar shows only what this role can open, until stopped -->
{#if team.preview}
	<div role="status" class="sticky top-(--layout-nav-h) z-20 flex items-center justify-center gap-4 border-b border-brand bg-brand-tint px-(--layout-gutter) py-2 text-brand-ink">
		<span class="label">{t('preview_as').replace('{role}', t(`role_${team.preview}`))}</span>
		<button type="button" onclick={() => (team.preview = null)} class="label h-8 rounded-sm border border-brand-ink px-3 hover:bg-ground">{t('stop_preview')}</button>
	</div>
{/if}

<div class="flex">
	<aside class="rail sticky top-(--layout-nav-h) z-10 hidden h-[calc(100dvh-var(--layout-nav-h))] w-(--sidebar-w) shrink-0 border-r border-line bg-ground-alt nav:block">
		<Sidebar />
	</aside>
	<main class="min-h-[calc(100dvh-var(--layout-nav-h))] min-w-0 flex-1 bg-ground px-(--layout-gutter) py-(--page-pad)">
		{#if leavingSection()}<PageSkeleton />{:else}{@render children()}{/if}
	</main>
</div>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={drawer}
	id="admin-drawer"
	aria-label={t('menu')}
	onclose={() => (open = false)}
	onclick={(e) => e.target === drawer && closeDrawer()}
	class="fixed top-0 left-0 m-0 h-dvh max-h-none w-60 max-w-[80vw] -translate-x-full border-r border-line bg-ground-alt p-0 text-ink open:flex open:flex-col transition-transform duration-(--dur-slow) ease-(--ease-out) open:translate-x-0 backdrop:bg-art-matte/60 nav:hidden starting:open:-translate-x-full"
>
	<div class="flex h-(--layout-nav-h) shrink-0 items-center border-b border-line px-3">
		<button
			type="button"
			onclick={closeDrawer}
			aria-label={t('menu_close')}
			class="grid size-10 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink"
		>
			<HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.5} />
		</button>
	</div>
	<Sidebar onselect={closeDrawer} />
</dialog>
{/if}
