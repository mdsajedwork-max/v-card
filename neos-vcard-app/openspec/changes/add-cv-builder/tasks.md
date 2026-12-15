## 1. Model and rules

- [x] 1.1 Add `src/lib/cv-templates.ts` (the eight templates, built-in section and field keys, `isUsual`) and `src/lib/cv-prefill.ts` (`prefill(profile, posts, template)`), plain TypeScript. Verify: `npm run check` passes.
- [x] 1.2 Add `scripts/check-cv.ts`: prefill takes the header and Summary from the profile, Experience from role/promotion posts only, Achievements from milestone posts, leaves template-only fields empty; switching template keeps every section and marks unusual ones. Verify: `node scripts/check-cv.ts` prints OK.
- [x] 1.3 Add `src/lib/cv.svelte.ts` (CVs by profile id and the edit helpers) and delete a profile's CV with the profile. Verify: `npm run check` passes.

## 2. CV page

- [x] 2.1 Build `CvSheet.svelte` (three styles, headings in the CV's language, photo on/off) and `/preview/cv/[profile]` with Download PDF and print styles (A4, sheet only). Verify: `npm run check` and `npm run build` pass.

## 3. Builder

- [x] 3.1 `/preview/cv/[profile]/edit`: template picker for a new CV, then the section list with remove (Undo), move, rename, add section (paragraph, bullets, entries), add and remove fields and entries; template, language and photo controls; live preview beside it from 760px and a Preview tab on phones; no bottom navigation. Verify: `npm run check` passes.

## 4. Profile

- [x] 4.1 Me: CV row under Links (template name, who-can-see menu, Edit, opens the CV page) or Create CV. Stranger's preview: CV tile in the grid when Public. Verify: `npm run check` and `npm run build` pass.
- [x] 4.2 en and bn strings for the builder, the eight templates and every built-in heading and field. Verify: `npm run check` passes.

## 5. Looks and phones (review round)

- [x] 5.1 Builder on phones: explicit one-column grid under 760px, `min-w-0` on field wrappers and month inputs, sticky Edit/Preview tabs. Verify: `npm run check` passes; manual check at 360px.
- [x] 5.2 `CvScaled.svelte` (lay out at 794px, scale to the container, true size when printing) used by the builder preview and the CV page; `CvSheet` switches to fixed pixel sizes. Verify: `npm run check` and `npm run build` pass.
- [x] 5.3 One design per template in `CvSheet` (shared snippets, eight layouts as in design.md) and `ats` per template with the ATS-friendly / Design-forward badge in the picker and next to the builder's template control. Verify: `npm run check` passes; `node scripts/check-cv.ts` still prints OK.
- [x] 5.4 Template picker cards show the user's own CV in each design (prefill without saving, scaled into the card). Verify: `npm run build` passes.
- [x] 5.5 en and bn strings for the two badges. Verify: `npm run check` passes.

## 6. Check

- [ ] 6.1 Manual check by the user: create from each template, edit, switch template and language, Download PDF on phone and PC, Public and Hidden.
