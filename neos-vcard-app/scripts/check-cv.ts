// Self-check for CV prefill and template switching. Run: node scripts/check-cv.ts
import { prefill, retemplate } from '../src/lib/cv-prefill.ts';
import { isUsual, TEMPLATES } from '../src/lib/cv-templates.ts';
import { blankSection, clean, publicSections, type Sections } from '../src/lib/profile-sections.ts';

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

// Profile sections: tidy on save, and copied into a new CV once
const ent = (id: string, title: string, org = '') => ({ id, title, org, place: '', start: '', end: '', text: '' });
const skills = { ...blankSection('skills'), items: [' Figma ', '', 'SQL'] };
ok(JSON.stringify(clean('skills', skills).section!.items) === '["Figma","SQL"]', 'blank items dropped, text trimmed');
const edu = { ...blankSection('education'), entries: [ent('a', '', 'BUET'), ent('b', '')] };
const ce = clean('education', edu);
ok(ce.errors.length === 1 && ce.errors[0] === 'a' && ce.section!.entries.length === 1, 'blank entry dropped, titleless entry flagged');
ok(clean('skills', blankSection('skills')).section === null, 'empty section is removed');
ok(blankSection('references').vis === 'hidden' && blankSection('skills').vis === 'public', 'references start hidden');

const prof: Sections = {
	experience: { vis: 'hidden', items: [], entries: [ent('x', 'Founder', 'Rafiq Logistics')] },
	education: { vis: 'public', items: [], entries: [ent('e1', 'BBA'), ent('e2', 'HSC')] },
	volunteer: { vis: 'public', items: [], entries: [ent('v', 'Mentor')] },
	awards: { vis: 'public', entries: [], items: ['Best startup 2024'] },
	skills: { vis: 'public', entries: [], items: ['Ops'] }
};
ok(publicSections(prof).map(([k]) => k).join() === 'education,skills,awards,volunteer', 'visitors see public sections in fixed order');
const twoJobs = [...posts, { type: 'role', text: 'Joined Pathao.', at: 0 }];
const cv2 = prefill(src, twoJobs, 'corporate', prof);
const s2 = (k: string) => cv2.sections.find((s) => s.key === k);
ok(s2('education')!.entries.map((e) => e.title).join() === 'BBA,HSC', 'education copied into the template section');
ok(s2('experience')!.entries.length === 1 && s2('experience')!.entries[0].org === 'Rafiq Logistics', 'profile experience wins over role posts');
ok(s2('achievements')!.bullets[0] === 'Best startup 2024' && s2('achievements')!.bullets.length === 2, 'awards first, then milestone posts');
ok(s2('education')!.entries[0].id !== 'e1', 'entries get fresh ids');
const govP = prefill(src, [], 'government', prof);
ok(govP.sections.some((s) => s.key === 'volunteer'), 'volunteer added outside the template');
ok(govP.sections.findIndex((s) => s.key === 'volunteer') > govP.sections.findIndex((s) => s.key === 'references'), 'added after the template sections');
prof.skills!.items.push('Excel');
ok(s2('skills')!.bullets.length === 1, 'later profile edits leave the CV alone');
console.log('check-cv: profile sections passed');
