// Simulated phone-to-phone bump (like NameDrop): a bump plays the top-edge glow (in the app layout, so
// it works on every page) and announces the next nearby person to screen readers; when the glow ends,
// that person's profile opens full screen (PersonProfile), where the user can save or share them.
// Tapping a saved contact on Home, or a (simulated) QR scan, opens the same profile.
// ponytail: sample nearby people, no real proximity; replace with the device API if one ever exists.
import type { Face } from '#lib/faces.js';
import { details, type Contact } from '#lib/contacts.js';
import { allContacts, isSaved } from '#lib/saved.svelte.js';
import type { Link, Profile } from '#lib/profile.svelte.js';
import { sampleSections } from '#lib/sample-sections.js';

// People from the feed who are not saved contacts, plus two more
const nearby: Contact[] = [
	{ id: 'n1', face: 7, name: 'Shahana Parvin', occupation: 'Talent Partner', city: 'Dhaka', phone: '+880 1715-660201', email: 'shahana.parvin@example.com', reach: ['call', 'email'], finish: 'ember', texture: 'metal', others: [{ id: 'n1b', label: 'Mentoring', visibility: 'public', face: 7, name: 'Shahana Parvin', occupation: 'Career mentor', city: 'Dhaka', phone: '+880 1715-660202', reach: ['whatsapp'], finish: 'peach', texture: 'pvc' }] },
	{ id: 'n2', face: 1, name: 'Sumaiya Akhter', occupation: 'Product Designer', city: 'Dhaka', email: 'sumaiya.akhter@example.com', linkedin: 'sumaiya-akhter', reach: ['linkedin', 'email'], finish: 'peach', texture: 'pvc', others: [{ id: 'n2b', label: 'Illustration', visibility: 'public', face: 1, name: 'Sumaiya Akhter', occupation: 'Illustrator', city: 'Dhaka', email: 'sumaiya.draws@example.com', reach: ['email'], finish: 'sun', texture: 'bamboo' }, { id: 'n2c', label: 'Personal', visibility: 'hidden', face: 1, name: 'Sumaiya Akhter', occupation: 'Cat person', city: 'Dhaka', phone: '+880 1555-000111', reach: ['call'], finish: 'matte', texture: 'pvc' }] },
	{ id: 'n3', face: 10, name: 'Rezaul Karim', occupation: 'Bank Manager', city: 'Rajshahi', phone: '+880 1817-440392', reach: ['call', 'whatsapp'] },
	{ id: 'n4', face: 12, name: 'Tanvir Hossain', occupation: 'Recruiter', city: 'Chattogram', phone: '+880 1913-208874', email: 'tanvir.hossain@example.com', reach: ['whatsapp', 'email'], finish: 'sun', texture: 'pvc', others: [{ id: 'n4b', label: 'Football', visibility: 'hidden', face: 12, name: 'Tanvir Hossain', occupation: 'Youth football coach', city: 'Chattogram', phone: '+880 1913-208875', reach: ['call'], finish: 'umber', texture: 'pvc' }] },
	{ id: 'n5', face: 14, name: 'Farhan Siddique', occupation: 'Software Engineer', city: 'Sylhet', linkedin: 'farhan-siddique', reach: ['linkedin'], finish: 'umber', texture: 'bamboo' },
	{ id: 'n6', face: 8, name: 'Nasrin Sultana', occupation: 'School Principal', city: 'Barishal', phone: '+880 1612-775310', reach: ['call'] },
	{ id: 'n7', face: 4, name: 'Mahbub Hasan', occupation: 'Cardiologist', city: 'Sylhet', phone: '+880 1711-302958', reach: ['call', 'whatsapp'], finish: 'matte', texture: 'pvc' },
	{ id: 'n8', face: 3, name: 'Tasnim Ara', occupation: 'Event Manager', city: 'Dhaka', email: 'tasnim.ara@example.com', reach: ['email'], finish: 'ember', texture: 'pvc', others: [{ id: 'n8b', label: 'Weddings', visibility: 'public', face: 3, name: 'Tasnim Ara', occupation: 'Wedding planner', city: 'Dhaka', phone: '+880 1812-998877', reach: ['call', 'whatsapp'], finish: 'peach', texture: 'metal' }] }
];

