## Why

The simulator's gear tap cycles five fixed codes, so there is no way to try adding a brand-new card again and again. And a tap while signed out goes to login and forgets the card, though an empty card in the hands of someone signed out is exactly the moment to bring them in: they just bought it. This change adds an empty-card tap to the dev tools and carries a signed-out tap through login or registration to a "new gear detected" offer.

## What Changes

- Dev tools: a new **Simulate empty card tap** button. Each press makes a fresh, unclaimed code for a random card, tag or keychain and taps it. The existing Simulate gear tap stays as it is.
- Signed in, an empty card opens Add a gear at set-up (unchanged), and Add a gear's tap step reads an empty-card tap like any other.
- Signed out, an empty card is remembered on this browser tab and the login page opens. Taps of claimed or unknown codes still go to login as today.
- After **login** with a remembered card: a "We detected a new gear" page (product picture, name, code) with **Add it** (Add a gear at set-up for that card, where the user picks the profile it shows) and **Not now** (Home).
- After **registration** with a remembered card: the same page replaces the Add a gear onboarding step after Meet V Card. **Add it** adds the card to the new account's only profile and opens the basic profile step; **Not now** (or Skip) opens the Add a gear onboarding step.
- Answering the page forgets the card. English and Bangla.

## Capabilities

### New Capabilities
- `new-gear-detection`: the empty-card simulator tap, remembering an empty card across sign-in, and the detected-gear offer after login and registration.

### Modified Capabilities
(none: gear, login and onboarding are specified in unarchived changes; their entry points only gain a branch)

## Impact

- Simulator (`src/routes/+page.svelte`): the button, posting `{ type: 'vc-gear', fresh: true }` to the app frame.
- `src/lib/gear.svelte.ts`: `freshCode()` (registers a new code), and the remembered card (`remember`, `found`, `forget`) in `sessionStorage`.
- Layout (`src/routes/preview/+layout.svelte`): handles the fresh tap; `/preview/g/` opens while signed out; after sign-in goes to the detected page when a card is remembered.
- Gear link page (`src/routes/preview/g/[code]/+page.svelte`): signed out with an empty card, remember it and open login.
- `GearAdd.svelte`: reads the fresh tap on its tap step.
- New `src/lib/GearFound.svelte` and routes `/preview/found` (after login) and `/preview/welcome/found` (onboarding); Meet V Card goes to the latter when a card is remembered.
- i18n strings (en and bn). No new dependencies.
