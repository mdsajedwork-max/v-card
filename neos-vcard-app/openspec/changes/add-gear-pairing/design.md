## Context

Owned gear is a fixed array in `products.ts` (`owned: { id, status, since }`, `id` a catalogue product id). Which profile a gear shows is `store.ties[gearId]` via `tie()` / `sharedBy()` in `profile.svelte.ts`, edited by a "Shows" select on the Gears page. `QrScanner.svelte` reads QR codes with BarcodeDetector or jsQR and listens for the simulator's `vc-scan`. New profiles come from `draftProfile()` and are saved by `ProfileEditor` (`creating` prop, `addProfile`). See proposal.md for why.

## Goals / Non-Goals

**Goals:** one add flow for NFC tap, QR scan and the gear's own link; reuse the scanner, the Shows setting and the profile editor; feature-detect NFC instead of sniffing devices.

**Non-Goals:** writing to tags, real ownership checks or a backend, transferring gear between accounts, NFC on iPhone inside the app (not possible on the web).

## Decisions

**Owned gear becomes state with its own id.** `src/lib/gear.svelte.ts` holds `owned` as `$state` of `{ id, code, product, status, since }` (gear id separate from the product id, since a user can own two of the same card) plus `add`, `activate`, `unlink`. Sample `codes: Record<code, { product, owner: 'me' | 'other' | null }>`: one new, one mine, one other's, and the shipping keychain's. `products.ts` keeps the catalogue; the Gears page and `ProductArt` read the new store. Ties stay keyed by gear id, so existing ties keep working.

**One lookup, three entry points.** `lookup(text)` parses a `/g/<code>` link (or a bare code), returns `new | mine | shipping | other | unknown`. Callers: the NFC read (first NDEF URL record), the QR read, and the `/preview/g/[code]` route.

**NFC by feature detection.** Show Tap only when `'NDEFReader' in window`; on press `new NDEFReader().scan()` with an AbortController, aborted when the sheet closes. Errors (permission denied, NFC off) fall back to a message pointing at QR. Alternative: user-agent checks; rejected, they go stale.

**Add a gear is its own page (`/preview/gears/add`, `GearAdd.svelte`)**, a bare page with Back at the top. It opens on Tap your gear: a looping line animation (`GearTapLoop`) built from the landing page's "One tap. That's NFC." art (the X-ray card and the hand with a phone, copied as `HandLineArt`), NFC reading started at once where supported (Start shown if the browser wants a press), and Scan QR code instead fixed at the bottom. Then the result and set-up steps on the same page. A gear link opens it with `?code=`. (Revised after review: it was first a bottom sheet.) The QR step mounts `QrScanner` with an `onread` callback (new optional prop) instead of only showing the text.

**New profile reuses Me's editor.** Set-up "A new profile" asks Empty or Copy (like the switcher), then navigates to Me in create mode with a pending gear id in `ui` state. `ProfileEditor` gets an `onsaved(id)` callback; Me ties the pending gear on save. On cancel, the gear is added on Follow active and a note shows in My gears. Alternative: an editor inside the sheet; rejected, the full editor already exists.

**Gear link route `/preview/g/[code]`.** Prerendered for the sample codes. Signed in and the code is new and the user's: open the add sheet at set-up. Otherwise show the shown profile (stranger) or a not-found message.

**Simulator.** A `vc-gear` message: GearAdd treats it as a read when open; the layout otherwise routes to `/preview/g/<next code>`.

## Risks / Trade-offs

- [Web NFC exists only in Chrome on Android] → QR is always offered, and the gear link makes tapping work outside the app on every phone.
- [Two of the same product owned] → gear ids are separate from product ids from now on.
- [Leaving the sheet for the editor loses the sheet's state] → only the pending gear id is needed, kept in `ui`.
- [The real "linked to another account" check needs a backend] → mocked with sample codes; the message and flow are real.

## Open Questions

- Exact support contact shown when a gear belongs to another account (WhatsApp line or email): copy can be filled in when the business confirms it.
