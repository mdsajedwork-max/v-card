// Self-check for Feed management: reports and post types. Run: node scripts/check-feed-admin.ts
import { actionsFor, filterItems, mainReason, reportsUpTo, statusAfter, statusCounts } from '../src/lib/moderation.ts';
import { deleteType, resolveType, TYPE_SEED, validateType } from '../src/lib/posttypes.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};
const today = '2026-11-03';
const now = new Date(2026, 10, 3, 14, 30).getTime();

// Reports
const items = reportsUpTo(today, now);
ok(JSON.stringify(items) === JSON.stringify(reportsUpTo(today, now + 1)), 'same reports on every load');
ok(items.length > 20 && items.some((i) => i.kind === 'post') && items.some((i) => i.kind === 'profile'), 'posts and profiles are reported');
ok(new Set(items.map((i) => i.id)).size === items.length, 'one item per reported thing');
ok(items.every((i) => i.reports.length >= 1 && i.reports.length <= 5 && i.reports.every((r, k) => r.at <= now && (k === 0 || r.at >= i.reports[k - 1].at))), 'reports in order, 1 to 5 each');
const c = statusCounts(items);
ok(c.all === c.open + c.reviewing + c.actioned + c.dismissed && c.open > 0 && c.actioned > 0, 'status counts');
ok(items.every((i) => ['spam', 'fake', 'harassment', 'inappropriate', 'other'].includes(mainReason(i))), 'main reason');
ok(filterItems(items, { status: 'open' }, () => '').every((i) => i.status === 'open'), 'status filter');
const post = items.find((i) => i.kind === 'post' && i.status === 'open')!;
const profile = items.find((i) => i.kind === 'profile' && i.status === 'open') ?? items.find((i) => i.kind === 'profile')!;
ok(actionsFor(post).includes('hide') && !actionsFor({ ...profile, status: 'open' }).includes('hide'), 'only posts can be hidden');
ok(actionsFor({ ...post, status: 'dismissed' }).length === 0, 'handled items have no actions');
ok(statusAfter('hide') === 'actioned' && statusAfter('dismiss') === 'dismissed' && statusAfter('reviewing') === 'reviewing' && statusAfter('warn') === 'actioned', 'status after actions');

// Post types
ok(TYPE_SEED.length === 28 && TYPE_SEED[0].id === 'role' && TYPE_SEED.every((t) => t.motions.length === 3 && new Set(t.motions).size === 3), 'the app’s 28 types, three motions each');
ok(TYPE_SEED.every((t) => Object.keys(validateType(t, TYPE_SEED)).length === 0), 'every seed type is valid');
const fresh = { id: 'x', en: 'Hiring', bn: '', icon: 'News01Icon', motions: ['burst', 'burst', 'rise'] as ['burst', 'burst', 'rise'] };
const e = validateType(fresh, TYPE_SEED);
ok(e.en === 'taken' && e.bn === 'required' && e.motions === 'three', 'type rules: unique names, both languages, three distinct motions');
const named = (icon: string) => validateType({ ...TYPE_SEED[0], id: 'y', en: 'Y', bn: 'ওয়াই', icon }, TYPE_SEED).icon;
ok(named('AbacusIcon') === undefined && named('Wallet01Icon') === undefined && named('abacus') === 'required' && named('') === 'required', 'any library icon name, nothing else');
const del = deleteType(TYPE_SEED, {}, 'volunteer', 'news')!;
ok(del.types.length === 27 && resolveType('volunteer', del.moved) === 'news', 'deleting moves posts');
const del2 = deleteType(del.types, del.moved, 'news', 'tip')!;
ok(resolveType('volunteer', del2.moved) === 'tip', 'earlier moves follow');
ok(deleteType([TYPE_SEED[0]], {}, 'role', 'news') === null && deleteType(TYPE_SEED, {}, 'news', 'news') === null, 'last type stays; no move into itself');

console.log(`check-feed-admin: all passed (${items.length} reported items, ${c.open} open)`);
