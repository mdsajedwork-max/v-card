<script lang="ts">
	// Section 9: Choose your material. A simple product grid on white: each card variant with its face,
	// material, price, a "Buy now" button in the card's own colour and a specs link. Matte Black featured.
	// Tiles rise in with a stagger as the section arrives (scroll-linked, not pinned).
	import { onMount } from 'svelte';
	import { snapPoints } from '#lib/snap.js';
	import NfcCard from '#lib/components/ui/NfcCard.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { variants, swatch } from '#lib/data/cards.js';

	const FEATURED = 'matte';
	const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

	let animated = $state(false);
	let a = $state(1); // arrival progress
	let section: HTMLElement;

	const rise = (i: number) => {
		if (!animated) return '';
		const x = ease(clamp((a - i * 0.08) / 0.5));
		return `opacity:${x}; transform:translateY(${(1 - x) * 16}px)`;
	};

	onMount(() => {
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) return;
		animated = true;
		const unsnap = snapPoints(() => {
			// free from here to the page end (reviews, footer)
			const top = section.getBoundingClientRect().top + scrollY - (document.querySelector('header')?.offsetHeight ?? 72);
			return { points: [top], free: [top, Infinity] };
		});
		let raf = 0;
		const update = () => {
			raf = 0;
			const top = section.getBoundingClientRect().top;
			a = clamp((innerHeight - top) / (0.9 * innerHeight));
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		update();
		addEventListener('scroll', onScroll, { passive: true });
		addEventListener('resize', onScroll, { passive: true });
		return () => {
			unsnap();
			removeEventListener('scroll', onScroll);
			removeEventListener('resize', onScroll);
			cancelAnimationFrame(raf);
		};
	});
</script>

<section bind:this={section} id="materials" data-theme="white" aria-labelledby="materials-title">
	<div class="vc-frame py-20 md:py-28">
		<h2 id="materials-title" class="heading-lg text-center max-md:text-[26px] max-md:leading-[32px]" style={rise(0)}>
			<span class="font-medium">{t('mat_claim')}</span>
			<span class="text-ink-muted">{t('mat_more')}</span>
		</h2>

		<ul class="grid mt-12 gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-6">
			{#each variants as v, i}
				{@const text = t('variants')[i]}
				{@const featured = v.finish === FEATURED}
				<li class="tile lg:col-span-2 {i === 3 ? 'lg:col-start-2' : ''} {featured ? 'featured' : ''}" style={rise(i + 1)}>
					<!-- art: the card itself on a flush light band (no inner box) -->
					<div class="art">
						{#if featured}
							<span class="best"><span class="best-dot"></span>{t('mat_best')}</span>
						{/if}
						<div class="face">
							<NfcCard finish={v.finish} texture={v.texture} name={v.name} meta={v.meta} />
						</div>
					</div>

					<div class="flex flex-1 flex-col p-6">
						<div class="flex items-start justify-between gap-3">
							<h3 class="title">{text.name}</h3>
							<span class="chip">{text.material}</span>
						</div>
						<p class="body-sm mt-2 text-ink-muted">{text.desc}</p>

						<p class="mt-auto flex items-baseline gap-2 border-t border-line pt-5">
							<span class="price">{v.price}</span>
							<span class="caption text-ink-subtle">{t('one_time')}</span>
						</p>
						<div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
							<a href="#materials" class="vc-btn buy" style="background:{swatch[v.finish][0]}; color:{swatch[v.finish][1]}">
								{t('mat_buy')}
								<span class="vc-chev inline-flex"><Icon icon={ArrowRight01Icon} size={16} /></span>
							</a>
							<a href="#cards" class="vc-link label">
								{t('mat_specs')}
								<span class="vc-chev inline-flex"><Icon icon={ArrowRight01Icon} size={14} /></span>
							</a>
						</div>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	/* ProgramCard (design system): surface-card, 1px line, radius-md, art on the card, lift on hover */
	.tile {
		display: flex;
		flex-direction: column;
		min-height: 440px;
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: var(--radius-md);
		background: var(--surface-card);
		transition:
			translate var(--dur-slow) var(--ease-out),
			box-shadow var(--dur-slow) var(--ease-out);
	}
	.tile:hover {
		translate: 0 -4px;
		box-shadow: var(--shadow-lift);
	}
	/* featured, in the page's own idiom: a glowing orange hairline (like the timeline progress), a soft glow
	   behind the card (like the hero), and a mono status label with a live dot; no solid orange fills */
	.tile.featured {
		position: relative;
	}
	.tile.featured::before {
		content: '';
		position: absolute;
		inset: 0 0 auto;
		z-index: 1;
		height: 1px;
		background: var(--brand);
		box-shadow: 0 0 8px var(--brand);
	}
	.featured .art {
		background:
			radial-gradient(60% 55% at 50% 55%, color-mix(in srgb, var(--brand) 14%, transparent), transparent 70%),
			var(--ground-alt);
	}
	.art {
		position: relative;
		display: grid;
		place-items: center;
		padding: 36px 28px 32px;
		border-bottom: 1px solid var(--line);
		background: var(--ground-alt);
	}
	.face {
		width: min(100%, 280px);
		rotate: -4deg;
		transition: rotate var(--dur-slow) var(--ease-out);
	}
	.tile:hover .face {
		rotate: 0deg; /* the card straightens as the tile lifts */
	}
	.title {
		font-size: 24px;
		line-height: 32px;
		font-weight: 400;
		letter-spacing: -0.014em; /* heading-md */
	}
	/* static chip (design system Chip) */
	.chip {
		display: inline-flex;
		align-items: center;
		flex: none;
		height: 28px;
		padding: 0 10px;
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		font-size: 12px;
		font-weight: 500;
		color: var(--ink-muted);
		white-space: nowrap;
	}
	.best {
		position: absolute;
		top: 14px;
		left: 16px;
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 10px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--brand-ink);
	}
	.best-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--brand);
		box-shadow: 0 0 0 3px var(--brand-tint);
	}
	.price {
		font-size: 32px;
		line-height: 36px;
		font-weight: 300;
		letter-spacing: -0.03em; /* stat-md */
		font-variant-numeric: tabular-nums;
	}
	.buy:hover {
		filter: brightness(1.08);
	}
	/* design system Link: brand-ink with a chevron */
	.vc-link {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		color: var(--brand-ink);
	}
	.vc-link:hover .vc-chev {
		transform: translateX(3px);
	}
</style>
