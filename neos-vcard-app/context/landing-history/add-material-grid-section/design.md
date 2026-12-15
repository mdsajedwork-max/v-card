## Context

`cards.ts` holds the five variants (finish, texture, sample name, price placeholder) and `i18n` holds their names, materials, descriptions and specs (`variants`). `NfcCard` already supports finish, texture and pointer tilt with glare. `CardShowcase.svelte` has a local `swatch` map (fill and text per finish) for its colour-wave button.

## Goals / Non-Goals

**Goals:** a clean, simple grid that reuses existing data and components; buttons in each card's colour.

**Non-Goals:** spec flip or modal; cart behaviour; pinning or line art.

## Decisions

1. **Share the swatch map.** Move `swatch` (`finish -> [fill, text]`) from `CardShowcase.svelte` into `cards.ts` and import it in both sections, so the button colours stay identical.
2. **Grid:** CSS grid with `grid-template-columns: repeat(6, 1fr)` on desktop; each tile spans 2 columns, and the 4th tile starts at column 2, so the second row of 2 is centred. Tablet: 2 columns; under 640px: 1 column.
3. **Tile (ProgramCard pattern):** `surface-card`, 1px `line` border, `radius-md`, 24px padding; the card face on a `surface-sunken` stage with `radius-md` and 28px padding. Featured: `border-brand` plus `shadow-glow` and a chip (`brand-tint` fill, `brand-ink` text). Hover: `translateY(-4px)` plus `shadow-lift` over `dur-slow`.
4. **Buy button:** `vc-btn` with an inline `background` and `color` from the swatch, a slight brightness lift on hover, and the existing chevron slide.
5. **Arrival:** progress `a = clamp((viewportBottom - sectionTop) / (0.9 * innerHeight))` from one rAF scroll listener; tile `i` rises over `span(a, i * 0.08, i * 0.08 + 0.5)` (translateY 16px plus opacity). Not pinned; tiles are fully shown once the section is well in view. Without JS or with reduced motion, tiles are static.
6. **i18n:** `mat_claim`, `mat_more`, `mat_best`, `mat_buy`, `mat_specs`, `one_time` (exists), `variants` (exists).

## Risks / Trade-offs

- [Five coloured buttons compete for attention] → User's explicit choice; each is tied to its card, and the featured tile still leads through its edge and glow.
- [Peach and sun buttons are light] → Dark text (`on-brand`) on those fills keeps contrast.
