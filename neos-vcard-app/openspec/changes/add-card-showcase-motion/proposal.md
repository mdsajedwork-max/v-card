## Why

The user's own card in My cards is a static picture. On the landing page the same card feels premium because it reacts: it tilts toward the pointer and catches a glare. The owner's card deserves that feel in the app, and on phones, where there is no hover, it needs its own way to come alive.

## What Changes

- **PC (760px and up, with a mouse):** the My cards card tilts toward the pointer (up to 9 degrees) with a soft glare that follows it, and eases back flat when the pointer leaves. Same behaviour as the landing page card.
- **Phone and tablet (under 760px):** the card plays a calm product-showcase loop: a slow 3D sway with a light sheen sweeping across its face, about 6 seconds per loop, front face only (no flip).
- The loop runs only while the card is on screen, stops when the user taps the card (it holds still), and never runs with reduced motion. The tilt is also off with reduced motion.
- Only the My cards card moves; collection and contact cards stay still.
- This is a deliberate, recorded exception to the design system's "nothing animates just to decorate" rule, limited to the owner's own card.

## Capabilities

### New Capabilities
- `card-showcase`: motion for the user's own card on the Card tab: pointer tilt and glare from 760px, an idle showcase loop below 760px, and the rules that pause or disable them.

### Modified Capabilities

## Impact

- `src/lib/NfcCard.svelte`: optional `live` prop adding the landing card's tilt handlers back and the showcase loop; off by default so every existing use is unchanged.
- `src/routes/preview/card/+page.svelte`: My cards passes `live`.
- No new dependencies, no data or string changes.
