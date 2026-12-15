// Money as events, on plain data so scripts/check-finance.ts can test it in Node. Orders paid by bKash,
// Nagad or card count when placed; cash on delivery counts when the order is delivered (pending until
// then); a cancelled paid order is refunded when cancelled; subscription charges and refunds come from
// subscriber histories. Every figure on Finance is a sum over this one list.
import { dayNum, isoOf, unitFor, type Unit } from './analytics.ts';
import { catalogue } from './catalogue.ts';
import { totalOf, type Order, type Pay } from './orders.ts';
import type { Sub, SubMethod } from './subscriptions.ts';

export type MoneyType = 'order' | 'cod' | 'subscription' | 'refund';
export type Source = 'card' | 'tag' | 'keychain' | 'delivery' | 'pro' | 'business';
export type Method = Pay | SubMethod;
export type Money = { id: string; at: number; type: MoneyType; ref: string; method: Method; amount: number; parts: Partial<Record<Source, number>> };

export const MONEY_TYPES: MoneyType[] = ['order', 'cod', 'subscription', 'refund'];
export const SOURCES: Source[] = ['card', 'tag', 'keychain', 'delivery', 'pro', 'business'];
export const METHODS: Method[] = ['cod', 'bkash', 'nagad', 'card'];
export const DELIVERED = 3; // index of Delivered in an order's history
export const COD_DAYS = 6; // an order is delivered within this many days, so look back this far for COD

const typeOf = (id: string) => catalogue.find((p) => p.id === id)?.type ?? 'card';
const localMidnight = (iso: string) => {
	const [y, m, d] = iso.split('-').map(Number);
	return new Date(y, m - 1, d).getTime();
};
// The range as times: from the first day's midnight to the last moment of the last day
export const bounds = (from: string, to: string) => ({ start: localMidnight(from), end: localMidnight(isoOf(dayNum(to) + 1)) - 1 });
// The day an order's money should be read from (includes COD orders delivered inside the range)
export const ordersFrom = (from: string) => isoOf(dayNum(from) - COD_DAYS);

// An order's money split by what was sold, plus delivery
function partsOf(o: Order, sign = 1) {
	const parts: Partial<Record<Source, number>> = { delivery: sign * o.delivery };
	for (const l of o.items) {
		const k = typeOf(l.id);
		parts[k] = (parts[k] ?? 0) + sign * l.price * l.qty;
	}
	return parts;
}

// Every money event inside [start, end], newest first
export function eventsIn(start: number, end: number, orders: Order[], subs: Sub[]): Money[] {
	const out: Money[] = [];
	const inside = (t: number | undefined) => t !== undefined && t >= start && t <= end;
	for (const o of orders) {
		const total = totalOf(o);
		if (o.pay !== 'cod') {
			if (inside(o.at)) out.push({ id: `pay-${o.no}`, at: o.at, type: 'order', ref: o.no, method: o.pay, amount: total, parts: partsOf(o) });
			if (o.stage === 'cancelled' && inside(o.cancelledAt)) out.push({ id: `ref-${o.no}`, at: o.cancelledAt!, type: 'refund', ref: o.no, method: o.pay, amount: -total, parts: partsOf(o, -1) });
		} else if (o.stage === 'delivered' && inside(o.history[DELIVERED])) {
			out.push({ id: `cod-${o.no}`, at: o.history[DELIVERED], type: 'cod', ref: o.no, method: 'cod', amount: total, parts: partsOf(o) });
		}
	}
	for (const s of subs) {
		for (const e of s.history) {
			if (!inside(e.at) || e.amount === undefined) continue;
			if (e.kind === 'charge') out.push({ id: `sub-${e.id}`, at: e.at, type: 'subscription', ref: s.no, method: s.method, amount: e.amount, parts: { [s.plan]: e.amount } });
			else if (e.kind === 'refund') out.push({ id: `ref-${e.id}`, at: e.at, type: 'refund', ref: s.no, method: s.method, amount: e.amount, parts: { [s.plan]: e.amount } });
		}
	}
	return out.sort((a, b) => b.at - a.at);
}

// Cash on delivery not yet collected at time t: placed by t, not cancelled, not delivered by t
export const pendingCod = (orders: Order[], t: number) =>
	orders.reduce((a, o) => (o.pay === 'cod' && o.at <= t && o.stage !== 'cancelled' && !(o.history[DELIVERED] <= t) ? a + totalOf(o) : a), 0);

export function totals(events: Money[]) {
	let revenue = 0;
	let refunds = 0;
	for (const e of events) {
		if (e.amount > 0) revenue += e.amount;
		else refunds += e.amount;
	}
	return { revenue, refunds, collected: revenue + refunds };
}

// Revenue (positive events) by what earned it and by how it was paid
export function bySource(events: Money[]) {
	const out = Object.fromEntries(SOURCES.map((s) => [s, 0])) as Record<Source, number>;
	for (const e of events) if (e.amount > 0) for (const [k, v] of Object.entries(e.parts)) out[k as Source] += v!;
	return out;
}
export function byMethod(events: Money[]) {
	const out = Object.fromEntries(METHODS.map((m) => [m, 0])) as Record<Method, number>;
	for (const e of events) if (e.amount > 0) out[e.method] += e.amount;
	return out;
}

const isoAt = (t: number) => {
	const d = new Date(t);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// Revenue over the range in the Dashboard's buckets (hour, day, week or calendar month)
export function revenueSeries(events: Money[], from: string, to: string): { unit: Unit; buckets: { start: string; hour?: number; value: number }[] } {
	const f = dayNum(from);
	const days = dayNum(to) - f + 1;
	const unit = unitFor(days);
	const buckets: { start: string; hour?: number; value: number }[] = [];
	const index = new Map<string, number>();
	for (let k = 0; k < days; k++) {
		const iso = isoOf(f + k);
		if (unit === 'hour') for (let h = 0; h < 24; h++) index.set(`${iso}T${h}`, buckets.push({ start: iso, hour: h, value: 0 }) - 1);
		else if (unit === 'day' || (unit === 'week' ? k % 7 === 0 : k === 0 || iso.endsWith('-01'))) index.set(iso, buckets.push({ start: iso, value: 0 }) - 1);
		else index.set(iso, buckets.length - 1);
	}
	for (const e of events) {
		if (e.amount <= 0) continue;
		const iso = isoAt(e.at);
		const i = index.get(unit === 'hour' ? `${iso}T${new Date(e.at).getHours()}` : iso);
		if (i !== undefined) buckets[i].value += e.amount;
	}
	return { unit, buckets };
}
