## Why

One person often needs more than one face: a founder who also tutors, a doctor with a private chamber, someone who keeps work and personal apart. Today the app has exactly one profile, and every card, tag, QR and bump leads to it. Letting one account hold several profiles, each tied to the gear that shares it, makes each card say the right thing without the user switching anything by hand.

## What Changes

- An account SHALL hold up to 3 profiles (limit for testing). The account itself keeps only the sign-in email and password; everything a profile has today (name, photo, occupation, bio, phone, email, address, links, visibility, main contacts) belongs to each profile, and a profile's email is separate from the sign-in email.
- One profile is **active**. QR (My QR), bump, and any gear left on "Follow active" share the active profile.
- Each owned gear (card, tag, keychain) gets a "Shows" setting in Gears: **Follow active** (default) or one specific profile. A gear tied to a profile always shares that profile, whatever is active.
- A **profile switcher** on Me: tap the profile name to open a list of profiles (bottom sheet on phones, dropdown on PC), make one active, add a new profile (start empty, or copy an existing one), rename or delete one.
- Deleting a profile: gear tied to it goes back to Follow active; the last profile cannot be deleted; deleting the active one makes the next one active.
- Strangers see only the one profile they reached; nothing lists or links to the user's other profiles.
- Saving someone saves the profile they shared. The user switching their active profile later does not change what others saved; edits to that profile do reach them.
- Feed posts are posted as the active profile.
- Settings' Account group shows the sign-in email and password, not a profile's phone or email.

## Capabilities

### New Capabilities
- `multiple-profiles`: several profiles per account with one active, the profile switcher, new/copy/rename/delete, per-gear "Shows" setting, which profile strangers reach through gear, QR and bump, what saving keeps, the account/profile split in Settings, and posting as the active profile.

### Modified Capabilities
(none: the profile, navigation, Gears and feed specs are all in changes that are not archived yet, so this change states its rules as new requirements instead of modifying them)

## Impact

- `src/lib/profile.svelte.ts`: one profile becomes a list of profiles with an active id; helpers take a profile.
- Me (`ProfileView`, `ProfileHeader`, `ProfileEditor`, `ProfilePreview`): read the active profile; new switcher on the header.
- Gears (`routes/preview/gears`, `products.ts` `Owned`): "Shows" setting per owned gear.
- QR page and `holder`: My QR encodes the active profile's address, not a fixed one.
- `bump.svelte.ts`, `saved.svelte.ts`, `feed.svelte.ts`: bump shares the active profile; posts carry the posting profile.
- Settings: Account group switches to sign-in email and password; new `account` mock beside `session.svelte.ts`.
- i18n strings (en and bn) for the switcher, Shows setting and dialogs. No new dependencies; still mock data until there is a backend.
