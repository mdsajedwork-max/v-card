## Why

Delete account in Settings opens a "coming soon" placeholder. Deleting an account is final and is often done in a moment of frustration, so the flow should warn first, offer a gentle way to step away without losing anything (pausing), show concretely what would be lost, and only then ask for proof of intent. This change builds that flow as UI; nothing is actually deleted while the app has no backend.

## What Changes

- Delete account opens a bottom sheet warning with Cancel and Continue.
- Continue opens "You don't have to delete": pausing takes every profile offline (cards, tags and the QR show the profile as paused) and keeps everything, and can be undone any time. Main action: Pause my account. Quieter link: I still want to delete.
- Pause my account sets a paused state: Settings shows a "Your account is paused" banner with Resume, and Me shows a Paused tag; Resume clears it.
- I still want to delete opens "What you will lose", listing the user's real counts (profiles, CVs, saved contacts, posts, gear), with Keep my account and Continue.
- Continue opens the confirm page: current password plus typing "yes i want to delete my account" (in the app language, case-insensitive); Delete account stays off until both are right; a wrong password shows an error.
- Delete account shows an "Account deleted" goodbye screen and then signs the user out to the login page. Nothing is deleted: the demo account still signs in.
- Each flow page has Back, and no bottom navigation. English and Bangla.

## Capabilities

### New Capabilities
- `delete-account`: the warning sheet, the pause offer and the paused state, the loss summary, the password and typed confirmation, and the mock outcome.

### Modified Capabilities
(none: Settings is specified in unarchived changes; this flow is its own capability)

## Impact

- Settings (`src/routes/preview/me/settings/+page.svelte`): Delete account opens the sheet; the paused banner with Resume.
- New routes under `/preview/me/settings/delete/` (`+page.svelte` for the pause offer, `lose/`, `confirm/`, `done/`), bare (no top bar or bottom nav); `delete` leaves the placeholder pages.
- `src/lib/session.svelte.ts`: a `paused` flag with pause/resume, remembered like the signed-out state.
- Me: a Paused tag when paused. i18n strings (en and bn). No new dependencies.
