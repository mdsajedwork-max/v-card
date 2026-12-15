// Stage changes made on the Orders page, laid over the generated orders (orders.ts) and checked by its rules.
// ponytail: held in this page only, reset on reload by decision; persist `changes` to keep them.
import { canCancel, NEXT, type Order, type Reason, type Status } from './orders.ts';

type Change = { stage: Status; history: number[]; reason?: Reason; cancelledAt?: number };
export const changes = $state<Record<string, Change>>({});

export const withChanges = (o: Order): Order => (changes[o.no] ? { ...o, ...changes[o.no] } : o);

// Move an order one stage on, stamped now
export function advance(o: Order) {
	const next = NEXT[o.stage];
	if (next) changes[o.no] = { stage: next, history: [...o.history, Date.now()] };
}

// Cancel an order that has not reached the courier
export function cancel(o: Order, reason: Reason) {
	if (canCancel(o.stage)) changes[o.no] = { stage: 'cancelled', history: o.history, reason, cancelledAt: Date.now() };
}

// Bulk: the same moves for many orders, all stamped with one time; returns how many changed
export function advanceMany(list: Order[]) {
	const at = Date.now();
	let n = 0;
	for (const o of list) {
		const next = NEXT[o.stage];
		if (!next) continue;
		changes[o.no] = { stage: next, history: [...o.history, at] };
		n++;
	}
	return n;
}
export function cancelMany(list: Order[], reason: Reason) {
	const at = Date.now();
	let n = 0;
	for (const o of list) {
		if (!canCancel(o.stage)) continue;
		changes[o.no] = { stage: 'cancelled', history: o.history, reason, cancelledAt: at };
		n++;
	}
	return n;
}
