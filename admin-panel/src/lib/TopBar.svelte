<script lang="ts">
	// Top bar: logo, breadcrumb, the signed-in admin (opens Profile) and Sign out. The logo cell follows the sidebar width (--sidebar-w), showing only the V when collapsed (the word paths hide; nothing is cropped). The menu button shows under 760px, where the sidebar is a drawer.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Logout01Icon, Menu01Icon } from '@hugeicons/core-free-icons';
	import { goto } from '$app/navigation';
	import { signOut } from '#lib/auth.svelte.js';
	import Breadcrumb from '#lib/Breadcrumb.svelte';
	import Logo from '#lib/Logo.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { profile } from '#lib/settings.svelte.js';

	// Now and then the logo redraws itself as line art: first about 5 s after load, then every 30 s while the
	// tab is visible; never under reduced motion
	let traceRun = $state(0);
	$effect(() => {
		if (document.documentElement.classList.contains('reduced')) return;
		const play = () => !document.hidden && traceRun++;
		const first = setTimeout(play, 5000);
		const again = setInterval(play, 30000);
		return () => (clearTimeout(first), clearInterval(again));
	});

	const initials = $derived(profile.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase());

	let { open, onmenu }: { open: boolean; onmenu: () => void } = $props();
</script>

<header class="sticky top-0 z-20 h-(--layout-nav-h) border-b border-line bg-ground-alt">
	<div class="flex h-full items-center gap-4 px-(--layout-gutter) nav:gap-0 nav:pl-0">
		<button
			type="button"
			onclick={onmenu}
			aria-label={t('menu_open')}
			aria-expanded={open}
			aria-controls="admin-drawer"
			class="-ml-2 grid size-10 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink nav:hidden"
		>
			<HugeiconsIcon icon={Menu01Icon} size={20} strokeWidth={1.5} />
		</button>
		<!-- From 760px the logo cell is the sidebar's width, its right border lining up with the sidebar's -->
		<!-- logo-box expands over the body when a collapsed sidebar is hovered (app.css) -->
		<div class="logo-cell shrink-0 nav:relative nav:h-full nav:w-(--sidebar-w)">
			<div class="logo-box nav:flex nav:h-full nav:items-center nav:border-r nav:border-line nav:px-6">
				<a href="/dashboard" class="block rounded-sm text-ink" aria-label={t('logo_home')}>
					<!-- Collapsed: the word hides and the whole V stays; it fades back in on peek -->
					<span class="logo-clip"><Logo label="" class="block h-5 w-auto max-w-none" trace={traceRun} /></span>
				</a>
			</div>
		</div>
		<span aria-hidden="true" class="h-5 w-px shrink-0 bg-line nav:hidden"></span>
		<div class="min-w-0 nav:pl-(--layout-gutter)"><Breadcrumb /></div>
		<!-- Who is signed in: photo or initials, name from wide screens; opens Profile -->
		<a href="/settings/profile" class="ml-auto flex shrink-0 items-center gap-3 rounded-sm py-1 pr-1 pl-2 transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
			<span class="label hidden max-w-40 truncate text-ink md:block">{profile.name}</span>
			{#if profile.photo}
				<img src={profile.photo} alt="" class="size-9 rounded-full border border-line object-cover" />
			{:else}
				<span aria-hidden="true" class="caption grid size-9 place-items-center rounded-full bg-brand-tint text-brand-ink">{initials}</span>
			{/if}
			<span class="sr-only md:hidden">{profile.name}</span>
		</a>
		<button
			type="button"
			onclick={() => (signOut(), goto('/signin', { replaceState: true }))}
			aria-label={t('sign_out')}
			title={t('sign_out')}
			class="ml-1 grid size-10 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-critical"
		>
			<HugeiconsIcon icon={Logout01Icon} size={20} strokeWidth={1.5} />
		</button>
	</div>
</header>
