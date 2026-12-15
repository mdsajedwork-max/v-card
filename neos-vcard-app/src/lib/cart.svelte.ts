// The shop cart: product ids and how many of each.
// ponytail: mock cart that resets on reload, replace with the shop API when there is a backend.
import { i18n } from '#lib/i18n.svelte.js';
import { byId, priceOf } from '#lib/products.js';

export const cart = $state<{ items: { id: string; qty: number }[] }>({ items: [] });

export const cartCount = () => cart.items.reduce((n, i) => n + i.qty, 0);
export const inCart = (id: string) => cart.items.some((i) => i.id === id);

export function addToCart(id: string) {
	const item = cart.items.find((i) => i.id === id);
	if (item) item.qty++;
	else cart.items.push({ id, qty: 1 });
}
// To 0 removes it
export function setQty(id: string, qty: number) {
	const i = cart.items.findIndex((x) => x.id === id);
	if (i < 0) return;
	if (qty <= 0) cart.items.splice(i, 1);
	else cart.items[i].qty = qty;
}

// Money in taka, with Bangla digits in Bangla
export const taka = (n: number) => '৳' + n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en-IN');
export const subtotal = () => cart.items.reduce((n, i) => n + priceOf(byId(i.id)) * i.qty, 0);
// ponytail: sample delivery charges, inside and outside Dhaka
export const DELIVERY = { dhaka: 60, outside: 120 } as const;
