## Context

`session.svelte.ts` holds `signedIn` (remembered in localStorage) and a `DEMO` login. The layout sends signed-out people to `/preview/login` and shows that page bare. `LoginStage.svelte` is the X-ray card that reacts to typing (`shake`, `success`). Profiles live in `profile.svelte.ts` (`store`), gear in `gear.svelte.ts` (`owned`), contacts in `saved.svelte.ts`. See proposal.md for why.

## Goals / Non-Goals

**Goals:** a register page that reuses login's layout and stage; a new account that shows the app's cardless, contactless first-run states.

**Non-Goals:** email verification, social sign-in, password strength meter, persistence of the new account across reloads.

## Decisions

**Route and access.** `/preview/register`. The layout treats it like login: reachable signed out, shown bare; signed-in visitors go to Home.

**Same layout as login.** The page copies login's structure (stage beside or below, logo, greeting, fields with no box) so both feel like one flow; the stage gets the typed name, `shake()` on a failed submit and `success()` before Home.

**Checks are native first.** `required`, `type="email"`, `minlength="8"` on inputs; on submit the page checks again, sets one message per field (`aria-describedby`, `aria-invalid`) and focuses the first problem. No library.

**Fresh account = reset functions in each store.** `session.register(name, email)` calls `resetProfiles(name, email)` (one empty profile, active), `resetGear()` (no gear, no ties) and `resetContacts()` (no saved contacts), then `signIn()`. Account email is kept on the session for Settings. A reload rebuilds the module state, so the demo comes back.

## Risks / Trade-offs

- [Resetting module state is a mock shortcut] → each store gets one small reset; the real version replaces them with an API call.
- [Sample feed posts by the demo user would still show as "me"] → `me()` reads the active profile, so posts by the old demo name simply read as someone else's.
