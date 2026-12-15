// User reports on plain data, so scripts/check-feed-admin.ts can test them in Node. Reports are seeded over
// the last 90 days: some posts from the feed sample (feed.ts) and some profiles get 1 to 5 reports with the
// app's reasons, grouped per reported item. Older items are mostly already handled.
// ponytail: invented report rates; replace reportsUpTo() with the moderation API.
import { dayNum, isoOf, rand } from './analytics.ts';
import { PEOPLE, postsOn, type Post } from './feed.ts';

export const REASONS = ['spam', 'fake', 'harassment', 'inappropriate', 'other'] as const;
export type ReportReason = (typeof REASONS)[number];
export const ITEM_STATUSES = ['open', 'reviewing', 'actioned', 'dismissed'] as const;
export type ItemStatus = (typeof ITEM_STATUSES)[number];
export type Report = { at: number; reason: ReportReason; details: string };
export type HistoryKind = 'reported' | 'reviewing' | 'dismissed' | 'hidden' | 'warned';
export type Item = {
	id: string;
	kind: 'post' | 'profile';
	post?: Post;
	person: number; // index into PEOPLE
	reports: Report[];
	status: ItemStatus;
	history: { at: number; kind: HistoryKind }[];
};

const RATE = { post: 0.02, profilesPerDay: 0.3 };
const WEIGHTS: Record<ReportReason, number> = { spam: 40, fake: 15, harassment: 15, inappropriate: 20, other: 10 };
const DETAILS = ['', '', 'Same message sent to many people.', 'This is not their real company.', 'Rude replies in the comments.', 'The photo is not appropriate.'];
const DAY = 86_400_000;

function reason(r: number): ReportReason {
	let x = r * 100;
	for (const k of REASONS) if ((x -= WEIGHTS[k]) < 0) return k;
	return 'other';
}

let cache: { key: string; items: Item[] } | null = null;

// Every reported item from the last 90 days, newest activity first
export function reportsUpTo(today: string, now: number): Item[] {
	const key = `${today}|${Math.floor(now / 60_000)}`;
	if (cache?.key === key) return cache.items;
	const items: Item[] = [];
	const t = dayNum(today);
	for (let dn = t - 89; dn <= t; dn++) {
		const iso = isoOf(dn);
		const reported = (seed: number, at: number) => {
			const n = 1 + Math.floor(rand(seed, 3) ** 2 * 5);
			const main = reason(rand(seed, 4));
			const reports = Array.from({ length: n }, (_, k) => ({
				at: Math.min(now, at + Math.floor(rand(seed, 10 + k) * DAY * 2)),
				reason: k === 0 || rand(seed, 20 + k) < 0.7 ? main : reason(rand(seed, 30 + k)),
				details: DETAILS[Math.floor(rand(seed, 40 + k) * DETAILS.length)]
			})).sort((a, b) => a.at - b.at);
			// Older items are mostly handled; recent ones mostly open
			const age = t - dn;
			const r = rand(seed, 5);
			const status: ItemStatus = age < 7 ? (r < 0.8 ? 'open' : 'reviewing') : age < 14 ? (r < 0.4 ? 'open' : r < 0.6 ? 'reviewing' : r < 0.85 ? 'actioned' : 'dismissed') : r < 0.6 ? 'actioned' : 'dismissed';
			const last = reports[reports.length - 1].at;
			const history: Item['history'] = [{ at: reports[0].at, kind: 'reported' }];
			if (status !== 'open') history.push({ at: Math.min(now, last + 3_600_000), kind: status === 'reviewing' ? 'reviewing' : status === 'dismissed' ? 'dismissed' : 'hidden' });
			return { reports, status, history };
		};
		for (const p of postsOn(iso, today)) {
			const seed = dn * 1000 + Number(p.id.split('-')[1]);
			if (rand(seed, 1) >= RATE.post) continue;
			const r = reported(seed, p.at);
			items.push({ id: `R-${p.id}`, kind: 'post', post: p, person: p.author, ...r });
		}
		if (rand(dn, 77) < RATE.profilesPerDay) {
			const seed = dn * 1000 + 999;
			const r = reported(seed, new Date(dn * DAY).getTime() + 10 * 3_600_000);
			const person = Math.floor(rand(seed, 2) * PEOPLE.length);
			// A profile is never "hidden"; a handled one was warned
			const history = r.history.map((h) => (h.kind === 'hidden' ? { ...h, kind: 'warned' as const } : h));
			items.push({ id: `R-U${dn}`, kind: 'profile', person, reports: r.reports, status: r.status, history });
		}
	}
	items.sort((a, b) => lastAt(b) - lastAt(a));
	cache = { key, items };
	return items;
}

export const lastAt = (i: Item) => Math.max(i.reports[i.reports.length - 1].at, i.history[i.history.length - 1].at);
// The reason most reports give
export function mainReason(i: Item): ReportReason {
	const n = Object.fromEntries(REASONS.map((r) => [r, 0])) as Record<ReportReason, number>;
	for (const r of i.reports) n[r.reason]++;
	return REASONS.reduce((a, b) => (n[b] > n[a] ? b : a));
}

export function filterItems(items: Item[], f: { status?: ItemStatus | 'all'; reason?: ReportReason | 'all'; q?: string }, name: (i: Item) => string) {
	const q = (f.q ?? '').trim().toLowerCase();
	return items.filter(
		(i) =>
			(!f.status || f.status === 'all' || i.status === f.status) &&
			(!f.reason || f.reason === 'all' || i.reports.some((r) => r.reason === f.reason)) &&
			(!q || name(i).toLowerCase().includes(q) || (i.post?.text.toLowerCase().includes(q) ?? false))
	);
}
export function statusCounts(items: Item[]) {
	const c = Object.fromEntries([['all', items.length], ...ITEM_STATUSES.map((s) => [s, 0])]) as Record<ItemStatus | 'all', number>;
	for (const i of items) c[i.status]++;
	return c;
}

// What an admin may do with an item
export type Action = 'reviewing' | 'dismiss' | 'hide' | 'warn';
export const actionsFor = (i: Item): Action[] =>
	i.status === 'actioned' || i.status === 'dismissed'
		? []
		: ([i.status === 'open' && 'reviewing', 'dismiss', i.kind === 'post' && 'hide', 'warn'].filter(Boolean) as Action[]);
export const statusAfter = (a: Action): ItemStatus => (a === 'reviewing' ? 'reviewing' : a === 'dismiss' ? 'dismissed' : 'actioned');
