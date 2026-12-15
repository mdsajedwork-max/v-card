## Why

Anyone can use V Card with only an email; owning a card, tag or keychain is optional. Today the card is the centrepiece of Home, Me, the Preview and every profile, and with no card the profile top breaks (the photo is pulled up into a cover that is not there). A cardless profile needs a face too, and that face should make the real card worth getting.

## What Changes

- A profile with no added card shows a **virtual card**: the same size and layout as a real card face (name, occupation and city in the same places, the photo overlapping it the same way), but deliberately plain: flat light-grey surface with a dashed outline, a one-colour muted logo, a "Virtual" tag where the NFC mark sits, no material texture, no finish choice, no tilt, sheen, sway or X-ray.
- Whether a profile is cardless depends **only on gear added in the app** (tap, QR or the gear's link). The app knows nothing about orders.
- **Per profile:** a profile shows a real card face only when an added card shows it (tied to that profile, or following the active one while that profile is active). With one card tied to Work, Photography shows the virtual card.
- The **owner** sees a "Get the real card" link under their virtual card on Home and on Me, opening the Shop. People looking at someone else's virtual card see no sales prompt.
- **My gears** with no gear shows the virtual card, Add a gear and Get the real card instead of an empty list.
- **No shipping state** (**BREAKING** for `add-gear-pairing`): gear is either added or absent. The "Shipping" status, the shipping sample keychain and "Shipping item turns active" are removed; the sample keychain becomes an added gear.
- Fixes the broken profile top when the user has no card.

Assumption recorded: per profile (not per account) was the recommended option; the user did not choose explicitly.

## Capabilities

### New Capabilities
- `virtual-card`: when a profile is cardless, how the virtual card looks and where it shows, the owner-only Get the real card prompt, the empty My gears state.

### Modified Capabilities
(none archived: `add-gear-pairing`'s requirement "Shipping item turns active" is withdrawn by this change and its spec text is updated in that change's folder, since it is not archived yet)

## Impact

- New `src/lib/VirtualCard.svelte` (same box and text positions as `NfcCard`).
- `src/lib/ProfileHeader.svelte`, `src/lib/HomeHero.svelte`, `src/lib/ProductArt.svelte` (or their callers): choose real or virtual per profile.
- `src/lib/gear.svelte.ts` / `gear-rules.ts`: drop `status: 'shipping'` and the `shipping` outcome; a helper for "the card that shows this profile".
- `GearAdd.svelte`, `routes/preview/g/[code]`, Gears page, `scripts/check-gear.ts`: no shipping branch or chip.
- Owners of other people's profiles: `PersonProfile` sample people keep their cards; a cardless sample person shows the virtual card.
- i18n strings (en and bn). No new dependencies.
