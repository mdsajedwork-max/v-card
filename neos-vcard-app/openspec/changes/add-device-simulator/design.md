## Context

The app is an empty SvelteKit 3 + Svelte 5 scaffold: a root `+layout.svelte` (loads `app.css`, starts i18n, renders the skip link) and a single "Coming soon" `+page.svelte`. Tokens and utilities live in `src/app.css`. Every breakpoint there is a viewport media query (`@media (width < 640px)`, Tailwind `sm:`/`md:`, the `display-xl` scale). Strings go through `src/lib/i18n.svelte.ts`, which stores the language in `localStorage` (`vc-lang`). See proposal.md for motivation and specs/device-simulator/spec.md for behaviour.

## Goals / Non-Goals

**Goals:**
- The project renders at the simulated viewport with real media queries.
- The chrome reads as part of V Card: hairlines, `ground-alt` surfaces, orange only for the active state.
- Minimal code: no new dependencies, as few files as possible.

**Non-Goals:**
- Device bezels, notches, user-agent or touch emulation, or device pixel ratio.
- Language and ground controls in the simulator: removed at the user's request.
- What the project at `/preview` contains.

## Decisions

### Iframe, not a resized div
The preview is `<iframe src="/preview">`. An iframe's viewport is its own box, so every viewport media query in `app.css` fires at the simulated size.
- Alternative: a resized div with container queries. Rejected because every breakpoint in the system would need rewriting as `@container`, and the landing page's patterns could no longer be reused.

### Routes
`/` is the simulator and `/preview` is the project. The shared `+layout.svelte` stays as it is because it is light (CSS, i18n, skip link) and both pages need it. Both pages prerender under `adapter-static`.

### One file for the simulator
The whole simulator lives in `src/routes/+page.svelte`, with state in Svelte 5 runes (`$state` for width, height, zoom and collapsed; `$derived` for scale, breakpoint name and active preset). Split it into components only if the file becomes hard to read.
- Alternative: a `src/lib/simulator/` component set. Rejected for now because each component would have only one user.

### Zoom by transform
The iframe keeps its real `width` and `height`. A wrapper applies `transform: scale(s)` with `transform-origin: top left`, and an outer box is sized to `w*s x h*s` so layout and scrolling use the scaled size. In Fit, `s = min(1, canvasW / w, canvasH / h)`, where the canvas size comes from a `ResizeObserver` (via `bind:clientWidth/clientHeight`). In 100%, `s = 1` and the canvas uses `overflow: auto`.

### Drag resize
Pointer events with `setPointerCapture` on three handles (right, bottom, corner). Each delta is divided by `s`, the result is clamped to 320 through 2560, and the width snaps to the nearest of [640, 760, 860, 1264] when within 8px. During a drag, the iframe gets `pointer-events: none` so it does not swallow the pointer.

### Presets
Presets are one data array in the page (name, width, height, icon). Phones and tablets use portrait CSS viewport sizes; laptops use their default scaled resolution. Adding a device is one row.

### Persistence
The settings `{w, h, zoom, collapsed}` are stored as JSON under `vc-sim` in `localStorage`. Every read and write is wrapped in try/catch with defaults, the same pattern as i18n.

### Chrome styling
| Element | Treatment |
| --- | --- |
| Shell | `data-theme="white"`, full viewport height, grid `[panel 280px][canvas 1fr]` |
| Panel and toolbar | `bg-ground` with `border-line` hairlines, `label` and `caption` utilities |
| Canvas | `bg-ground-alt` with a faint dot grid drawn from `--line` |
| Frame | `rounded-lg` plus `shadow-card` (the one lifted object), and a 1px `line` border |
| Active preset, segment or zoom | `bg-brand-tint` and `text-brand-ink` |
| Inputs | 44px tall, `border-line-control`, `rounded-sm`, `tabular-nums` |
| Icons | `@hugeicons/svelte`, 20px, 1.5 stroke |
| Handles | `line-control` grips, turning `brand` on hover and while dragging |

The zoom segmented control is a radio group, so they get native keyboard support.

## Risks / Trade-offs

- [Simulated width is not a real device: no touch, DPR or UA] → acceptable for layout testing, and the non-goals state it.
- [Large frames in Fit render tiny text] → switch to 100% and scroll.

## Migration Plan

The placeholder content moves from `/` to `/preview`. Nothing external links to `/`, so rollback is reverting the commit.
