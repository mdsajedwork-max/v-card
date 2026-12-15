## Context

The source is `neos-vcard-app`. The simulator is `src/routes/+page.svelte`, the inspector is `src/lib/inspector/` (`read.ts`, `read.check.ts`, `tokens.ts`, `code.ts`, `Overlay.svelte`, `Panel.svelte`), and the strings live in `src/lib/i18n.svelte.ts`. Today the simulator and the project share one global `src/app.css` (V Card tokens, Geist/Anek fonts, `vc-btn`, type utilities) loaded by the root layout, and fonts are linked in `app.html`. `tokens.ts` reads `app.css?raw`. See proposal.md for motivation and specs/simulator-starter/spec.md for behaviour.

## Goals / Non-Goals

**Goals:**
- A copy of the simulator that looks the same, carries no V Card content, and isolates its styles from the project.
- A blank `/preview` that a new design system can fill.

**Non-Goals:**
- An npm package, CLI or proxy for wrapping other frameworks (option B, declined).
- Keeping the starter in sync with the V Card app afterwards.
- Dark mode or theming for the simulator chrome.

## Decisions

### Copy, then strip
Start from a file copy of `neos-vcard-app` that excludes `node_modules`, `build`, `.svelte-kit`, `.git`, `context/`, `openspec/` and `CLAUDE.md`, then edit. This is faster and safer than rebuilding by hand, and a final search (spec "No V Card content") proves nothing is left.

### Route layout for isolation
```
src/routes/
  +layout.svelte          {@render children()} only: no CSS, no head
  (sim)/+layout.svelte    imports #lib/sim/sim.css ($lib does not exist in SvelteKit 3); <svelte:head> loads Geist + title
  (sim)/+page.svelte      the simulator (moved from routes/+page.svelte)
  preview/+layout.svelte  imports ../../app.css (the project's)
  preview/+page.svelte    <p>Preview</p>
```
SvelteKit bundles CSS per route chunk, and `/preview` loads in the iframe as its own document. So `/preview` gets only `app.css` and `/` gets only `sim.css`. The `(sim)` group keeps the URL at `/`.

### Two Tailwind entries with separate sources
- `src/lib/sim/sim.css`: `@import 'tailwindcss' source(none);` plus `@source "./";` and `@source "../../routes/(sim)";`. It holds today's white-theme tokens, renamed to neutral `--sim-*` variables. `@theme inline` keeps the utility names the components already use (`bg-ground`, `text-ink`, `bg-brand-tint`, ...), mapped to `--sim-*`. Unused tokens are dropped: the black theme, the `art-*` tokens except `art-sun` (margin shading), glows, and the frame and type utilities. It keeps the caption, label, body-sm and body-lg utilities the chrome uses, the base focus ring, reduced motion, and `.vc-btn`/`.vc-btn--secondary` renamed to `.sim-btn`/`.sim-btn--secondary`.
- `src/app.css` (the project's): `@import 'tailwindcss';` plus `@source not "./lib/sim";` and `@source not "./routes/(sim)";`.
- Because the chrome's tokens live only in `sim.css`, a project defining `--ink` cannot affect it, and the simulator's utility names never appear in the project's CSS.

### Fonts
Geist stays as the simulator's font, so the look is unchanged. It loads from `(sim)/+layout.svelte` `<svelte:head>`, not `app.html`, so the preview never downloads it. Anek Bangla is removed. `app.html` loses the font links and the intro script.

### Strings
`src/lib/sim/strings.ts` is a plain English `const` object with a `t(key)` helper of the same shape, so call sites barely change. i18n state, `setLang`, `initLang` and Bangla are deleted.

### Token discovery at runtime (replaces `app.css?raw`)
`tokens.ts` gets `scan(doc)`. It walks `doc.styleSheets`, recursing into grouping rules (`@layer`, `@media`), with access wrapped in try/catch for cross-origin sheets. It collects custom property names from rules whose `selectorText` matches `:root|:host|\[data-`, cached per document in a `WeakMap`. Colour candidates are the names whose value on `documentElement` parses as a colour via `toHex`. Radius candidates are `--radius-*`. Matching resolves each candidate on the selected element as before. The scan is cached per document and refreshed at most once a second, so HMR style edits show up. Utility names come from Tailwind's theme convention (`--color-X` gives `X`, `--radius-X` gives `X`).

Tailwind 4 emits theme variables only when they're used, so an unused token can't be matched. That's acceptable, because the inspector only ever looks at values that are in use. The "no token" mark appears only when the document defines at least one colour token, so a fresh project isn't covered in red.

### Spacing step
`code.ts` reads `getComputedStyle(doc.documentElement).getPropertyValue('--spacing')`. A `rem` value is converted to px using the root font size, and the default is 4.

### Removed inspector features
The type-utility list and lookup go from `read.ts`, the chip from `Panel.svelte`, and the type-utility shortcut from Tailwind output (the arbitrary `text-[..] leading-[..] font-* tracking-[..]` path is always used).

### Neutral names
Storage keys become `sim` (settings) and `sim-code` (code format). `package.json` name becomes `device-simulator`. Titles become "Device simulator" (shell) and "Preview" (project).

## Risks / Trade-offs

- [`source(none)` / `@source not` syntax drifts between Tailwind versions] → the installed Tailwind is 4.3. Verify by grepping the built CSS: `bg-brand-tint` must appear only in the simulator chunk.
- [CSS from the `(sim)` layout could leak into `/preview` during client-side navigation] → it can't, because the iframe loads `/preview` with a full document load and the simulator never navigates there in-page.
- [Cross-origin stylesheets (for example Google Fonts CSS) throw on `cssRules`] → each sheet is wrapped in try/catch and skipped.
- [Copying misses a stray reference] → the final search task enforces the "No V Card content" scenario.

## Migration Plan

Nothing to migrate. This creates a new folder and leaves the V Card app as it is. To roll back, delete the new folder.
