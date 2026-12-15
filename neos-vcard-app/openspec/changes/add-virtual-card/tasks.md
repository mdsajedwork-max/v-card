## 1. Gear model

- [x] 1.1 Remove the shipping status and outcome from `src/lib/gear-rules.ts` and `src/lib/gear.svelte.ts` (sample keychain becomes added); drop shipping branches in `GearAdd.svelte`, `routes/preview/g/[code]` and the Gears status chip; update `add-gear-pairing`'s spec to withdraw "Shipping item turns active"; verify `npm run check` passes
- [x] 1.2 Add pure `cardFor` (gear, ties, active id, profile id) to `gear-rules.ts` and a store wrapper; update `scripts/check-gear.ts` (no shipping cases; cardFor tied, follow-active, other profile, keychain only, none); verify the self-check passes

## 2. Virtual card

- [x] 2.1 Create `src/lib/VirtualCard.svelte` with `NfcCard`'s box and text positions, flat surface, dashed outline, muted logo, "Virtual" tag, no motion; add en and bn strings; verify `npm run check` passes and grep finds no hex colours

## 3. Use it

- [x] 3.1 `ProfileHeader`: owner profiles use `cardFor`, contacts their own finish/texture, else `VirtualCard`, so the photo always overlaps a card; verify `npm run check` passes
- [x] 3.2 `HomeHero`: `cardFor(active)`, else `VirtualCard` with no motion or X-ray, and Get the real card under it opening the Shop tab; verify `npm run check` passes
- [x] 3.3 Me: Get the real card under the header when the shown profile is cardless; Gears: empty My gears with the virtual card, a line that the app works without gear, Add a gear and Get the real card; add en and bn strings; verify `npm run check` passes

## 4. Verify

- [x] 4.1 Run all `scripts/check-*.ts`, `npm run check` and `npm run build` with zero errors; the user checks against specs/virtual-card/spec.md (no gear, keychain only, one card tied to one profile, adding a card, a cardless person after a bump, both themes)
