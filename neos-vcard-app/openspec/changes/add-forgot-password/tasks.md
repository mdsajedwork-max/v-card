## 1. Entry

- [x] 1.1 `session.svelte.ts`: `login` shared id and `DEMO.code`. Login binds its field to `login.id` and Forgot password links to `/preview/forgot`; the layout adds `forgot` to the pages open while signed out. Verify: `npm run check` passes.

## 2. Reset page

- [x] 2.1 `/preview/forgot` step 1 (find: format check, Send code) and step 2 (code: masked address, six boxes with typing, Backspace and paste, wrong-code error, 30s Resend, Change), in the login layout with `LoginStage` and Back. Verify: `npm run check` passes.
- [x] 2.2 Step 3 (new password with show/hide and live rules, Save sets the password) and Done (Password reset, Sign in to login with the id filled). Verify: `npm run check` and `npm run build` pass.
- [x] 2.3 en and bn strings for every step. Verify: `npm run check` passes.

- [x] 2.4 Try another way on the code step: a ways list (Get a code; Tap your V Card or tag when there is gear) and a tap step (animation, Web NFC with Start, simulator tap, not-linked error, no-NFC note, demo Simulate gear tap). Verify: `npm run check` and `npm run build` pass.

## 3. Check

- [ ] 3.1 Manual check by the user: prefilled id, bad format, wrong code, paste, resend after 30s, rules, sign in with the new password, verify by tap (simulator and a phone with NFC), phone layout with the keyboard open.
