<script lang="ts">
	// A field of 0 and 1 glyphs in the brand colour (the landing page's DotMatrix), filling its parent:
	// strongest round a centre (cx, cy as fractions of the box) and fading out by `radius` (a fraction of
	// the box's longer side). ripple() sends a ring out from a point (the centre by default) that grows
	// the glyphs as it passes. The frame loop runs only while a ring lives and the field is on screen;
	// nothing ripples under reduced motion. Decorative.
	import { onMount } from 'svelte';

	let { cx = 0.5, cy = 0.5, radius = 0.6, strength = 0.45 }: { cx?: number; cy?: number; radius?: number; strength?: number } = $props();

	let canvas: HTMLCanvasElement;
	const GAP = 12;
	const LIFE = 1300; // ms
	const SPEED = 0.2; // px/ms
	let ctx: CanvasRenderingContext2D;
	let dots: { x: number; y: number; a: number; b: string }[] = [];
	let rings: { t: number; amp: number; x: number; y: number }[] = [];
	let w = 0;
	let h = 0;
	let color = '243,146,77';
	let raf = 0;
	let visible = true;
	const smooth = (v: number) => v * v * (3 - 2 * v);
	const reduced = () => document.documentElement.classList.contains('reduced');

	function layout() {
		w = canvas.offsetWidth;
		h = canvas.offsetHeight;
		const dpr = devicePixelRatio || 1;
		canvas.width = w * dpr;
		canvas.height = h * dpr;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		const m = /^#([0-9a-f]{6})/i.exec(getComputedStyle(canvas).getPropertyValue('--brand').trim());
		if (m) color = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)).join(',');
		const R = Math.max(w, h) * radius;
		dots = [];
		for (let row = 0, y = GAP / 2; y < h; row++, y += GAP) {
			for (let x = row % 2 ? GAP : GAP / 2; x < w; x += GAP) {
				const a = smooth(Math.max(0, 1 - Math.hypot(x - w * cx, y - h * cy) / R));
				if (a > 0.03) dots.push({ x, y, a, b: Math.random() < 0.5 ? '0' : '1' });
			}
		}
		draw(performance.now());
	}

	function draw(now: number) {
		ctx.clearRect(0, 0, w, h);
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		rings = rings.filter((r) => now - r.t < LIFE);
		let size = 0;
		for (const d of dots) {
			let bump = 0;
			for (const r of rings) {
				const age = now - r.t;
				const k = (Math.hypot(d.x - r.x, d.y - r.y) - age * SPEED) / 22;
				bump += r.amp * Math.exp(-k * k) * (1 - age / LIFE);
			}
			ctx.fillStyle = `rgba(${color},${d.a * strength + Math.min(bump, 1) * 0.4})`;
			const s = Math.round(5 + d.a * 3 + bump * 6);
			if (s !== size) ctx.font = `500 ${(size = s)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
			ctx.fillText(d.b, d.x, d.y);
		}
	}

	function frame(now: number) {
		raf = 0;
		draw(now);
		if (rings.length && visible) raf = requestAnimationFrame(frame);
	}

	// A ring from (x, y) in the field's own pixels; the field's centre when left out
	export function ripple(amp = 1, x = w * cx, y = h * cy) {
		if (reduced() || !ctx) return;
		rings.push({ t: performance.now(), amp, x, y });
		if (!raf && visible) raf = requestAnimationFrame(frame);
	}

	onMount(() => {
		ctx = canvas.getContext('2d')!;
		const ro = new ResizeObserver(layout);
		ro.observe(canvas);
		const io = new IntersectionObserver(([e]) => {
			visible = e.isIntersecting;
			if (visible && rings.length && !raf) raf = requestAnimationFrame(frame);
		});
		io.observe(canvas);
		return () => {
			ro.disconnect();
			io.disconnect();
			cancelAnimationFrame(raf);
		};
	});
</script>

<canvas bind:this={canvas} aria-hidden="true" class="pointer-events-none absolute inset-0 h-full w-full"></canvas>
