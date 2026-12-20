// CV templates for the Bangladesh market. A template is only a look and a list of suggested sections;
// the CV's content never lives here, so switching template never loses anything. Built-in sections
// and fields have a key (their heading comes from i18n in the CV's own language); the user's own
// sections and fields have a title or label instead. Plain module so scripts/check-cv.ts can test it.
export type Kind = 'fields' | 'text' | 'bullets' | 'entries';

export const SECTIONS = {
	contact: { kind: 'fields', fields: ['phone', 'email', 'address'] },
	personal: { kind: 'fields', fields: ['father', 'mother', 'dob', 'nid', 'religion', 'nationality', 'present', 'permanent'] },
	summary: { kind: 'text' },
	objective: { kind: 'text' },
	about: { kind: 'text' },
	experience: { kind: 'entries' },
	education: { kind: 'entries' },
	projects: { kind: 'entries' },
	training: { kind: 'entries' },
	chambers: { kind: 'entries' },
	references: { kind: 'entries' },
	publications: { kind: 'entries' },
	volunteer: { kind: 'entries' },
	skills: { kind: 'bullets' },
	certifications: { kind: 'bullets' },
	achievements: { kind: 'bullets' },
	languages: { kind: 'bullets' },
	services: { kind: 'bullets' },
	clients: { kind: 'bullets' },
	extracurricular: { kind: 'bullets' },
	portfolio: { kind: 'fields', fields: ['portfolio'] },
	registration: { kind: 'fields', fields: ['bmdc'] },
	company: { kind: 'fields', fields: ['company', 'role', 'founded', 'website'] }
} as const satisfies Record<string, { kind: Kind; fields?: readonly string[] }>;

export type SectionKey = keyof typeof SECTIONS;
export type FieldKey = (typeof SECTIONS)[SectionKey] extends infer S ? (S extends { fields: readonly (infer F)[] } ? F : never) : never;

// ats: one reading column that applicant tracking systems read well; false = design-forward
export type Template = { id: string; sections: SectionKey[]; photo: boolean; ats: boolean };

export const TEMPLATES = [
	{ id: 'corporate', photo: true, ats: true, sections: ['contact', 'summary', 'experience', 'education', 'skills'] },
	{ id: 'government', photo: true, ats: true, sections: ['contact', 'personal', 'objective', 'education', 'experience', 'training', 'references'] },
	{ id: 'graduate', photo: true, ats: true, sections: ['contact', 'objective', 'education', 'projects', 'skills', 'extracurricular'] },
	{ id: 'medical', photo: true, ats: true, sections: ['contact', 'summary', 'registration', 'education', 'experience', 'training', 'chambers'] },
	{ id: 'engineering', photo: true, ats: false, sections: ['contact', 'summary', 'skills', 'experience', 'projects', 'certifications', 'education'] },
	{ id: 'creative', photo: true, ats: false, sections: ['contact', 'about', 'portfolio', 'projects', 'experience', 'skills'] },
	{ id: 'business', photo: true, ats: false, sections: ['contact', 'about', 'company', 'services', 'clients', 'achievements'] },
	{ id: 'overseas', photo: false, ats: true, sections: ['contact', 'summary', 'experience', 'education', 'skills', 'languages'] }
] as const satisfies readonly Template[];

export type TemplateId = (typeof TEMPLATES)[number]['id'];
export const templateOf = (id: TemplateId): Template => TEMPLATES.find((x) => x.id === id)!;

// A section the template suggests (the user's own sections always count as usual)
export const isUsual = (id: TemplateId, key?: SectionKey) => !key || templateOf(id).sections.includes(key);
