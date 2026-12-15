// Self-check for the post-art kit. Run: node scripts/check-post-art.ts
import { readFileSync } from 'node:fs';
import { LOOKS, lookOf, looksFor, MOTIFS, OLD, RECOMMENDED } from '../src/lib/post-art/index.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};

// The post types, read from feed.svelte.ts (it holds Svelte state, so it is not imported here)
const src = readFileSync(new URL('../src/lib/feed.svelte.ts', import.meta.url), 'utf8');
const types = [...src.match(/POST_TYPES = \[([^\]]+)\]/)![1].matchAll(/'([a-z]+)'/g)].map((m) => m[1]);
ok(types.length >= 28, 'post types read');

for (const ty of types as never[]) {
	const looks = looksFor(ty);
	ok(looks.length >= 3, `at least 3 looks for ${ty}`);
	ok(new Set(looks.map((l) => l.motif)).size === MOTIFS.length, `every motif for ${ty}`);
	ok(looks.slice(0, RECOMMENDED).every((l) => l.picture === looks[0].picture), `one picture for ${ty}`);
}
ok(new Set(LOOKS.map((l) => l.id)).size === LOOKS.length, 'look ids unique');
for (const [old, now] of Object.entries(OLD)) {
	const l = lookOf(old);
	ok(l && l.id === now, `old look ${old} maps to ${now}`);
}
ok(lookOf('nope') === undefined, 'unknown look');

console.log(`OK: ${LOOKS.length} looks for ${types.length} post types, ${Object.keys(OLD).length} old looks mapped`);
