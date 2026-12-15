// Self-check for the Dashboard's feed figures. Run: node scripts/check-feed.ts
import { presetRange } from '../src/lib/analytics.ts';
import { engagement, feedSeries, feedSummary, POST_TYPES, postsOn, sponsored, tapRate } from '../src/lib/feed.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};
const today = '2026-11-03';
const r = presetRange('30d', today);

ok(POST_TYPES.length === 28 && POST_TYPES.slice(0, 5).join() === 'role,promotion,hiring,open,milestone', 'the app’s 28 types, common five first');
ok(JSON.stringify(postsOn('2026-10-20', today)) === JSON.stringify(postsOn('2026-10-20', today)), 'same posts on every call');
const s = feedSummary(r.from, r.to, today);
ok(s.posts > 0 && s.likes > 0 && s.comments > 0 && s.authors > 0, 'a month has posts and engagement');
ok(s.engagement === engagement(s.likes, s.comments, s.posts), 'engagement per post');
ok(engagement(41200, 6800, 3420) === 14 && engagement(5, 5, 0) === 0, 'engagement maths, zero posts');
ok(s.byType.reduce((a, t) => a + t.posts, 0) === s.posts, 'types add up to posts');
const common = s.byType.slice(0, 5).reduce((a, t) => a + t.posts, 0);
ok(common / s.posts > 0.6, 'the common five dominate');
ok(s.top.length === 5 && s.top.every((p, i) => i === 0 || s.top[i - 1].likes + s.top[i - 1].comments >= p.likes + p.comments), 'top five by engagement');
ok(s.art >= 0 && s.art <= 1, 'art share is a fraction');
const early = feedSummary('2024-10-01', '2024-10-01', today);
ok(early.posts === 0 && early.engagement === 0, 'no active gear, no posts');
for (const a of sponsored(r.from, r.to, today)) ok(a.taps <= a.views && a.rate === tapRate(a.taps, a.views), `${a.ad}: taps within views`);
ok(tapRate(540, 18000) === 3, 'tap rate maths');
const series = feedSeries(r.from, r.to, today);
ok(series.unit === 'day' && series.buckets.length === 30 && series.buckets.reduce((a, b) => a + b.value, 0) === s.posts, 'series adds up to posts');
const day = presetRange('1d', today);
ok(feedSeries(day.from, day.to, today).buckets.reduce((a, b) => a + b.value, 0) === feedSummary(day.from, day.to, today).posts, 'hourly series adds up');

console.log(`check-feed: all passed (${s.posts} posts in 30 days, ${s.engagement} per post)`);
