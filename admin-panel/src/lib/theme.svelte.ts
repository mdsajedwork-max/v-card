// App-wide light/dark theme: the white and black ground tokens set on <html data-theme>. First paint is
// handled by the inline script in app.html; this keeps it in sync with the Settings switch and, while on
// System, with the device setting.
export type ThemeChoice = 'light' | 'dark' | 'system';

// ponytail: saved on this device only; move to the admin account when there is a backend.
const KEY = 'vc-admin-theme';
const query = () => matchMedia('(prefers-color-scheme: dark)');

export const theme = $state({ choice: 'system' as ThemeChoice });

function apply() {
	const dark = theme.choice === 'dark' || (theme.choice === 'system' && query().matches);
	const html = document.documentElement;
	html.dataset.theme = dark ? 'black' : 'white';
	html.style.colorScheme = dark ? 'dark' : 'light';
}

export function initTheme() {
	try {
		const saved = localStorage.getItem(KEY);
		if (saved === 'light' || saved === 'dark') theme.choice = saved;
	} catch {
		// storage blocked: follow the device
	}
	apply();
	const mq = query();
	const onChange = () => theme.choice === 'system' && apply();
	mq.addEventListener('change', onChange);
	return () => mq.removeEventListener('change', onChange);
}

export function setTheme(choice: ThemeChoice) {
	theme.choice = choice;
	try {
		if (choice === 'system') localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, choice);
	} catch {
		// storage blocked: choice lasts for this page only
	}
	apply();
}
