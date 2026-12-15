// Career feed: text-only posts (new roles, promotions, hiring, open to work, milestones) with likes
// and comments. One reactive state shared by the page and its components; actions change it in place.
// ponytail: sample posts that reset on reload, replace with the feed API when there is a backend.
import type { Face } from '#lib/faces.js';
import { contacts } from '#lib/contacts.js';
import { profile, store } from '#lib/profile.svelte.js';

// What a post is about. The first five are the common ones (and have post art); the rest are found by
// searching the type picker. Labels and headlines come from i18n (post_<type>, post_head_<type>).
export const POST_TYPES = ['role', 'promotion', 'hiring', 'open', 'milestone', 'anniversary', 'certification', 'graduation', 'course', 'award', 'launch', 'business', 'funding', 'partnership', 'project', 'event', 'speaking', 'attending', 'publication', 'freelance', 'internship', 'volunteer', 'relocation', 'advice', 'recommend', 'tip', 'thanks', 'news'] as const;
export type PostType = (typeof POST_TYPES)[number];

// profileId: set when the author is one of the user's own profiles (Me lists that profile's posts)
export type Person = { name: string; occupation: string; city: string; face: Face; profileId?: string };
export type Comment = { id: string; author: Person; text: string; at: number };
// look and title: an optional post-art card (src/lib/post-art) with the title shown on it
export type Post = { id: string; author: Person; type: PostType; text: string; at: number; likes: number; liked: boolean; comments: Comment[]; look?: string; title?: string };

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

// The user as the active profile at this moment: posts and comments keep who they were made as
export const me = (): Person => ({ name: profile.name, occupation: profile.occupation, city: profile.address.city, face: profile.face, profileId: profile.id });
// One of the user's own profiles as an author, for the sample posts
export const mine = (id: string): Person => {
	const p = store.profiles.find((x) => x.id === id)!;
	return { name: p.name, occupation: p.occupation, city: p.address.city, face: p.face, profileId: id };
};

// Saved contacts by name, plus a few people who are not saved
const from = (name: string): Person => {
	const c = contacts.find((c) => c.name === name)!;
	return { name: c.name, occupation: c.occupation, city: c.city, face: c.face };
};
const other = (name: string, occupation: string, city: string, face: number): Person => ({ name, occupation, city, face });

let seq = 0;
const id = (p: string) => `${p}${++seq}`;

// A few sample posts carry post art so the feed shows it from the start
const ART: Record<string, [string, string]> = {
	'Farzana Akter|role': ['role-sunrise', 'Senior Consultant, Square Hospital'],
	'Kamrul Islam|hiring': ['hiring-megaphone', 'Line cooks and a pastry chef'],
	'Sabbir Ahmed|milestone': ['milestone-confetti', 'Five years in Khulna'],
	'Ayesha Siddiqua|promotion': ['promo-star', 'Design Lead'],
	'Nafis Ahmed|open': ['open-compass', 'Data analyst, open to work'],
	'Rafiq Islam|milestone': ['milestone-trophy', '10,000 deliveries']
};
const withArt = (p: Post): Post => {
	const art = ART[`${p.author.name}|${p.type}`];
	return art ? { ...p, look: art[0], title: art[1] } : p;
};

