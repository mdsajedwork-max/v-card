## Why

A V Card profile today is a contact card: name, bio, contacts and links. Background such as experience, education, skills and projects can only be entered inside the CV builder, so someone who never makes a CV cannot show it, and someone who taps a card never sees it. The platform promise ("a live profile, a CV builder") needs this information on the profile itself, entered once, and offered to the CV when one is made.

## What Changes

- Each profile (per profile, like bio and links) gets optional **profile sections**, in a fixed order:
  - Entry lists (title, organisation, place, dates, text): **Experience** (the screenshot's "Professional Info"), **Education**, **Projects**, **Publications**, **Volunteer**, **References**.
  - Item lists: **Skills**, **Certifications**, **Awards**.
- Each section has its own Public or Hidden setting through the existing visibility menu. New sections start Public, except References, which start Hidden because they hold other people's details.
- **Visitors** (card tap, QR, bump, saved contact, Me's Preview) see Public sections that have content in the Info tab, below the contact buttons and tiles, as collapsible groups. Empty or Hidden sections never show. Posts-only feed profiles stay posts-only.
- **Owner** (Me, Manage tab) gets a "Profile sections" group under Links: one row per filled section with a short summary, Edit and a who-can-see menu, plus "Add section", which lists the sections not added yet.
- A new **section editor page** edits one section on a copy. Save keeps it and Cancel drops it. Blank rows are dropped on save, an entry needs a title, and a section saved with nothing in it is removed.
- **CV prefill:** creating a CV copies the profile's sections into it, once and one way. Awards maps to the CV's Achievements. Profile Experience replaces the entries built from career posts. The CV builder gains Publications and Volunteer sections.
- **Copying a profile** copies its sections. A new empty profile starts with none.
- Sample data: the Work and Photography profiles and a few nearby and saved people get sample sections.
- Unchanged: Personal Info (name, occupation, bio, contacts) and Card Links (links) keep their current model and screens.

## Capabilities

### New Capabilities
- `profile-sections`: background sections owned by each profile. Covers the data, the visitor display, owner management and the editor, visibility, profile copy and the one-way CV prefill.

### Modified Capabilities
<!-- None: there are no archived main specs yet (openspec/specs is empty); the CV builder's behaviour is still in the unarchived add-cv-builder change, so the prefill rule is stated in profile-sections. -->

## Impact

- **Data:** `src/lib/profile.svelte.ts` adds `sections` to `Profile` and to the `draftProfile`/`resetProfiles` seed data. A new plain module `src/lib/profile-sections.ts` holds the section keys, the per-section field labels, the save clean-up and the CV mapping.
- **CV:** `cv-templates.ts` adds the `publications` and `volunteer` keys, and `cv-prefill.ts` and `cv.svelte.ts` take the profile's sections when a CV is drafted.
- **UI:** a new `src/lib/ProfileSections.svelte` shows sections to visitors and is used by `ProfilePreview.svelte`. `ProfileView.svelte` gets the Manage group. A new route `src/routes/preview/me/sections/[key]/+page.svelte` is the editor.
- **People:** `bump.svelte.ts` (`profileOf`) and `contacts.ts` (`details`) give sample sections to other people.
- **Strings:** `i18n.svelte.ts`, English and Bangla.
- **Simulator:** the new editor route is added to `src/routes/preview/flow.ts`.
- **Checks:** `scripts/check-cv.ts` gets cases for clean-up and prefill.
- No new dependencies and no backend. All data is mock data that resets on reload.
