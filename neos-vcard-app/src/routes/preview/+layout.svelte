<script lang="ts">
	// Chrome for every app page. A layout persists across client-side navigation, so the splash
	// plays on full loads only, not on tab changes. The bump glow and the profile it opens live here so a
	// bump works on every page; the simulator triggers one with a same-origin 'vc-bump' message. Its
	// 'vc-gear' (Simulate gear tap) opens the next sample gear's link unless Add a gear is open to read it.
	// Signed out: only the login page, without the app chrome; any other page sends you there.
	// Instant tabs: while a tab is being opened its skeleton (RouteSkeleton) replaces the old page at once,
	// and once the app is idle every tab's code is loaded in the background so later taps never wait.
	import { onMount } from 'svelte';
	import { goto, preloadCode } from '$app/navigation';
	import { navigating, page } from '$app/state';
	import { nav } from '#lib/nav.js';
	import RouteSkeleton from '#lib/RouteSkeleton.svelte';
	import { initSession, session } from '#lib/session.svelte.js';
	import BottomNav from '#lib/BottomNav.svelte';
	import BumpGlow from '#lib/BumpGlow.svelte';
	import PersonProfile from '#lib/PersonProfile.svelte';
	import { nextPersonId, startBump } from '#lib/bump.svelte.js';
	import { found, freshCode, nextCode, sheet } from '#lib/gear.svelte.js';
	import Splash from '#lib/Splash.svelte';
	import TopBar from '#lib/TopBar.svelte';
	import { ui } from '#lib/ui.svelte.js';
	let { children } = $props();

	const LOGIN = '/preview/login';
	const onLogin = $derived(page.url.pathname.startsWith(LOGIN));
	// Open while signed out: Register, and the Terms and Privacy pages it links to
	const open = $derived(/^\/preview\/(register|forgot|g\/[^/]+|v\/[^/]+|me\/settings\/(terms|privacy))\/?$/.test(page.url.pathname));
	// Full pages of their own, without the top bar or bottom navigation
	const bare = $derived(onLogin || (open && !session.signedIn) || page.url.pathname.startsWith('/preview/feed/new') || page.url.pathname.startsWith('/preview/cv/') || page.url.pathname.startsWith('/preview/me/sections/') || page.url.pathname.startsWith('/preview/gears/add') || page.url.pathname.startsWith('/preview/welcome') || page.url.pathname.startsWith('/preview/found') || page.url.pathname.startsWith('/preview/shop/') || page.url.pathname.startsWith('/preview/cart') || page.url.pathname.startsWith('/preview/checkout') || page.url.pathname.startsWith('/preview/orders') || page.url.pathname.startsWith('/preview/notifications') || page.url.pathname.startsWith('/preview/register') || /^\/preview\/me\/settings(\/delete(\/.*)?)?\/?$/.test(page.url.pathname));
	$effect(() => {
		if (!session.ready) return;
		if (!session.signedIn && !onLogin && !open) goto(LOGIN, { replaceState: true });
		else if (session.signedIn && onLogin) goto(found() ? '/preview/found' : '/preview', { replaceState: true }); // a remembered empty card is offered first; Register sends signed-in visitors on itself
	});
	onMount(initSession);

	// A tab's own page (not its sub-pages, which keep their usual behaviour)
	const tabOf = (p: string) => nav.find((d) => p === d.href || p === `${d.href}/`)?.href;
	const opening = $derived.by(() => {
		const to = navigating.to?.url.pathname;
		return to && to !== page.url.pathname ? tabOf(to) : undefined;
	});
	onMount(() => {
		const idle = window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1500));
		idle(() => nav.forEach((d) => preloadCode(d.href)));
	});

	let glow: BumpGlow;
	let tapping = false; // a simulated gear tap's sweep is playing
	onMount(() => {
		const onMessage = (e: MessageEvent) => {
			if (e.origin !== location.origin) return;
			// Signed out, a bump or scan is someone meeting this person: the visitor page (after the sweep)
			if (!session.signedIn && (e.data?.type === 'vc-bump' || e.data?.type === 'vc-scan')) {
				const visit = () => goto(`/preview/v/${nextPersonId()}`);
				if (e.data.type === 'vc-bump') glow.sweep(visit);
				else visit();
				return;
			}
			if (e.data?.type === 'vc-bump') startBump();
			else if (e.data?.type === 'vc-gear' && !sheet.open && !tapping) {
				// The same moment as a bump (line and ripple at the top), then the gear's link opens
				const code = e.data.fresh ? freshCode() : nextCode();
				tapping = true;
				glow.sweep(() => {
					tapping = false;
					goto(`/preview/g/${code}`);
				});
			}
		};
		addEventListener('message', onMessage);
		return () => removeEventListener('message', onMessage);
	});
</script>

<Splash />
<!-- On every page, bare ones too: a simulated gear tap sweeps on the login page as well -->
<BumpGlow bind:this={glow} />
{#if bare}
	{@render children()}
{:else}
	<TopBar hideOnPhone={ui.previewing} />
	<div class="app" class:is-previewing={ui.previewing} class:is-editing={ui.editing}>
		{#if opening}<RouteSkeleton tab={opening} />{:else}{@render children()}{/if}
	</div>
	{#if !ui.previewing && !ui.editing}<BottomNav />{/if}
	<PersonProfile />
{/if}

<style>
	/* Room for the fixed bottom bar on phones; pages read --bottom-nav-h to size themselves */
	.app {
		--bottom-nav-h: calc(56px + env(safe-area-inset-bottom));
		padding-bottom: var(--bottom-nav-h);
	}
	@media (width >= 760px) {
		.app {
			--bottom-nav-h: 0px;
		}
	}
	/* Profile preview and Edit profile: no bottom navigation, but room for their own fixed bar at every width */
	.app.is-editing,
	.app.is-previewing {
		--bottom-nav-h: calc(69px + env(safe-area-inset-bottom));
	}
</style>
