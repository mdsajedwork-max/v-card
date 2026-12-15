<script lang="ts">
	// One step of the delete-account flow: a bar with Back (no app top bar or bottom navigation), then the
	// step centred in a narrow column: an icon, the heading and a line, the step's own content.
	import type { Snippet } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';

	let { back, icon, tone = 'brand', title, body, children }: { back: string; icon: typeof ArrowLeft01Icon; tone?: 'brand' | 'critical'; title: string; body: string; children: Snippet } = $props();
</script>

<header class="sticky top-0 z-20 border-b border-line bg-ground">
	<div class="vc-frame"><div class="mx-auto flex h-(--layout-nav-h) max-w-[440px] items-center">
		<a href={back} class="label -ml-1 flex h-11 w-fit items-center gap-1 rounded-sm px-1 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
			<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			{t('back')}
		</a>
	</div></div>
</header>

<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h))] flex-col items-center py-8">
	<div class="flex w-full max-w-[440px] flex-col gap-6">
		<div class="flex flex-col gap-3">
			<span aria-hidden="true" class="grid size-12 place-items-center rounded-full {tone === 'critical' ? 'bg-critical/10 text-critical' : 'bg-brand-tint text-brand-ink'}">
				<HugeiconsIcon {icon} size={24} strokeWidth={1.5} />
			</span>
			<h1 class="heading-lg">{title}</h1>
			<p class="body-sm text-ink-muted">{body}</p>
		</div>
		{@render children()}
	</div>
</section>
