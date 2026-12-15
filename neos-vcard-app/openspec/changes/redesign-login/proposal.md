## Why

The login page is a flat form (logo, greeting, two fields, a button) and is the first screen many people see, yet it shows nothing of what V Card is. The card is the product, and the app already has its live card, the landing page's X-ray line art and the dot-matrix ripple. Building the sign-in around the card waking up makes the first moment feel like the brand and leads straight into Home.

## What Changes

- Login becomes "the card wakes up" (concept A from exploration; the hold-to-tap variant was not chosen):
  - A dark stage on the top half (phones) or left half (PC) shows the user's V Card as X-ray line art over a faint 0/1 field.
  - Typing the email (or phone) traces the card's name line in; every keystroke sends a small ripple through the field.
  - Focusing the password pulses the card's NFC mark and turns the card slightly away; showing the password turns it back.
  - Sign in fills the X-ray into the real coloured card with a matrix ripple, then the card lifts and Home opens.
  - A failed sign-in (blank fields) gives the card a short shake and shows the message under the field.
- The form stays a normal, accessible form below the stage (or beside it on PC): logo, greeting, fields, Forgot password, Sign in, Get one. The demo account stays filled in.
- Reduced motion: the stage shows the finished card, still; sign-in goes straight to Home.

## Capabilities

### New Capabilities
- `login-experience`: the login stage, how typing, focus, success and errors show on the card, the hand-off to Home, layout on phone and PC, and reduced motion.

### Modified Capabilities
(none: the Login requirement lives in an unarchived change, so the new behaviour is stated in `login-experience`)

## Impact

- `src/routes/preview/login/+page.svelte`: new layout with the stage and the form.
- New `src/lib/LoginStage.svelte`: the stage (`NfcLineArt`, `NfcCard`, `DotMatrix`, GSAP).
- Reuses `NfcLineArt.svelte`, `NfcCard.svelte`, `DotMatrix.svelte`; i18n strings unchanged except any new hint text. No new dependencies.
