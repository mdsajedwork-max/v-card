## 1. Asset

- [x] 1.1 Rename `neos-vcard/static/profile pics.svg` to `profiles.svg`, and confirm the 15-slot grid (5x3) by inspecting the face positions.

## 2. VFeed

- [x] 2.1 In `VFeed.svelte`, add a `face` state, shuffled from slots 0..14 in `onMount` (distinct, one per node), and verify `npm run check` passes.
- [x] 2.2 Replace the initials in `.node` and in the post `.avatar` with the sprite style (`--col`/`--row`, circle clip, neutral fill before assignment), keep the placeholder avatars blank, add `aria-label` to nodes, and verify `npm run check` passes.
- [x] 2.3 Drop the `initials` import from VFeed (the export stays: BusinessDashboard still uses it) and verify `npm run check` and `npm run build` pass.

## 3. Verification

- [x] 3.1 Hand off to the user for manual checks: faces show in the network and feed, they match per person, they change on reload, and there are no duplicates. (manual checks pending with user)
