<script lang="ts">
	// Section 8: "The upgrade". Paper cards vs other NFC cards vs V Card, V Card as a glowing column.
	// All information is visible on arrival (the table fades in once as the section comes into view).
	// Pinned on desktop: scrolling sweeps an orange focus band down the rows (nothing is ever hidden),
	// then the summary and headline glow. Scroll-linked, reversible.
	// Mobile: not pinned; a "vs Paper | vs Other NFC" switch with the full list. No JS / reduced motion: static.
	import { onMount, tick } from 'svelte';
	import { snapPoints } from '#lib/snap.js';
	import { t } from '#lib/i18n.svelte.js';
	import { rows, type Kind } from '#lib/data/compare.js';

	const LEAD = 0.4;
	const STEPS = 2; // pinned scroll steps for the focus sweep
	const N = rows.length;
	const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

	let animated = $state(false);
	let raw = $state(STEPS + LEAD);
	let secH = $state(0);
	let vs = $state(0); // mobile: 0 = vs Paper, 1 = vs Other NFC
	let pin = $state(false); // desktop only
	const el = {} as Record<'section' | 'stage', HTMLElement>;
	const geo = { pinAt: 0, step: 1 };

	function measure() {
		if (!el.section || !el.stage) return;
		const nav = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
		geo.step = innerHeight * (innerWidth < 640 ? 0.8 : 1);
		geo.pinAt = el.section.getBoundingClientRect().top + scrollY - nav;
		pin = innerWidth >= 860;
		secH = pin ? el.stage.offsetHeight + (STEPS + LEAD) * geo.step + 200 : 0; // + short hold at the end
	}
	let raf = 0;
	const update = () => {
		raf = 0;
		raw = (scrollY - geo.pinAt) / geo.step;
	};
	const onScroll = () => {
		if (!raf) raf = requestAnimationFrame(update);
	};

	// arrival: everything fades in as the section reaches the pin point (fully shown when it pins)
	const E = $derived(animated ? ease(clamp((raw + 0.6) / 0.6)) : 1);
	// focus sweep: a row position travelling from the first row to the last across the pinned steps
	const fr = $derived(pin ? (clamp((raw - LEAD) / STEPS) * (N - 1)) : -9);
	const focus = (r: number) => (pin && raw > LEAD - 0.2 ? Math.max(0, 1 - Math.abs(r - fr)) : 0);
	const done = $derived(!animated || !pin || raw - LEAD >= STEPS - 0.1);
	const show = (x: number) => `opacity:${x}; transform:translateY(${(1 - x) * 8}px)`;

	// pointer: the V Card column lifts and tilts toward the pointer (anywhere in the section)
	let mx = $state(0);
	const canMove = () =>
		matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
	function onMove(e: PointerEvent) {
		if (!canMove()) return;
		const r = (el.stage ?? (e.currentTarget as HTMLElement)).getBoundingClientRect();
		mx = (e.clientX - r.left) / r.width - 0.5;
	}

	onMount(() => {
		const html = document.documentElement;
		if (!html.classList.contains('js') || html.classList.contains('reduced')) return;
		animated = true;
		const unsnap = snapPoints(() =>
			pin
				? { points: [geo.pinAt + (LEAD + STEPS) * geo.step] } // one stop: every row lights up on the way in
				: { points: [geo.pinAt], free: [geo.pinAt, geo.pinAt + el.section.offsetHeight] });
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

{#snippet value(kind: Kind, text: string)}
	{#if kind === 'no'}
		<span class="flex items-center gap-2 text-ink-subtle"><span class="dash" aria-hidden="true"></span><span class="sr-only">{t('cmp_no')}</span></span>
	{:else if kind === 'partial'}
		<span class="flex items-center gap-2 text-ink-muted"><span class="half" aria-hidden="true"></span>{text}</span>
	{:else}
		<span class="text-ink-muted">{text}</span>
	{/if}
{/snippet}

{#snippet yes(text: string, f: number)}
	<span class="flex items-center gap-2.5 text-ink">
		<span class="tick" style="transform:scale({1 + 0.2 * f}); box-shadow:0 0 {14 * f}px var(--brand)" aria-hidden="true">
			<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5l2.5 2.5L12 5.5" /></svg>
		</span>
		<span>{text}</span>
	</span>
{/snippet}

<section
	bind:this={el.section}
	id="compare"
	data-theme="black"
	aria-labelledby="compare-title"
	style={pin && secH ? `height:${secH}px` : undefined}
	onpointermove={onMove}
	onpointerleave={() => (mx = 0)}
>
	<div bind:this={el.stage} class="relative {pin ? 'sticky top-(--layout-nav-h) h-[calc(100dvh-var(--layout-nav-h))]' : ''}">
		<div class="vc-frame flex h-full flex-col justify-center {pin ? 'py-6' : 'py-24'}">
			<h2 id="compare-title" class="heading-lg max-md:text-[24px] max-md:leading-[30px]" style={animated ? show(E) : undefined}>
				<span class="claim font-medium" class:lit={done}>{t('cmp_title')[0]}</span>
				<span class="text-ink-muted">{t('cmp_title')[1]}</span>
			</h2>

			<!-- desktop / tablet: table with the V Card column raised -->
			<div class="relative mt-8 max-md:hidden">
				<div
					class="vcol"
					style="transform:translateY(-4px) perspective(900px) rotateY({mx * 5}deg) scaleY({E}); opacity:{E}"
					aria-hidden="true"
				></div>
				<table class="relative w-full table-fixed text-left text-[14px]" style={animated ? show(E) : undefined}>
					<colgroup><col class="w-[26%]" /><col class="w-[22%]" /><col class="w-[22%]" /><col class="w-[30%]" /></colgroup>
					<thead>
						<tr>
							{#each t('cmp_cols') as c, i}
								<th scope="col" class="px-4 pt-5 pb-3 font-normal {i === 3 ? 'label text-ink' : 'caption text-ink-subtle uppercase'}">
									{#if i === 3}<span class="inline-flex items-center gap-1.5"><span class="size-2 rounded-pill bg-brand"></span>{c}</span>{:else}{c}{/if}
								</th>
							{/each}
						</tr>
					</thead>
					<tbody>
						{#each t('cmp_rows') as row, r}
							{@const f = focus(r)}
							<tr class="row border-t border-line" style="--f:{f}">
								<th scope="row" class="px-4 py-3 font-normal text-ink">{row.label}</th>
								<td class="px-4 py-3">{@render value(rows[r].paper, row.paper)}</td>
								<td class="px-4 py-3">{@render value(rows[r].other, row.other)}</td>
								<td class="vcell px-4 py-3">{@render yes(row.vcard, f)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>

			<!-- mobile: switch + paired rows -->
			<div class="mt-6 md:hidden">
				<div class="relative grid grid-cols-2 rounded-sm bg-surface-sunken p-0.5">
					<span class="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-sm bg-brand transition-transform duration-(--dur-slow) ease-(--ease-out)" style="transform:translateX({vs * 100}%)"></span>
					{#each t('cmp_vs') as label, i}
						<button type="button" aria-pressed={vs === i} onclick={() => (vs = i)} class="label relative h-9 rounded-sm transition-colors duration-(--dur-base) {vs === i ? 'text-on-brand' : 'text-ink-muted'}">{label}</button>
					{/each}
				</div>
				<ul class="mt-4">
					{#each t('cmp_rows') as row, r}
						<li class="grid grid-cols-2 gap-3 border-t border-line py-2.5 text-[13px]">
							<span class="col-span-2 caption text-ink-subtle">{row.label}</span>
							<span>{@render value(vs ? rows[r].other : rows[r].paper, vs ? row.other : row.paper)}</span>
							<span>{@render yes(row.vcard, 0)}</span>
						</li>
					{/each}
				</ul>
			</div>

			<p class="mt-6 text-center text-ink-muted" style={animated ? show(E) : undefined}>{t('cmp_summary')}</p>
		</div>
	</div>
</section>

<style>
	/* the V Card column as one raised card: edge, surface and glow behind the last column */
	.vcol {
		position: absolute;
		top: 0;
		bottom: 0;
		right: 0;
		width: 30%;
		border: 1px solid var(--brand);
		border-radius: var(--radius-md);
		background: var(--surface-card);
		box-shadow: var(--shadow-glow);
		transform-origin: top;
		transition: transform var(--dur-slow) var(--ease-out);
	}
	/* focus sweep: a soft orange wash on the focused row, strongest in the V Card cell */
	.row > * {
		background: color-mix(in srgb, var(--brand) calc(var(--f, 0) * 5%), transparent);
	}
	.row > .vcell {
		background: color-mix(in srgb, var(--brand) calc(var(--f, 0) * 10%), transparent);
	}
	.row th,
	.row td {
		transition: background-color var(--dur-fast) var(--ease-out);
	}
	.row:hover th,
	.row:hover td:not(.vcell) {
		background: var(--surface-card);
	}
	.tick {
		display: grid;
		place-items: center;
		flex: none;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: var(--brand);
		color: var(--on-brand);
	}
	.tick svg {
		width: 12px;
		height: 12px;
	}
	.dash {
		width: 14px;
		height: 1.5px;
		border-radius: 1px;
		background: currentColor;
	}
	.half {
		flex: none;
		width: 12px;
		height: 12px;
		border: 1.5px solid currentColor;
		border-radius: 50%;
		background: linear-gradient(90deg, currentColor 50%, transparent 50%);
	}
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
</style>
