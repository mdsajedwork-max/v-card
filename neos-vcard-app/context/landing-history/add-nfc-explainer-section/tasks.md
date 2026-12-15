## 1. Content and line art

- [x] 1.1 Add EN/BN strings (`nfc_claim`, `nfc_more`, `nfc_body`, `nfc_facts`, `nfc_art_label`) to `i18n.svelte.ts`; verify `npm run check` passes
- [x] 1.2 Create `NfcLineArt.svelte`: 1.586:1 SVG with outline, 4-loop antenna coil, orange chip with bridges, ghost logo/name strokes, `pathLength="1"` paths, non-scaling 1.5px strokes, a `t` prop driving the staggered draw and a `pulse` prop driving the coil pulse; verify via check

## 2. Section 3

- [x] 2.1 Create `NfcExplainer.svelte` (id `nfc`, black ground, `vc-frame`) with the static final layout (title, line art, text, facts) as the no-JS / reduced-motion fallback; mount it after `CardShowcase` in `+page.svelte`; verify via check/build
- [x] 2.2 Animated mode: tall section with a sticky stage; compute `q` from scroll (rAF, passive listener, ResizeObserver re-measure); background white-to-black interpolation; colour face fade plus line-art draw; title and text reveal; coil pulse, all per the design timeline; verify via check
- [x] 2.3 Handoff: mark section 2's front card (`data-front-card`), measure its resting rect, offset section 3's card from that rect to the stage centre (eased with a slight sway, scale to 1.15), and hide section 2's front card while `q > 0`; reverses on scroll up; verify via check
- [x] 2.4 Mobile: 0.8 viewport per step under 640px; check that the stage content fits within `100dvh` minus the header; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (desktop and 360px, EN/BN, scroll down, stop mid-way and up, reduced motion); record the result before archiving
