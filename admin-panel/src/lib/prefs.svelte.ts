// Appearance settings other than theme and language: density, text size, reduce motion, sidebar.
// Each is an attribute on <html> that CSS reads. First paint is handled by the inline script in app.html;
// this keeps <html> in sync with the Settings controls and, on motion System, with the device.
// ponytail: saved on this device only; move to the admin account when there is a backend.
export const PREFS = {
	density: ['comfortable', 'compact'],
	text: ['sm', 'md', 'lg'],
	motion: ['system', 'on', 'off'],
	sidebar: ['expanded', 'collapsed']
} as const;
export type Pref = keyof typeof PREFS;
type Prefs = { [K in Pref]: (typeof PREFS)[K][number] };

export const prefs = $state<Prefs>({ density: 'comfortable', text: 'md', motion: 'system', sidebar: 'expanded' });

const query = () => matchMedia('(prefers-reduced-motion: reduce)');

function apply() {
	const h = document.documentElement;
	const set = (k: string, v: string | false) => (v ? (h.dataset[k] = v) : delete h.dataset[k]);
	set('density', prefs.density === 'compact' && 'compact');
	set('text', prefs.text !== 'md' && prefs.text);
	set('sidebar', prefs.sidebar === 'collapsed' && 'collapsed');
	h.classList.toggle('reduced', prefs.motion === 'on' || (prefs.motion === 'system' && query().matches));
}

export function initPrefs() {
	try {
		for (const k of Object.keys(PREFS) as Pref[]) {
			const v = localStorage.getItem(`vc-admin-${k}`);
			if ((PREFS[k] as readonly string[]).includes(v ?? '')) (prefs as Record<Pref, string>)[k] = v!;
		}
	} catch {
		// storage blocked: keep the defaults
	}
	apply();
	const mq = query();
	const onChange = () => prefs.motion === 'system' && apply();
	mq.addEventListener('change', onChange);
	return () => mq.removeEventListener('change', onChange);
}

export function setPref<K extends Pref>(k: K, v: Prefs[K]) {
	prefs[k] = v;
	try {
		localStorage.setItem(`vc-admin-${k}`, v);
	} catch {
		// storage blocked: the change lasts for this page only
	}
	apply();
}
