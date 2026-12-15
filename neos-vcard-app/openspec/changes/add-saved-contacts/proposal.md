## Why

Saving someone by tapping their V Card is the core loop of the product, but the app has nowhere to see who you saved. Home is the natural place: the first thing a user sees should be the people they have collected, shown as the cards they tapped.

## What Changes

- Home replaces its "coming soon" content with **Saved contacts**: a heading with the contact count, then a grid of contact tiles sorted A to Z by name.
- Each tile has the person's V Card face at the top (the landing page's card design: same finishes, materials, logo, NFC mark, name and occupation on the face) and a body with **name, phone number and occupation**.
- The layout adapts: 1 column on phones, 2 on tablets, 3 from 860px, 4 from 1264px.
- The phone number is a call link. Tapping the rest of the tile does nothing yet; a contact detail view is a later change.
- An empty state ("No saved contacts yet" plus one line on how saving works) shows when the list is empty.
- Contacts come from local mock data until there is a backend. Search, sorting options and editing are out of scope.

## Capabilities

### New Capabilities
- `saved-contacts`: the Home list of contacts the user saved from other people's cards: tile content, card face, responsive grid, call link, ordering and empty state.

### Modified Capabilities

## Impact

- New `src/lib/NfcCard.svelte` (front face of the landing card, copied from `../neos-vcard`, which stays read-only), `src/lib/contacts.ts` (mock data and type), `src/lib/ContactTile.svelte`.
- `src/lib/Logo.svelte`: accent and muted colours become overridable (`--logo-accent`, `--logo-muted`) as on the landing page, so the logo stays visible on light card finishes.
- `src/routes/preview/+page.svelte`: renders the contact list instead of the placeholder.
- `src/lib/i18n.svelte.ts`: heading, count, empty-state strings (en and bn).
- No new dependencies.
