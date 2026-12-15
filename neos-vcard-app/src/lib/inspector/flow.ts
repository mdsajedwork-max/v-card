// Flow map: the flow file format a project declares in src/routes/preview/flow.ts, and the mind-map
// layout the Map draws. No Svelte or Vite imports: flow.check.ts runs this in Node.

/** A screen. menu: a page (default); section: a tab or section inside a page; panel: a modal, drawer or sheet; result: an end state. */
export type Screen = 'menu' | 'section' | 'panel' | 'result';
export type ScreenNode = { id: string; title?: string; page?: string; shape?: Screen; mocks?: string[] };
export type ActionNode = { id: string; action: string }; // what the user does
export type SystemNode = { id: string; system: string }; // what the system does on its own
export type DecisionNode = { id: string; decision: string };
export type FlowNode = ScreenNode | ActionNode | SystemNode | DecisionNode;
/** 'handover' marks a hand-over to another flow, team or system (drawn red and dashed). */
export type Edge = [from: string, to: string, label?: string, kind?: 'handover'];
export type Flow = { id: string; title: string; nodes: FlowNode[]; edges: Edge[] };
/** title names the map's root node (the project). */
export type FlowFile = { title?: string; flows: Flow[] };

export type Kind = Screen | 'action' | 'system' | 'decision' | 'root' | 'flow' | 'orphan';
export type Box = {
	key: string;
	id: string;
	kind: Kind;
	label: string;
	x: number;
	y: number;
	w: number;
	h: number;
	page?: string;
	mocks: string[];
	broken?: boolean;
	start?: boolean;
	kids: number; // children in the tree, shown or not
	folded: boolean;
};
export type Link = { key: string; label?: string; handover?: boolean; tree: boolean; d: string; lx: number; ly: number };
export type Layout = { boxes: Box[]; links: Link[]; w: number; h: number };

export const W = 168;
export const H = 48;
export const ROOT = 112; // root circle diameter
const GAP_X = 80;
const GAP_Y = 12;
const PAD = 24;
const LOOP = 28; // depth of return-arrow loops

/** '/src/routes/preview/(app)/item/[id]/+page.svelte' -> '/preview/item/[id]' */
export function toRoute(file: string) {
	return file.replace(/^\/src\/routes/, '').replace(/\/\+page\.svelte$/, '').replace(/\/\([^/]+\)/g, '') || '/';
}

/** Whether a concrete path (query ignored) is served by a route pattern with [params]. */
export function matches(route: string, path: string) {
	const re = route.replace(/\[\.\.\.[^\]]+\]/g, '.*').replace(/\[[^\]]+\]/g, '[^/]+');
	return new RegExp(`^${re}/?$`).test(path.split('?')[0]);
}

export const kindOf = (n: FlowNode): Kind =>
	'action' in n ? 'action' : 'system' in n ? 'system' : 'decision' in n ? 'decision' : (n.shape ?? 'menu');
export const labelOf = (n: FlowNode) =>
	'action' in n ? n.action : 'system' in n ? n.system : 'decision' in n ? n.decision : (n.title ?? n.page ?? n.id);
const pageOf = (n: FlowNode) => ('page' in n ? n.page : undefined);

function link(a: Box, b: Box, key: string, tree: boolean, label?: string, handover?: boolean): Link {
	const base = { key, label, handover, tree };
	if (b.x > a.x + a.w / 2) {
		// Forward: right edge to left edge, the mind-map fan
		const [x1, y1, x2, y2] = [a.x + a.w, a.y + a.h / 2, b.x, b.y + b.h / 2];
		const m = (x1 + x2) / 2;
		return { ...base, d: `M${x1},${y1} C${m},${y1} ${m},${y2} ${x2},${y2}`, lx: x2 - 28, ly: y2 - 8 };
	}
	// Same column or behind: loop out to the right of both boxes
	const [x1, y1, x2, y2] = [a.x + a.w, a.y + a.h / 2, b.x + b.w, b.y + b.h / 2];
	const far = Math.max(x1, x2) + LOOP + 12;
	return { ...base, d: `M${x1},${y1} C${far},${y1} ${far},${y2} ${x2},${y2}`, lx: far - 8, ly: (y1 + y2) / 2 };
}

type T = Omit<Box, 'x' | 'y' | 'kids' | 'folded'> & { children: T[]; parent?: T; x: number; y: number };

/**
 * Mind-map layout: root on the left, one branch per flow, each flow's steps as a tree to the right
 * (first-found path wins; other edges such as "no" loops and hand-overs are drawn on top). folded:
 * box keys whose branch is hidden. Screens with a page are matched against routes, so drift shows up as
 * broken boxes (no route) and an Unmapped branch (route in no flow).
 */
