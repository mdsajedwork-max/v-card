<script lang="ts">
	import Icon from '#lib/components/ui/Icon.svelte';
	import DotMatrix from '#lib/components/ui/DotMatrix.svelte';
	import NfcCard from '#lib/components/ui/NfcCard.svelte';
	import { variants } from '#lib/data/cards.js';
	import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';

	// Fan uses the shared variant data (same cards travel into section 2)
	const fan = variants.map((v) => ({ ...v, i: v.fanI }));

	let dx = $state(0);
	let dy = $state(0);
	let spread = $state(false);

	const canMove = () =>
		matchMedia('(hover: hover) and (pointer: fine)').matches &&
		!matchMedia('(prefers-reduced-motion: reduce)').matches;

	function onMove(e: PointerEvent) {
		if (!canMove()) return;
		const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
		dx = ((e.clientX - r.left) / r.width - 0.5) * 12; // drift a few px
		dy = ((e.clientY - r.top) / r.height - 0.5) * 8;
	}
	function onEnter() {
		if (canMove()) spread = true;
	}
	function onLeave() {
		dx = dy = 0;
		spread = false;
	}
</script>

<section id="hero" data-theme="white" aria-labelledby="hero-title">
	<div class="vc-frame pt-16 pb-20 text-center sm:pt-32 sm:pb-24">
		<h1 id="hero-title" class="display-xl mx-auto max-w-[880px]" data-intro>
			<span class="font-medium text-ink"
				>{t('h1_claim')[0]}<span class="text-brand whitespace-nowrap">{t('h1_claim')[1]}</span>{t('h1_claim')[2]}</span
			>
			<span class="text-ink-muted">{t('h1_more')}</span>
		</h1>
		<div class="mt-10 flex flex-col justify-center gap-3 sm:flex-row" data-intro>
			<a id="hero-cta" href="#programs" class="vc-btn vc-btn--primary">
				{t('order')}
				<span class="vc-chev inline-flex"><Icon icon={ArrowRight01Icon} size={16} /></span>
			</a>
			<a href="#build" class="vc-btn vc-btn--secondary">{t('demo')}</a>
		</div>

		<div
			role="img"
			aria-label={t('fan_label')}
			class="stage relative mx-auto mt-16 h-[220px] max-w-[900px] sm:mt-20 sm:h-[300px]"
			class:spread
			data-intro
			style="--dx:{dx}px; --dy:{dy}px"
			onpointermove={onMove}
			onpointerenter={onEnter}
			onpointerleave={onLeave}
		>
			<div class="glow pointer-events-none absolute inset-x-[15%] top-[10%] bottom-0 rounded-full" aria-hidden="true"></div>
			<DotMatrix />
			<div class="fan absolute inset-0">
				{#each fan as c (c.i)}
					<div
						class="slot absolute top-0 left-1/2 w-[220px] sm:w-[300px] {Math.abs(c.i) === 2 ? 'max-sm:hidden' : ''}"
						style="--i:{c.i}; --a:{Math.abs(c.i)}; z-index:{3 - Math.abs(c.i)}"
						data-fan-i={c.i}
						data-intro-card={c.i === 0 || undefined}
						data-intro-slot={c.i !== 0 || undefined}
					>
						<NfcCard finish={c.finish} texture={c.texture} name={c.name} meta={c.meta} />
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.stage {
		--spread: 64px;
	}
	@media (width >= 640px) {
		.stage {
			--spread: 150px;
		}
		.stage.spread {
			--spread: 185px;
		}
	}
	.glow {
		background: var(--glow-brand);
		filter: blur(64px);
	}
	.fan {
		transform: translate(var(--dx), var(--dy));
		transition: transform var(--dur-slow) var(--ease-out);
	}
	.slot {
		transform: translateX(-50%) translateX(calc(var(--i) * var(--spread)))
			translateY(calc(var(--a) * 14px)) rotate(calc(var(--i) * 6deg));
		transition: transform var(--dur-reveal) var(--ease-out);
	}
</style>
