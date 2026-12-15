<script lang="ts">
	// Feed management: reports, posts and post types (SectionNav), as a mock-up that resets on reload.
	import { SUB } from '#lib/sections.ts';
	import SectionNav from '#lib/SectionNav.svelte';

	let { children } = $props();
</script>

<SectionNav label="feed" items={SUB.feed}>
	{@render children()}
</SectionNav>
