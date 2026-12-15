## Context

The app's `NfcCard.svelte` is the landing card's front face without tilt: finish classes, texture layers, a static `.glare` radial gradient, logo, NFC mark, name and meta, container-query text. The landing original drives tilt with `--rx` / `--ry` / `--gx` / `--gy` CSS variables set on `pointermove` (±9deg, glare at the pointer), `transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry))` with a `--dur-slow` transition, and only when `(hover: hover) and (pointer: fine)` matches and reduced motion is off. The app sets `html.reduced` for reduced motion and zeroes every transition duration under it. The user verifies phone layouts in the desktop simulator with a mouse.

## Goals / Non-Goals

**Goals:** landing-identical tilt on PC; a calm, GPU-friendly loop on phones; existing card uses untouched.

**Non-Goals:** card flip or back side, gyroscope tilt, motion on collection or contact cards.

## Decisions

- **One opt-in prop: `live?: boolean` on `NfcCard`** (default false). Only My cards passes it. Keeps `face` and `band` uses static with zero cost.
- **Mode by width, not by pointer type.** Showcase under 760px, tilt from 760px (`nav` breakpoint). Choosing by `(hover: hover)` would make the simulator, which uses a mouse at phone widths, never show the showcase. The tilt handler still requires `(hover: hover) and (pointer: fine)` on top of the width, so touch PCs simply see a flat card.
- **Tilt:** port the landing handlers as-is (`onMove` / `onLeave`, `--rx` / `--ry` / `--gx` / `--gy`), with the glare gradient reading `--gx` / `--gy` (defaults 50% / 30%, the current static position). Guarded by `matchMedia('(width >= 760px) and (hover: hover) and (pointer: fine)')` and `!html.reduced`.
- **Showcase loop: pure CSS keyframes** on the card, under `@media (width < 760px)` and `:global(html:not(.reduced))`, class `.is-live`:
  - `@keyframes showcase` on `transform`: `perspective(900px)` with `rotateY` 0 → -12deg → 0 → 12deg → 0 and `rotateX` gently 0 → 4deg → 0 → -3deg → 0, 6s, `ease-in-out`, infinite. Starts and ends at 0 so loops join seamlessly.
  - A separate `.sheen` layer: a narrow diagonal white gradient (`rgba(255,255,255,0.18)`) translated from -120% to 120% across the face over the same 6s, visible only in the middle third of the loop, with `mix-blend-mode: soft-light` so it reads on dark and light finishes.
  - Only `transform` and `opacity` animate, so it stays on the compositor.
- **Pause off screen:** an `IntersectionObserver` in `NfcCard` (only when `live`) toggles an `is-paused` class → `animation-play-state: paused` on the card and sheen.
- **Tap to hold:** `pointerdown` under 760px sets a `held` state → same `animation-play-state: paused`, so the card stays at its current angle. Resets when the page is left (component state).
- **Recorded exception:** the design system allows one decorative loop (the marquee). This adds a second, scoped to the owner's own card, paused off screen, stoppable by tap, and absent under reduced motion.

## Risks / Trade-offs

- [Loop distracts on a page the user lingers on] → Small angles, 6s period, sheen only one third of the time, tap stops it.
- [Pausing mid-sway holds the card slightly turned] → Max 12deg, still readable; matches "holds still" rather than snapping flat.
- [Width-based mode differs from real device capability on large tablets] → Tablets from 760px get the tilt path; without hover they see a flat card, which is acceptable.
