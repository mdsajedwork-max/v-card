<script lang="ts">
	// "How it works" illustrations, in the page's line-art style: dark strokes on white that trace in with
	// glowing brand-colour tips (`t`, 0..1), then a small brand-colour motion (`m`, 0..1) per step.
	// `done` fades in a full-colour mockup under the strokes (faces from /profiles.svg go on top).
	import { qrPath, QR } from './NfcCard.svelte';

	let {
		step,
		t = 1,
		m = 1,
		role = 'Role',
		roleOld = '',
		roleNew = '',
		done = true
	}: { step: number; t?: number; m?: number; role?: string; roleOld?: string; roleNew?: string; done?: boolean } = $props();

	const BEAM = 0.05;
	const clamp = (v: number) => Math.min(1, Math.max(0, v));
	const len = (a: number, b: number) => clamp((t - a) / (b - a));
	const mo = (a: number, b: number) => clamp((m - a) / (b - a));
	const rr = (x: number, y: number, w: number, h: number, r: number) =>
		`M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
	const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
	// phone outline: body, screen, notch
	const phone = (x: number, y: number, w: number, h: number) => [
		rr(x, y, w, h, w * 0.18),
		rr(x + 5, y + 5, w - 10, h - 10, w * 0.13),
		rr(x + w / 2 - 12, y + 9, 24, 5, 2.5)
	];
</script>

{#snippet line(d: string, a: number, b: number)}
	{@const L = len(a, b)}
	<path {d} pathLength="1" class="ln" style="stroke-dashoffset:{1 - L}" />
	{#if L > 0 && L < 1}
		<path {d} pathLength="1" class="tip" style="stroke-dasharray:{BEAM} 2; stroke-dashoffset:{BEAM - L}" />
	{/if}
{/snippet}

{#snippet lines(ds: string[], a: number, b: number)}
	{#each ds as d, i}
		{@render line(d, a + i * 0.06, b + i * 0.06)}
	{/each}
{/snippet}

<!-- phone outline; finished, the screen line fades and the screen fill runs to a thin bezel -->
{#snippet phoneLines(x: number, y: number, w: number, h: number, a: number, b: number)}
	{@const [body, screen, notch] = phone(x, y, w, h)}
	{@render line(body, a, b)}
	<g class="fin" style="opacity:{done ? 0 : 1}">{@render line(screen, a + 0.06, b + 0.06)}</g>
	{@render line(notch, a + 0.12, b + 0.12)}
{/snippet}

<!-- face k from the /profiles.svg sheet (5x3 grid), cropped to a circle at (cx, cy) -->
{#snippet face(cx: number, cy: number, r: number, k: number)}
	{@const x = 87.17 + 124.18 * (k % 5)}
	{@const y = 79.05 + 120.7 * Math.floor(k / 5)}
	<svg x={cx - r} y={cy - r} width={2 * r} height={2 * r} viewBox="{x - 46} {y - 46} 92 92">
		<clipPath id="sa{step}-{k}"><circle cx={x} cy={y} r="46" /></clipPath>
		<image href="/profiles.svg" width="671.081" height="400" clip-path="url(#sa{step}-{k})" />
	</svg>
{/snippet}

<svg viewBox="0 0 320 220" fill="none" class="block h-auto w-full overflow-visible" aria-hidden="true">
	<!-- colour finish, under the strokes -->
	<g class="fin" stroke="none" style="opacity:{done ? 1 : 0}">
		{#if step === 1}
			<path d={rr(214, 40, 82, 160, 14.76)} fill="var(--ink)" />
			<path d={rr(216, 42, 78, 156, 12.76)} fill="var(--surface-card)" />
			<rect x="228" y="64" width="40" height="4" rx="2" fill="var(--line)" />
			<path d={rr(225, 118, 60, 26, 7)} fill="var(--surface-sunken)" />
			<rect x="248" y="125" width="30" height="4" rx="2" fill="var(--ink-subtle)" />
			<rect x="248" y="133" width="20" height="3" rx="1.5" fill="var(--line-control)" />
			<g transform="rotate(-14 110 76)"><path d={rr(45, 35, 130, 82, 9)} fill="var(--art-ember)" /></g>
		{:else if step === 2}
			{#each [[106, 14, 70], [214, -14, 178]] as [cx, a, x]}
				<g transform="rotate({a} {cx} 120)">
					<path d={rr(x, 40, 72, 150, 12.96)} fill="var(--ink)" />
					<path d={rr(x + 2, 42, 68, 146, 10.96)} fill="var(--surface-card)" />
					<rect x={cx - 12} y="104" width="24" height="4" rx="2" fill="var(--ink-subtle)" />
					<rect x={cx - 8} y="112" width="16" height="3" rx="1.5" fill="var(--line-control)" />
					<path d={rr(cx - 20, 150, 40, 12, 4)} fill="var(--ink)" />
				</g>
			{/each}
		{:else if step === 3}
			<path d={rr(24, 64, 132, 84, 9)} fill="var(--art-matte)" />
			<path d={rr(196, 28, 86, 170, 15.48)} fill="var(--ink)" />
			<path d={rr(198, 30, 82, 166, 13.48)} fill="var(--surface-sunken)" />
			<path d={rr(213, 88, 52, 34, 5)} fill="var(--art-matte)" />
			<rect x="232" y="98" width="14" height="14" rx="1" fill="var(--art-cream)" />
			<path d="M209 84v-6h6M269 84v-6h-6M209 126v6h6M269 126v6h-6" stroke="var(--ink-subtle)" stroke-width="1.6" stroke-linecap="round" />
			<circle cx="239" cy="174" r="8" fill="var(--ink)" />
		{:else if step === 4}
			<path d={rr(36, 16, 92, 188, 16.56)} fill="var(--ink)" />
			<path d={rr(38, 18, 88, 184, 14.56)} fill="var(--surface-card)" />
			<path d={rr(214, 46, 86, 120, 10)} fill="var(--surface-sunken)" />
		{:else}
			<path d={rr(16, 40, 176, 134, 9)} fill="var(--surface-card)" />
			<path d={rr(16, 40, 176, 20, 9)} fill="var(--ground-alt)" />
			<rect x="16" y="50" width="176" height="10" fill="var(--ground-alt)" />
			<circle cx="30" cy="50" r="2.5" fill="var(--art-ember)" />
			<circle cx="39" cy="50" r="2.5" fill="var(--art-sun)" />
			<circle cx="48" cy="50" r="2.5" fill="var(--art-peach)" />
			<path d={rr(34, 92, 140, 24, 5)} fill="var(--ground)" />
			{#each [[130, 110], [140, 80], [150, 96]] as [y, w]}
				<rect x="34" {y} width={w} height="4" rx="2" fill="var(--line)" />
			{/each}
			<g transform="rotate(6 258 104)"><path d={rr(210, 72, 100, 64, 8)} fill="var(--art-sun)" /></g>
		{/if}
	</g>
	<g stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
		{#if step === 1}
			<!-- card tilting onto a phone -->
			{@render phoneLines(214, 40, 82, 160, 0.3, 0.8)}
			<g transform="rotate(-14 110 76)">
				{@render line(rr(45, 35, 130, 82, 9), 0, 0.5)}
				{@render lines(['M58 52H98', 'M58 98H122', 'M58 107H100'], 0.35, 0.7)}
			</g>
		{:else if step === 2}
			<!-- two phones meeting -->
			<g transform="rotate(14 106 120)">{@render phoneLines(70, 40, 72, 150, 0, 0.6)}</g>
			<g transform="rotate(-14 214 120)">{@render phoneLines(178, 40, 72, 150, 0.15, 0.75)}</g>
		{:else if step === 3}
			<!-- card back with QR, phone scanning it -->
			{@render line(rr(24, 64, 132, 84, 9), 0, 0.5)}
			{@render phoneLines(196, 28, 86, 170, 0.2, 0.75)}
			<svg x="66" y="82" width="48" height="48" viewBox="0 0 {QR} {QR}" shape-rendering="crispEdges">
				<path d={qrPath} stroke="none" class="tint" style="fill:{done ? 'var(--art-cream)' : 'currentColor'}; opacity:{len(0.45, 0.9)}" />
			</svg>
		{:else if step === 4}
			<!-- profile open on their phone (left), their contacts list (right) -->
			{@render phoneLines(36, 16, 92, 188, 0, 0.5)}
			{@render line(circle(82, 62, 14), 0.3, 0.6)}
			{@render lines(['M62 92H102', 'M68 101H96', 'M56 120H108', 'M56 130H96'], 0.4, 0.7)}
			{@render line(rr(56, 152, 52, 16, 5), 0.55, 0.8)}
			{@render line(rr(214, 46, 86, 120, 10), 0.2, 0.6)}
			<path d={rr(200, 58, 96, 134, 10)} stroke="none" class="tint" style="fill:{done ? 'var(--surface-card)' : 'var(--ground)'}" />
			{@render line(rr(200, 58, 96, 134, 10), 0.25, 0.65)}
			{@render lines(['M214 76H252', circle(220, 124, 6), 'M232 124H280', circle(220, 146, 6), 'M232 146H272', circle(220, 168, 6), 'M232 168H266'], 0.45, 0.85)}
		{:else}
			<!-- browser editing the role, card beside it -->
			{@render line(rr(16, 40, 176, 134, 9), 0, 0.5)}
			{@render lines(['M16 60H192', circle(30, 50, 2.5), circle(39, 50, 2.5), circle(48, 50, 2.5)], 0.2, 0.55)}
			{@render line(rr(34, 92, 140, 24, 5), 0.4, 0.75)}
			<g transform="rotate(6 258 104)">
				{@render line(rr(210, 72, 100, 64, 8), 0.3, 0.7)}
				{@render lines(['M220 84H252', 'M220 112H272'], 0.55, 0.85)}
			</g>
		{/if}
	</g>

	<!-- faces, over the strokes (inside their outline circles) -->
	<g class="fin" style="opacity:{done ? 1 : 0}">
		{#if step === 1}
			{@render face(236, 131, 8, 0)}
		{:else if step === 2}
			<g transform="rotate(14 106 120)">{@render face(106, 84, 12, 3)}</g>
			<g transform="rotate(-14 214 120)">{@render face(214, 84, 12, 7)}</g>
		{:else if step === 4}
			<path d={rr(56, 152, 52, 16, 5)} fill="var(--ink)" />
			{@render face(82, 62, 13, 5)}
			{@render face(220, 124, 5.4, 10)}
			{@render face(220, 146, 5.4, 12)}
			{@render face(220, 168, 5.4, 14)}
		{/if}
	</g>

	<!-- brand-colour motion -->
	<g stroke="var(--brand)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="glow fin" style="opacity:{done ? 0.35 : 1}">
		{#if step === 1}
			{#each ['M180 82a18 18 0 0 1 0 28', 'M188 74a30 30 0 0 1 0 44', 'M196 66a42 42 0 0 1 0 60'] as d, i}
				<path {d} style="opacity:{mo(i * 0.22, i * 0.22 + 0.4)}" />
			{/each}
		{:else if step === 2}
			<path d="M140 64Q160 30 180 64" pathLength="1" stroke-dasharray="0.22 2" style="stroke-dashoffset:{0.22 - mo(0, 0.8) * 1.22}" />
			{#if m > 0.75}
				<g style="opacity:{mo(0.75, 1)}"><path d="M160 30v-8M160 50v8M150 40h-8M170 40h8" /></g>
			{/if}
		{:else if step === 3}
			{@const o = (1 - mo(0, 0.8)) * 12}
			<path d="M{56 - o} {84 - o}v-10h10 M{124 + o} {84 - o}v-10h-10 M{56 - o} {128 + o}v10h10 M{124 + o} {128 + o}v10h-10" transform="translate(0 0)" style="opacity:{mo(0, 0.3)}" />
		{:else if step === 4}
			{@const fly = mo(0.25, 0.75)}
			{@const fx = 82 + (248 - 82) * fly}
			{@const fy = 160 + (100 - 160) * fly - Math.sin(fly * Math.PI) * 46}
			<rect x="56" y="152" height="16" rx="5" width={52 * mo(0, 0.25)} fill="var(--brand)" stroke="none" />
			{#if fly > 0}
				<g transform="translate({fx} {fy}) scale({0.75 + 0.25 * fly})" style="opacity:{Math.min(1, fly * 4)}">
					<path d={rr(-36, -12, 72, 24, 6)} fill="var(--ground)" />
					<path d={circle(-24, 0, 6)} />
					<path d="M-12 0H26" />
				</g>
			{/if}
			<g style="opacity:{mo(0.75, 1)}">
				<path d={circle(296, 52, 10)} fill="var(--brand)" stroke="none" />
				<path d="M291 52l3.5 3.5l6.5-7" stroke="var(--on-brand)" stroke-width="1.8" />
			</g>
		{:else}
			<path d="M176 104C196 104 196 104 214 104" pathLength="1" stroke-dasharray="0.3 2" style="stroke-dashoffset:{0.3 - mo(0, 0.7) * 1.3}" />
		{/if}
	</g>

	<!-- small labels (real text, decorative) -->
	{#if step === 5}
		<text x="34" y="86" class="lbl" fill="currentColor" style="opacity:{len(0.4, 0.8) * 0.6}">{role}</text>
		<text x="42" y="108" class="lbl" fill="currentColor" style="opacity:{len(0.6, 0.9) * (1 - mo(0, 0.3))}">{roleOld}</text>
		<text x="42" y="108" class="lbl" fill="currentColor" style="opacity:{mo(0, 0.3)}">{roleNew}</text>
		<g transform="rotate(6 258 104)">
			<text x="220" y="127" class="lbl sm" fill="currentColor" style="opacity:{len(0.7, 1) * (1 - mo(0.7, 1))}">{roleOld}</text>
			<text x="220" y="127" class="lbl sm" fill={done ? 'var(--ink)' : 'var(--brand-ink)'} style="opacity:{mo(0.7, 1)}">{roleNew}</text>
		</g>
	{/if}
</svg>

<style>
	.ln {
		stroke-dasharray: 1;
	}
	.fin {
		transition: opacity 600ms var(--ease-out, ease-out);
	}
	.tint {
		transition: fill 600ms ease-out;
	}
	.tip {
		stroke: var(--brand);
		stroke-width: 2.8;
		filter: drop-shadow(0 0 3px var(--brand)) drop-shadow(0 0 6px var(--brand));
	}
	.glow {
		filter: drop-shadow(0 0 3px color-mix(in srgb, var(--brand) 60%, transparent));
	}
	.lbl {
		font-size: 10px;
		font-weight: 500;
	}
	.lbl.sm {
		font-size: 8px;
	}
</style>
