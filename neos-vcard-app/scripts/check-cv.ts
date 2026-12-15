// Self-check for CV prefill and template switching. Run: node scripts/check-cv.ts
import { prefill, retemplate } from '../src/lib/cv-prefill.ts';
import { isUsual, TEMPLATES } from '../src/lib/cv-templates.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};
const src = {
	name: 'Rafiq Islam',
	occupation: 'Founder',
	bio: 'Building last-mile delivery.',
	phone: '+880 1711-987654',
	email: 'rafiq@example.com',
	address: 'Banani, Dhaka',
	links: [{ label: 'LinkedIn', url: 'https://linkedin.com/in/rafiq-islam' }]
};
const day = 86_400_000;
const posts = [
	{ type: 'milestone', text: 'Crossed 10,000 deliveries. Thank you riders.', at: 3 * day },
	{ type: 'hiring', text: 'Hiring two leads.', at: 2 * day },
	{ type: 'role', text: 'Started as Founder at Rafiq Logistics. Big day.', at: 1 * day }
];

const cv = prefill(src, posts, 'corporate');
const sec = (k: string) => cv.sections.find((s) => s.key === k);
ok(cv.name === 'Rafiq Islam' && cv.headline === 'Founder', 'header from the profile');
ok(sec('contact')!.fields.find((f) => f.key === 'email')!.value === 'rafiq@example.com', 'contact email');
ok(sec('contact')!.fields.some((f) => f.label === 'LinkedIn' && f.value.includes('linkedin.com')), 'links become contact fields');
ok(sec('summary')!.text === 'Building last-mile delivery.', 'summary from the bio');
ok(sec('experience')!.entries.length === 1 && sec('experience')!.entries[0].title === 'Founder', 'experience from role posts only');
ok(sec('achievements')!.bullets[0] === 'Crossed 10,000 deliveries.', 'achievements from milestone posts');
ok(!JSON.stringify(cv).includes('Hiring two leads'), 'hiring posts are left out');

const gov = prefill(src, [], 'government');
const personal = gov.sections.find((s) => s.key === 'personal')!;
ok(['father', 'mother', 'nid', 'religion', 'dob', 'present', 'permanent'].every((k) => personal.fields.some((f) => f.key === k && f.value === '')), 'government fields present and empty');
ok(!gov.sections.some((s) => s.key === 'experience' && s.entries.length), 'no posts, no experience entries');

personal.fields.find((f) => f.key === 'nid')!.value = '1990123456789';
const before = gov.sections.length;
retemplate(gov, 'overseas');
ok(gov.sections.length >= before && gov.sections.some((s) => s.key === 'personal' && s.fields.some((f) => f.value === '1990123456789')), 'switching keeps every section and value');
ok(!isUsual('overseas', 'personal') && isUsual('overseas', 'summary') && isUsual('overseas'), 'unusual sections marked; custom ones never');
ok(gov.photo === false && gov.template === 'overseas', 'photo takes the new template default');
ok(gov.sections.some((s) => s.key === 'languages'), 'missing suggested sections are added');
ok(TEMPLATES.length === 8, 'eight templates');

console.log('OK: CV prefill, template switching and the eight templates');
