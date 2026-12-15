// Self-check for the contact search and grouping helpers. Run: node scripts/check-contacts.ts
import { actionsOf, channelHref, contacts, details, group, letterOf, matches, norm, telHref, waHref, type Contact } from '../src/lib/contacts.ts';
import { LINK_KINDS } from '../src/lib/links.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};
const farzana = contacts.find((c) => c.name === 'Farzana Akter')!;

ok(norm(' +880 1812-345678 ') === '8801812345678', 'norm strips spaces, dashes and +');
ok(matches(farzana, '01812'), 'number fragment matches across the dash');
ok(matches(farzana, 'DOCTOR'), 'occupation matches ignoring case');
ok(matches(farzana, 'sylhet'), 'city matches');
ok(matches(farzana, ''), 'empty query matches everything');
ok(!matches(farzana, 'zzz'), 'unrelated query does not match');
ok(letterOf('arif') === 'A' && letterOf('9 Lives') === '#' && letterOf(' Zarin') === 'Z', 'letterOf');
ok(telHref(farzana.phone) === 'tel:+8801812345678' && waHref(farzana.phone) === 'https://wa.me/8801812345678', 'links');

ok(contacts.every((c) => c.reach.length >= 1 && c.reach.length <= 2), 'every contact shares one or two channels');
ok(contacts.every((c) => actionsOf(c).length === c.reach.length), 'every shared channel has the data it needs');
ok(actionsOf({ ...farzana, reach: ['call', 'whatsapp', 'email'], email: 'x@example.com' }).length === 2, 'rows show two actions at most');
ok(actionsOf({ ...farzana, reach: ['email'], email: undefined }).length === 0, 'a channel without data is skipped');
ok(channelHref({ ...farzana, linkedin: 'farzana-akter' }, 'linkedin') === 'https://www.linkedin.com/in/farzana-akter', 'linkedin link');
ok(channelHref({ ...farzana, email: 'f@example.com' }, 'email') === 'mailto:f@example.com', 'email link');
ok(new Set(contacts.map((c) => c.reach.join('+'))).size >= 6, 'mock data covers several channel mixes');

const g = group(contacts);
const letters = g.map(([l]) => l);
ok(letters.join('') === [...letters].sort().join(''), 'groups in A-Z order');
ok(g.every(([l, list]) => list.every((c) => letterOf(c.name) === l)), 'each contact under its own letter');
ok(g.every(([, list]) => list.every((c, i) => !i || list[i - 1].name.localeCompare(c.name) <= 0)), 'sorted within a group');
ok(g.reduce((n, [, list]) => n + list.length, 0) === contacts.length, 'no contact lost');
ok(new Set(contacts.map((c) => c.id)).size === contacts.length, 'ids unique');
ok(group([{ ...farzana, name: '7 Up' } as Contact]).at(-1)![0] === '#', 'non-letters go under #');

// Every saved contact has a profile: an area, a bio that fits the 160-character limit, known link kinds
for (const c of contacts) {
	const d = details[c.id];
	ok(d && d.area && d.bio && d.bio.length <= 160, `profile details for ${c.name}`);
	ok(d.links.every(([k]) => LINK_KINDS.includes(k)), `link kinds for ${c.name}`);
}

// Other profiles: an id of their own with details, a label, Public or Hidden; the samples cover both
const others = contacts.flatMap((c) => c.others ?? []);
for (const o of others) ok(o.id && o.label && ['public', 'hidden'].includes(o.visibility) && details[o.id]?.bio, `other profile ${o.id}`);
ok(others.some((o) => o.visibility === 'public') && others.some((o) => o.visibility === 'hidden'), 'other profiles cover Public and Hidden');
ok(new Set([...contacts.map((c) => c.id), ...others.map((o) => o.id)]).size === contacts.length + others.length, 'other profile ids unique');

console.log(`OK: ${contacts.length} contacts in ${g.length} letters (${letters.join(' ')}); channel mixes: ${[...new Set(contacts.map((c) => c.reach.join('+')))].join(', ')}`);
