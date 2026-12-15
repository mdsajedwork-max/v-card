// Pro and Business subscriptions on plain data, so scripts/check-finance.ts can test them in Node: the
// sample plans, a seeded subscriber generator walked day by day from START to now (14-day trial, renewals,
// failed payments with a 7-day grace, cancellations), MRR, movement and the rules for admin actions.
// ponytail: invented sign-up and churn rates (RATES); replace subscribersUpTo() with billing data.
import { dayNum, isoOf, ordersOn, rand, soldOn, START } from './analytics.ts';

export type Plan = 'pro' | 'business';
export type Billing = 'monthly' | 'yearly';
export type SubMethod = 'bkash' | 'nagad' | 'card';
export type SubStatus = 'trial' | 'active' | 'past_due' | 'cancelling' | 'cancelled';
export type SubEvent = {
	at: number;
	kind: 'trial' | 'charge' | 'failed' | 'recovered' | 'cancel_request' | 'cancelled' | 'refund' | 'extended';
	amount?: number; // taka; refunds negative
	id?: string; // a charge's id; a refund names the charge it returns
	reason?: string;
	days?: number; // trial extension
};
export type Sub = {
	no: string;
	name: string;
	plan: Plan;
	seats: number;
	billing: Billing;
	method: SubMethod;
	price: number; // per seat per period, fixed at sign-up
	started: number;
	trialEnd: number;
	nextBill: number | null;
	endsAt: number | null;
	graceEnd: number | null;
	status: SubStatus;
	history: SubEvent[];
};

// Sample plan prices in taka; Business is per seat with at least 3 seats
export const PLANS = {
	pro: { monthly: 199, yearly: 1990 },
	business: { monthly: 499, yearly: 4990, minSeats: 3 }
};
export const SUB_STATUSES: SubStatus[] = ['trial', 'active', 'past_due', 'cancelling', 'cancelled'];
export const REFUND_REASONS = ['customer', 'error', 'service', 'other'] as const;

const RATES = { proPerOrder: 0.06, businessPerDay: 0.25, yearly: 0.3, convert: 0.75, fail: 0.06, recover: 0.6, churnMonthly: { pro: 0.03, business: 0.015 } };
const DAY = 86_400_000;
const TRIAL_DAYS = 14;
const GRACE_DAYS = 7;

const FIRST = ['Ayesha', 'Rahim', 'Nusrat', 'Tanvir', 'Farhana', 'Imran', 'Sadia', 'Rafiq', 'Mehnaz', 'Shakib', 'Lamia', 'Arif', 'Tasnim', 'Hasan', 'Jannat', 'Fahim'];
const LAST = ['Rahman', 'Hossain', 'Akter', 'Islam', 'Chowdhury', 'Ahmed', 'Karim', 'Begum', 'Sarkar', 'Uddin', 'Haque', 'Mia'];
const BUSINESSES = ['Padma Textiles', 'Meghna Logistics', 'Shapla Foods', 'Karnaphuli Tech', 'Sundarban Studio', 'Jamuna Builders', 'Rupsha Pharma', 'Teesta Ventures', 'Surma Digital', 'Bengal Craft Co.'];

const pick = <T>(r: number, list: T[]) => list[Math.floor(r * list.length) % list.length];
const localMidnight = (iso: string) => {
	const [y, m, d] = iso.split('-').map(Number);
	return new Date(y, m - 1, d).getTime();
};
// One period on: a calendar month or a year
export function addPeriod(t: number, billing: Billing) {
	const d = new Date(t);
	d.setMonth(d.getMonth() + (billing === 'yearly' ? 12 : 1));
	return d.getTime();
}
export const amountOf = (s: Pick<Sub, 'price' | 'plan' | 'seats'>) => s.price * (s.plan === 'business' ? s.seats : 1);

// Walk one subscriber from sign-up to `now`, deciding each step from its own seed
function walk(base: Omit<Sub, 'status' | 'history' | 'trialEnd' | 'nextBill' | 'endsAt' | 'graceEnd'>, seed: number, now: number): Sub {
	let j = 0;
	const r = () => rand(seed, 300 + j++);
	const amount = amountOf(base);
	const history: SubEvent[] = [{ at: base.started, kind: 'trial' }];
	const trialEnd = base.started + TRIAL_DAYS * DAY;
	const s: Sub = { ...base, trialEnd, nextBill: null, endsAt: null, graceEnd: null, status: 'trial', history };
	let n = 0;
	const charge = (at: number) => history.push({ at, kind: 'charge', amount, id: `${base.no}-${++n}` });
	if (trialEnd > now) return { ...s, nextBill: trialEnd };
	if (r() >= RATES.convert) {
		history.push({ at: trialEnd, kind: 'cancelled' });
		return { ...s, status: 'cancelled', endsAt: trialEnd };
	}
	charge(trialEnd);
	const months = base.billing === 'yearly' ? 12 : 1;
	const churn = 1 - (1 - RATES.churnMonthly[base.plan]) ** months;
	let t = trialEnd;
	for (;;) {
		const next = addPeriod(t, base.billing);
		// A cancellation asked for during this period ends it at the next bill date
		if (r() < churn) {
			// Never before the last event (a recovered charge can land after the period began)
			const asked = Math.max(t + Math.floor(r() * (next - t) * 0.9), history[history.length - 1].at + 1);
			if (asked < next && asked <= now) {
				history.push({ at: asked, kind: 'cancel_request' });
				if (next <= now) {
					history.push({ at: next, kind: 'cancelled' });
					return { ...s, status: 'cancelled', endsAt: next };
				}
				return { ...s, status: 'cancelling', endsAt: next };
			}
		}
		if (next > now) return { ...s, status: 'active', nextBill: next };
		if (r() >= RATES.fail) {
			charge(next);
			t = next;
			continue;
		}
		// Renewal failed: a 7-day grace, then recovered or cancelled
		history.push({ at: next, kind: 'failed', amount });
		const graceEnd = next + GRACE_DAYS * DAY;
		const recoverAt = next + Math.floor((1 + r() * 5) * DAY);
		if (r() < RATES.recover) {
			if (recoverAt > now) return { ...s, status: 'past_due', graceEnd };
			history.push({ at: recoverAt, kind: 'recovered' });
			charge(recoverAt);
			t = next;
			continue;
		}
		if (graceEnd > now) return { ...s, status: 'past_due', graceEnd };
		history.push({ at: graceEnd, kind: 'cancelled' });
		return { ...s, status: 'cancelled', endsAt: graceEnd };
	}
}

