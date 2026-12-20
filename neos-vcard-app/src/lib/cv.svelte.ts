// The user's CVs, one per profile (by profile id). Creating one fills it from the profile and the career
// posts made as that profile; after that it is edited directly (components change the CV object, which
// is state) and never re-pulled. Removing a section can be undone once.
// ponytail: mock CVs that reset on reload, replace with the account API when there is a backend.
import { kindLabel } from '#lib/ProfileView.svelte';
import { prefill, retemplate, type Cv, type Section } from '#lib/cv-prefill.js';
import type { TemplateId } from '#lib/cv-templates.js';
import { feed } from '#lib/feed.svelte.js';
import { href, short } from '#lib/links.js';
import { addressLine, type Mine } from '#lib/profile.svelte.js';

export const cvs = $state<Record<string, Cv>>({});

// What a new CV would be for this profile in this template (the picker shows these; nothing is stored)
export function draftCv(p: Mine, template: TemplateId) {
	const links = p.links.filter((l) => l.value.trim()).map((l) => ({ label: kindLabel(l.kind, l.label), url: short(href(l.kind, l.value)) }));
	const posts = feed.posts.filter((x) => x.author.profileId === p.id);
	return prefill({ name: p.name, occupation: p.occupation, bio: p.bio, phone: p.phone, email: p.email, address: addressLine(p), links }, posts, template, p.sections);
}

export const createCv = (p: Mine, template: TemplateId) => (cvs[p.id] = draftCv(p, template));

export const deleteCv = (profileId: string) => delete cvs[profileId];
export const setTemplate = (cv: Cv, template: TemplateId) => retemplate(cv, template);

// Remove a section, keeping it for one Undo
export const undo = $state<{ cv: Cv | null; section: Section | null; at: number }>({ cv: null, section: null, at: 0 });
export function removeSection(cv: Cv, i: number) {
	const [section] = cv.sections.splice(i, 1);
	Object.assign(undo, { cv, section, at: i });
}
export function undoRemove() {
	if (undo.cv && undo.section) undo.cv.sections.splice(undo.at, 0, undo.section);
	Object.assign(undo, { cv: null, section: null });
}

export function moveSection(cv: Cv, i: number, by: -1 | 1) {
	const j = i + by;
	if (j < 0 || j >= cv.sections.length) return;
	[cv.sections[i], cv.sections[j]] = [cv.sections[j], cv.sections[i]];
}
