// The legal documents as edited in this page (rules and starting drafts in legal.ts): each has saved text
// in both languages, a status, dates and its saved versions, newest first.
// ponytail: in-page only, reset on reload; publishing here does not change the app or landing page.
import { DOCS, SEED, type Doc, type Text } from './legal.ts';

export type Status = 'draft' | 'published' | 'changed';
export type Version = { at: number; en: Text; bn: Text; published: boolean };
type Entry = { en: Text; bn: Text; status: Status; updated: number; publishedAt: number | null; versions: Version[] };

const start = Date.now();
export const legal = $state(
	Object.fromEntries(DOCS.map((d): [Doc, Entry] => [d, { ...structuredClone(SEED[d]), status: 'draft', updated: start, publishedAt: null, versions: [] }])) as Record<Doc, Entry>
);

// Save text as the current version; a published document with new text has unpublished changes
export function saveDraft(d: Doc, text: { en: Text; bn: Text }) {
	const e = legal[d];
	const at = Date.now();
	e.en = structuredClone(text.en);
	e.bn = structuredClone(text.bn);
	e.updated = at;
	if (e.status === 'published') e.status = 'changed';
	e.versions.unshift({ at, ...structuredClone(text), published: false });
}
export function publish(d: Doc, text: { en: Text; bn: Text }) {
	const e = legal[d];
	const at = Date.now();
	e.en = structuredClone(text.en);
	e.bn = structuredClone(text.bn);
	e.updated = at;
	e.publishedAt = at;
	e.status = 'published';
	e.versions.unshift({ at, ...structuredClone(text), published: true });
}
