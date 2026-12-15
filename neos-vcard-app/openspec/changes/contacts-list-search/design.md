## Context

Home (`src/routes/preview/+page.svelte`) sorts `contacts` and renders `ContactTile` panels (64px `NfcCard` band, 56px overlapping avatar, name, occupation · city, number with Call and WhatsApp icon tiles) in a 1/2/3/4-column grid. `contacts.ts` has 8 mock contacts with `face`, `finish`, `texture`, plus `telHref` and `waHref`. The top bar is sticky at `--layout-nav-h` (72px); the phone bottom bar reserves `--bottom-nav-h`. `NfcCard` has `face` and `band` variants sharing finish and texture styles. Icons are Hugeicons at 20px / 1.5 stroke.

## Goals / Non-Goals

**Goals:** find any contact in a couple of seconds among hundreds; familiar phone-contacts behaviour; keep the list about people, not cards.

**Non-Goals:** contact detail view, edit or delete, Bangla-script name indexing, server-side search, virtualised rendering (fine up to a few hundred rows).

## Decisions

- **Channels:** `Contact` gets optional `phone`, `email` and `linkedin` plus `reach: Channel[]` (1 or 2 of `call`, `whatsapp`, `email`, `linkedin`) in the order the contact shared them. `channelHref(c, ch)` builds `tel:`, `wa.me`, `mailto:` and `linkedin.com/in/` links and returns null when data is missing; `actionsOf(c)` keeps channels that have a link and caps at two. Mock data cycles through 8 mixes (call+whatsapp, call+email, email+linkedin, call, email, whatsapp, linkedin+email, whatsapp+email) with `example.com` emails.
- **Data:** `contacts.ts` grows to about 40 mock contacts covering most letters (and none for a few, to show dimmed letters), reusing the 15 faces. Helpers there:
  - `norm(s)` lowercases and strips spaces, dashes and `+`.
  - `matches(c, q)` checks `norm(q)` against `norm` of name, occupation, city, phone and email.
  - `letterOf(name)`: uppercase first char if A to Z, else `#`.
  - `group(list)`: `[letter, Contact[]][]` in A to Z then `#` order.
  Pure functions, cheap enough to recompute on each keystroke. Their self-check is `scripts/check-contacts.ts` (plain throws, no Node imports since `@types/node` is not installed), run with `node scripts/check-contacts.ts`; it sits outside `src/` so the app build and `svelte-check` ignore it.
- **No card visuals in rows:** an earlier draft put a tiny chip of the contact's card beside the name; the user dropped it, so rows show only the person. `NfcCard` is unchanged and contacts keep `finish` and `texture` for a later detail view.
- **`ContactRow.svelte`** replaces `ContactTile.svelte`: `<li>` row, 64px min height, `flex items-center gap-3 py-3`, avatar 40px (`faceStyle`), text block (`label` name, `body-sm text-ink-muted` "occupation · city"), number (or email when there is no number) as a link, `hidden nav:inline`, before the actions. Actions are 40px icon tiles for the contact's own channels in an 88px right-aligned slot, so a one-button row lines up with a two-button row. Hairline via `border-b border-line`, last row without.
- **Sections:** `<section aria-labelledby>` per letter, header `<h2 id="letter-X" class="caption sticky top-(--layout-nav-h) z-10 bg-ground py-1">`. `scroll-margin-top: var(--layout-nav-h)` on headers so jumps land below the top bar (the global `scroll-padding-top` already adds this, checked during implementation).
- **`AlphaIndex.svelte`:** `<nav aria-label="Jump to letter">` fixed to the right edge of the list column (`sticky` within the page, vertically centred in the viewport between the bars), letters as buttons in `caption` size, `aria-disabled` and `text-ink-subtle/50` when empty. Click → `document.getElementById('letter-X').scrollIntoView({ block: 'start' })` (instant; smooth only without reduced motion). Touch scrub: `pointerdown` with `setPointerCapture`, then on `pointermove` find the letter under the finger with `document.elementFromPoint` and jump when it changes; `touch-action: none` on the rail so the page does not scroll. Keyboard: letters are buttons, so Tab and Enter work.
- **Search:** `<input type="search">` with a visible label (`sr-only`) and placeholder, 44px, `line-control` border, `brand-ink` focus ring per the design system, a clear button (`Cancel01Icon`) shown while non-empty. State `query = $state('')`; `shown = $derived(group(sorted.filter(c => matches(c, query))))`. No debounce needed at this size.
- **Layout:** the list and search use the full frame width (an earlier 720px cap left half of a PC screen empty), with `pr-8` reserving the rail; rail absolutely positioned in that padding. From 860px `ROW_GRID` (exported from `ContactRow.svelte`) turns each row into five columns, `2fr 1.4fr 1fr 1.6fr 88px` (name with avatar, occupation, city, number or email, actions), and the page renders a matching column-name row above the list; below 860px rows stack occupation · city under the name. Under 640px the rail is 20px wide with 11px letters so all 27 fit between the bars on a 640px-tall screen; letters compress with `flex-1` if the viewport is shorter.

## Risks / Trade-offs

- [27 letters may not fit on very short screens] → Letters share the available height with `flex-1` and a minimum of 14px; on tiny heights some letters render closer together but stay tappable via scrubbing.
- [Sticky headers under a sticky top bar can overlap] → Headers use `top: var(--layout-nav-h)` and sit below the bar's z-index.
- [Spec ordering] → Archive `add-saved-contacts` then `restyle-contact-tiles` before this change.
