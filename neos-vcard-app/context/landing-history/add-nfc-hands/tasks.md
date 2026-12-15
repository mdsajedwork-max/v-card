## 1. Line art

- [x] 1.1 Generate `src/lib/components/ui/HandLineArt.svelte` from `static/hand with phone.svg`: drop the background rect and the leaf, glare, highlight and shadow layers; keep the other paths in paint order with `fill="var(--ground)"`, white stroke and round joins; crop the viewBox to the art; take a `reveal` prop (0..1) that traces each outline with a glowing orange tip, shapes ordered bottom (sleeve) to top (phone); verify `npm run check` passes

## 2. Section 3 integration

- [x] 2.1 Place two `HandLineArt` instances in `NfcExplainer.svelte`'s stage, outside the left and right frame lines (right one mirrored, since the source art already points right), tilted about 15 degrees toward the card, arms running off-screen; `aria-hidden`; shown only at `min-width: 1456px`; no horizontal scroll; verify via check/build
- [x] 2.2 Drive `reveal` from the section's scroll progress (`span(0.36, 0.98)` of `q`), fully drawn without JS or under reduced motion; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (at 1920px and 1536px: placement and draw, stop mid-way, scroll up; at 1366px and on mobile: no hands); record the result before archiving