export function layout(file: FlowFile, routes: string[], folded: ReadonlySet<string>, names = { root: 'Project', unmapped: 'Unmapped pages' }): Layout {
	const node = (b: Omit<T, 'children' | 'x' | 'y'>): T => ({ ...b, children: [], x: 0, y: 0 });
	const root = node({ key: 'root', id: 'root', kind: 'root', label: file.title ?? names.root, w: ROOT, h: ROOT, mocks: [] });
	const byId = new Map<string, T>();
	const tree = new Set<Edge>();
	const used = new Set<string>();
	const adopt = (p: T, c: T) => ((c.parent = p), p.children.push(c));

	for (const f of file.flows) {
		const fl = node({ key: `flow:${f.id}`, id: f.id, kind: 'flow', label: f.title, w: W, h: H, mocks: [String(f.nodes.filter(pageOf).length)] });
		adopt(root, fl);
		const mine = new Map<string, T>();
		f.nodes.forEach((n, i) => {
			const page = pageOf(n);
			if (page) for (const r of routes) if (matches(r, page)) used.add(r);
			const t = node({
				key: `n:${n.id}`,
				id: n.id,
				kind: kindOf(n),
				label: labelOf(n),
				w: W,
				h: H,
				page,
				mocks: 'mocks' in n ? (n.mocks ?? []) : [],
				broken: !!page && !routes.some((r) => matches(r, page)),
				start: i === 0
			});
			mine.set(n.id, t);
			byId.set(n.id, t);
		});
		// Spanning tree: depth-first along edges from nodes nothing in this flow points to
		const inner = f.edges.filter(([a, b]) => mine.has(a) && mine.has(b));
		const seen = new Set<string>();
		const walk = (id: string) => {
			for (const e of inner)
				if (e[0] === id && !seen.has(e[1])) {
					seen.add(e[1]);
					tree.add(e);
					adopt(mine.get(id)!, mine.get(e[1])!);
					walk(e[1]);
				}
		};
		const heads = f.nodes.filter((n) => !inner.some((e) => e[1] === n.id));
		for (const n of [...heads, ...f.nodes])
			if (!seen.has(n.id)) {
				seen.add(n.id);
				adopt(fl, mine.get(n.id)!);
				walk(n.id);
			}
	}

	const orphans = routes.filter((r) => !used.has(r));
	if (orphans.length) {
		const g = node({ key: 'flow:', id: '', kind: 'flow', label: names.unmapped, w: W, h: H, mocks: [String(orphans.length)] });
		adopt(root, g);
		for (const r of orphans) adopt(g, node({ key: `orphan:${r}`, id: r, kind: 'orphan', label: r, w: W, h: H, page: r, mocks: [] }));
	}

	// Place: leaves stack top to bottom, parents centre on their children
	let cursor = PAD;
	const boxes: Box[] = [];
	const place = (t: T, x: number) => {
		t.x = x;
		const open = t.children.length > 0 && !folded.has(t.key);
		if (open) {
			for (const c of t.children) place(c, x + t.w + GAP_X);
			const [a, z] = [t.children[0], t.children[t.children.length - 1]];
			t.y = Math.max(PAD, (a.y + a.h / 2 + z.y + z.h / 2) / 2 - t.h / 2);
			cursor = Math.max(cursor, t.y + t.h + GAP_Y);
		} else {
			t.y = cursor;
			cursor += t.h + GAP_Y;
		}
		const { children, parent: _, ...b } = t;
		boxes.push({ ...b, kids: children.length, folded: children.length > 0 && !open });
	};
	place(root, PAD);

	// Nearest shown ancestor, so arrows into a folded branch point at its fold
	const at = new Map(boxes.map((b) => [b.key, b]));
	const shown = (t: T): Box => at.get(t.key) ?? shown(t.parent!);
	const links: Link[] = [];
	const walkLinks = (t: T) => {
		if (!at.has(t.key)) return;
		for (const c of t.children) {
			const b = at.get(c.key);
			if (!b) continue;
			const e = [...tree].find((e) => e[1] === c.id && byId.get(e[0]) === t);
			links.push(link(at.get(t.key)!, b, `${t.key}>${c.key}`, true, e?.[2], e?.[3] === 'handover'));
			walkLinks(c);
		}
	};
	walkLinks(root);
	for (const f of file.flows)
		f.edges.forEach((e, i) => {
			if (tree.has(e)) return;
			const [from, to, label, kind] = e;
			const [ta, tb] = [byId.get(from), byId.get(to)];
			if (!ta || !tb) return;
			const [a, b] = [shown(ta), shown(tb)];
			if (a !== b) links.push(link(a, b, `${f.id}#${i}`, false, label, kind === 'handover'));
		});

	const w = Math.max(...boxes.map((b) => b.x + b.w)) + PAD + LOOP + 24;
	return { boxes, links, w, h: Math.max(cursor, ...boxes.map((b) => b.y + b.h + GAP_Y)) + PAD };
}
