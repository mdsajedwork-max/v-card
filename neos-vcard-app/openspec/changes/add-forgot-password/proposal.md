## Why

"Forgot password?" on the login page links back to the login page itself, so someone who cannot remember their password has no way back in. In Bangladesh many people sign in with a phone number, so the reset has to work by SMS code as well as email. This change builds the reset flow as UI; no code is really sent while the app has no backend.

## What Changes

- "Forgot password?" on login opens a reset page, with the phone or email from the login field already filled in.
- Step 1, Find your account: phone or email, then Send code. The page checks the format (an email, or an 11-digit Bangladeshi mobile number starting 01) and says what is wrong.
- Step 2, Enter the code: "We sent a 6-digit code to …" with the address partly hidden, six digit boxes (paste fills all, typing moves on, Backspace moves back), a Resend link that unlocks after 30 seconds, and Change (back to step 1). A wrong code says so; the demo code is shown in a small note.
- Step 3, New password: new password and confirmation with show/hide and the same live rules as Change password; Save sets the password.
- Done: "Password reset", then Sign in takes the user to login with their phone or email filled in.
- Same layout as login and register (logo, form, card stage), reachable signed out, no top bar or bottom navigation, Back on every step. English and Bangla.

## Capabilities

### New Capabilities
- `password-reset`: finding the account, the one-time code, the new password and the outcome.

### Modified Capabilities
(none: login is specified in unarchived changes; its Forgot password link only gets a real target)

## Impact

- New route `src/routes/preview/forgot/+page.svelte` (one page, three steps and done).
- Login (`src/routes/preview/login/+page.svelte`): Forgot password links to it; the typed phone or email is shared through session state (not the URL), so both pages show it.
- Layout (`src/routes/preview/+layout.svelte`): `forgot` joins the pages open while signed out.
- `session.svelte.ts`: the shared login id and the demo reset code; saving sets `DEMO.password` for this session, like Change password.
- i18n strings (en and bn). No new dependencies.