function seed(now: number): Post[] {
	const c = (author: Person, text: string, ago: number): Comment => ({ id: id('m'), author, text, at: now - ago });
	const post = (author: Person, type: PostType, ago: number, likes: number, text: string, comments: Comment[] = []): Post => ({
		id: id('p'),
		author,
		type,
		text,
		at: now - ago,
		likes,
		liked: false,
		comments
	});
	return [
		post(from('Farzana Akter'), 'role', 2 * HOUR, 24,
			'Starting as Senior Consultant at Square Hospital next month. Grateful to the Sylhet MAG Osmani team for six years of learning, long nights and good people. Moving to Dhaka with my family in May.',
			[
				c(from('Sadia Islam'), 'Congratulations! Square is lucky to have you.', 90 * MIN),
				c(from('Habiba Sultana'), 'We will miss you in the ward.', 80 * MIN),
				c(from('Tahmid Rahman'), 'Well deserved, Farzana.', 60 * MIN),
				c(other('Mahbub Hasan', 'Cardiologist', 'Sylhet', 4), 'All the best for the move!', 40 * MIN),
				c(from('Nusrat Jahan'), 'So happy for you!', 20 * MIN)
			]),
		post(from('Kamrul Islam'), 'hiring', 5 * HOUR, 41,
			"We're hiring two line cooks and a pastry chef for our new Gulshan branch.\n\nFull time, proper salary, two days off a week, staff meals. Experience with Bangladeshi and continental menus preferred. Send your CV or call the number on my card.",
			[c(from('Imran Kabir'), 'Shared with my old team in Cox’s Bazar.', 3 * HOUR)]),
		post(from('Sabbir Ahmed'), 'milestone', 9 * HOUR, 112,
			'Five years of building our logistics startup in Khulna today. We started with two bikes and one phone. Now 46 people deliver across eight districts. Thank you to every rider, customer and investor who believed in us early.',
			[
				c(from('Liton Saha'), 'From two bikes to this. Huge respect.', 8 * HOUR),
				c(from('Wasim Akram'), 'Khulna proud!', 7 * HOUR)
			]),
		post(other('Sumaiya Akhter', 'Product Designer', 'Dhaka', 1), 'role', 14 * HOUR, 58,
			'Joined Pathao as a Product Designer on the rides team. First week: three bike rides across Mirpur to understand the driver app from the seat. Excited to make it simpler.'),
		post(other('Rezaul Karim', 'Bank Manager', 'Rajshahi', 10), 'promotion', 20 * HOUR, 31,
			'Promoted to Branch Manager at our Rajshahi branch after nine years with the bank. Thank you to my team and to the customers who have stayed with us since the old Shaheb Bazar office.'),
		post(from('Nafis Ahmed'), 'open', 1 * DAY, 18,
			'I am looking for my next role as a data analyst. Four years with SQL, Python and Power BI, mostly in retail and fintech. Open to Dhaka or remote. Happy to share my CV and a few dashboards I built.'),
		post(from('Ayesha Siddiqua'), 'promotion', 1 * DAY + 3 * HOUR, 67,
			'Promoted to Design Lead at our studio. Thank you to the clients who trusted a small team with big brands, and to everyone who taught me that good design is mostly listening.',
			[c(from('Badhon Sarkar'), 'Finally! Congratulations.', DAY)]),
		post(other('Shahana Parvin', 'Talent Partner', 'Dhaka', 7), 'hiring', 2 * DAY, 29,
			'Hiring a Senior Frontend Engineer (Svelte or React) for a payments product. Hybrid in Banani, competitive pay, good health cover. Bangla and English both welcome in interviews. Message me for the full job description.',
			[
				c(from('Rakib Hasan'), 'Is remote possible for the first three months?', 2 * DAY - 2 * HOUR),
				c(other('Shahana Parvin', 'Talent Partner', 'Dhaka', 7), 'Yes, we can discuss that. Please send your CV.', 2 * DAY - 3 * HOUR)
			]),
		post(mine('p-work'), 'milestone', 2 * DAY + 6 * HOUR, 48,
			'Our riders crossed 10,000 deliveries in Banani and Gulshan this month. Same-day delivery for small shops is finally working. Thank you to every rider who came out in the rain.',
			[
				c(from('Tahmid Rahman'), 'Huge milestone, Rafiq. Congratulations to the team.', 2 * DAY + 4 * HOUR),
				c(from('Sabbir Ahmed'), 'Rain riders are the real heroes.', 2 * DAY + 2 * HOUR)
			]),
		post(from('Ishrat Jahan'), 'milestone', 3 * DAY, 35,
			'Passed my PhD defence at Shahjalal University today. Three years of field work on river erosion in Sunamganj. Thank you to my supervisor, my students, and the families who shared their stories with me.'),
		post(mine('p-photo'), 'open', 3 * DAY + 5 * HOUR, 21,
			'Taking portrait and small-business photo bookings in Dhaka for the winter. Old Dhaka photo walks every Friday morning too. Message me for dates.'),
		post(from('Emon Khan'), 'role', 4 * DAY, 52,
			'Joined bKash as Marketing Lead for merchant growth. Looking forward to working with small shop owners across the country. If you run a shop and have ideas, my inbox is open.',
			[c(from('Mahfuz Alam'), 'Great move, Emon.', 4 * DAY - HOUR)]),
		post(from('Moumita Roy'), 'promotion', 5 * DAY, 23,
			'Made partner at our dental clinic in Rangpur. Grateful to Dr. Alam for the opportunity and to our patients for their trust.'),
		post(from('Rafsan Jani'), 'open', 6 * DAY, 15,
			'Final-year CSE student at North South University looking for a three-month software internship from July. I have built two Flutter apps and a small Svelte site. Happy to work on anything and learn fast.',
			[
				c(from('Jannatul Ferdous'), 'Send me your portfolio, we may have something.', 6 * DAY - 2 * HOUR),
				c(from('Rafsan Jani'), 'Thank you! Sending now.', 6 * DAY - 3 * HOUR),
				c(from('Nafis Ahmed'), 'Good luck Rafsan!', 5 * DAY)
			]),
		post(other('Farhan Siddique', 'Software Engineer', 'Sylhet', 14), 'milestone', 7 * DAY, 26,
			'Got my AWS Solutions Architect certification after four months of evening study. Happy to share my notes with anyone preparing for it.'),
		post(other('Nasrin Sultana', 'School Principal', 'Barishal', 8), 'hiring', 7 * DAY + 5 * HOUR, 12,
			'Our school in Barishal is hiring a mathematics teacher and a science lab assistant for the new session. Training is provided. Please share with anyone who loves teaching.'),
		post(mine('p-work'), 'hiring', 7 * DAY + 9 * HOUR, 33,
			'Hiring two operations leads for our last-mile team in Dhaka. You know the city, you like solving problems before breakfast, and you can manage 20 riders. Message me.'),
		post(from('Golam Mostafa'), 'milestone', 8 * DAY, 44,
			'The Gomti bridge project in Cumilla is complete, two months ahead of schedule and with zero site injuries. Proud of every engineer and worker on the team.'),
		post(other('Tanvir Hossain', 'Recruiter', 'Chattogram', 12), 'hiring', 10 * DAY, 19,
			'Port logistics company in Chattogram hiring: 3 operations executives, 1 HR officer. Fresh graduates welcome for the executive roles. Apply by the end of the month.')
	].map(withArt);
}

