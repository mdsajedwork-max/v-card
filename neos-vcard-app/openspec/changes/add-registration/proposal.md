## Why

Anyone can use V Card with only an email, with or without a card, but the app has no way to create an account: the login page's Register now only says registration opens soon. A short, friendly sign-up is the front door for everyone who heard about V Card before owning one.

## What Changes

- **Register now** on the login page opens a new **Register** page (no top bar or bottom navigation, reachable while signed out), with Back to sign in.
- The form asks for **name**, **email**, **password** (at least 8 characters, with show/hide) and **agree to the Terms and Privacy policy** (links to those pages). Errors are shown beside the field, saying what to fix.
- The same card stage as login: the typed name traces onto the X-ray card, and a successful sign-up fills it with colour before Home opens.
- On success the user is **signed in to a new account**: one profile named after them (occupation left empty, everything Public), **no gear** (so the virtual card shows), no saved contacts and no own posts. Settings' account email is the one they registered with.
- A link on the Register page goes back to sign in for people who already have an account.
- Mock only: no email verification, nothing leaves the device; a reload brings back the demo account.

## Capabilities

### New Capabilities
- `registration`: the Register page, its fields and checks, what a new account starts with, and moving between sign in and register.

### Modified Capabilities
(none archived: the login page's Register now changes from a note to a link; login lives in an unarchived change)

## Impact

- New `src/routes/preview/register/+page.svelte`; `+layout.svelte` lets signed-out people reach it and shows it bare.
- `src/routes/preview/login/+page.svelte`: Register now becomes a link; the "opens soon" note goes.
- `src/lib/session.svelte.ts`: `register(name, email)`; a fresh-account reset in the profile, gear and contacts stores.
- `src/lib/LoginStage.svelte` reused as is.
- i18n strings (en and bn). No new dependencies.
