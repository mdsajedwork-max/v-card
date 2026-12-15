## Why

A new account lands straight on Home, with no idea what a V Card is or how a tap works, and no nudge to pair the card they may already hold. A short first-run flow right after registration explains the product in one look and gets their gear added before they start.

## What Changes

- After **Create account**, a new account opens **onboarding** instead of Home: up to three full pages without the top bar or bottom navigation.
- **Page 1, Meet V Card**: a short, video-like introduction on the black dot field that plays and loops on its own. The bamboo card drops in fast from the top and spins; the other designs unfold from behind it like a hand of playing cards; one card rises out of the fan, turns to X-ray line art and a phone taps it (the "how it works" moment), then it fills back with colour, the fan gathers and the scene starts again. A short caption follows each beat. **Continue** (to page 2) appears only when the first play ends.
- **Page 2, Add a gear**: the existing Add a gear flow (tap, QR, set-up), with **Skip** at the top. Adding a gear, or Skip, goes on to page 3 instead of My gear.
- **Page 3, Set up your profile**: if the profile is missing any of name, occupation, phone or city, a short form asks for them (prefilled with what is there) plus an optional bio; **Save and finish** or **Skip** opens Home. A profile that already has them goes straight to Home.
- **Skip** on both pages is plain text with a right arrow icon (not a filled or outlined button): page 1 skips to page 2, page 2 to page 3, page 3 to Home.
- Under reduced motion page 1 is still: the designs fanned out and one frame of the tap, with Continue shown at once.
- Sign in (demo account) still goes straight to Home. Mock only: nothing is remembered, as with registration.

## Capabilities

### New Capabilities
- `onboarding`: the first-run flow after registration, its two pages, Skip and Continue, and the reduced-motion version.

### Modified Capabilities
(none archived: registration's "open Home" now opens onboarding, and Add a gear gains an onboarding mode; both live in unarchived changes, add-registration and add-gear-pairing)

## Impact

- New `src/routes/preview/welcome/+page.svelte` (Meet V Card), `src/routes/preview/welcome/gear/+page.svelte` (Add a gear in onboarding) and `src/routes/preview/welcome/profile/+page.svelte` (basic profile); a new intro scene component in `src/lib` (replacing the first-cut card ring).
- `src/lib/GearAdd.svelte`: an onboarding mode (Skip at the top, exits to the profile step).
- `src/routes/preview/register/+page.svelte`: success goes to `/preview/welcome`.
- `src/routes/preview/+layout.svelte`: `/preview/welcome` shown bare.
- Reuses `NfcCard`, `NfcLineArt`, `HandLineArt`, `DotMatrix` and GSAP; i18n strings (en and bn). No new dependencies.
