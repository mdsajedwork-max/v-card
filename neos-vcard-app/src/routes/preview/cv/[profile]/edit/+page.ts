import { store } from '#lib/profile.svelte.js';

export const entries = () => store.profiles.map((p) => ({ profile: p.id }));

export const load = ({ params }) => ({ id: params.profile });
