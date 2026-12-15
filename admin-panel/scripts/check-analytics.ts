// Self-check for the dashboard analytics. Run: node scripts/check-analytics.ts
import { parseRange, presetRange, rangeQuery, series, summary, trend, START } from '../src/lib/analytics.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};
const q = (s: string) => new URLSearchParams(s);
const today = '2026-11-03';

// Ranges
ok(presetRange('1d', today).from === today, '1D is today');
ok(presetRange('7d', today).from === '2026-10-28', '7D spans 7 days');
ok(presetRange('30d', today).from === '2026-10-05', '30D spans 30 days');
ok(presetRange('6m', today).from === '2026-05-04', '6M starts the day after 6 months back');
ok(presetRange('1y', today).from === '2025-11-04', '1Y starts the day after a year back');
ok(parseRange(q(''), today).preset === '30d', 'default is 30D');
ok(parseRange(q('range=7d'), today).preset === '7d', 'preset from the address');
ok(parseRange(q('range=2w'), today).preset === '30d', 'unknown preset falls back');
const c = parseRange(q('from=2026-09-01&to=2026-10-15'), today);
ok(c.preset === 'custom' && c.from === '2026-09-01' && c.to === '2026-10-15', 'custom range');
ok(parseRange(q('from=2026-10-15&to=2026-09-01'), today).preset === '30d', 'to before from falls back');
ok(parseRange(q('from=2026-10-01&to=2026-12-01'), today).preset === '30d', 'future to falls back');
ok(parseRange(q('from=2026-02-30&to=2026-03-01'), today).preset === '30d', 'impossible date falls back');
ok(parseRange(q(`from=2020-01-01&to=2026-01-01`), today).preset === '30d', 'before the data falls back');
ok(rangeQuery(c) === 'from=2026-09-01&to=2026-10-15' && rangeQuery(presetRange('30d', today)) === '' && rangeQuery(presetRange('6m', today)) === 'range=6m', 'range to address');
ok(parseRange(q(rangeQuery(presetRange('1y', today))), today).preset === '1y', 'address round-trips');

// Stable, consistent numbers
const r = presetRange('30d', today);
const a = summary(r.from, r.to, today);
ok(JSON.stringify(a) === JSON.stringify(summary(r.from, r.to, today)), 'same numbers on every call');
ok(a.now.sold > 0 && a.now.taps > 0 && a.now.revenue > 0, 'non-empty range');
const all = summary(START, today, today);
ok(all.now.active <= all.now.sold, 'active never exceeds sold');
for (const t of all.types) for (const p of t.products) ok(p.active <= p.sold, `${p.id}: active <= sold`);
ok(a.types.reduce((s, t) => s + t.sold, 0) === a.now.sold, 'type rows add up to the total');
ok(a.top.length === 5 && a.top.every((p, i) => i === 0 || a.top[i - 1].taps >= p.taps), 'top 5 by taps, descending');
const early = summary(START, START, today);
ok(early.now.ratio === 0 && early.now.taps === 0, 'no active gear: ratio 0, no taps');
ok(Object.values(a.stages).reduce((x, y) => x + y, 0) > 0, 'orders by stage');

// Tap ratio and trend maths
ok(trend(1240, 1100) === 13 && trend(5, 0) === 0 && trend(90, 100) === -10, 'trend');

// Buckets
const n = (range: string) => {
	const x = parseRange(q(`range=${range}`), today);
	return series(x.from, x.to, today);
};
ok(n('1d').unit === 'hour' && n('1d').buckets.length === 24, '1D: 24 hours');
ok(n('30d').unit === 'day' && n('30d').buckets.length === 30, '30D: 30 days');
ok(n('6m').unit === 'week' && n('6m').buckets.length === 27, '6M: weekly');
ok(n('1y').unit === 'month' && n('1y').buckets.length === 13, '1Y: by calendar month');
const s30 = n('30d').buckets.reduce((x, b) => x + b.value, 0);
ok(s30 === a.now.taps, 'chart total matches the taps tile');

console.log('check-analytics: all passed');
