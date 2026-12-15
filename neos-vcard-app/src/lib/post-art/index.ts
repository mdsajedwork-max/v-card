// Post art, built from a kit: a look is the post type's picture (a line-art icon) + a motif (how it
// moves, kit.ts) + a palette (bg: card background, title: the post title on it, a and b: accents).
// Every type offers all six motifs; its three recommended ones come first in the picker. The 15
// hand-drawn looks the app started with map to their kit replacements (OLD), so old posts still show art.
// Adding a type: one row in TYPES. Adding a motif: kit.ts, MOTIFS and its name in i18n (look_<motif>).
import {
	Backpack01Icon,
	BirthdayCakeIcon,
	BookOpen01Icon,
	BubbleChatQuestionIcon,
	Calendar03Icon,
	Certificate01Icon,
	ChartIncreaseIcon,
	Compass01Icon,
	Door01Icon,
	FavouriteIcon,
	Flag02Icon,
	HandshakeIcon,
	HeartCheckIcon,
	Idea01Icon,
	LaptopIcon,
	MapsLocation01Icon,
	Medal01Icon,
	Megaphone01Icon,
	Mic01Icon,
	MoneyBag01Icon,
	Mortarboard01Icon,
	News01Icon,
	Note01Icon,
	Rocket01Icon,
	Store01Icon,
	TaskDone01Icon,
	ThumbsUpIcon,
	Ticket01Icon
} from '@hugeicons/core-free-icons';
import type { PostType } from '#lib/feed.svelte.js';

export type Motif = 'burst' | 'orbit' | 'rise' | 'draw' | 'confetti' | 'signal';
export const MOTIFS: Motif[] = ['burst', 'orbit', 'rise', 'draw', 'confetti', 'signal'];
export type Palette = { bg: string; title: string; a: string; b: string };
export type Picture = typeof Door01Icon;
export type Look = { id: string; type: PostType; motif: Motif; palette: Palette; picture: Picture };

// Art colours, not UI tokens: each look carries its own (titles meet 4.5:1 on their bg)
const P = {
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
} satisfies Record<string, Palette>;
type Pal = keyof typeof P;

// type: its picture, its three recommended motifs and their palettes (the other motifs reuse them)
const TYPES: [PostType, Picture, [Motif, Pal][]][] = [
	['role', Door01Icon, [['rise', 'sunrise'], ['draw', 'indigo'], ['orbit', 'sky']]],
	['promotion', ChartIncreaseIcon, [['rise', 'gold'], ['burst', 'night'], ['signal', 'honey']]],
	['hiring', Megaphone01Icon, [['orbit', 'teal'], ['signal', 'coral'], ['draw', 'mint']]],
	['open', Compass01Icon, [['orbit', 'green'], ['signal', 'lime'], ['rise', 'olive']]],
	['milestone', Flag02Icon, [['confetti', 'pink'], ['burst', 'amber'], ['rise', 'violet']]],
	['anniversary', BirthdayCakeIcon, [['confetti', 'sunrise'], ['rise', 'pink'], ['signal', 'violet']]],
	['certification', Certificate01Icon, [['draw', 'indigo'], ['burst', 'gold'], ['signal', 'teal']]],
	['graduation', Mortarboard01Icon, [['confetti', 'violet'], ['burst', 'night'], ['rise', 'sky']]],
	['course', BookOpen01Icon, [['draw', 'green'], ['rise', 'sky'], ['orbit', 'gold']]],
	['award', Medal01Icon, [['burst', 'amber'], ['confetti', 'night'], ['signal', 'honey']]],
	['launch', Rocket01Icon, [['rise', 'night'], ['burst', 'coral'], ['orbit', 'sky']]],
	['business', Store01Icon, [['draw', 'teal'], ['rise', 'sunrise'], ['burst', 'gold']]],
	['funding', MoneyBag01Icon, [['rise', 'lime'], ['burst', 'gold'], ['orbit', 'night']]],
	['partnership', HandshakeIcon, [['orbit', 'indigo'], ['draw', 'mint'], ['signal', 'coral']]],
	['project', TaskDone01Icon, [['draw', 'green'], ['burst', 'teal'], ['confetti', 'amber']]],
	['event', Calendar03Icon, [['confetti', 'coral'], ['signal', 'violet'], ['orbit', 'sunrise']]],
	['speaking', Mic01Icon, [['signal', 'night'], ['draw', 'sunrise'], ['orbit', 'indigo']]],
	['attending', Ticket01Icon, [['orbit', 'sky'], ['confetti', 'lime'], ['rise', 'pink']]],
	['publication', Note01Icon, [['draw', 'olive'], ['rise', 'indigo'], ['signal', 'gold']]],
	['freelance', LaptopIcon, [['orbit', 'teal'], ['draw', 'sunrise'], ['rise', 'night']]],
	['internship', Backpack01Icon, [['rise', 'sky'], ['draw', 'lime'], ['orbit', 'amber']]],
	['volunteer', HeartCheckIcon, [['signal', 'pink'], ['rise', 'coral'], ['confetti', 'green']]],
	['relocation', MapsLocation01Icon, [['orbit', 'sky'], ['draw', 'olive'], ['rise', 'sunrise']]],
	['advice', BubbleChatQuestionIcon, [['signal', 'indigo'], ['orbit', 'mint'], ['draw', 'honey']]],
	['recommend', ThumbsUpIcon, [['burst', 'teal'], ['signal', 'gold'], ['confetti', 'violet']]],
	['tip', Idea01Icon, [['burst', 'honey'], ['draw', 'night'], ['signal', 'lime']]],
	['thanks', FavouriteIcon, [['confetti', 'pink'], ['rise', 'sunrise'], ['burst', 'coral']]],
	['news', News01Icon, [['signal', 'coral'], ['draw', 'indigo'], ['orbit', 'green']]]
];

// Recommended three first, then the remaining motifs, each with the type's palettes in turn
export const LOOKS: Look[] = TYPES.flatMap(([type, picture, rec]) => {
	const rest = MOTIFS.filter((m) => !rec.some(([r]) => r === m));
	const ordered: [Motif, Pal][] = [...rec, ...rest.map((m, i): [Motif, Pal] => [m, rec[i % rec.length][1]])];
	return ordered.map(([motif, pal]) => ({ id: `${type}-${motif}`, type, motif, palette: P[pal], picture }));
});
export const RECOMMENDED = 3;

// The original hand-drawn looks, by the kit look that replaced each (same type and palette)
export const OLD: Record<string, string> = {
	'role-sunrise': 'role-rise',
	'role-door': 'role-draw',
	'role-plane': 'role-orbit',
	'promo-steps': 'promotion-rise',
	'promo-rocket': 'promotion-burst',
	'promo-star': 'promotion-signal',
	'hiring-orbit': 'hiring-orbit',
	'hiring-megaphone': 'hiring-signal',
	'hiring-chair': 'hiring-draw',
	'open-compass': 'open-orbit',
	'open-signal': 'open-signal',
	'open-path': 'open-rise',
	'milestone-confetti': 'milestone-confetti',
	'milestone-trophy': 'milestone-burst',
	'milestone-balloons': 'milestone-rise'
};

export const looksFor = (type: PostType) => LOOKS.filter((l) => l.type === type);
export const lookOf = (id: string) => LOOKS.find((l) => l.id === (OLD[id] ?? id));
