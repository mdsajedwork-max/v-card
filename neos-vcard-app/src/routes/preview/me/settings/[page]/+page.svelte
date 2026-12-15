<script lang="ts">
	// Placeholder for a Settings row whose screen is not built yet: back to Settings, its name, one line.
	// Policies say their text is coming before launch; everything else says it is on its way.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';

	let { data } = $props();
	const legal = $derived(['privacy', 'terms', 'refund'].includes(data.page));
</script>

<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))] flex-col items-center py-6">
	<div class="flex w-full max-w-[640px] flex-col gap-4">
		<a href="/preview/me/settings" class="label -ml-1 flex h-11 w-fit items-center gap-1 rounded-sm px-1 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
			<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			{t('me_settings')}
		</a>
		<h1 class="heading-lg">{t(`set_${data.page}`)}</h1>
		<p class="body-lg text-ink-muted">{t(legal ? 'set_legal_soon' : 'set_page_soon')}</p>
	</div>
</section>
