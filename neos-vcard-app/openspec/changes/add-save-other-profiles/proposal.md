## Why

With several profiles per person (`add-multiple-profiles`), someone who meets Rafiq gets only the one profile his card, QR or bump shares, even when Rafiq would happily share his photography profile too. Saving is the moment the other person has shown real interest, so it is the right time to offer the rest of what Rafiq has chosen to make public, without cluttering the contact list with one row per profile.

## What Changes

- Each of the user's own profiles gets a **Public / Hidden** setting in the profile switcher (default Public). Hidden profiles are never offered to anyone.
- A bump, QR scan or card still opens the **default profile** first: the one shared today (the active profile for bump and QR, or a card's tied profile).
- After **Save** on that profile, when the person has other Public profiles, a **bottom sheet** offers them: "<Name> has <n> more profiles", one tick-box per profile (all ticked), **Save** and **Not now**. With no other Public profiles, no sheet appears.
- Saved profiles of one person stay **one contact** on Home (one row, the default profile's name, a small "+n" mark when more are saved).
- Opening that contact shows their saved profiles as **swipeable pages** (left and right, with dots and arrow buttons), the profile first saved shown first. Each page keeps the saved-contact layout (main contact buttons in the bar, Share and the three-dot menu).
- Remove from contacts removes the whole person with all their saved profiles.
- Profiles declined in the sheet are not offered again.
- **Changes a rule from `add-multiple-profiles`:** "Strangers see one profile" becomes "strangers see one profile first; after saving, they are offered the owner's other Public profiles". Hidden profiles stay invisible to them.

## Capabilities

### New Capabilities
- `save-other-profiles`: per-profile Public / Hidden, the offer sheet after Save, one contact holding several saved profiles, and swiping between them.

### Modified Capabilities
(none: `multiple-profiles` and the saved-contact behaviour live in changes that are not archived yet, so this change states its rules as new requirements and records the one rule it overrides above)

## Impact

- Depends on `add-multiple-profiles` (profiles per account, the switcher) being in place.
- `src/lib/profile.svelte.ts`: a `vis` (public or hidden) on each of the user's profiles; switcher rows get the setting.
- `src/lib/contacts.ts`, `src/lib/bump.svelte.ts`: sample people gain extra profiles, some Public, some Hidden.
- `src/lib/saved.svelte.ts`: a contact keeps the list of its saved profile ids and the declined ones.
- `src/lib/PersonProfile.svelte`: the offer sheet after Save, and swipeable pages for a saved contact.
- `src/lib/ContactRow.svelte`: the "+n" mark.
- i18n strings in en and bn. No new dependencies; still mock data.
