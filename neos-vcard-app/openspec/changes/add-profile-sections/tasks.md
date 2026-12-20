## 1. Model and rules

- [x] 1.1 Add `src/lib/profile-sections.ts` (plain TS): `SectionKey`, `SECTION_KEYS` (fixed order), `SECTION_DEFS` (kind, icon, shown entry fields and their label keys, dates range/single/none, default vis: References hidden), `ProfileSection`, `blankSection`, `clean` (trim, drop blank items and fully blank entries, title-required errors, `null` when empty) and `toCvSections` (awards to achievements, fresh entry ids). Verify: `npm run check` passes.
- [x] 1.2 Add `sections: Partial<Record<SectionKey, ProfileSection>>` to `Profile` in `profile.svelte.ts`. Use `{}` in the empty `draftProfile` and in `resetProfiles`. Seed Work (Experience, Education, Skills, Certifications) and Photography (Projects, Awards), with a `ponytail:` note that it is mock data. Verify: `npm run check` passes, and copying Work (draftProfile(from)) keeps the sections, confirmed in check-profiles.ts.
- [x] 1.3 `cv-templates.ts`: add `publications` and `volunteer` as `entries` sections. `cv-prefill.ts` / `cv.svelte.ts`: `prefill` takes the profile sections, fills matching template sections or appends the rest after them, uses profile Experience instead of post-built entries when present, and puts Awards before milestone posts in Achievements. Verify: `npm run check` passes.
- [x] 1.4 Extend `scripts/check-cv.ts` with: clean drops blanks, flags a titleless entry and returns null when empty; prefill fills Education, appends Volunteer outside a Government template, prefers profile Experience over role posts, and maps Awards to Achievements; editing the profile after prefill leaves the CV unchanged. Verify: `node scripts/check-cv.ts` prints all passed.

## 2. Visitor view

- [x] 2.1 Add `src/lib/ProfileSections.svelte` as design.md decision 3 describes:
  - one bordered frame of `<details>` groups (only the first open), each with an icon tile, name, count and a chevron
  - entries showing title, org · place, dates in month-year with "Present", and a 3-line clamped description with Read more
  - links in brand-ink for Projects and Publications
  - Skills as tags; Certifications and Awards as a dotted list
  - only Public sections with content; renders nothing when there are none

  Verify: `npm run check` passes.
- [x] 2.2 `ProfilePreview.svelte`: render `ProfileSections` below the tile grid on the Info tab, or always when there are no tabs, and never when `postsOnly`. Verify: `npm run check` passes. Manual check: Me's Preview shows Work's public sections, and an unsaved feed author shows posts only.
- [x] 2.3 Other people: add a `sections` field to `details` in `contacts.ts` for two or three people, and have `profileOf` in `bump.svelte.ts` pass `sections ?? {}`. Verify: `npm run check` and `node scripts/check-contacts.ts` pass.

## 3. Owner management

- [x] 3.1 `ProfileView.svelte` Manage tab: add a "Profile sections" group below Links (rows: icon tile, name, one-line summary, Edit link to `/preview/me/sections/<key>`, `VisibilityMenu` on the section). Below it:
  - the empty-state line when there are no sections
  - Add section with `aria-expanded`, revealing chips for missing sections only, and hidden when all nine exist

  Verify: `npm run check` passes.

## 4. Section editor

- [x] 4.1 Add `src/routes/preview/me/sections/[key]/+page.ts` (validate key, else redirect to /preview/me) and `+page.svelte`. It is a sticky header with close, title and Save, and edits a snapshot of `shown()`. It has:
  - a who-can-see menu
  - an entries form with labels from `SECTION_DEFS`, month inputs, single date for Publications and none for References
  - items form where Enter adds an item and a comma paste splits
  - add, move and remove for entries and items
  - errors with `aria-invalid` and focus on the first error
  - Remove section with a confirm dialog
  - Cancel, Escape and back drop changes; Save applies `clean()` and returns with replaceState

  Verify: `npm run check` and `npm run build` pass.
- [x] 4.2 Add the editor node and its edge from `me` to `src/routes/preview/flow.ts`. Verify: `node src/lib/inspector/flow.check.ts` (or the project's flow check) passes, with no unmapped route.

## 5. Strings and finish

- [x] 5.1 Add strings to `i18n.svelte.ts` in both `en` and `bn` with the same keys:
  - section names
  - entry field labels per section
  - Present, Add section, Add entry, Add item, Remove section and its confirm
  - the empty-state line, the title-required error, the References hint
  - `cv_s_publications`, `cv_s_volunteer`

  Bangla is written fresh, not translated word for word. Verify: `npm run check` passes (missing bn keys fail the type check).
- [x] 5.2 Final verification: `npm run check`, `npm run build`, `node scripts/check-cv.ts` and `node scripts/check-profiles.ts` all pass. Update the feature list doc only if asked.
