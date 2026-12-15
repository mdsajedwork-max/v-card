<script module lang="ts">
	import { tIn, type Key } from '#lib/i18n.svelte.js';
	import type { Cv, Field, Section } from '#lib/cv-prefill.js';

	// Headings and labels in the CV's own language; a renamed built-in section shows its new title and the
	// user's own sections and fields keep their text
	export const heading = (cv: Cv, s: Section) => s.title.trim() || (s.key ? tIn(cv.lang, `cv_s_${s.key}` as Key) : '');
	export const fieldLabel = (cv: Cv, f: Field) => (f.key ? tIn(cv.lang, `cv_f_${f.key}` as Key) : f.label);
</script>

<script lang="ts">
	// A CV on an A4 page (210 x 297 mm, so the screen, the scaled previews and the PDF all match), in its
	// template's own design. Every design is built from the same pieces (heading, paragraph, bullets, chips,
	// fields table, entries, contact, photo) and only arranges and styles them differently:
	// - corporate: one clean column, sans, ink and grey
	// - government: centred header with photo, personal details as a ruled table, shaded headings
	// - graduate: brand-colour headings and entry rule, skills as chips
	// - medical: serif headings, a teal rule under the header
	// - engineering: header, then a band with skills beside certifications, then one column
	// - creative: dark sidebar (photo, contact, skills, languages, portfolio) beside the main column
	// - business: dark header band with the company; services and clients side by side
	// - overseas: wide margins, quiet headings, no photo by default
	// Empty fields, entries and sections are left out. Text is always real text. Always light, like paper.
	import { faceStyle, type Face } from '#lib/faces.js';

	let { cv, face }: { cv: Cv; face: Face } = $props();

	const filled = (s: Section) =>
		s.kind === 'text'
			? !!s.text.trim()
			: s.kind === 'bullets'
				? s.bullets.some((b) => b.trim())
				: s.kind === 'entries'
					? s.entries.some((e) => e.title.trim() || e.text.trim())
					: s.fields.some((f) => f.value.trim());
	const contact = $derived(cv.sections.find((s) => s.key === 'contact'));
	const contacts = $derived(contact ? contact.fields.filter((f) => f.value.trim()) : []);
	const shown = $derived(cv.sections.filter((s) => s !== contact && filled(s)));
	// Sections a design pulls out of the main flow (sidebar, band, header), and the rest in order
	const take = (keys: string[]) => shown.filter((s) => s.key && keys.includes(s.key));
	const rest = (keys: string[]) => shown.filter((s) => !s.key || !keys.includes(s.key));
	const company = $derived(cv.sections.find((s) => s.key === 'company')?.fields.find((f) => f.key === 'company')?.value.trim() ?? '');
	const dates = (start: string, end: string) => [start, end || (start ? tIn(cv.lang, 'cv_present') : '')].filter(Boolean).join(' – ');

	const SIDEBAR = ['skills', 'languages', 'portfolio', 'certifications'];
	const BAND = ['skills', 'certifications'];
	const PAIR = ['services', 'clients'];
</script>

