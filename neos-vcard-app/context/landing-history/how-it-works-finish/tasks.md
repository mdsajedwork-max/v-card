## 1. Persistence

- [x] 1.1 In `HowItWorks.svelte`, make `panel(i)` return `t = m = 1` for panels left of the centre (`i < fx`). Verify `npm run check` passes.

## 2. Settle detection

- [x] 2.1 Add settle detection: a panel that rests centred for ~120ms raises `reached`, and scrolling back lowers it; pass `done = !animated || i <= reached` to `StepArt`. Verify `npm run check` passes.

## 3. Colour mockups

- [x] 3.1 In `StepArt.svelte`, add the `done` prop, a fill group under the strokes with an opacity transition, and a face helper (clipped `profiles.svg` crop with step-prefixed ids). Verify `npm run check` passes.
- [x] 3.2 Add fills for steps 1-3 (card finishes, phones, screens, received-contact chip, two profiles, viewfinder, cream QR when done). Verify `npm run check` passes.
- [x] 3.3 Add fills for steps 4-5 (profile screen with face and orange Save, contacts with faces, browser window with dots and role field, sun-finish card). Verify `npm run check` and `npm run build` pass.

## 4. Verification

- [x] 4.1 Hand off to the user for manual checks: passed steps stay drawn and coloured, colour fades in only after settling, scrolling up reverses, and the reduced-motion list shows the coloured art. (manual checks pending with user)
