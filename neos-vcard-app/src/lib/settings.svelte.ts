// The user's on/off settings (notifications and privacy), remembered on this device like the theme.
// PAGES: the Settings rows whose screens are not built yet; each opens /preview/me/settings/<page>.
// ponytail: device storage only; move to the account API when there is a backend.
export const SWITCHES = {
	notify_taps: true,
	notify_saves: true,
	notify_feed: true,
	notify_orders: true,
	privacy_search: true
};
export type Switch = keyof typeof SWITCHES;

export const PAGES = [
	'phone',
	'password',
	'blocked',
	'privacy',
	'terms',
	'refund',
	'signout'
] as const;
export type Page = (typeof PAGES)[number];

const KEY = 'vc-settings';

export const settings = $state({ ...SWITCHES });

export function initSettings() {
	try {
		const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
		for (const k of Object.keys(SWITCHES) as Switch[]) if (typeof saved[k] === 'boolean') settings[k] = saved[k];
	} catch {
		// unreadable or blocked: keep the defaults
	}
}

export function setSwitch(k: Switch, on: boolean) {
	settings[k] = on;
	try {
		localStorage.setItem(KEY, JSON.stringify(settings));
	} catch {
		// storage blocked: the change lasts for this page only
	}
}
