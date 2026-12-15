// The app's career feed as sample analytics, on plain data so scripts/check-feed.ts can test it in Node.
// Posts are generated per day from START: more on days with more active gear (analytics.ts), the five common
// types most often, likes by type and comments about 15% of likes, post art on some. Sponsored posts (the
// app's two Honey Nut posts) get views from feed views and taps as a small share of those.
// ponytail: invented sample rates (RATE); replace postsOn() and sponsored() with the feed API.
import { activeOn, dayNum, isoOf, rand, unitFor, type Unit } from './analytics.ts';

// The app's post types, same order (neos-vcard-app/src/lib/feed.svelte.ts); the first five are the common ones
export const POST_TYPES = ['role', 'promotion', 'hiring', 'open', 'milestone', 'anniversary', 'certification', 'graduation', 'course', 'award', 'launch', 'business', 'funding', 'partnership', 'project', 'event', 'speaking', 'attending', 'publication', 'freelance', 'internship', 'volunteer', 'relocation', 'advice', 'recommend', 'tip', 'thanks', 'news'] as const;
export type PostType = (typeof POST_TYPES)[number];
export const COMMON = POST_TYPES.slice(0, 5);
export const ADS = ['taste', 'deal'] as const;
export type Ad = (typeof ADS)[number];

export type Post = { id: string; at: number; type: PostType; author: number; text: string; art: boolean; likes: number; comments: number };

const RATE = { postsPerActive: 0.004, common: 0.75, art: 0.38, commentShare: 0.15, viewsPerPost: 40, adShare: 0.6, tapRate: [0.02, 0.04] };
// Mean likes by type: hiring and new roles travel furthest
const LIKES: Partial<Record<PostType, number>> = { hiring: 18, role: 16, promotion: 15, open: 11, milestone: 13 };
const COMMON_WEIGHT = [30, 18, 22, 16, 14];

// Sample authors: name, occupation, city
export const PEOPLE: [string, string, string][] = [
	['Tahmid Rahman', 'Product Lead', 'Dhaka'], ['Farzana Akter', 'Doctor', 'Sylhet'], ['Arif Hossain', 'Sales Manager', 'Dhaka'], ['Sabbir Ahmed', 'Founder', 'Khulna'],
	['Nusrat Jahan', 'Architect', 'Chattogram'], ['Rafiq Islam', 'Engineer', 'Dhaka'], ['Mehnaz Karim', 'Designer', 'Dhaka'], ['Imran Chowdhury', 'Recruiter', 'Chattogram'],
	['Sadia Haque', 'Data Analyst', 'Rajshahi'], ['Tanvir Uddin', 'Developer', 'Dhaka'], ['Lamia Sarkar', 'Marketer', 'Khulna'], ['Hasan Mia', 'Accountant', 'Barishal'],
	['Jannat Begum', 'Teacher', 'Sylhet'], ['Fahim Ahmed', 'Consultant', 'Dhaka'], ['Ayesha Rahman', 'HR Manager', 'Dhaka'], ['Rahim Hossain', 'Photographer', 'Cox’s Bazar'],
	['Tasnim Akter', 'Lawyer', 'Dhaka'], ['Shakib Islam', 'Chef', 'Chattogram'], ['Farhana Chowdhury', 'Pharmacist', 'Rajshahi'], ['Nafis Karim', 'Student', 'Dhaka']
];
// A short line per common type; other types share one
const TEXT: Partial<Record<PostType, string>> & { other: string } = {
	role: 'Excited to start a new role this week. Grateful to everyone who helped along the way.',
	promotion: 'Promoted today. Thank you to my team for the trust and the late nights.',
	hiring: 'We are hiring for two roles in Dhaka. Tap my card or message me to apply.',
	open: 'Open to work in product and operations. Happy to connect and share my CV.',
	milestone: 'Five years in the industry today. Still learning something new every week.',
	other: 'A quick update from my side. Thanks for following along.'
};

const HOURS = [1, 0.5, 0.3, 0.3, 0.4, 0.8, 2, 4, 6, 7, 7, 6.5, 6, 5.5, 5, 5, 5.5, 6, 7, 7.5, 7, 5, 3, 1.8];
const localMidnight = (iso: string) => {
	const [y, m, d] = iso.split('-').map(Number);
	return new Date(y, m - 1, d).getTime();
};
function weighted(r: number, w: number[]) {
	let x = r * w.reduce((a, b) => a + b, 0);
	for (let i = 0; i < w.length; i++) if ((x -= w[i]) < 0) return i;
	return w.length - 1;
}

