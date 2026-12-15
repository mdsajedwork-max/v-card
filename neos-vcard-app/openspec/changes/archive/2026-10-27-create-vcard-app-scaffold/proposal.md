## Why

The V Card landing page (`neos-vcard/`) is finished enough to freeze and must stay untouched. A second SvelteKit project is needed for the next part of V Card, but what it will be is not decided yet. Today the concept lives only in the user's head and in scattered docs and specs, so every new model or session needs the whole story retold. Create an empty app that already carries the real V Card context, so later changes start from it.

## What Changes

- Create a new, empty SvelteKit project in a sibling folder, `neos-vcard-app/` (placeholder name), with the same stack as the landing page: SvelteKit 3, Svelte 5 runes, Tailwind 4, `adapter-static`, TypeScript.
- Give it a single placeholder page and the shared look: design tokens, fonts, skip link and EN/Bangla language switch plumbing copied from the landing page. No sections, header or footer.
- Copy the V Card context into the new project **verbatim, not summarised**: both design-system documents, the homepage blueprint, the landing page's three main specs and its archived change history.
- Give the new project its own `openspec/` root, its own `config.yaml` whose `context:` carries the concept and points to the copied files, a short `CLAUDE.md`, and its own `git init` (no commit).
- Leave `neos-vcard/`, `openspec/specs/` and every existing change in this repo unmodified. After apply, this change folder is moved into the new project's `openspec/changes/archive/` so the landing page's OpenSpec root ends exactly as it began.

## Capabilities

### New Capabilities
- `app-scaffold`: the new project builds and runs as an empty SvelteKit app in its own folder, shares the V Card visual foundation, and leaves the landing page untouched.
- `project-context`: the new project carries the V Card concept as verbatim reference material plus an OpenSpec config that makes it discoverable to people and models without retelling.

### Modified Capabilities
<!-- None. The landing page specs (design-foundation, homepage-header, homepage-hero) are copied as reference, not changed. -->

## Impact

- **New (outside this repo's tracked projects):** `V Card/neos-vcard-app/` (config files, `src/`, `context/`, `openspec/`, `CLAUDE.md`, `.git`).
- **Read-only inputs:** `neos-vcard/` (`app.css`, `app.html`, `i18n.svelte.ts`, configs, `docs/design-system.md`), `v-card-design-system.md`, `neos-vcard-homepage-blueprint.md`, `openspec/specs/*`, `openspec/changes/archive/*`.
- **Dependencies:** installs the landing page's dev dependencies in the new folder; no new libraries.
- **Landing page:** no file under `neos-vcard/` is created, edited or deleted.
