## Context

See proposal.md for motivation. Observed state of the landing project `neos-vcard/`: SvelteKit 3 + Svelte 5 runes (forced in `vite.config.ts`), Tailwind 4 via `@tailwindcss/vite`, `adapter-static`, `#lib` import alias, tokens and utilities in a single 332-line `src/app.css`, a flat EN/Bangla dictionary in `src/lib/i18n.svelte.ts` (about 450 lines, mostly landing copy), and its own `.git`. It has no `openspec/` of its own: the OpenSpec root is the parent `V Card/` folder, which holds the landing specs and 16 changes.

There are two design-system documents with conflicting type choices:
- `v-card-design-system.md` (23 KB, newer): Geist + Anek Bangla, the system `app.css` actually implements.
- `neos-vcard/docs/design-system.md` (52 KB, older): "Neos VCard", Sora + Instrument Sans, adds Bangladesh market, commerce and voice detail.

## Goals / Non-Goals

**Goals:**
- A sibling project that builds, type-checks and renders one empty page with V Card's look.
- Context copied verbatim so no one has to retell the V Card story.
- The landing project and the landing OpenSpec root end exactly as they began.

**Non-Goals:**
- Deciding what the app is, its routes, data or backend.
- Header, footer, sections or landing copy.
- A shared package or workspace linking the two projects.
- Any commit, remote or deployment setup.

## Decisions

1. **Folder `V Card/neos-vcard-app/`, own `.git` and own `openspec/`.** The name is a placeholder. A sibling folder with its own OpenSpec root keeps the landing specs and history unaffected. Alternative: a folder inside `neos-vcard/` (rejected, touches the landing project); a shared parent openspec (rejected, new specs would land in the landing's `openspec/specs`).

2. **Copy the stack files instead of running `sv create`.** Copy `package.json` (rename to `neos-vcard-app`), `vite.config.ts`, `tsconfig.json`, `.npmrc`, `.gitignore`, `.vscode`, `src/app.html`, `src/app.d.ts`. This guarantees an identical stack and versions. Fresh `npm install` creates a new lockfile. Drop the `handleMissingId: 'warn'` prerender workaround and its comment, since there are no section anchors here.

3. **Copy `app.css` verbatim; write a minimal i18n.** `app.css` is the token source (two grounds, brand orange, radii, shadows, motion, type utilities) and copying it whole avoids drift. `i18n.svelte.ts` is mostly landing copy, so write a small file with the same API (`i18n`, `initLang`, `setLang`, `t`) and only the strings the placeholder needs (`skip`, the placeholder heading and body, in EN and BN). Alternative: copy the dictionary whole (rejected, carries landing copy into a project that has none).

4. **Placeholder layout.** `+layout.svelte` keeps the skip link, `initLang()` and `<main id="main">`; `+layout.ts` keeps `prerender = true`. `+page.svelte` renders one `data-theme="black"` section inside the `vc-frame` using existing utilities. Header, footer, snap and cursor components are not copied.

5. **Context layout, verbatim.**
   ```
   context/
     README.md                      (index: which file is current, which is older)
     design-system-current.md       <- v-card-design-system.md (Geist)
     design-system-earlier.md       <- neos-vcard/docs/design-system.md (Sora)
     homepage-blueprint.md          <- neos-vcard-homepage-blueprint.md
     landing-specs/<id>/spec.md     <- openspec/specs/* (3 capabilities)
     landing-history/               <- openspec/changes/archive/* and the 15 completed changes
   ```
   Files are copied unchanged (same bytes), only renamed where the source name is ambiguous. `context/README.md` is the only new file there. Landing specs go under `context/`, not `openspec/specs/`, so the new project's spec list does not claim a header or hero it does not have. Alternative: copy into `openspec/specs/` (rejected, false capability inventory).

6. **`openspec/config.yaml` carries the concept.** Schema `spec-driven`; `context:` states the product (NFC smart business card and profile platform, "tap to share"), market (Bangladesh), languages (English and Bangla, Bangla first-class), stack, conventions (runes, `#lib` alias, tokens only, no hardcoded colours) and design principles, then points to `context/`. The text is drawn from the two design documents and the blueprint, and kept under the 50 KB limit. The `rules:` block is left empty.

7. **`CLAUDE.md` is short.** Read `context/README.md` first; `../neos-vcard` is read-only; follow OpenSpec for changes.

8. **Keep the landing OpenSpec root as it was.** The last task moves `openspec/changes/create-vcard-app-scaffold/` into `neos-vcard-app/openspec/changes/archive/` with a date prefix, instead of archiving here. Archiving here would sync `app-scaffold` and `project-context` into the landing's `openspec/specs`.

9. **Verification without a browser.** Use `npm run check`, `npm run build` and a byte comparison of copied files (`cmp`). No dev server is started; the user checks the UI by hand.

## Risks / Trade-offs

- [Two design docs disagree on fonts] → label them in `context/README.md`; the config states Geist as current.
- [Copies drift from the landing page over time] → accepted by design; the copies are a snapshot, noted in `context/README.md` with the copy date.
- [`app.css` carries utilities the empty app never uses] → harmless; Tailwind only emits what is used for classes, token variables are tiny.
- [Placeholder name `neos-vcard-app` may not be wanted] → single rename of the folder and the `name` field; flagged in the summary.
- [Moving the change folder at the end is a manual step] → included as an explicit task with a check that `openspec list` here no longer shows it.
