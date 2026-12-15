## Context

The landing page's `NfcCard.svelte` (`../neos-vcard/src/lib/components/ui/`, read-only) is the card design: 5 finishes (`matte`, `ember`, `peach`, `sun`, `umber`) mapped to `bg-art-*` tokens, 3 textures (`pvc`, `metal`, `bamboo`) as CSS gradients, a glare layer, a pointer tilt, a QR back side, the logo top-left and NFC mark top-right, name and meta bottom-left sized with container query units. Light finishes recolour the logo via `--logo-accent` / `--logo-muted`, which the app's `Logo.svelte` does not support yet. All `art-*` and `on-brand` tokens already exist in `src/app.css`. Breakpoints: `sm` 640, `md` 860; there is no 1264 breakpoint token.

## Goals / Non-Goals

**Goals:** the same card face pixel-for-pixel; one data shape that a future API can fill; tiles that read well in both themes.

**Non-Goals:** contact detail view, search, edit/delete, backend, card back or flip, tilt.

## Decisions

- **Copy only the front face of `NfcCard`** into `src/lib/NfcCard.svelte`: finishes, textures, glare (static), logo, NFC mark, name/meta. Drop the QR back side and the tilt handlers: nothing here uses them, and a grid of tilting cards would be busy. If a later change needs tilt or the back, copy those parts then.
- **`Logo.svelte` overrides:** `accent: var(--logo-accent, var(--brand))`, `muted: var(--logo-muted, var(--ink-muted))`, matching the landing Logo so `mono-logo` faces work. No change for existing uses.
- **`src/lib/contacts.ts`:** `type Contact = { id; name; phone; occupation; city; finish; texture }` and an array of 8 mock Bangladeshi contacts covering all finishes and textures, sorted at the call site with `localeCompare`. The card face's meta line is `occupation · city`, as on the landing cards; the body shows occupation only, as asked.
- **`src/lib/ContactTile.svelte`:** an `<article>` with the card (`aria-hidden`) then a body: name (`label`/`heading-sm`), number as `<a href="tel:+8801…">` in `body-sm` with the formatted display text, occupation in `text-ink-muted`. `tel:` uses the digits-only E.164 form. The body sits on `ground`, so it follows the theme; the card face keeps its own finish colours in both themes.
- **Grid:** `grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 min-[1264px]:grid-cols-4`. An arbitrary `min-[1264px]` rather than a new token, since only this grid uses it.
- **Home page:** `vc-frame` section with an `<h1>` "Saved contacts" and a count in `text-ink-muted`, then the grid or the empty state. The empty state reuses the vertical centring from `Soon.svelte`'s pattern. `Soon` stays for the other tabs.

## Risks / Trade-offs

- [Copied card drifts from the landing page] → Copied verbatim for the face markup and styles; the file comment names its source.
- [Long names or occupations overflow the card face] → The face already scales text with container units; the body text wraps normally.
- [Mock data looks real] → Names and numbers are clearly sample data (`+880 1X12-345678` pattern) and live in one file to delete when the API lands.
