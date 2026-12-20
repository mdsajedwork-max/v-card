// A CV's content and how a new one is filled in from the profile and its career posts (once, when it
// is created), plus switching template without losing anything. Plain module so scripts/check-cv.ts can
// test it in Node.
import { SECTION_DEFS, SECTION_KEYS, type Sections } from './profile-sections.ts';
import { SECTIONS, templateOf, type FieldKey, type Kind, type SectionKey, type TemplateId } from './cv-templates.ts';

export type Field = { id: string; key?: FieldKey; label: string; value: string };
export type Entry = { id: string; title: string; org: string; place: string; start: string; end: string; text: string };
export type Section = { id: string; key?: SectionKey; title: string; kind: Kind; fields: Field[]; text: string; bullets: string[]; entries: Entry[] };
export type Cv = {
	template: TemplateId;
	lang: 'en' | 'bn';
	photo: boolean;
	vis: 'public' | 'hidden';
	name: string;
	headline: string;
	sections: Section[];
};

// What the profile gives the CV (links already resolved to a label and an address)
export type Source = { name: string; occupation: string; bio: string; phone: string; email: string; address: string; links: { label: string; url: string }[] };
export type Post = { type: string; text: string; at: number };

let seq = 0;
export const uid = (p: string) => `${p}${Date.now().toString(36)}${(seq++).toString(36)}`;

export const blankEntry = (): Entry => ({ id: uid('e'), title: '', org: '', place: '', start: '', end: '', text: '' });
export const customField = (label = ''): Field => ({ id: uid('f'), label, value: '' });

// An empty section: built-in (with its built-in fields) or the user's own with a title
export function newSection(key: SectionKey | undefined, kind: Kind, title = ''): Section {
	const def = key ? SECTIONS[key] : undefined;
	const fields = def && 'fields' in def ? def.fields.map((f) => ({ id: uid('f'), key: f, label: '', value: '' })) : [];
	return { id: uid('s'), key, title, kind: def?.kind ?? kind, fields, text: '', bullets: [], entries: [] };
}

const firstSentence = (s: string) => {
	const m = s.trim().match(/^.*?[.!?](\s|$)/);
	return (m ? m[0] : s).trim().slice(0, 90);
};
const month = (at: number) => new Date(at).toISOString().slice(0, 7); // YYYY-MM

// sections: the profile's own background, copied whatever its visibility (the CV has its own); Awards go
// to Achievements, sections the template does not suggest are added after its own
export function prefill(src: Source, posts: Post[], template: TemplateId, profile: Sections = {}): Cv {
	const t = templateOf(template);
	const sections = t.sections.map((k) => newSection(k, SECTIONS[k].kind));
	const find = (k: SectionKey) => sections.find((s) => s.key === k);
	const add = (k: SectionKey) => find(k) ?? (sections.push(newSection(k, SECTIONS[k].kind)), sections.at(-1)!);
	const newest = [...posts].sort((a, b) => b.at - a.at);

	const contact = find('contact');
	if (contact) {
		for (const f of contact.fields) f.value = f.key === 'phone' ? src.phone : f.key === 'email' ? src.email : f.key === 'address' ? src.address : f.value;
		contact.fields.push(...src.links.map((l) => ({ ...customField(l.label), value: l.url })));
	}
	// The bio fills the template's first paragraph section (summary, objective or about)
	const intro = sections.find((s) => s.kind === 'text');
	if (intro) intro.text = src.bio;

	for (const k of SECTION_KEYS) {
		const ps = profile[k];
		if (!ps) continue;
		const s = add(k === 'awards' ? 'achievements' : k);
		if (SECTION_DEFS[k].kind === 'entries') s.entries = ps.entries.map((e) => ({ ...e, id: uid('e') }));
		else s.bullets = [...ps.items];
	}

	// Career posts fill Experience only when the profile has none of its own
	const jobs = newest.filter((p) => p.type === 'role' || p.type === 'promotion');
	if (jobs.length && !profile.experience?.entries.length)
		add('experience').entries = jobs.map((p, i) => ({ ...blankEntry(), title: i === 0 ? src.occupation : firstSentence(p.text), start: month(p.at), text: p.text }));
	const wins = newest.filter((p) => p.type === 'milestone');
	if (wins.length) add('achievements').bullets.push(...wins.map((p) => firstSentence(p.text)));

	return { template, lang: 'en', photo: t.photo, vis: 'public', name: src.name, headline: src.occupation, sections };
}

// Switch template: every section stays (ones the new template does not suggest are marked in the
// builder, not removed); the new template's missing sections are added empty at the end; the photo
// takes the new template's default
export function retemplate(cv: Cv, template: TemplateId) {
	const t = templateOf(template);
	for (const k of t.sections) if (!cv.sections.some((s) => s.key === k)) cv.sections.push(newSection(k, SECTIONS[k].kind));
	cv.template = template;
	cv.photo = t.photo;
}
