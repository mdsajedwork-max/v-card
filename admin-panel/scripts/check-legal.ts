// Self-check for the legal documents' formatter and publishing rule. Run: node scripts/check-legal.ts
import { DOCS, MIN_BODY, publishProblems, render, SEED, words } from '../src/lib/legal.ts';

const ok = (cond: unknown, msg: string) => {
	if (!cond) throw new Error(`FAIL: ${msg}`);
};
ok(render('## Title\nLine one\n\n- a\n- **b**\n\nText') === '<h3>Title</h3><p>Line one</p><ul><li>a</li><li><strong>b</strong></li></ul><p>Text</p>', 'headings, lists, bold, paragraphs');
ok(render('<script>alert(1)</script>') === '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>', 'text is escaped, so nothing runs');
ok(render('a "quote" & <b>') === '<p>a &quot;quote&quot; &amp; &lt;b&gt;</p>', 'quotes and ampersands escaped');
ok(render('one\ntwo') === '<p>one<br>two</p>' && render('  ') === '', 'line breaks and empty text');
ok(words('one two  three') === 3 && words('') === 0, 'word count');
for (const d of DOCS) ok(publishProblems(SEED[d]).length === 0, `${d}: the starting draft can be published`);
const bad = publishProblems({ en: { title: ' ', body: 'x'.repeat(MIN_BODY) }, bn: { title: 'শিরোনাম', body: 'ছোট' } });
ok(bad.length === 2 && bad.some((p) => p.lang === 'en' && p.field === 'title') && bad.some((p) => p.lang === 'bn' && p.field === 'body'), 'missing title and short body block publishing');
console.log('check-legal: all passed');