// Every post on one day (the same on every call)
export function postsOn(iso: string, today: string): Post[] {
	const dn = dayNum(iso);
	const fri = (dn + 4) % 7 === 5;
	const count = Math.round(activeOn(iso, today) * RATE.postsPerActive * (fri ? 0.8 : 1) * (0.7 + 0.6 * rand(dn, 900)));
	const midnight = localMidnight(iso);
	const out: Post[] = [];
	for (let i = 0; i < count; i++) {
		const r = (k: number) => rand(dn * 128 + i, 1000 + k);
		const type: PostType = r(1) < RATE.common ? COMMON[weighted(r(2), COMMON_WEIGHT)] : POST_TYPES[5 + Math.floor(r(2) * (POST_TYPES.length - 5))];
		const likes = Math.max(0, Math.round((LIKES[type] ?? 8) * (0.2 + 1.6 * r(3) * r(4) * 2)));
		out.push({
			id: `P${dn}-${i}`,
			at: midnight + Math.floor(weighted(r(5), HOURS) * 3_600_000 + r(6) * 3_600_000),
			type,
			author: Math.floor(r(7) * PEOPLE.length),
			text: TEXT[type] ?? TEXT.other,
			art: r(8) < RATE.art,
			likes,
			comments: Math.max(0, Math.round(likes * RATE.commentShare * (0.5 + r(9))))
		});
	}
	return out;
}

const postsIn = (from: string, to: string, today: string) => {
	const out: Post[] = [];
	for (let dn = dayNum(from); dn <= Math.min(dayNum(to), dayNum(today)); dn++) out.push(...postsOn(isoOf(dn), today));
	return out;
};

export const engagement = (likes: number, comments: number, posts: number) => (posts ? Math.round(((likes + comments) / posts) * 10) / 10 : 0);

export function feedSummary(from: string, to: string, today: string) {
	const posts = postsIn(from, to, today);
	const likes = posts.reduce((a, p) => a + p.likes, 0);
	const comments = posts.reduce((a, p) => a + p.comments, 0);
	const byType = POST_TYPES.map((type) => {
		const list = posts.filter((p) => p.type === type);
		return { type, posts: list.length, engagement: engagement(list.reduce((a, p) => a + p.likes, 0), list.reduce((a, p) => a + p.comments, 0), list.length) };
	});
	const top = [...posts].sort((a, b) => b.likes + b.comments - (a.likes + a.comments) || b.at - a.at).slice(0, 5);
	return {
		posts: posts.length,
		authors: new Set(posts.map((p) => p.author)).size,
		likes,
		comments,
		engagement: engagement(likes, comments, posts.length),
		byType,
		top,
		art: posts.length ? posts.filter((p) => p.art).length / posts.length : 0
	};
}

// Posts over the range in the Dashboard's buckets (hourly ranges split each day by the posts' hours)
export function feedSeries(from: string, to: string, today: string): { unit: Unit; buckets: { start: string; hour?: number; value: number }[] } {
	const f = dayNum(from);
	const days = dayNum(to) - f + 1;
	const unit = unitFor(days);
	const buckets: { start: string; hour?: number; value: number }[] = [];
	for (let k = 0; k < days; k++) {
		const iso = isoOf(f + k);
		const posts = dayNum(iso) <= dayNum(today) ? postsOn(iso, today) : [];
		if (unit === 'hour') for (let h = 0; h < 24; h++) buckets.push({ start: iso, hour: h, value: posts.filter((p) => new Date(p.at).getHours() === h).length });
		else if (unit === 'day' || (unit === 'week' ? k % 7 === 0 : k === 0 || iso.endsWith('-01'))) buckets.push({ start: iso, value: posts.length });
		else buckets[buckets.length - 1].value += posts.length;
	}
	return { unit, buckets };
}

// Each sponsored post's views, taps and tap rate (%, one decimal) in the range
export function sponsored(from: string, to: string, today: string) {
	return ADS.map((ad, j) => {
		let views = 0;
		let taps = 0;
		for (let dn = dayNum(from); dn <= Math.min(dayNum(to), dayNum(today)); dn++) {
			const v = Math.round(postsOn(isoOf(dn), today).length * RATE.viewsPerPost * RATE.adShare * (j ? 0.45 : 0.55));
			const rate = RATE.tapRate[0] + (RATE.tapRate[1] - RATE.tapRate[0]) * rand(dn, 950 + j);
			views += v;
			taps += Math.min(v, Math.round(v * rate));
		}
		return { ad, views, taps, rate: tapRate(taps, views) };
	});
}
export const tapRate = (taps: number, views: number) => (views ? Math.round((taps / views) * 1000) / 10 : 0);

