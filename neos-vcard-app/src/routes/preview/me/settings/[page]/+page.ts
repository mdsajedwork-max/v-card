import { error } from '@sveltejs/kit';
import { PAGES, type Page } from '#lib/settings.svelte.js';

// Every Settings row that has no screen yet gets a prerendered placeholder (Password has its own page)
export const entries = () => PAGES.filter((page) => page !== 'password').map((page) => ({ page }));

export const load = ({ params }) => {
	if (!(PAGES as readonly string[]).includes(params.page)) error(404);
	return { page: params.page as Page };
};
