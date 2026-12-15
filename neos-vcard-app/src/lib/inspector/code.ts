// Turns an element's facts into copyable code. Tokens win over raw values where one matches, so code
// pasted into this project stays on the design system; raw values keep it usable anywhere else.
import { round, type Decl, type Facts, type Sides } from './read';
import { colorTokens, radiusToken } from './tokens';

export type Lang = 'css' | 'tailwind' | 'flutter';

const num = (v: string) => round(parseFloat(v) || 0);
const all = (f: Facts) => Object.fromEntries([...f.box, ...f.layout, ...f.type, ...f.appearance] as Decl[]);
const token = (f: Facts, prop: string, hex: string) => colorTokens(f.el, prop, hex)[0];

// ---- CSS ----

function css(f: Facts) {
	const out = [...f.box, ...f.layout, ...f.type].map(([p, v]) => `${p}: ${v};`);
	for (const c of f.colors) {
		const m = token(f, c.prop, c.hex);
		out.push(`${c.prop}: ${m ? `var(${m.token}, ${c.hex})` : c.hex};`);
	}
	for (const [p, v] of f.appearance) {
		const m = p === 'border-radius' && radiusToken(v);
		out.push(`${p}: ${m ? `var(${m.token}, ${v})` : v};`);
	}
	return out.join('\n');
}

// ---- Tailwind ----

// Tailwind 4 spacing is 4px steps: 24px -> 6, anything else as an arbitrary value
const step = (n: number) => (n === 0 ? '0' : n % 4 === 0 ? String(Math.abs(n) / 4) : `[${Math.abs(n)}px]`);
const neg = (n: number, cls: string) => (n < 0 ? `-${cls}` : cls);

function spacing(p: string, [t, r, b, l]: Sides): string[] {
	if (t === r && r === b && b === l) return t ? [neg(t, `${p}-${step(t)}`)] : [];
	if (t === b && l === r) return [l && neg(l, `${p}x-${step(l)}`), t && neg(t, `${p}y-${step(t)}`)].filter(Boolean) as string[];
	return (['t', 'r', 'b', 'l'] as const).map((s, i) => [t, r, b, l][i] && neg([t, r, b, l][i], `${p}${s}-${step([t, r, b, l][i])}`)).filter(Boolean) as string[];
}

const WEIGHT: Record<string, string> = { 100: 'thin', 200: 'extralight', 300: 'light', 400: 'normal', 500: 'medium', 600: 'semibold', 700: 'bold', 800: 'extrabold', 900: 'black' };
const JUSTIFY: Record<string, string> = { 'flex-start': 'start', start: 'start', center: 'center', 'flex-end': 'end', end: 'end', 'space-between': 'between', 'space-around': 'around', 'space-evenly': 'evenly' };
const ALIGN: Record<string, string> = { 'flex-start': 'start', start: 'start', center: 'center', 'flex-end': 'end', end: 'end', baseline: 'baseline', stretch: 'stretch' };
const DIR: Record<string, string> = { column: 'flex-col', 'row-reverse': 'flex-row-reverse', 'column-reverse': 'flex-col-reverse' };

