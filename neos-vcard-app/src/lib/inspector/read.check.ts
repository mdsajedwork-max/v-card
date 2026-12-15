// Self-check for the pure maths in read.ts: node src/lib/inspector/read.check.ts
import { distances, sides, toHex } from './read.ts';

// No @types/node in this project, so a two-line assert instead of node:assert
const eq = (got: unknown, want: unknown) => {
	if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
};

const vals = (a: Parameters<typeof distances>[0], b: Parameters<typeof distances>[1]) =>
	distances(a, b).map((l) => l.value);

// Heading above a paragraph, 16px apart
eq(vals({ x: 0, y: 0, w: 100, h: 40 }, { x: 0, y: 56, w: 100, h: 20 }), [16]);
// Side by side, 24px apart
eq(vals({ x: 0, y: 0, w: 50, h: 50 }, { x: 74, y: 0, w: 50, h: 50 }), [24]);
// Diagonal: gap on both axes
eq(vals({ x: 0, y: 0, w: 10, h: 10 }, { x: 20, y: 30, w: 10, h: 10 }), [10, 20]);
// Button inside a card: top, right, bottom, left
eq(vals({ x: 20, y: 10, w: 60, h: 30 }, { x: 0, y: 0, w: 100, h: 50 }), [10, 20, 10, 20]);
// Same element: nothing to measure
eq(vals({ x: 0, y: 0, w: 10, h: 10 }, { x: 0, y: 0, w: 10, h: 10 }), []);
// Partial overlap: only differing edges
eq(vals({ x: 0, y: 0, w: 50, h: 50 }, { x: 25, y: 0, w: 50, h: 50 }), [25, 25]);

eq(toHex('rgb(170, 76, 14)'), '#aa4c0e');
eq(toHex('rgba(0, 0, 0, 0)'), null);
eq(toHex('rgba(10, 10, 10, 0.5)'), '#0a0a0a80');
eq(toHex('color(srgb 1 1 1)'), '#ffffff');
eq(toHex(' #F3924D'), '#f3924d');
eq(toHex('#fff'), '#ffffff');
eq(toHex('#f3924d55'), '#f3924d55');

eq(sides([24, 24, 24, 24]), '24px');
eq(sides([0, 20, 0, 20]), '0 20px');
eq(sides([1, 2, 3, 4]), '1px 2px 3px 4px');

console.log('read.ts: all checks pass');
