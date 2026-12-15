// Self-check for the flow map layout: node src/lib/inspector/flow.check.ts
import { layout, matches, toRoute, type FlowFile } from './flow.ts';
import { outline, paint } from './shapes.ts';

const eq = (got: unknown, want: unknown) => {
	if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
};

eq(toRoute('/src/routes/preview/+page.svelte'), '/preview');
eq(toRoute('/src/routes/preview/(app)/item/[id]/+page.svelte'), '/preview/item/[id]');
eq(matches('/preview/item/[id]', '/preview/item/7?mock=empty'), true);
eq(matches('/preview/item/[id]', '/preview/item'), false);
eq(matches('/preview/docs/[...rest]', '/preview/docs/a/b'), true);

const file: FlowFile = {
	title: 'Shop',
	flows: [
		{ id: 'start', title: 'Starter', nodes: [{ id: 'home', page: '/preview' }], edges: [['home', 'signin', 'go', 'handover']] },
		{
			id: 'acct',
			title: 'Account',
			nodes: [
				{ id: 'signin', page: '/preview/signin', mocks: ['default', 'error'] },
				{ id: 'signed', decision: 'Signed in?' },
				{ id: 'account', page: '/preview/account', mocks: ['default', 'empty'] },
				{ id: 'gone', page: '/preview/gone' }
			],
			edges: [['signin', 'signed'], ['signed', 'account', 'yes'], ['signed', 'signin', 'no']]
		}
	]
};
const routes = ['/preview', '/preview/signin', '/preview/account', '/preview/stray'];
const none = new Set<string>();

const l = layout(file, routes, none);
const at = (key: string) => l.boxes.find((b) => b.key === key)!;
// Root, flows, then each flow's tree: one column further right per step
eq(at('root').label, 'Shop');
eq(at('root').x < at('flow:acct').x && at('flow:acct').x < at('n:signin').x, true);
eq(at('n:signin').x < at('n:signed').x && at('n:signed').x < at('n:account').x, true);
// "gone" has no incoming edge: it hangs off the flow beside Sign in, and has no route
eq(at('n:gone').x, at('n:signin').x);
eq(at('n:gone').broken, true);
eq(at('n:account').broken, false);
// Unmapped branch holds routes no flow uses
eq(l.boxes.filter((b) => b.kind === 'orphan').map((b) => b.id), ['/preview/stray']);
// Children counted for the -/+ toggle; a parent sits centred on its children
eq([at('flow:acct').kids, at('n:signed').kids, at('n:account').kids], [2, 1, 0]);
eq(at('n:signed').y, at('n:account').y);
// Tree links carry labels; the "no" loop and the cross-flow hand-over are drawn on top
eq(l.links.filter((k) => !k.tree).map((k) => [k.label, !!k.handover]), [['go', true], ['no', false]]);
eq(l.links.some((k) => k.tree && k.label === 'yes'), true);

// Folding hides the branch; arrows into it point at the fold
const f = layout(file, routes, new Set(['flow:acct']));
eq(f.boxes.some((b) => b.key === 'n:signin'), false);
eq(f.boxes.find((b) => b.key === 'flow:acct')!.folded, true);
eq(f.links.filter((k) => !k.tree).map((k) => k.key), ['start#0']);

// Kinds come through; shapes draw
const k = layout({ flows: [{ id: 'f', title: 'F', nodes: [{ id: 'a', action: 'Tap' }, { id: 's', system: 'Save' }, { id: 'p', shape: 'panel', title: 'Sheet' }], edges: [['a', 's'], ['s', 'p']] }] }, [], none);
eq(k.boxes.filter((b) => b.key.startsWith('n:')).map((b) => `${b.kind}:${b.label}`).sort(), ['action:Tap', 'panel:Sheet', 'system:Save']);
eq(outline('decision', 100, 50), 'M50,2 L98,25 L50,48 L2,25 Z');
eq(paint('menu', { selected: true, broken: true }).width, 3.5);

console.log('flow.ts: all checks pass');
