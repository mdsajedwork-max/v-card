// The user's contacts as they change: people saved after a bump come first, then the sample contacts,
// minus anyone removed (from a contact's profile) or blocked. Home and the feed read allContacts(), so a
// save, removal or block shows up there at once. Blocked people (by name, as the feed knows them) also
// drop out of the feed. A contact can also hold the person's other profiles saved after the first
// (extra, by contact id, in save order); ones the user said no to are declined and not offered again.
// ponytail: lasts until reload, like the rest of the mock data; replace with the contacts API.
import { contacts, type Contact, type Other } from '#lib/contacts.js';

const saved = $state<Contact[]>([]);
const removed = $state<string[]>([]); // ids
const blocked = $state<string[]>([]); // names
const extra = $state<Record<string, string[]>>({ c9: ['c9b'] }); // a sample contact with two profiles saved
const declined = $state<Record<string, string[]>>({});

export const isBlocked = (name: string) => blocked.includes(name);
export const allContacts = () => [...saved, ...contacts].filter((c) => !removed.includes(c.id) && !isBlocked(c.name));
export const isSaved = (id: string) => allContacts().some((c) => c.id === id);

// The person's saved profiles after the default one, and their Public ones still to offer
export const extrasOf = (c: Contact): Other[] => (extra[c.id] ?? []).map((id) => c.others?.find((o) => o.id === id)).filter((o): o is Other => !!o);
export const offerFor = (c: Contact): Other[] =>
	(c.others ?? []).filter((o) => o.visibility === 'public' && !extra[c.id]?.includes(o.id) && !declined[c.id]?.includes(o.id));

export function saveExtras(c: Contact, ids: string[]) {
	extra[c.id] = [...(extra[c.id] ?? []), ...ids.filter((id) => !extra[c.id]?.includes(id))];
}
export function decline(c: Contact, ids: string[]) {
	declined[c.id] = [...(declined[c.id] ?? []), ...ids];
}

export function saveContact(c: Contact) {
	const i = removed.indexOf(c.id);
	if (i >= 0) removed.splice(i, 1);
	if (!isSaved(c.id)) saved.unshift(c);
}

export function removeContact(id: string) {
	const i = saved.findIndex((c) => c.id === id);
	if (i >= 0) saved.splice(i, 1);
	if (!removed.includes(id)) removed.push(id);
	delete extra[id];
	delete declined[id];
}

// A brand-new account has no contacts: nothing saved, every sample contact left out
export function resetContacts() {
	saved.splice(0);
	for (const c of contacts) if (!removed.includes(c.id)) removed.push(c.id);
	for (const k of Object.keys(extra)) delete extra[k];
	for (const k of Object.keys(declined)) delete declined[k];
}

// Only for this user: the other person is not told
export function blockContact(c: Contact) {
	removeContact(c.id);
	if (!isBlocked(c.name)) blocked.push(c.name);
}
