<script lang="ts">
	// Section 4: V Feed. A line-art phone with a live feed, surrounded by connections. Pinned; after the
	// phone and network draw in, each scroll step delivers one update: the sender's node rings orange, a beam
	// runs along their line into the phone, the post slides in at the top and the matching type lights up.
	// Everything is a pure function of scroll position (freezes on stop, reverses on scroll up).
	// Without JS or with reduced motion it renders the final state.
	import { onMount, tick } from 'svelte';
	import { snapPoints } from '#lib/snap.js';
	import PhoneLineArt from '#lib/components/ui/PhoneLineArt.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { nodes, posts } from '#lib/data/feed.js';
	import { FACES, faceStyle } from '#lib/faces.js';

	// faces are shuffled on mount, so every reload deals new distinct ones; empty until then (plain circle)
	let face = $state<number[]>([]);
	const pic = (i: number | undefined) => (i === undefined ? '' : faceStyle(i));

	const STEPS = posts.length;
	const LEAD = 0.6; // drawing starts this many steps before the stage pins
	const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
	const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

	let animated = $state(false);
	let f = $state(1 + STEPS); // progress in steps: 0..1 draw-in, then one step per update
	let secH = $state(0);
	let W = $state(0);
	let H = $state(0);
	let mobile = $state(false);

	const el = {} as Record<'section' | 'stage', HTMLElement>;
	const geo = { pinAt: 0, step: 1 };

	function measure() {
		if (!el.section || !el.stage) return;
		const nav = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
		geo.step = innerHeight * (innerWidth < 640 ? 0.8 : 1);
		const top = el.section.getBoundingClientRect().top + scrollY;
		geo.pinAt = top - nav;
		secH = el.stage.offsetHeight + (1 + STEPS - LEAD) * geo.step + 200; // + short hold at the end
		mobile = innerWidth < 860;
	}
	let raf = 0;
	const update = () => {
		raf = 0;
		f = clamp((scrollY - geo.pinAt + LEAD * geo.step) / geo.step, 0, 1 + STEPS);
	};
	const onScroll = () => {
		if (!raf) raf = requestAnimationFrame(update);
	};

	const draw = $derived(clamp(f)); // phone + network draw-in
	const u = $derived(posts.map((_, i) => clamp(f - 1 - i))); // per-update local progress
	const arrived = $derived(u.map((x) => ease(span(x, 0.35, 0.8))));
	const active = $derived(u.filter((x) => x > 0.45).length - 1); // last delivered type, -1 = none
	const sender = (n: number) => posts.findIndex((p) => p.node === n);
	const ring = (n: number) => {
		const i = sender(n);
		if (i < 0) return 0;
		const x = u[i];
		return x > 0 && x < 1 ? Math.min(1, x * 5, (1 - x) * 4) : 0;
	};
	// slot = how many posts arrived after this one (fractional while one is arriving)
	const slot = (i: number) => arrived.slice(i + 1).reduce((s, a) => s + a, 0);
	const total = $derived(arrived.reduce((s, a) => s + a, 0));
	// key phrase turns orange and glows when the first update lands in the phone's feed
	const lit = $derived(!animated || active >= 0);
	const rise = (a: number, b: number) => {
		const v = animated ? ease(span(f, a, b)) : 1;
		return `opacity:${v}; transform:translateY(${(1 - v) * 12}px)`;
	};

	// Network lines (JS only): node edge -> phone edge, in box pixels
	const ROW = 64; // mobile: node row height above the phone
	const lines = $derived.by(() => {
		if (!W || !H) return [];
		const ph = mobile ? H - ROW : H;
		const pw = (ph * 200) / 410;
		const px = (W - pw) / 2;
		const py = mobile ? ROW : 0;
		return nodes.map((n, i) => {
			const nx = mobile ? ((i + 0.5) / nodes.length) * W : (n.x / 100) * W;
			const ny = mobile ? 24 : (n.y / 100) * H;
			const ex = mobile ? clamp(nx, px + 24, px + pw - 24) : nx < W / 2 ? px : px + pw;
			const ey = mobile ? py : clamp(ny, py + 60, py + ph - 60);
			const d = Math.hypot(ex - nx, ey - ny) || 1;
			const sx = nx + ((ex - nx) / d) * 22; // start on the node's edge
			const sy = ny + ((ey - ny) / d) * 22;
			return `M${sx} ${sy}L${ex} ${ey}`;
		});
	});

	onMount(() => {
		const deck = [...Array(FACES).keys()];
		for (let i = deck.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[deck[i], deck[j]] = [deck[j], deck[i]];
		}
		face = deck.slice(0, nodes.length);
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) return;
		animated = true;
		const unsnap = snapPoints(() => ({ points: Array.from({ length: STEPS + 1 }, (_, k) => geo.pinAt + (1 + k - LEAD) * geo.step) }));
		let ro: ResizeObserver | undefined;
		tick().then(() => {
			measure();
			update();
			ro = new ResizeObserver(() => {
				measure();
				update();
			});
			ro.observe(document.body);
		});
		addEventListener('scroll', onScroll, { passive: true });
		return () => {
			unsnap();
			removeEventListener('scroll', onScroll);
			ro?.disconnect();
			cancelAnimationFrame(raf);
		};
	});
