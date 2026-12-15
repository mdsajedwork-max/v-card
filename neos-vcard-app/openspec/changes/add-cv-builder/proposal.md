## Why

V Card is sold as a card plus a platform, and the landing page already promises that the app turns a user's profile and milestones into a recruiter-ready resume. Each profile holds most of what a CV needs (identity, contact, bio, career posts), so building the CV from it, in templates that fit how people apply for jobs in Bangladesh, turns the profile into something users actively maintain and share.

## What Changes

- Every profile gets one CV, built in a CV builder reached from Me.
- A new CV starts from a template and is prefilled once from the profile: header (name, occupation, phone, email, address, links), Summary from the bio, Experience from "new role" and "promotion" posts, Achievements from "milestone" posts. Later edits are the user's own; nothing re-pulls automatically.
- Eight templates for the Bangladesh market: Corporate / MNC, Government job, Fresh graduate, Medical, Engineering / technical, Creative, Business / founder, Overseas. Each suggests its sections and extra fields (for example NID and parents' names for government jobs, BMDC registration for medical).
- The builder lets the user remove, reorder and add sections, remove or add fields inside a section, add and remove entries, switch the CV's language (English or Bangla headings), turn the photo on or off, and change the template at any time without losing content.
- A clean CV page with Download PDF (the browser's own save as PDF), real text for ATS.
- Looks matter as much as ATS for some professions (by review), so each of the eight templates has its own design, and every template card in the picker shows the user's own CV rendered in that design, with an "ATS-friendly" or "Design-forward" badge.
- The CV is always laid out at true A4 width and scaled to fit, so the picker, the builder's preview, the CV page on a phone and the PDF look the same.
- The builder works on phones: nothing wider than the screen, Edit and Preview tabs that stay in reach.
- On Me, a "CV" row under Links with the same who-can-see menu as links, plus Edit. Strangers see a CV tile in the profile's icon grid when it is Public, opening the CV page.
- Mock data until there is a backend; resets on reload like profiles.

## Capabilities

### New Capabilities
- `cv-builder`: one CV per profile; templates; prefill rules; editing sections, fields and entries; template and language switching; photo; the CV page and PDF download; where the CV shows on Me and in the stranger's grid, with its visibility.

### Modified Capabilities
(none: the profile and preview specs are in changes that are not archived yet, so the CV's place in them is stated in `cv-builder`)

## Impact

- New `src/lib/cv.svelte.ts` (CV store per profile), `src/lib/cv-templates.ts` and `src/lib/cv-prefill.ts` (plain, with a Node self-check `scripts/check-cv.ts`).
- New routes: `/preview/cv/[profile]/edit` (builder) and `/preview/cv/[profile]` (CV page, also the PDF source via print styles).
- `ProfileView.svelte` (CV row under Links), `ProfilePreview.svelte` (CV tile), `profile.svelte.ts` (CV visibility alongside the profile).
- i18n: builder UI strings and template headings in English and Bangla. No new dependencies.
