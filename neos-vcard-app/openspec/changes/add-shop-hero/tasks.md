## 1. Slides

- [x] 1.1 Give `src/lib/CardIntro.svelte` `playing`, `onend`, `onprogress` and a size override, keeping onboarding unchanged; verify `npm run check` passes and Meet V Card still loops and reveals Continue
- [x] 1.2 Build `src/lib/CardEngrave.svelte` as in design.md (glide, laser name by grapheme, logo and NFC mark, turn to the engraved QR back, return, hold), with `playing`, `onend`, `onprogress`, the profile name or "Your name", and a still frame under reduced motion; verify `npm run check` passes

## 2. Carousel

- [x] 2.1 Build `src/lib/ShopHero.svelte`: black stage, the two slides side by side, glide to the next on `onend` and wrap round, progress bars (buttons, named per slide), swipe, pause off screen and when the tab is hidden, headline and Shop cards per slide, reduced motion with manual change only; add en and bn strings; verify `npm run check` passes
- [x] 2.2 Show `ShopHero` at the top of the Shop tab in `src/routes/preview/gears/+page.svelte`, Shop cards filtering the list to cards; verify `npm run check` and `npm run build` pass

## 3. Verify

- [x] 3.1 Run all `scripts/check-*.ts`, `npm run check` and `npm run build` with zero errors; the user checks against specs/shop-hero/spec.md (auto advance and wrap, bars and swipe, the engraved name, pause off screen, reduced motion, Shop cards)
