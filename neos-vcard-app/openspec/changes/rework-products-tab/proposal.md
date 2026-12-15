## Why

V Card sells more than cards: NFC tags, keychains, and more types are coming. A tab named "Card" that only knows about cards has no room for them. The tab needs a neutral name and a structure where any product type has a place, without a new page per type.

## What Changes

- **BREAKING (address and label):** the Card tab becomes **Gears** (Bangla: গিয়ার) at `/preview/gears`, with an NFC icon instead of a card icon, in the bottom bar and the PC links. `/preview/card` is removed.
- **My cards becomes My gears:** everything the user owns, of any type, as one list: the product's visual, its name and variant, a status (Active or On the way) and the date.
- **The collection becomes Shop:** every product of every type as tiles (visual, name, material or colour, price), with filter chips **All, Cards, Tags, Keychains** above. All is selected on arrival.
- **Product model:** each item has a type (card, tag, keychain, extensible) and variant details. Cards keep the real V Card face; tags and keychains get simple drawn placeholders in the same style until real product art exists.
- **Ordering:** cards keep "Order this card" to the landing site. Types the landing site does not sell yet show a "Coming soon" chip instead of an order button.
- The owner's card motion (tilt on PC, showcase loop on phones) still applies to cards in My gears only.
- **Assumptions (confirm before apply):** name "Gears"; placeholder catalogue of 2 tags (round sticker in white and black) and 2 keychains (black and ember); mock ownership of one Active matte card and one keychain On the way.

## Capabilities

### New Capabilities

### Modified Capabilities
- `card-collection`: becomes the multi-type Gears page: My gears, Shop with type filters, per-type visuals, ownership and ordering rules for non-card types.
- `app-navigation`: the Card destination is renamed Gears with a new address and icon.
- `card-showcase`: motion applies to cards in My gears (was My cards).

## Impact

- Depends on the open changes whose specs it edits being archived first: `add-app-home` → `add-app-navigation` → `add-qr-page` (navigation), `add-card-collection` (products page), `add-card-showcase-motion` (motion).
- Route move `src/routes/preview/card/` → `src/routes/preview/gears/`; `src/lib/nav.ts` entry and icon.
- `src/lib/cards.ts` → `src/lib/products.ts` (catalogue, owned items, order rules); new `src/lib/ProductArt.svelte` (card face or placeholder art by type).
- `src/lib/i18n.svelte.ts`: Gears, My gears, Shop, filter labels, type and variant names, Coming soon (en and bn). Old card-only keys that are no longer used are removed.
- No new dependencies.
