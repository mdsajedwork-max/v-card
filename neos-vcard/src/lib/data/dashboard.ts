// Sample dashboard data for section 6 (placeholders, labelled "Sample data" in the UI).
// People are the card holders used across the page.

export const kpis = [{ value: 540, suffix: '+' }, { value: null }, { value: 120, suffix: '' }];

// Profile views over the last 6 months (12 points), drawn into a 600 x 160 chart
export const series = [180, 210, 196, 260, 248, 300, 286, 340, 362, 410, 468, 540];

// Bangladesh cities on the dot map (x/y in % of the map box)
export const cities = [
	{ name: 'Dhaka', x: 50, y: 48, count: 214 },
	{ name: 'Chattogram', x: 74, y: 72, count: 96 },
	{ name: 'Sylhet', x: 76, y: 22, count: 58 },
	{ name: 'Khulna', x: 30, y: 70, count: 44 },
	{ name: 'Rajshahi', x: 20, y: 34, count: 38 },
	{ name: 'Barishal', x: 50, y: 76, count: 22 }
];

// Recent activity: action indexes i18n `biz_actions`
export const activity = [
	{ name: 'Farzana Akter', action: 0, city: 'Dhaka', time: '2m' },
	{ name: 'Arif Hossain', action: 1, city: 'Chattogram', time: '18m' },
	{ name: 'Nusrat Jahan', action: 2, city: 'Sylhet', time: '1h' },
	{ name: 'Sabbir Ahmed', action: 3, city: 'Khulna', time: '3h' }
];

export const candidates = [
	{ name: 'Arif Hossain', role: 'Sales Manager', years: 8, skills: ['B2B sales', 'CRM'] },
	{ name: 'Tahmid Rahman', role: 'Product Lead', years: 6, skills: ['Strategy', 'SaaS'] },
	{ name: 'Sabbir Ahmed', role: 'Founder', years: 10, skills: ['Leadership', 'Growth'] }
];
