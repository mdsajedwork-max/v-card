<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import NavMenu from './NavMenu.svelte';
	import Logo from '#lib/components/ui/Logo.svelte';
	import { Menu01Icon, Cancel01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { i18n, setLang, t } from '#lib/i18n.svelte.js';
	import { menuRows } from '#lib/data/nav.js';

	let open = $state(false);
	let menuBtn: HTMLButtonElement;
	let header: HTMLElement;
	// Header CTA slides in only once the hero's "Order a card" has scrolled out of view.
	let showCta = $state(false);
	let vw = $state(0);
	const wide = $derived(vw >= 760); // where the header CTA can show
	// Header takes the ground of the section under its bottom edge (white or black)
	let theme = $state<'white' | 'black'>('white');

	onMount(() => {
		let raf = 0;
		const check = () => {
			raf = 0;
			const edge = header.offsetHeight;
			const dark = [...document.querySelectorAll('main [data-theme="black"], footer[data-theme="black"]')].some((s) => {
				const r = s.getBoundingClientRect();
				return r.top <= edge && r.bottom > edge;
			});
			theme = dark ? 'black' : 'white';
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(check);
		};
		check();
		addEventListener('scroll', onScroll, { passive: true });
		addEventListener('resize', onScroll, { passive: true });
		return () => {
			removeEventListener('scroll', onScroll);
			removeEventListener('resize', onScroll);
			cancelAnimationFrame(raf);
		};
	});

	onMount(() => {
		const heroCta = document.getElementById('hero-cta');
		if (!heroCta) return void (showCta = true); // pages without a hero
		const io = new IntersectionObserver(([e]) => (showCta = !e.isIntersecting), {
			rootMargin: '-72px 0px 0px 0px' // area hidden behind the sticky header counts as out of view
		});
		io.observe(heroCta);
		return () => io.disconnect();
	});

	const menus = $derived(
		t('menus').map((m, i) => ({
			label: m.label,
			rows: m.rows.map((r, j) => ({ ...r, ...menuRows[i][j] }))
		}))
	);

	function close(refocus = true) {
		open = false;
		if (refocus) menuBtn?.focus();
	}
	function onKey(e: KeyboardEvent) {
		if (open && e.key === 'Escape') close();
	}
	function onDocClick(e: MouseEvent) {
		if (open && !header.contains(e.target as Node)) close(false);
	}
</script>

<svelte:window onkeydown={onKey} onclick={onDocClick} bind:innerWidth={vw} />

<header bind:this={header} data-theme={theme} class="theme-fade sticky top-0 z-20 border-b border-line">
	<div class="vc-frame flex h-(--layout-nav-h) items-center gap-2">
		<a href="/" class="mr-4 shrink-0 rounded-sm text-ink" aria-label={t('home')} data-intro-header>
			<Logo label="" class="h-[18px] w-auto" />
		</a>

		<nav aria-label={t('nav_label')} class="hidden nav:block" data-intro-header>
			<ul class="flex items-center gap-1">
				{#each menus as m, i}
					<li><NavMenu id="menu-{i}" label={m.label} rows={m.rows} /></li>
				{/each}
			</ul>
		</nav>

		<div class="ml-auto flex items-center gap-2" data-intro-header>
			<!-- Language toggle makes room for "Order a card" once it slides in (desktop only; on mobile the CTA lives in the menu) -->
			<div
				role="group"
				aria-label={t('lang_label')}
				class="lang flex h-9 items-center rounded-sm bg-surface-sunken p-0.5 {showCta ? 'is-hidden' : ''}"
				inert={showCta && wide}
			>
				{#each [['en', 'EN'], ['bn', 'বাং']] as [code, label]}
					<button
						type="button"
						lang={code}
						aria-pressed={i18n.lang === code}
						onclick={() => setLang(code as 'en' | 'bn')}
						class="caption h-full min-w-10 rounded-sm px-2.5 transition-colors duration-(--dur-slow) ease-(--ease-out)
							{i18n.lang === code ? 'bg-brand text-on-brand' : 'text-ink-muted hover:text-ink'}"
					>
						{label}
					</button>
				{/each}
			</div>
			<a href="#sign-in" class="vc-btn vc-btn--secondary hidden nav:inline-flex">{t('sign_in')}</a>
			<!-- Under 760px the primary lives in the menu so the hero's is the only orange button -->
			<div class="cta hidden nav:block {showCta ? 'is-shown' : ''}" inert={!showCta} aria-hidden={!showCta}>
				<a href="#programs" class="vc-btn vc-btn--primary">
					{t('order')}
					<span class="vc-chev inline-flex"><Icon icon={ArrowRight01Icon} size={16} /></span>
				</a>
			</div>
			<button
				bind:this={menuBtn}
				type="button"
				class="inline-flex size-10 items-center justify-center rounded-sm hover:bg-surface-sunken nav:hidden"
				aria-expanded={open}
				aria-controls="mobile-menu"
				aria-label={open ? t('menu_close') : t('menu_open')}
				onclick={() => (open = !open)}
			>
				<Icon icon={open ? Cancel01Icon : Menu01Icon} size={22} />
			</button>
		</div>
	</div>

	<div id="mobile-menu" hidden={!open} class="border-t border-line nav:hidden">
		<nav aria-label={t('nav_label')} class="vc-frame max-h-[calc(100dvh-var(--layout-nav-h))] overflow-y-auto py-4">
			{#each menus as m}
				<p class="caption mt-4 mb-1 text-ink-subtle first:mt-0">{m.label}</p>
				<ul>
					{#each m.rows as r}
						<li>
							<a href={r.href} onclick={() => close(false)} class="label flex h-11 items-center gap-3 rounded-sm">
								<span class="text-brand-ink"><Icon icon={r.icon} size={20} /></span>
								{r.title}
							</a>
						</li>
					{/each}
				</ul>
			{/each}
			<div class="mt-6 grid gap-3">
				<a href="#sign-in" onclick={() => close(false)} class="vc-btn vc-btn--secondary w-full">{t('sign_in')}</a>
				<a href="#programs" onclick={() => close(false)} class="vc-btn vc-btn--primary w-full">
					{t('order')}
					<span class="vc-chev inline-flex"><Icon icon={ArrowRight01Icon} size={16} /></span>
				</a>
			</div>
		</nav>
	</div>
</header>

<style>
	.lang {
		max-width: 160px;
		transition:
			max-width var(--dur-reveal) var(--ease-out),
			opacity var(--dur-slow) var(--ease-out),
			margin var(--dur-reveal) var(--ease-out);
	}
	@media (width >= 760px) {
		.lang.is-hidden {
			max-width: 0;
			opacity: 0;
			margin-right: -8px; /* cancel the row gap while collapsed */
			overflow: hidden;
			padding: 0;
		}
	}
	.theme-fade {
		transition:
			background-color var(--dur-slow) var(--ease-out),
			color var(--dur-slow) var(--ease-out),
			border-color var(--dur-slow) var(--ease-out);
	}
	/* Collapsed until shown, then slides in from the right (slow: dur-reveal) */
	.cta {
		max-width: 0;
		margin-left: -8px; /* cancel the row gap while collapsed */
		overflow: hidden;
		opacity: 0;
		transform: translateX(16px);
		transition:
			max-width var(--dur-reveal) var(--ease-out),
			margin-left var(--dur-reveal) var(--ease-out),
			opacity var(--dur-reveal) var(--ease-out),
			transform var(--dur-reveal) var(--ease-out);
	}
	.cta.is-shown {
		max-width: 240px;
		margin-left: 0;
		opacity: 1;
		transform: none;
	}
</style>
