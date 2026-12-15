<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import Header from '#lib/components/layout/Header.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
	import Intro from '#lib/components/sections/Intro.svelte';
	import CardCursor from '#lib/components/ui/CardCursor.svelte';
	import ScrollButton from '#lib/components/ui/ScrollButton.svelte';
	import { initLang, t } from '#lib/i18n.svelte.js';
	let { children } = $props();

	onMount(() => {
		initLang();
		// Pointer position for the outlined buttons' border highlight
		const move = (e: PointerEvent) => {
			const b = (e.target as Element).closest?.<HTMLElement>('.vc-btn--secondary');
			if (!b) return;
			const r = b.getBoundingClientRect();
			b.style.setProperty('--mx', `${e.clientX - r.left}px`);
			b.style.setProperty('--my', `${e.clientY - r.top}px`);
		};
		addEventListener('pointermove', move, { passive: true });
		return () => removeEventListener('pointermove', move);
	});
</script>

<svelte:head>
	<title>V Card</title>
	<meta name="description" content="Smart NFC business card and profile platform." />
</svelte:head>

<a
	href="#main"
	class="label fixed top-2 left-2 z-50 -translate-y-20 rounded-sm bg-brand px-4 py-3 text-on-brand focus:translate-y-0"
>
	{t('skip')}
</a>
<Header />
<main id="main" tabindex="-1" class="outline-none">{@render children()}</main>
<Footer />
<Intro />
<ScrollButton />
<CardCursor />
