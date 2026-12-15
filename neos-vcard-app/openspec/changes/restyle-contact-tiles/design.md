## Context

`add-saved-contacts` built `NfcCard.svelte` (front face: finish classes, texture gradients, glare, logo, NFC mark, name/meta, container-query text), `contacts.ts` (8 mock contacts, `telHref`) and `ContactTile.svelte` (card then three text lines). The landing page has `static/profiles.svg` (15 faces on a 5x3 sheet) and `src/lib/faces.ts` with `faceStyle(k)`, an inline background that crops face `k` into a square element. Design system: `surface-card`, `line`, `radius-md` for cards; `shadow-lift` only for things that rise on hover; icons 20px / 1.5 stroke in a 40px `radius-sm` tile with a 1px `line` border that fills `brand-tint` on hover; `heading-sm` 18px.

## Goals / Non-Goals

**Goals:** information first; the card stays recognisable as the person's card; one source of truth for finish and texture styling.

**Non-Goals:** contact detail view, editing, a list/row layout, changing the grid or ordering.

## Decisions

- **`NfcCard` gets `variant: 'face' | 'band'`.** `band` drops the aspect ratio and the name/meta block, sets a fixed 64px height, removes its own radius and shadow (the panel clips it), and keeps finish, texture, glare, logo and NFC mark at fixed sizes (logo 72px wide, mark 16px) instead of percentages. Reusing the component keeps the finish and texture CSS in one place. Alternative, a separate `CardBand.svelte`: duplicates the texture gradients.
- **Panel:** `<article class="overflow-hidden rounded-md border border-line bg-surface-card">`. Hover: `hover:-translate-y-0.5 hover:shadow-lift` with `transition-[transform,box-shadow] duration-(--dur-base) ease-(--ease-out)`; the global reduced-motion rule already zeroes transition durations, and the translate is skipped under `html.reduced`.
- **Avatar:** 56px circle, `-mt-7` over the band, `ring-4 ring-(--surface-card)` so it reads as cut out of the panel, `aria-hidden`. Background from `faceStyle(c.face)`; `profiles.svg` and `faces.ts` copied verbatim. `Contact` gains `face: number` (0 to 14), assigned uniquely in the mock data.
- **Text:** name `heading-sm text-ink`; `occupation · city` `body-sm text-ink-muted`; hairline `border-t border-line`; footer row: number as a `tel:` link in `label tabular-nums`, then two 40px icon tiles (`CallIcon`, `WhatsappIcon`) pushed right. Panel padding 20px (`p-5`), avatar row overlaps by half its height.
- **WhatsApp link:** `https://wa.me/<digits without +>` with `target="_blank" rel="noopener"`; a `waHref` helper beside `telHref`. Action labels via i18n: `call` / `whatsapp`, combined as `"{label} {name}"` in `aria-label`.
- **Card face variant stays** for future use (detail view); it is the default, so nothing else changes.

## Risks / Trade-offs

- [Avatars are sample faces that do not match the mock names' genders or ages] → Mock-only; real avatars come from the profile API.
- [Band hides the person's printed name, which made it look like "their card"] → Finish, texture, logo and NFC mark still read as a V Card; the name sits directly below in larger type.
- [wa.me opens a new tab on desktop] → Expected WhatsApp Web behaviour.
