// The user's profiles (up to 3, one active) and who can see each part. Name, occupation and photo
// are always public; bio, phone, WhatsApp, email, address and each link are Public or Hidden. Me and
// its Preview read the active one through `profile`, which always points at it. Gear can be tied to
// one profile (ties, by gear id); untied gear, My QR and bump share the active profile.
// ponytail: mock profiles (sections included) that reset on reload, replace with the account API when there is a backend.
import type { Face } from '#lib/faces.js';
import type { LinkKind } from '#lib/links.js';
import { holder } from '#lib/products.js';
import type { Sections } from '#lib/profile-sections.js';
import { activeOf, pushProfile, removeProfile, sharedBy as sharedIn, type Store } from '#lib/profile-rules.js';

export type Visibility = 'public' | 'hidden';
export type Audience = 'owner' | 'public';
export type Field = 'bio' | 'phone' | 'whatsapp' | 'email' | 'address';
export const VISIBILITIES: Visibility[] = ['public', 'hidden'];

export type Link = { id: string; kind: LinkKind; value: string; label: string; vis: Visibility }; // label: for Other
export type Profile = {
	name: string;
	occupation: string;
	bio: string;
	phone: string; // also used for WhatsApp
	email: string;
	address: { area: string; city: string }; // area optional
	links: Link[];
	vis: Record<Field, Visibility>;
	sections: Sections; // background (experience, education, skills...), each Public or Hidden; see profile-sections.ts
	primary: string[]; // up to MAX_PRIMARY contact keys ('phone', 'whatsapp', 'email', 'address') or link ids, shown as buttons under the bio
};

// One of the user's own profiles. label: its name in the switcher ("Work"); slug: its address.
// visibility: Public profiles are offered to people who save the user (add-save-other-profiles); it
// never changes which profile a card, QR or bump opens.
export type Mine = Profile & { id: string; label: string; face: Face; slug: string; visibility: Visibility }; // face: illustrated or an uploaded photo

export const MAX_PRIMARY = 2;

const [occupation, city] = holder.role.split(' · ');

const work: Mine = {
	id: 'p-work',
	label: 'Work',
	face: holder.face,
	slug: 'rafiq-islam',
	visibility: 'public',
	name: holder.name,
	occupation,
	bio: 'Building last-mile delivery across Bangladesh. Ex-logistics at Pathao. Always happy to talk to riders, merchants and founders.',
	phone: '+880 1711-987654',
	email: 'rafiq.islam@example.com',
	address: { area: 'Banani', city },
	links: [
		{ id: 'l1', kind: 'linkedin', value: 'rafiq-islam', label: '', vis: 'public' },
		{ id: 'l2', kind: 'facebook', value: 'rafiq.islam.bd', label: '', vis: 'public' },
		{ id: 'l3', kind: 'instagram', value: 'rafiq.builds', label: '', vis: 'public' },
		{ id: 'l4', kind: 'messenger', value: 'rafiq.islam.bd', label: '', vis: 'public' },
		{ id: 'l5', kind: 'telegram', value: 'rafiqbuilds', label: '', vis: 'public' },
		{ id: 'l6', kind: 'youtube', value: 'rafiqbuilds', label: '', vis: 'public' },
		{ id: 'l7', kind: 'x', value: 'rafiqbuilds', label: '', vis: 'hidden' },
		{ id: 'l8', kind: 'github', value: 'rafiq-islam', label: '', vis: 'public' },
		{ id: 'l9', kind: 'website', value: 'rafiq.dev', label: '', vis: 'public' },
		{ id: 'l10', kind: 'booking', value: 'cal.com/rafiq/30min', label: '', vis: 'public' },
		{ id: 'l11', kind: 'other', value: 'rafiq.substack.com', label: 'Substack', vis: 'hidden' }
	],
	vis: { bio: 'public', phone: 'public', whatsapp: 'public', email: 'public', address: 'public' },
	sections: {
		experience: {
			vis: 'public',
			items: [],
			entries: [
				{ id: 'w-x1', title: 'Founder', org: 'Rafiq Logistics', place: 'Dhaka', start: '2023-02', end: '', text: 'Last-mile delivery for small merchants. 40 riders across Dhaka and Chattogram.' },
				{ id: 'w-x2', title: 'Operations Lead', org: 'Pathao', place: 'Dhaka', start: '2019-06', end: '2023-01', text: 'Ran rider operations for three cities and cut late deliveries by a third.' }
			]
		},
		education: { vis: 'public', items: [], entries: [{ id: 'w-e1', title: 'BBA in Supply Chain Management', org: 'North South University', place: 'CGPA 3.6', start: '2015-01', end: '2019-01', text: '' }] },
		skills: { vis: 'public', entries: [], items: ['Last-mile logistics', 'Fleet operations', 'Team leadership', 'Excel', 'SQL', 'Bangla and English'] },
		certifications: { vis: 'public', entries: [], items: ['Lean Six Sigma Green Belt', 'Google Data Analytics'] }
	},
	primary: ['phone']
};

