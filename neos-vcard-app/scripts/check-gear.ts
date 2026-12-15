// Self-check for adding gear. Run: node scripts/check-gear.ts
import { cardFor, claim, codeOf, gearUrl, lookup, unlink, type Code, type Gear } from '../src/lib/gear-rules.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};

const codes: Record<string, Code> = {
	'AAAA-1111': { product: 'card-matte' },
	'BBBB-2222': { product: 'key-black' },
	'CCCC-3333': { product: 'card-ember' },
	'DDDD-4444': { product: 'card-sun', other: true }
};
const owned: Gear[] = [
	{ id: 'mine', code: 'AAAA-1111', product: 'card-matte', since: '2026-01-01' },
	{ id: 'keys', code: 'BBBB-2222', product: 'key-black', since: '2026-01-02' }
];

ok(codeOf(gearUrl('CCCC-3333')) === 'CCCC-3333', 'link to code');
ok(codeOf('https://localhost:5173/g/cccc-3333/?from=nfc') === 'CCCC-3333', 'any host, trailing slash, query, lower case');
ok(codeOf('  cccc-3333 ') === 'CCCC-3333', 'bare code');
ok(codeOf('https://example.com/u/rafiq') === null && codeOf('hello') === null && codeOf('') === null, 'not a gear link');

ok(lookup(codes, owned, 'CCCC-3333').kind === 'new', 'new gear');
ok(lookup(codes, owned, 'AAAA-1111').kind === 'mine', 'already yours');
ok(lookup(codes, owned, 'DDDD-4444').kind === 'other', "someone else's");
ok(lookup(codes, owned, 'ZZZZ-9999').kind === 'unknown' && lookup(codes, owned, 'nope').kind === 'unknown', 'unknown');

const added = claim(owned, 'CCCC-3333', 'card-ember', '2026-02-02');
ok(added.id === 'g-CCCC-3333' && owned.length === 3 && lookup(codes, owned, 'CCCC-3333').kind === 'mine', 'new gear added');

unlink(owned, added.id);
ok(owned.length === 2 && lookup(codes, owned, 'CCCC-3333').kind === 'new', 'unlinked gear can be added again');

// Which card shows a profile (cards only; keychains never)
const isCard = (g: Gear) => g.product.startsWith('card-');
const mine = owned.find((g) => g.id === 'mine')!;
ok(cardFor(owned, {}, 'work', 'work', isCard) === mine, 'follow active: the active profile gets the card');
ok(cardFor(owned, {}, 'work', 'photo', isCard) === undefined, 'follow active: an inactive profile is cardless');
ok(cardFor(owned, { mine: 'photo' }, 'work', 'photo', isCard) === mine, 'tied: that profile gets the card');
ok(cardFor(owned, { mine: 'photo' }, 'work', 'work', isCard) === undefined, 'tied elsewhere: the active profile is cardless');
ok(cardFor(owned.filter((g) => g.id === 'keys'), {}, 'work', 'work', isCard) === undefined, 'a keychain alone gives no card');
ok(cardFor([], {}, 'work', 'work', isCard) === undefined, 'no gear: cardless');

console.log('OK: gear links, lookup outcomes, claim, unlink and which card shows a profile');
