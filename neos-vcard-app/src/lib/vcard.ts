// A profile as a contact file (vCard 3.0), for Save contact on the visitor page: the phone offers to add
// it to its contacts. Only what the visitor may see goes in: name and occupation, then phone, email,
// address, bio and links when they are filled in and Public. Plain TS (no runes) so the check script runs
// it in node. Run the check: node scripts/check-vcard.ts
import { href } from './links.ts';
import type { Profile } from './profile.svelte.ts';

// Text values escape backslash, comma, semicolon and line breaks (RFC 6350 3.4)
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => `\\${c}`).replace(/\r?\n/g, '\\n');
const shown = (p: Profile, f: keyof Profile['vis'], value: string) => !!value.trim() && p.vis[f] === 'public';

export function vcard(p: Profile): string {
	const parts = p.name.trim().split(/\s+/);
	const last = parts.length > 1 ? parts.pop()! : '';
	const lines = ['BEGIN:VCARD', 'VERSION:3.0', `N:${esc(last)};${esc(parts.join(' '))};;;`, `FN:${esc(p.name.trim())}`];
	if (p.occupation.trim()) lines.push(`TITLE:${esc(p.occupation.trim())}`);
	if (shown(p, 'phone', p.phone)) lines.push(`TEL;TYPE=CELL:${esc(p.phone.trim())}`);
	if (shown(p, 'email', p.email)) lines.push(`EMAIL;TYPE=INTERNET:${esc(p.email.trim())}`);
	if (shown(p, 'address', p.address.area + p.address.city)) lines.push(`ADR:;;${esc(p.address.area.trim())};${esc(p.address.city.trim())};;;`);
	if (shown(p, 'bio', p.bio)) lines.push(`NOTE:${esc(p.bio.trim())}`);
	for (const l of p.links) if (l.vis === 'public' && l.value.trim()) lines.push(`URL:${esc(href(l.kind, l.value.trim()))}`);
	lines.push('END:VCARD');
	return lines.join('\r\n') + '\r\n';
}

// Hands the file to the browser: iPhone opens the add-contact sheet, Android saves it and opens Contacts
export function downloadVcard(p: Profile) {
	const url = URL.createObjectURL(new Blob([vcard(p)], { type: 'text/vcard;charset=utf-8' }));
	const a = Object.assign(document.createElement('a'), { href: url, download: `${p.name.trim() || 'contact'}.vcf` });
	a.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}
