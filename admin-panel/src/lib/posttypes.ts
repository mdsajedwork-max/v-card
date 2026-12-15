// Post types on plain data, so scripts/check-feed-admin.ts can test them in Node.
// The seed copies the app's table (neos-vcard-app/src/lib/post-art/index.ts): each type's icon (a Hugeicons
// name; the page maps names to icons), three recommended motions and their palettes.
export const MOTIONS = ['burst', 'orbit', 'rise', 'draw', 'confetti', 'signal'] as const;
export type Motion = (typeof MOTIONS)[number];
export type Palette = { bg: string; title: string; a: string; b: string };

// Art colours from the app (not UI tokens)
export const PALETTES: Record<string, Palette> = {
	sunrise: { bg: '#FFF1E3', title: '#B4471B', a: '#F3924D', b: '#4A3B66' },
	indigo: { bg: '#EAF0FF', title: '#2B3A8C', a: '#FFC857', b: '#3E56C4' },
	sky: { bg: '#E6F6FF', title: '#0B5A86', a: '#FF7A59', b: '#3E8CC0' },
	gold: { bg: '#FFF8E1', title: '#8A5A00', a: '#E8A317', b: '#2D3E79' },
	night: { bg: '#1F2A55', title: '#FFD166', a: '#FF7A3D', b: '#8EA4FF' },
	honey: { bg: '#FFF4D6', title: '#7A4E00', a: '#F2B705', b: '#355CDE' },
	teal: { bg: '#E3F7F4', title: '#0E6B62', a: '#FF6F61', b: '#20A39E' },
	coral: { bg: '#FFE9E4', title: '#B23A2B', a: '#FF6F61', b: '#2B9E96' },
	mint: { bg: '#E8F5F3', title: '#155E57', a: '#F59E8B', b: '#1F7A71' },
	green: { bg: '#EAF7EC', title: '#1E6B35', a: '#3DBE6A', b: '#2F4858' },
	lime: { bg: '#E9FBEF', title: '#17703A', a: '#34C46B', b: '#1F4E3D' },
	olive: { bg: '#F1F8E9', title: '#3D6B12', a: '#7CC242', b: '#5B4636' },
	pink: { bg: '#FFF0F6', title: '#A3175C', a: '#FF4F8B', b: '#4C6FFF' },
	amber: { bg: '#FFF7E0', title: '#8C5A00', a: '#F5B301', b: '#7A3FE4' },
	violet: { bg: '#F3EDFF', title: '#5B2BB5', a: '#FF5C8A', b: '#3FB6F5' }
};

export type PostTypeDef = { id: string; en: string; bn: string; icon: string; motions: [Motion, Motion, Motion]; palettes: string[]; origin: 'app' | 'new' };

const row = (id: string, en: string, bn: string, icon: string, rec: [Motion, string][]): PostTypeDef => ({
	id,
	en,
	bn,
	icon,
	motions: rec.map(([m]) => m) as [Motion, Motion, Motion],
	palettes: rec.map(([, p]) => p),
	origin: 'app'
});

