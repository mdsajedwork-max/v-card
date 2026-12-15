// Mock sign-in: one demo admin, remembered on this device until Sign out. No real account is checked.
const KEY = 'vc-admin-signed-in';

// The sign-in form starts filled with these, so the panel opens in one click
export const DEMO = { email: 'rafiq@vcard.bd', password: 'vcard-admin' };

const saved = () => {
	try {
		return localStorage.getItem(KEY) === '1';
	} catch {
		return false;
	}
};

export const auth = $state({ signedIn: saved() });

function save(on: boolean) {
	auth.signedIn = on;
	try {
		if (on) localStorage.setItem(KEY, '1');
		else localStorage.removeItem(KEY);
	} catch {
		// Private mode: signed in for this visit only
	}
}

export function signIn(email: string, password: string) {
	const ok = email.trim().toLowerCase() === DEMO.email && password === DEMO.password;
	if (ok) save(true);
	return ok;
}

export const signOut = () => save(false);
