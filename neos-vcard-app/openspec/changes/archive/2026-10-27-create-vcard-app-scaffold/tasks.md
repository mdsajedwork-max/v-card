## 1. Project skeleton

- [x] 1.1 Create `V Card/neos-vcard-app/` and copy `.npmrc`, `.gitignore`, `.vscode/`, `tsconfig.json`, `vite.config.ts` (minus the `handleMissingId` workaround and comment), `src/app.html`, `src/app.d.ts` from `neos-vcard/`; verify with `ls` that the files exist and that nothing under `neos-vcard/` changed
- [x] 1.2 Copy `package.json` with `name` set to `neos-vcard-app`, then run `npm install` inside the new folder; verify `node_modules` and a new `package-lock.json` exist

## 2. Shared foundation and placeholder page

- [x] 2.1 Copy `src/app.css` verbatim and verify with `cmp` that it is identical to the source
- [x] 2.2 Write a minimal `src/lib/i18n.svelte.ts` (same `i18n`, `initLang`, `setLang`, `t` API, EN and BN strings for skip link and placeholder only) and a `src/lib/index.ts`; verify `npm run check` reports no errors in these files
- [x] 2.3 Write `src/routes/+layout.ts` (`prerender = true`), `+layout.svelte` (skip link, `initLang`, `<main id="main">`, page title and description) and `+page.svelte` (one black-ground placeholder section in `vc-frame`); verify `npm run check` passes with 0 errors and 0 warnings
- [x] 2.4 Copy `static/robots.txt` and `src/lib/assets/favicon.svg`; verify `npm run build` exits 0 and the static output contains `index.html`

## 3. Context bundle

- [x] 3.1 Copy `v-card-design-system.md` to `context/design-system-current.md`, `neos-vcard/docs/design-system.md` to `context/design-system-earlier.md`, and `neos-vcard-homepage-blueprint.md` to `context/homepage-blueprint.md`; verify each with `cmp` against its source
- [x] 3.2 Copy `openspec/specs/*` to `context/landing-specs/` and `openspec/changes/archive/*` plus the 15 completed change folders to `context/landing-history/`, excluding this change; verify with a recursive `diff -r` against the sources
- [x] 3.3 Write `context/README.md`: index of every file, which design doc is current (Geist) and which is earlier (Sora), the copy date, and that landing specs are reference only; verify it lists every file in `context/`

## 4. OpenSpec root and orientation

- [x] 4.1 Run `openspec init` in `neos-vcard-app/` (spec-driven schema, claude tool only) so it gets its own root and the `opsx` commands; verify `openspec list --specs --json` run there shows `root.path` inside `neos-vcard-app` and an empty spec list
- [x] 4.2 Write the `context:` block of `neos-vcard-app/openspec/config.yaml` from the design documents and blueprint (product, market, languages, stack, conventions, design principles, pointer to `context/`); verify `openspec context --json` from the new folder loads and that the string is under 50 KB
- [x] 4.3 Write `neos-vcard-app/CLAUDE.md` (read `context/README.md` first, `../neos-vcard` is read-only); verify it names both rules
- [x] 4.4 Run `git init` in `neos-vcard-app/` without committing; verify `git status` shows untracked files and no commits

## 5. Final checks and handover

- [x] 5.1 From `neos-vcard-app/`, run `npm run check` and `npm run build`; verify both exit 0
- [x] 5.2 Confirm the landing page is untouched: run `git status --short` inside `neos-vcard/` and verify it is empty or shows only changes that existed before this change; verify `openspec/specs/` is unchanged
- [x] 5.3 Move `openspec/changes/create-vcard-app-scaffold/` into `neos-vcard-app/openspec/changes/archive/<date>-create-vcard-app-scaffold/`; verify `openspec list` at `V Card/` no longer shows it
