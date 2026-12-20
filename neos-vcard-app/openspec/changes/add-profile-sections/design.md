## Context

See proposal.md (Why) and specs/profile-sections/spec.md for the requirements. Current state the approach builds on:

- `Profile` / `Mine` in `profile.svelte.ts`: a flat set of fields, a per-item `vis`, and `links[]`. `draftProfile(from)` copies a profile with `$state.snapshot`. Me edits `shown()`.
- Owner view, `ProfileView.svelte`. The Manage tab has the Main contacts chips, then the Contact and Links groups. Each group has a caption heading over a hairline, then rows laid out as `grid-cols-[40px_1fr_auto]`: an icon tile, a caption label over the value, and controls on the right (a 28px Edit square and `VisibilityMenu`). A dashed-tile row is the "create" affordance (Create CV), and text links in brand-ink add things (Add link).
- Visitor view, `ProfilePreview.svelte`. It shows the header, the bio band (off-white, edge to edge on phones), then the Info/Posts tabs when `posts` is passed. Info holds the main buttons and the tile grid.
- CV builder: `cv-templates.ts` (`SECTIONS`, kinds), `cv-prefill.ts` (`Entry`, `newSection`, `prefill`) and the edit page `routes/preview/cv/[profile]/edit`. The edit page already has entry and bullet editing markup: month inputs, add and remove rows, 28px icon buttons.
- Design system: token classes only, hairlines instead of boxes, orange only for the active state and the main action, 20px icons with a 1.5 stroke, 4/8px radii, sentence case and two-tone copy. Breakpoint `nav:` is 760px.

## Goals / Non-Goals

**Goals:**
- One section vocabulary shared with the CV (the same `Entry` shape and the same kinds), so prefill is a copy, not a conversion.
- Sections look like part of the existing profile: the same rows, captions, hairlines, bands and menus, and no new visual language.
- Pure section logic (order, clean-up on save, mapping to the CV) in a plain module with a Node check.

**Non-Goals:**
- Reordering sections, custom sections, or rich text.
- Two-way sync, or re-syncing an existing CV.
- Per-entry visibility (visibility is per section only).
- Sections in feed posts, search, or the vCard (.vcf) export.

## Decisions

1. **Data shape (on `Profile`, so it also covers other people).**
   ```
   type SectionKey = 'experience' | 'education' | 'skills' | 'projects' | 'certifications'
                   | 'awards' | 'publications' | 'volunteer' | 'references'
   type ProfileSection = { vis: Visibility; entries: Entry[]; items: string[] }   // Entry from cv-prefill
   Profile.sections: Partial<Record<SectionKey, ProfileSection>>
   ```
   - A record keyed by section, not an array. "At most one of each" and the fixed order then come from the shape plus one `SECTION_KEYS` list, with no sort or duplicate checks.
   - Each section uses either `entries` or `items`, depending on the kind in `SECTION_DEFS`. The other stays empty.
   - *Alternative considered:* reuse the CV's `Section` type with a `kind`, `fields` and a free `title`. Rejected: it carries custom-section machinery this change does not need.

2. **`src/lib/profile-sections.ts`: a plain module, no runes, checked in Node.**
   - `SECTION_KEYS`: the fixed order.
   - `SECTION_DEFS[key]`: the kind (`entries` | `items`), the icon, which entry fields show, the i18n label key for each field, `dates: 'range' | 'single' | 'none'`, and the default visibility (References defaults to `hidden`).
   - `blankSection(key)`: an empty section with its default visibility.
   - `clean(section, kind)`: trims everything, drops blank items and fully blank entries, and returns `{ section | null, errors }`. `null` means nothing is left, so the section is removed. `errors` lists the ids of entries that have content but no title.
   - `toCvSections(sections)`: maps profile sections to CV `Section`s. Awards becomes `achievements`; every other key maps to the same name. Entries are copied with new ids.
   - `summary(section, kind)` is left out: it needs i18n, so it lives in the component.

