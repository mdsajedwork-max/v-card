## 1. Prerequisite

- [ ] 1.1 Archive, in order, `add-app-home`, `add-app-navigation`, `add-qr-page`, `add-card-collection` and `add-card-showcase-motion`; verify `openspec list --specs` shows `app-navigation`, `card-collection` and `card-showcase`

## 2. Product model

- [x] 2.1 Create `src/lib/products.ts` (types, catalogue with 5 cards, 2 tags, 2 keychains, owned items, derived types, `orderUrl`, `holder`, `PRICE`), delete `src/lib/cards.ts`, and update the QR page and TopBar imports; verify `npm run check` passes
- [x] 2.2 Update `src/lib/i18n.svelte.ts` in en and bn: Gears, My gears, Shop, All, type names, product names, material and colour names, Coming soon; remove unused card-only keys; verify `npm run check` passes

## 3. Visuals and page

- [x] 3.1 Create `src/lib/ProductArt.svelte` (card face with optional `live`; tag and keychain placeholder art on a card-ratio stage, token colours); verify `npm run check` passes
- [x] 3.2 Move the page to `src/routes/preview/gears/+page.svelte`: My gears rows for any type, Shop with filter chips and the snap/drag row or grid, Yours / Coming soon / Order rules; delete `src/routes/preview/card/`; verify `npm run check` passes
- [x] 3.3 Update `src/lib/nav.ts` to Gears (`/preview/gears`, `NfcIcon`); verify `npm run check` and `npm run build` pass and `build/` has `preview/gears.html` and no `preview/card.html`
- [ ] 3.4 Hand off to the user for a manual check in the simulator: Gears label in both bars and languages, My gears with card and keychain, card motion still on the owned card only, Shop filters, Coming soon on tags and keychains, order link on cards
