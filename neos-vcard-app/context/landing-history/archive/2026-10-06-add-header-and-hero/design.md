## Context

The app is SvelteKit with Svelte 5 runes, Tailwind v4 (CSS-first config), `adapter-static` and prerendering. Header, Hero and Icon exist as stubs, and `app.css` holds a placeholder theme. Hugeicons is installed and wrapped by `Icon.svelte`. There is no backend, and none will be added: everything runs in the browser (see proposal.md).

## Goals / Non-Goals

**Goals:**
- Set up a token foundation that the next 13 sections reuse unchanged.
- Build header and hero to match design system §4–§11 and blueprint §3.1–§3.2.
- Keep everything server-renderable (prerendered HTML), with JavaScript only adding enhancements.

**Non-Goals:**
- A component library: only the pieces these two sections need.
- Real cart state or routes beyond the homepage.
- Self-hosted font subsets (deferred to a production pass).

## Decisions

1. **Tokens as CSS variables scoped by `data-theme`, exposed via Tailwind v4 `@theme inline`.** Appendix A's CSS goes into `app.css` almost verbatim. `@theme inline` maps `--color-ink: var(--ink)` and similar, so utilities like `text-ink` and `bg-surface-0` resolve per ground at runtime. *Alternative:* the v3 `tailwind.config.js` mapping from Appendix A, which doesn't apply to v4.
2. **Type styles as a few `@utility` classes** (`display-xl`, `eyebrow`, `body-lg` and so on) carrying size, line height, tracking and the responsive steps. This keeps the scale in one place instead of repeating utility chains.
3. **i18n is a plain dictionary plus a rune store.** `src/lib/i18n.svelte.ts` exports `lang` state, `t(key)` and a `strings = { en: {...}, bn: {...} }` object. The choice is persisted in `localStorage` inside try/catch, and an effect sets `document.documentElement.lang`. Prerendering emits English. *Alternative:* an i18n library (paraglide, svelte-i18n), which is overkill for about 30 strings and adds a dependency.
4. **The card visual is a CSS/HTML component (`NfcCard.svelte`), not an image.** It renders crisp at any size, uses card tokens and needs no asset. Tilt comes from `pointermove` setting CSS custom properties (`--rx`, `--ry`, `--gx`), with `transform` only. Tilt is enabled only under `(hover: hover) and (pointer: fine)` and no reduced motion. The ripple is two absolutely positioned rings animated by a keyed CSS class. It will be reused by the later How-it-works and Studio sections.
5. **Header scroll state uses one passive scroll listener** that toggles a `scrolled` boolean at 8px. An IntersectionObserver on the hero drives the "hide header primary on mobile while hero visible" rule.
6. **Mobile menu is a disclosure panel** (a button with `aria-expanded` and `aria-controls`), not a modal dialog. It closes on Escape, outside click and link click, and focus returns to the button. This is simpler than a focus-trapped dialog and appropriate for a short link list.
7. **Icons: keep Hugeicons via the existing `Icon.svelte`.** It's already installed and has a matching stroke style. For the cart and menu, use the stroke icons. For the NFC mark, use an inline SVG in the card, because the design system calls for a specific 28px mark.
8. **Fonts load from Google Fonts in `app.html`**, using the preconnect and link tags from Appendix A, with `display=swap`.

## Risks / Trade-offs

- [The orange primary on white has a 2.3:1 fill edge] → Doesn't apply here: both sections are on black, where it is 8.5:1.
- [Bangla strings run longer and could wrap the header] → Test the header at 760px and 860px in Bangla. If links overflow, raise the menu breakpoint for `bn`.
- [Hydration flash: prerendered English, then a switch to Bangla for returning visitors] → Accepted for a UI prototype. An inline head script setting `lang` early can be added if it's noticeable.
- [Google Fonts adds a third-party request] → Development only. Self-hosting is listed in design system App. B.
- [Hugeicons deviates from the design system's Lucide choice] → Recorded in the proposal. Switching later only touches `Icon.svelte` imports.
