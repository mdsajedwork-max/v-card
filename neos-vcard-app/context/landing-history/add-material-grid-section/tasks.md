## 1. Shared data and copy

- [x] 1.1 Move the card colour swatch map from `CardShowcase.svelte` into `cards.ts` and use it there; add `mat_claim`, `mat_more`, `mat_best`, `mat_buy`, `mat_specs` (EN/BN) to `i18n.svelte.ts`; verify `npm run check` passes

## 2. Section 9

- [x] 2.1 Create `MaterialGrid.svelte` (id `materials`, white ground, `vc-frame`): headline; grid of five tiles (card face on a sunken stage, name, material, description, price, card-coloured Buy now with chevron, See specifications link to `#cards`); Matte Black featured (chip, orange edge, glow); responsive 3+2 / 2 / 1 layout; mount after `Comparison` in `+page.svelte`; verify via check/build
- [x] 2.2 Motion: scroll-linked staggered rise on arrival (not pinned); hover lift, card tilt with glare, chevron slide; static without JS or with reduced motion; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (1920px, a laptop, tablet, 360px; EN/BN; hover; reduced motion); record the result before archiving
