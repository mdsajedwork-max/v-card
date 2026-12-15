// Inspector notes: what to change on an element, plus enough identity for a coding agent to find it in
// the source. Identity comes from Svelte's dev-mode __svelte_meta.loc (file:line:column), which every
// element carries; no authored IDs needed. No Svelte or Vite imports: notes.check.ts runs this in Node.

export type Loc = { file: string; line: number; column: number };
export type Note = {
	id: number;
	page: string;
	mock: string | null;
	loc: Loc | null;
	chain: Loc[]; // distinct source locations above the element, up to the route file
	tag: string;
	text: string;
	classes: string[];
	dataId: string | null;
	nth: number; // position among siblings from the same source line (lists), 1-based
	of: number;
	path: string; // DOM path, the fallback when there is no source location
	note: string;
};

/** The parts of a DOM element capture needs, so the check can pass plain objects. */
export interface El {
	tagName: string;
	textContent: string | null;
	parentElement: El | null;
	children: ArrayLike<El>;
	getAttribute(name: string): string | null;
}

export function locOf(e: El): Loc | null {
	const l = (e as { __svelte_meta?: { loc?: Loc } | null }).__svelte_meta?.loc;
	return l ? { file: l.file, line: l.line, column: l.column } : null;
}
const key = (e: El) => {
	const l = locOf(e);
	return l ? `${l.file}:${l.line}:${l.column}` : `<${e.tagName}>`;
};
const show = (l: Loc) => `${l.file}:${l.line}:${l.column}`;
const isRoute = (l: Loc) => /\/routes\/.*\+(page|layout)\.svelte$/.test(l.file);

/** Position among the parent's children rendered from the same source line. */
function position(e: El): [nth: number, of: number] {
	const k = key(e);
	const same = Array.from(e.parentElement?.children ?? [e]).filter((c) => key(c) === k);
	return [same.indexOf(e) + 1, same.length];
}

export function capture(e: El, page: string, mock: string | null, note: string): Note {
	const loc = locOf(e);
	const chain: Loc[] = [];
	let last = loc ? show(loc) : '';
	const tags: string[] = [];
	for (let p = e.parentElement; p && p.tagName !== 'BODY' && p.tagName !== 'HTML'; p = p.parentElement) tags.unshift(p.tagName.toLowerCase());
	for (let p = e.parentElement; p; p = p.parentElement) {
		const l = locOf(p);
		if (!l || show(l) === last) continue;
		if (loc && l.file === loc.file) continue; // same file as the element: its own line already says where
		if (chain.some((c) => c.file === l.file)) continue;
		chain.push(l);
		last = show(l);
		if (isRoute(l) || chain.length === 6) break;
	}
	const [nth, of] = position(e);
	const text = (e.textContent ?? '').replace(/\s+/g, ' ').trim();
	return {
		id: Date.now() + Math.random(),
		page,
		mock,
		loc,
		chain,
		tag: e.tagName.toLowerCase(),
		text: text.length > 60 ? `${text.slice(0, 57)}...` : text,
		classes: (e.getAttribute('class') ?? '').split(/\s+/).filter(Boolean),
		dataId: e.getAttribute('data-id'),
		nth,
		of,
		path: [...tags, e.tagName.toLowerCase()].join(' > '),
		note
	};
}

/** The element a note points at on the current page, or null once it no longer exists. */
export function find(all: Iterable<El>, n: Note): El | null {
	if (!n.loc) return null;
	const want = show(n.loc);
	let fallback: El | null = null;
	for (const e of all) {
		if (key(e) !== want) continue;
		const [nth, of] = position(e);
		if (nth === n.nth && of === n.of) return e;
		if (nth === n.nth) fallback ??= e; // list grew or shrank since the note
	}
	return fallback;
}

/** Plain-text prompt for a coding agent: device, then notes grouped by page and mock state. */
export function prompt(notes: Note[], device: string) {
	const out = [`UI change notes from the device simulator (device ${device})`];
	const groups = new Map<string, number[]>();
	notes.forEach((n, i) => {
		const g = `${n.page}${n.mock ? ` (mock: ${n.mock})` : ''}`;
		groups.set(g, [...(groups.get(g) ?? []), i]);
	});
	for (const [g, ids] of groups) {
		out.push('', `## ${g}`);
		for (const i of ids) {
			const n = notes[i];
			out.push(`${i + 1}. <${n.tag}>${n.text ? ` "${n.text}"` : ''}`);
			out.push(n.loc ? `   at ${show(n.loc)}` : `   at unknown source (DOM path: ${n.path})`);
			if (n.chain.length) out.push(`   inside ${n.chain.map(show).join(' < ')}`);
			if (n.of > 1) out.push(`   item ${n.nth} of ${n.of}`);
			if (n.dataId) out.push(`   data-id: ${n.dataId}`);
			if (n.classes.length) out.push(`   classes: ${n.classes.join(' ')}`);
			out.push(`   change: ${n.note.trim().replace(/\n+/g, '\n           ')}`);
		}
	}
	return out.join('\n');
}
