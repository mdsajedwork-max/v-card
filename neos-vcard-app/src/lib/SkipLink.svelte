<script lang="ts">
	// Onboarding's Skip: plain text and a right arrow, no fill or outline, with a 44px tall hit area.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';

	let { href, class: cls = '' }: { href: string; class?: string } = $props();
</script>

<a {href} class="label -mr-2 inline-flex h-11 items-center gap-1 rounded-sm px-2 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink {cls}">
	{t('onb_skip')}
	<HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.5} />
</a>
