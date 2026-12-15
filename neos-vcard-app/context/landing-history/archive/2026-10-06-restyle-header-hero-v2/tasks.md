## 1. Foundation

- [x] 1.1 Replace tokens in `src/app.css` with the V Card table (grounds `white`/`black`, all colour, shadow, radius, layout, duration, easing tokens), update `@theme inline` mappings and remove old names; verify `npm run check` passes and `grep -r "on-white\|on-black\|surface-0\|hairline\|border-strong" src` returns nothing
- [x] 1.2 Swap fonts in `src/app.html` to Geist (300–500), Geist Mono and Anek Bangla; set the font stacks in `@theme`; verify the build succeeds and the font URL is in the built `index.html`
- [x] 1.3 Rewrite type utilities to the new scale (display-xl 56/60/300, heading-lg, body-lg, body 15/24, label, caption) with mobile step-down, plus `:lang(bn)` overrides to the `bn-display`/`bn-heading`/`bn-body` metrics; verify the classes exist in the built CSS
- [x] 1.4 Add the `vc-frame` utility (1264px, `border-x` line, 32px / 20px padding) and set `focus-visible` to the `focus-ring` token; verify via check/build
- [x] 1.5 Restyle buttons: primary (brand, chevron slide 3px, press 98%, hover/press fills), secondary (`line-control` border, `brand-ink` text, no chevron), 44px height, `radius-sm`; verify via check/build
- [x] 1.6 Add the reveal mechanism: an inline `js` class script in `app.html` and `[data-reveal]` CSS animation (600ms, `--d` stagger), off under reduced motion and without JS; verify the built HTML contains the script
- [x] 1.7 Update `i18n.svelte.ts`: name "V Card", new hero copy (EN + BN from the design system), Sign in, Order a card, menu titles/rows, section-bar tabs; remove cart and ripple strings; verify `npm run check` reports no missing keys

## 2. Header and section bar

- [x] 2.1 Rebuild `Header.svelte`: `data-theme="white"`, sticky, 72px, `line` bottom border, inside `vc-frame`; wordmark, three menu triggers, segmented language toggle (`radius-sm`), Sign in (secondary), Order a card (primary → `#programs`); cart removed; verify via check
- [x] 2.2 Create `NavMenu.svelte` (disclosure: hover/click/Enter open, 120ms close grace, Escape returns focus, outside click closes; 340px panel, `shadow-float`, rise 6px; rows with 40px icon tile, title, description, `brand-tint` hover; arrow rotates); use it for Products/Solutions/Resources; verify via check
- [x] 2.3 Restyle the mobile menu (<760px): grouped menu links, Sign in, Order a card; header bar shows wordmark, toggle and menu button only; keep the existing Escape/outside/link close behaviour; verify via check
- [x] 2.4 Create `SectionBar.svelte`: sticky under the header, 56px, `surface-card`, `radius-md`, `shadow-float`, five tabs with anchors, one sliding `brand-tint` thumb (hover and current), `aria-current`, horizontal tab scroll on narrow screens; mount it in `+layout.svelte`; verify via check/build

## 3. Hero

- [x] 3.1 Update `NfcCard.svelte`: `finish` prop (matte, ember, peach, sun, umber) with matching text colours, `radius-lg`, `shadow-card`, tilt ≤9° with glare, root as a non-interactive `aria-hidden` div, ripple code removed; verify via check
- [x] 3.2 Rebuild `Hero.svelte`: `data-theme="white"`, `vc-frame`, centred two-tone h1 (max 880px), lead (max 560px), primary → `#programs` and secondary → `#build`, 128px top padding, stacked full-width buttons under 640px; verify via check
- [x] 3.3 Add the card fan: five faces with Bangladeshi sample names, `--i` positioning, `glow-brand`, spread on hover, pointer drift, tilt only on fine pointer and without reduced motion, three cards under 640px, one accessible description; verify via check
- [x] 3.4 Apply `data-reveal` with 70ms stagger to the headline, actions and fan; verify the reveal attributes appear in the built HTML

## 4. Verification

- [x] 4.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings (missing-anchor warnings excepted)
- [x] 4.2 Hand off to the user for manual visual testing at 360px, 768px and 1280px in EN and BN, plus keyboard and reduced-motion checks; record their result before archiving (user approved 2026-10-06)
