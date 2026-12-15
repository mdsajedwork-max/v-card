## Why

The V Feed section ("Your network, always up to date") shows initials (FA, NJ, TR, AH, SA) as avatars. Real profile illustrations, now in `static/profile pics.svg`, make the network and feed feel like real people.

## What Changes

- The network nodes around the phone and the post avatars inside the phone feed show profile faces instead of initials.
- Faces come from the avatar sheet in `static/` (renamed `profile pics.svg` -> `profiles.svg`).
- On every page load each person gets a random, distinct face. A person's network node and their posts show the same face. Faces do not change until the next reload.
- VFeed stops using the `initials` helper (BusinessDashboard still uses it).
- The grey placeholder (older) posts stay blank.

## Capabilities

### New Capabilities
- `vfeed-avatars`: Randomised profile-face avatars for the V Feed network and feed.

### Modified Capabilities
<!-- none -->

## Impact

- `neos-vcard/static/profiles.svg` (renamed asset, ~85KB, fetched once and cached).
- `neos-vcard/src/lib/components/sections/VFeed.svelte` (markup and avatar styles).
- `neos-vcard/src/lib/data/feed.ts` (drop `initials`).
