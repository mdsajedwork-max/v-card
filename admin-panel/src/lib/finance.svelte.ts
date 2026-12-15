// Finance actions made in this page: subscriber changes laid over the generated subscribers (rules in
// subscriptions.ts) and plan prices for new subscribers. Order money reads the Orders page's changes too,
// so an order cancelled there shows here as a refund.
// ponytail: in-page only, reset on reload; persist `subChanges` and `prices` to keep them.
import { dayNum, isoOf } from './analytics.ts';
import { bounds, eventsIn, ordersFrom } from './finance.ts';
import { ordersIn } from './orders.ts';
import { withChanges } from './orders.svelte.js';
import { addPeriod, amountOf, canCancelAtEnd, canCancelNow, canExtend, canRetry, refundable, subscribersUpTo, PLANS, type Sub } from './subscriptions.ts';

type Change = Partial<Pick<Sub, 'status' | 'history' | 'nextBill' | 'endsAt' | 'trialEnd' | 'graceEnd'>>;
export const subChanges = $state<Record<string, Change>>({});
export const prices = $state(structuredClone(PLANS));

export const withSubChanges = (s: Sub): Sub => (subChanges[s.no] ? { ...s, ...subChanges[s.no] } : s);
const stamp = (s: Sub, change: Change, ...events: Sub['history']) => (subChanges[s.no] = { ...subChanges[s.no], ...change, history: [...s.history, ...events] });

// Stops at the next bill date; no more charges
export function cancelAtEnd(s: Sub) {
	if (canCancelAtEnd(s)) stamp(s, { status: 'cancelling', endsAt: s.nextBill ?? s.graceEnd, nextBill: null }, { at: Date.now(), kind: 'cancel_request' });
}
export function cancelNow(s: Sub) {
	const at = Date.now();
	if (canCancelNow(s)) stamp(s, { status: 'cancelled', endsAt: at, nextBill: null, graceEnd: null }, { at, kind: 'cancelled' });
}
// Full refund of one charge, once
export function refund(s: Sub, chargeId: string, reason: string) {
	const c = refundable(s).find((x) => x.id === chargeId);
	if (c) stamp(s, {}, { at: Date.now(), kind: 'refund', amount: -c.amount!, id: c.id, reason });
}
// The retried payment succeeds: charged now, active again for a new period
export function retry(s: Sub) {
	if (!canRetry(s)) return;
	const at = Date.now();
	const n = s.history.filter((e) => e.kind === 'charge').length + 1;
	stamp(s, { status: 'active', nextBill: addPeriod(at, s.billing), graceEnd: null }, { at, kind: 'recovered' }, { at, kind: 'charge', amount: amountOf(s), id: `${s.no}-${n}` });
}
export function extendTrial(s: Sub, days: 7 | 14) {
	if (!canExtend(s)) return;
	const trialEnd = s.trialEnd + days * 86_400_000;
	stamp(s, { trialEnd, nextBill: trialEnd }, { at: Date.now(), kind: 'extended', days });
}

// A range's money: orders (with Orders page changes) and subscribers (with the changes above). Call inside
// $derived so it follows both.
export const subscribers = (today: string, now: number) => subscribersUpTo(today, now).map(withSubChanges);
export function moneyFor(from: string, to: string, today: string, now: number) {
	const orders = ordersIn(ordersFrom(from), to, today, now).map(withChanges);
	const subs = subscribers(today, now);
	const { start, end } = bounds(from, to);
	return { orders, subs, start, end, events: eventsIn(start, end, orders, subs) };
}
// The period of the same length just before
export const previous = (from: string, to: string) => {
	const len = dayNum(to) - dayNum(from) + 1;
	return { from: isoOf(dayNum(from) - len), to: isoOf(dayNum(from) - 1) };
};
