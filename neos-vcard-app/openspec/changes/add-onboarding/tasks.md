## 1. Flow

- [x] 1.1 Send Register's success to `/preview/welcome` (replaceState) and add `/preview/welcome` to the layout's bare routes; verify `npm run check` passes
- [x] 1.2 Give `GearAdd.svelte` an `onboarding` mode (text Skip with a right arrow at the top on every step, Back only on inner steps, every exit to My gear goes to Home) and add `src/routes/preview/welcome/gear/+page.svelte` using it; verify `npm run check` passes and `/preview/gears/add` behaves as before

## 2. Meet V Card

- [x] 2.1 (first cut, replaced by 2.3) `src/lib/CardRing.svelte`: the five card designs on a draggable 3D ring with the X-ray tap beat
- [x] 2.2 Create `src/routes/preview/welcome/+page.svelte` with Skip (to Add a gear), the scene, the caption and Continue; add en and bn strings; verify `npm run check` and `npm run build` pass
- [x] 2.3 Build `src/lib/CardIntro.svelte` as in design.md: one repeating GSAP timeline (drop with blur and ripple, spin, unfold into the hero fan, hold with glow, lift and X-ray tap of the loop's card, colour back, gather), the tapped card cycling ember, sun, matte, peach, beat events for the caption, `onfirstplay`, paused when hidden, still fan and tap frame under reduced motion; delete `CardRing.svelte`; verify `npm run check` passes
- [x] 2.4 Use `CardIntro` on the Meet V Card page: captions per beat (en and bn, new drop and fan lines), Continue hidden with its space kept until `onfirstplay`, then shown with one pulse; verify `npm run check` and `npm run build` pass

## 4. Basic profile step

- [x] 4.1 Send Add a gear's onboarding exits and Skip to `/preview/welcome/profile`; create that page (name, occupation, phone, city, bio; prefilled; name and occupation required with messages and focus; Save and finish saves to the active profile and opens Home; Skip to Home; straight to Home when name, occupation, phone and city are all filled); add en and bn strings; verify `npm run check` and `npm run build` pass

## 3. Verify

- [x] 3.1 Run all `scripts/check-*.ts`, `npm run check` and `npm run build` with zero errors; the user checks against specs/onboarding/spec.md (register to Meet V Card, the drop, spin, fan and tap beats, a different card each loop, Continue only after the first play, both Skips, adding a card ends on Home, sign in skips onboarding, reduced motion)
