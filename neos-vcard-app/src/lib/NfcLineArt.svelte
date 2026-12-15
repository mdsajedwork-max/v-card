<script lang="ts">
	// From the landing page (neos-vcard), unchanged apart from the import path. X-ray of an NFC card that matches the real card face (NfcCard): same corner radius, the traced
	// logo and NFC mark at the same spots, the name/meta in outline type, plus the antenna coil and chip
	// that sit inside. `t` (0..1) draws everything in order; a glowing brand-colour beam leads each line
	// as it forms. `pulse` (0..1) runs a signal around the outer coil.
	// All strokes use pathLength="1", so drawing is stroke-dashoffset 1 -> 0.
	import { logoPaths } from '#lib/logo-paths.js';

	let {
		t = 1,
		pulse = 0,
		beaming = false,
		name = '',
		meta = ''
	}: { t?: number; pulse?: number; beaming?: boolean; name?: string; meta?: string } = $props();

	let w = $state(480); // rendered width, for the card's 16px corner radius in viewBox units
	const W = 317;
	const H = 200;
	const BEAM = 0.06; // beam length as a fraction of each path

	const clamp = (v: number) => Math.min(1, Math.max(0, v));
	const len = (a: number, b: number) => clamp((t - a) / (b - a)); // drawn fraction of a stroke
	const rr = (x: number, y: number, w: number, h: number, r: number) =>
		`M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

	const radius = $derived(Math.min(30, (16 * W) / Math.max(1, w)));
	// antenna coil: 4 loops inset from the edge
	const loops = [14, 21, 28, 35].map((i, n) => ({ d: rr(i, i, W - 2 * i, H - 2 * i, Math.max(4, 12 - n * 2)), a: 0.12 + n * 0.07 }));
	// printed face positions, same percentages as NfcCard: logo top 9% / left 7% / width 30%; NFC mark top 8% / right 7% / width 8.5%
	const logoX = W * 0.07, logoY = H * 0.09, logoS = (W * 0.3) / 122;
	const nfcS = (W * 0.085) / 24, nfcX = W - W * 0.07 - 24 * nfcS, nfcY = H * 0.08;
	const nfcPaths = ['M8.5 7.5a6 6 0 0 1 0 9', 'M12 5a9.5 9.5 0 0 1 0 14', 'M15.5 2.5a13 13 0 0 1 0 19', 'M5 10.8a1.2 1.2 0 1 0 0.01 0'];
	const sweep = (a: number, b: number) => len(a, b);
</script>

{#snippet line(d: string, a: number, b: number)}
	{@const L = len(a, b)}
	<path {d} pathLength="1" class="ln" style="stroke-dashoffset:{1 - L}" />
	{#if L > 0 && L < 1}
		<path {d} pathLength="1" class="beam" style="stroke-dasharray:{BEAM} 2; stroke-dashoffset:{BEAM - L}" />
	{/if}
{/snippet}

{#snippet beamText(L: number)}
	{#if L > 0 && L < 1}<span class="tbeam" style="left:{L * 100}%"></span>{/if}
{/snippet}

<div class="art relative" bind:clientWidth={w}>
	<svg viewBox="0 0 {W} {H}" fill="none" class="block h-auto w-full overflow-visible" aria-hidden="true">
		<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="--sw:1.1" stroke-width="1.1">
			<!-- card outline -->
			{@render line(rr(0.75, 0.75, W - 1.5, H - 1.5, radius), 0, 0.3)}

			<!-- antenna coil (inside the card), kept faint -->
			<g opacity="0.25">
				{#each loops as l}
					{@render line(l.d, l.a, l.a + 0.3)}
				{/each}
				<!-- bridge from the inner loop across the coil to the chip -->
				{@render line('M282 130 H303', 0.5, 0.62)}
				{@render line('M282 120 V130', 0.5, 0.62)}
			</g>

			<!-- printed face: logo and NFC mark traced -->
			<g transform="translate({logoX} {logoY}) scale({logoS})" style="--sw:{1.1 / logoS}" stroke-width={1.1 / logoS}>
				{#each logoPaths as p, i}
					{@render line(p.d, 0.5 + i * 0.03, 0.75 + i * 0.03)}
				{/each}
			</g>
			<g transform="translate({nfcX} {nfcY}) scale({nfcS})" style="--sw:{1.1 / nfcS}" stroke-width={1.1 / nfcS}>
				{#each nfcPaths as d, i}
					{@render line(d, 0.6 + i * 0.04, 0.78 + i * 0.04)}
				{/each}
			</g>
		</g>

		<!-- chip (brand colour) -->
		<g stroke="var(--brand)" stroke-linejoin="round" stroke-linecap="round" style="--sw:1.3" stroke-width="1.3" class:beaming>
			{@render line(rr(252, 96, 30, 24, 3), 0.45, 0.62)}
			{@render line(rr(261, 103, 12, 10, 1.5), 0.55, 0.7)}
			{@render line('M252 104 H246 M252 112 H246 M282 104 H288', 0.55, 0.7)}
		</g>

		<!-- signal pulse along the outer coil -->
		{#if pulse > 0}
			<path
				d={loops[0].d}
				pathLength="1"
				stroke="var(--brand)"
				stroke-width="2.5"
				stroke-linecap="round"
				stroke-dasharray="0.14 0.86"
				class="glow"
				style="stroke-dashoffset:{-pulse}; opacity:{Math.min(1, pulse * 4, (1 - pulse) * 4)}"
			/>
		{/if}
	</svg>

	<!-- name and meta in outline type, same position and size as on the real card; revealed by a sweeping beam -->
	{#if name}
		<span class="absolute bottom-[9%] left-[7%] text-left">
			<span class="relative block">
				<span class="otext block text-[clamp(14px,6.2cqw,22px)] leading-tight font-normal tracking-tight" style="clip-path:inset(0 {(1 - sweep(0.7, 0.9)) * 100}% 0 0)">{name}</span>
				{@render beamText(sweep(0.7, 0.9))}
			</span>
			<span class="relative block">
				<span class="otext block text-[clamp(10px,3.6cqw,13px)]" style="clip-path:inset(0 {(1 - sweep(0.78, 0.95)) * 100}% 0 0)">{meta}</span>
				{@render beamText(sweep(0.78, 0.95))}
			</span>
		</span>
	{/if}
</div>

<style>
	.art {
		container-type: inline-size; /* text sizes in cqw, like NfcCard */
	}
	.ln {
		stroke-dasharray: 1;
	}
	/* the glowing tip that draws each line */
	.beam {
		stroke: var(--brand);
		stroke-width: calc(var(--sw) * 2.4);
		stroke-linecap: round;
		filter: drop-shadow(0 0 3px var(--brand)) drop-shadow(0 0 6px var(--brand));
	}
	/* chip beams once settled: first beam together with the "One tap." glow (~0.5s), then every 3.6s */
	.beaming {
		animation: chip-beam 3.6s var(--ease-in-out) infinite;
	}
	@keyframes chip-beam {
		0%,
		40%,
		100% {
			filter: drop-shadow(0 0 0 transparent);
		}
		14% {
			filter: drop-shadow(0 0 4px var(--brand)) drop-shadow(0 0 10px var(--brand));
		}
		26% {
			filter: drop-shadow(0 0 1px var(--brand));
		}
	}
	.glow {
		filter: drop-shadow(0 0 4px var(--brand));
	}
	.otext {
		color: transparent;
		/* not currentColor: that's the transparent fill above */
		-webkit-text-stroke: 0.7px var(--ink);
		white-space: nowrap;
	}
	.tbeam {
		position: absolute;
		top: 0;
		bottom: 0;
		width: 2px;
		margin-left: -1px;
		border-radius: 2px;
		background: var(--brand);
		box-shadow:
			0 0 6px var(--brand),
			0 0 12px var(--brand);
	}
</style>
