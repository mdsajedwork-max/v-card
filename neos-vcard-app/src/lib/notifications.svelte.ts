// The user's notifications: reactions and comments on the feed, people saving their card or bumping
// with them, orders and app news. Newest first; each is unread until opened or Mark all as read.
// ponytail: mock list that resets on reload, replace with the notifications API when there is a backend.
export type NotifType = 'like_post' | 'like_comment' | 'comment' | 'reply' | 'saved' | 'bump' | 'order' | 'app';

export type Notif = { id: string; type: NotifType; name?: string; quote?: string; mins: number; read: boolean };

export const notifs = $state<Notif[]>([
	{ id: 'a1', type: 'comment', name: 'Tahmid Rahman', quote: 'Congrats on the launch! Would love a demo next week.', mins: 4, read: false },
	{ id: 'a2', type: 'like_post', name: 'Farzana Akter', mins: 18, read: false },
	{ id: 'a3', type: 'saved', name: 'Shahana Parvin', mins: 52, read: false },
	{ id: 'a4', type: 'reply', name: 'Arif Hossain', quote: 'Same here, the Dhaka traffic data is wild.', mins: 130, read: true },
	{ id: 'a5', type: 'like_comment', name: 'Nusrat Jahan', mins: 260, read: true },
	{ id: 'a6', type: 'bump', name: 'Rezaul Karim', mins: 1440, read: true },
	{ id: 'a7', type: 'order', mins: 2880, read: true },
	{ id: 'a8', type: 'app', mins: 7200, read: true }
]);

export const unread = () => notifs.filter((n) => !n.read).length;
export const markAllRead = () => notifs.forEach((n) => (n.read = true));
