<script module lang="ts">
	export type Finish = 'matte' | 'ember' | 'peach' | 'sun' | 'umber';
	export type Texture = 'pvc' | 'metal' | 'bamboo';

	// Dummy QR for the card back (placeholder, not scannable): 21x21 modules with the three finder
	// squares and timing lines of a real QR, the rest from a fixed pseudo-random seed.
	export const QR = 21;
	export const qrPath = (() => {
		const finder = (x: number, y: number) =>
			[[0, 0], [14, 0], [0, 14]].some(([fx, fy]) => {
				const dx = x - fx, dy = y - fy;
				if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return false;
				return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
			});
		const inFinderZone = (x: number, y: number) =>
			(x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
		let seed = 7;
		const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
		let d = '';
		for (let y = 0; y < QR; y++)
			for (let x = 0; x < QR; x++) {
				const dark = inFinderZone(x, y)
					? finder(x, y)
					: x === 6 || y === 6
						? (x + y) % 2 === 0
						: rnd() < 0.5;
				if (dark) d += `M${x} ${y}h1v1h-1z`;
			}
		return d;
	})();
</script>

<script lang="ts">
	import Logo from './Logo.svelte';
	// NFC card face (v-card design system: imagery, card face). Decorative: the parent carries the label.

	let {
		name = 'Tahmid Rahman',
		meta = 'Product Lead · Dhaka',
		finish = 'matte',
		texture = 'pvc',
		tilt = true,
		side = 'front'
	}: {
		name?: string;
		meta?: string;
		finish?: Finish;
		texture?: Texture;
		tilt?: boolean;
		side?: 'front' | 'back';
	} = $props();

	// Dark faces keep the orange logo; light/orange faces render it in one dark ink so it stays visible.
	const faces: Record<Finish, string> = {
		matte: 'bg-art-matte text-art-cream',
		ember: 'bg-art-ember text-on-brand mono-logo',
		peach: 'bg-art-peach text-on-brand mono-logo',
		sun: 'bg-art-sun text-on-brand mono-logo',
		umber: 'bg-art-umber text-art-cream'
	};

	let el: HTMLDivElement;
	let rx = $state(0);
	let ry = $state(0);
	let gx = $state(50);
	let gy = $state(30);

	const canTilt = () =>
		tilt &&
		matchMedia('(hover: hover) and (pointer: fine)').matches &&
		!matchMedia('(prefers-reduced-motion: reduce)').matches;

	function onMove(e: PointerEvent) {
		if (!canTilt()) return;
		const r = el.getBoundingClientRect();
		const px = (e.clientX - r.left) / r.width;
		const py = (e.clientY - r.top) / r.height;
		ry = (px - 0.5) * 18; // ±9deg
		rx = (0.5 - py) * 18;
		gx = px * 100;
		gy = py * 100;
	}

	function onLeave() {
		rx = ry = 0;
		gx = 50;
		gy = 30;
	}
</script>

<div
	bind:this={el}
	aria-hidden="true"
	onpointermove={onMove}
	onpointerleave={onLeave}
	class="card relative aspect-[1.586] w-full overflow-hidden rounded-lg text-left shadow-card {faces[finish]}"
	style="--rx:{rx}deg; --ry:{ry}deg; --gx:{gx}%; --gy:{gy}%"
>
	{#if texture !== 'pvc'}<span class="tex-{texture} absolute inset-0"></span>{/if}
	<span class="glare absolute inset-0"></span>
	{#if side === 'back'}
		<!-- Back: QR code (the NFC fallback) -->
		<span class="absolute inset-0 flex flex-col items-center justify-center gap-[4%]">
			<span class="rounded-[8%] bg-white p-[2.5%] shadow-sm">
				<svg class="block aspect-square h-auto w-[clamp(64px,30cqw,120px)]" width="120" height="120" viewBox="0 0 {QR} {QR}" shape-rendering="crispEdges">
					<path d={qrPath} fill="#0a0a0a" />
				</svg>
			</span>
			<span class="text-[clamp(9px,3.4cqw,12px)] opacity-80">Scan to save contact</span>
		</span>
		<Logo label="" class="absolute right-[7%] bottom-[9%] h-auto w-[18%] opacity-90" />
	{:else}
	<Logo label="" class="absolute top-[9%] left-[7%] h-auto w-[30%]" />
	<svg
		class="absolute top-[8%] right-[7%] w-[8.5%]"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.5"
		stroke-linecap="round"
	>
		<path d="M8.5 7.5a6 6 0 0 1 0 9" /><path d="M12 5a9.5 9.5 0 0 1 0 14" /><path d="M15.5 2.5a13 13 0 0 1 0 19" />
		<circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none" />
	</svg>
	<span class="absolute bottom-[9%] left-[7%]">
		<span class="block text-[clamp(14px,6.2cqw,22px)] leading-tight font-normal tracking-tight">{name}</span>
		<span class="block text-[clamp(10px,3.6cqw,13px)] opacity-75">{meta}</span>
	</span>
	{/if}
</div>

<style>
	.card {
		container-type: inline-size;
		transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
		transition: transform var(--dur-slow) var(--ease-out);
	}
	.card {
		--logo-muted: color-mix(in srgb, currentColor 70%, transparent);
	}
	.mono-logo {
		--logo-accent: currentColor;
	}
	/* Material shows in the surface: brushed grain for metal, wood grain for bamboo */
	.tex-metal {
		background:
			repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.09) 0 1px, transparent 1px 3px),
			linear-gradient(115deg, rgba(255, 255, 255, 0.12), transparent 45%, rgba(0, 0, 0, 0.06));
	}
	.tex-bamboo {
		background:
			repeating-radial-gradient(ellipse 140% 40% at 15% 115%, rgba(0, 0, 0, 0.14) 0 1.5px, transparent 1.5px 9px),
			repeating-linear-gradient(8deg, rgba(255, 255, 255, 0.04) 0 2px, transparent 2px 14px);
	}
	.glare {
		background: radial-gradient(circle at var(--gx) var(--gy), rgba(255, 255, 255, 0.22), transparent 55%);
		transition: background var(--dur-base) var(--ease-out);
	}
</style>
