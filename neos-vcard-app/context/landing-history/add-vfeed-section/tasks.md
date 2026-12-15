## 1. Content and art

- [x] 1.1 Add EN/BN strings (headline, three update types with one line each, platforms, "See the feed", post texts, type tags) to `i18n.svelte.ts`, and create `src/lib/data/feed.ts` (three posts referencing the card holders; five node positions); verify `npm run check` passes
- [x] 1.2 Create `PhoneLineArt.svelte`: body, screen, notch and buttons as `pathLength` paths with a `t` prop and an orange dash tip, plus a slot for screen content; verify via check

## 2. Section 4

- [x] 2.1 Create `VFeed.svelte` (id `feed`, black ground, `vc-frame`): static final layout (headline, type list, platforms, button, phone with all three posts, network fully drawn, visually hidden update list) as the no-JS / reduced-motion fallback; mount it after `NfcExplainer` in `+page.svelte`; verify via check/build
- [x] 2.2 Animated mode: pinned stage, progress per the design (one entry step plus 3 update steps plus a 200px hold); the phone, nodes and lines draw in during the entry step and the headline rises; verify via check
- [x] 2.3 Update steps: sender ring, beam along the sender's line into the phone, the post sliding in at the top while earlier posts move down, the left type becoming active; all scroll-linked and reversible; verify via check
- [x] 2.4 Mobile layout (< 860px): node row above the phone, smaller phone, type list below, 0.8 viewport per step, no horizontal scroll; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (1920px, a laptop, 360px; EN/BN; scroll down, stop mid-step, up; reduced motion); record the result before archiving
