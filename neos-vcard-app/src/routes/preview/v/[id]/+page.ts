import { nearbyIds } from '#lib/bump.svelte.js';
import { store } from '#lib/profile.svelte.js';

// What a signed-out visitor lands on after a tap, scan or bump; prerendered for the sample people and
// the user's own profiles
export const entries = () => [...nearbyIds, ...store.profiles.map((p) => p.id)].map((id) => ({ id }));

export const load = ({ params }) => ({ id: params.id });
