// Products on plain data, so scripts/check-products.ts can test them in Node: the catalogue model, its seed
// (the nine products from neos-vcard-app's products.ts, with the landing page's wording in both languages
// and the app's sample taka prices), validation with WCAG contrast for card faces, and Gear shop rules.
// The five seed card faces use the landing page's art-* colours; new cards are built from colours too.
export type Type = 'card' | 'tag' | 'keychain';
export type Texture = 'pvc' | 'metal' | 'bamboo';
export type Face = { bg: string; ink: string; logo: 'brand' | 'ink'; texture: Texture };
export type Text = { name: string; material: string; desc: string; specs: [string, string][] };
export type Product = {
	id: string;
	type: Type;
	origin: 'seed' | 'new';
	status: 'active' | 'retired';
	price: number;
	text: { en: Text; bn: Text };
	face?: Face; // cards
	colour?: string; // tags and keychains
	// An uploaded SVG design (data URL) drawn instead of the colours; '' while chosen but not uploaded yet
	design?: string;
};

export const SVG_MAX = 1_000_000; // bytes

export const TYPES: Type[] = ['card', 'tag', 'keychain'];
export const TEXTURES: Texture[] = ['pvc', 'metal', 'bamboo'];
export const BRAND = '#f3924d';
export const MAX_SPECS = 6;
export const PRICE = { min: 1, max: 1_000_000 };

const tx = (name: string, material: string, desc: string, specs: [string, string][]): Text => ({ name, material, desc, specs });
const card = (id: string, price: number, face: Face, en: Text, bn: Text): Product => ({ id, type: 'card', origin: 'seed', status: 'active', price, text: { en, bn }, face });
const item = (id: string, type: Type, price: number, colour: string, en: Text, bn: Text): Product => ({ id, type, origin: 'seed', status: 'active', price, text: { en, bn }, colour });

export const SEED: Product[] = [
	card('card-matte', 1200, { bg: '#151515', ink: '#fff3e8', logo: 'brand', texture: 'pvc' },
		tx('Matte Black', 'Soft-touch matte PVC', 'Our everyday card. Smooth, quiet and built to last.', [['Material', 'Soft-touch PVC'], ['Finish', 'Matte'], ['Thickness', '0.76 mm'], ['Print', 'UV full colour']]),
		tx('ম্যাট ব্ল্যাক', 'সফট-টাচ ম্যাট PVC', 'প্রতিদিনের কার্ড। মসৃণ, শান্ত, টেকসই।', [['ম্যাটেরিয়াল', 'সফট-টাচ PVC'], ['ফিনিশ', 'ম্যাট'], ['পুরুত্ব', '০.৭৬ মিমি'], ['প্রিন্ট', 'UV ফুল কালার']])),
	card('card-ember', 2500, { bg: '#f3924d', ink: '#0a0a0a', logo: 'ink', texture: 'metal' },
		tx('Ember', 'Anodised metal', 'Brushed metal in brand orange. Heavy in the hand.', [['Material', 'Stainless steel'], ['Finish', 'Anodised orange'], ['Weight', '14 g'], ['Print', 'Laser engraved']]),
		tx('এম্বার', 'অ্যানোডাইজড মেটাল', 'ব্র্যান্ড কমলা রঙের ব্রাশড মেটাল। হাতে ভারী অনুভূতি।', [['ম্যাটেরিয়াল', 'স্টেইনলেস স্টিল'], ['ফিনিশ', 'অ্যানোডাইজড কমলা'], ['ওজন', '১৪ গ্রাম'], ['প্রিন্ট', 'লেজার এনগ্রেভড']])),
	card('card-peach', 1200, { bg: '#ffd3ae', ink: '#0a0a0a', logo: 'ink', texture: 'pvc' },
		tx('Peach', 'Recycled PVC', 'Light and soft in tone, made from recycled plastic.', [['Material', 'Recycled PVC'], ['Finish', 'Satin'], ['Thickness', '0.76 mm'], ['Print', 'UV full colour']]),
		tx('পিচ', 'রিসাইকেলড PVC', 'হালকা ও নরম রঙ, রিসাইকেলড প্লাস্টিকে তৈরি।', [['ম্যাটেরিয়াল', 'রিসাইকেলড PVC'], ['ফিনিশ', 'স্যাটিন'], ['পুরুত্ব', '০.৭৬ মিমি'], ['প্রিন্ট', 'UV ফুল কালার']])),
	card('card-sun', 2500, { bg: '#ffc24d', ink: '#0a0a0a', logo: 'ink', texture: 'metal' },
		tx('Sun', 'Gold-finish metal', 'Brushed gold that catches the light every time you tap.', [['Material', 'Stainless steel'], ['Finish', 'Brushed gold'], ['Weight', '14 g'], ['Print', 'Laser engraved']]),
		tx('সান', 'গোল্ড-ফিনিশ মেটাল', 'ব্রাশড গোল্ড, প্রতিটি ট্যাপে আলো ধরে।', [['ম্যাটেরিয়াল', 'স্টেইনলেস স্টিল'], ['ফিনিশ', 'ব্রাশড গোল্ড'], ['ওজন', '১৪ গ্রাম'], ['প্রিন্ট', 'লেজার এনগ্রেভড']])),
	card('card-umber', 1800, { bg: '#5c2a0e', ink: '#fff3e8', logo: 'brand', texture: 'bamboo' },
		tx('Umber', 'Bamboo', 'Natural wood grain. Every card is slightly different.', [['Material', 'Bamboo'], ['Finish', 'Natural oil'], ['Thickness', '1 mm'], ['Print', 'Laser engraved']]),
		tx('আম্বার', 'বাঁশ', 'প্রাকৃতিক কাঠের দানা। প্রতিটি কার্ড একটু আলাদা।', [['ম্যাটেরিয়াল', 'বাঁশ'], ['ফিনিশ', 'প্রাকৃতিক তেল'], ['পুরুত্ব', '১ মিমি'], ['প্রিন্ট', 'লেজার এনগ্রেভড']])),
	item('tag-white', 'tag', 450, '#f6f6f3',
		tx('White tag', 'Round NFC tag', 'Stick it on a desk, a door or a product. One tap opens your profile.', [['Size', '30 mm'], ['Back', 'Adhesive']]),
		tx('সাদা ট্যাগ', 'গোল NFC ট্যাগ', 'ডেস্ক, দরজা বা পণ্যে লাগান। এক ট্যাপে আপনার প্রোফাইল খোলে।', [['মাপ', '৩০ মিমি'], ['পেছন', 'আঠালো']])),
	item('tag-black', 'tag', 450, '#151515',
		tx('Black tag', 'Round NFC tag', 'Stick it on a desk, a door or a product. One tap opens your profile.', [['Size', '30 mm'], ['Back', 'Adhesive']]),
		tx('কালো ট্যাগ', 'গোল NFC ট্যাগ', 'ডেস্ক, দরজা বা পণ্যে লাগান। এক ট্যাপে আপনার প্রোফাইল খোলে।', [['মাপ', '৩০ মিমি'], ['পেছন', 'আঠালো']])),
	item('key-black', 'keychain', 650, '#151515',
		tx('Black keychain', 'NFC keychain', 'Your profile on your keys, ready whenever you are.', [['Material', 'Epoxy and steel ring']]),
		tx('কালো কিচেইন', 'NFC কিচেইন', 'চাবির সাথে আপনার প্রোফাইল, যখন দরকার তখনই।', [['ম্যাটেরিয়াল', 'ইপক্সি ও স্টিল রিং']])),
	item('key-ember', 'keychain', 650, '#f3924d',
		tx('Ember keychain', 'NFC keychain', 'Your profile on your keys, ready whenever you are.', [['Material', 'Epoxy and steel ring']]),
		tx('এম্বার কিচেইন', 'NFC কিচেইন', 'চাবির সাথে আপনার প্রোফাইল, যখন দরকার তখনই।', [['ম্যাটেরিয়াল', 'ইপক্সি ও স্টিল রিং']]))
];

