## 1. Card and data

- [x] 1.1 Make `src/lib/Logo.svelte` accent and muted colours overridable via `--logo-accent` / `--logo-muted`; verify `npm run check` passes
- [x] 1.2 Create `src/lib/NfcCard.svelte` with the front face of the landing card (finishes, textures, glare, logo, NFC mark, name and meta), without tilt or back side; verify `npm run check` passes
- [x] 1.3 Create `src/lib/contacts.ts` with the `Contact` type and 8 mock contacts covering all finishes and textures; verify `npm run check` passes

## 2. Home list

- [x] 2.1 Add en and bn strings for the heading, count and empty state to `src/lib/i18n.svelte.ts`; verify `npm run check` passes
- [x] 2.2 Create `src/lib/ContactTile.svelte` (decorative card face, then name, `tel:` number link and occupation); verify `npm run check` passes
- [x] 2.3 Render Home as heading + count + A-Z sorted grid (1 / 2 / 3 / 4 columns at 0 / 640 / 860 / 1264px), with the empty state when the list is empty; verify `npm run check` and `npm run build` pass
- [ ] 2.4 Hand off to the user for a manual check in the simulator: tiles at 393, 820 and 1440 wide in both themes and both languages, card faces match the landing design, number opens the dialler
