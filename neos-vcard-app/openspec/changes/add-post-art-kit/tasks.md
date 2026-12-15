## 1. Kit data

- [x] 1.1 In `src/lib/post-art/index.ts` add `PICTURES` (an icon per post type, all 28), `PALETTES`, the six motifs, `RECOMMENDED` (three per type) and build `LOOKS` with ids `<type>-<motif>`; add the `OLD` map so `lookOf` accepts the 15 original ids; add look names in en and bn; verify `npm run check` passes
- [x] 1.2 Add `scripts/check-post-art.ts`: every post type has at least 3 looks, recommended ones exist, every old id maps to a look of the same type, ids are unique; verify the self-check passes

## 2. Runtime

- [x] 2.1 Create `src/lib/post-art/kit.ts`: per-card loop (rAF, time kept across pauses), seeded phases, spring helper, the six motif functions returning transforms and opacities only, periodic in time; verify `npm run check` passes
- [x] 2.2 Add tap response (burst at the point, picture spring, particle push) and the shared tilt store (device orientation or pointer, low-pass filtered, one-time iPhone permission on first tap); verify `npm run check` passes

## 3. Card

- [x] 3.1 Rewrite `PostArt.svelte` to draw the three layers in one SVG with the picture as line art, fade in on mount, run the loop only while half on screen (pause in place), still frame under reduced motion; keep the `look`, `title`, `eyebrow`, `size`, `flush` props; verify `npm run check` passes
- [x] 3.2 Delete `motion.css` and `scenes/`; order the picker in `feed/new` by `RECOMMENDED` then the rest then None; update `add-post-art`'s spec for the superseded requirements; verify `npm run check` and `npm run build` pass

## 4. Verify

- [x] 4.1 Run all `scripts/check-*.ts`, `npm run check` and `npm run build` with zero errors; the user checks on a phone against specs/post-art-kit/spec.md (several types and all six motifs, scrolling a card half away and back, tap, tilt with permission on iPhone, reduced motion, old sample posts)
