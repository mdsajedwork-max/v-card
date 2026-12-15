// Self-check for the Home hero's numbers. Run: node scripts/check-stats.ts
import { savedByMe, SAVED_THIS_WEEK, totals, trend } from '../src/lib/stats.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};

ok(trend({ now: 1840, before: 1652 }) === 11, 'rise rounds to a whole percent');
ok(trend({ now: 6, before: 7 }) === -14, 'fall is negative');
ok(trend({ now: 5, before: 0 }) === 0, 'nothing to compare with is 0');

ok(savedByMe(38).now === 38 && savedByMe(38).before === 38 - SAVED_THIS_WEEK, 'saved total is the real count');
ok(savedByMe(1).before === 0, 'never below zero');

const a = totals('p-new-1');
ok(JSON.stringify(a) === JSON.stringify(totals('p-new-1')), 'same profile, same numbers');
ok(a.engagement.now > 0 && a.savedYou.now > 0, 'new profiles get numbers');

console.log('OK: trends, saved totals and sample numbers');
