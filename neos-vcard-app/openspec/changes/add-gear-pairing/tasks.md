## 1. Gear store and lookup

- [x] 1.1 Create `src/lib/gear.svelte.ts` with reactive owned gear (`id, code, product, status, since`), `add`, `activate`, `unlink`, sample `codes` (new, mine, other's, the shipping keychain) and `lookup(text)` for links and bare codes; move the Gears page and `ProductArt` to it with existing ties still working; verify `npm run check` passes
- [x] 1.2 Add `scripts/check-gear.ts` covering lookup of each outcome, a link vs a bare code, unknown text, activate on shipping and unlink then re-add; verify the self-check passes

## 2. Add sheet

- [x] 2.1 Give `QrScanner` an optional `onread(text)` callback (default behaviour unchanged); verify `npm run check` passes
- [x] 2.2 Create `src/lib/GearAdd.svelte`: native dialog (bottom sheet / centred panel), Tap your gear only when `NDEFReader` exists (scan on press, aborted on close, errors fall back to QR), Scan its QR code, and the result states (new, already yours, someone else's, unknown with Try again); verify `npm run check` passes
- [x] 2.3 Add the set-up step: My default profile, An existing profile (list), A new profile (Empty or Copy; unavailable at the limit with a reason); default and existing add or activate the gear with that tie; verify `npm run check` passes

## 3. New profile from set-up

- [x] 3.1 Add an `onsaved(id)` callback to `ProfileEditor`; from set-up open Me in create mode with a pending gear in `ui`; on save tie the gear to the new profile, on cancel add it on Follow active with a note in My gears; verify `npm run check` passes

## 4. Gears page, link and simulator

- [x] 4.1 On the Gears page add the Add a gear button, Unlink gear per item with a confirm, and the note after a cancelled new profile; verify `npm run check` passes
- [x] 4.2 Add `src/routes/preview/g/[code]` (prerendered for sample codes): owner with a new gear opens set-up, others see the shown profile, unknown says not found; verify `npm run build` writes those pages
- [x] 4.3 Add Simulate gear tap to the dev panel (`vc-gear` message): a read in the open add sheet, else open the next sample gear's link; add en and bn strings for everything above; verify `npm run check` passes

## 5. Verify

- [x] 5.1 Run all `scripts/check-*.ts`, `npm run check` and `npm run build` with zero errors; the user checks on a phone against specs/gear-pairing/spec.md (Android tap where possible, QR on iPhone, each lookup outcome, each set-up choice, cancel, shipping item, unlink)
