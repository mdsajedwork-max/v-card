// The Home hero's numbers for a profile: engagement (likes, comments, shares and other reactions to
// the user's posts and profile, all added up) and how many people saved this profile, each as a total
// now and a week ago, so the hero can show the change. How many contacts the user saved is real (their
// contacts list); only how many of those are new this week is sample. Plain module so
// scripts/check-stats.ts can test it in Node.
// ponytail: sample numbers until there is an analytics backend (Insights); replace totals with the API.
export type Count = { now: number; before: number };
export type Totals = { engagement: Count; savedYou: Count };

const SAMPLE: Record<string, Totals> = {
	'p-work': { engagement: { now: 1840, before: 1652 }, savedYou: { now: 213, before: 207 } },
	'p-photo': { engagement: { now: 4120, before: 3480 }, savedYou: { now: 96, before: 81 } }
};

export const SAVED_THIS_WEEK = 3; // contacts the user saved in the last 7 days (sample)

// A new profile gets small, steady numbers derived from its id, so they stay the same while the app is open
export function totals(profileId: string): Totals {
	if (SAMPLE[profileId]) return SAMPLE[profileId];
	const n = [...profileId].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7);
	return { engagement: { now: 40 + (n % 60), before: 30 + (n % 40) }, savedYou: { now: 2 + (n % 6), before: 1 + (n % 4) } };
}

// The user's saved contacts: the real total now, and that total less this week's additions
export const savedByMe = (total: number): Count => ({ now: total, before: Math.max(0, total - SAVED_THIS_WEEK) });

// Signed whole percentage against a week ago; 0 when there is nothing to compare with
export const trend = ({ now, before }: Count) => (before ? Math.round(((now - before) / before) * 100) : 0);
