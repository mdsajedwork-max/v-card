## Context

`src/lib/nav.ts` drives both bars (`{ key, href, icon }`, `isActive`). `TopBar.svelte` shows the logo and, from 760px, the links pushed right; `BottomNav.svelte` is a fixed 5-column grid under 760px. `src/lib/cards.ts` holds the mock `holder` (name, role). `faces.ts` + `static/profiles.svg` give avatars. The simulator page loads `/preview` in an iframe without an `allow` attribute, so camera access is blocked inside it today. The landing card's QR is a decorative pattern, not a real code. Dev runs on localhost (a secure context, so `getUserMedia` works).

## Goals / Non-Goals

**Goals:** a real scannable code; a camera that is on only while the Scan tab is visible; reliable decoding on Android and iPhone; the smallest dependency footprint.

**Non-Goals:** acting on a scan (save, open, preview) — explored later; scanning from an image file; torch or zoom controls; QR on PC beyond display.

## Decisions

- **Navigation data:** `nav.ts` becomes `Home, Feed, QR (/preview/qr, QrCodeIcon), Card, Insights` with a `primary: true` flag on QR, and exports `me = { key: 'nav_me', href: '/preview/me' }` separately. Bottom bar renders QR's icon inside a 44px `bg-brand text-on-brand rounded-full` circle, lifted with `-mt-3` and a `ring-4 ring-(--ground)` so it reads as raised; label stays below. PC links use label `nav_my_qr` for QR. The Me avatar (32px, `faceStyle(holder.face)`, `aria-label` "Me", `aria-current` when on `/preview/me`) is the last item of the top bar at all widths, so the bar's right side is `[links (nav+)] [avatar]`.
- **QR generation: `uqr`** (`renderSVG(text, { ecc: 'M' })`) rendered with `{@html}` into a white `rounded-md p-4` square, max 280px, fixed dark modules regardless of theme so cameras read it. `holder` gains `face` and `profileUrl` (mock `https://neos-vcard.vercel.app/u/rafiq-islam`). Alternative `qrcode`: larger, canvas-oriented.
- **Decoding:** prefer `BarcodeDetector({ formats: ['qr_code'] })` when available (Chrome Android, fast, native); otherwise draw the video frame to an offscreen canvas and run `jsqr` on it, lazily imported (`await import('jsqr')`) so it only loads on devices that need it, and only when Scan opens. Scan loop with `requestAnimationFrame`, throttled to about every 200ms.
- **Camera lifecycle in `QrScanner.svelte`:** mounted only while the Scan tab is selected (`{#if tab === 'scan'}`), so unmounting stops it. `onMount` → `getUserMedia({ video: { facingMode: 'environment' } })`, `<video playsinline muted autoplay>`; cleanup stops every track. `visibilitychange` to hidden also stops tracks; returning restarts. States: `starting | scanning | result | error(denied | none | blocked)`.
- **Tabs:** `role="tablist"` with two `role="tab"` buttons (`aria-selected`, `aria-controls`), segmented-control look from the Me page (brand-tint selected). Rendered only under 760px via `nav:hidden`; the scan panel is also inside a `nav:hidden` wrapper and `tab` resets to `my` on a `matchMedia('(width >= 760px)')` change, so a resize to PC stops the camera.
- **Result:** decoded text in a `body-sm` `break-all select-text` block on `surface-sunken`, plus a secondary "Scan again" button. Never `href`'d.
- **Simulator:** add `allow="camera"` to the preview iframe in `src/routes/+page.svelte` (the only simulator edit).

## Risks / Trade-offs

- [Two new dependencies] → Both tiny and dependency-free; `jsqr` is lazy-loaded only on browsers without `BarcodeDetector`.
- [Camera left on] → Tied to the Scan panel's mount and to page visibility; covered by a spec scenario.
- [Mock profile URL leads nowhere yet] → Real profile links come with profiles; the QR content is one constant.
- [Spec ordering] → This change MODIFIES `app-navigation`; archive `add-app-home`, then `add-app-navigation`, then this.
