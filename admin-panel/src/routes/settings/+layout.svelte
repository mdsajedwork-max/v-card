<script lang="ts">
	// Settings: the section menu (SectionNav) with the open group beside it. A role preview hides the groups
	// that role cannot open.
	import { SUB } from '#lib/sections.ts';
	import SectionNav from '#lib/SectionNav.svelte';
	import { canSee } from '#lib/settings.ts';
	import { team } from '#lib/settings.svelte.js';

	let { children } = $props();

	const items = $derived(SUB.settings.filter((i) => canSee(team.preview, i.href)));
</script>

<SectionNav label="settings" items={[...items]}>
	{@render children()}
</SectionNav>
