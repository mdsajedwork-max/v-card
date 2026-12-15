// What V Card sells, copied from neos-vcard-app/src/lib/products.ts: id, type and the finish or colour
// that names it (an i18n key suffix), with taka prices.
// ponytail: sample prices; the business has not confirmed any yet.
export type ProductType = 'card' | 'tag' | 'keychain';
export type Product = { id: string; type: ProductType; name: string };

export const TYPES: ProductType[] = ['card', 'tag', 'keychain'];

export const catalogue: Product[] = [
	{ id: 'card-matte', type: 'card', name: 'matte' },
	{ id: 'card-ember', type: 'card', name: 'ember' },
	{ id: 'card-peach', type: 'card', name: 'peach' },
	{ id: 'card-sun', type: 'card', name: 'sun' },
	{ id: 'card-umber', type: 'card', name: 'umber' },
	{ id: 'tag-white', type: 'tag', name: 'white' },
	{ id: 'tag-black', type: 'tag', name: 'black' },
	{ id: 'key-black', type: 'keychain', name: 'black' },
	{ id: 'key-ember', type: 'keychain', name: 'ember' }
];

export const PRICES: Record<string, number> = {
	'card-matte': 1200,
	'card-ember': 2500,
	'card-peach': 1200,
	'card-sun': 2500,
	'card-umber': 1800,
	'tag-white': 450,
	'tag-black': 450,
	'key-black': 650,
	'key-ember': 650
};
