## 1. Data and card face

- [x] 1.1 Create `src/lib/data/cards.ts` with the five variants (finish, texture, key) and add EN/BN strings (names, materials, descriptions, spec rows, shared features, "Order this card", indicator) to `i18n.svelte.ts`; verify `npm run check` passes
- [x] 1.2 Add a `texture` prop (`pvc`, `metal`, `bamboo`) to `NfcCard.svelte` with CSS-only brushed-metal and wood-grain overlays; verify via check

## 2. Showcase section

- [x] 2.1 Create `CardShowcase.svelte` (id `cards`, white ground, `vc-frame`) with static markup listing every variant as card plus specs (the no-JS / reduced-motion fallback); mount it after the hero in `+page.svelte`; verify via check/build
- [x] 2.2 Animated mode (JS, no reduced motion): tall section with a sticky 100vh stage; specs left, stack right (stack above specs under 860px); scroll progress 0..5 drives the front card's 3D flip, the stack stepping forward and the "n / 5" indicator; verify via check
- [x] 2.3 Spec panel sync: the current variant's block cross-fades in (opacity plus 8px), `aria-live="polite"` on the name; verify via check
- [x] 2.4 Hero-to-stack travel: measure fan-slot and stack rects on load and resize; while scrolling from the hero to section 2, hide the hero fan and move the showcase cards along the staggered wavy, swaying path; reverses on scroll up; verify via check
- [x] 2.5 Keyboard focus on "Order this card" scrolls to that variant; 0.8 viewport per step under 640px; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (desktop and 360px, EN/BN, scroll down and up, keyboard, reduced motion); record the result before archiving
