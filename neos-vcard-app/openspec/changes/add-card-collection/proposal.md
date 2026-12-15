## Why

The Card tab is a placeholder. A V Card owner should see the card(s) they already have from us and the full collection they could order next, with a direct path to ordering. Until the app has its own checkout, ordering happens on the landing site.

## What Changes

- The Card tab shows two sections:
  - **My cards:** each card the user owns, as the full card face printed with their name and role, with its finish and material, a status (Active or On the way) and the date they got it.
  - **The collection:** all five V Card designs (Matte black PVC, Ember metal, Peach PVC, Sun metal, Umber bamboo) with material and price. Designs the user already owns show a "Yours" chip; the others show **Order this card**.
- **Order this card** opens `https://neos-vcard.vercel.app/?card=<finish>#cards` in a new tab. Today it lands on the landing page's cards section; once the landing page reads `?card=` (a separate change in that project) it opens on that exact card, with no app change.
- Phones show the collection as a horizontal row that snaps one card at a time; 760px and up shows the designs in a grid.
- Data is mock (one owned Active Matte black card); prices stay `৳___` until the business confirms them.

## Capabilities

### New Capabilities
- `card-collection`: the Card tab: the user's own cards with status, the V Card collection with materials and prices, ownership marking and the order link to the landing site.

### Modified Capabilities

## Impact

- `src/routes/preview/card/+page.svelte`: replaces the placeholder.
- New `src/lib/cards.ts` (collection, owned-card mock data, order URL helper).
- Reuses `src/lib/NfcCard.svelte` (full `face` variant).
- `src/lib/i18n.svelte.ts`: section titles, status, material and finish names, chip and button labels (en and bn).
- Landing page (`../neos-vcard`) is not changed; preselecting the card there is follow-up work in that project.
- No new dependencies.
