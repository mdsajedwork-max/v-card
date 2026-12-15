// Self-check for the Orders page's data and rules. Run: node scripts/check-orders.ts
import { presetRange, summary } from '../src/lib/analytics.ts';
import { bulkPlan, canCancel, filterOrders, maskPhone, NEXT, ordersIn, pageOf, stageCounts, totalOf } from '../src/lib/orders.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};
const today = '2026-11-03';
const now = new Date(2026, 10, 3, 14, 30).getTime();
const r = presetRange('30d', today);
const list = ordersIn(r.from, r.to, today, now);

// Stable and in step with the Dashboard
ok(JSON.stringify(list) === JSON.stringify(ordersIn(r.from, r.to, today, now)), 'same orders on every call');
const counts = stageCounts(list);
const dash = summary(r.from, r.to, today).stages;
for (const s of Object.keys(dash) as (keyof typeof dash)[]) ok(counts[s] === dash[s], `${s}: ${counts[s]} orders, Dashboard ${dash[s]}`);
ok(counts.cancelled === 0 && counts.all === list.length, 'no generated cancellations; All is the total');

// Each order
ok(new Set(list.map((o) => o.no)).size === list.length, 'order numbers are unique');
ok(list.every((o, i) => i === 0 || list[i - 1].at >= o.at), 'newest first');
for (const o of list) {
	ok(/^VC-\d{6}$/.test(o.no) && /^01[3-9]\d{8}$/.test(o.phone), `${o.no}: number and phone format`);
	ok(o.items.length >= 1 && o.items.length <= 3 && o.items.every((l) => l.qty >= 1 && l.price > 0), `${o.no}: items`);
	ok(totalOf(o) === o.items.reduce((a, l) => a + l.price * l.qty, 0) + 60, `${o.no}: total is items plus 60`);
	ok(o.at <= now && o.history[0] === o.at, `${o.no}: placed in the past, history starts there`);
	ok(o.history.every((h, i) => h <= now && (i === 0 || h >= o.history[i - 1])), `${o.no}: history ascending and not after now`);
}

// Filters and paging
const one = list[3];
ok(filterOrders(list, { q: one.no }).some((o) => o.no === one.no), 'search by order number with VC-');
ok(filterOrders(list, { q: one.no.slice(3) }).some((o) => o.no === one.no), 'search by order number digits');
ok(filterOrders(list, { q: one.phone.slice(-4) }).every((o) => o.no.includes(one.phone.slice(-4)) || o.phone.includes(one.phone.slice(-4))), 'search by phone digits');
ok(filterOrders(list, { stage: 'confirmed' }).length === counts.confirmed, 'stage filter');
ok(filterOrders(list, { pay: 'bkash', stage: 'delivered' }).every((o) => o.pay === 'bkash' && o.stage === 'delivered'), 'filters combine');
ok(filterOrders(list, { q: 'nothing-like-this' }).length === 0, 'no match');
const p2 = pageOf(list, 2);
ok(p2.items.length === 25 && p2.items[0] === list[25], 'page 2 is orders 26 to 50');
ok(pageOf(list, 999).page === p2.pages && pageOf([], 3).page === 1, 'page clamps');

// Stage rules
ok(NEXT.confirmed === 'shipped' && NEXT.shipped === 'delivered' && NEXT.delivered === null && NEXT.cancelled === null, 'next stage');
ok(canCancel('confirmed') && !canCancel('shipped') && !canCancel('cancelled'), 'cancel only before the courier');
ok(maskPhone('01711987654') === '017••••7654', 'masked phone');

// Bulk
const mixed = [list.find((o) => o.stage === 'placed')!, list.find((o) => o.stage === 'shipped')!, list.find((o) => o.stage === 'delivered')!];
const plan = bulkPlan(mixed);
ok(plan.advance.length === 2 && !plan.advance.some((o) => o.stage === 'delivered'), 'bulk next skips delivered');
ok(plan.cancel.length === 1 && plan.cancel[0].stage === 'placed', 'bulk cancel skips orders with the courier');

console.log(`check-orders: all passed (${list.length} orders in 30 days)`);
