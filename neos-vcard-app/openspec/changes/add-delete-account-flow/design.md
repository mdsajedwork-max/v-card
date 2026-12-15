## Context

Settings (`/preview/me/settings`) is a bare page with a Back bar; its Delete account link goes to the placeholder `[page]` route (`delete` in `PAGES`). Bottom sheets elsewhere are native `<dialog>`s styled as sheets (Report/Block in `PersonProfile`, Gears Details). Session state (`session.svelte.ts`) remembers sign-out in `localStorage`; `DEMO.password` is the mock password (used by Change password). Counts: `store.profiles`, `cvs`, `allContacts()`, `feed.posts` by `author.profileId`, `owned` gear. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- A clear, calm four-step flow with an honest off-ramp (pause) and real numbers.
- Pause as real mock state, visible where it matters.

**Non-Goals:**
- Actually deleting data, server-side grace periods, or emails.
- Strangers' view of a paused profile beyond the copy (there are no real strangers in the mock).

## Decisions

1. **Routes.** `/preview/me/settings/delete` (pause offer), `/delete/lose`, `/delete/confirm`, `/delete/done`, each a bare page with the Settings-style Back bar (added to the layout's bare list). `delete` is removed from `PAGES` so its placeholder is not prerendered. The flow uses `goto` between steps; Back uses history.
2. **Sheet.** Settings owns a `<dialog>` sheet like the Report sheet: warning icon, title, one-line body, Cancel (secondary) and Continue (critical-styled). Continue navigates to the pause offer.
3. **Pause state.** `session.paused` with `pause()`/`resume()`, stored under its own `localStorage` key next to the signed-out flag. Settings shows a banner above the groups when paused (brand-tint band, short text, Resume). `ProfileView` shows a small "Paused" tag next to the profile type when paused.
4. **Loss summary.** A list with an icon per row and the counts from the stores (profiles, CVs, saved contacts, posts with likes and comments, gear), plus a closing line that cards and tags stop working.
5. **Confirm.** Password field with show/hide (same field style as Change password) and the phrase field; the expected phrase is a string in i18n (`del_phrase`), compared trimmed and lower-cased. Wrong password: error under the field. Delete account uses the critical button style.
6. **Done.** Goodbye screen (icon, "Account deleted", one line) for ~2s, then `signOut()`, which sends the user to the login page through the layout.

## Risks / Trade-offs

- [A fake delete could confuse testers] → the screens use the real wording; the spec records the mock behaviour, and the demo account signing back in shows nothing was removed.
- [Too many steps annoy people who really want to leave] → each step is one screen with one main decision; no extra questions (no "why are you leaving" survey).
