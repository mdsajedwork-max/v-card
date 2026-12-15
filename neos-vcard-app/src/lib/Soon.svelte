<script lang="ts">
	// Placeholder for a destination that is not built yet; fills the space between the bars
	import { t } from '#lib/i18n.svelte.js';
	let { title, body }: { title: string; body: string } = $props();
</script>

<section>
	<div class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))] flex-col justify-center gap-4">
		<h1 class="display-xl">
			{title}. <span class="text-ink-muted">{t('soon')}</span>
		</h1>
		<p class="body-lg text-ink-muted">{body}</p>
	</div>
</section>
