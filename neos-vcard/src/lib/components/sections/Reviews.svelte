<script lang="ts">
	// Section 10: customer reviews as a carousel (design system StoryCarousel): two-tone headline left,
	// square prev/next right (disabled at the ends), 384px cards that scroll-snap; each card has a media
	// panel in its card colour with a card face cropped at the corner, star rating, quote, name and role.
	// Cards rise in on arrival (scroll-linked); touch, trackpad and keyboard scroll natively.
	import { onMount } from 'svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { reviews } from '#lib/data/reviews.js';
	import { variants, swatch } from '#lib/data/cards.js';
	import { faceStyle } from '#lib/faces.js';

	const FACE_OF = [0, 2, 9, 5, 12, 7]; // fixed face per review

	const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
	const variantOf = (f: string) => variants.findIndex((v) => v.finish === f);

	let animated = $state(false);
	let a = $state(1); // arrival progress
	let atStart = $state(true);
	let atEnd = $state(false);
	let progress = $state(0); // track scroll 0..1
	let thumb = $state(1); // visible fraction
	const el = {} as Record<'section' | 'track', HTMLElement>;

	const rise = (i: number) => {
		if (!animated) return '';
		const x = ease(clamp((a - i * 0.07) / 0.5));
		return `opacity:${x}; transform:translateY(${(1 - x) * 16}px)`;
	};

	function onTrack() {
		const tr = el.track;
		const max = tr.scrollWidth - tr.clientWidth;
		atStart = tr.scrollLeft <= 2;
		atEnd = tr.scrollLeft >= max - 2;
		progress = max > 0 ? tr.scrollLeft / max : 0;
		thumb = tr.clientWidth / tr.scrollWidth;
	}
	function step(dir: number) {
		const card = el.track.querySelector('li');
		el.track.scrollBy({ left: dir * ((card?.clientWidth ?? 384) + 20), behavior: 'smooth' });
	}

	onMount(() => {
		onTrack();
		const ro = new ResizeObserver(onTrack);
		ro.observe(el.track);
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) return () => ro.disconnect();
		animated = true;
		let raf = 0;
		const update = () => {
			raf = 0;
			a = clamp((innerHeight - el.section.getBoundingClientRect().top) / (0.9 * innerHeight));
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		update();
		addEventListener('scroll', onScroll, { passive: true });
		return () => {
			ro.disconnect();
			removeEventListener('scroll', onScroll);
			cancelAnimationFrame(raf);
		};
	});
</script>

