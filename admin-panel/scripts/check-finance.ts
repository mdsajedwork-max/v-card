// Self-check for Finance: subscribers and money events. Run: node scripts/check-finance.ts
import { presetRange } from '../src/lib/analytics.ts';
import { ordersIn, totalOf } from '../src/lib/orders.ts';
import { bounds, bySource, byMethod, eventsIn, ordersFrom, pendingCod, revenueSeries, totals, DELIVERED } from '../src/lib/finance.ts';
import { amountOf, canCancelAtEnd, canExtend, canRetry, movement, mrrAt, PLANS, refundable, subscribersUpTo, type Sub } from '../src/lib/subscriptions.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};
const today = '2026-11-03';
const now = new Date(2026, 10, 3, 14, 30).getTime();

// ---- Subscribers ----
const subs = subscribersUpTo(today, now);
ok(JSON.stringify(subs) === JSON.stringify(subscribersUpTo(today, now + 1)), 'same subscribers on every load');
ok(subs.length > 100 && subs.some((s) => s.plan === 'business') && subs.some((s) => s.billing === 'yearly'), 'a mix of plans and billing');
ok(new Set(subs.map((s) => s.no)).size === subs.length, 'subscriber numbers are unique');
for (const s of subs) {
	ok(s.history.every((e, i) => e.at <= now && (i === 0 || e.at >= s.history[i - 1].at)), `${s.no}: history in order and not after now`);
	const last = s.history[s.history.length - 1].kind;
	const expect = { trial: ['trial'], active: ['charge'], past_due: ['failed'], cancelling: ['cancel_request'], cancelled: ['cancelled'] }[s.status];
	ok(expect.includes(last), `${s.no}: status ${s.status} matches last event ${last}`);
	ok(s.plan === 'pro' ? s.seats === 1 : s.seats >= PLANS.business.minSeats, `${s.no}: seats`);
	ok(s.history.filter((e) => e.kind === 'charge').every((e) => e.amount === amountOf(s)), `${s.no}: charges are the plan amount`);
}
for (const st of ['trial', 'active', 'past_due', 'cancelling', 'cancelled']) ok(subs.some((s) => s.status === st), `some subscribers are ${st}`);

// MRR on a fixed set: 300 monthly Pro, 60 yearly Pro, 10 monthly Business of 5 seats
const fixed = (plan: 'pro' | 'business', billing: 'monthly' | 'yearly', seats: number): Sub => ({
	no: 'x', name: 'x', plan, seats, billing, method: 'bkash', price: PLANS[plan][billing], started: 0, trialEnd: 1, nextBill: null, endsAt: null, graceEnd: null, status: 'active',
	history: [{ at: 0, kind: 'trial' }, { at: 1, kind: 'charge', amount: 1, id: 'c' }]
});
const set = [...Array(300)].map(() => fixed('pro', 'monthly', 1)).concat([...Array(60)].map(() => fixed('pro', 'yearly', 1)), [...Array(10)].map(() => fixed('business', 'monthly', 5)));
ok(mrrAt(set, 10) === 94600, `MRR ${mrrAt(set, 10)} is 94,600`);
ok(mrrAt(set, 0) === 0, 'trials are not in MRR');
const m = movement(subs, now - 30 * 86_400_000, now);
ok(m.added >= 0 && m.cancelled >= 0 && Number.isInteger(m.net), 'movement');

// Action rules
const past = subs.find((s) => s.status === 'past_due')!;
const trial = subs.find((s) => s.status === 'trial')!;
ok(canRetry(past) && canCancelAtEnd(past) && !canRetry(trial) && canExtend(trial) && !canExtend(past), 'action rules by status');
const paid = subs.find((s) => s.history.some((e) => e.kind === 'charge'))!;
const refunded: Sub = { ...paid, history: [...paid.history, { at: now, kind: 'refund', amount: -amountOf(paid), id: refundable(paid)[0].id }] };
ok(refundable(refunded).length === refundable(paid).length - 1, 'a charge can be refunded once');

// ---- Money events ----
const r = presetRange('30d', today);
const { start, end } = bounds(r.from, r.to);
const orders = ordersIn(ordersFrom(r.from), r.to, today, now);
const events = eventsIn(start, end, orders, subs);
ok(events.every((e, i) => i === 0 || events[i - 1].at >= e.at), 'newest first');
ok(events.every((e) => e.at >= start && e.at <= end), 'all inside the range');
for (const o of orders.filter((o) => o.pay !== 'cod' && o.at >= start)) {
	const mine = events.filter((e) => e.ref === o.no && e.type === 'order');
	ok(mine.length === 1 && mine[0].amount === totalOf(o) && mine[0].at === o.at, `${o.no}: one order event with its total`);
}
for (const o of orders.filter((o) => o.pay === 'cod')) {
	const mine = events.filter((e) => e.ref === o.no);
	const delivered = o.stage === 'delivered' && o.history[DELIVERED] >= start;
	ok(mine.length === (delivered ? 1 : 0), `${o.no}: COD counts only once delivered`);
}
const cancelledCod = { ...orders.find((o) => o.pay === 'cod' && o.stage === 'placed')!, stage: 'cancelled' as const, cancelledAt: now };
ok(eventsIn(start, end, [cancelledCod], []).length === 0, 'cancelled COD gives no event');
const paidOrder = orders.find((o) => o.pay === 'bkash' && o.stage === 'confirmed' && o.at >= start)!;
const refundEv = eventsIn(start, end, [{ ...paidOrder, stage: 'cancelled', cancelledAt: now }], []).find((e) => e.type === 'refund');
ok(refundEv && refundEv.amount === -totalOf(paidOrder), 'cancelled paid order is refunded, negative');
const tot = totals(events);
const src = bySource(events);
ok(Object.values(src).reduce((a, b) => a + b, 0) === tot.revenue, 'sources add up to revenue');
ok(Object.values(byMethod(events)).reduce((a, b) => a + b, 0) === tot.revenue, 'methods add up to revenue');
ok(src.pro + src.business > 0 && src.card > 0 && src.delivery > 0, 'revenue from products, delivery and plans');
ok(pendingCod(orders, end) > 0, 'some cash on delivery is pending');
const series = revenueSeries(events, r.from, r.to);
ok(series.unit === 'day' && series.buckets.length === 30 && series.buckets.reduce((a, b) => a + b.value, 0) === tot.revenue, 'series adds up to revenue');

console.log(`check-finance: all passed (${subs.length} subscribers, ${events.length} events in 30 days)`);
