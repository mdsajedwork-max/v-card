import type { Finish, Texture } from '#lib/components/ui/NfcCard.svelte';

// Card variants: each colour is its own material. Text (name, specs) lives in i18n `variants`, same order.
// Sample holders and prices are placeholders until the business confirms them.
export const variants: {
	finish: Finish;
	texture: Texture;
	fanI: number; // position in the hero fan (-2..2)
	name: string;
	meta: string;
	price: string;
}[] = [
	{ finish: 'matte', texture: 'pvc', fanI: 0, name: 'Tahmid Rahman', meta: 'Product Lead · Dhaka', price: '৳___' },
	{ finish: 'ember', texture: 'metal', fanI: 1, name: 'Farzana Akter', meta: 'Doctor · Sylhet', price: '৳___' },
	{ finish: 'peach', texture: 'pvc', fanI: -1, name: 'Arif Hossain', meta: 'Sales Manager · Dhaka', price: '৳___' },
	{ finish: 'sun', texture: 'metal', fanI: 2, name: 'Sabbir Ahmed', meta: 'Founder · Khulna', price: '৳___' },
	{ finish: 'umber', texture: 'bamboo', fanI: -2, name: 'Nusrat Jahan', meta: 'Architect · Chattogram', price: '৳___' }
];

// Each card's colour for buttons that take the card's colour: [fill, text]
export const swatch: Record<Finish, [string, string]> = {
	matte: ['var(--art-matte)', 'var(--art-cream)'],
	ember: ['var(--art-ember)', 'var(--on-brand)'],
	peach: ['var(--art-peach)', 'var(--on-brand)'],
	sun: ['var(--art-sun)', 'var(--on-brand)'],
	umber: ['var(--art-umber)', 'var(--art-cream)']
};
