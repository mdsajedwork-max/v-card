// Dashboard analytics: sold, activated and tapped gear per product per day, and the range maths on top.
// Plain module (no runes) so scripts/check-analytics.ts can test it in Node.
// Sold: units ordered that day. Active: units added to an account (cumulative active trails sales by a
// few days and never exceeds them). Taps: reads of active gear links. Days are local calendar dates.
// ponytail: seeded sample data from START to today; replace build() and summary() with the analytics API.
import { catalogue, PRICES, TYPES, type ProductType } from './catalogue.ts';

const DAY = 86_400_000;
export const START = '2024-10-01'; // first day of sample data
export const STAGES = ['placed', 'confirmed', 'shipped', 'delivered'] as const;
export type Stage = (typeof STAGES)[number];

// Day numbers (days since 1970-01-01) for YYYY-MM-DD strings, so maths never touches time zones
export const dayNum = (iso: string) => {
	const [y, m, d] = iso.split('-').map(Number);
	return Math.floor(Date.UTC(y, m - 1, d) / DAY);
};
export const isoOf = (dn: number) => new Date(dn * DAY).toISOString().slice(0, 10);
export const todayIso = (now = new Date()) => isoOf(Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY));
const isFriday = (dn: number) => (dn + 4) % 7 === 5; // 1970-01-01 was a Thursday

// ---- Ranges ----

export const PRESETS = ['1d', '7d', '30d', '6m', '1y'] as const;
export type Preset = (typeof PRESETS)[number] | 'custom';
export type Range = { preset: Preset; from: string; to: string };

const ISO = /^\d{4}-\d{2}-\d{2}$/;

function shiftMonths(iso: string, months: number) {
	const [y, m, d] = iso.split('-').map(Number);
	return isoOf(Math.floor(Date.UTC(y, m - 1 + months, d) / DAY));
}

export function presetRange(preset: (typeof PRESETS)[number], today: string): Range {
	const t = dayNum(today);
	const from = { '1d': isoOf(t), '7d': isoOf(t - 6), '30d': isoOf(t - 29), '6m': isoOf(dayNum(shiftMonths(today, -6)) + 1), '1y': isoOf(dayNum(shiftMonths(today, -12)) + 1) }[preset];
	return { preset, from, to: today };
}

// From the page address: ?range=7d, or ?from=YYYY-MM-DD&to=YYYY-MM-DD; anything invalid is the 30-day default
export function parseRange(q: { get(name: string): string | null }, today: string): Range {
	const r = q.get('range');
	if ((PRESETS as readonly string[]).includes(r ?? '')) return presetRange(r as (typeof PRESETS)[number], today);
	const from = q.get('from') ?? '';
	const to = q.get('to') ?? '';
	if (ISO.test(from) && ISO.test(to) && isoOf(dayNum(from)) === from && isoOf(dayNum(to)) === to && START <= from && from <= to && to <= today)
		return { preset: 'custom', from, to };
	return presetRange('30d', today);
}

export const rangeQuery = (r: Range) => (r.preset === 'custom' ? `from=${r.from}&to=${r.to}` : r.preset === '30d' ? '' : `range=${r.preset}`);

// ---- Sample data ----

