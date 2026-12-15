// Reads an element's design values from inside the preview document, so every number is CSS px at the
// simulated viewport, untouched by simulator zoom. No Svelte or Vite imports: read.check.ts runs this in Node.

export type Sides = [top: number, right: number, bottom: number, left: number];
export type Rect = { x: number; y: number; w: number; h: number };
export type Line = { x1: number; y1: number; x2: number; y2: number; value: number };
export type Decl = [prop: string, value: string];
export type Swatch = { prop: string; hex: string };
export type Facts = {
	el: Element;
	path: Element[]; // body down to el
	label: string;
	classes: string[];
	w: number;
	h: number;
	margin: Sides;
	border: Sides;
	padding: Sides;
	box: Decl[];
	layout: Decl[];
	type: Decl[];
	utility?: string;
	colors: Swatch[];
	appearance: Decl[];
};

const TYPE_UTILS = ['display-xl', 'heading-lg', 'heading-sm', 'body-lg', 'body-sm', 'label', 'caption'];

export const round = (n: number) => Math.round(n * 100) / 100;
const px = (n: number) => (n ? `${round(n)}px` : '0');
// Computed values can carry long fractions ("15.6000003px"): cap them at two decimals
const tidy = (v: string) => v.replace(/-?\d*\.\d{3,}/g, (n) => String(round(+n)));

export function sides(s: Sides) {
	const [t, r, b, l] = s.map(px);
	if (t === b && r === l) return t === r ? t : `${t} ${r}`;
	return `${t} ${r} ${b} ${l}`;
}

/** Any computed or authored colour to #rrggbb (#rrggbbaa when translucent); null when fully transparent. */
export function toHex(c: string): string | null {
	c = c.trim().toLowerCase();
	if (!c) return null;
	if (c.startsWith('#')) {
		let h = c.slice(1);
		if (h.length <= 4) h = [...h].map((d) => d + d).join('');
		if (h.length === 8 && h.endsWith('ff')) h = h.slice(0, 6);
		return h.endsWith('00') && h.length === 8 ? null : `#${h}`;
	}
	const m = c.match(/^(rgba?|color)\((.*)\)$/);
	if (!m) return c; // oklch() and friends: show as written
	let n = m[2].replace(/^srgb\s+/, '').split(/[\s,/]+/).filter(Boolean).map(parseFloat);
	if (m[1] === 'color') n = [...n.slice(0, 3).map((v) => v * 255), ...n.slice(3)];
	const [r, g, b, a = 1] = n;
	if (a === 0) return null;
	const hx = (v: number) => Math.round(v).toString(16).padStart(2, '0');
	return `#${hx(r)}${hx(g)}${hx(b)}${a < 1 ? hx(a * 255) : ''}`;
}

export function rectOf(el: Element): Rect {
	const r = el.getBoundingClientRect();
	return { x: r.left, y: r.top, w: r.width, h: r.height };
}

