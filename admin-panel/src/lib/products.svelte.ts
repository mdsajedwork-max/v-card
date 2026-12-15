// The Products catalogue and where products appear (rules in products.ts), held in this page only.
// The Gear shop holds product ids, so an edit shows there too; retiring or deleting drops a product from it.
// ponytail: in-memory mock, reset on reload; swap for a catalogue API when there is a backend.
import { i18n, t, type Key } from '#lib/i18n.svelte.js';
import { blank, withoutProduct, SEED, SEED_SHOP, type Product, type Type } from './products.ts';

export const catalog = $state({
	products: structuredClone(SEED) as Product[],
	shop: structuredClone(SEED_SHOP)
});

export const byId = (id: string) => catalog.products.find((p) => p.id === id);
export const active = (type?: Type) => catalog.products.filter((p) => p.status === 'active' && (!type || p.type === type));

// Name and material in the panel's language, falling back to English
export const nameOf = (p: Product) => p.text[i18n.lang].name || p.text.en.name;
export const materialOf = (p: Product) => p.text[i18n.lang].material || p.text.en.material;
export const typeName = (p: Product) => t(`type_${p.type}` as Key);

let n = 0;
export const draft = (type: Type) => blank(type, `new-${Date.now().toString(36)}-${++n}`);

function dropEverywhere(id: string) {
	catalog.shop = withoutProduct(catalog.shop, id);
}

// Save an edited or new product; a new active product joins the end of the Shop
export function save(p: Product) {
	const i = catalog.products.findIndex((x) => x.id === p.id);
	if (i >= 0) catalog.products[i] = p;
	else {
		catalog.products.push(p);
		catalog.shop.push({ id: p.id, on: true });
	}
}

export function retire(id: string) {
	const p = byId(id);
	if (!p) return;
	p.status = 'retired';
	dropEverywhere(id);
}

export function restore(id: string) {
	const p = byId(id);
	if (p) p.status = 'active';
}

// Only products added in this page can be deleted
export function remove(id: string) {
	const p = byId(id);
	if (!p || p.origin !== 'new') return;
	catalog.products = catalog.products.filter((x) => x.id !== id);
	dropEverywhere(id);
}
