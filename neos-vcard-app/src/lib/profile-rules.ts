// Rules for the user's profiles, on plain data so scripts/check-profiles.ts can test them in Node:
// up to MAX_PROFILES, one active, gear tied to a profile (by gear id) or following the active one.
export const MAX_PROFILES = 3; // for testing

export type Store<P extends { id: string }> = { profiles: P[]; activeId: string; ties: Record<string, string> };

export const activeOf = <P extends { id: string }>(s: Store<P>) => s.profiles.find((p) => p.id === s.activeId) ?? s.profiles[0];

// Which profile a gear shares: the one it is tied to, else the active one
export const sharedBy = <P extends { id: string }>(s: Store<P>, gearId: string) => s.profiles.find((p) => p.id === s.ties[gearId]) ?? activeOf(s);

// Adds and activates; refused at the limit
export function pushProfile<P extends { id: string }>(s: Store<P>, p: P) {
	if (s.profiles.length >= MAX_PROFILES) return false;
	s.profiles.push(p);
	s.activeId = p.id;
	return true;
}

// Refused for the last profile. Deleting the active one activates the first left; gear tied to it
// goes back to following the active profile.
export function removeProfile<P extends { id: string }>(s: Store<P>, id: string) {
	const i = s.profiles.findIndex((p) => p.id === id);
	if (i < 0 || s.profiles.length <= 1) return false;
	s.profiles.splice(i, 1);
	if (s.activeId === id) s.activeId = s.profiles[0].id;
	for (const gear of Object.keys(s.ties)) if (s.ties[gear] === id) delete s.ties[gear];
	return true;
}
