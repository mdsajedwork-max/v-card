## 1. Data

- [x] 1.1 Add `visibility: 'public' | 'hidden'` (default Public) to the user's own profiles in `src/lib/profile.svelte.ts`, including new and copied profiles; verify `npm run check` passes
- [x] 1.2 Add optional `others` profiles to `Contact` and give sample nearby people and a few saved contacts Public and Hidden extras; extend `scripts/check-contacts.ts` so every extra has an id, label and vis; verify the self-check and `npm run check` pass
- [x] 1.3 In `src/lib/saved.svelte.ts` add per-contact saved extras and declined ids, `offerFor`, `saveExtras`, `decline`, and clear both on remove; make Home search match saved extras; verify `npm run check` passes

## 2. Owner setting

- [x] 2.1 Show and change Public / Hidden on each row of the profile switcher with a two-state toggle (a VisibilityMenu would be clipped inside the switcher popover); add en and bn strings; verify `npm run check` passes

## 3. Offer sheet

- [x] 3.1 In `src/lib/PersonProfile.svelte`, after Save open a native `<dialog>` bottom sheet listing `offerFor(c)` with ticked checkboxes, Save and Not now; record unticked or dismissed ones as declined; skip the sheet when nothing is offered; add en and bn strings; verify `npm run check` passes

## 4. One contact, many profiles

- [x] 4.1 Add the "+n" mark to `src/lib/ContactRow.svelte`; verify `npm run check` passes
- [x] 4.2 For a saved contact with extras, render each saved profile as a scroll-snap page in `PersonProfile`, with dots, arrow buttons, arrow keys, a "Profile i of n" live label, and the bottom bar following the shown page; no motion under reduced motion; verify `npm run check` passes

## 5. Verify

- [x] 5.1 Run `npm run check` and `npm run build` with zero errors; the user checks on a phone against specs/save-other-profiles/spec.md (bump and save with and without extras, Not now, Home row "+n", swiping, removing)
