// Instant page changes: menus highlight the page being opened at the click, and the area that changes
// shows a skeleton until the page's code arrives (usually already preloaded, so it rarely shows).
import { navigating, page } from '$app/state';
import { preloadCode } from '$app/navigation';

const section = (path: string) => path.split('/')[1] ?? '';

// The page the panel is on or heading to
export const here = () => navigating.to?.url.pathname ?? page.url.pathname;

// Heading to a page in another section: the whole body changes
export const leavingSection = () => !!navigating.to && section(navigating.to.url.pathname) !== section(page.url.pathname);

// Heading to another page in the same section: only the page beside the section menu changes
export const changingPage = () => !!navigating.to && navigating.to.url.pathname !== page.url.pathname && !leavingSection();

// Fetch every page's code once the panel is idle, so later page changes need no network
const PAGES = Object.keys(import.meta.glob('/src/routes/**/+page.svelte')).map((f) => f.slice('/src/routes'.length, -'/+page.svelte'.length) || '/');
export function preloadAll() {
	const go = () => PAGES.forEach((p) => preloadCode(p as Parameters<typeof preloadCode>[0]));
	if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 3000 });
	else setTimeout(go, 1500);
}
