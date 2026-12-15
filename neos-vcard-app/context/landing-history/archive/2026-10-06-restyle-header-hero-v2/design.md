## Context

The header and hero exist from `add-header-and-hero` (archived): tokens in `src/app.css` under `data-theme="on-white|on-black"`, Tailwind v4 `@theme inline` mappings, type `@utility` classes, `.btn-primary`/`.btn-secondary` in `@layer components`, an i18n rune store, and `NfcCard.svelte` with tilt, glare and ripple. The structure stays the same; the values and visuals change to `v-card-design-system.md`. The `tokens.css` and `bundle.js` files that doc mentions don't exist, so everything is built in Svelte/CSS. Testing is manual by the user; automated verification is `npm run check` plus `npm run build`.

## Goals / Non-Goals

**Goals:**
- Swap the token layer in place, keeping the same mechanism (CSS variables per `data-theme`, mapped via `@theme inline`), so later sections keep working the same way.
- Reuse `NfcCard` for every face in the fan, and later for the card builder.

**Non-Goals:**
- Real menu destinations. Menu rows link to placeholder anchors.
- The rest of the page and the footer restyle.
- A generic `VCard.init()` helper. Svelte components own their own behaviour.

## Decisions

1. **Token rename, not aliasing.** Old names (`surface-0`, `hairline`, `border-strong`, `on-white`) are removed and the new names are used directly. Only the header, hero and layout use them, so a clean rename is cheap now and avoids two vocabularies. *Alternative:* alias old to new, which leaves dead names around forever.
2. **Frame as a utility class `vc-frame`** (max-width 1264px, `mx-auto`, `border-x border-line`, padding 32px or 20px) applied inside each section. This is simpler than a wrapper component, and it matches the design system's own class name.
3. **Header and section bar both `position: sticky`.** The header sticks at `top: 0`, and the section bar wrapper sticks at `top: 72px` with 12px of breathing room. They are separate elements so the bar can sit in the frame with its own float shadow.
4. **Hover menus are one `NavMenu.svelte` component**, built as a disclosure pattern: the trigger has `aria-expanded`, the panel is a list of links. It opens on `pointerenter` and on click/Enter, and closes on `pointerleave` (with a 120ms grace delay), Escape or outside click. Menu data (title, description, icon) lives in the i18n dictionary for bilingual copy. *Alternative:* CSS-only `:hover` / `:focus-within`, which can't expose `aria-expanded` or handle Escape properly.
5. **Sliding thumb.** A single absolutely positioned element whose `translateX` and width come from the measured hovered or current tab (`offsetLeft` / `offsetWidth`), with a `dur-slow` transition. The same code will serve the future segmented controls. The current tab defaults to Overview; scroll-spy is deferred until those sections exist.
6. **Fan layout.** Five `NfcCard`s are absolutely positioned in a relative stage. Each has `--i` (-2..2), giving `translateX(calc(var(--i) * var(--spread)))` and `rotate(calc(var(--i) * 6deg))`. Hover increases `--spread`. Pointer drift sets `--dx` / `--dy` on the stage (a few pixels). Tilt moves inside `NfcCard`, limited to 9°. Under 640px, cards with `--i` of ±2 are hidden, leaving three. Ripple code is removed from `NfcCard`, and its root becomes a non-interactive `div` (it was a button) because the hero cards aren't controls anymore.
7. **Reveal** uses a `data-reveal` attribute with `--d` (0, 70, 140ms…), applied through a CSS animation that only runs when `html` has a `js` class (added in `app.html` with a tiny inline script). Without JavaScript or under reduced motion, the content is visible.
8. **Bangla type** uses `:lang(bn)` overrides: `.display-xl` maps to the `bn-display` metrics, and body to `bn-body`. No per-component branching is needed.
9. **Language toggle** keeps its behaviour. It is restyled to `radius-sm` on `surface-sunken` with a `brand` thumb, which follows the "pills for swatches only" rule.

## Risks / Trade-offs

- [Geist at weight 300 can look thin on low-DPI Android] → The design system mandates it. A Bangla fallback at 400 is kept via the `bn-*` styles.
- [The sticky header plus sticky bar (about 140px) eats vertical space on small phones] → On screens under 640px the bar loses its outer margin and the shadow shrinks. Acceptable for now; the user can review manually.
- [Hover menus on touch devices] → Tap opens via click; on mobile the header uses the menu panel instead.
- [Menu and section anchors don't exist yet] → `handleMissingId: 'warn'` stays in `vite.config.ts`.

## Open Questions

- Real entries for the Products / Solutions / Resources menus. Placeholders are used until the business defines them, which doesn't change the structure.