export const TYPE_SEED: PostTypeDef[] = [
	row('role', 'New role', 'নতুন পদ', 'Door01Icon', [['rise', 'sunrise'], ['draw', 'indigo'], ['orbit', 'sky']]),
	row('promotion', 'Promotion', 'পদোন্নতি', 'ChartIncreaseIcon', [['rise', 'gold'], ['burst', 'night'], ['signal', 'honey']]),
	row('hiring', 'Hiring', 'নিয়োগ চলছে', 'Megaphone01Icon', [['orbit', 'teal'], ['signal', 'coral'], ['draw', 'mint']]),
	row('open', 'Open to work', 'কাজ খুঁজছি', 'Compass01Icon', [['orbit', 'green'], ['signal', 'lime'], ['rise', 'olive']]),
	row('milestone', 'Milestone', 'মাইলফলক', 'Flag02Icon', [['confetti', 'pink'], ['burst', 'amber'], ['rise', 'violet']]),
	row('anniversary', 'Work anniversary', 'কাজের বর্ষপূর্তি', 'BirthdayCakeIcon', [['confetti', 'sunrise'], ['rise', 'pink'], ['signal', 'violet']]),
	row('certification', 'New certification', 'নতুন সার্টিফিকেশন', 'Certificate01Icon', [['draw', 'indigo'], ['burst', 'gold'], ['signal', 'teal']]),
	row('graduation', 'Graduated', 'গ্র্যাজুয়েশন', 'Mortarboard01Icon', [['confetti', 'violet'], ['burst', 'night'], ['rise', 'sky']]),
	row('course', 'Finished a course', 'কোর্স শেষ', 'BookOpen01Icon', [['draw', 'green'], ['rise', 'sky'], ['orbit', 'gold']]),
	row('award', 'Award or recognition', 'পুরস্কার বা স্বীকৃতি', 'Medal01Icon', [['burst', 'amber'], ['confetti', 'night'], ['signal', 'honey']]),
	row('launch', 'Product launch', 'পণ্য চালু', 'Rocket01Icon', [['rise', 'night'], ['burst', 'coral'], ['orbit', 'sky']]),
	row('business', 'Started a business', 'ব্যবসা শুরু', 'Store01Icon', [['draw', 'teal'], ['rise', 'sunrise'], ['burst', 'gold']]),
	row('funding', 'Raised funding', 'বিনিয়োগ পেয়েছি', 'MoneyBag01Icon', [['rise', 'lime'], ['burst', 'gold'], ['orbit', 'night']]),
	row('partnership', 'New partnership', 'নতুন অংশীদারিত্ব', 'HandshakeIcon', [['orbit', 'indigo'], ['draw', 'mint'], ['signal', 'coral']]),
	row('project', 'Project completed', 'প্রজেক্ট শেষ', 'TaskDone01Icon', [['draw', 'green'], ['burst', 'teal'], ['confetti', 'amber']]),
	row('event', 'Hosting an event', 'ইভেন্ট আয়োজন', 'Calendar03Icon', [['confetti', 'coral'], ['signal', 'violet'], ['orbit', 'sunrise']]),
	row('speaking', 'Speaking at an event', 'ইভেন্টে বক্তা', 'Mic01Icon', [['signal', 'night'], ['draw', 'sunrise'], ['orbit', 'indigo']]),
	row('attending', 'Attending an event', 'ইভেন্টে যাচ্ছি', 'Ticket01Icon', [['orbit', 'sky'], ['confetti', 'lime'], ['rise', 'pink']]),
	row('publication', 'Published an article', 'লেখা প্রকাশ', 'Note01Icon', [['draw', 'olive'], ['rise', 'indigo'], ['signal', 'gold']]),
	row('freelance', 'Available for freelance', 'ফ্রিল্যান্সে আছি', 'LaptopIcon', [['orbit', 'teal'], ['draw', 'sunrise'], ['rise', 'night']]),
	row('internship', 'Looking for an internship', 'ইন্টার্নশিপ খুঁজছি', 'Backpack01Icon', [['rise', 'sky'], ['draw', 'lime'], ['orbit', 'amber']]),
	row('volunteer', 'Volunteering', 'স্বেচ্ছাসেবা', 'HeartCheckIcon', [['signal', 'pink'], ['rise', 'coral'], ['confetti', 'green']]),
	row('relocation', 'Moved to a new city', 'নতুন শহরে', 'MapsLocation01Icon', [['orbit', 'sky'], ['draw', 'olive'], ['rise', 'sunrise']]),
	row('advice', 'Asking for advice', 'পরামর্শ চাই', 'BubbleChatQuestionIcon', [['signal', 'indigo'], ['orbit', 'mint'], ['draw', 'honey']]),
	row('recommend', 'Recommending someone', 'কাউকে সুপারিশ', 'ThumbsUpIcon', [['burst', 'teal'], ['signal', 'gold'], ['confetti', 'violet']]),
	row('tip', 'Sharing a tip', 'একটি টিপস', 'Idea01Icon', [['burst', 'honey'], ['draw', 'night'], ['signal', 'lime']]),
	row('thanks', 'Saying thank you', 'ধন্যবাদ জানানো', 'FavouriteIcon', [['confetti', 'pink'], ['rise', 'sunrise'], ['burst', 'coral']]),
	row('news', 'Company news', 'কোম্পানির খবর', 'News01Icon', [['signal', 'coral'], ['draw', 'indigo'], ['orbit', 'green']])
];
export const ICON_NAMES = TYPE_SEED.map((t) => t.icon); // the app's icons, suggested first in the picker
const isIconName = (s: string) => /^[A-Z][A-Za-z0-9]*Icon$/.test(s);
export const DEFAULT_MOVE = 'news';

// Errors per field; names must be filled and not used by another type (either language)
export function validateType(t: Pick<PostTypeDef, 'id' | 'en' | 'bn' | 'icon' | 'motions'>, all: PostTypeDef[]) {
	const e: Partial<Record<'en' | 'bn' | 'icon' | 'motions', 'required' | 'taken' | 'three'>> = {};
	const others = all.filter((x) => x.id !== t.id);
	for (const l of ['en', 'bn'] as const) {
		if (!t[l].trim()) e[l] = 'required';
		else if (others.some((x) => x[l].trim().toLowerCase() === t[l].trim().toLowerCase())) e[l] = 'taken';
	}
	if (!isIconName(t.icon)) e.icon = 'required'; // any Hugeicons free icon
	if (t.motions.length !== 3 || new Set(t.motions).size !== 3 || t.motions.some((m) => !MOTIONS.includes(m))) e.motions = 'three';
	return e;
}

// Removing a type: its posts move to `to`; the last type cannot go and a type cannot move into itself
export function deleteType(types: PostTypeDef[], moved: Record<string, string>, id: string, to: string) {
	if (types.length <= 1 || id === to || !types.some((t) => t.id === to)) return null;
	const next = { ...moved, [id]: to };
	for (const [k, v] of Object.entries(next)) if (v === id) next[k] = to; // earlier moves into it follow
	return { types: types.filter((t) => t.id !== id), moved: next };
}
// The type a post shows as, after moves
export const resolveType = (id: string, moved: Record<string, string>) => {
	let t = id;
	for (let i = 0; i < 50 && moved[t]; i++) t = moved[t];
	return t;
};
