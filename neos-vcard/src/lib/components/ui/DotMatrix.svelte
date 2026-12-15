<script lang="ts">
	// Decorative binary matrix (0s and 1s) shaped as a diamond (point under the centre card, widest mid-way, tapering to a point inside section 2), strongest on the centre axis and fading
	// to the slanted edges. Pointer movement sends rings through it; a click sends a stronger one.
	// Static for reduced motion / touch; the frame loop only runs while rings exist and the canvas is on screen.
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement;

	onMount(() => {
		const ctx = canvas.getContext('2d')!;
		const animate =
			matchMedia('(hover: hover) and (pointer: fine)').matches &&
			!matchMedia('(prefers-reduced-motion: reduce)').matches;
		const GAP = 14;
		const LIFE = 1100; // ms
		const SPEED = 0.26; // px/ms
		type Ring = { x: number; y: number; t: number; amp: number };
		let dots: { x: number; y: number; a: number; b: string }[] = [];
		let rings: Ring[] = [];
		let w = 0, h = 0, color = '243,146,77', raf = 0, visible = true, last = 0;

		const smooth = (v: number) => v * v * (3 - 2 * v);

		function layout() {
			const r = canvas.getBoundingClientRect();
			w = r.width;
			h = r.height;
			const dpr = devicePixelRatio || 1;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			const hex = getComputedStyle(canvas).getPropertyValue('--brand').trim();
			const m = /^#([0-9a-f]{6})/i.exec(hex);
			if (m) color = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)).join(',');
			dots = [];
			for (let row = 0, y = GAP / 2; y < h; row++, y += GAP) {
				const half = (1 - Math.abs((2 * y) / h - 1)) * (w / 2); // diamond: widest mid-way, points at top and bottom
				const off = row % 2 ? GAP / 2 : 0; // staggered rows
				for (let x = w / 2 + off - Math.floor((w / 2) / GAP) * GAP; x < w; x += GAP) {
					const edge = 1 - Math.abs(x - w / 2) / Math.max(half, 1); // 1 on the axis, 0 at the slant
					if (edge <= 0) continue;
					const base = 1; // the shape itself narrows to a point, no extra fade needed
					const a = smooth(edge) * base;
					if (a > 0.03) dots.push({ x, y, a, b: Math.random() < 0.5 ? '0' : '1' });
				}
			}
			draw(performance.now());
		}

		function draw(now: number) {
			ctx.clearRect(0, 0, w, h);
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			let size = 0;
			rings = rings.filter((r) => now - r.t < LIFE);
			for (const d of dots) {
				let bump = 0;
				for (const r of rings) {
					const age = now - r.t;
					const dist = Math.hypot(d.x - r.x, d.y - r.y);
					const k = (dist - age * SPEED) / 26;
					bump += r.amp * Math.exp(-k * k) * (1 - age / LIFE);
				}
				const a = d.a * 0.75; // ripple changes size only, never colour or opacity
				ctx.fillStyle = `rgba(${color},${a})`;
				const s = Math.round(6 + d.a * 3 + bump * 6); // glyph grows with the ripple, like the dot did
				if (s !== size) ctx.font = `500 ${(size = s)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
				ctx.fillText(d.b, d.x, d.y);
			}
		}

		function frame(now: number) {
			raf = 0;
			draw(now);
			if (rings.length && visible) raf = requestAnimationFrame(frame);
		}
		function spawn(e: PointerEvent, amp: number) {
			const r = canvas.getBoundingClientRect();
			const x = e.clientX - r.left, y = e.clientY - r.top;
			if (x < 0 || y < 0 || x > r.width || y > r.height) return;
			rings.push({ x, y, t: performance.now(), amp });
			if (!raf && visible) raf = requestAnimationFrame(frame);
		}
		const move = (e: PointerEvent) => {
			if (e.pointerType !== 'mouse' || e.timeStamp - last < 60) return;
			last = e.timeStamp;
			spawn(e, 1);
		};
		const click = (e: PointerEvent) => e.pointerType === 'mouse' && spawn(e, 2);

		// While section 2 is pinned, hold the matrix in place (counter-scroll) so it stays behind the stage, then
		// release it when the section unpins.
		let pinAt = 0, pinLen = 0;
		function measurePin() {
			const sec = document.getElementById('cards');
			if (!sec) return (pinLen = 0);
			const nav = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
			pinAt = sec.getBoundingClientRect().top + scrollY - nav;
			pinLen = Math.max(0, sec.offsetHeight - (innerHeight - nav));
		}
		const hold = () => {
			if (!pinLen) measurePin(); // section 2 sizes itself after mount
			canvas.style.transform = pinLen ? `translateY(${Math.min(pinLen, Math.max(0, scrollY - pinAt))}px)` : '';
		};
		const onResize = () => {
			layout();
			measurePin();
			hold();
		};
		addEventListener('scroll', hold, { passive: true });
		measurePin();

		const ro = new ResizeObserver(onResize);
		ro.observe(canvas);
		const io = new IntersectionObserver(([en]) => {
			visible = en.isIntersecting;
			if (visible && rings.length && !raf) raf = requestAnimationFrame(frame);
		});
		io.observe(canvas);
		if (animate) {
			addEventListener('pointermove', move, { passive: true });
			addEventListener('pointerdown', click, { passive: true });
		}
		return () => {
			removeEventListener('scroll', hold);
			ro.disconnect();
			io.disconnect();
			removeEventListener('pointermove', move);
			removeEventListener('pointerdown', click);
			cancelAnimationFrame(raf);
		};
	});
</script>

<canvas bind:this={canvas} class="pointer-events-none absolute inset-x-0 top-[35%] -bottom-56 w-full sm:-bottom-64" aria-hidden="true"></canvas>
