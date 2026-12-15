// The post-art motion kit: for a motif and a time t (seconds), where every moving part is. Only
// positions, scales, rotations and opacities come out, and every loop is periodic in t (particles fade
// to nothing before they wrap), so nothing ever jumps back. Each element has its own phase from a
// stable pseudo-random, so nothing moves in lock step. The scene sits on the right of a 382 x 200
// canvas around (CX, CY); the left side is the title's and stays calm. Plain module, no Svelte state.
import type { Motif } from './index.js';

export const W = 382;
export const H = 200;
export const CX = 286;
export const CY = 100;
export const SCENE_X = 206; // nothing moving is drawn left of this (the title side)

const TAU = Math.PI * 2;
const fract = (x: number) => x - Math.floor(x);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const easeOut = (x: number) => 1 - (1 - x) ** 3;
// Stable 0..1 per element (and per k), so phases differ but never change between frames
const rnd = (i: number, k = 1) => fract(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);

export type Fill = 'a' | 'b' | 't';
export type Dot = { x: number; y: number; r: number; o: number; fill: Fill; rot?: number; rect?: boolean };
export type Frame = {
	back: Dot[]; // behind the picture
	front: Dot[]; // in front of it
	rays: { a: number; from: number; len: number; o: number }[]; // a in degrees
	rings: { r: number; o: number }[];
	orbit: { rx: number; ry: number; rot: number } | null;
	halo: number; // scale of the soft disc behind the picture
	pic: { dx: number; dy: number; rot: number; s: number; draw: number; glow: number | null };
};

export function frame(m: Motif, t: number): Frame {
	const f: Frame = {
		back: [],
		front: [],
		rays: [],
		rings: [],
		orbit: null,
		halo: 1 + 0.04 * Math.sin(t * 0.9),
		// gentle float for every picture; lines trace in over the first 1.4s
		pic: { dx: 0, dy: 3 * Math.sin(t * 1.1), rot: 2 * Math.sin(t * 0.7), s: 1, draw: easeOut(clamp01(t / 1.4)), glow: null }
	};
	switch (m) {
		case 'burst': {
			for (let i = 0; i < 12; i++) {
				const w = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 0.9);
				f.rays.push({ a: i * 30 + t * 8, from: 62, len: 10 + 12 * w, o: 0.2 + 0.4 * w });
			}
			for (let i = 0; i < 10; i++) {
				const p = fract(t * 0.42 + i / 10 + rnd(i) * 0.05);
				const a = ((i * 36 + 18 + rnd(i, 2) * 20) * Math.PI) / 180;
				const rr = 56 + 58 * easeOut(p);
				f.front.push({ x: CX + Math.cos(a) * rr, y: CY + Math.sin(a) * rr * 0.85, r: 2.5 + rnd(i, 3) * 2.5, o: Math.sin(Math.PI * p), fill: i % 2 ? 'a' : 'b' });
			}
			f.pic.s = 1 + 0.035 * Math.sin(t * 2.2);
			break;
		}
		case 'orbit': {
			const rx = 76;
			const ry = 24;
			const tilt = (-14 * Math.PI) / 180;
			f.orbit = { rx, ry, rot: -14 };
			for (let i = 0; i < 6; i++) {
				const a = t * 0.7 + (i * TAU) / 6;
				const x0 = rx * Math.cos(a);
				const y0 = ry * Math.sin(a);
				const depth = (Math.sin(a) + 1) / 2; // 0 far, 1 near
				const d: Dot = {
					x: CX + x0 * Math.cos(tilt) - y0 * Math.sin(tilt),
					y: CY + x0 * Math.sin(tilt) + y0 * Math.cos(tilt),
					r: 3 + 3.5 * depth,
					o: 0.45 + 0.55 * depth,
					fill: i % 2 ? 'a' : 'b'
				};
				(depth < 0.5 ? f.back : f.front).push(d);
			}
			break;
		}
		case 'rise': {
			f.pic.dy = 6 * Math.sin(t * 0.9);
			for (let i = 0; i < 3; i++) {
				f.back.push({ x: 236 + i * 52 + 8 * Math.sin(t * 0.4 + i * 2), y: 52 + ((i * 47) % 100) + 6 * Math.cos(t * 0.5 + i), r: 22 + i * 4, o: 0.12, fill: 'b' });
			}
			for (let i = 0; i < 12; i++) {
				const p = fract(t * 0.12 * (0.8 + 0.4 * rnd(i)) + rnd(i, 3));
				f.front.push({
					x: 222 + rnd(i, 4) * 150 + 7 * Math.sin(t * 1.3 + i),
					y: H + 12 - p * (H + 32),
					r: 2.5 + rnd(i, 5) * 4.5,
					o: 0.75 * Math.sin(Math.PI * p),
					fill: i % 2 ? 'a' : 'b'
				});
			}
			break;
		}
		case 'draw': {
			f.pic.glow = fract(t * 0.22); // a glowing tip runs along the lines, round and round
			for (let i = 0; i < 20; i++) {
				const col = i % 5;
				const row = Math.floor(i / 5);
				f.back.push({ x: 230 + col * 28, y: 46 + row * 36, r: 2, o: 0.14 + 0.14 * (0.5 + 0.5 * Math.sin(t * 1.5 + col * 0.7 + row * 0.5)), fill: 'b' });
			}
			break;
		}
		case 'confetti': {
			for (let i = 0; i < 18; i++) {
				const p = fract(t * (0.09 + rnd(i) * 0.07) + rnd(i, 2));
				f.front.push({
					x: 220 + rnd(i, 3) * 152 + 12 * Math.sin(t * 1.6 + i * 1.7),
					y: -14 + p * (H + 28),
					r: 0,
					rect: true,
					rot: (t * (120 + rnd(i, 4) * 120) * (i % 2 ? 1 : -1) + i * 20) % 360,
					o: Math.min(1, 5 * Math.sin(Math.PI * p)),
					fill: (['a', 'b', 't'] as const)[i % 3]
				});
			}
			break;
		}
		case 'signal': {
			for (let i = 0; i < 3; i++) {
				const p = fract(t * 0.32 + i / 3);
				f.rings.push({ r: 56 + 62 * p, o: 0.55 * (1 - p) * Math.min(1, p * 6) });
			}
			f.pic.dy = 2.5 * Math.sin(t * 1.6);
			break;
		}
	}
	return f;
}

