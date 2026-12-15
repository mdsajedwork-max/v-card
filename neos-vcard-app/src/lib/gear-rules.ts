// Rules for adding gear, on plain data so scripts/check-gear.ts can test them in Node. Every gear's
// NFC chip and printed QR hold one link, https://neos-vcard.vercel.app/g/<code>; a read (tap, scan or
// the link opened) is looked up against the known codes and the user's gear.
// The app only knows gear once it is added (tap, scan or its link), never orders: no shipping state.
export type Gear = { id: string; code: string; product: string; since: string /* ISO date */ };
// other: linked to another account
export type Code = { product: string; other?: boolean; owner?: string }; // owner: the sample person a code linked to another account shows
export type Outcome =
	| { kind: 'new'; code: string; product: string }
	| { kind: 'mine'; gear: Gear }
	| { kind: 'other' }
	| { kind: 'unknown' };

export const GEAR_HOST = 'neos-vcard.vercel.app';
export const gearUrl = (code: string) => `https://${GEAR_HOST}/g/${code}`;

// A gear link (any host, so a test build's links work too) or a bare code like VC7K-Q2M9
export function codeOf(text: string): string | null {
	const t = text.trim();
	const link = t.match(/\/g\/([A-Za-z0-9]{4}-[A-Za-z0-9]{4})\/?(?:[?#].*)?$/);
	if (link) return link[1].toUpperCase();
	return /^[A-Za-z0-9]{4}-[A-Za-z0-9]{4}$/.test(t) ? t.toUpperCase() : null;
}

export function lookup(codes: Record<string, Code>, owned: Gear[], text: string): Outcome {
	const code = codeOf(text);
	const known = code ? codes[code] : undefined;
	if (!code || !known) return { kind: 'unknown' };
	const gear = owned.find((g) => g.code === code);
	if (gear) return { kind: 'mine', gear };
	if (known.other) return { kind: 'other' };
	return { kind: 'new', code, product: known.product };
}

// Adds a new gear and returns it
export function claim(owned: Gear[], code: string, product: string, today: string): Gear {
	const gear: Gear = { id: `g-${code}`, code, product, since: today };
	owned.push(gear);
	return gear;
}

// Unlinked gear leaves the list; its code can then be added again as new
export function unlink(owned: Gear[], id: string) {
	const i = owned.findIndex((g) => g.id === id);
	if (i >= 0) owned.splice(i, 1);
}

// The card that shows a profile, if any: one tied to it, else (while it is the active profile) one
// on Follow active. Only cards give a profile a card face; tags and keychains do not. None means the
// profile shows the virtual card.
export function cardFor(owned: Gear[], ties: Record<string, string>, activeId: string, profileId: string, isCard: (g: Gear) => boolean) {
	const cards = owned.filter(isCard);
	return cards.find((g) => ties[g.id] === profileId) ?? (profileId === activeId ? cards.find((g) => !ties[g.id]) : undefined);
}
