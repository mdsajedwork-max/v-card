<script lang="ts">
	// Products: one catalogue and where its products appear (SectionNav), as a mock-up that resets on reload.
	import { SUB } from '#lib/sections.ts';
	import SectionNav from '#lib/SectionNav.svelte';

	let { children } = $props();
</script>

<SectionNav label="products" items={SUB.products}>
	{@render children()}
</SectionNav>
