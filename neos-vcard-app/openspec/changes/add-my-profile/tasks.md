## 1. Prerequisite

- [ ] 1.1 Archive, in order, `add-app-home`, `add-app-navigation`, `add-qr-page`, `add-card-collection`, `add-card-showcase-motion` and `rework-products-tab`; verify `openspec list --specs` shows `app-navigation` and `app-theme`

## 2. Data, strings, settings

- [x] 2.1 Create `src/lib/profile.svelte.ts` (types, seeded profile state with default visibility, `visible`, `save`); verify `npm run check` passes
- [x] 2.2 Add en and bn strings: Settings, Back, Contact, Phone, Bio, Edit profile, Preview, Previewing as, Anyone, A saved contact, Exit preview, Public, Saved contacts, Hidden, Save, name, occupation, city, LinkedIn handle, characters left, required; verify `npm run check` passes
- [x] 2.3 Move the language and theme switches to `src/routes/preview/me/settings/+page.svelte` with a Back link; verify `npm run check` passes

## 3. Profile

- [x] 3.1 Create `src/lib/ProfileView.svelte` (live card cover, overlapping photo, name, occupation and city, bio, contact rows, visibility chips for the owner, audience filtering); verify `npm run check` passes
- [x] 3.2 Create `src/lib/ProfileEditor.svelte` (fields, bio counter, per-field visibility, required name and occupation, Save and Cancel, focus handling); verify `npm run check` passes
- [x] 3.3 Rebuild `src/routes/preview/me/+page.svelte` (profile first, gear in the top bar left of the avatar): Edit profile and Preview buttons, preview banner with audience switch and Exit; verify `npm run check` and `npm run build` pass
## 4. Redesign after review

- [x] 4.1 Create `src/lib/links.ts` (kinds, labels, icons, `href` and `short`) and `scripts/check-links.ts`; extend `profile.svelte.ts` with `address`, `links` and `setVis` (LinkedIn moves into links); verify the self-check and `npm run check` pass
- [x] 4.2 Add en and bn strings: Links, Address, Area, Add link, Remove link, each link kind name, Label, Handle or URL, Visibility; verify `npm run check` passes
- [x] 4.3 Create `src/lib/VisibilityMenu.svelte` (fixed-width 28px button, menu with three choices, design-system menu motion, keyboard, Escape and outside tap, focus return); verify `npm run check` passes
- [x] 4.4 Rebuild `src/lib/ProfileView.svelte`: bio under the occupation, Contact (phone, WhatsApp, email, address) and Links as aligned design-system rows with the menu for the owner, Add link for the owner, links opening in a new tab; verify `npm run check` passes
- [x] 4.5 Update `src/lib/ProfileEditor.svelte` (address area and city, link list with kind, value, label for Other, remove, Add link; no visibility selects) and the Me page actions (full width stacked on phone, centred side by side from 760px); verify `npm run check` and `npm run build` pass

## 5. Preview redesign

- [x] 5.1 Extract the profile top (cover, photo, name, occupation) into `src/lib/ProfileHeader.svelte` used by `ProfileView` (the stranger's item list is built in `ProfilePreview`, its only user); verify `npm run check` passes
- [x] 5.2 Create `src/lib/ProfilePreview.svelte` (header, bio clamped to three lines with Read more when it overflows, Public contact items and links, address as a map search, icon-only tile grid 4 / 6 per row with accessible names and tooltips); add Read more and Close strings in en and bn; verify `npm run check` passes
- [x] 5.3 Add `src/lib/ui.svelte.ts` (`previewing` flag); in `src/routes/preview/+layout.svelte` hide `BottomNav` and use the preview bar's height for the page padding while previewing; in `src/routes/preview/me/+page.svelte` replace the old preview (audience switch bar, labelled rows) with `ProfilePreview` and a fixed bottom bar with Edit profile and Close, Escape to close, flag cleared on leave; verify `npm run check` and `npm run build` pass

## 6. Check

- [ ] 6.1 Hand off to the user for a manual check in the simulator: Me at 393 and 1440 wide in both themes and languages, top-bar gear to Settings and back, editing and its validation, adding and removing links, inline visibility menus aligned and working by touch and keyboard, Preview as a stranger (bio Read more, icon grid opening each link or app, address to maps, bottom bar with Edit profile and Close, bottom nav hidden and back after Close), actions full width on phone and centred on PC
