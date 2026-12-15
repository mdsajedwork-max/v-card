## 1. Setup

- [x] 1.1 Remove `data-reveal` from `Hero.svelte` and the `vc-reveal` keyframes/rule from `app.css`; add the inline `reduced` class script to `app.html`; verify `npm run check` passes
- [x] 1.2 Add intro pre-hydration CSS: overlay visible only under `html.js:not(.reduced)`, `display:none` otherwise, plus a 4s safety fade-out keyframe; verify the rules are in the built CSS

## 2. Intro component

- [x] 2.1 Create `Intro.svelte`: fixed overlay with four white panels whose inner edges are 1px `line` hairlines forming an edge-to-edge hash around a `min(340px,72vw)` x 1.586 middle cell, plus a matte `NfcCard` copy in the cell; mount it in `+layout.svelte`; verify via check
- [x] 2.2 Phase 1–2 animations (Web Animations API): lines draw in from the edges, staggered 80ms over 600ms; card fades/scales in 500–1100ms; verify via check
- [x] 2.3 Phase 3: measure the header bottom, hero `vc-frame` edges and centre slot after mount; move the top panel to y=72, side panels to the frame lines, bottom panel off screen (1100–2000ms); stagger header and hero content in (translateY 12px + fade, 60ms); verify via check
- [x] 2.4 Phase 4: FLIP the card copy into the centre-slot rect (1500–2200ms); keep the real centre card hidden until handover; start the other slots stacked (`--spread: 0`) and release them 1800–2400ms; then remove the overlay and unlock scroll; verify via check
- [x] 2.5 Skip and robustness: `pointerdown`/`keydown`/`wheel` finish every animation; resize mid-intro finishes it; scroll locked during the intro; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (desktop and 360px, EN/BN, skip, reduced motion, JS disabled); record the result before archiving
