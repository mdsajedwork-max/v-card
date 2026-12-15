<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { initLang, t } from '#lib/i18n.svelte.js';
	import { initTheme } from '#lib/theme.svelte.js';
	let { children } = $props();

	onMount(() => {
		initLang();
		return initTheme();
	});
</script>

<svelte:head>
	<title>V Card app</title>
	<meta name="description" content="V Card app." />
</svelte:head>

<a
	href="#main"
	class="label fixed top-2 left-2 z-50 -translate-y-20 rounded-sm bg-brand px-4 py-3 text-on-brand focus:translate-y-0"
>
	{t('skip')}
</a>
<main id="main" tabindex="-1" class="outline-none">{@render children()}</main>