// Deterministic 0..1 from two integers
export function rand(a: number, b: number) {
	let t = Math.imul(a + 1, 2654435761) ^ Math.imul(b, 1597334677);
	t = Math.imul(t ^ (t >>> 15), t | 1);
	t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// Per type: sold per product per day at full growth, share of sales activated, taps per active gear per day
const MODEL: Record<ProductType, { sold: number; activate: number; tap: number }> = {
	card: { sold: 5.5, activate: 0.82, tap: 0.3 },
	tag: { sold: 4, activate: 0.66, tap: 0.5 },
	keychain: { sold: 3, activate: 0.6, tap: 0.15 }
};
// Per product: sales weight within its type, and how much more it is tapped (metal cards most)
const WEIGHT: Record<string, [number, number]> = {
	'card-matte': [1.4, 0.9],
	'card-ember': [0.8, 1.3],
	'card-peach': [1.1, 0.9],
	'card-sun': [0.7, 1.2],
	'card-umber': [0.6, 1],
	'tag-white': [1.1, 1],
	'tag-black': [0.9, 1],
	'key-black': [1.1, 1],
	'key-ember': [0.9, 1]
};
// Share of a day's taps per hour: quiet nights, busy late morning and evening
const HOURS = [1, 0.6, 0.4, 0.3, 0.3, 0.5, 1, 2, 3.5, 5, 6, 6.5, 6, 5, 5, 5.5, 6, 6.5, 7, 6.5, 5, 3.5, 2.5, 1.5];
const HOUR_SUM = HOURS.reduce((a, b) => a + b, 0);

type Series = { sold: Int32Array; cumActive: Int32Array; taps: Int32Array };
let cache: { today: number; data: Series[] } | null = null;

function build(todayDn: number): Series[] {
	if (cache?.today === todayDn) return cache.data;
	const s = dayNum(START);
	const n = Math.max(0, todayDn - s + 1);
	const data = catalogue.map((p, j) => {
		const m = MODEL[p.type];
		const [weight, tapMul] = WEIGHT[p.id];
		const sold = new Int32Array(n);
		const cumSold = new Int32Array(n);
		const cumActive = new Int32Array(n);
		const taps = new Int32Array(n);
		for (let i = 0; i < n; i++) {
			const dn = s + i;
			const growth = 0.35 + 0.65 * Math.min(1, i / 730);
			const season = 1 + 0.15 * Math.sin((2 * Math.PI * dn) / 365.25);
			const fri = isFriday(dn);
			sold[i] = Math.round(m.sold * weight * growth * season * (fri ? 0.7 : 1) * (0.6 + 0.8 * rand(j, dn)));
			cumSold[i] = (i ? cumSold[i - 1] : 0) + sold[i];
			// Activated a few days after the sale; never more than was sold
			const lagged = i >= 3 ? Math.floor(m.activate * cumSold[i - 3]) : 0;
			cumActive[i] = Math.max(i ? cumActive[i - 1] : 0, Math.min(i ? cumSold[i - 1] : 0, lagged));
			taps[i] = Math.round(cumActive[i] * m.tap * tapMul * (fri ? 0.8 : 1) * (0.8 + 0.4 * rand(j + 50, dn)));
		}
		return { sold, cumActive, taps };
	});
	cache = { today: todayDn, data };
	return data;
}

// ---- Summary ----

export type Metrics = { sold: number; active: number; taps: number; ratio: number; revenue: number };
export type Row = Metrics & { id: string; type: ProductType; name: string };
export type TypeRow = Metrics & { type: ProductType; products: Row[] };

const ratio = (taps: number, active: number) => (active ? Math.round((taps / active) * 10) / 10 : 0);

// Sums of one product's series over day indexes a..b (outside the data counts as zero)
function product(d: Series, price: number, a: number, b: number) {
	let sold = 0;
	let taps = 0;
	for (let i = Math.max(0, a); i <= Math.min(b, d.sold.length - 1); i++) {
		sold += d.sold[i];
		taps += d.taps[i];
	}
	const at = (i: number) => (i < 0 ? 0 : d.cumActive[Math.min(i, d.cumActive.length - 1)]);
	return { sold, taps, active: at(b) - at(a - 1), activeEnd: at(b), revenue: sold * price };
}

function metrics(parts: ReturnType<typeof product>[]): Metrics {
	const sum = (k: keyof ReturnType<typeof product>) => parts.reduce((a, p) => a + p[k], 0);
	return { sold: sum('sold'), active: sum('active'), taps: sum('taps'), ratio: ratio(sum('taps'), sum('activeEnd')), revenue: sum('revenue') };
}

export function summary(from: string, to: string, today: string) {
	const data = build(dayNum(today));
	const s = dayNum(START);
	const a = dayNum(from) - s;
	const b = dayNum(to) - s;
	const len = b - a + 1;
	const now = catalogue.map((p, j) => product(data[j], PRICES[p.id], a, b));
	const before = catalogue.map((p, j) => product(data[j], PRICES[p.id], a - len, a - 1));
	const rows: Row[] = catalogue.map((p, j) => ({ id: p.id, type: p.type, name: p.name, ...metrics([now[j]]) }));
	const types: TypeRow[] = TYPES.map((type) => ({
		type,
		...metrics(now.filter((_, j) => catalogue[j].type === type)),
		products: rows.filter((r) => r.type === type)
	}));
	const top = [...rows].sort((x, y) => y.taps - x.taps).slice(0, 5);
	// Orders (about 1.3 units each) placed in the range, by where they are now: delivered after 5 days
	const stages = Object.fromEntries(STAGES.map((st) => [st, 0])) as Record<Stage, number>;
	const t = dayNum(today);
	for (let dn = dayNum(from); dn <= Math.min(dayNum(to), t); dn++) {
		const units = soldOn(isoOf(dn), today).reduce((acc, p) => acc + p.units, 0);
		stages[stageFor(t - dn)] += ordersOn(units);
	}
	return { now: metrics(now), before: metrics(before), types, top, stages };
}

// ---- Orders (shared with orders.ts, so Orders and the Dashboard agree) ----

// Units of each product sold on a day (zero outside the sample data)
export function soldOn(iso: string, today: string): { id: string; units: number }[] {
	const data = build(dayNum(today));
	const i = dayNum(iso) - dayNum(START);
	return catalogue.map((p, j) => ({ id: p.id, units: i < 0 || i >= (data[j]?.sold.length ?? 0) ? 0 : data[j].sold[i] }));
}
// All gear active (added to an account) by the end of a day (zero before the sample data)
export function activeOn(iso: string, today: string): number {
	const data = build(dayNum(today));
	const i = Math.min(dayNum(iso) - dayNum(START), (data[0]?.cumActive.length ?? 0) - 1);
	return i < 0 ? 0 : data.reduce((a, d) => a + d.cumActive[i], 0);
}
// Orders placed on a day: about 1.3 units each
export const ordersOn = (units: number) => Math.round(units / 1.3);
// Where an order placed `age` days ago is now: confirmed the next day, shipped the day after, delivered after 5
export const stageFor = (age: number): Stage => (age <= 0 ? 'placed' : age === 1 ? 'confirmed' : age < 5 ? 'shipped' : 'delivered');

// ---- Taps over time ----

export type Unit = 'hour' | 'day' | 'week' | 'month';
export type Bucket = { start: string; hour?: number; value: number };

export const unitFor = (days: number): Unit => (days <= 2 ? 'hour' : days <= 92 ? 'day' : days <= 200 ? 'week' : 'month');

export function series(from: string, to: string, today: string): { unit: Unit; buckets: Bucket[] } {
	const data = build(dayNum(today));
	const s = dayNum(START);
	const f = dayNum(from);
	const days = dayNum(to) - f + 1;
	const unit = unitFor(days);
	const tapsOn = (dn: number) => {
		const i = dn - s;
		return i < 0 || i >= (data[0]?.taps.length ?? 0) ? 0 : data.reduce((acc, d) => acc + d.taps[i], 0);
	};
	const buckets: Bucket[] = [];
	for (let k = 0; k < days; k++) {
		const dn = f + k;
		const iso = isoOf(dn);
		const v = tapsOn(dn);
		if (unit === 'hour') HOURS.forEach((w, h) => buckets.push({ start: iso, hour: h, value: Math.round((v * w) / HOUR_SUM) }));
		else if (unit === 'day') buckets.push({ start: iso, value: v });
		else {
			const key = unit === 'week' ? k % 7 === 0 : k === 0 || iso.endsWith('-01');
			if (key) buckets.push({ start: iso, value: v });
			else buckets[buckets.length - 1].value += v;
		}
	}
	return { unit, buckets };
}

// Signed whole percentage against the previous period; 0 when there is nothing to compare with
export const trend = (now: number, before: number) => (before ? Math.round(((now - before) / before) * 100) : 0);
