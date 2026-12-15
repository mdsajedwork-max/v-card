## 1. Account

- [x] 1.1 Add `register(name, email)` and the account email to `src/lib/session.svelte.ts`, with `resetProfiles`, `resetGear` and `resetContacts` in their stores (one empty profile with the name and email, no gear or ties, no saved contacts); verify `npm run check` passes and the profile self-check still passes

## 2. Page

- [x] 2.1 Create `src/routes/preview/register/+page.svelte` with login's layout and `LoginStage`: name, email, password (show/hide, 8+), agree to Terms and Privacy (links), Create account, Already have an account? Sign in; per-field messages, focus on the first problem, shake on failure, colour fill then Home on success; add en and bn strings; verify `npm run check` passes
- [x] 2.2 Let signed-out people reach `/preview/register` bare in `+layout.svelte`; make Register now on the login page a link and drop the "opens soon" note; Settings shows the registered email; verify `npm run check` and `npm run build` pass

## 3. Verify

- [x] 3.1 Run all `scripts/check-*.ts`, `npm run check` and `npm run build` with zero errors; the user checks against specs/registration/spec.md (each field error, success to a fresh Home with the virtual card and no contacts, back to sign in, reload restores the demo)
