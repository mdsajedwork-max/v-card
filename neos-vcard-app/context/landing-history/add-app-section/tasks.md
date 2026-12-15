## 1. Content and art

- [x] 1.1 Add EN/BN strings (headline parts, paragraph, stat labels, button, platforms, resume labels and entries) to `i18n.svelte.ts`; verify `npm run check` passes
- [x] 1.2 Write a one-off script that generates `ScreenLineArt.svelte` from `static/Home.svg` and `static/post detais.svg` (drop background, gradients, patterns and images as outline rects, clips and tiny shapes; keep geometry with absolute coordinates; record the top y per path; cap the path count); render-check the outline against the PNGs; verify via check

## 2. Section 7

- [x] 2.1 Create `AppShowcase.svelte` (id `app`, black ground, `vc-frame`): copy, stat cells, button, two phones (line art over the PNG), resume sheet; static fallback (PNGs shown, resume built); mount after `BusinessDashboard` in `+page.svelte`; verify via check/build
- [x] 2.2 Animated mode: pinned stage; step 1 top-to-bottom line draw with orange tips; step 2 feathered colour reveal with the line art dissolving; step 3 the sheet slides out of the Home phone and builds, stats count up, headline phrase glows; 200px hold; all scroll-linked and reversible; verify via check
- [x] 2.3 Mobile (< 860px): Home phone only, sheet overlapping its lower right (fits one screen), stats in two columns, no horizontal scroll; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (1920px, a laptop, 360px; EN/BN; scroll down, stop mid-draw, up; reduced motion); record the result before archiving
