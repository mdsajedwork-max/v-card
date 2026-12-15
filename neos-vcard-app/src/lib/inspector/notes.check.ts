// Self-check for inspector notes: node src/lib/inspector/notes.check.ts
import { capture, find, prompt, type El } from './notes.ts';

const eq = (got: unknown, want: unknown) => {
	if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
};

// Tiny fake DOM: el(tag, file:line, text, class, children)
type Fake = El & { __svelte_meta?: { loc: { file: string; line: number; column: number } } };
function el(tag: string, at: string | null, text = '', cls = '', kids: Fake[] = [], attrs: Record<string, string> = {}): Fake {
	const [file, line] = at ? at.split(':') : [];
	const e: Fake = {
		tagName: tag.toUpperCase(),
		textContent: text || kids.map((k) => k.textContent).join(' '),
		parentElement: null,
		children: kids,
		getAttribute: (n) => (n === 'class' ? cls || null : (attrs[n] ?? null)),
		...(at ? { __svelte_meta: { loc: { file, line: +line, column: 3 } } } : {})
	};
	for (const k of kids) k.parentElement = e;
	return e;
}

const PAGE = 'src/routes/preview/account/+page.svelte';
const items = ['Landing', 'Checkout', 'Settings'].map((t) => el('li', `${PAGE}:40`, t, 'label py-3'));
const btn = el('button', 'src/lib/Button.svelte:5', 'Sign  out', 'h-11 rounded-sm', [], { 'data-id': 'sign-out' });
const card = el('div', 'src/lib/Card.svelte:2', '', '', [btn]);
const main = el('main', `${PAGE}:30`, '', '', [el('ul', `${PAGE}:39`, '', '', items), el('section', `${PAGE}:44`, '', '', [card])]);
el('body', null, '', '', [main]);

// List item: shared line, position and text
const li = capture(items[1], '/preview/account', 'default', 'bold this');
eq([li.loc?.line, li.nth, li.of, li.text, li.chain], [40, 2, 3, 'Checkout', []]);

// Component: chain walks up to the page file; data-id and classes captured; text collapsed
const b = capture(btn, '/preview/account', null, 'make it red');
eq(b.chain.map((l) => `${l.file}:${l.line}`), ['src/lib/Card.svelte:2', `${PAGE}:44`]);
eq([b.dataId, b.classes, b.text, b.path], ['sign-out', ['h-11', 'rounded-sm'], 'Sign out', 'main > section > div > button']);

// No source location: falls back to the DOM path
const plain = el('p', null, 'hi');
el('div', null, '', '', [plain]);
eq(capture(plain, '/preview', null, 'x').loc, null);

// Re-find on the page; gone when the element is gone
const all = [main, ...items, btn, card];
eq(find(all, li) === items[1], true);
eq(find(all, b) === btn, true);
eq(find([main], li) === null, true);

// Prompt groups by page and mock, numbers across the whole list
const p = prompt([li, b, { ...capture(plain, '/preview', null, 'bigger') }], '393 x 852, base');
eq(p.split('\n').filter((l) => l.startsWith('## ')), ['## /preview/account (mock: default)', '## /preview/account', '## /preview']);
eq(p.includes(`1. <li> "Checkout"\n   at ${PAGE}:40:3\n   item 2 of 3\n   classes: label py-3\n   change: bold this`), true);
eq(p.includes(`2. <button> "Sign out"\n   at src/lib/Button.svelte:5:3\n   inside src/lib/Card.svelte:2:3 < ${PAGE}:44:3\n   data-id: sign-out`), true);
eq(p.includes('3. <p> "hi"\n   at unknown source (DOM path: div > p)'), true);

console.log('notes.ts: all checks pass');