<!-- One section's content, whatever the design -->
{#snippet content(s: Section, chips = false)}
	{#if s.kind === 'text'}
		<p class="whitespace-pre-line">{s.text}</p>
	{:else if s.kind === 'bullets'}
		{#if chips}
			<ul class="chips">
				{#each s.bullets.filter((b) => b.trim()) as b, i (i)}<li>{b}</li>{/each}
			</ul>
		{:else}
			<ul class="bullets">
				{#each s.bullets.filter((b) => b.trim()) as b, i (i)}<li>{b}</li>{/each}
			</ul>
		{/if}
	{:else if s.kind === 'fields'}
		<dl class="fields">
			{#each s.fields.filter((f) => f.value.trim()) as f (f.id)}
				<dt>{fieldLabel(cv, f)}</dt>
				<dd>{f.value}</dd>
			{/each}
		</dl>
	{:else}
		<div class="entries">
			{#each s.entries.filter((e) => e.title.trim() || e.text.trim()) as e (e.id)}
				<div class="entry">
					<div class="entry-top">
						<p class="entry-title">{e.title}{e.org ? `, ${e.org}` : ''}</p>
						<p class="entry-date">{dates(e.start, e.end)}</p>
					</div>
					{#if e.place}<p class="muted">{e.place}</p>{/if}
					{#if e.text}<p class="entry-text whitespace-pre-line">{e.text}</p>{/if}
				</div>
			{/each}
		</div>
	{/if}
{/snippet}

{#snippet block(s: Section, chips = false)}
	<section class="sec">
		<h2>{heading(cv, s)}</h2>
		{@render content(s, chips)}
	</section>
{/snippet}

{#snippet photo(cls = '')}
	{#if cv.photo}<span aria-hidden="true" class="photo {cls}" style={faceStyle(face)}></span>{/if}
{/snippet}

{#snippet contactLine()}
	{#if contacts.length}
		<p class="contact">
			{#each contacts as f, i (f.id)}{i ? '  ·  ' : ''}<span>{f.value}</span>{/each}
		</p>
	{/if}
{/snippet}

<article data-theme="white" lang={cv.lang} class="sheet t-{cv.template}">
	{#if cv.template === 'creative'}
		<div class="split">
			<aside class="side">
				{@render photo('big')}
				{#if contacts.length}
					<section class="sec">
						<h2>{heading(cv, contact!)}</h2>
						<ul class="stack">
							{#each contacts as f (f.id)}<li>{f.value}</li>{/each}
						</ul>
					</section>
				{/if}
				{#each take(SIDEBAR) as s (s.id)}{@render block(s)}{/each}
			</aside>
			<div class="main">
				<header>
					<h1>{cv.name}</h1>
					{#if cv.headline}<p class="headline">{cv.headline}</p>{/if}
				</header>
				{#each rest(SIDEBAR) as s (s.id)}{@render block(s)}{/each}
			</div>
		</div>
	{:else if cv.template === 'business'}
		<header class="band-head">
			<div>
				<h1>{cv.name}</h1>
				<p class="headline">{[cv.headline, company].filter(Boolean).join(' · ')}</p>
				{@render contactLine()}
			</div>
			{@render photo()}
		</header>
		<div class="body">
			{#each rest(PAIR) as s (s.id)}{@render block(s)}{/each}
			{#if take(PAIR).length}
				<div class="pair">
					{#each take(PAIR) as s (s.id)}{@render block(s)}{/each}
				</div>
			{/if}
		</div>
	{:else}
		<header class="head">
			{@render photo()}
			<div class="who">
				<h1>{cv.name}</h1>
				{#if cv.headline}<p class="headline">{cv.headline}</p>{/if}
				{@render contactLine()}
			</div>
		</header>
		{#if cv.template === 'engineering' && take(BAND).length}
			<div class="band">
				{#each take(BAND) as s (s.id)}{@render block(s, true)}{/each}
			</div>
			{#each rest(BAND) as s (s.id)}{@render block(s)}{/each}
		{:else}
			{#each shown as s (s.id)}{@render block(s, cv.template === 'graduate' && s.key === 'skills')}{/each}
		{/if}
	{/if}
</article>

<style>
	/* The page: true A4, paper white, ink text, printed with its colours */
	.sheet {
		width: 210mm;
		min-height: 297mm;
		padding: 16mm 15mm;
		background: #fff;
		color: #16181d;
		font-family: var(--font-sans);
		font-size: 12.5px;
		line-height: 1.55;
		display: flex;
		flex-direction: column;
		gap: 18px;
		print-color-adjust: exact;
		-webkit-print-color-adjust: exact;
	}
	h1 {
		font-size: 30px;
		line-height: 1.15;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.headline {
		font-size: 14.5px;
		color: #5b6070;
		margin-top: 2px;
	}
	.contact {
		font-size: 11.5px;
		color: #5b6070;
		margin-top: 8px;
	}
	.muted {
		color: #5b6070;
	}
	.photo {
		display: block;
		flex-shrink: 0;
		width: 84px;
		height: 84px;
		border-radius: 50%;
	}
	.head {
		display: flex;
		align-items: center;
		gap: 18px;
	}
	.who {
		min-width: 0;
		flex: 1;
	}
	.sec {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.sec h2 {
		font-size: 11.5px;
		font-weight: 600;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		padding-bottom: 5px;
		border-bottom: 1px solid #d9dbe0;
	}
	.bullets {
		list-style: disc;
		padding-left: 18px;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.chips li {
		padding: 2px 10px;
		border-radius: 999px;
		background: #f1f2f4;
		font-size: 11.5px;
	}
	.fields {
		display: grid;
		grid-template-columns: 34% 1fr;
		gap: 3px 14px;
	}
	.fields dt {
		color: #5b6070;
	}
	.entries {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.entry-top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 12px;
	}
	.entry-title {
		font-weight: 600;
	}
	.entry-date {
		flex-shrink: 0;
		color: #5b6070;
		font-variant-numeric: tabular-nums;
	}
	.entry-text {
		margin-top: 3px;
	}

	/* Corporate: plain and quiet, nothing to distract a recruiter or a parser */
	.t-corporate .head {
		flex-direction: row-reverse;
		justify-content: space-between;
	}

	/* Government: formal; centred header with the photo above, ruled detail table, shaded headings */
	.t-government .head {
		flex-direction: column;
		text-align: center;
		gap: 10px;
		padding-bottom: 14px;
		border-bottom: 2px solid #16181d;
	}
	.t-government .photo {
		width: 96px;
		height: 112px;
		border-radius: 4px;
	}
	.t-government h1 {
		font-size: 26px;
	}
	.t-government .sec h2 {
		background: #eef0f3;
		border: 0;
		border-left: 3px solid #16181d;
		padding: 4px 10px;
	}
	.t-government .fields {
		gap: 0;
		border: 1px solid #d9dbe0;
	}
	.t-government .fields dt,
	.t-government .fields dd {
		padding: 5px 10px;
		border-bottom: 1px solid #d9dbe0;
	}
	.t-government .fields dt {
		background: #f7f8fa;
		border-right: 1px solid #d9dbe0;
	}

	/* Fresh graduate: friendly brand accents, entries with a coloured rule, skills as chips */
	.t-graduate .sec h2 {
		color: #c4651f;
		border-bottom: 2px solid #f3924d;
		letter-spacing: 0.04em;
		text-transform: none;
		font-size: 15px;
	}
	.t-graduate .entry {
		border-left: 2px solid #f8c9a6;
		padding-left: 12px;
	}
	.t-graduate .chips li {
		background: #fdeee2;
		color: #8a4512;
	}

	/* Medical: calm serif headings and a teal rule */
	.t-medical h1,
	.t-medical .sec h2 {
		font-family: Georgia, 'Times New Roman', serif;
	}
	.t-medical h1 {
		font-weight: 500;
	}
	.t-medical .head {
		padding-bottom: 14px;
		border-bottom: 2px solid #1f7a74;
	}
	.t-medical .sec h2 {
		color: #1f6661;
		font-size: 15px;
		font-weight: 500;
		text-transform: none;
		letter-spacing: 0;
		border-bottom-color: #cfe3e1;
	}

	/* Engineering: a skills and certifications band under the header */
	.t-engineering .band {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 18px;
		padding: 14px 16px;
		background: #f2f4f7;
		border-radius: 6px;
	}
	.t-engineering .band .sec h2 {
		border: 0;
		padding: 0;
		color: #3a5bd9;
	}
	.t-engineering .band .chips li {
		background: #fff;
		border: 1px solid #d9dbe0;
	}
	.t-engineering .sec h2 {
		color: #2b3a67;
	}
	.t-engineering .head {
		border-left: 4px solid #3a5bd9;
		padding-left: 14px;
	}

	/* Creative: dark sidebar beside the main column; edge to edge on the page */
	.t-creative {
		padding: 0;
	}
	.t-creative .split {
		display: grid;
		grid-template-columns: 34% 1fr;
		min-height: 297mm;
	}
	.t-creative .side {
		background: #1f2430;
		color: #e9eaee;
		padding: 16mm 8mm;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.t-creative .side .sec h2 {
		color: #f3924d;
		border-bottom-color: #3a4152;
	}
	.t-creative .side .stack {
		display: flex;
		flex-direction: column;
		gap: 4px;
		font-size: 11.5px;
		word-break: break-word;
	}
	.t-creative .side .fields {
		grid-template-columns: 1fr;
	}
	.t-creative .side .fields dt {
		color: #a4a9b6;
	}
	.t-creative .photo.big {
		width: 132px;
		height: 132px;
		align-self: center;
		box-shadow: 0 0 0 4px #f3924d;
	}
	.t-creative .main {
		padding: 16mm 12mm;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.t-creative h1 {
		font-size: 38px;
		font-weight: 700;
		letter-spacing: -0.02em;
	}
	.t-creative .main .headline {
		color: #c4651f;
		font-weight: 500;
	}

	/* Business: a dark header band with the company, then a compact body */
	.t-business {
		padding: 0;
		gap: 0;
	}
	.t-business .band-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 18px;
		padding: 14mm 15mm 10mm;
		background: #121418;
		color: #fff;
	}
	.t-business .band-head .headline,
	.t-business .band-head .contact {
		color: #c9ccd4;
	}
	.t-business .band-head .photo {
		box-shadow: 0 0 0 3px #f3924d;
	}
	.t-business .body {
		padding: 10mm 15mm;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	.t-business .pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 18px;
	}
	.t-business .sec h2 {
		border-bottom: 2px solid #121418;
	}

	/* Overseas: international minimal, wide margins, quiet headings */
	.t-overseas {
		padding: 20mm 22mm;
		gap: 22px;
	}
	.t-overseas h1 {
		font-weight: 500;
	}
	.t-overseas .sec h2 {
		color: #7a7f8c;
		border: 0;
		padding: 0;
		font-weight: 500;
	}
</style>
