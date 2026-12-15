// The user's shop orders and where each one is. An order moves through STAGES from Placed to Delivered.
// ponytail: mock orders that reset on reload; a new order steps on one stage every STEP_MS so tracking
// can be seen moving. Replace with the order and courier tracking API when there is a backend.
export const STAGES = ['placed', 'confirmed', 'shipped', 'delivered'] as const;
export type Stage = (typeof STAGES)[number];
export type Pay = 'cod' | 'ssl';
export type Order = {
	no: string;
	at: number; // placed, ms
	items: { id: string; qty: number; price: number }[];
	delivery: number;
	pay: Pay;
	phone: string;
	address: string;
	stage?: Stage; // fixed stage (the sample orders); otherwise it follows the clock
};

const STEP_MS = 20_000;
const DAY = 86_400_000;
const now = Date.now();

export const orders = $state<Order[]>([
	{ no: 'VC-318204', at: now - 1.5 * DAY, items: [{ id: 'card-ember', qty: 1, price: 2500 }], delivery: 60, pay: 'ssl', phone: '01711987654', address: 'House 12, Road 11, Banani, Dhaka', stage: 'shipped' },
	{ no: 'VC-297115', at: now - 9 * DAY, items: [{ id: 'tag-white', qty: 2, price: 450 }], delivery: 60, pay: 'cod', phone: '01711987654', address: 'House 12, Road 11, Banani, Dhaka', stage: 'delivered' }
]);

// A brand-new account (registration) has none
export const resetOrders = () => orders.splice(0);
export const addOrder = (o: Order) => orders.unshift(o);
export const totalOf = (o: Order) => o.items.reduce((n, i) => n + i.price * i.qty, 0) + o.delivery;
// Stage index at a moment
export const stageAt = (o: Order, t: number) => (o.stage ? STAGES.indexOf(o.stage) : Math.min(STAGES.length - 1, Math.floor((t - o.at) / STEP_MS)));
// When each stage was reached, for the timeline (the sample orders: one stage every six hours)
export const reachedAt = (o: Order, i: number) => o.at + i * (o.stage ? DAY / 4 : STEP_MS);
