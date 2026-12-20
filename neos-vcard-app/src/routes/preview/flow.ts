// The project's flow map, drawn live by the simulator's Mind map. Update it in the same change as any
// page, flow or decision; pages missing here show under "Unmapped pages". Node shapes and edge format:
// src/lib/inspector/flow.ts. Pages with [params] point at one prerendered sample so Open page works.
// Signed out, every page but login, register, forgot, g/, v/ and terms/privacy redirects to login.
import type { FlowFile } from '#lib/inspector/flow.js';

export default {
	title: 'V Card',
	flows: [
		{
			id: 'signin',
			title: 'Sign in',
			nodes: [
				{ id: 'login', page: '/preview/login', title: 'Login' },
				{ id: 'signin-act', action: 'Sign in' },
				{ id: 'card-remembered', decision: 'Empty card remembered?' },
				{ id: 'found', page: '/preview/found', title: 'New gear offer' },
				{ id: 'forgot', page: '/preview/forgot', title: 'Forgot password' },
				{ id: 'reset', system: 'Reset password, sign in' }
			],
			edges: [
				['login', 'signin-act'],
				['signin-act', 'card-remembered'],
				['card-remembered', 'found', 'yes'],
				['card-remembered', 'home', 'no'],
				['found', 'gears-add', 'Add it'],
				['found', 'home', 'Not now'],
				['login', 'forgot', 'Forgot?'],
				['forgot', 'reset'],
				['reset', 'home'],
				['login', 'register', 'Create account', 'handover']
			]
		},
		{
			id: 'onboarding',
			title: 'Register and set-up',
			nodes: [
				{ id: 'register', page: '/preview/register', title: 'Register' },
				{ id: 'create', action: 'Create account' },
				{ id: 'welcome', page: '/preview/welcome', title: 'Meet V Card' },
				{ id: 'early-card', decision: 'Empty card tapped before?' },
				{ id: 'welcome-found', page: '/preview/welcome/found', title: 'New gear offer' },
				{ id: 'welcome-gear', page: '/preview/welcome/gear', title: 'Add a gear' },
				{ id: 'welcome-profile', page: '/preview/welcome/profile', title: 'Basic profile' }
			],
			edges: [
				['register', 'create'],
				['create', 'welcome'],
				['welcome', 'early-card'],
				['early-card', 'welcome-found', 'yes'],
				['early-card', 'welcome-gear', 'no'],
				['welcome-found', 'welcome-profile', 'Add it'],
				['welcome-found', 'welcome-gear', 'Not now'],
				['welcome-gear', 'welcome-profile'],
				['welcome-profile', 'home', 'Save or Skip'],
				['register', 'set-terms', 'Terms', 'handover'],
				['register', 'set-privacy', 'Privacy', 'handover']
			]
		},
		{
			id: 'tabs',
			title: 'Main tabs',
			nodes: [
				{ id: 'home', page: '/preview', title: 'Home' },
				{ id: 'feed', page: '/preview/feed', title: 'Feed' },
				{ id: 'qr', page: '/preview/qr', title: 'QR' },
				{ id: 'gears', page: '/preview/gears', title: 'Gears' },
				{ id: 'me', page: '/preview/me', title: 'Profile' },
				{ id: 'notifications', page: '/preview/notifications', title: 'Notifications' },
				{ id: 'insights', page: '/preview/insights', title: 'Insights (soon, not linked)' }
			],
			edges: [
				['home', 'feed', 'tab'],
				['home', 'qr', 'tab'],
				['home', 'gears', 'tab'],
				['home', 'me', 'tab'],
				['home', 'notifications', 'bell'],
				['home', 'shop-item', 'Shop', 'handover']
			]
		},
		{
			id: 'feed',
			title: 'Post to feed',
			nodes: [
				{ id: 'feed-new', page: '/preview/feed/new', title: 'New post' },
				{ id: 'post', system: 'Publish post' }
			],
			edges: [
				['feed', 'feed-new', 'New post'],
				['feed-new', 'post'],
				['post', 'feed']
			]
		},
		{
			id: 'profile',
			title: 'Profile and CV',
			nodes: [
				{ id: 'cv', page: '/preview/cv/p-work', title: 'CV' },
				{ id: 'cv-edit', page: '/preview/cv/p-work/edit', title: 'Edit CV' },
				{ id: 'me-section', page: '/preview/me/sections/education', title: 'Profile section' }
			],
			edges: [
				['me', 'cv', 'Open CV'],
				['me', 'cv-edit', 'Edit CV'],
				['cv', 'cv-edit'],
				['cv-edit', 'cv', 'Save'],
				['me', 'me-section', 'Add or edit section'],
				['me-section', 'me', 'Save'],
				['me', 'feed-new', 'Post', 'handover'],
				['me', 'settings', 'gear icon', 'handover']
			]
		},
		{
			id: 'gear',
			title: 'Gears and taps',
			nodes: [
				{ id: 'gear-tap', action: 'Tap a gear or scan its QR' },
				{ id: 'gear-link', page: '/preview/g/VC7K-Q2M9', title: 'Gear link' },
				{ id: 'gear-kind', decision: 'Whose gear?' },
				{ id: 'gears-add', page: '/preview/gears/add', title: 'Add a gear' },
				{ id: 'gear-mine', shape: 'result', title: 'Own profile preview' },
				{ id: 'gear-unknown', shape: 'result', title: 'Gear not found' },
				{ id: 'visitor', page: '/preview/v/n1', title: 'Visitor page' },
				{ id: 'bump', action: 'Bump or scan (signed out)' }
			],
			edges: [
				['gear-tap', 'gear-link'],
				['gear-link', 'gear-kind'],
				['gear-kind', 'gears-add', 'new'],
				['gear-kind', 'gear-mine', 'mine'],
				['gear-kind', 'gear-unknown', 'unknown'],
				['gear-kind', 'visitor', 'signed out, owned'],
				['gear-kind', 'login', 'signed out, new', 'handover'],
				['gears-add', 'gears', 'Done'],
				['bump', 'visitor'],
				['gears', 'gears-add', 'Add a gear']
			]
		},
		{
			id: 'shop',
			title: 'Shop and orders',
			nodes: [
				{ id: 'shop-item', page: '/preview/shop/card-ember', title: 'Product' },
				{ id: 'add-cart', action: 'Add to cart' },
				{ id: 'cart', page: '/preview/cart', title: 'Cart' },
				{ id: 'checkout', page: '/preview/checkout', title: 'Checkout' },
				{ id: 'place', system: 'Place order' },
				{ id: 'orders', page: '/preview/orders', title: 'Orders' }
			],
			edges: [
				['shop-item', 'add-cart'],
				['add-cart', 'cart'],
				['cart', 'checkout'],
				['checkout', 'place'],
				['place', 'orders', 'View order'],
				['cart', 'shop-item', 'Edit item'],
				['gears', 'shop-item', 'Shop tab'],
				['gears', 'orders', 'Orders']
			]
		},
		{
			id: 'settings',
			title: 'Settings',
			nodes: [
				{ id: 'settings', page: '/preview/me/settings', title: 'Settings' },
				{ id: 'set-phone', page: '/preview/me/settings/phone', title: 'Phone', shape: 'section' },
				{ id: 'set-password', page: '/preview/me/settings/password', title: 'Password', shape: 'section' },
				{ id: 'set-blocked', page: '/preview/me/settings/blocked', title: 'Blocked', shape: 'section' },
				{ id: 'set-privacy', page: '/preview/me/settings/privacy', title: 'Privacy', shape: 'section' },
				{ id: 'set-terms', page: '/preview/me/settings/terms', title: 'Terms', shape: 'section' },
				{ id: 'set-refund', page: '/preview/me/settings/refund', title: 'Refund', shape: 'section' },
				{ id: 'set-signout', page: '/preview/me/settings/signout', title: 'Sign out info', shape: 'section' },
				{ id: 'signout', action: 'Sign out' },
				{ id: 'delete', page: '/preview/me/settings/delete', title: 'Delete account' },
				{ id: 'delete-lose', page: '/preview/me/settings/delete/lose', title: 'What you lose' },
				{ id: 'delete-confirm', page: '/preview/me/settings/delete/confirm', title: 'Confirm delete' },
				{ id: 'delete-done', page: '/preview/me/settings/delete/done', title: 'Account deleted', shape: 'result' }
			],
			edges: [
				['settings', 'set-phone'],
				['settings', 'set-password'],
				['settings', 'set-blocked'],
				['settings', 'set-privacy'],
				['settings', 'set-terms'],
				['settings', 'set-refund'],
				['settings', 'set-signout'],
				['settings', 'signout'],
				['signout', 'login', undefined, 'handover'],
				['settings', 'delete'],
				['delete', 'delete-lose'],
				['delete-lose', 'delete-confirm', 'Continue'],
				['delete-lose', 'settings', 'Keep account'],
				['delete-confirm', 'delete-done']
			]
		}
	]
} satisfies FlowFile;
