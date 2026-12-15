## 1. Content and art

- [x] 1.1 Add EN/BN strings (headline, five steps with title and one line, tidied copy) to `i18n.svelte.ts`; verify `npm run check` passes
- [x] 1.2 Create `StepArt.svelte` with the five illustrations (`step`, `t`, `m` props; `pathLength` strokes in `currentColor` with orange dash tips; per-step brand-colour motion); export the QR path from `NfcCard` for step 03; verify via check

## 2. Section 5

- [x] 2.1 Create `HowItWorks.svelte` (id `how`, white ground, `vc-frame`): headline, timeline, five panels; static vertical list as the no-JS / reduced-motion fallback; mount after `VFeed` in `+page.svelte`; verify via check/build
- [x] 2.2 Animated mode: pinned stage, `f` from scroll per the design (lead-in, 5 steps, 200px hold); track translateX, panel opacity, per-panel draw and motion progress, timeline progress line and active number; verify via check
- [x] 2.3 Mobile layout (< 860px): near full-width panels, compact timeline row, 0.8 viewport per step, no horizontal page scroll; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (1920px, a laptop, 360px; EN/BN; scroll through, stop mid-step, scroll up; reduced motion); record the result before archiving
