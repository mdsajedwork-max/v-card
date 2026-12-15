// Token lookup straight from app.css, so the inspector never drifts from the real tokens.
// @theme inline values are inlined by Tailwind, not emitted as variables, so they cannot be read at runtime.
import appCss from '../../app.css?raw';
import { toHex } from './read';

// Colour tokens the white and black themes define (--ink, --brand-ink, ...)
const COLORS = [...new Set([...appCss.matchAll(/^\s*--([\w-]+):\s*#/gm)].map((m) => m[1]))].sort(
	(a, b) => +a.startsWith('art-') - +b.startsWith('art-') // semantic names before art-
);
// Tokens Tailwind exposes as colour utilities (--color-X in @theme)
const UTILS = new Set([...appCss.matchAll(/--color-([\w-]+):/g)].map((m) => m[1]));
const RADII = [...appCss.matchAll(/--radius-([\w-]+):\s*(\d+)px/g)].map((m) => [m[1], +m[2]] as const);

const PREFIX: Record<string, string> = { color: 'text', 'background-color': 'bg', 'border-color': 'border' };

export type Match = { token: string; util?: string };

/** Colour tokens whose value, as resolved on this element (so per section ground), equals hex. */
export function colorTokens(el: Element, prop: string, hex: string): Match[] {
	const cs = el.ownerDocument.defaultView!.getComputedStyle(el);
	return COLORS.filter((n) => toHex(cs.getPropertyValue(`--${n}`)) === hex).map((n) => ({
		token: `--${n}`,
		util: UTILS.has(n) ? `${PREFIX[prop]}-${n}` : undefined
	}));
}

/** Radius token for a uniform radius such as "4px"; undefined when none matches. */
export function radiusToken(value: string): Match | undefined {
	const r = RADII.find(([, px]) => value === `${px}px`);
	return r && { token: `--radius-${r[0]}`, util: `rounded-${r[0]}` };
}
