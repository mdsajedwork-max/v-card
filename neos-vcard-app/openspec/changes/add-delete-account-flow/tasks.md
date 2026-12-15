## 1. State and sheet

- [x] 1.1 `session.svelte.ts`: `paused` with `pause()` and `resume()`, remembered on the device. Settings: Delete account opens a warning sheet (Cancel, Continue); a paused banner with Resume; remove `delete` from `PAGES`. Me: a Paused tag while paused. Verify: `npm run check` passes.

## 2. Flow pages

- [x] 2.1 `/preview/me/settings/delete` (pause offer: Pause my account, I still want to delete) and `/delete/lose` (real counts; Keep my account, Continue), bare with a Back bar. Verify: `npm run check` passes.
- [x] 2.2 `/delete/confirm` (password with show/hide, typed phrase, Delete account disabled until both are right, wrong-password error) and `/delete/done` (goodbye, then sign out to login). Verify: `npm run check` and `npm run build` pass.
- [x] 2.3 en and bn strings for the sheet, pages, banner, tag and phrase. Verify: `npm run check` passes.

## 3. Check

- [ ] 3.1 Manual check by the user: cancel, pause and resume, keep my account, wrong password, wrong phrase, full delete then sign back in.
