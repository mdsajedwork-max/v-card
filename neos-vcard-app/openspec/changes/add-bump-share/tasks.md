## 1. Prerequisite

- [ ] 1.1 Archive `add-app-home`, `add-app-navigation` and `add-qr-page` in order so `qr-code` exists in `openspec/specs/`; verify `openspec list --specs` shows it

## 2. State and setup

- [x] 2.1 Install `gsap`; verify `npm run check` passes
- [x] 2.2 Remove the interim `src/lib/saved.svelte.ts` store; point Home back at `contacts` and the feed's Saved contacts tab back at contact names; verify `node scripts/check-contacts.ts` and `npm run check` pass
- [x] 2.3 Simplify `src/lib/bump.svelte.ts` to `bump` (person, key), `startBump` cycling through the sample nearby people and `endBump`, with no saving; verify `npm run check` passes
- [x] 2.4 Update en and bn strings: add Cards swapped and the announcement "Cards swapped with {name}", change the tutorial line to swapping, remove Receive only, Saved to your contacts, got your card, already in your contacts and View in contacts; verify `npm run check` passes

## 3. Bump moment

- [x] 3.1 Replace `src/lib/BumpSheet.svelte` with `src/lib/BumpGlow.svelte` (top-edge orange line swept in with GSAP and faded, live announcement "Cards swapped with <name>", no banner, skipped under reduced motion) mounted in `src/routes/preview/+layout.svelte`; verify `npm run check` passes
- [x] 3.2 Listen for the same-origin `vc-bump` message in `src/routes/preview/+layout.svelte`, and move Simulate bump into a "Simulate" section of the simulator's left panel in `src/routes/+page.svelte` (full-width labelled button like Rotate, toolbar icon removed); verify `npm run check` passes

- [x] 3.3 ~~UI warp, sway and ripple~~ tried and dropped at review; remove the `data-bump-warp` markers, the ripple filter and the banner so only the top-edge line remains; verify `npm run check` and `npm run build` pass

- [x] 3.4 In `src/lib/BumpGlow.svelte`, add the matrix ripple: a top-half overlay with `DotMatrix` centred on the top edge, masked to fade by the middle of the viewport, faded in and out with the line, with two rings from the top centre; nothing under reduced motion; verify `npm run check` and `npm run build` pass

## 4. Tutorial

- [x] 4.1 Rebuild `src/lib/BumpDemo.svelte` head to head: always-dark spotlight stage, realistic CSS phones, upper phone upside down, cards clipped inside their own screens, GSAP timeline, pause off screen, `saved` frame under reduced motion, cleanup; verify `npm run check` passes
- [x] 4.2 In `src/lib/BumpDemo.svelte`, replace the Receive only and Share pills on the lower screen with "Cards swapped" and the check (timeline step at 2.2 and the reduced-motion frame updated); keep Try it on the QR page calling `startBump`; verify `npm run check` and `npm run build` pass
- [ ] 4.3 Hand off to the user for a manual check in the simulator: Simulate bump in the left panel on several pages (only the orange line sweeps the top edge, the page does not move, no banner, contacts unchanged), Bump tab at 360Ã—640 and 393 wide without scrolling, phones meeting top to top with no buttons on the screens in both app themes, Try it, reduced motion
