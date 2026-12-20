// Profile sections: background a profile carries (experience, education, skills...), one of each, always
// in SECTION_KEYS order. Entry sections reuse the CV's Entry shape so a new CV copies them as they are
// (cv-prefill.ts). Plain module so scripts/check-cv.ts can test it in Node.
import type { Entry } from './cv-prefill.ts';

export type SectionKey = 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'awards' | 'publications' | 'volunteer' | 'references';
export const SECTION_KEYS: SectionKey[] = ['experience', 'education', 'skills', 'projects', 'certifications', 'awards', 'publications', 'volunteer', 'references'];

export type Visibility = 'public' | 'hidden';
// entries for entry sections, items for item sections; the other stays empty
export type ProfileSection = { vis: Visibility; entries: Entry[]; items: string[] };
export type Sections = Partial<Record<SectionKey, ProfileSection>>;

// Entry sections: i18n label key for each field shown (title always), which dates, whether `place` is a link
type EntryDef = { kind: 'entries'; title: string; org: string; place?: string; link?: boolean; dates: 'range' | 'single' | 'none'; text: boolean };
type ItemDef = { kind: 'items' };
export const SECTION_DEFS: Record<SectionKey, EntryDef | ItemDef> = {
	experience: { kind: 'entries', title: 'sf_role', org: 'sf_company', place: 'sf_place', dates: 'range', text: true },
	education: { kind: 'entries', title: 'sf_degree', org: 'sf_institution', place: 'sf_result', dates: 'range', text: false },
	skills: { kind: 'items' },
	projects: { kind: 'entries', title: 'sf_name', org: 'sf_role_client', place: 'sf_link', link: true, dates: 'range', text: true },
	certifications: { kind: 'items' },
	awards: { kind: 'items' },
	publications: { kind: 'entries', title: 'sf_title', org: 'sf_publisher', place: 'sf_link', link: true, dates: 'single', text: true },
	volunteer: { kind: 'entries', title: 'sf_role', org: 'sf_organisation', place: 'sf_place', dates: 'range', text: true },
	references: { kind: 'entries', title: 'sf_ref_name', org: 'sf_position', place: 'sf_contact', dates: 'none', text: false }
};

// References hold other people's details, so they start Hidden
export const blankSection = (key: SectionKey): ProfileSection => ({ vis: key === 'references' ? 'hidden' : 'public', entries: [], items: [] });

const filled = (e: Entry) => [e.title, e.org, e.place, e.start, e.end, e.text].some((v) => v.trim());

// Tidy a section for saving: trim, drop blank items and fully blank entries. errors: ids of entries with
// content but no title (saving is blocked). section null: nothing left, so the profile drops the section.
export function clean(key: SectionKey, s: ProfileSection): { section: ProfileSection | null; errors: string[] } {
	const entries = s.entries
		.map((e) => ({ ...e, title: e.title.trim(), org: e.org.trim(), place: e.place.trim(), text: e.text.trim() }))
		.filter(filled);
	const items = s.items.map((i) => i.trim()).filter(Boolean);
	const errors = entries.filter((e) => !e.title).map((e) => e.id);
	const empty = SECTION_DEFS[key].kind === 'entries' ? !entries.length : !items.length;
	return { section: empty ? null : { vis: s.vis, entries, items }, errors };
}

// Sections a visitor sees, in order
export const publicSections = (sections: Sections) =>
	SECTION_KEYS.flatMap((k) => {
		const s = sections[k];
		return s && s.vis === 'public' && (s.entries.length || s.items.length) ? [[k, s] as const] : [];
	});
