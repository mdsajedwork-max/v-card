## Why

Sharing and collecting contacts face to face is the heart of V Card, but the app has no QR. People need to show their own code in one tap, and on a phone they need to scan someone else's. The centre of the bottom bar, the easiest spot to reach, is the right home for it.

## What Changes

- **New QR destination** (`/preview/qr`):
  - Opens on **My QR**: a real, scannable QR code for the user's profile link, with their name and role.
  - On phones (under 760px) a second tab, **Scan**, switches the page to camera mode; going back to My QR stops the camera. There is no picker screen: the page always lands on My QR.
  - On PC (760px and up) the page shows My QR only, with no Scan tab.
  - A successful scan shows the decoded text and a "Scan again" button. What a scan should do (save contact, open profile) is out of scope and will be explored later.
- **Navigation:**
  - Phone bottom bar becomes Home, Feed, **QR** (centre, emphasised), Card, Insights.
  - **Me** leaves the bottom bar and the PC link row; it becomes an avatar button at the right end of the top bar at every width.
  - PC top-bar links become Home, Feed, Card, Insights, My QR.
- The simulator's preview frame allows the camera so scanning can be tested with a laptop webcam.

## Capabilities

### New Capabilities
- `qr-code`: the QR page: My QR display, phone-only Scan tab with camera lifecycle, scan result, permission and error states.

### Modified Capabilities
- `app-navigation`: destinations change (QR added, Me moved to a top-bar avatar), bottom bar order with an emphasised centre item, PC links.

## Impact

- Depends on `add-app-navigation` being archived first (its `app-navigation` spec is the base this change edits), which in turn waits on `add-app-home`.
- **New dependencies:** `uqr` (QR generation, zero dependencies) and `jsqr` (QR decoding fallback where the browser has no built-in `BarcodeDetector`, e.g. iPhone Safari).
- New `src/routes/preview/qr/+page.svelte`, `src/lib/QrScanner.svelte`; `src/lib/nav.ts`, `TopBar.svelte`, `BottomNav.svelte` updated; `src/lib/cards.ts` gains a mock profile URL; `src/lib/i18n.svelte.ts` new strings.
- `src/routes/+page.svelte` (simulator): `allow="camera"` on the preview iframe.
