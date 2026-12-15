// The user's gear (cards, tags, keychains they hold), added by tapping or scanning it (gear-rules.ts).
// A gear's id stays its own, so two of the same card can be owned; which profile it shows is
// store.ties[gear.id] in profile.svelte.ts. pairing: a gear waiting for its new profile (pending, and
// the draft Me opens in its editor); defaulted: the last one was added on the default profile instead.
// ponytail: mock gear and codes that reset on reload; replace with the account API when there is a backend.
import { byId, catalogue, type Product } from '#lib/products.js';
import { store, tie, type Mine } from '#lib/profile.svelte.js';
import { cardFor as cardIn, claim, lookup, unlink, type Code, type Gear } from '#lib/gear-rules.js';

// Sample codes: the two the user owns, two new ones, and one linked to another account. NEXT is the
// order Simulate gear tap reads them in.
export const codes: Record<string, Code> = {
	'VC7K-Q2M9': { product: 'card-matte' },
	'VCK3-X8PB': { product: 'key-black' },
	'VCN4-R6TD': { product: 'card-ember' },
	'VCN8-J2WL': { product: 'tag-white' },
	'VCX5-H9ZC': { product: 'card-sun', other: true, owner: 'n4' }
};
export const NEXT = ['VCN4-R6TD', 'VC7K-Q2M9', 'VCX5-H9ZC', 'VCK3-X8PB', 'VCN8-J2WL'];

export const owned = $state<Gear[]>([
	{ id: 'card-matte', code: 'VC7K-Q2M9', product: 'card-matte', since: '2026-08-12' },
	{ id: 'key-black', code: 'VCK3-X8PB', product: 'key-black', since: '2026-10-20' }
]);

// sheet.open: the Add a gear page is open, so a simulated tap is its read rather than opening a link
export const sheet = $state({ open: false });
export const pairing = $state({ pending: null as { code: string; product: string } | null, draft: null as Mine | null, defaulted: false });

let turn = 0;
export const nextCode = () => NEXT[turn++ % NEXT.length];

// Simulate empty card tap: a new code nobody owns, for a random product, added to the sample codes
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I
const pick = <T>(xs: ArrayLike<T>) => xs[Math.floor(Math.random() * xs.length)];
export function freshCode() {
	let code: string;
	do code = `VC${pick(ALPHA)}${pick(ALPHA)}-${Array.from({ length: 4 }, () => pick(ALPHA)).join('')}`;
	while (codes[code]);
	codes[code] = { product: pick(catalogue).id };
	return code;
}

// An empty card tapped while signed out, remembered on this tab until the detected-gear page is answered
// (through login or registration, and a reload). found() puts its code back among the sample codes, which
// reset on reload, and gives nothing once the card is owned.
const FOUND = 'vc-found';
export type Found = { code: string; product: string };
export function remember(f: Found) {
	try {
		sessionStorage.setItem(FOUND, JSON.stringify(f));
	} catch {
		// storage blocked: the card is not remembered
	}
}
export function found(): Found | null {
	try {
		const f = JSON.parse(sessionStorage.getItem(FOUND) ?? 'null') as Found | null;
		if (!f) return null;
		codes[f.code] ??= { product: f.product };
		return owned.some((g) => g.code === f.code) ? null : f;
	} catch {
		return null;
	}
}
export function forget() {
	try {
		sessionStorage.removeItem(FOUND);
	} catch {
		// nothing to clear
	}
}

export const lookupGear = (text: string) => lookup(codes, owned, text);
export const isOwned = (p: Product) => owned.some((g) => g.product === p.id);
// The card product that shows a profile, or null when it shows the virtual card
export function cardFor(profileId: string) {
	const g = cardIn(owned, store.ties, store.activeId, profileId, (x) => byId(x.product).type === 'card');
	const p = g && byId(g.product);
	return p?.type === 'card' ? p : null;
}

// Adds the gear and sets what it shows: 'active' or a profile id
export function addGear(code: string, product: string, shows: string) {
	const gear = claim(owned, code, product, new Date().toISOString().slice(0, 10));
	tie(gear.id, shows);
	return gear;
}

// A brand-new account has no gear
export const resetGear = () => owned.splice(0);

export function unlinkGear(id: string) {
	unlink(owned, id);
	delete store.ties[id];
}
