// Each section's sub-menu (SectionNav), shared with the breadcrumb so both show the same names and icons.
import {
	Download04Icon,
	File02Icon,
	Flag02Icon,
	InformationCircleIcon,
	LeftToRightListBulletIcon,
	Notification03Icon,
	PackageIcon,
	PaintBoardIcon,
	Shield01Icon,
	SmartPhone01Icon,
	Store01Icon,
	UserCircleIcon,
	UserGroupIcon
} from '@hugeicons/core-free-icons';
import type { IconSvgElement } from '@hugeicons/svelte';
import type { Key } from './i18n.svelte.js';

export type SubItem = { href: string; label: Key; icon: IconSvgElement };

export const SUB = {
	products: [
		{ href: '/products/catalogue', label: 'prod_catalogue', icon: PackageIcon },
		{ href: '/products/gear-shop', label: 'prod_shop', icon: SmartPhone01Icon }
	],
	feed: [
		{ href: '/feed/reports', label: 'fm_reports', icon: Flag02Icon },
		{ href: '/feed/types', label: 'fm_types', icon: LeftToRightListBulletIcon }
	],
	settings: [
		{ href: '/settings/appearance', label: 'appearance', icon: PaintBoardIcon },
		{ href: '/settings/profile', label: 'set_profile', icon: UserCircleIcon },
		{ href: '/settings/notifications', label: 'set_notifications', icon: Notification03Icon },
		{ href: '/settings/store', label: 'set_store', icon: Store01Icon },
		{ href: '/settings/legal', label: 'set_legal', icon: File02Icon },
		{ href: '/settings/team', label: 'set_team', icon: UserGroupIcon },
		{ href: '/settings/security', label: 'set_security', icon: Shield01Icon },
		{ href: '/settings/export', label: 'set_export', icon: Download04Icon },
		{ href: '/settings/about', label: 'set_about', icon: InformationCircleIcon }
	]
} satisfies Record<string, SubItem[]>;
