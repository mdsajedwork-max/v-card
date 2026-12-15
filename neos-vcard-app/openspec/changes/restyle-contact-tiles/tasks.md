## 1. Prerequisite

- [ ] 1.1 Archive `add-saved-contacts` (its last manual check is superseded by this change) so `saved-contacts` exists in `openspec/specs/`; verify `openspec list --specs` shows it

## 2. Building blocks

- [x] 2.1 Copy `../neos-vcard/static/profiles.svg` to `static/` and `../neos-vcard/src/lib/faces.ts` to `src/lib/faces.ts`; verify `npm run check` passes
- [x] 2.2 Add `face` to `Contact` with a unique 0-14 index per mock contact and a `waHref` helper in `src/lib/contacts.ts`; verify `npm run check` passes
- [x] 2.3 Add the `band` variant to `src/lib/NfcCard.svelte` (64px high, no radius, shadow, aspect ratio or name; fixed-size logo and NFC mark); verify `npm run check` passes
- [x] 2.4 Add en and bn `call` and `whatsapp` labels to `src/lib/i18n.svelte.ts`; verify `npm run check` passes

## 3. Tile

- [x] 3.1 Rebuild `src/lib/ContactTile.svelte` as the panel: band, overlapping avatar, name, occupation and city, hairline, number link with Call and WhatsApp icon tiles, hover lift; verify `npm run check` and `npm run build` pass
- [ ] 3.2 Hand off to the user for a manual check in the simulator: tiles at 393, 820 and 1440 wide in both themes and both languages, information reads first, Call and WhatsApp work