</script>

<section
	bind:this={el.section}
	id="feed"
	data-theme="black"
	aria-labelledby="feed-title"
	style={animated && secH ? `height:${secH}px` : undefined}
>
	<div
		bind:this={el.stage}
		class={animated ? 'sticky top-(--layout-nav-h) h-[calc(100dvh-var(--layout-nav-h))]' : ''}
	>
		<div
			class="vc-frame grid h-full content-center items-center gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-12 md:gap-y-8 {animated ? 'py-6' : 'py-24'}"
		>
			<!-- headline -->
			<h2 id="feed-title" class="heading-lg max-md:text-[24px] max-md:leading-[30px] md:self-end" style={rise(0, 0.5)}>
				<span class="font-medium">{t('feed_claim')[0]}<span class="claim" class:lit={lit}>{t('feed_claim')[1]}</span></span>
				<span class="text-ink-muted">{t('feed_more')}</span>
			</h2>

			<!-- phone + network -->
			<div class="relative md:col-start-2 md:row-span-2 md:row-start-1" aria-hidden="true">
				<div class="box relative mx-auto w-full" bind:clientWidth={W} bind:clientHeight={H}>
					{#if lines.length}
						<svg class="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 {W} {H}" fill="none">
							{#each lines as d, n}
								{@const L = animated ? span(draw, 0.25 + n * 0.06, 0.75 + n * 0.05) : 1}
								<path {d} pathLength="1" class="net" style="stroke-dashoffset:{1 - L}" />
								{@const s = sender(n)}
								{#if s >= 0}
									{@const b = span(u[s], 0, 0.45)}
									{#if b > 0 && b < 1}
										<path {d} pathLength="1" class="pulse" style="stroke-dashoffset:{0.18 - b * 1.18}" />
									{/if}
								{/if}
							{/each}
						</svg>
					{/if}

					{#each nodes as n, i}
						<div
							class="node"
							aria-label={n.name}
							style="{pic(face[i])}; --x:{n.x}%; --y:{n.y}%; --mx:{((i + 0.5) / nodes.length) * 100}%; opacity:{animated ? span(draw, 0.2 + i * 0.06, 0.6 + i * 0.06) : 1}"
						>
							<span class="ring" style="opacity:{ring(i)}"></span>
						</div>
					{/each}

					<div class="phone text-ink">
						<PhoneLineArt t={animated ? span(draw, 0, 0.9) : 1}>
							<div class="screen relative h-full w-full">
								<p class="flex items-center justify-between px-[7%] pt-[9%] text-[5cqw] font-medium">
									{t('feed_title')}
									<span class="size-[2.4cqw] rounded-pill bg-brand"></span>
								</p>
								<div class="absolute inset-x-[6%] top-[15%] bottom-[3%]">
									<!-- older posts, pushed down as new ones arrive -->
									{#each [0, 1] as k}
										<div class="post skel" style="transform:translateY(calc({total + k} * (100% + 2.4cqw)))">
											<span class="avatar"></span>
											<span class="flex-1 space-y-[2cqw] pt-[1cqw]">
												<span class="block h-[2.6cqw] w-1/2 rounded-pill bg-line"></span>
												<span class="block h-[2.6cqw] w-4/5 rounded-pill bg-line"></span>
											</span>
										</div>
									{/each}
									{#each posts as p, i}
										{@const a = arrived[i]}
										{@const n = nodes[p.node]}
										{@const c = t('feed_posts')[i]}
										<div
											class="post"
											style="opacity:{a}; transform:translateY(calc({slot(i)} * (100% + 2.4cqw) - {(1 - a) * 45}%))"
										>
											<span class="avatar" aria-hidden="true" style={pic(face[p.node])}></span>
											<span class="min-w-0 flex-1">
												<span class="block truncate text-[4.6cqw] font-medium">{n.name}</span>
												<span class="line-clamp-2 block text-[4cqw] leading-[1.3] text-ink-muted">{c.text}</span>
												<span class="mt-[1.6cqw] flex items-center justify-between">
													<span class="tag">{c.tag}</span>
													<span class="text-[3.4cqw] text-ink-subtle">{c.time}</span>
												</span>
											</span>
										</div>
									{/each}
								</div>
							</div>
						</PhoneLineArt>
					</div>
				</div>
			</div>

			<!-- update types + platforms -->
			<div class="md:self-start">
				<ul class="border-b border-line">
					{#each t('feed_types') as ty, i}
						{@const on = animated ? i === active : true}
						<li class="flex gap-4 border-t border-line py-3 md:py-4">
							<span class="text-[11px] leading-5 transition-colors duration-(--dur-slow) {on ? 'text-brand-ink' : 'text-ink-subtle'}">0{i + 1}</span>
							<span>
								<span class="label block transition-colors duration-(--dur-slow) {on ? 'text-ink' : 'text-ink-muted'}">{ty.title}</span>
								<span class="body-sm block text-ink-muted max-md:hidden">{ty.line}</span>
							</span>
						</li>
					{/each}
				</ul>
				<div class="mt-5 flex flex-wrap items-center gap-4 md:mt-6">
					<a href="#feed" class="vc-btn vc-btn--secondary">{t('feed_cta')}</a>
					<span class="caption text-ink-subtle">{t('feed_platforms')}</span>
				</div>
			</div>

			<!-- the updates as text for assistive technology (the drawing is decorative) -->
			<ul class="sr-only" aria-label={t('feed_list_label')}>
				{#each posts as p, i}
					<li>{nodes[p.node].name}: {t('feed_posts')[i].text}</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.claim {
		transition: color 600ms var(--ease-out);
	}
	.claim.lit {
		color: var(--brand);
		animation: claim-glow 1800ms var(--ease-out);
	}
	@keyframes claim-glow {
		30% {
			text-shadow:
				0 0 14px var(--brand),
				0 0 32px color-mix(in srgb, var(--brand) 60%, transparent);
		}
	}
	/* network box: phone in the middle, nodes around it (desktop) or in a row above it (mobile) */
	.box {
		height: min(540px, 62vh);
		max-width: 640px;
	}
	.phone {
		position: absolute;
		top: 0;
		bottom: 0;
		left: 50%;
		transform: translateX(-50%);
	}
	.node {
		position: absolute;
		left: var(--x);
		top: var(--y);
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		margin: -22px 0 0 -22px;
		border: 1px solid var(--line-control);
		border-radius: 50%;
		background: var(--ground);
		font-size: 12px;
		font-weight: 500;
		color: var(--ink);
	}
	.ring {
		position: absolute;
		inset: -5px;
		border: 1.5px solid var(--brand);
		border-radius: 50%;
		box-shadow: 0 0 12px var(--brand);
	}
	@media (width < 860px) {
		.box {
			height: min(360px, 46vh); /* headline + phone + type list fit one screen */
		}
		.phone {
			top: 64px;
		}
		.node {
			left: var(--mx);
			top: 24px;
			width: 38px;
			height: 38px;
			margin: -19px 0 0 -19px;
			font-size: 11px;
		}
	}
	.net {
		stroke: var(--line-control);
		stroke-width: 1;
		stroke-dasharray: 1;
	}
	/* update travelling along a connection into the phone */
	.pulse {
		stroke: var(--brand);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-dasharray: 0.18 2;
		filter: drop-shadow(0 0 4px var(--brand)) drop-shadow(0 0 8px var(--brand));
	}
	.screen {
		container-type: inline-size;
	}
	.post {
		position: absolute;
		inset-inline: 0;
		top: 0;
		display: flex;
		gap: 3cqw;
		height: 27%;
		padding: 3.6cqw;
		border: 1px solid var(--line);
		border-radius: 5cqw;
		background: var(--surface-card);
		will-change: transform, opacity;
	}
	.skel {
		opacity: 0.5;
	}
	.avatar {
		display: grid;
		place-items: center;
		flex: none;
		width: 12cqw;
		height: 12cqw;
		border: 1px solid var(--line-control);
		border-radius: 50%;
		font-size: 4cqw;
		font-weight: 500;
	}
	.tag {
		padding: 0.4cqw 2cqw;
		border-radius: 1.5cqw;
		background: var(--brand-tint);
		color: var(--brand-ink);
		font-size: 3.2cqw;
		font-weight: 500;
	}
</style>