function tailwind(f: Facts) {
	const d = all(f);
	const out: string[] = [`w-${step(f.w)}`, `h-${step(f.h)}`];
	out.push(...spacing('m', f.margin), ...spacing('p', f.padding));
	const [bt, br, bb, bl] = f.border;
	if (bt === br && br === bb && bb === bl) {
		if (bt) out.push(bt === 1 ? 'border' : `border-[${bt}px]`);
	} else (['t', 'r', 'b', 'l'] as const).forEach((s, i) => f.border[i] && out.push(`border-${s}-[${f.border[i]}px]`));

	const display = d['display'];
	if (display && display !== 'block') out.push(display === 'none' ? 'hidden' : display);
	if (d['flex-direction'] && DIR[d['flex-direction']]) out.push(DIR[d['flex-direction']]);
	if (d['flex-wrap'] === 'wrap') out.push('flex-wrap');
	const [rg, cg] = [num(d['row-gap'] ?? '0'), num(d['column-gap'] ?? '0')];
	if (rg === cg) rg && out.push(`gap-${step(rg)}`);
	else out.push(...[cg && `gap-x-${step(cg)}`, rg && `gap-y-${step(rg)}`].filter((c): c is string => !!c));
	if (JUSTIFY[d['justify-content']]) out.push(`justify-${JUSTIFY[d['justify-content']]}`);
	if (ALIGN[d['align-items']]) out.push(`items-${ALIGN[d['align-items']]}`);

	// A type utility already sets size, line height, weight and tracking
	if (f.utility) out.push(f.utility);
	else {
		out.push(`text-[${d['font-size']}]`);
		if (d['line-height'] !== 'normal') out.push(`leading-[${d['line-height']}]`);
		out.push(WEIGHT[d['font-weight']] ? `font-${WEIGHT[d['font-weight']]}` : `font-[${d['font-weight']}]`);
		if (d['letter-spacing'] && d['letter-spacing'] !== 'normal') out.push(`tracking-[${d['letter-spacing']}]`);
	}
	if (['center', 'right', 'justify', 'end'].includes(d['text-align'])) out.push(`text-${d['text-align']}`);
	if (d['text-transform']) out.push(d['text-transform']); // uppercase, lowercase, capitalize

	const pre: Record<string, string> = { color: 'text', 'background-color': 'bg', 'border-color': 'border' };
	for (const c of f.colors) out.push(token(f, c.prop, c.hex)?.util ?? `${pre[c.prop]}-[${c.hex}]`);

	if (d['border-radius']) out.push(radiusToken(d['border-radius'])?.util ?? `rounded-[${d['border-radius'].replaceAll(' ', '_')}]`);
	if (d['box-shadow']) out.push(`shadow-[${d['box-shadow'].replaceAll(' ', '_')}]`);
	if (d['opacity']) {
		const o = num(d['opacity']) * 100;
		out.push(o % 5 === 0 ? `opacity-${o}` : `opacity-[${num(d['opacity'])}]`);
	}
	return out.join(' ');
}

// ---- Flutter ----

// Flutter logical pixels equal CSS px, so values carry over unchanged
const dartColor = (hex: string) => {
	const h = hex.slice(1).toUpperCase();
	return `Color(0x${h.length === 8 ? h.slice(6) + h.slice(0, 6) : 'FF' + h})`;
};

function insets([t, r, b, l]: Sides) {
	if (t === r && r === b && b === l) return t ? `EdgeInsets.all(${t})` : '';
	if (t === b && l === r) return `EdgeInsets.symmetric(${[t && `vertical: ${t}`, l && `horizontal: ${l}`].filter(Boolean).join(', ')})`;
	return `EdgeInsets.fromLTRB(${l}, ${t}, ${r}, ${b})`;
}

const MAIN: Record<string, string> = { center: 'center', 'flex-end': 'end', end: 'end', 'space-between': 'spaceBetween', 'space-around': 'spaceAround', 'space-evenly': 'spaceEvenly' };
const CROSS: Record<string, string> = { 'flex-start': 'start', start: 'start', center: 'center', 'flex-end': 'end', end: 'end', normal: 'stretch', stretch: 'stretch' };

// "rgba(10, 10, 10, 0.08) 0px 10px 30px 0px, ..." -> BoxShadow list
function shadows(v: string) {
	return v.split(/,(?![^(]*\))/).map((s) => {
		const color = s.match(/rgba?\([^)]*\)|#\w+/)?.[0] ?? '#000000';
		const [x = 0, y = 0, blur = 0, spread = 0] = (s.replace(color, '').match(/-?[\d.]+(?=px)/g) ?? []).map(Number);
		const rgba = color.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 1];
		const hx = (n: number) => Math.round(n).toString(16).padStart(2, '0');
		const hex = color.startsWith('#') ? color : `#${hx(rgba[0])}${hx(rgba[1])}${hx(rgba[2])}${hx((rgba[3] ?? 1) * 255)}`;
		return `BoxShadow(color: ${dartColor(hex)}, offset: Offset(${x}, ${y}), blurRadius: ${blur}, spreadRadius: ${spread})`;
	});
}

