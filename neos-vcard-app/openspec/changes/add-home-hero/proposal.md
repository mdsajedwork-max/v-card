## Why

Home opens straight into a contacts list, so nothing reminds the user what they bought or that it is working for them. A hero that shows their own live V Card and how many people viewed, tapped and saved them this week turns the first screen into the reason to keep the card, which is the app's main selling moment.

## What Changes

- A hero at the top of Home, about half the screen on phones, above the contact search:
  - the user's own live V Card, large, printed with the active profile (the card tied to the active profile in Gears, else their first card);
  - a strip of three totals with their change from last week: Engagement (likes, comments, shares and other reactions added up), Saved you, and You saved (the real saved-contacts count); Engagement and Saved you are sample data until Insights exists;
  - Share card (device share sheet, or copy the profile link) and My QR.
- From 760px the hero becomes two columns: the card left, numbers and actions right. No greeting (removed by review).
- Subtle motion: the numbers and actions rise in on load and the numbers count up once, a faint brand dot matrix sits behind the card and a tap on the card sends one ripple through it with a small spring, and the hero eases smaller and fainter as the user scrolls into contacts. Nothing moves under reduced motion.
- Works in light and dark themes and in English and Bangla.

## Capabilities

### New Capabilities
- `home-hero`: the Home hero: content (card, weekly numbers, actions), layout on phone and PC, which card and profile it shows, sample stats, motion and reduced-motion behaviour.

### Modified Capabilities
(none: the Home and contacts specs are in changes that are not archived yet, so the hero is stated as its own capability above the existing list)

## Impact

- `src/routes/preview/+page.svelte`: the hero above the search and list.
- New `src/lib/HomeHero.svelte`; the dot-matrix ripple from `BumpDemo.svelte` moves into a shared `DotMatrix.svelte` both use.
- New sample weekly stats per profile (`src/lib/stats.ts`) with a Node self-check.
- `NfcCard.svelte` reused as is (live motion); `profile.svelte.ts` for the active profile and the tied card.
- i18n strings (en and bn). No new dependencies (GSAP is already installed).
