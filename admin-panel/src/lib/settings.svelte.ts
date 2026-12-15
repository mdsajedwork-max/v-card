// The Settings groups beyond Appearance, held in this page (rules in settings.ts). The top bar reads the
// profile, the sidebar reads the role preview, and Orders' cancel dialogs read the store's reasons.
// ponytail: in-page only, reset on reload; persist these when there is an admin API.
import { t, type Key } from '#lib/i18n.svelte.js';
import { METHODS, type Admin, type Profile, type Role, type Store, type StoreReason } from './settings.ts';

const HOUR = 3_600_000;
const now = Date.now();

export const profile = $state<Profile>({ name: 'Rafiq Islam', email: 'rafiq@vcard.bd', phone: '01711987654', photo: null });

export const ALERTS = ['order', 'stuck', 'failed', 'refund', 'subscriber'] as const;
export type Alert = (typeof ALERTS)[number];
export const notify = $state({
	alerts: Object.fromEntries(ALERTS.map((a) => [a, { on: a !== 'subscriber', panel: true, email: a === 'failed' || a === 'stuck' }])) as Record<Alert, { on: boolean; panel: boolean; email: boolean }>,
	summary: { on: true, time: '09:00' }
});

export const store = $state<Store>({
	name: 'V Card',
	email: 'hello@vcard.bd',
	phone: '01711987654',
	address: 'House 12, Road 11, Banani, Dhaka',
	delivery: 60,
	methods: Object.fromEntries(METHODS.map((m) => [m, true])) as Store['methods'],
	reasons: ['customer', 'payment', 'stock', 'other'].map((id) => ({ id, label: '' })),
	trial: 14
});
// A reason's shown name: the default reasons keep their translated names until renamed
export const reasonLabel = (r: StoreReason) => r.label || t(`reason_${r.id}` as Key);
export const reasonById = (id: string) => {
	const r = store.reasons.find((x) => x.id === id);
	return r ? reasonLabel(r) : t(`reason_${id}` as Key) || id;
};

export const team = $state({
	admins: [
		{ id: 'owner', name: '', email: '', role: 'owner', status: 'active', last: now },
		{ id: 'a2', name: 'Nusrat Jahan', email: 'nusrat@vcard.bd', role: 'manager', status: 'active', last: now - 2 * HOUR },
		{ id: 'a3', name: 'Imran Chowdhury', email: 'imran@vcard.bd', role: 'support', status: 'active', last: now - 26 * HOUR },
		{ id: 'a4', name: 'Sadia Haque', email: 'sadia@vcard.bd', role: 'finance', status: 'active', last: now - 5 * 24 * HOUR }
	] as Admin[],
	preview: null as Role | null
});
// The Owner row always shows the current profile
export const adminView = (a: Admin): Admin => (a.role === 'owner' ? { ...a, name: profile.name, email: profile.email } : a);

export const security = $state({
	twoStep: false,
	autoSignOut: 30 as 15 | 30 | 60 | 0,
	sessions: [
		{ id: 's1', device: 'Chrome · Windows', place: 'Dhaka', last: now, current: true },
		{ id: 's2', device: 'Safari · iPhone', place: 'Dhaka', last: now - 2 * HOUR, current: false },
		{ id: 's3', device: 'Firefox · Ubuntu', place: 'Chattogram', last: now - 3 * 24 * HOUR, current: false }
	]
});
