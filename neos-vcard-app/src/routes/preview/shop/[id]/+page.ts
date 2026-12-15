import { catalogue } from '#lib/products.js';

// One page per product; prerendered for the whole catalogue
export const entries = () => catalogue.map((p) => ({ id: p.id }));

export const load = ({ params }) => ({ id: params.id });
