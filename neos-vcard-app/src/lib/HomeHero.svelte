<script lang="ts">
	// Top of Home, the app's selling moment: the user's own live V Card (the card tied to the active
	// profile, else their first card), three totals with their change from last week (engagement and
	// saved you are sample until Insights; you saved is the real contacts count). About half the screen on phones; card left and the rest right
	// from 760px. Motion runs once per visit: the numbers rise in and count up; a faint 0/1 field sits
	// behind the card, and tapping the card sends a ripple through it with a small spring. The hero eases
	// smaller and fainter as it scrolls away (CSS scroll-driven, where supported). Every 7s the card turns
	// into the landing page's X-ray for 3s (its line art traces itself, a signal runs round the coil),
	// then back. Still under reduced motion. With no card showing the active profile: the plain virtual
	// card (no motion, ripple or X-ray) and Get the real card under it, opening the Shop.
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDownRight01Icon, ArrowRight01Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
	import DotMatrix from '#lib/DotMatrix.svelte';
	import NfcCard from '#lib/NfcCard.svelte';
	import NfcLineArt from '#lib/NfcLineArt.svelte';
	import VirtualCard from '#lib/VirtualCard.svelte';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { cardFor } from '#lib/gear.svelte.js';
	import { active } from '#lib/profile.svelte.js';
	import { allContacts } from '#lib/saved.svelte.js';
	import { savedByMe, totals, trend, type Count } from '#lib/stats.js';

	const me = $derived(active());
	// The card that shows the active profile (tied to it, or following it); none: the virtual card
	const card = $derived(cardFor(me.id));

	const sum = $derived(totals(me.id));
	const stats = $derived<[string, Count][]>([
		[t('stat_engagement'), sum.engagement],
		[t('stat_saved_you'), sum.savedYou],
		[t('stat_you_saved'), savedByMe(allContacts().length)]
	]);
	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const num = (n: number) => n.toLocaleString(loc);
	const signed = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${num(Math.abs(n))}%`;

	// 0 to 1 while the numbers count up; 1 under reduced motion and after the first run
	let progress = $state(1);
	let hero: HTMLElement;
	let info: HTMLElement;
	let cardBox = $state<HTMLElement>();
	let matrix: DotMatrix;
	let face = $state<HTMLElement>();
	let xray = $state<HTMLElement>();
	let artT = $state(0);
	let pulse = $state(0);

	onMount(() => {
		if (document.documentElement.classList.contains('reduced')) return;
		progress = 0;
		const p = { v: 0 };
		const tl = gsap
			.timeline()
			.from(info, { y: 12, autoAlpha: 0, duration: 0.7, ease: 'power3.out' })
			.to(p, { v: 1, duration: 1.1, ease: 'power2.out', onUpdate: () => (progress = p.v) }, 0.25);
		// X-ray: 3s every 7s (4s of the real card between). The card fades, the line art traces in, a signal
		// runs round the coil, then the card comes back.
		const x = { t: 0, p: 0 };
		const scan = !(face && xray)
			? null
			: gsap
			.timeline({ repeat: -1, repeatDelay: 4, delay: 4 })
			.to(face!, { autoAlpha: 0, duration: 0.35, ease: 'power2.out' }, 0)
			.to(xray!, { autoAlpha: 1, duration: 0.2 }, 0)
			.fromTo(x, { t: 0 }, { t: 1, duration: 1.2, ease: 'none', onUpdate: () => (artT = x.t) }, 0.1)
			.fromTo(x, { p: 0 }, { p: 1, duration: 1, ease: 'power1.inOut', onUpdate: () => (pulse = x.p) }, 1.4)
			.to(xray!, { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, 2.6)
			.to(face!, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 2.6);
		return () => {
			tl.kill();
			scan?.kill();
		};
	});

	// A ring through the field from the card's centre, and a small spring on the card
	function tap() {
		const h = hero.getBoundingClientRect();
		if (!cardBox) return;
		const c = cardBox.getBoundingClientRect();
		matrix.ripple(2, c.left + c.width / 2 - h.left, c.top + c.height / 2 - h.top);
		if (!document.documentElement.classList.contains('reduced'))
			gsap.fromTo(cardBox, { scale: 0.97 }, { scale: 1, duration: 0.6, ease: 'back.out(3)', overwrite: true });
	}

</script>

<section
	bind:this={hero}
	aria-label={t('your_card')}
	class="hero relative overflow-hidden border-b border-line bg-surface-card"
>
	<DotMatrix bind:this={matrix} cx={0.5} cy={0.45} radius={0.55} strength={0.22} />
	<!-- A full-width white band (on the card surface), its content in the page frame -->
	<div class="vc-frame grid min-h-[50dvh] items-center gap-6 pt-8 pb-6 nav:min-h-0 nav:grid-cols-[minmax(0,420px)_1fr] nav:gap-12 nav:py-12">

	{#if card}
		<!-- Pointer-only flourish (ripple and spring); the card is decorative, so there is nothing to focus -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div bind:this={cardBox} onpointerdown={tap} class="relative mx-auto w-full max-w-[340px] cursor-pointer nav:max-w-none">
			<div bind:this={face}><NfcCard name={me.name} meta={me.occupation} finish={card.finish} texture={card.texture} live /></div>
			<!-- The X-ray, laid over the card while the card is hidden -->
			<div bind:this={xray} aria-hidden="true" class="pointer-events-none absolute inset-0 text-ink" style="visibility:hidden;opacity:0">
				<NfcLineArt t={artT} {pulse} name={me.name} meta={me.occupation} />
			</div>
		</div>
	{:else}
		<div class="relative mx-auto flex w-full max-w-[340px] flex-col gap-3 nav:max-w-none">
			<VirtualCard name={me.name} meta={me.occupation} />
			<a href="/preview/gears?tab=shop" class="label flex w-fit items-center gap-1 self-center rounded-sm text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink nav:self-start">
				{t('get_real_card')}
				<HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.5} />
			</a>
		</div>
	{/if}

	<div bind:this={info} class="relative flex flex-col gap-5">
		<dl class="grid grid-cols-3 divide-x divide-line border-t border-line pt-4">
			{#each stats as [label, c] (label)}
				{@const d = trend(c)}
				<div role="group" class="flex flex-col items-center gap-1 px-3 text-center nav:items-start nav:text-left nav:first:pl-0" aria-label="{num(c.now)} {label}, {signed(d)} {t('vs_last_week')}">
					<dt class="caption order-2 text-ink-muted">{label}</dt>
					<dd class="heading-lg order-1 tabular-nums">{num(Math.round(c.now * progress))}</dd>
					<dd class="caption order-3 flex items-center justify-center gap-0.5 tabular-nums nav:justify-start {d > 0 ? 'text-positive' : 'text-ink-muted'}">
						{#if d}<HugeiconsIcon icon={d > 0 ? ArrowUpRight01Icon : ArrowDownRight01Icon} size={14} strokeWidth={2} />{/if}
						{signed(d)}
					</dd>
				</div>
			{/each}
		</dl>
		<p class="caption -mt-3 text-center text-ink-subtle nav:text-left">{t('vs_last_week')}</p>

	</div>
</div>
</section>

<style>
	/* Eases smaller and fainter as it scrolls away; skipped where unsupported and under reduced motion */
	@supports (animation-timeline: view()) {
		.hero {
			animation: hero-leave linear both;
			animation-timeline: view();
			animation-range: exit 0% exit 100%;
		}
		:global(html.reduced) .hero {
			animation: none;
		}
	}
	@keyframes hero-leave {
		to {
			opacity: 0.6;
			scale: 0.96;
		}
	}
</style>
