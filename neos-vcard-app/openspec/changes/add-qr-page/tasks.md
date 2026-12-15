## 1. Prerequisite

- [ ] 1.1 Archive `add-app-home` then `add-app-navigation` so `app-navigation` exists in `openspec/specs/`; verify `openspec list --specs` shows it

## 2. Setup

- [x] 2.1 Install `uqr` and `jsqr`; verify `npm run check` passes
- [x] 2.2 Add `face` and `profileUrl` to `holder` in `src/lib/cards.ts`, and en and bn strings (QR, My QR, Scan, Me, starting camera, point at a code, scan again, camera blocked / missing / not allowed help, QR image label) to `src/lib/i18n.svelte.ts`; verify `npm run check` passes
- [x] 2.3 Add `allow="camera"` to the preview iframe in `src/routes/+page.svelte`; verify `npm run check` passes

## 3. Navigation

- [x] 3.1 Update `src/lib/nav.ts` to Home, Feed, QR (primary), Card, Insights plus a separate `me` entry; verify `npm run check` passes
- [x] 3.2 Update `BottomNav.svelte` with the emphasised centre QR item and `TopBar.svelte` with the My QR link label and the Me avatar at the right at all widths; verify `npm run check` passes

## 4. QR page

- [x] 4.1 Create `src/routes/preview/qr/+page.svelte` with My QR (uqr SVG on a white square, name, role, accessible label) and the phone-only tab list defaulting to My QR; verify `npm run check` passes
- [x] 4.2 Create `src/lib/QrScanner.svelte`: rear camera in a square viewfinder, BarcodeDetector with lazy `jsqr` fallback, result with Scan again, error states, camera stopped on unmount, tab change, PC resize and hidden page; verify `npm run check` and `npm run build` pass
- [ ] 4.3 Hand off to the user for a manual check in the simulator: bottom bar with centre QR at 393 wide, Me avatar on phone and PC, My QR scannable from a real phone in both themes, Scan tab uses the webcam and shows a decoded result, camera light goes off on My QR, PC shows no Scan tab
