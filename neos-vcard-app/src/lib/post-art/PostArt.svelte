<script lang="ts">
	// One post-art card, from the kit (kit.ts): the look's background, then on the right three layers in one
	// SVG (the motif's field at the back, the post type's picture as line art, particles in front), and on
	// the left a small eyebrow (the post type) over the title in the look's colour. size 'mini' is the
	// scene alone, for the picker. It fades in, then moves on one time-based loop while at least half of
	// it is on screen; off screen its clock stops, so it pauses where it is. A tap bursts from the touch
	// point, squashes the picture and pushes particles away; tilting the phone (or a mouse over it) shifts
	// the layers by depth. Under reduced motion: one still frame, taps and tilt do nothing.
	// Smoothness: Svelte renders the card once; each animation frame is written straight onto the moving
	// SVG elements (paint), so nothing is re-rendered through component state 60 times a second.
	// Decorative apart from the title, which is real text.
	import { onMount } from 'svelte';
	import { lookOf } from './index.js';
	import { CX, CY, frame, H, popDots, pushed, SCENE_X, step, W, type Dot, type Fill, type Frame, type Pop, type Spring } from './kit.js';
	import { askTilt, startTilt, tilt } from './tilt.svelte.js';

	// flush: square corners, for art that runs edge to edge inside a post
	let {
		look: id,
		title = '',
		eyebrow = '',
		size = 'card',
		flush = false
	}: { look: string; title?: string; eyebrow?: string; size?: 'card' | 'mini'; flush?: boolean } = $props();

	const look = $derived(lookOf(id));
	const uid = $props.id();
	const STILL = 2.2; // the reduced-motion frame: picture fully drawn
	// The icon's shapes, geometry only (it is redrawn here as line art)
	const GEO = ['d', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'width', 'height', 'x1', 'y1', 'x2', 'y2', 'points'];
	const shapes = $derived(
		(look?.picture ?? []).map(([tag, attrs]) => ({ tag, attrs: { ...Object.fromEntries(Object.entries(attrs).filter(([k]) => GEO.includes(k))), pathLength: '1', xmlns: 'http://www.w3.org/2000/svg' } as Record<string, unknown> }))
	);

	let el: HTMLDivElement;
	let svg = $state<SVGSVGElement>();
	// The moving parts, written to directly every frame
	const g = {} as Record<'back' | 'mid' | 'front' | 'halo' | 'rings' | 'rays' | 'orbit' | 'backC' | 'backR' | 'frontC' | 'frontR' | 'pic' | 'draw' | 'glow', SVGElement>;

	let t = STILL;
	let par = { x: 0, y: 0 }; // smoothed tilt or pointer, -1..1
	let pops: Pop[] = [];
	let still = true;
	let hover: { x: number; y: number } | null = null;
	const spring: Spring = { x: 0, v: 0 };

	const NS = 'http://www.w3.org/2000/svg';
	const FILL: Record<Fill, string> = { a: 'var(--a)', b: 'var(--b)', t: 'var(--t)' };
	const attr = (e: Element, a: Record<string, string | number>) => {
		for (const k in a) e.setAttribute(k, String(a[k]));
	};
	// Keep exactly n children of a tag in a group, reusing the ones already there
	function pool(group: SVGElement, tag: string, n: number) {
		while (group.childElementCount < n) group.appendChild(document.createElementNS(NS, tag));
		while (group.childElementCount > n) group.lastElementChild!.remove();
		return group.children;
	}
	function dots(circles: SVGElement, rects: SVGElement, list: Dot[]) {
		const cs = list.filter((d) => !d.rect);
		const rs = list.filter((d) => d.rect);
		const ce = pool(circles, 'circle', cs.length);
		cs.forEach((d, i) => {
			attr(ce[i], { cx: d.x, cy: d.y, r: d.r, opacity: d.o });
			(ce[i] as SVGElement).style.fill = FILL[d.fill];
		});
		const re = pool(rects, 'rect', rs.length);
		rs.forEach((d, i) => {
			attr(re[i], { x: -3, y: -5, width: 6, height: 10, rx: 1.5, opacity: d.o, transform: `translate(${d.x} ${d.y}) rotate(${d.rot ?? 0})` });
			(re[i] as SVGElement).style.fill = FILL[d.fill];
		});
	}
	const shift = (depth: number) => `translate(${par.x * depth} ${par.y * depth * 0.6})`;

	// One frame of the scene, onto the elements
	function paint(f: Frame) {
		if (!g.pic) return;
		g.back.setAttribute('transform', shift(6));
		g.mid.setAttribute('transform', shift(12));
		g.front.setAttribute('transform', shift(20));
		g.halo.setAttribute('transform', `translate(${CX} ${CY}) scale(${f.halo}) translate(${-CX} ${-CY})`);
		const rings = pool(g.rings, 'circle', f.rings.length);
		f.rings.forEach((r, i) => attr(rings[i], { cx: CX, cy: CY, r: r.r, opacity: r.o }));
		const rays = pool(g.rays, 'line', f.rays.length);
		f.rays.forEach((r, i) => {
			const a = (r.a * Math.PI) / 180;
			attr(rays[i], { x1: CX + Math.cos(a) * r.from, y1: CY + Math.sin(a) * r.from, x2: CX + Math.cos(a) * (r.from + r.len), y2: CY + Math.sin(a) * (r.from + r.len), opacity: r.o });
		});
		if (f.orbit) attr(g.orbit, { display: 'inline', rx: f.orbit.rx, ry: f.orbit.ry, transform: `rotate(${f.orbit.rot} ${CX} ${CY})` });
		else g.orbit.setAttribute('display', 'none');
		dots(g.backC, g.backR, f.back);
		dots(g.frontC, g.frontR, [...f.front.map((d) => pushed(d, pops, t)), ...pops.flatMap((p) => popDots(p, t))]);
		const q = spring.x;
		g.pic.setAttribute(
			'transform',
			`translate(${CX + f.pic.dx} ${CY + f.pic.dy}) rotate(${f.pic.rot}) scale(${f.pic.s * (1 + q * 0.14)} ${f.pic.s * (1 - q * 0.14)}) translate(-48 -48) scale(4)`
		);
		g.draw.setAttribute('stroke-dashoffset', String(1 - f.pic.draw));
		if (f.pic.glow === null) g.glow.setAttribute('display', 'none');
		else attr(g.glow, { display: 'inline', 'stroke-dashoffset': -f.pic.glow });
	}
	const now = () => look && paint(frame(look.motif, t));

	// A new look (or the first mount) paints its current frame at once
	$effect(() => {
		if (look && svg) now();
	});

	onMount(() => {
		still = document.documentElement.classList.contains('reduced') || matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (still) return;
		t = 0;
		startTilt();
		let raf = 0;
		let last = 0;
		const tick = (ms: number) => {
			const dt = Math.min(0.05, (ms - last) / 1000 || 0);
			last = ms;
			t += dt;
			step(spring, dt);
			const target = hover ?? tilt;
			par = { x: par.x + (target.x - par.x) * 0.1, y: par.y + (target.y - par.y) * 0.1 };
			if (pops.length && t - pops[pops.length - 1].at > 1.2) pops = [];
			now();
			raf = requestAnimationFrame(tick);
		};
		// Runs only while at least half is on screen; stopping the loop freezes t, so it pauses in place
		const io = new IntersectionObserver(
			([e]) => {
				cancelAnimationFrame(raf);
				raf = 0;
				if (e.intersectionRatio >= 0.5) {
					last = performance.now();
					raf = requestAnimationFrame(tick);
				}
			},
			{ threshold: [0, 0.5, 1] }
		);
		io.observe(el);
		return () => {
			io.disconnect();
			cancelAnimationFrame(raf);
		};
	});

	// Screen point to canvas point (works for the cropped mini too)
	function toCanvas(e: PointerEvent) {
		const m = svg?.getScreenCTM();
		if (!m) return null;
		const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
		return { x: p.x, y: p.y };
	}
	function tap(e: PointerEvent) {
		if (still) return;
		askTilt();
		const p = toCanvas(e);
		if (p) pops = [...pops.slice(-3), { ...p, at: t }];
		spring.v += 9;
	}
	function point(e: PointerEvent) {
		if (still || e.pointerType !== 'mouse') return;
		const r = el.getBoundingClientRect();
		hover = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	bind:this={el}
	onpointerdown={tap}
	onpointermove={point}
	onpointerleave={() => (hover = null)}
	class="pa {size} relative w-full overflow-hidden {flush ? '' : 'rounded-md'} {size === 'mini' ? 'aspect-square' : 'aspect-[1.91]'}"
	style:--t={look?.palette.title}
	style:--a={look?.palette.a}
	style:--b={look?.palette.b}
	style:background={look?.palette.bg}
>
	{#if look}
		<svg
			bind:this={svg}
			aria-hidden="true"
			viewBox={size === 'mini' ? `${CX - 100} 0 200 ${H}` : `0 0 ${W} ${H}`}
			preserveAspectRatio="xMidYMid slice"
			class="art absolute inset-0 size-full"
		>
			<defs>
				<clipPath id="{uid}-clip"><rect x={SCENE_X} y="0" width={W - SCENE_X} height={H} /></clipPath>
			</defs>
			<g clip-path="url(#{uid}-clip)">
				<!-- Back: the motif's field and a soft disc behind the picture (filled in by paint) -->
				<g bind:this={g.back}>
					<circle bind:this={g.halo} cx={CX} cy={CY} r="60" fill="var(--b)" opacity="0.13" />
					<g bind:this={g.rings} fill="none" stroke="var(--a)" stroke-width="2"></g>
					<g bind:this={g.rays} stroke="var(--b)" stroke-width="3" stroke-linecap="round"></g>
					<ellipse bind:this={g.orbit} cx={CX} cy={CY} fill="none" stroke="var(--b)" stroke-width="1.5" stroke-dasharray="3 6" opacity="0.35" display="none" />
					<g bind:this={g.backC}></g>
					<g bind:this={g.backR}></g>
				</g>

				<!-- Middle: the picture, as line art that traces itself in, floating and springing on a tap -->
				<g bind:this={g.mid}>
					<g bind:this={g.pic} fill="none" stroke-linecap="round" stroke-linejoin="round">
						<!-- Stroke settings inherit from these groups; each shape has pathLength 1 so dashes trace it -->
						<g bind:this={g.draw} stroke="var(--t)" stroke-width="1.4" stroke-dasharray="1">
							{#each shapes as s, i (i)}<svelte:element this={s.tag} {...s.attrs} />{/each}
						</g>
						<g bind:this={g.glow} stroke="var(--a)" stroke-width="2.2" stroke-dasharray="0.08 1" display="none">
							{#each shapes as s, i (i)}<svelte:element this={s.tag} {...s.attrs} />{/each}
						</g>
					</g>
				</g>

				<!-- Front: particles, and the bursts from taps -->
				<g bind:this={g.front}>
					<g bind:this={g.frontC}></g>
					<g bind:this={g.frontR}></g>
				</g>
			</g>
		</svg>
	{/if}
	{#if size === 'card'}
		<div class="txt">
			{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
			<p class="title">{title}</p>
		</div>
	{/if}
</div>

<style>
	.pa {
		container-type: inline-size;
		touch-action: pan-y; /* taps and vertical scrolling stay the browser's */
	}
	/* The art fades in rather than appearing at once */
	.art {
		animation: pa-in 450ms var(--ease-out) both;
	}
	@keyframes pa-in {
		from {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.art {
			animation: none;
		}
	}
	/* The scene keeps the left side calm for this */
	.txt {
		position: absolute;
		inset: 0 auto 0 0;
		width: 54%;
		padding: 0 0 0 6cqi;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1.2cqi;
		pointer-events: none;
	}
	.eyebrow {
		font-size: clamp(10px, 2.9cqi, 14px);
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--t);
		opacity: 0.75;
	}
	.title {
		font-size: clamp(16px, 6cqi, 32px);
		line-height: 1.12;
		font-weight: 700;
		letter-spacing: -0.01em;
		color: var(--t);
		display: -webkit-box;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
		overflow-wrap: anywhere;
	}
	.mini {
		border-radius: 6px;
	}
</style>
