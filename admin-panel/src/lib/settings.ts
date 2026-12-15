// Admin settings rules on plain data, so scripts/check-settings.ts can test them in Node: defaults for the
// Settings groups, roles and what each can see, and field validation.
export const GROUPS = ['appearance', 'profile', 'notifications', 'store', 'legal', 'team', 'security', 'export', 'about'] as const;
export type Group = (typeof GROUPS)[number];

// ---- Roles ----

export const ROLES = ['owner', 'manager', 'support', 'finance'] as const;
export type Role = (typeof ROLES)[number];
export const SECTIONS = ['/dashboard', '/products', '/feed', '/orders', '/finance', '/settings'] as const;
const allSettings = GROUPS.map((g) => `/settings/${g}`);
const own = ['/settings', '/settings/appearance', '/settings/profile'];
// The pages each role can open; the Owner sees everything
export const ACCESS: Record<Role, string[]> = {
	owner: [...SECTIONS, ...allSettings],
	manager: [...SECTIONS.filter((s) => s !== '/finance'), ...allSettings.filter((s) => s !== '/settings/team')],
	support: ['/dashboard', '/feed', '/orders', ...own],
	finance: ['/dashboard', '/finance', ...own]
};
// A page is visible when the role lists it, or lists its section (Settings groups are listed one by one)
export function canSee(role: Role | null, href: string) {
	if (!role) return true;
	const list = ACCESS[role];
	if (list.includes(href)) return true;
	return href.startsWith('/settings/') ? false : list.some((a) => href.startsWith(`${a}/`));
}

// ---- Validation ----

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
export const isBdPhone = (s: string) => /^01[3-9]\d{8}$/.test(s.replace(/[\s-]/g, ''));
export const PHOTO = { max: 1024 * 1024, types: ['image/png', 'image/jpeg', 'image/webp'] };
export const photoOk = (f: { type: string; size: number }) => PHOTO.types.includes(f.type) && f.size <= PHOTO.max;

export type Profile = { name: string; email: string; phone: string; photo: string | null };
export function validateProfile(p: Profile) {
	const e: Partial<Record<'name' | 'email' | 'phone', 'required' | 'email' | 'phone'>> = {};
	if (!p.name.trim()) e.name = 'required';
	if (!isEmail(p.email)) e.email = 'email';
	if (!isBdPhone(p.phone)) e.phone = 'phone';
	return e;
}

export const METHODS = ['cod', 'bkash', 'nagad', 'card'] as const;
export type StoreReason = { id: string; label: string }; // label empty: the default reason's own translated name
export type Store = {
	name: string;
	email: string;
	phone: string;
	address: string;
	delivery: number;
	methods: Record<(typeof METHODS)[number], boolean>;
	reasons: StoreReason[];
	trial: number;
};
export const LIMITS = { delivery: [0, 1000], trial: [0, 60], reasons: [1, 8] } as const;
const whole = (n: number, [lo, hi]: readonly [number, number]) => Number.isInteger(n) && n >= lo && n <= hi;

// Errors per field; `labelOf` gives each reason's shown name (defaults are translated)
export function validateStore(s: Store, labelOf: (r: StoreReason) => string) {
	const e: Partial<Record<'name' | 'email' | 'phone' | 'delivery' | 'methods' | 'reasons' | 'trial', string>> = {};
	if (!s.name.trim()) e.name = 'required';
	if (!isEmail(s.email)) e.email = 'email';
	if (!isBdPhone(s.phone)) e.phone = 'phone';
	if (!whole(s.delivery, LIMITS.delivery)) e.delivery = 'range';
	if (!Object.values(s.methods).some(Boolean)) e.methods = 'one';
	const labels = s.reasons.map((r) => labelOf(r).trim().toLowerCase());
	if (s.reasons.length < LIMITS.reasons[0] || s.reasons.length > LIMITS.reasons[1]) e.reasons = 'count';
	else if (labels.some((l) => !l)) e.reasons = 'empty';
	else if (new Set(labels).size !== labels.length) e.reasons = 'duplicate';
	if (!whole(s.trial, LIMITS.trial)) e.trial = 'range';
	return e;
}

// A switch in a group that must keep one on cannot turn off the last one
export const lastOn = (values: boolean[], i: number) => values[i] && values.filter(Boolean).length === 1;

export type Admin = { id: string; name: string; email: string; role: Role; status: 'active' | 'invited'; last: number | null };
export function validateInvite(email: string, admins: Admin[]) {
	if (!isEmail(email)) return 'email';
	if (admins.some((a) => a.email.toLowerCase() === email.trim().toLowerCase())) return 'exists';
	return null;
}
// Only the Owner is protected
export const canEditAdmin = (a: Admin) => a.role !== 'owner';
