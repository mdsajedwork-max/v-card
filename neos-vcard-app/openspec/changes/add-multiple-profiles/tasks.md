## 1. Data

- [x] 1.1 In `src/lib/profile.svelte.ts`, turn the single profile into a `store` of profiles (seed: Work from `holder`, plus a sample Photography profile) with `id`, `label`, `face`, `slug`; add `active()`, `setActive`, `draftProfile(from?)`, `addProfile`, `renameProfile`, `deleteProfile`, and make `profile` always point at the active one; rules (limit 3, delete, ties) in `profile-rules.ts`. Verify: `npm run check` passes.
- [x] 1.2 Add `profileUrl(p)` and replace `holder.profileUrl`; keep gear ties in the profile store with `tie(gearId, profileId)` and `sharedBy(gearId)`; the sign-in email is the demo account in `session.svelte.ts`. Verify: `npm run check` passes.
- [x] 1.3 Add `scripts/check-profiles.ts` covering the limit, delete rules (last profile, active moves, ties reset) and `sharedBy` fallback, on plain data. Verify: `node scripts/check-profiles.ts` prints OK.

## 2. Me and the switcher

- [x] 2.1 Point `ProfileView`, `ProfileHeader`, `ProfileEditor`, `ProfilePreview`, `VisibilityMenu` and `BumpDemo` at the active profile (and the own photo at its `face`). Verify: `npm run check` and `npm run build` pass; Me looks unchanged.
- [x] 2.2 Add the switcher on the profile name (bottom sheet under 760px, popover from 760px): rows with photo, name, label, active mark, Rename and Delete buttons, delete confirmation; New profile while under the limit, else the limit note. Verify: `npm run check` passes; manual check on phone and PC widths.
- [x] 2.3 New profile flow: Empty or Copy of a chosen profile, then `ProfileEditor` in create mode (Save adds and activates, Cancel adds nothing). Verify: `npm run check` passes; manual check.

## 3. Sharing

- [x] 3.1 Gears: a "Shows" select per owned item (Follow active, then each profile by name). Verify: `npm run check` passes; manual check that deleting a tied profile shows Follow active.
- [x] 3.2 My QR encodes `profileUrl(active())` and shows the active profile's name and occupation; bump shares the active profile. Verify: `npm run build` passes; manual check after switching.
- [x] 3.3 Feed posts and comments are made as the active profile at that moment (`me()`). Verify: `npm run check` passes; manual check that switching does not change earlier posts.

## 4. Settings and strings

- [x] 4.1 Settings: Account group shows the sign-in email and Password; the summary shows the active profile. Verify: `npm run check` passes.
- [x] 4.2 Add en and bn strings for the switcher, new-profile choice, rename, delete confirmation, limit note and Shows setting. Verify: `npm run check` passes (both languages have the same keys).

## 5. Check

- [ ] 5.1 Manual check by the user on phone and PC: switch, create (empty and copy), rename, delete, gear ties, QR, stranger preview shows no other profiles.
