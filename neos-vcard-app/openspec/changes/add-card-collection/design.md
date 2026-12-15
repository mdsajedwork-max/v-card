## Context

`src/lib/NfcCard.svelte` renders the full card face (`variant="face"`, finishes and textures) and the `band` variant. The landing page's `cards.ts` defines the five designs, one material per colour, prices `৳___`, and a `swatch` map for buttons that take a card's colour. The landing cards section is `#cards`, a carousel with no per-card deep link; it is read-only from this project. The Card tab is `src/routes/preview/card/+page.svelte`, currently `<Soon>`. Buttons: `.vc-btn` / `.vc-btn--primary` / `.vc-btn--secondary` in `src/app.css`. Breakpoints: `nav` 760, `md` 860.

## Goals / Non-Goals

**Goals:** one data file for designs and owned cards; the order link already carries the card id so the landing page can adopt it later without an app release.

**Non-Goals:** in-app cart or checkout, card management (lost card, deactivate), editing the profile on the card, changing the landing page.

## Decisions

- **`src/lib/cards.ts`:** `designs: { finish, texture }[]` in the five-design order (names and materials come from i18n by finish, so Bangla is first-class); `owned: { finish, texture, status: 'active' | 'shipping', since: string /* ISO date */ }[]` with one Active matte PVC card; `holder = { name, role }` mock; `orderUrl(finish) = \`https://neos-vcard.vercel.app/?card=${finish}#cards\``.
- **Strings:** `cards_mine`, `cards_collection`, `card_active`, `card_shipping`, `card_since`, `card_yours`, `card_order`, `new_tab`, plus `design_<finish>` and `material_<texture>` keys in en and bn. Dates format with `toLocaleDateString` in the current language (`bn-BD` / `en-GB`, day month year).
- **My cards layout:** under 760px the card face stacks above the details; from 760px it sits left at max 400px with details to the right. Status as a static chip (28px, `line` border, `radius-sm`) with a small dot: `positive` for Active, `brand` for On the way.
- **Collection, phone:** `flex snap-x snap-mandatory overflow-x-auto` with each item `basis-[80%] shrink-0 snap-start`, gutter-aligned with `scroll-padding`, scrollbar hidden; the 20% leftover is the peek. **PC:** `nav:grid nav:grid-cols-3 md:grid-cols-5` (3 columns between 760 and 859 so faces stay legible), no overflow.
- **Collection item:** face (`aria-hidden`), then design name (`label`), material and price (`body-sm text-ink-muted`), then either the "Yours" chip or `<a class="vc-btn vc-btn--secondary" href={orderUrl} target="_blank" rel="noopener" aria-label="{card_order}: {design}, {new_tab}">`. Secondary rather than primary so five orange buttons do not shout; matches the design system's one-primary-per-view rule.
- **Mouse drag on the row:** touch swipes natively, but the simulator drives the app with a desktop mouse, which never drag-scrolls. `src/lib/dragScroll.ts` (a Svelte attachment) drags `scrollLeft` for mouse pointers only, pauses snap while dragging so the row settles on release, and swallows the click that ends a drag so it does not trigger an Order link.
- **Prices** come from one `PRICE = '৳___'` constant in `cards.ts` until confirmed.

## Risks / Trade-offs

- [Landing page ignores `?card=` today, so the link lands on the first card] → Accepted by the user; the URL already carries the id. Follow-up belongs to the landing project.
- [External link leaves the app] → Opens in a new tab, and the accessible name says so.
- [Mock holder name and owned card] → Replaced by account data when the API lands; kept in `cards.ts` only.
