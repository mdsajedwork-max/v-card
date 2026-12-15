## 1. Logo data

- [x] 1.1 Copy `../neos-vcard/src/lib/data/logo-paths.ts` to `src/lib/logo-paths.ts` unchanged and verify `npm run check` passes

## 2. Splash component

- [x] 2.1 Create `src/lib/Splash.svelte` with the black-theme overlay, centred logo at `min(60vw, 280px)`, the outline and fill SVG layers using token colours, `aria-hidden`, and the `html.js:not(.reduced)` display rule with the 4s CSS safety net; verify `npm run check` passes
- [x] 2.2 Add the WAAPI timeline from design.md (staggered stroke draw with one easing, NEOS fade, fill/outline crossfade, hold, fade + scale exit) and remove the overlay when all animations finish; verify `npm run check` passes
- [x] 2.3 Add skip on `pointerdown` / `keydown` / `wheel` / `touchstart`, lock `html` overflow while running, and clean up listeners and overflow on finish and on destroy; verify `npm run check` passes

## 3. Integration

- [x] 3.1 Mount `<Splash />` in `src/routes/preview/+page.svelte` (not the root layout) and verify `npm run check` and `npm run build` both pass
- [x] 3.2 Hand off to the user for a manual check in the simulator: splash plays inside the device frame, the shell shows none, a tap skips it, and reduced motion shows no splash
