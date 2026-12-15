## Why

The Shop tab opens straight on a product list, so the cards never get the moment that makes them feel premium. A short hero that plays two animated scenes, one after the other, shows what a V Card is and that it carries the buyer's own name before they scroll to buy.

## What Changes

- A **hero** at the top of the Shop tab, above My orders, Cart and the filters: a black stage with the dot field and a soft brand glow, a headline, and **Shop cards** (filters the list to cards).
- A **two-slide carousel**: each slide plays its animation once to the end, then the hero glides to the next slide, which starts playing; after the second it returns to the first. Two story-style bars show progress. Swiping or tapping a bar jumps to that slide and restarts it.
- **Slide 1** is the onboarding Meet V Card scene (bamboo flies in and spins, the fan unfolds, a card goes X-ray and is tapped, the fan gathers), at a smaller size.
- **Slide 2, Your name, engraved**: a blank card glides in, a laser line writes the user's profile name letter by letter, the logo and NFC mark trace in, the card turns to show an engraved QR back, turns front again and holds with "Your name, laser engraved. From ৳1,200."
- Pauses while the tab is hidden or the hero is off screen. Under reduced motion each slide is one still frame and moves only on swipe or a bar.

## Capabilities

### New Capabilities
- `shop-hero`: the Shop tab's hero carousel, its two slides, advancing, controls, pausing and the reduced-motion version.

### Modified Capabilities
(none archived: the Shop tab and the Meet V Card scene live in unarchived changes)

## Impact

- New `src/lib/ShopHero.svelte` (carousel) and `src/lib/CardEngrave.svelte` (slide 2); `src/routes/preview/gears/+page.svelte` shows the hero on the Shop tab.
- `src/lib/CardIntro.svelte`: a size override and an end-of-play callback suitable for the carousel.
- Reuses `NfcCard`, `DotMatrix`, GSAP and `uqr` (already installed) for the QR; i18n strings (en and bn). No new dependencies.
