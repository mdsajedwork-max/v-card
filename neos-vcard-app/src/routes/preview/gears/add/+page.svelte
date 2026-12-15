<script lang="ts">
	// Add a gear, as its own page; ?code= (from a gear's link) starts straight at that gear. The query is
	// read after hydration because the page is prerendered without one.
	import { onMount } from 'svelte';
	import GearAdd from '#lib/GearAdd.svelte';

	let code = $state('');
	let ready = $state(false);
	onMount(() => {
		code = new URLSearchParams(location.search).get('code') ?? '';
		ready = true;
	});
</script>

{#if ready}<GearAdd {code} />{/if}
