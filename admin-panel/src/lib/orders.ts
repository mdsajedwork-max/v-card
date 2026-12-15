// Orders on plain data, so scripts/check-orders.ts can test them in Node. Sample orders are generated
// per day from the Dashboard's sales (analytics.ts): the same number of orders and the same stage by
// age, so both pages agree. Each order's history holds the time each reached stage was reached.
// ponytail: seeded sample orders; replace ordersIn() with the orders API when there is a backend.
import { dayNum, isoOf, ordersOn, rand, soldOn, stageFor, START, STAGES, type Stage } from './analytics.ts';
import { PRICES } from './catalogue.ts';

export type Pay = 'cod' | 'bkash' | 'nagad' | 'card';
export type Status = Stage | 'cancelled';
// A cancel reason's id: the four defaults, or one an admin added in Settings > Store
export type Reason = string;
export type Line = { id: string; qty: number; price: number };
export type Order = {
	no: string;
	at: number; // placed, ms
	items: Line[];
	delivery: number;
	pay: Pay;
	phone: string;
	address: string;
	stage: Status;
	history: number[]; // ms each reached stage was reached, from placed
	reason?: Reason;
	cancelledAt?: number;
};

export const PAYS: Pay[] = ['cod', 'bkash', 'nagad', 'card'];
export const REASONS: Reason[] = ['customer', 'payment', 'stock', 'other']; // the defaults
export const STATUSES: Status[] = [...STAGES, 'cancelled'];
export const DELIVERY = 60;
const HOUR = 3_600_000;
const AREAS = ['Banani', 'Gulshan', 'Dhanmondi', 'Uttara', 'Mirpur', 'Mohammadpur', 'Bashundhara', 'Motijheel', 'Badda', 'Khilgaon'];

const pick = <T>(r: number, list: T[]) => list[Math.floor(r * list.length) % list.length];
// A weighted choice: r in 0..1 against weights
function weighted<T>(r: number, items: { v: T; w: number }[]) {
	const total = items.reduce((a, i) => a + i.w, 0);
	let x = r * total;
	for (const i of items) if ((x -= i.w) < 0) return i.v;
	return items[items.length - 1].v;
}
const localMidnight = (iso: string) => {
	const [y, m, d] = iso.split('-').map(Number);
	return new Date(y, m - 1, d).getTime();
};

// Every order placed from `from` to `to` (dates, inclusive), newest first, as it stands at `now`
export function ordersIn(from: string, to: string, today: string, now: number): Order[] {
	const out: Order[] = [];
	const start = dayNum(START);
	const t = dayNum(today);
	for (let dn = Math.min(dayNum(to), t); dn >= Math.max(dayNum(from), start); dn--) {
		const iso = isoOf(dn);
		const sold = soldOn(iso, today).filter((p) => p.units > 0);
		const count = ordersOn(sold.reduce((a, p) => a + p.units, 0));
		const midnight = localMidnight(iso);
		const stage = stageFor(t - dn);
		const day: Order[] = [];
		for (let i = 0; i < count; i++) {
			const r = (k: number) => rand(dn * 64 + i, 7000 + k);
			const seq = (dn - start) * 100 + i;
			// Placed through the day; today's orders never in the future
			let at = midnight + Math.floor((8 + r(1) * 15) * HOUR);
			if (at > now) at = Math.max(midnight, now - (i + 1) * 60_000);
			const n = 1 + (r(2) < 0.7 ? 0 : r(2) < 0.95 ? 1 : 2);
			const items: Line[] = [];
			for (let k = 0; k < n && sold.length; k++) {
				const id = weighted(r(10 + k), sold.map((p) => ({ v: p.id, w: p.units })));
				const line = items.find((l) => l.id === id);
				if (line) line.qty++;
				else items.push({ id, qty: r(20 + k) < 0.85 ? 1 : 2, price: PRICES[id] });
			}
			// Stages reached so far, 6 to 20 hours apart and never after now
			const reached = STAGES.indexOf(stage);
			const gap = Math.min((6 + r(3) * 14) * HOUR, (now - at) / (reached + 1));
			day.push({
				no: `VC-${100000 + ((seq * 7919) % 900000)}`,
				at,
				items,
				delivery: DELIVERY,
				pay: weighted(r(4), [
					{ v: 'cod' as Pay, w: 45 },
					{ v: 'bkash' as Pay, w: 30 },
					{ v: 'nagad' as Pay, w: 15 },
					{ v: 'card' as Pay, w: 10 }
				]),
				phone: `01${pick(r(5), [3, 4, 5, 6, 7, 8, 9])}${String(Math.floor(r(6) * 1e8)).padStart(8, '0')}`,
				address: `House ${1 + Math.floor(r(7) * 80)}, Road ${1 + Math.floor(r(8) * 30)}, ${pick(r(9), AREAS)}, Dhaka`,
				stage,
				history: Array.from({ length: reached + 1 }, (_, k) => Math.round(at + k * gap))
			});
		}
		out.push(...day.sort((x, y) => y.at - x.at));
	}
	return out;
}

export const totalOf = (o: Order) => o.items.reduce((a, l) => a + l.price * l.qty, 0) + o.delivery;

// Search matches an order number (with or without VC-) or the digits of a phone number
export function filterOrders(list: Order[], f: { stage?: Status | 'all'; pay?: Pay | 'all'; q?: string }) {
	const q = (f.q ?? '').toUpperCase().replace(/^VC-?/, '').replace(/[^0-9A-Z]/g, '');
	return list.filter(
		(o) =>
			(!f.stage || f.stage === 'all' || o.stage === f.stage) &&
			(!f.pay || f.pay === 'all' || o.pay === f.pay) &&
			(!q || o.no.slice(3).includes(q) || o.phone.includes(q))
	);
}

export function stageCounts(list: Order[]) {
	const c = Object.fromEntries([['all', list.length], ...STATUSES.map((s) => [s, 0])]) as Record<Status | 'all', number>;
	for (const o of list) c[o.stage]++;
	return c;
}

export const PAGE_SIZE = 25;
export function pageOf<T>(list: T[], n: number, size = PAGE_SIZE) {
	const pages = Math.max(1, Math.ceil(list.length / size));
	const page = Math.min(Math.max(1, Math.floor(n) || 1), pages);
	return { page, pages, items: list.slice((page - 1) * size, page * size) };
}

// The only moves: forward one stage, or cancel before the courier has it
export const NEXT: Record<Status, Stage | null> = { placed: 'confirmed', confirmed: 'shipped', shipped: 'delivered', delivered: null, cancelled: null };
export const canCancel = (s: Status) => s === 'placed' || s === 'confirmed';

export const maskPhone = (p: string) => `${p.slice(0, 3)}••••${p.slice(-4)}`;

// Bulk: which of the chosen orders each action applies to; the rest are skipped and counted
export const bulkPlan = (list: Order[]) => ({ advance: list.filter((o) => NEXT[o.stage]), cancel: list.filter((o) => canCancel(o.stage)) });
