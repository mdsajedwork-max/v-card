## 1. Prerequisite

- [ ] 1.1 Archive `add-saved-contacts` then `restyle-contact-tiles` so `saved-contacts` exists in `openspec/specs/`; verify `openspec list --specs` shows it

## 2. Data and building blocks

- [x] 2.1 Grow `src/lib/contacts.ts` to about 40 mock contacts (most letters, a few empty) with one or two shared channels each (call, WhatsApp, email, LinkedIn) and add `norm`, `matches`, `letterOf`, `group`, `channelHref` and `actionsOf` helpers with an `assert`-based self-check run once from the command line; verify the self-check and `npm run check` pass
- [x] 2.2 ~~Add a `chip` variant to `NfcCard`~~ dropped at review: rows show no card visuals, `NfcCard` unchanged; verify `npm run check` passes
- [x] 2.3 Add en and bn strings: search label and placeholder, clear search, no matches ("No contacts match “{q}”"), jump to letter; verify `npm run check` passes

## 3. Home list

- [x] 3.1 Create `src/lib/ContactRow.svelte` (40px avatar, name, occupation · city, number or email from 760px, the contact's one or two channel actions in a fixed-width slot) and delete `src/lib/ContactTile.svelte`; verify `npm run check` passes
- [x] 3.2 Create `src/lib/AlphaIndex.svelte` (letters with dimmed empties, click to jump, touch scrub with pointer capture, keyboard operable); verify `npm run check` passes
- [x] 3.3 Rebuild Home: heading and count, search with clear button, sticky letter sections at full width with a column layout from 860px, index rail hidden while searching, no-matches and empty states; verify `npm run check` and `npm run build` pass
- [ ] 3.4 Hand off to the user for a manual check in the simulator: rows at 393 and 1440 wide in both themes and languages, sticky headers, index jump and touch scrub, search by name, job and number fragment, no-matches message
