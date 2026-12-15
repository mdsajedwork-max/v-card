<script lang="ts">
	// A profile's CV on its own page: a bar with Back, Edit and Download PDF, then the CV sheet. Download
	// PDF is the browser's print: the print styles below leave only the sheet, sized to A4. No top bar or
	// bottom navigation.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, Download01Icon, Edit02Icon } from '@hugeicons/core-free-icons';
	import CvScaled from '#lib/CvScaled.svelte';
	import { cvs } from '#lib/cv.svelte.js';
	import { t } from '#lib/i18n.svelte.js';
	import { store } from '#lib/profile.svelte.js';

	let { data } = $props();
	const p = $derived(store.profiles.find((x) => x.id === data.id));
	const cv = $derived(cvs[data.id]);

	const bar =
		'label inline-flex h-11 items-center gap-2 rounded-sm px-3 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken';
</script>

<svelte:head><title>{p ? `${p.name} · ${t('cv')}` : t('cv')}</title></svelte:head>

<div class="cv-page min-h-dvh bg-ground-alt">
	<header class="cv-bar sticky top-0 z-10 border-b border-line bg-ground">
		<div class="vc-frame mx-auto flex h-(--layout-nav-h) max-w-[880px] items-center gap-1">
			<button type="button" onclick={() => history.back()} aria-label={t('back')} class="-ml-2 grid size-11 place-items-center rounded-sm text-ink-muted hover:text-ink">
				<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			</button>
			<h1 class="heading-sm min-w-0 flex-1 truncate">{t('cv')}</h1>
			{#if cv}
				<a href="/preview/cv/{data.id}/edit" class={bar}>
					<HugeiconsIcon icon={Edit02Icon} size={20} strokeWidth={1.5} />
					<span class="max-sm:sr-only">{t('cv_edit')}</span>
				</a>
				<button type="button" onclick={() => print()} class="vc-btn vc-btn--primary">
					<HugeiconsIcon icon={Download01Icon} size={20} strokeWidth={1.5} />
					{t('cv_download')}
				</button>
			{/if}
		</div>
	</header>

	<main class="vc-frame mx-auto max-w-[880px] py-6">
		{#if cv && p}
			<CvScaled {cv} face={p.face} />
		{:else}
			<div class="flex flex-col items-center gap-4 py-16 text-center">
				<p class="body-lg text-ink-muted">{t('cv_none')}</p>
				{#if p}<a href="/preview/cv/{data.id}/edit" class="vc-btn vc-btn--primary">{t('cv_create')}</a>{/if}
			</div>
		{/if}
	</main>
</div>

<style>
	/* Download PDF: only the sheet, on a plain A4 page */
	@media print {
		/* The sheet carries its own margins, so the page has none */
		@page {
			size: A4;
			margin: 0;
		}
		:global(body) {
			background: #fff;
		}
		.cv-bar {
			display: none;
		}
		.cv-page,
		main {
			min-height: 0;
			padding: 0;
			max-width: none;
			border: 0;
			background: none;
		}
	}
</style>
