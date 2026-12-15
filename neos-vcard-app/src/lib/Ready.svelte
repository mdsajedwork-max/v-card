<script lang="ts">
	// Shows a part's skeleton until the part is ready, then the part. Ready means: `when` is true, or the
	// promise in `when` has resolved (code or data loading), and in every case the page has painted once
	// first, so heavy parts start only after the light layout is on screen. Give the skeleton the part's
	// size so the swap moves nothing.
	import { onMount, type Snippet } from 'svelte';

	let { when = true, skeleton, children }: { when?: boolean | Promise<unknown>; skeleton: Snippet; children: Snippet } = $props();

	let painted = $state(false);
	let resolved = $state(false);

	onMount(() => {
		// Two frames: the first lets the browser paint the skeleton, the second starts the part
		let id = requestAnimationFrame(() => (id = requestAnimationFrame(() => (painted = true))));
		return () => cancelAnimationFrame(id);
	});

	$effect(() => {
		if (!(when instanceof Promise)) return;
		let alive = true;
		resolved = false;
		when.then(() => alive && (resolved = true));
		return () => {
			alive = false;
		};
	});

	const ready = $derived(painted && (when instanceof Promise ? resolved : when));
</script>

{#if ready}{@render children()}{:else}{@render skeleton()}{/if}
