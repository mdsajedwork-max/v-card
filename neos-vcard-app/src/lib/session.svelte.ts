// Signed in or not. Sign out in Settings ends it and shows the login page; signing in brings the app
// back. Remembered in this browser so a reload keeps the state. register() starts a brand-new account
// (one profile, no gear, no contacts) and signs in; a reload brings the demo account back.
// ponytail: mock session with a demo account (any non-empty values work), replace with the auth API.
// code: the one-time code Forgot password accepts (shown on the page as a demo note)
export const DEMO = { id: 'rafiq.islam@example.com', password: 'vcard-demo', code: '246810' };
// The phone or email typed on login, shared with Forgot password so it carries both ways
export const login = $state({ id: DEMO.id });

const KEY = 'vc-signed-out';
const PAUSED = 'vc-paused'; // paused: every profile offline until Resume (the delete flow offers it)
const stored = (key = KEY) => {
	try {
		return localStorage.getItem(key) === '1';
	} catch {
		return false;
	}
};
const remember = (on: boolean, key = KEY) => {
	try {
		if (on) localStorage.setItem(key, '1');
		else localStorage.removeItem(key);
	} catch {
		// private mode: lasts until reload
	}
};

import { resetOrders } from '#lib/orders.svelte.js';
import { resetContacts } from '#lib/saved.svelte.js';
import { resetGear } from '#lib/gear.svelte.js';
import { resetProfiles } from '#lib/profile.svelte.js';

// email: the account's sign-in email (Settings shows it)
export const session = $state({ signedIn: true, ready: false, email: DEMO.id, paused: false });

export function initSession() {
	session.signedIn = !stored();
	session.paused = stored(PAUSED);
	session.ready = true;
}
export function pause() {
	session.paused = true;
	remember(true, PAUSED);
}
export function resume() {
	session.paused = false;
	remember(false, PAUSED);
}
export function signIn() {
	session.signedIn = true;
	remember(false);
}
export function register(name: string, email: string) {
	resetProfiles(name, email);
	resetGear();
	resetContacts();
	resetOrders();
	session.email = email;
	signIn();
}
export function signOut() {
	session.signedIn = false;
	remember(true);
}
