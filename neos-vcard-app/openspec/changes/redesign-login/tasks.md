## 1. Stage

- [x] 1.1 Build `src/lib/LoginStage.svelte`: dark stage with `DotMatrix`, X-ray card (`NfcLineArt`) over the real card (`NfcCard`), trace-in on open, name from the typed id with a ripple per keystroke, NFC pulse and turn on password focus, shake on error, fill + ripple + lift on success (returns a promise), all still under reduced motion. Verify: `npm run check` passes.

## 2. Page

- [x] 2.1 Rebuild `src/routes/preview/login/+page.svelte`: stage on top under 760px and on the left from 760px, the existing form beside or below it, wired to the stage (focus, typed id, shown password, error, success then Home). Verify: `npm run check` and `npm run build` pass.

## 3. Check

- [ ] 3.1 Manual check by the user: sign out and back in on phone and PC, typing, password focus and show, blank error, reduced motion.