// A person (nearby or saved) as a public profile: their contact details plus their area, bio and links
// (details in contacts.ts); everything they shared is Public, and the ways they shared (call, WhatsApp,
// email, LinkedIn) are their main contact buttons
export function profileOf(c: Contact): Profile {
	const more = details[c.id] ?? { area: '', bio: '', links: [] };
	const links: Link[] = [
		...(c.linkedin ? [{ id: 'li', kind: 'linkedin' as const, value: c.linkedin }] : []),
		...more.links.filter(([kind]) => !(c.linkedin && kind === 'linkedin')).map(([kind, value], i) => ({ id: `x${i}`, kind, value }))
	].map((l) => ({ ...l, label: '', vis: 'public' }));
	const keys = { call: 'phone', whatsapp: 'whatsapp', email: 'email', linkedin: 'li' } as const;
	return {
		name: c.name,
		occupation: c.occupation,
		bio: more.bio,
		phone: c.phone ?? '',
		email: c.email ?? '',
		address: { area: more.area, city: c.city },
		links,
		vis: { bio: 'public', phone: 'public', whatsapp: c.reach.includes('whatsapp') ? 'public' : 'hidden', email: 'public', address: 'public' },
		sections: sampleSections[c.id] ?? {},
		primary: c.reach.map((ch) => keys[ch])
	};
}

// key changes on every bump so the glow restarts even when bumps come back to back. met: the person
// whose profile is open (PersonProfile), until the user closes it. from: 'bump' after the glow, 'list'
// when a saved contact is tapped on Home, 'scan' when the QR scanner reads a V Card code; origin is then
// that row or the scanner's viewfinder, which the profile grows out of.
export const bump = $state({
	person: null as Contact | null,
	key: 0,
	met: null as Contact | null,
	from: 'bump' as 'bump' | 'list' | 'scan' | 'feed',
	origin: null as HTMLElement | null
});

let turn = 0;
const next = () => nearby[turn++ % nearby.length];
// For the signed-out visitor page (/preview/v/<id>): the sample people's ids, one by id (nearby or a
// saved contact), and the next one a signed-out bump or scan meets
export const nearbyIds = nearby.map((c) => c.id);
export const personById = (id: string) => nearby.find((c) => c.id === id) ?? allContacts().find((c) => c.id === id);
export const nextPersonId = () => next().id;

export function startBump() {
	bump.person = next();
	bump.key++;
}

export function endBump() {
	bump.person = null;
}

export function meet() {
	Object.assign(bump, { met: bump.person, from: 'bump', origin: null });
}
export function openContact(c: Contact, origin: HTMLElement | null) {
	Object.assign(bump, { met: c, from: 'list', origin });
}
// Someone from the feed, by name: a saved contact opens as on Home; anyone else opens with Save and
// Share, like a scanned card. People the app knows nothing more about get a plain card.
export function openPerson(p: { name: string; occupation: string; city: string; face: Face }, origin: HTMLElement | null) {
	const c: Contact = allContacts().find((x) => x.name === p.name) ??
		nearby.find((x) => x.name === p.name) ?? { id: `f-${p.name}`, name: p.name, occupation: p.occupation, city: p.city, face: p.face, reach: [] };
	Object.assign(bump, { met: c, from: isSaved(c.id) ? 'list' : 'feed', origin });
}

// ponytail: a simulated scan always reads the next nearby person; a real code would carry a profile id
export function scanned(origin: HTMLElement | null) {
	Object.assign(bump, { met: next(), from: 'scan', origin });
}
export const leave = () => (bump.met = null);
