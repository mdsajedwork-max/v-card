## Context

The Card tab (`src/routes/preview/card/+page.svelte`) renders My cards from `cards.ts` (`designs`, `owned`, `holder`, `PRICE`, `orderUrl`) with `NfcCard` (faces, `live` motion) and a Shop-like collection row using `dragScroll`. `nav.ts` lists the tab as `nav_card` with `IdentityCardIcon`. `holder` is also used by the QR page and the Me avatar. The design system defines chips as 28px, 1px `line`, `radius-sm`, and says chips may "let people filter". No product art exists for tags or keychains in the references.

## Goals / Non-Goals

**Goals:** one product list drives both sections and the filters; adding a type means data, strings and one visual; cards look and behave exactly as today.

**Non-Goals:** real tag or keychain art, ordering non-card types, product detail pages, persisting the filter.

## Decisions

- **`src/lib/products.ts` replaces `cards.ts`:**
  - `type ProductType = 'card' | 'tag' | 'keychain'` and `type Product` as a union by type: cards `{ id, type: 'card', finish, texture }`, others `{ id, type: 'tag' | 'keychain', colour: 'white' | 'black' | 'ember' }`, so each type only carries the fields it uses.
  - `catalogue: Product[]` = 5 cards (as today), tags `tag-white`, `tag-black`, keychains `key-black`, `key-ember`.
  - `owned: { id; status; since }[]` referencing catalogue ids (matte card Active, black keychain On the way).
  - `types` derived from the catalogue in first-seen order, so filter chips come from data.
  - `orderUrl(p)` returns the landing URL for cards and `null` for other types; "Coming soon" shows when it is null.
  - `holder` and `PRICE` move here; QR page and TopBar imports follow.
- **`src/lib/ProductArt.svelte`:** `{ product, name?, meta?, live? }`. Card → `NfcCard` (passing `live`). Tag → a `surface-sunken` stage at the card's 1.586 ratio with a centred circle (35% of the stage width, sized by width so the stage keeps its height) in the variant colour, a thin `line` ring, and the NFC mark. Keychain → same stage with a flat, horizontal fob (`radius-lg`, about 58% of the stage width and 2.4:1) in the variant colour, a ring hole on the left, the V Card logo and the NFC mark along it; flat so it stays short and does not dominate the tile. Colours come from tokens (`art-cream`, `art-matte`, `art-ember`). The stage makes all tiles line up.
- **Names:** a product shows as `[name, detail]`: cards keep the existing `design_*` and `material_*` keys ("Matte black · PVC"); other types use `type_<type>` and `colour_<colour>` ("Keychain · Black"). Chips use `types_<type>` plus `filter_all`; new keys `my_gears`, `shop`, `coming_soon`, `nav_gears`. Status, since, Yours, Order and new-tab keys are reused; `nav_card`, `card_body`, `cards_mine` and `cards_collection` are removed.
- **Filter chips:** a `role="radiogroup"` of radio inputs styled as chips (28px, `line` border, selected `brand-tint` / `brand-ink`), same pattern as the Me switches, so arrow keys and screen readers work for free. State `$state<'all' | ProductType>('all')`. The Shop grid re-renders the filtered list.
- **Shop grid at every width:** 2 / 3 / 4 / 5 columns at 0 / 640 / 860 / 1264px. A one-tile swipe row showed too little of the range on phones, so the row and `dragScroll.ts` are removed. Tiles are narrow on phones, so the button reads "Order" (full width under 640px) and keeps "Order this card: <name>, opens in a new tab" as its accessible name.
- **My gears layout:** each owned item is a row: visual (max 400px from 760px, full width stacked on phones) and details, as My cards is today. Only `type === 'card'` gets `live`.
- **Route:** move the folder to `gears/`; delete `card/`. Nav entry `{ key: 'nav_gears', href: '/preview/gears', icon: NfcIcon }`.

## Risks / Trade-offs

- [Placeholder art for tags and keychains] → Clearly simple shapes in the brand palette, isolated in `ProductArt`, so real art replaces one branch.
- [Address change breaks old links to `/preview/card`] → App is pre-release; no redirect needed.
- [Long spec-dependency chain] → Archive order: `add-app-home`, `add-app-navigation`, `add-qr-page`, `add-card-collection`, `add-card-showcase-motion`, then this.
