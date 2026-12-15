## Why

In review, the saved-contacts tiles read as plain and the full card face pulls all the attention: it fills about 70% of each tile and repeats the name, while the information people came for (name, number, occupation) is small caption text with no container. The hierarchy is upside down.

## What Changes

- Each tile becomes a **contact panel** (card surface, hairline border, medium radius) instead of a bare card plus caption.
- The person's card shrinks to a **header band** across the top of the panel: their finish and material with the V Card logo and NFC mark, but no printed name, so it identifies "their card" without competing with the content.
- A **face avatar** overlaps the band's lower edge.
- The information leads: name at heading size, occupation and city muted below, then a hairline and a row with the phone number and two **actions: Call and WhatsApp**.
- The panel lifts slightly on hover, using the design system's card lift.
- Grid columns, A to Z order, heading, count and empty state stay as they are.
- Assumes direction A from exploration (band on a panel), not the row-with-mini-card alternative.

## Capabilities

### New Capabilities

### Modified Capabilities
- `saved-contacts`: tile content changes from full card face plus caption to a panel with card band, avatar and information-first layout; the tile gains a WhatsApp action alongside calling.

## Impact

- Depends on `add-saved-contacts` being archived first (its `saved-contacts` spec is the base this change edits).
- `src/lib/NfcCard.svelte`: gains a band variant (no aspect ratio, no printed name).
- `src/lib/ContactTile.svelte`: rebuilt as the panel.
- `src/lib/contacts.ts`: each contact gets an avatar face index; WhatsApp link helper.
- New `static/profiles.svg` and `src/lib/faces.ts`, copied from `../neos-vcard` (read-only).
- `src/lib/i18n.svelte.ts`: Call and WhatsApp action labels (en and bn).
- No new dependencies.