const indent = (s: string, by = '  ') => s.replaceAll('\n', `\n${by}`);

function flutter(f: Facts) {
	const d = all(f);
	const named = (k: string) => {
		const c = f.colors.find((c) => c.prop === k);
		if (!c) return '';
		const m = token(f, k, c.hex);
		return `${dartColor(c.hex)}${m ? ` /* ${m.token} */` : ''}`;
	};

	const deco: string[] = [];
	if (named('background-color')) deco.push(`color: ${named('background-color')},`);
	if (f.border.some(Boolean)) deco.push(`border: Border.all(color: ${named('border-color') || 'Color(0xFF000000)'}, width: ${Math.max(...f.border)}),`);
	if (d['border-radius']) deco.push(`borderRadius: BorderRadius.circular(${num(d['border-radius'])}),`);
	if (d['box-shadow']) deco.push(`boxShadow: [\n  ${shadows(d['box-shadow']).join(',\n  ')},\n],`);

	let child = '';
	const display = d['display'] ?? '';
	if (display.includes('flex')) {
		const col = d['flex-direction']?.startsWith('column');
		const gap = num(d[col ? 'row-gap' : 'column-gap'] ?? '0');
		const args = [
			MAIN[d['justify-content']] && `mainAxisAlignment: MainAxisAlignment.${MAIN[d['justify-content']]},`,
			CROSS[d['align-items']] && `crossAxisAlignment: CrossAxisAlignment.${CROSS[d['align-items']]},`,
			gap && `spacing: ${gap},`,
			'children: [],'
		].filter(Boolean);
		child = `${col ? 'Column' : 'Row'}(\n  ${args.join('\n  ')}\n)`;
	} else if (display.includes('grid')) {
		child = '/* CSS grid: build with GridView or Wrap */';
	} else {
		const text = [...f.el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim().replace(/\s+/g, ' ');
		const size = num(d['font-size']);
		const lh = d['line-height'] === 'normal' ? 0 : num(d['line-height']);
		const style = [
			`fontFamily: '${d['font-family']?.split(',')[0].replaceAll(/["']/g, '').trim()}',`,
			`fontSize: ${size},`,
			`fontWeight: FontWeight.w${d['font-weight']},`,
			lh && `height: ${round(lh / size)},`,
			d['letter-spacing'] !== 'normal' && `letterSpacing: ${num(d['letter-spacing'])},`,
			named('color') && `color: ${named('color')},`
		].filter(Boolean);
		child = `Text(\n  '${(text.length > 40 ? text.slice(0, 40) + '...' : text).replaceAll("'", "\\'")}',\n  style: TextStyle(\n    ${style.join('\n    ')}\n  ),\n)`;
	}

	const parts = [
		`width: ${f.w},`,
		`height: ${f.h},`,
		insets(f.margin) && `margin: ${insets(f.margin)},`,
		insets(f.padding) && `padding: ${insets(f.padding)},`,
		deco.length && `decoration: BoxDecoration(\n  ${indent(deco.join('\n'))}\n),`,
		`child: ${child},`
	].filter(Boolean) as string[];
	const box = `Container(\n  ${indent(parts.join('\n'))}\n)`;

	const o = d['opacity'] ? num(d['opacity']) : 1;
	return o < 1 ? `Opacity(\n  opacity: ${o},\n  child: ${indent(box)},\n)` : box;
}

export const code: Record<Lang, (f: Facts) => string> = { css, tailwind, flutter };
