<script lang="ts">
	import { onMount } from 'svelte';
	// Onboarding, page 1 (Meet V Card), right after registration: the intro scene, a line that follows its
	// beats, and Continue, which appears (with one pulse) only when the first play ends; its space is kept
	// so nothing moves. Skip and Continue both go on to Add a gear. Black, without the app chrome.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import CardIntro, { type Beat } from '#lib/CardIntro.svelte';
	import SkipLink from '#lib/SkipLink.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { profile } from '#lib/profile.svelte.js';
	import { found } from '#lib/gear.svelte.js';

	// An empty card tapped before registering is offered in place of Add a gear
	let NEXT = $state('/preview/welcome/gear');
	onMount(() => {
		if (found()) NEXT = '/preview/welcome/found';
	});
	const captions = { drop: 'onb_cap_drop', fan: 'onb_cap_fan', tap: 'onb_cap_tap', open: 'onb_cap_open' } as const;
	let beat = $state<Beat>('drop');
	let played = $state(false);
</script>

<svelte:head><title>{t('onb_title').replace(/[.।]$/, '')}</title></svelte:head>

<main data-theme="black" class="flex min-h-dvh flex-col bg-ground pt-[env(safe-area-inset-top)] pb-[calc(24px+env(safe-area-inset-bottom))] text-ink">
	<div class="vc-frame flex h-14 items-center justify-end"><SkipLink href={NEXT} /></div>

	<div class="flex flex-1 flex-col justify-center">
		<CardIntro name={profile.name} onbeat={(b) => (beat = b)} onfirstplay={() => (played = true)} />
	</div>

	<div class="vc-frame flex flex-col items-center gap-6 pt-4 text-center">
		<div class="flex max-w-[480px] flex-col gap-2">
			<h1 class="heading-lg">{t('onb_title')} <span class="text-ink-muted">{t('onb_sub')}</span></h1>
			<p class="body-lg text-ink-muted">{t(captions[beat])}</p>
		</div>
		<a href={NEXT} class="vc-btn vc-btn--primary w-full max-w-[400px]" class:invisible={!played} class:reveal={played}>
			{t('onb_continue')}
			<HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={1.5} />
		</a>
	</div>
</main>

<style>
	/* Continue arrives once: fades up with a single soft brand glow */
	.reveal {
		animation: reveal 900ms var(--ease-out) both;
	}
	@keyframes reveal {
		0% {
			opacity: 0;
			transform: scale(0.96);
		}
		55% {
			opacity: 1;
			transform: scale(1.03);
			box-shadow: 0 0 0 8px color-mix(in srgb, var(--brand) 30%, transparent);
		}
		100% {
			transform: scale(1);
			box-shadow: 0 0 0 16px transparent;
		}
	}
	:global(.reduced) .reveal {
		animation: none;
	}
</style>
