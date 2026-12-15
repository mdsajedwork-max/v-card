import {
	CreditCardIcon,
	Key01Icon,
	PaintBoardIcon,
	UserIcon,
	UserGroupIcon,
	Briefcase01Icon,
	BookOpen01Icon,
	HelpCircleIcon,
	News01Icon
} from '@hugeicons/core-free-icons';

// Icons and targets per menu row; titles come from i18n `menus` in the same order.
// Anchors are placeholders until those sections and pages exist.
export const menuRows = [
	[
		{ icon: CreditCardIcon, href: '#programs' },
		{ icon: Key01Icon, href: '#programs' },
		{ icon: PaintBoardIcon, href: '#build' }
	],
	[
		{ icon: UserIcon, href: '#programs' },
		{ icon: UserGroupIcon, href: '#programs' },
		{ icon: Briefcase01Icon, href: '#why' }
	],
	[
		{ icon: BookOpen01Icon, href: '#help' },
		{ icon: HelpCircleIcon, href: '#help' },
		{ icon: News01Icon, href: '#blog' }
	]
];

