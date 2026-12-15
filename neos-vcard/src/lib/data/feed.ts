import { variants } from './cards.js';

// V Feed sample data (placeholders). People are the card holders used across the page.
const person = (name: string) => variants.find((v) => v.name === name)!;
export const initials = (name: string) =>
	name
		.split(' ')
		.map((w) => w[0])
		.join('');

// Connection nodes around the phone. Desktop positions are % of the network box (phone in the middle).
export const nodes = [
	{ ...person('Farzana Akter'), x: 10, y: 16 },
	{ ...person('Tahmid Rahman'), x: 4, y: 50 },
	{ ...person('Arif Hossain'), x: 12, y: 84 },
	{ ...person('Nusrat Jahan'), x: 90, y: 28 },
	{ ...person('Sabbir Ahmed'), x: 93, y: 74 }
];

// Updates in delivery order; `node` indexes `nodes`, text comes from i18n `feed_posts` (same order).
export const posts = [{ node: 0 }, { node: 2 }, { node: 3 }];
