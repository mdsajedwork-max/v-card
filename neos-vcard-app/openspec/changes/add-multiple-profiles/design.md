## Context

`src/lib/profile.svelte.ts` exports one `$state` `profile` plus helpers (`visible`, `setVis`, `canPick`, `togglePrimary`, `save`, `addressLine`) that default to it. Eight files read it (Me's `ProfileView`, `ProfileHeader`, `ProfileEditor`, `ProfilePreview`, `VisibilityMenu`, Settings, `BumpDemo`, `bump.svelte.ts`). The person's address lives in `products.ts` as `holder.profileUrl`, which My QR encodes; `holder` also supplies the face, and the feed's `me` author is built from it. Owned gear is `owned: Owned[]` in `products.ts`. Everything is mock data. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- Swap "one profile" for "a list with an active one" with the smallest change to the components that already work.
- Keep the stranger's view, editor and visibility rules exactly as they are, just pointed at a chosen profile.

**Non-Goals:**
- Real sync or a backend; persisting profiles across reloads.
- Other people having several profiles in the mock: sample contacts keep one profile each, and nobody in the mock saves the user, so "saving keeps the shared profile" is a rule for the backend and has no mock behaviour yet.
- Per-profile feeds, notifications or settings.

## Decisions

1. **Store shape.** `profile.svelte.ts` holds `store = $state({ profiles, activeId, ties })` of `Mine` profiles (`Profile` plus `id`, `label`, `face`, `slug`; other people's profiles keep the plain `Profile` shape). The exported `profile` is a Proxy that forwards every read and write to the active entry, so the existing Me components, helpers and their `p = profile` defaults work unchanged and follow a switch at once; only code that needs a profile object (the editor's snapshot, QR) calls `active()`.
   *Alternatives:* replacing every `profile` read with `active()` (more churn for the same result), or copying into a single mutable profile on switch (two sources of truth).
2. **Rules on plain data.** Limit, add, delete (last profile refused, active moves, ties reset) and `sharedBy` live in `profile-rules.ts` on a plain `Store`, so `scripts/check-profiles.ts` tests them in Node.
3. **Account vs profile.** The sign-in email is the demo account in `session.svelte.ts`; Settings' Account group shows it and Password (the profile phone row is gone). `holder` is only seed data now; `profileUrl(p)` builds `https://neos-vcard.vercel.app/u/<slug>`.
4. **Gear to profile.** Ties live in the profile store by gear id (`ties[gearId] = profileId`; missing means Follow active), because `products.ts` is plain data and the setting must be reactive. Gears shows a native `<select>` per owned item, and card art prints the profile that gear shares.
5. **Switcher UI.** `ProfileSwitcher` replaces the name in `ProfileHeader` (a `title` snippet passed through `ProfileView`, owner only): name, chevron and the active label. One native popover: a bottom sheet with a backdrop under 760px, a dropdown under the name from 760px. Rows are hairline-separated with inline Rename and Delete icon buttons (Delete hidden for the last profile); Rename and the delete confirmation open in the same sheet. New profile offers Start empty or Copy of each profile, then Me opens `ProfileEditor` with `creating`, whose Save calls `addProfile` (label defaults to occupation).
6. **Posts.** `me()` builds the author from the active profile at the moment of posting or commenting, so later switches do not move old posts. Edits to a profile do not rewrite old posts (they keep a snapshot), which the spec does not require.
7. **Strangers see one profile.** `ProfilePreview` and `PersonProfile` only ever get one profile; nothing on the stranger path reads `store.profiles`.

## Risks / Trade-offs

- [Many call sites read `profile` directly] → keep the exported name working through `active()` so the change is mostly mechanical; `npm run check` catches the rest.
- [Gear tied to a deleted profile] → `sharedBy` falls back to active, and delete resets the tie.
- [Copying a profile copies link ids] → give copied links fresh ids so main-contact picks stay per profile.
- [3 is a testing limit] → one constant `MAX_PROFILES`.
- [Everything resets on reload] → as with the rest of the mock data; noted with a `ponytail:` comment.