// A fresh product of a type, ready to fill in
export const blank = (type: Type, id: string): Product => ({
	id,
	type,
	origin: 'new',
	status: 'active',
	price: 0,
	text: { en: tx('', '', '', []), bn: tx('', '', '', []) },
	...(type === 'card' ? { face: { bg: '#0b3d5c', ink: '#fff3e8', logo: 'brand', texture: 'pvc' } } : { colour: '#151515' })
});

// ---- Colour ----

export const isHex = (s: string) => /^#[0-9a-f]{6}$/i.test(s);
const lum = (hex: string) => {
	const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
	return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
// WCAG contrast ratio, 1 to 21
export function contrast(a: string, b: string) {
	const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
	return (x + 0.05) / (y + 0.05);
}
export const INK_MIN = 4.5;
export const LOGO_MIN = 3;

// ---- Validation ----

export type Field = 'name_en' | 'name_bn' | 'price' | 'bg' | 'ink' | 'logo' | 'colour' | 'design';
export type Problem = 'required' | 'price' | 'hex' | 'contrast';

// Field errors; empty when the product can be saved
export function validate(p: Product): Partial<Record<Field, Problem>> {
	const e: Partial<Record<Field, Problem>> = {};
	if (!p.text.en.name.trim()) e.name_en = 'required';
	if (!p.text.bn.name.trim()) e.name_bn = 'required';
	if (!Number.isInteger(p.price) || p.price < PRICE.min || p.price > PRICE.max) e.price = 'price';
	// An uploaded design replaces the colours, so their checks do not apply
	if (p.design !== undefined) {
		if (!p.design) e.design = 'required';
		return e;
	}
	if (p.face) {
		if (!isHex(p.face.bg)) e.bg = 'hex';
		if (!isHex(p.face.ink)) e.ink = 'hex';
		if (!e.bg && !e.ink && contrast(p.face.ink, p.face.bg) < INK_MIN) e.ink = 'contrast';
		if (!e.bg && p.face.logo === 'brand' && contrast(BRAND, p.face.bg) < LOGO_MIN) e.logo = 'contrast';
	}
	if (p.colour !== undefined && !isHex(p.colour)) e.colour = 'hex';
	return e;
}

// ---- Placements ----

export function move<T>(list: T[], i: number, dir: -1 | 1): T[] {
	const j = i + dir;
	if (j < 0 || j >= list.length) return list;
	const out = [...list];
	[out[i], out[j]] = [out[j], out[i]];
	return out;
}

// The Gear shop's starting list, as the app has it today
export const SEED_SHOP = SEED.map((p) => ({ id: p.id, on: true }));

// A product leaving the Gear shop (retired or deleted)
export const withoutProduct = (shop: { id: string; on: boolean }[], id: string) => shop.filter((s) => s.id !== id);
