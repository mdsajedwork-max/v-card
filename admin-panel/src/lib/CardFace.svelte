<script lang="ts">
	// A V Card front built from colours, with the landing page's face layout (NfcCard): logo top left, NFC
	// mark top right, sample holder bottom left, and the metal or bamboo grain over the background.
	// Decorative: the parent carries the label. Sizes to its container's width. No shadow of its own: large
	// faces pass class="shadow-card".
	import Logo from '#lib/Logo.svelte';
	import type { Face } from '#lib/products.ts';

	let { face, name = 'Tahmid Rahman', role = 'Product Lead · Dhaka', class: cls = '' }: { face: Face; name?: string; role?: string; class?: string } = $props();
</script>

<div
	aria-hidden="true"
	class="face relative aspect-[1.586] w-full overflow-hidden rounded-lg text-left transition-colors duration-(--dur-base) ease-(--ease-out) {cls}"
	style="background:{face.bg}; color:{face.ink}; {face.logo === 'ink' ? '--logo-accent: currentColor;' : ''}"
>
	{#if face.texture !== 'pvc'}<span class="tex-{face.texture} absolute inset-0"></span>{/if}
	<Logo label="" class="absolute top-[9%] left-[7%] h-auto w-[30%]" />
	<svg class="absolute top-[8%] right-[7%] w-[8.5%]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
		<path d="M8.5 7.5a6 6 0 0 1 0 9" /><path d="M12 5a9.5 9.5 0 0 1 0 14" /><path d="M15.5 2.5a13 13 0 0 1 0 19" />
		<circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none" />
	</svg>
	<span class="absolute bottom-[9%] left-[7%]">
		<span class="block text-[clamp(8px,6.2cqw,22px)] leading-tight tracking-tight">{name}</span>
		<span class="block text-[clamp(6px,3.6cqw,13px)] opacity-75">{role}</span>
	</span>
</div>

<style>
	.face {
		container-type: inline-size;
		--logo-muted: color-mix(in srgb, currentColor 70%, transparent);
	}
	/* Material shows in the surface: brushed grain for metal, wood grain for bamboo (as on the landing page) */
	.tex-metal {
		background:
			repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.09) 0 1px, transparent 1px 3px),
			linear-gradient(115deg, rgba(255, 255, 255, 0.12), transparent 45%, rgba(0, 0, 0, 0.06));
	}
	.tex-bamboo {
		background:
			repeating-radial-gradient(ellipse 140% 40% at 15% 115%, rgba(0, 0, 0, 0.14) 0 1.5px, transparent 1.5px 9px),
			repeating-linear-gradient(8deg, rgba(255, 255, 255, 0.04) 0 2px, transparent 2px 14px);
	}
</style>