<section bind:this={el.section} id="reviews" data-theme="white" aria-labelledby="reviews-title" class="bg-ground-alt">
	<div class="vc-frame py-20 md:py-28">
		<div class="flex flex-wrap items-end justify-between gap-6" style={rise(0)}>
			<div>
				<h2 id="reviews-title" class="heading-lg max-md:text-[26px] max-md:leading-[32px]">
					<span class="font-medium">{t('rev_claim')}</span>
					<span class="text-ink-muted">{t('rev_more')}</span>
				</h2>
			</div>
			<div class="flex gap-2">
				<button type="button" class="arrow" aria-label={t('rev_prev')} disabled={atStart} onclick={() => step(-1)}>
					<Icon icon={ArrowLeft01Icon} size={18} />
				</button>
				<button type="button" class="arrow" aria-label={t('rev_next')} disabled={atEnd} onclick={() => step(1)}>
					<Icon icon={ArrowRight01Icon} size={18} />
				</button>
			</div>
		</div>

		<!-- track: native horizontal scroll with snap (touch, trackpad, keyboard) -->
		<!-- focusable so keyboard users can scroll it (WCAG 2.1.1, scrollable region) -->
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div bind:this={el.track} class="track mt-10 md:mt-12" onscroll={onTrack} role="region" tabindex="0" aria-labelledby="reviews-title">
		<ul class="flex gap-5">
			{#each reviews as r, i}
				{@const q = t('reviews')[i]}
				{@const vi = variantOf(r.finish)}
				<li class="review" style={rise(i + 1)}>
					<!-- reviewer first, then rating and quote; the card they use is a small swatch, not a hero image -->
					<div class="flex items-center gap-3">
						<span class="avatar" style={faceStyle(FACE_OF[i])}></span>
						<span class="min-w-0 flex-1">
							<span class="label block truncate">{r.name}</span>
							<span class="body-sm block truncate text-ink-muted">{q.role}</span>
						</span>
						<span class="verified" aria-hidden="true">
							<svg viewBox="0 0 16 16" class="size-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
						</span>
					</div>
					<p class="mt-5 flex items-center gap-2">
						<span class="flex gap-0.5" role="img" aria-label="{r.rating} {t('rev_stars')}">
							{#each [0, 1, 2, 3, 4] as s}
								<svg viewBox="0 0 20 20" class="size-4 {s < r.rating ? 'text-brand' : 'text-line'}" fill="currentColor" aria-hidden="true">
									<path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.8l-5.1 2.6 1-5.6-4.1-4 5.7-.8z" />
								</svg>
							{/each}
						</span>
						<span class="font-mono text-[11px] text-ink-subtle tabular-nums" aria-hidden="true">{r.rating}.0</span>
					</p>
					<span class="qmark" aria-hidden="true">“</span>
					<blockquote class="text-[17px] leading-[27px] text-ink" lang={/[ঀ-৿]/.test(q.quote) ? 'bn' : undefined}>
						{q.quote}
					</blockquote>
					<p class="mt-auto flex items-center gap-2.5 border-t border-line pt-4">
						<span class="swatch" style="background:{swatch[r.finish][0]}"></span>
						<span class="caption text-ink-muted">{t('variants')[vi].name} {t('rev_card')}</span>
					</p>
				</li>
			{/each}
		</ul>
		</div>

		<!-- scroll position: hairline with a brand thumb -->
		<div class="relative mt-8 h-px bg-line" aria-hidden="true">
			<span
				class="absolute top-[-1px] left-0 h-[3px] rounded-pill bg-brand"
				style="width:{thumb * 100}%; transform:translateX({(progress * (1 - thumb)) / Math.max(thumb, 0.01) * 100}%)"
			></span>
		</div>
	</div>
</section>

<style>
	.track {
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scroll-padding-inline: 0;
		scrollbar-width: none;
		overscroll-behavior-x: contain;
		padding-bottom: 8px;
	}
	.track::-webkit-scrollbar {
		display: none;
	}
	.track:focus-visible {
		outline-offset: 6px;
	}
	.review {
		display: flex;
		flex: none;
		flex-direction: column;
		width: min(384px, 84vw);
		min-height: 300px;
		padding: 24px;
		border: 1px solid var(--line);
		border-radius: var(--radius-md);
		background: var(--surface-card);
		scroll-snap-align: start;
		transition:
			translate var(--dur-slow) var(--ease-out),
			box-shadow var(--dur-slow) var(--ease-out);
	}
	.review:hover {
		translate: 0 -4px;
		box-shadow: var(--shadow-lift);
	}
	/* big open-quote mark above the quote */
	.qmark {
		display: block;
		height: 26px;
		margin-top: 14px;
		font-size: 56px;
		line-height: 1;
		color: var(--line-control);
	}
	.verified {
		display: grid;
		place-items: center;
		flex: none;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: var(--surface-sunken);
		color: var(--positive);
	}
	.swatch {
		flex: none;
		width: 24px;
		height: 15px;
		border-radius: 3px;
		box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 12%, transparent);
	}
	.avatar {
		display: grid;
		place-items: center;
		flex: none;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background-color: var(--surface-sunken);
	}
	/* design system: square prev/next, line-control, disabled at the ends */
	.arrow {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border: 1px solid var(--line-control);
		border-radius: var(--radius-sm);
		color: var(--ink);
		transition:
			background-color var(--dur-fast) var(--ease-out),
			border-color var(--dur-fast) var(--ease-out);
	}
	.arrow:hover:not(:disabled) {
		border-color: var(--brand);
		background: var(--brand-tint);
	}
	.arrow:disabled {
		opacity: 0.4;
		pointer-events: none;
	}
</style>
