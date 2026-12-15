// CSV downloads for Data & export, on plain data so scripts/check-settings.ts can test them in Node.
// RFC 4180: fields with commas, quotes or line breaks are quoted (quotes doubled), CRLF line ends, and a
// UTF-8 byte order mark so spreadsheet apps read Bangla correctly.
import { totalOf, type Order } from './orders.ts';
import type { Money } from './finance.ts';
import { amountOf, type Sub } from './subscriptions.ts';

const cell = (v: string | number) => {
	const s = String(v);
	return /[",\r\n]|^\s|\s$/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export const toCsv = (header: string[], rows: (string | number)[][]) => '﻿' + [header, ...rows].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';

const stamp = (t: number | null | undefined) => {
	if (t == null) return '';
	const d = new Date(t);
	const p = (n: number) => String(n).padStart(2, '0');
	return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

export const ordersCsv = (orders: Order[]) =>
	toCsv(
		['order', 'placed', 'items', 'payment', 'total', 'stage', 'phone', 'address'],
		orders.map((o) => [o.no, stamp(o.at), o.items.map((l) => `${l.id} x${l.qty}`).join('; '), o.pay, totalOf(o), o.stage, o.phone, o.address])
	);

export const ledgerCsv = (events: Money[]) => toCsv(['date', 'type', 'reference', 'method', 'amount'], events.map((e) => [stamp(e.at), e.type, e.ref, e.method, e.amount]));

export const subscribersCsv = (subs: Sub[]) =>
	toCsv(
		['subscriber', 'name', 'plan', 'seats', 'billing', 'method', 'started', 'status', 'next bill', 'amount'],
		subs.map((s) => [s.no, s.name, s.plan, s.seats, s.billing, s.method, stamp(s.started), s.status, stamp(s.nextBill), amountOf(s)])
	);

export const csvName = (set: string, from: string, to: string) => `vcard-${set}-${from}_${to}.csv`;
