<script lang="ts">
	import type { Face } from '#lib/faces.js';
	// A CV shrunk (or grown) to fit its container: the sheet keeps its true A4 layout and the whole page
	// is scaled, so every size shows the same line breaks as the PDF. The box takes the scaled height so
	// what follows sits right under it. Printing shows the true size.
	import CvSheet from '#lib/CvSheet.svelte';
	import type { Cv } from '#lib/cv-prefill.js';

	let { cv, face }: { cv: Cv; face: Face } = $props();

	const A4 = (210 / 25.4) * 96; // 210 mm in CSS px
	let w = $state(0);
	let h = $state(0);
	const scale = $derived(w / A4);
</script>

<div bind:clientWidth={w} class="scaled relative w-full overflow-hidden" style="height:{h * scale}px">
	<div bind:clientHeight={h} class="page absolute top-0 left-0 origin-top-left shadow-float" style="transform:scale({scale});visibility:{w ? 'visible' : 'hidden'}">
		<CvSheet {cv} {face} />
	</div>
</div>

<style>
	@media print {
		.scaled {
			height: auto !important;
			overflow: visible;
		}
		.page {
			position: static;
			transform: none !important;
			box-shadow: none;
		}
	}
</style>
