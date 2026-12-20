import { redirect } from '@sveltejs/kit';
import { SECTION_KEYS, type SectionKey } from '#lib/profile-sections.js';

export const entries = () => SECTION_KEYS.map((key) => ({ key }));

// An unknown section goes back to Me
export const load = ({ params }) => {
	if (!SECTION_KEYS.includes(params.key as SectionKey)) redirect(307, '/preview/me');
	return { key: params.key as SectionKey };
};
export const prerender = true;