const personal: Mine = {
	id: 'p-photo',
	label: 'Photography',
	face: holder.face,
	slug: 'rafiq-frames',
	visibility: 'public',
	name: holder.name,
	occupation: 'Street photographer',
	bio: 'Weekend street photography around Old Dhaka. Prints, portraits and photo walks on request.',
	phone: '+880 1911-224466',
	email: 'rafiq.frames@example.com',
	address: { area: 'Puran Dhaka', city },
	links: [
		{ id: 'f1', kind: 'instagram', value: 'rafiq.frames', label: '', vis: 'public' },
		{ id: 'f2', kind: 'facebook', value: 'rafiqframes', label: '', vis: 'public' },
		{ id: 'f3', kind: 'portfolio', value: 'rafiqframes.example.com', label: '', vis: 'public' }
	],
	vis: { bio: 'public', phone: 'hidden', whatsapp: 'public', email: 'public', address: 'hidden' },
	sections: {
		projects: {
			vis: 'public',
			items: [],
			entries: [
				{ id: 'f-p1', title: 'Faces of Shankhari Bazar', org: 'Personal series', place: 'rafiqframes.example.com/shankhari', start: '2024-03', end: '2024-09', text: 'Portraits of the conch-shell craftsmen of Old Dhaka.' },
				{ id: 'f-p2', title: 'Old Dhaka photo walks', org: 'Host', place: '', start: '2022-11', end: '', text: 'Monthly walks for beginners, 12 people at a time.' }
			]
		},
		awards: { vis: 'public', entries: [], items: ['Shortlisted, Chobi Mela street photography 2024'] }
	},
	primary: ['whatsapp', 'f1']
};

// The sample matte card is tied to Work, so Photography has no card and shows the virtual card
export const store = $state<Store<Mine>>({ profiles: [work, personal], activeId: work.id, ties: { 'card-matte': work.id } });

export const active = () => activeOf(store);
// Me can open an inactive profile to look at, edit or preview it without making it active
export const viewing = $state({ id: '' });
export const shown = () => store.profiles.find((p) => p.id === viewing.id) ?? active();
export const sharedBy = (gearId: string) => sharedIn(store, gearId);
export const profileUrl = (p: Mine) => `https://neos-vcard.vercel.app/u/${p.slug}`;

// The profile on Me: the active one, or the inactive one opened from the switcher. Reads and writes go
// to whichever that is right now, so a switch shows everywhere at once
export const profile = new Proxy({} as Mine, {
	get: (_, k) => Reflect.get(shown(), k),
	set: (_, k, v) => Reflect.set(shown(), k, v),
	has: (_, k) => k in shown(),
	ownKeys: () => Reflect.ownKeys(shown()),
	getOwnPropertyDescriptor: (_, k) => {
		const d = Reflect.getOwnPropertyDescriptor(shown(), k);
		return d && { ...d, configurable: true };
	}
});

