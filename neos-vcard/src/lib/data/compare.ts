// "The upgrade" comparison: how each competitor cell renders, per row (text from i18n `cmp_rows`).
// Competitors are described generically and cautiously; V Card is a tick plus its text in every row.
export type Kind = 'text' | 'partial' | 'no';

export const rows: { paper: Kind; other: Kind }[] = [
	{ paper: 'text', other: 'text' }, // initial cost
	{ paper: 'text', other: 'partial' }, // updating details
	{ paper: 'text', other: 'partial' }, // what you share
	{ paper: 'no', other: 'partial' }, // works without NFC
	{ paper: 'no', other: 'no' }, // news feed
	{ paper: 'no', other: 'no' }, // one-tap CV
	{ paper: 'no', other: 'partial' }, // tap analytics
	{ paper: 'no', other: 'no' }, // business portal
	{ paper: 'partial', other: 'partial' }, // Bangla and English
	{ paper: 'text', other: 'text' } // sustainability
];