export function facts(el: Element): Facts {
	const cs = el.ownerDocument.defaultView!.getComputedStyle(el);
	const v = (p: string) => tidy(cs.getPropertyValue(p));
	const four = (p: string) => ['top', 'right', 'bottom', 'left'].map((d) => parseFloat(cs.getPropertyValue(p.replace('*', d))) || 0) as Sides;
	// Keep a declaration unless its value is one of the listed defaults
	const keep = (pairs: [string, string, ...string[]][]) =>
		pairs.filter(([, val, ...skip]) => val && !skip.includes(val)).map(([p, val]) => [p, val] as Decl);

	const { width: w, height: h } = el.getBoundingClientRect();
	const margin = four('margin-*');
	const border = four('border-*-width');
	const padding = four('padding-*');
	const display = v('display');

	let utility: string | undefined;
	for (let n: Element | null = el; n && !utility; n = n.parentElement) utility = TYPE_UTILS.find((c) => n!.classList.contains(c));

	const path: Element[] = [];
	for (let n: Element | null = el; n && n !== el.ownerDocument.documentElement; n = n.parentElement) path.unshift(n);

	return {
		el,
		path,
		label: el.tagName.toLowerCase() + (el.id ? `#${el.id}` : ''),
		classes: [...el.classList].filter((c) => !c.startsWith('svelte-')),
		w: round(w),
		h: round(h),
		margin,
		border,
		padding,
		box: keep([
			['width', px(w)],
			['height', px(h)],
			['margin', sides(margin), '0'],
			['padding', sides(padding), '0'],
			['border-width', sides(border), '0']
		]),
		layout: keep([
			['display', display],
			...(/flex|grid/.test(display)
				? ([
						...(display.includes('flex') ? [['flex-direction', v('flex-direction')], ['flex-wrap', v('flex-wrap'), 'nowrap']] : []),
						['row-gap', v('row-gap'), 'normal', '0px'],
						['column-gap', v('column-gap'), 'normal', '0px'],
						['justify-content', v('justify-content'), 'normal'],
						['align-items', v('align-items'), 'normal']
					] as [string, string, ...string[]][])
				: [])
		]),
		type: keep([
			['font-family', v('font-family')],
			['font-weight', v('font-weight')],
			['font-size', v('font-size')],
			['line-height', v('line-height')],
			['letter-spacing', v('letter-spacing')],
			['text-align', v('text-align')],
			['text-transform', v('text-transform'), 'none']
		]),
		utility,
		colors: [
			['color', v('color')],
			['background-color', v('background-color')],
			...(border.some(Boolean) ? [['border-color', v('border-top-color')]] : [])
		]
			.map(([prop, c]) => ({ prop, hex: toHex(c) }))
			.filter((s): s is Swatch => !!s.hex),
		appearance: keep([
			['border-radius', v('border-radius'), '0px'],
			['box-shadow', v('box-shadow'), 'none'],
			['opacity', v('opacity'), '1']
		])
	};
}

export const css = (decls: Decl[]) => decls.map(([p, val]) => `${p}: ${val};`).join('\n');

/** Distance lines between the selected rect a and the hovered rect b, Figma style. */
export function distances(a: Rect, b: Rect): Line[] {
	const lines: Line[] = [];
	const add = (x1: number, y1: number, x2: number, y2: number) => {
		const value = round(Math.abs(x2 - x1) + Math.abs(y2 - y1));
		if (value > 0) lines.push({ x1, y1, x2, y2, value });
	};
	const [ar, ab, br, bb] = [a.x + a.w, a.y + a.h, b.x + b.w, b.y + b.h];
	const inside = (p: Rect, q: Rect) => p.x >= q.x && p.y >= q.y && p.x + p.w <= q.x + q.w && p.y + p.h <= q.y + q.h;

	if (inside(a, b) || inside(b, a)) {
		const [i, o] = inside(a, b) ? [a, b] : [b, a];
		const cx = i.x + i.w / 2;
		const cy = i.y + i.h / 2;
		add(cx, o.y, cx, i.y);
		add(i.x + i.w, cy, o.x + o.w, cy);
		add(cx, i.y + i.h, cx, o.y + o.h);
		add(o.x, cy, i.x, cy);
		return lines;
	}

	// Line position on the other axis: middle of the shared span, else a's centre
	const mid = (lo: number, hi: number, fallback: number) => (lo < hi ? (lo + hi) / 2 : fallback);
	const y = mid(Math.max(a.y, b.y), Math.min(ab, bb), a.y + a.h / 2);
	const x = mid(Math.max(a.x, b.x), Math.min(ar, br), a.x + a.w / 2);
	if (br <= a.x) add(br, y, a.x, y);
	else if (b.x >= ar) add(ar, y, b.x, y);
	if (bb <= a.y) add(x, bb, x, a.y);
	else if (b.y >= ab) add(x, ab, x, b.y);
	if (lines.length) return lines;

	// Partial overlap: edge-to-edge distances for edges that differ
	const cx = a.x + a.w / 2;
	const cy = a.y + a.h / 2;
	add(cx, Math.min(a.y, b.y), cx, Math.max(a.y, b.y));
	add(Math.min(ar, br), cy, Math.max(ar, br), cy);
	add(cx, Math.min(ab, bb), cx, Math.max(ab, bb));
	add(Math.min(a.x, b.x), cy, Math.max(a.x, b.x), cy);
	return lines;
}
