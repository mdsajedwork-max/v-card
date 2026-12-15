// How each flow map node and arrow is drawn. Shared by the map and its legend, so the key always
// matches the drawing. No Svelte imports: flow.check.ts runs this in Node.
import type { Kind } from './flow.ts';

export type Paint = { fill: string; stroke: string; text: string; dash?: string; width: number };

const STYLE: Record<Kind, Paint> = {
	menu: { fill: '#eef4ff', stroke: '#3b6fd8', text: '#0a0a0a', width: 1.5 },
	section: { fill: '#ffffff', stroke: '#5c5c57', text: '#0a0a0a', width: 1.5 },
	panel: { fill: '#7c5ce0', stroke: '#5b3fc0', text: '#ffffff', width: 1.5 },
	result: { fill: '#ffffff', stroke: '#8a8a84', text: '#0a0a0a', dash: '4 3', width: 1.5 },
	action: { fill: '#e8f5fd', stroke: '#2b8fd6', text: '#0a0a0a', width: 1.5 },
	system: { fill: '#eaf6ee', stroke: '#2f9a58', text: '#0a0a0a', width: 1.5 },
	decision: { fill: '#fdeee2', stroke: '#f3924d', text: '#aa4c0e', width: 1.5 },
	root: { fill: '#f3924d', stroke: '#aa4c0e', text: '#0a0a0a', width: 1.5 },
	flow: { fill: '#2b2b28', stroke: '#0a0a0a', text: '#ffffff', width: 1.5 },
	orphan: { fill: '#f6f6f3', stroke: '#8a8a84', text: '#5c5c57', dash: '1.5 3', width: 1.5 }
};
export const HANDOVER = '#c2261f';
export const ARROW = '#8a8a84';

/** Fill and stroke for a node; broken, current and selected override the kind's stroke. */
export function paint(kind: Kind, s: { broken?: boolean; current?: boolean; selected?: boolean } = {}): Paint {
	const p = { ...STYLE[kind] };
	if (s.broken) Object.assign(p, { stroke: '#c2261f', dash: undefined });
	if (s.current) Object.assign(p, { stroke: '#aa4c0e', width: 2.5 });
	if (s.selected) Object.assign(p, { stroke: '#f3924d', width: 3.5 });
	return p;
}

/** SVG path of the node outline inside a w x h box, inset so a stroke up to 4px stays visible. */
export function outline(kind: Kind, w: number, h: number) {
	const i = 2;
	const poly = (pts: [number, number][]) => `M${pts.map((p) => p.join(',')).join(' L')} Z`;
	if (kind === 'decision') return poly([[w / 2, i], [w - i, h / 2], [w / 2, h - i], [i, h / 2]]);
	if (kind === 'panel') {
		const s = h / 2.4;
		return poly([[i + s, i], [w - i - s, i], [w - i, h / 2], [w - i - s, h - i], [i + s, h - i], [i, h / 2]]);
	}
	if (kind === 'action') return poly([[i + 14, i], [w - i, i], [w - i - 14, h - i], [i, h - i]]);
	const r = { menu: 10, section: 2, system: (h - 2 * i) / 2.6, result: 6, root: (h - 2 * i) / 2, flow: (h - 2 * i) / 2, orphan: 6 }[kind];
	const [x0, y0, x1, y1] = [i, i, w - i, h - i];
	return `M${x0 + r},${y0} H${x1 - r} A${r},${r} 0 0 1 ${x1},${y0 + r} V${y1 - r} A${r},${r} 0 0 1 ${x1 - r},${y1} H${x0 + r} A${r},${r} 0 0 1 ${x0},${y1 - r} V${y0 + r} A${r},${r} 0 0 1 ${x0 + r},${y0} Z`;
}

/** Horizontal room the label gets inside each outline. */
export const inset = (kind: Kind) => (kind === 'decision' ? 'px-9' : kind === 'panel' || kind === 'action' ? 'px-6' : 'px-3');
