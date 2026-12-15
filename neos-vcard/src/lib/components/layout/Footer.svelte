<script lang="ts">
	// Site footer on black (design system Footer): brand + one line, three link columns, base row with
	// copyright and legal links; a large faint logo watermark closes the page. Links draw an underline
	// on hover. Targets are on-page anchors where a section exists, otherwise placeholders.
	import { onMount } from 'svelte';
	import Logo from '#lib/components/ui/Logo.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import { ArrowUp01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';

	// same order as i18n `foot_cols[].links`; named placeholders until those pages exist
	const hrefs = [
		['#materials', '#branding', '#materials', '#materials'],
		['#app', '#feed', '#nfc', '#affiliate'],
		['#help', '#shipping', '#bulk', '#contact']
	];
	const legal = ['#privacy', '#terms', '#cookies'];
	const year = new Date().getFullYear();

	// the watermark glows for a moment each time the page reaches the very bottom
	let atBottom = $state(false);
	onMount(() => {
		const check = () => (atBottom = scrollY >= document.documentElement.scrollHeight - innerHeight - 2);
		check();
		addEventListener('scroll', check, { passive: true });
		return () => removeEventListener('scroll', check);
	});
</script>

<footer data-theme="black" class="relative overflow-hidden">
	<div class="vc-frame relative pt-20 pb-10 md:pt-24">
		<div class="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))] md:gap-10">
			<!-- brand -->
			<div class="col-span-2 md:col-span-1">
				<a href="/" class="inline-block rounded-sm text-ink" aria-label="V Card"><Logo label="" class="h-[22px] w-auto" /></a>
				<p class="mt-5 max-w-[320px] text-ink-muted">{t('foot_about')}</p>
			</div>

			<!-- link columns -->
			{#each t('foot_cols') as col, c}
				<nav aria-label={col.title}>
					<p class="font-mono text-[11px] tracking-[0.12em] text-ink-subtle uppercase">{col.title}</p>
					<ul class="mt-5 space-y-3">
						{#each col.links as link, l}
							<li><a href={hrefs[c][l]} class="flink">{link}</a></li>
						{/each}
					</ul>
				</nav>
			{/each}
		</div>

		<!-- base row -->
		<div class="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 md:mt-20">
			<p class="body-sm text-ink-subtle">
				© {year}
				<a href="https://www.neoscoder.com/" target="_blank" rel="noopener noreferrer" class="flink text-ink-muted">Neoscoder Ltd</a>.
				{t('foot_tagline')}
			</p>
			<div class="flex items-center gap-6">
				<ul class="flex gap-5">
					{#each t('foot_legal') as item, i}
						<li><a href={legal[i]} class="flink caption tracking-[0.08em] uppercase">{item}</a></li>
					{/each}
				</ul>
				<a href="#main" class="top" aria-label={t('foot_top')}><Icon icon={ArrowUp01Icon} size={16} /></a>
			</div>
		</div>
	</div>

	<!-- closing watermark: the logo, large and faint, cut by the page edge -->
	<div class="mark vc-frame" class:glow={atBottom} aria-hidden="true">
		<Logo label="" class="h-auto w-full" />
	</div>
</footer>

<style>
	/* design system: footer links ink-muted, 1px underline draws left to right on hover */
	.flink {
		color: var(--ink-muted);
		background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
		padding-bottom: 1px;
		transition:
			color var(--dur-base) var(--ease-out),
			background-size var(--dur-slow) var(--ease-out);
	}
	.flink:hover {
		color: var(--ink);
		background-size: 100% 1px;
	}
	.top {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		border: 1px solid var(--line-control);
		border-radius: var(--radius-sm);
		color: var(--ink);
		transition:
			border-color var(--dur-fast) var(--ease-out),
			translate var(--dur-base) var(--ease-out);
	}
	.top:hover {
		border-color: var(--brand);
		translate: 0 -2px;
	}
	/* bottom reached: letters turn orange, brighten with a glow, then settle back to the watermark */
	.mark.glow {
		--logo-accent: var(--brand);
		animation: mark-glow 1600ms var(--ease-out);
	}
	@keyframes mark-glow {
		0% {
			opacity: 0.05;
			filter: drop-shadow(0 0 0 transparent);
		}
		30% {
			opacity: 0.9;
			filter: drop-shadow(0 0 18px var(--brand)) drop-shadow(0 0 40px color-mix(in srgb, var(--brand) 50%, transparent));
		}
		100% {
			opacity: 0.05;
			filter: drop-shadow(0 0 0 transparent);
		}
	}
	.mark {
		margin-bottom: -4%;
		padding-top: 8px;
		color: var(--ink);
		opacity: 0.05;
		--logo-accent: currentColor;
		--logo-muted: currentColor;
		pointer-events: none;
	}
</style>
