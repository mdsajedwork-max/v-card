<script module lang="ts">
	// ponytail: two dummy sponsored posts (folder and file names avoid "ad", which ad blockers refuse to load) (Ghorer Bazar Honey Nut) to see how ads sit in the feed; replace
	// with the ads API when there is one.
	import taste from './assets/promo/honey-nut-taste.png';
	import deal from './assets/promo/honey-nut-deal.png';

	export type Ad = { id: string; src: string; alt: 'ad_taste_alt' | 'ad_deal_alt' };
	export const ADS: Ad[] = [
		{ id: 'promo-taste', src: taste, alt: 'ad_taste_alt' },
		{ id: 'promo-deal', src: deal, alt: 'ad_deal_alt' }
	];
</script>

<script lang="ts">
	// A sponsored post: the same white card as a post, marked Sponsored, the ad art edge to edge, and
	// Shop now to the advertiser's site.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';

	let { ad }: { ad: Ad } = $props();
</script>

<article aria-labelledby="by-{ad.id}" class="flex flex-col gap-4 overflow-hidden bg-surface-card p-5 max-nav:-mx-(--layout-gutter) nav:rounded-md">
	<header class="flex items-center gap-3">
		<span aria-hidden="true" class="label grid size-10 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-ink">G</span>
		<span class="min-w-0 flex-1">
			<span id="by-{ad.id}" class="label block truncate text-ink">Ghorer Bazar</span>
			<span class="body-sm block truncate text-ink-muted">{t('ad_sponsored')}</span>
		</span>
	</header>
	<img src={ad.src} alt={t(ad.alt)} width="447" height="447" loading="lazy" class="-mx-5 block aspect-square w-[calc(100%+40px)] max-w-none object-cover" />
	<a href="https://www.ghorerbazar.com" target="_blank" rel="noopener sponsored" class="vc-btn vc-btn--secondary -mb-1 w-full">
		{t('ad_shop')}
		<HugeiconsIcon icon={ArrowUpRight01Icon} size={20} strokeWidth={1.5} />
	</a>
</article>
