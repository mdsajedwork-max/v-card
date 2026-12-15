## 1. Reading values

- [x] 1.1 Create `src/lib/inspector/read.ts` with `toHex`, `facts(el, win)` (size, box, layout, type, colour, appearance, classes, type utility) and `css(section)`; verify `npm run check` passes
- [x] 1.2 Add `distances(a, b)` to `read.ts` covering the gap, containment and partial-overlap cases, with an assert-based self-check `src/lib/inspector/read.check.ts` run with `node src/lib/inspector/read.check.ts`; verify it passes
- [x] 1.3 Create `src/lib/inspector/tokens.ts` that reads token lists from `app.css?raw` and matches colours (per element) and radii (semantic names before `art-`); verify `npm run check` passes

## 2. Shell wiring

- [x] 2.1 In `+page.svelte`, add the `inspect` state (saved in `vc-sim`), the toolbar toggle with `aria-pressed`, and the right panel slot that narrows the canvas; verify `npm run check` passes
- [x] 2.2 Attach and detach the capture-phase listeners (pointermove, pointerdown, mousedown, click, auxclick, keydown) on iframe `load` and on inspect toggle, setting `hovered` and `selected`; verify `npm run check` passes
- [x] 2.3 Add the rAF-throttled `refresh` driven by iframe scroll (capture), resize, a ResizeObserver on the selection and scale changes, clearing a disconnected selection; verify `npm run check` passes
- [x] 2.4 Add keyboard navigation (ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Esc) shared by both documents, ignoring text fields, plus clearing on a canvas click outside the frame; verify `npm run check` passes

## 3. Overlay and panel

- [x] 3.1 Create `Overlay.svelte`: hover outline and label, selection outline, margin and padding shading, and distance lines with labels, all scaled by `scale` and using tokens only; verify `npm run check` passes and grep finds no hex colours
- [x] 3.2 Create `Panel.svelte`: empty state, element and breadcrumb, size, box-model diagram, layout, typography, colour swatches with token chips or "no token", appearance and classes; verify `npm run check` passes
- [x] 3.3 Add click-to-copy on every value, token and class, per-section "Copy CSS", the clipboard fallback and the `aria-live` "Copied" message; verify `npm run check` passes
- [x] 3.4 Add the simulation note and all inspector strings in `en` and `bn` in `i18n.svelte.ts`; verify `npm run check` passes

## 4. Code export

- [x] 4.1 Create `src/lib/inspector/code.ts` with CSS, Tailwind and Flutter generators that use token matches; verify `npm run check` passes
- [x] 4.2 Add the Code section (format control, saved choice, code block, copy) after Element in `Panel.svelte`, with en and bn strings; verify `npm run check` and `npm run build` pass

## 5. Verify

- [x] 5.1 Run `npm run check` and `npm run build` with zero errors and confirm `/preview` source is unchanged; the user checks the UI manually against specs/design-inspector/spec.md
