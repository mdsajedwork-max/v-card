## 1. Data and strings

- [x] 1.1 Create `src/lib/cards.ts` with the five designs, the owned-card and holder mocks, `PRICE` and `orderUrl`; verify `npm run check` passes
- [x] 1.2 Add en and bn strings for section titles, status, since, Yours, Order this card, new tab, design names and material names to `src/lib/i18n.svelte.ts`; verify `npm run check` passes

## 2. Card tab

- [x] 2.1 Build the My cards section in `src/routes/preview/card/+page.svelte` (full face, design and material, status chip, localised since date; stacked on phone, side by side from 760px); verify `npm run check` passes
- [x] 2.2 Build The collection: snap row under 760px, 3 then 5 column grid above, each design with face, name, material, price and either the Yours chip or the Order this card link to `orderUrl` in a new tab; verify `npm run check` and `npm run build` pass
- [ ] 2.3 Hand off to the user for a manual check in the simulator: Card tab at 393, 820 and 1440 wide in both themes and languages, swipe snapping on phone, Yours on the owned design, order link opens the landing cards section
