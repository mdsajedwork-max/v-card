// Main destinations, shared by the phone bottom bar and the PC top-bar links. QR is the primary
// action (centre of the bottom bar). Profile (Me) is the last tab; Settings is its gear in the top bar.
import { Cards01Icon, Home01Icon, News01Icon, QrCodeIcon, UserCircleIcon } from '@hugeicons/core-free-icons';

export const nav = [
	{ key: 'home', href: '/preview', icon: Home01Icon },
	{ key: 'nav_feed', href: '/preview/feed', icon: News01Icon },
	{ key: 'nav_qr', href: '/preview/qr', icon: QrCodeIcon, primary: true },
	{ key: 'nav_gears', href: '/preview/gears', icon: Cards01Icon },
	{ key: 'nav_profile', href: '/preview/me', icon: UserCircleIcon }
] as const;

// Home matches exactly; the others also match their sub-pages
export const isActive = (href: string, path: string) => (href === '/preview' ? path === href : path.startsWith(href));