export const setActive = (id: string) => (store.activeId = id);
// A brand-new account (registration): one profile with the name and email, no gear ties
export function resetProfiles(name: string, email: string) {
	const p = { ...draftProfile(), name, email, label: 'Main' };
	viewing.id = '';
	store.profiles = [p];
	store.activeId = p.id;
	store.ties = {};
}
export const tie = (gearId: string, profileId: string) => {
	if (profileId === 'active') delete store.ties[gearId];
	else store.ties[gearId] = profileId;
};
export const setVisibility = (id: string, v: Visibility) => {
	const p = store.profiles.find((x) => x.id === id);
	if (p) p.visibility = v;
};
export const renameProfile = (id: string, label: string) => {
	const p = store.profiles.find((x) => x.id === id);
	if (p && label.trim()) p.label = label.trim();
};
export const deleteProfile = (id: string) => {
	if (viewing.id === id) viewing.id = '';
	return removeProfile(store, id);
};

let seq = 0;
const newId = (prefix: string) => `${prefix}-${Date.now()}-${seq++}`;

// A new profile to edit before adding: empty (everything Public, no links), or a copy of one with
// fresh ids so its links and main contacts stay its own
export function draftProfile(from?: Mine): Mine {
	const id = newId('p');
	if (!from)
		return {
			id,
			label: '',
			face: holder.face,
			slug: id,
			visibility: 'public',
			name: '',
			occupation: '',
			bio: '',
			phone: '',
			email: '',
			address: { area: '', city: '' },
			links: [],
			vis: { bio: 'public', phone: 'public', whatsapp: 'public', email: 'public', address: 'public' },
			sections: {},
			primary: []
		};
	const copy = $state.snapshot(from) as Mine;
	const ids = new Map(copy.links.map((l) => [l.id, newId('l')]));
	return {
		...copy,
		id,
		label: '',
		slug: id,
		visibility: 'public',
		links: copy.links.map((l) => ({ ...l, id: ids.get(l.id)! })),
		primary: copy.primary.map((k) => ids.get(k) ?? k)
	};
}

// Adds and activates a new profile (and shows it on Me); its switcher name defaults to its occupation
export const addProfile = (p: Mine) => {
	viewing.id = '';
	return pushProfile(store, { ...p, label: p.label.trim() || p.occupation.trim() });
};

export const addressLine = (p: Profile = profile) => [p.address.area, p.address.city].map((s) => s.trim()).filter(Boolean).join(', ');

const valueOf = (p: Profile, f: Field) => (f === 'whatsapp' ? p.phone : f === 'address' ? addressLine(p) : p[f]);

// Whether an audience sees a field or link: the owner sees everything filled in; anyone else sees
// Public only. Empty ones are never shown.
export function visible(item: Field | Link, audience: Audience, p: Profile = profile) {
	const [value, vis] = typeof item === 'string' ? [valueOf(p, item), p.vis[item]] : [item.value, item.vis];
	if (!value.trim()) return false;
	return audience === 'owner' || vis === 'public';
}

// Change who can see one field (by name) or one link (by object), straight from the profile rows.
// Main contact buttons are only shown to strangers, so an item that stops being Public stops being one.
export function setVis(item: Field | Link, v: Visibility) {
	if (typeof item === 'string') profile.vis[item] = v;
	else item.vis = v;
	const key = typeof item === 'string' ? item : item.id;
	if (v !== 'public' && profile.primary.includes(key)) togglePrimary(key);
}

// Pick or unpick a main contact button (contact key or link id). Only a Public item can be picked (the
// buttons are what strangers see), and a pick past MAX_PRIMARY does nothing; a current pick can always
// be unpicked. Used on the profile rows and, on its draft, in Edit profile.
const isPublic = (key: string, p: Profile) => visible(p.links.find((l) => l.id === key) ?? (key as Field), 'public', p);
export const canPick = (key: string, p: Profile = profile) => p.primary.includes(key) || (p.primary.length < MAX_PRIMARY && isPublic(key, p));
export function togglePrimary(key: string, p: Profile = profile) {
	const i = p.primary.indexOf(key);
	if (i >= 0) p.primary.splice(i, 1);
	else if (canPick(key, p)) p.primary.push(key);
}

export function save(next: Profile) {
	Object.assign(profile, next, {
		vis: { ...next.vis },
		address: { ...next.address },
		links: next.links.map((l) => ({ ...l })),
		primary: [...next.primary]
	});
}
