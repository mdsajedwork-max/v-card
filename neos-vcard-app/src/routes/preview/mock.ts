// Active mock state from ?mock=<name>, set when the simulator's map opens a page in a state.
// Browser only: prerendered HTML has no query, so call it from onMount, never during render.
export function mock(): string | null {
	return typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('mock');
}
