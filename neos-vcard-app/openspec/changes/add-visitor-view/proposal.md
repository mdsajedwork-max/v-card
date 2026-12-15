## Why

The person who taps someone's V Card or scans their QR is usually not a V Card user yet. Today, signed out, every way of meeting someone (card tap, QR, bump) ends on the login page, so that visitor never sees the profile they came for, and the best moment to sell them a card of their own is lost. This change gives signed-out visitors the profile, a way to keep it, and a clear way to get a V Card.

## What Changes

- A visitor page for signed-out people: a sticky top bar with the V Card logo on the left and **Get your own** on the right (opens the landing page, neos-vcard.vercel.app, in a new tab), then the person's public profile (the same view as Preview), and a bottom bar with **Save contact** and **Share**.
- **Save contact** downloads a contact file (vCard) with the person's public details, which the phone offers to add to its contacts. No account needed.
- Card links while signed out: the user's own card shows that profile as a visitor sees it; the sample card linked to another account shows a sample person; empty cards keep the remember-and-login flow (`add-empty-gear-tap`).
- In the simulator while signed out, Simulate bump and Simulate QR scan open the visitor page for the next sample person (a real signed-out bump cannot happen; this demos the page).
- Signed in, nothing changes. English and Bangla.

## Capabilities

### New Capabilities
- `visitor-view`: the signed-out visitor page, its bar and call to action, Save contact as a vCard, and the ways in.

### Modified Capabilities
(none: gear links, bump and QR are specified in unarchived changes; they only gain a signed-out branch)

## Impact

- New route `src/routes/preview/v/[id]/+page.svelte` (open while signed out, no app chrome): a sample person's id or one of the user's profile ids.
- `src/lib/vcard.ts`: builds the vCard text from a profile's public items, with a small self-check.
- Gear link page (`src/routes/preview/g/[code]/+page.svelte`): signed out, own and other cards go to the visitor page.
- `src/lib/gear.svelte.ts`: the other-account sample code names its sample owner.
- `src/lib/bump.svelte.ts`: the next sample person's id for the signed-out bump and scan.
- Layout (`src/routes/preview/+layout.svelte`): `v/` open while signed out; signed-out bump and scan messages open the visitor page.
- i18n strings (en and bn). No new dependencies.
