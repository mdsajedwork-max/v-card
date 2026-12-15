## 1. Routes and i18n

- [x] 1.1 Move the current `src/routes/+page.svelte` content to `src/routes/preview/+page.svelte`; verify `npm run build` emits both `index.html` and `preview.html`
- [x] 1.2 Add simulator strings (panel labels, rotate, zoom, collapse, frame title) to both `en` and `bn` in `src/lib/i18n.svelte.ts`; verify `npm run check` passes (same keys enforced by types)

## 2. Simulator shell

- [x] 2.1 Build the shell layout in `src/routes/+page.svelte`: panel, toolbar and canvas with the iframe of `/preview`, using token classes only; verify `npm run check` passes and grep finds no hex colours in the file
- [x] 2.2 Add size state, the six device presets with icons and active state, clamped W/H inputs and rotate; verify `npm run check` passes
- [x] 2.3 Add Fit and 100% zoom via a scaled wrapper and the canvas size, plus the scale percentage readout; verify `npm run check` passes
- [x] 2.4 Add drag handles with pointer capture, zoom-corrected deltas, clamping and 8px breakpoint snapping; verify `npm run check` passes
- [x] 2.5 Add the size and breakpoint readout and the breakpoint ruler with the active range highlighted; verify `npm run check` passes

## 3. Controls and persistence

- [x] 3.1 Add panel collapse, collapsed by default under 860px; verify `npm run check` passes
- [x] 3.2 Persist `{w, h, zoom, collapsed}` under `vc-sim` with try/catch and defaults; verify `npm run check` passes

## 4. Verify

- [x] 4.1 Run `npm run check` and `npm run build` with zero errors; the user checks the UI manually against specs/device-simulator/spec.md