let cache: { key: string; subs: Sub[] } | null = null;

// Every subscriber who signed up from START to today, newest first, as they stand at `now`
export function subscribersUpTo(today: string, now: number): Sub[] {
	const key = `${today}|${Math.floor(now / 60_000)}`;
	if (cache?.key === key) return cache.subs;
	const subs: Sub[] = [];
	const s0 = dayNum(START);
	for (let dn = s0; dn <= dayNum(today); dn++) {
		const iso = isoOf(dn);
		const orders = ordersOn(soldOn(iso, today).reduce((a, p) => a + p.units, 0));
		const expected = orders * RATES.proPerOrder;
		const pros = Math.floor(expected) + (rand(dn, 41) < expected % 1 ? 1 : 0);
		const businesses = rand(dn, 42) < RATES.businessPerDay ? 1 : 0;
		const midnight = localMidnight(iso);
		for (let i = 0; i < pros + businesses; i++) {
			const business = i >= pros;
			const seed = dn * 32 + i;
			const r = (k: number) => rand(seed, 200 + k);
			const started = midnight + Math.floor((8 + r(1) * 14) * 3_600_000);
			if (started > now) continue;
			const plan: Plan = business ? 'business' : 'pro';
			const billing: Billing = r(2) < RATES.yearly ? 'yearly' : 'monthly';
			const seq = (dn - s0) * 32 + i;
			subs.push(
				walk(
					{
						no: `SUB-${100000 + ((seq * 7919) % 900000)}`,
						name: business ? pick(r(3), BUSINESSES) : `${pick(r(3), FIRST)} ${pick(r(4), LAST)}`,
						plan,
						seats: business ? PLANS.business.minSeats + Math.floor(r(5) * 18) : 1,
						billing,
						method: r(6) < 0.45 ? 'bkash' : r(6) < 0.7 ? 'nagad' : 'card',
						price: PLANS[plan][billing],
						started
					},
					seed,
					now
				)
			);
		}
	}
	subs.sort((a, b) => b.started - a.started);
	cache = { key, subs };
	return subs;
}

// ---- Figures ----

const firstCharge = (s: Sub) => s.history.find((e) => e.kind === 'charge')?.at;
const cancelledAt = (s: Sub) => s.history.find((e) => e.kind === 'cancelled')?.at;
// Paying at time t: charged at least once by t and not yet cancelled (trials excluded; past due counts)
export const payingAt = (s: Sub, t: number) => {
	const f = firstCharge(s);
	const c = cancelledAt(s);
	return f !== undefined && f <= t && (c === undefined || c > t);
};
export const monthlyOf = (s: Sub) => amountOf(s) / (s.billing === 'yearly' ? 12 : 1);
export const mrrAt = (subs: Sub[], t: number) => Math.round(subs.reduce((a, s) => (payingAt(s, t) ? a + monthlyOf(s) : a), 0));

// In [from, to]: new paying subscribers, cancellations and the change in MRR
export function movement(subs: Sub[], from: number, to: number) {
	let added = 0;
	let cancelled = 0;
	for (const s of subs) {
		const f = firstCharge(s);
		if (f !== undefined && f >= from && f <= to) added++;
		const c = cancelledAt(s);
		if (c !== undefined && c >= from && c <= to && f !== undefined) cancelled++;
	}
	return { added, cancelled, net: mrrAt(subs, to) - mrrAt(subs, from - 1) };
}

// ---- What an admin may do ----

export const canCancelAtEnd = (s: Sub) => s.status === 'active' || s.status === 'past_due';
export const canCancelNow = (s: Sub) => s.status !== 'cancelled';
export const canRetry = (s: Sub) => s.status === 'past_due';
export const canExtend = (s: Sub) => s.status === 'trial';
export const charges = (s: Sub) => s.history.filter((e) => e.kind === 'charge');
export const refundable = (s: Sub) => charges(s).filter((c) => !s.history.some((e) => e.kind === 'refund' && e.id === c.id));
