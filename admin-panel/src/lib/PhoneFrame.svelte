<script lang="ts">
	// A phone-shaped preview of one V Card app screen, on the black ground like the app's stages.
	// Labelled "Preview: <screen>"; the screen mock goes inside.
	import type { Snippet } from 'svelte';
	import { t } from '#lib/i18n.svelte.js';

	let { screen, children }: { screen: string; children: Snippet } = $props();
</script>

<figure aria-label={t('preview_of').replace('{screen}', screen)} class="flex flex-col items-center gap-3">
	<div
		data-theme="black"
		class="relative flex aspect-[9/19.5] w-[280px] flex-col overflow-hidden rounded-[28px] border-[6px] border-art-matte bg-ground text-ink shadow-card"
	>
		<!-- Status bar -->
		<div aria-hidden="true" class="caption flex h-7 shrink-0 items-center justify-between px-5 text-ink-muted">
			<span>9:41</span>
			<span class="h-1.5 w-16 rounded-pill bg-surface-sunken"></span>
			<span>100%</span>
		</div>
		<div class="flex min-h-0 flex-1 flex-col">{@render children()}</div>
	</div>
	<figcaption class="caption text-ink-subtle">{t('preview_of').replace('{screen}', screen)}</figcaption>
</figure>
