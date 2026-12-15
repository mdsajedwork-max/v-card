// Self-check for profile link URLs. Run: node scripts/check-links.ts
import { href, LINK_KINDS, short } from '../src/lib/links.ts';

const eq = (got: string, want: string, msg: string) => {
	if (got !== want) throw new Error(`FAIL: ${msg}: got "${got}", want "${want}"`);
};

eq(href('instagram', 'rafiq'), 'https://instagram.com/rafiq', 'instagram handle');
eq(href('instagram', '@rafiq'), 'https://instagram.com/rafiq', 'leading @ dropped');
eq(href('instagram', 'rafiq.builds'), 'https://instagram.com/rafiq.builds', 'handle with a dot stays a handle');
eq(href('instagram', 'instagram.com/rafiq'), 'https://instagram.com/rafiq', 'service domain without scheme');
eq(href('instagram', 'https://www.instagram.com/rafiq/'), 'https://www.instagram.com/rafiq/', 'full URL kept');
eq(href('youtube', 'rafiqbuilds'), 'https://youtube.com/@rafiqbuilds', 'youtube handle gets @');
eq(href('youtube', '@rafiqbuilds'), 'https://youtube.com/@rafiqbuilds', 'youtube @ not doubled');
eq(href('linkedin', 'rafiq-islam'), 'https://linkedin.com/in/rafiq-islam', 'linkedin handle');
eq(href('telegram', 'rafiq'), 'https://t.me/rafiq', 'telegram handle');
eq(href('website', 'rafiq.dev'), 'https://rafiq.dev', 'website gets https');
eq(href('other', 'rafiq.design/work'), 'https://rafiq.design/work', 'other address');
eq(href('github', '  '), '', 'blank stays blank');
eq(short('https://www.instagram.com/rafiq/'), 'instagram.com/rafiq', 'short form');
eq(short(href('youtube', 'rafiqbuilds')), 'youtube.com/@rafiqbuilds', 'short youtube');
eq(href('snapchat', 'rafiq'), 'https://snapchat.com/add/rafiq', 'snapchat handle');
eq(href('messenger', 'rafiq.islam'), 'https://m.me/rafiq.islam', 'messenger handle');
eq(href('discord', 'discord.gg/abc'), 'https://discord.gg/abc', 'no-handle kind keeps the address');
if (LINK_KINDS.length !== 54 || LINK_KINDS[0] !== 'website' || LINK_KINDS.at(-1) !== 'other') throw new Error('FAIL: kind list');

console.log(`OK: link URLs for ${LINK_KINDS.length} kinds`);
