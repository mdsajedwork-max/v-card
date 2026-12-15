// Self-check for Settings rules and CSV export. Run: node scripts/check-settings.ts
import { presetRange } from '../src/lib/analytics.ts';
import { ordersIn } from '../src/lib/orders.ts';
import { bounds, eventsIn, ordersFrom } from '../src/lib/finance.ts';
import { subscribersUpTo } from '../src/lib/subscriptions.ts';
import { csvName, ledgerCsv, ordersCsv, subscribersCsv, toCsv } from '../src/lib/csv.ts';
import { canEditAdmin, canSee, isBdPhone, isEmail, lastOn, photoOk, validateInvite, validateProfile, validateStore, type Admin, type Store } from '../src/lib/settings.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};

// Validators
ok(isEmail('rafiq@vcard.bd') && !isEmail('rafiq@') && !isEmail('a b@x.com'), 'email');
ok(isBdPhone('01711987654') && isBdPhone('017-1198 7654') && !isBdPhone('01211987654') && !isBdPhone('0171198765'), 'Bangladeshi mobile');
ok(photoOk({ type: 'image/png', size: 900_000 }) && !photoOk({ type: 'image/gif', size: 10 }) && !photoOk({ type: 'image/jpeg', size: 2_000_000 }), 'photo type and size');
const prof = validateProfile({ name: ' ', email: 'rafiq@', phone: '123', photo: null });
ok(prof.name === 'required' && prof.email === 'email' && prof.phone === 'phone', 'profile errors');

// Store
const store: Store = {
	name: 'V Card', email: 'hello@vcard.bd', phone: '01711987654', address: 'Dhaka', delivery: 60,
	methods: { cod: true, bkash: true, nagad: true, card: true },
	reasons: [{ id: 'customer', label: '' }, { id: 'payment', label: '' }, { id: 'stock', label: '' }, { id: 'other', label: '' }],
	trial: 14
};
const label = (r: { id: string; label: string }) => r.label || r.id;
ok(Object.keys(validateStore(store, label)).length === 0, 'default store is valid');
ok(validateStore({ ...store, methods: { cod: false, bkash: false, nagad: false, card: false } }, label).methods === 'one', 'one payment method stays on');
ok(validateStore({ ...store, delivery: 1001 }, label).delivery && validateStore({ ...store, trial: 61 }, label).trial && validateStore({ ...store, delivery: 12.5 }, label).delivery, 'ranges');
ok(validateStore({ ...store, reasons: [] }, label).reasons === 'count', 'at least one reason');
ok(validateStore({ ...store, reasons: [...store.reasons, { id: 'x', label: ' ' }] }, label).reasons === 'empty', 'no empty reason');
ok(validateStore({ ...store, reasons: [...store.reasons, { id: 'x', label: 'Customer' }] }, label).reasons === 'duplicate', 'no duplicate reason');
ok(lastOn([true, false, false], 0) && !lastOn([true, true], 0) && !lastOn([false, true], 0), 'last switch on is locked');

// Roles
ok(['/dashboard', '/orders', '/settings', '/settings/appearance', '/settings/profile'].every((h) => canSee('support', h)), 'Support sees its pages');
ok(!canSee('support', '/finance') && !canSee('support', '/settings/store') && !canSee('support', '/products/catalogue'), 'Support sees nothing else');
ok(canSee('finance', '/finance') && !canSee('finance', '/orders'), 'Finance role');
ok(canSee('manager', '/products/gear-shop') && !canSee('manager', '/finance') && !canSee('manager', '/settings/team') && canSee('manager', '/settings/store'), 'Manager role');
ok(canSee('owner', '/settings/team') && canSee(null, '/finance'), 'Owner and no preview see everything');
const admins: Admin[] = [{ id: 'o', name: 'Owner', email: 'owner@vcard.bd', role: 'owner', status: 'active', last: 0 }];
ok(validateInvite('OWNER@vcard.bd', admins) === 'exists' && validateInvite('bad', admins) === 'email' && validateInvite('new@vcard.bd', admins) === null, 'invite rules');
ok(!canEditAdmin(admins[0]) && canEditAdmin({ ...admins[0], role: 'support' }), 'the Owner is protected');

// CSV
const csv = toCsv(['a', 'b'], [['House 12, Road 11', 'say "hi"'], ['line\nbreak', 3]]);
ok(csv.startsWith('﻿a,b\r\n') && csv.includes('"House 12, Road 11","say ""hi"""') && csv.includes('"line\nbreak",3') && csv.endsWith('\r\n'), 'quoting and CRLF');
const today = '2026-11-03';
const now = new Date(2026, 10, 3, 14, 30).getTime();
const r = presetRange('30d', today);
const orders = ordersIn(r.from, r.to, today, now);
const lines = (s: string) => s.trimEnd().split('\r\n').length - 1;
ok(lines(ordersCsv(orders)) === orders.length, 'one CSV row per order');
const { start, end } = bounds(r.from, r.to);
const events = eventsIn(start, end, ordersIn(ordersFrom(r.from), r.to, today, now), subscribersUpTo(today, now));
ok(lines(ledgerCsv(events)) === events.length, 'one CSV row per ledger event');
const subs = subscribersUpTo(today, now).filter((s) => s.started >= start && s.started <= end);
ok(lines(subscribersCsv(subs)) === subs.length, 'one CSV row per subscriber');
ok(csvName('orders', r.from, r.to) === 'vcard-orders-2026-10-05_2026-11-03.csv', 'file name');

console.log('check-settings: all passed');