export const feed = $state({ posts: seed(Date.now()) });

export function toggleLike(p: Post) {
	p.liked = !p.liked;
	p.likes += p.liked ? 1 : -1;
}

export function addComment(p: Post, text: string) {
	p.comments.push({ id: id('m'), author: me(), text, at: Date.now() });
}

export function addPost(type: PostType, text: string, look?: string, title?: string, author: Person = me()) {
	feed.posts.unshift({ id: id('p'), author, type, look, title, text, at: Date.now(), likes: 0, liked: false, comments: [] });
}

// "2h ago" / "২ ঘণ্টা আগে"; under a minute is "just now" (caller passes that label)
export function ago(at: number, lang: 'en' | 'bn', justNow: string) {
	const s = (Date.now() - at) / 1000;
	if (s < 60) return justNow;
	const fmt = new Intl.RelativeTimeFormat(lang === 'bn' ? 'bn-BD' : 'en', { style: 'narrow' });
	const [n, unit]: [number, Intl.RelativeTimeFormatUnit] =
		s < 3600 ? [s / 60, 'minute'] : s < 86400 ? [s / 3600, 'hour'] : s < 604800 ? [s / 86400, 'day'] : [s / 604800, 'week'];
	return fmt.format(-Math.floor(n), unit);
}

// ponytail: mock public link until posts have public pages
export const postUrl = (postId: string) => `https://neos-vcard.vercel.app/p/${postId}`;
