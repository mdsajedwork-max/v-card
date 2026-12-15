## Why

Home shows saved contacts as large panels in a grid. That is fine for eight people and unusable for eighty: there is no way to find someone except scrolling, and the card-panel look reads as a showcase, not an address book. Home needs to behave like a phone's contacts list.

## What Changes

- **List, not grid:** each contact is a compact row (avatar, name, occupation and city, and one or two contact actions), hairlines between rows, full width at every size; from 860px rows become aligned columns (name, occupation, city, number or email, actions) under column names, so PC screens are not left half empty. The number also shows in the row from 760px.
- **Letter sections:** contacts grouped A to Z under letter headers that stick below the top bar while scrolling; names not starting with a letter go under `#`.
- **A to Z index rail** on the right edge: tap a letter to jump to its section; on touch, drag along the rail to scrub; letters with no contacts are dimmed; the rail hides while searching.
- **Search** field under the heading: filters live by name, occupation, city, number or email, ignoring case, spaces and dashes; results stay in letter sections; a "no matches" message when nothing matches.
- **No card visuals in the list:** the card band, large avatar overlap and any card colour are removed; rows show the person, not their card. Contacts keep their card data for a later detail view.
- **Contact channels:** each contact shares one or two of Call, WhatsApp, Email and LinkedIn; the row shows exactly those, never more than two, in a fixed-width slot so rows line up.
- **More mock contacts:** about 40 sample people across most letters, so the index and search have something to work on.
- Heading, count and empty state stay.

## Capabilities

### New Capabilities

### Modified Capabilities
- `saved-contacts`: tile becomes a plain list row without card visuals; the grid is replaced by a sectioned list; search and the alphabet index are added.

## Impact

- Depends on `add-saved-contacts` then `restyle-contact-tiles` being archived first (they define the `saved-contacts` spec this change edits).
- `src/routes/preview/+page.svelte` (Home), `src/lib/ContactTile.svelte` → `src/lib/ContactRow.svelte`, new `src/lib/AlphaIndex.svelte`, `src/lib/contacts.ts` (more mock data, search and grouping helpers), `src/lib/i18n.svelte.ts` (search label, placeholder, no-matches text).
- No new dependencies.
