<script lang="ts">
	// The icon in the bottom bar's round Share button: every 3s it swaps between share, QR and NFC (the
	// ways to share a V Card). Each new icon draws itself in as line art while the old one fades; under
	// reduced motion it stays on share. Decorative: the button's label names it.
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { NfcIcon, QrCodeIcon, Share08Icon } from '@hugeicons/core-free-icons';

	const ICONS = [Share08Icon, QrCodeIcon, NfcIcon];
	let i = $state(0);

	onMount(() => {
		if (document.documentElement.classList.contains('reduced')) return;
		const id = setInterval(() => (i = (i + 1) % ICONS.length), 3000);
		return () => clearInterval(id);
	});

	// Every stroke measured as length 1, so the CSS can draw it from 0 to 1 whatever its real length
	function lineArt(node: HTMLElement) {
		node.querySelectorAll('path, line, circle, rect, polyline, polygon').forEach((el) => el.setAttribute('pathLength', '1'));
	}
</script>

<span aria-hidden="true" class="grid">
	{#key i}
		<span use:lineArt out:fade={{ duration: 200 }} class="draw [grid-area:1/1]">
			<HugeiconsIcon icon={ICONS[i]} size={20} strokeWidth={1.5} />
		</span>
	{/key}
</span>

<style>
	.draw :global(:is(path, line, circle, rect, polyline, polygon)) {
		stroke-dasharray: 1;
		animation: draw 0.9s var(--ease-out) both;
	}
	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
		to {
			stroke-dashoffset: 0;
		}
	}
	:global(html.reduced) .draw :global(:is(path, line, circle, rect, polyline, polygon)) {
		animation: none;
	}
</style>
