// Self-check for the contact file (vCard) built for Save contact. Run: node scripts/check-vcard.ts
import { vcard } from '../src/lib/vcard.ts';
import type { Profile } from '../src/lib/profile.svelte.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};

const p: Profile = {
	name: 'Rafiq Islam',
	occupation: 'Head of Operations, Dhaka; North',
	bio: 'Line one\nline two',
	phone: '+880 1711-987654',
	email: 'rafiq@example.com',
	address: { area: 'Banani', city: 'Dhaka' },
	links: [
		{ id: 'l1', kind: 'linkedin', value: 'rafiq-islam', label: '', vis: 'public' },
		{ id: 'l2', kind: 'facebook', value: 'rafiq.private', label: '', vis: 'hidden' }
	],
	vis: { bio: 'public', phone: 'hidden', whatsapp: 'hidden', email: 'public', address: 'public' },
	primary: []
};
const v = vcard(p);
const lines = v.split('\r\n');

ok(lines[0] === 'BEGIN:VCARD' && lines[1] === 'VERSION:3.0', 'starts with BEGIN and VERSION 3.0');
ok(v.endsWith('END:VCARD\r\n'), 'ends with END:VCARD and CRLF');
ok(lines.includes('N:Islam;Rafiq;;;') && lines.includes('FN:Rafiq Islam'), 'name split into family and given');
ok(lines.includes('TITLE:Head of Operations\\, Dhaka\\; North'), 'commas and semicolons escaped');
ok(lines.includes('NOTE:Line one\\nline two'), 'line breaks escaped');
ok(!v.includes('TEL'), 'hidden phone left out');
ok(lines.includes('EMAIL;TYPE=INTERNET:rafiq@example.com'), 'public email in');
ok(lines.includes('ADR:;;Banani;Dhaka;;;'), 'address as street and city');
ok(v.includes('URL:') && v.includes('rafiq-islam') && !v.includes('rafiq.private'), 'public link in, hidden link out');

console.log('vcard: all checks passed');
