## 1. Building blocks

- [x] 1.1 Move the 0/1 dot-matrix canvas out of `BumpDemo.svelte` into `src/lib/DotMatrix.svelte` (field centre, fade radius, exported `ripple`), and use it from BumpDemo with the same look. Verify: `npm run check` passes; the Bump tab looks and ripples as before (manual).
- [x] 1.2 Add `src/lib/stats.ts` (`totals`, `savedByMe`, `trend`) and `scripts/check-stats.ts`. Verify: `node scripts/check-stats.ts` prints OK.

## 2. Hero

- [x] 2.1 Build `src/lib/HomeHero.svelte`: the live card from `heroCard()` printed with the active profile, the three numbers with trends and accessible names, Share card and My QR; phone stack at about half height, two columns from 760px. Verify: `npm run check` passes.
- [x] 2.2 Add the motion: numbers rise in and count up once per visit, faint matrix behind the card with a ripple and spring on card tap, scroll-driven shrink and fade; all off under reduced motion. Verify: `npm run check` and `npm run build` pass.
- [x] 2.3 Put the hero above the search on Home; keep search, list and rail unchanged. Verify: `npm run build` passes.
- [x] 2.4 Add en and bn strings (number labels, trend wording, Share card, Link copied). Verify: `npm run check` passes.

## 3. Check

- [ ] 3.1 Manual check by the user on phone and PC, light and dark, English and Bangla, with reduced motion on and off.
