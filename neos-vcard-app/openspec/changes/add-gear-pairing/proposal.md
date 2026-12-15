## Why

A card, tag or keychain only becomes the user's when it is in their hand, not when it is ordered: gifts, office bulk orders and replacements all arrive without an order in this account. Today My gears is a fixed sample list and nothing can add to it. Adding gear by tapping it or scanning its QR, then choosing what it shows, is the moment a V Card is set up, so it should be fast and work on every phone.

## What Changes

- **Add a gear** in My gears: a button that opens an add screen with two ways in: **tap** the gear to the phone (in-app NFC, Android Chrome only, shown only where the browser supports it) or **scan its QR** (camera, every phone).
- Every gear's chip and printed QR hold one unique link, `https://neos-vcard.vercel.app/g/<code>`. Tapping a gear **outside the app** (any phone's own NFC) opens that link; when it is the user's own unclaimed gear, the app offers to add it. A stranger opening the link sees the profile that gear shows.
- The code is looked up: a **new** gear can be added; one **already yours** says so; one **linked to another account** is refused with a plain message.
- **Set up** after detection: "What should it show?" **My default profile** (Follow active), **An existing profile** (picked from a list), or **A new profile** (greyed out at the 3-profile limit). New opens the profile editor; on Save the profile is created and the gear shows it. On Cancel the gear is still added, on the default profile, with a note that it can be changed any time.
- The gear's **Shows** setting in Gears stays the way to change this later.
- Adding a gear that matches a **shipping** item turns that item **Active** instead of adding a duplicate.
- **Unlink gear** on each owned item: it leaves My gears and its link stops showing the user's profile.
- **Simulate gear tap** in the dev panel stands in for a real tap while testing, and sample gear codes cover new, yours, someone else's and the shipping item.

## Capabilities

### New Capabilities
- `gear-pairing`: adding gear by NFC tap, QR scan or the gear's own link; the code lookup and its outcomes; the set-up choice of what the gear shows; shipping items turning active; unlinking; the simulator trigger.

### Modified Capabilities
(none: Gears and its Shows setting live in changes that are not archived yet (`rework-products-tab`, `add-multiple-profiles`), so this change states its rules as new requirements)

## Impact

- `src/lib/products.ts`: `owned` becomes reactive state with add, activate and unlink; sample gear codes (`codes`) for lookups. Moves to a `.svelte.ts` store or a small new one beside it.
- `src/routes/preview/gears/+page.svelte`: Add a gear button and the add flow; Unlink on each item.
- New `src/lib/GearAdd.svelte` (the add and set-up sheet) using `QrScanner` and, where supported, `NDEFReader`.
- New route `src/routes/preview/g/[code]` for the gear's own link.
- `src/lib/ProfileEditor.svelte`: tells its caller the new profile's id on Save (so the gear can be tied to it).
- `src/routes/+page.svelte` (simulator): Simulate gear tap.
- i18n strings in en and bn. No new dependencies; still mock data.
- Depends on `add-multiple-profiles` (profiles, the limit, `tie`).
