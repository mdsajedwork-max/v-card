import { store } from '#lib/profile.svelte.js';

// The sample profiles are prerendered; profiles made while the app is open are reached in the app
export const entries = () => store.profiles.map((p) => ({ profile: p.id }));

export const load = ({ params }) => ({ id: params.profile });
