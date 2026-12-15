## Context

Other people are `Contact` records (`contacts.ts`, nearby people in `bump.svelte.ts`); `profileOf(c)` turns one into the single `Profile` that `PersonProfile` shows. `saved.svelte.ts` keeps saved and removed ids. The user's own profiles come from `add-multiple-profiles` (`store.profiles` in `profile.svelte.ts`, the switcher on Me). See proposal.md for why.

## Goals / Non-Goals

**Goals:** several saved profiles under one contact with the least change to the existing contact and profile code; native platform features for the sheet and the paging.

**Non-Goals:** real accounts or sync; offering profiles on paths other than Save; saving another person's profiles one by one from their pages (declined ones stay declined in this mock).

## Decisions

**Other people's profiles hang off the contact.** `Contact` gains an optional `others: { id, label, visibility, ...contact fields }[]`; the contact itself stays the default profile. Sample data: most nearby people and a few saved contacts get one Public extra, some a Hidden one. Alternative: one `Contact` per profile with a shared person id; rejected because Home, search and the AlphaIndex would all need regrouping.

**Saved state per person.** `saved.svelte.ts` adds `extra: Record<contactId, string[]>` (saved extra profile ids, in save order) and `declined: Record<contactId, string[]>`. `offerFor(c)` = Public `others` not in either list. Removing a contact clears both.

**Sheet is a native `<dialog>` inside PersonProfile.** It opens with `showModal()` after Save, on top of the profile (top layer), styled as a bottom sheet under 760px and a centred panel from 760px. Ticks are checkboxes. Save then dismisses both the sheet and the profile with the existing exit motion. Alternative: a separate global sheet; rejected, the sheet belongs to the save moment.

**Pages are a CSS scroll-snap strip.** `overflow-x: auto; scroll-snap-type: x mandatory`, one `ProfilePreview` per page at full width. Native swipe and momentum come free; arrows call `scrollBy`; the current page is read on `scrollend` (falling back to a scroll listener). The bar reads the current page's `mainOf`. Under reduced motion, `scroll-behavior: auto`. Alternative: a GSAP draggable; rejected as more code for what scroll-snap does.

**Own profiles get `visibility`.** `Mine` gains `visibility: 'public' | 'hidden'` (default `'public'`; not `vis`, which already holds per-field visibility), set from each switcher row with a two-state Public / Hidden toggle (the `VisibilityMenu` dropdown would be clipped inside the switcher popover). It only decides what is offered after Save, never what opens.

## Risks / Trade-offs

- [A vertical scroll inside a horizontal snap strip can feel sticky on some phones] → each page scrolls with the dialog (vertical), the strip only on x; check on a real phone.
- [The `add-multiple-profiles` rule "Strangers see one profile" is changed] → recorded in the proposal; its spec text is updated when either change is archived.
- [Dots and arrows add chrome to the profile top] → shown only when there is more than one saved profile.