// Tap: a small spring squashes and releases the picture
export type Spring = { x: number; v: number };
export function step(s: Spring, dt: number, k = 220, c = 13) {
	s.v += (-k * s.x - c * s.v) * dt;
	s.x += s.v * dt;
}

// A burst where the user tapped: ten sparks fly out and fade over 0.8s
export type Pop = { x: number; y: number; at: number };
export const POP_LIFE = 0.8;
export function popDots(p: Pop, t: number): Dot[] {
	const k = clamp01((t - p.at) / POP_LIFE);
	if (k >= 1) return [];
	const rr = 6 + 46 * easeOut(k);
	return Array.from({ length: 10 }, (_, i) => {
		const a = (i * TAU) / 10;
		return { x: p.x + Math.cos(a) * rr, y: p.y + Math.sin(a) * rr, r: 1 + 3 * (1 - k), o: 1 - k, fill: i % 2 ? 'a' : 'b' };
	});
}
// ...and pushes particles near it away, the push dying out over about a second
export function pushed(d: Dot, pops: Pop[], t: number): Dot {
	let dx = 0;
	let dy = 0;
	for (const p of pops) {
		const ex = d.x - p.x;
		const ey = d.y - p.y;
		const dist = Math.hypot(ex, ey) || 1;
		if (dist > 90) continue;
		const k = 18 * Math.exp(-(t - p.at) * 4) * (1 - dist / 90);
		dx += (ex / dist) * k;
		dy += (ey / dist) * k;
	}
	return dx || dy ? { ...d, x: d.x + dx, y: d.y + dy } : d;
}