3. **Visitor display: `ProfileSections.svelte`, used by `ProfilePreview` below the tile grid.**
   ```
   +------------------------------------------------+
   | [icon] Experience                    2     v   |  <- <summary>, label + caption count, chevron rotates
   |------------------------------------------------|
   |   Product Lead                                 |  <- label (ink)
   |   Pathao . Dhaka                               |  <- body-sm ink-muted
   |   Apr 2021 - Present                           |  <- caption ink-subtle
   |   Ran rider ops for 3 cities...                |  <- body-sm ink, line-clamp-3 + Read more
   |   . . . . . . . . . . . . . . . . . . . . . .  |  <- hairline between entries
   |   ...                                          |
   +------------------------------------------------+
   | [icon] Skills                        6     >   |
   +------------------------------------------------+
   ```
   - Native `<details>`/`<summary>` per section: keyboard and screen-reader support for free, and no state code. The first one is `open`.
   - The group sits on the white ground inside one rounded `border border-line` frame, with sections split by hairlines. This matches the tile grid's frame from 760px; on phones it runs edge to edge with no side borders, as the tabs do. It does not use the off-white band, which stays reserved for the bio and posts.
   - The icon is the 40px `rounded-sm border border-line` tile from the owner rows. The heading uses `label`, the count uses `caption text-ink-muted`, and the chevron is `ArrowDown01Icon` rotated 180 degrees when open, with `--dur-base`/`--ease-out` and no motion under `prefers-reduced-motion`.
   - Entries, with each line shown only when it has text:
     - title: `label text-ink`
     - org and place: `body-sm text-ink-muted`, joined with " · "
     - dates: `caption text-ink-subtle`, using `Intl` month-year in the app language, with "Present" when there is no end
     - description: `body-sm whitespace-pre-line`, clamped at 3 lines with the bio's Read more pattern
     - Project and Publication links render as an external link in brand-ink (using `href()` and `short()` from links.ts).
   - Items: Skills render as tags (`caption rounded-sm border border-line px-2 h-7`, never orange). Certifications and Awards render as a plain list with a 6px ink-subtle dot.
   - Empty or Hidden sections are filtered out first with the same `visible()`-style check, so a profile with nothing to show renders nothing (no heading, no frame).
   - In `ProfilePreview`, the component renders when `!postsOnly` and the Info tab is active, or always when there are no tabs (Me's Preview).

4. **Owner management, in `ProfileView` Manage below Links: a "Profile sections" group.**
   ```
   Profile sections                                   <- caption heading over hairline (same as Links)
   [icon] Experience                    [edit] [Public v]
          Product Lead, Pathao                        <- caption label over a one-line summary
   [icon] Skills                        [edit] [Public v]
          Figma, SQL, Ops +3
   + Add section                                      <- brand-ink text button, like Add link
     ( Education ) ( Projects ) ( Awards ) ...        <- inline chips once opened (aria-expanded)
   ```
   - Rows reuse the existing `section` snippet's row markup: the icon tile, a caption with the section name, a `label` summary (truncated), then the 28px Edit link square and `VisibilityMenu`. No star, because sections are never main contact buttons.
   - The summary is the first entry's "title, org", or the first three items plus "+N".
   - Add section is a brand-ink text button with `aria-expanded`. It reveals an inline row of outline chips (`label h-9 rounded-sm border border-line-control px-3`), one per missing section, each a link to the editor.
     - *Alternative considered:* a popover menu like `VisibilityMenu`. Rejected: it would be a second copy of the menu's focus code for a list that is fine inline.
   - With no sections, the group shows `body-sm text-ink-muted` "Add your experience, education and skills. Visitors see the public ones on your profile." above Add section.

5. **Editor: route `src/routes/preview/me/sections/[key]/+page.svelte`, not a sheet.**
   - A route gives a back button, Escape-to-close and a simulator map node for free, and the CV editor already set this precedent.
   - It edits `shown()` on a `$state.snapshot` copy, like `ProfileEditor`.
   - An unknown `key` redirects to `/preview/me`.
   ```
   [x]  Education                                  [Save]     <- sticky header like New post: close, heading-sm, primary Save
   ------------------------------------------------------
   Who can see this     [Public v]                           <- VisibilityMenu on the copy
   ------------------------------------------------------
   Entry 1                                  [^] [v] [bin]
   Degree *      [ BSc in CSE                          ]
   Institution   [ BUET                                ]
   Result        [ CGPA 3.6                            ]
   Start [ 2014-01 ]   End [ 2018-12 ]   (blank end = Present)
   ......................................................
   + Add entry                                               <- brand-ink text button
   ------------------------------------------------------
   Remove section                                            <- critical text button, confirm dialog
   ```
   - Fields reuse the CV editor's input classes (`label h-10 rounded-sm border border-line-control bg-surface-card`) and the 28px icon buttons.
   - Labels come from `SECTION_DEFS`.
   - Each input has a visible `<label>`. Errors are `caption text-critical` under the field, with `aria-invalid` set and focus moved to the first error.
   - Items sections show one input per row with move and remove, plus Add item.
     - Enter in the last item adds a new one (Skills is usually typed as a list).
     - Pasting "a, b, c" into an empty item splits on commas.
   - A new section opens with one blank entry or item, and focus goes to it.
   - Remove section uses a small confirm `<dialog>` (the admin delete pattern: heading-sm question, Go back, critical Remove).
   - Save calls `clean()`. Errors keep the page open. A `null` result deletes the key, and anything else writes `shown().sections[key]`. Then it goes back to `/preview/me` with `replaceState`.
   - Content width is `max-w-[720px] vc-frame`, like New post. On phones it is full width, with no bottom nav (the same as the CV editor).

6. **CV prefill.**
   - `draftCv(p, template)` passes `p.sections` to `prefill`, which appends the result of `toCvSections`.
   - A section with the same key as one the template already has fills it. Otherwise it is pushed after the template's own sections.
   - Prefill builds Experience from posts only when the profile has no Experience entries.
   - Achievements becomes the profile's Awards followed by any milestone posts.
   - `cv-templates.ts` gains `publications: { kind: 'entries' }` and `volunteer: { kind: 'entries' }`, and i18n gains `cv_s_publications` and `cv_s_volunteer` in English and Bangla. No template suggests them by default.
   - Visibility is ignored for the CV: the CV has its own visibility.

7. **Copy, reset and other people.**
   - `draftProfile(from)` already snapshots, so sections copy with it; the snapshot breaks shared references. Entry ids may repeat across profiles, which is fine because ids are only keys within one list.
   - An empty draft and `resetProfiles` get `sections: {}`.
   - `profileOf(c)` reads `details[c.id].sections ?? {}`, and other people's sections are all Public.
   - Seed data:
     - Work: Experience 2, Education 1, Skills 6, Certifications 2, Languages left out.
     - Photography: Projects 2, Awards 1.
     - Two or three nearby or saved people get one or two sections each, so the visitor view can be tested.

8. **Simulator.** Add one node to `src/routes/preview/flow.ts` under the Me flow: `{ id: 'me-section', page: '/preview/me/sections/education', title: 'Profile section', shape: 'section' }`, with an edge from `me`.

## Risks / Trade-offs

- **[Long profiles push contact tiles down]** Sections sit below the tiles and only the first is open. Contact actions stay above the fold, as they are today.
- **[References expose third parties]** References default to Hidden, and the hint in the editor says to ask before listing someone.
- **[CV drift after creation]** This is the accepted trade-off (one-way and once). A "refresh from profile" action can come later without changing the data shape.
- **[Seed size in contacts.ts]** Only a few people get sections, to keep the file readable.
- **[Mock data resets on reload]** The same as the rest of the app, marked with a `ponytail:` comment where `sections` is seeded.

## Migration Plan

Not applicable: there is no stored data. Rollback means reverting the change, since nothing else depends on `sections`.
