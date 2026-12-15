## Context

Profiles live in `profile.svelte.ts` (`store.profiles`, each a `Mine` with `id`, contact fields, `links`, `vis`), Me renders the owner's view through `ProfileView.svelte` (sections of rows with a `VisibilityMenu`), and the stranger's view is `ProfilePreview.svelte` (an icon grid built from Public items). Feed posts carry `type` (`role`, `promotion`, `hiring`, `open`, `milestone`), `text`, `at` and `author.profileId` (`feed.svelte.ts`). Everything is mock data; no new dependencies are allowed without reason. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- One data shape that every template renders, so switching template is a display change only.
- Prefill and template rules as plain functions with a Node self-check.
- PDF with no library: print styles on the CV page.

**Non-Goals:**
- Several CVs per profile, AI writing help, cover letters, or re-syncing from the profile after creation.
- Pixel-perfect multi-page pagination control (the browser paginates).

## Decisions

1. **Data model (content apart from look).**
   ```
   Cv      = { profileId, template: TemplateId, lang: 'en' | 'bn', photo: boolean, vis: Visibility, sections: Section[] }
   Section = { id, key?: BuiltinKey, title?: string, kind: 'fields' | 'text' | 'bullets' | 'entries',
               fields?: Field[], text?: string, bullets?: string[], entries?: Entry[] }
   Field   = { id, key?: BuiltinFieldKey, label?: string, value: string }
   Entry   = { id, title, org, place, start, end, text }
   ```
   Built-in sections and fields carry a `key` (their heading comes from i18n in the CV's language); custom ones carry the user's `label`/`title`. A template never stores content.
   *Alternative:* per-template content shapes. Rejected: switching template would need conversions and could lose data.
2. **Templates** (`cv-templates.ts`): `{ id, sections, photo, ats }` (built-in fields live with each section key in `SECTIONS`; the shared `style` of the first build was replaced by one design per template, see 8). The eight:
   - Corporate / MNC: summary, experience, education, skills; one column, no colour (ATS first).
   - Government job: personal details (father's name, mother's name, date of birth, NID, religion, nationality, present address, permanent address), career objective, education (SSC, HSC, degree with result), experience, training, references.
   - Fresh graduate: objective, education with GPA, projects, skills, extracurricular.
   - Medical: summary, BMDC registration, qualifications, experience, training, chambers.
   - Engineering / technical: summary, skills and tools, experience, projects, certifications, education.
   - Creative: about, portfolio link, selected work, experience, skills.
   - Business / founder: about, company, services, clients, achievements.
   - Overseas: summary, experience, education, skills, languages; photo off, international date and phone format.
   `isUsual(template, section)` marks sections the template does not suggest.
3. **Prefill** (`cv-prefill.ts`, pure): `prefill(profile, posts, template) -> Cv` builds the header fields from the profile, Summary or About from the bio, Experience entries from `role`/`promotion` posts (title = the profile's occupation for the latest, else the post's first sentence; start = post date), Achievements bullets from `milestone` posts, then every remaining template section and field empty. Run once on Create.
4. **Store** (`cv.svelte.ts`): `cvs = $state<Record<profileId, Cv>>({})`; helpers `createCv`, `removeSection`/`undo`, `moveSection`, `addSection`, `addField`, `removeField`, `addEntry`, `removeEntry`, `setTemplate`, `setLang`, `setPhoto`, `setVis`. Deleting a profile in the switcher also deletes its CV (the switcher calls `deleteCv`, which keeps the profile store free of a CV import).
5. **Routes.** `/preview/cv/[profile]/edit` (as built; a profile id in the address so an inactive profile's CV can be edited after leaving Me): builder for that profile (no bottom nav, its own top bar with Back and Preview/Done); template picker as the first step when no CV exists. `/preview/cv/[profile]`: the CV page; print CSS hides everything but the sheet and sets `@page { size: A4; margin: 12mm }`. Download PDF calls `window.print()`.
6. **Rendering (first build).** One `CvSheet.svelte` rendered any CV in one of three shared styles; headings via `tIn(lang, key)` in the CV's own language. Replaced by review, see 8 to 10.
8. **One design per template.** `CvSheet.svelte` stays the single entry point and picks a layout by template id; the shared parts (heading, entry, bullet list, field table, contact line, photo) become small snippets used by every layout, so each design is mostly arrangement and CSS. `cv-templates.ts` gains `ats: boolean` per template (the badge). Designs:
   - corporate: one column, system sans, ink and grey, ruled uppercase headings.
   - government: centred header with photo, personal details as a 2-column table with cell rules, ruled headings.
   - graduate: one column, brand-colour heading text and left accent on entries, skills as rounded chips.
   - medical: serif headings (Georgia stack, no web font), a thin teal rule under the header, registration and education before experience.
   - engineering: header, then a two-column band (skills left, tools and certifications right), then one column.
   - creative: CSS grid `[34%_1fr]`; left sidebar in a deep ink colour with the photo, contact, skills and links in light text; main column with a large bold name, about, work and experience.
   - business: a full-width dark header band with name, headline and company; compact two-column body for services and clients.
   - overseas: one column, wide margins, no photo by default, ISO-style dates.
   Colours are fixed per design (no per-CV accent yet). Design-forward layouts keep source order sensible (main content after the sidebar is acceptable; text stays real).
9. **Same look at every size.** The sheet is always laid out at 794px wide (A4 at 96dpi) with fixed pixel type sizes. A `CvScaled.svelte` wrapper measures its own width (`bind:clientWidth`) and applies `transform: scale(w / 794)` with `transform-origin: top left`, setting its height to the scaled sheet height so layout below is right. Used by the picker cards, the builder preview and the CV page. Print bypasses the wrapper's transform (`@media print { transform: none }`) so the PDF is the true A4 layout.
   *Alternative:* fluid `cqi` type sizes (first build). Rejected: minimum sizes made phones differ from paper.
10. **Real picker previews.** For each template the picker calls `prefill(source, posts, template)` (already pure) to build a throwaway CV and renders it in a `CvScaled` inside the card; only the picked one is stored. Eight small DOM sheets, no images or canvas.
11. **Builder on phones.** The builder's main grid gets an explicit single `minmax(0,1fr)` column under 760px (an implicit grid column grew to its widest content and pushed the page wider than the screen); field wrappers get `min-w-0`; month inputs get `w-full min-w-0`; the Edit/Preview tabs become sticky under the builder's top bar.
7. **Surfacing.** `ProfileView` adds a CV row to the Links section (icon, "CV", template name, `VisibilityMenu`, Edit) or a Create CV row; `ProfilePreview` adds a CV tile (document icon, label "CV") to the grid when `cv.vis === 'public'`, linking to the CV page. `PersonProfile` (other people) has no CVs in the mock.

## Risks / Trade-offs

- [Eight separate designs are more CSS to keep right] → shared snippets for every repeated part; each design is arrangement plus a short style block.
- [Two-column designs read worse in some ATS] → labelled Design-forward in the picker and builder so the user chooses knowingly.
- [Scaling with transform blurs nothing but can leave an empty gap below] → the wrapper sets its height from the measured sheet height times the scale.
- [Browser print output varies] → keep the sheet simple (system fonts, no backgrounds required); test in Chrome first.
- [Bangla headings must be written, not machine-translated] → write them with the other i18n strings; user reviews.
- [Prefill from short posts can read oddly] → prefill is a starting point; every entry is editable.
- [Mock data resets on reload] → as with profiles; noted with a `ponytail:` comment.
