// Everything V Card sells (cards, NFC tags, keychains; new types are added here). What the user owns
// is in gear.svelte.ts. Names come from i18n by finish, texture, type and colour.
// ponytail: mock catalogue, holder and ownership, replace with the shop and account APIs.
import type { Finish, Texture } from '#lib/NfcCard.svelte';

export type ProductType = 'card' | 'tag' | 'keychain';
export type Colour = 'white' | 'black' | 'ember';
export type Product =
	| { id: string; type: 'card'; finish: Finish; texture: Texture }
	| { id: string; type: 'tag' | 'keychain'; colour: Colour };

// ponytail: sample prices in taka so the cart and checkout add up; the business has not confirmed any yet
const PRICES: Record<string, number> = { 'card-matte': 1200, 'card-ember': 2500, 'card-peach': 1200, 'card-sun': 2500, 'card-umber': 1800, 'tag-white': 450, 'tag-black': 450, 'key-black': 650, 'key-ember': 650 };
export const priceOf = (p: Product) => PRICES[p.id];

// Cards first in the landing page's design order, then tags, then keychains
export const catalogue: Product[] = [
	{ id: 'card-matte', type: 'card', finish: 'matte', texture: 'pvc' },
	{ id: 'card-ember', type: 'card', finish: 'ember', texture: 'metal' },
	{ id: 'card-peach', type: 'card', finish: 'peach', texture: 'pvc' },
	{ id: 'card-sun', type: 'card', finish: 'sun', texture: 'metal' },
	{ id: 'card-umber', type: 'card', finish: 'umber', texture: 'bamboo' },
	{ id: 'tag-white', type: 'tag', colour: 'white' },
	{ id: 'tag-black', type: 'tag', colour: 'black' },
	{ id: 'key-black', type: 'keychain', colour: 'black' },
	{ id: 'key-ember', type: 'keychain', colour: 'ember' }
];

// Filter chips come from the data, in catalogue order
export const types = [...new Set(catalogue.map((p) => p.type))];

export const byId = (id: string) => catalogue.find((p) => p.id === id)!;

// Cards order on the landing page (it will open on this card once it reads ?card=); other types
// have nowhere to order yet
export const orderUrl = (p: Product) => (p.type === 'card' ? `https://neos-vcard.vercel.app/?card=${p.finish}#cards` : null);

export const holder = {
	name: 'Rafiq Islam',
	role: 'Founder · Dhaka',
	face: 9, // avatar index into profiles.svg
};
