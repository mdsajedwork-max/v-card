## Why

The homepage is still the SvelteKit starter: placeholder Inter font, an indigo brand colour, and stub Header/Hero components. The first two sections the visitor sees (the header and the hero) carry the product claim and the primary action, so they come first. Building them also sets up the design-system foundation (tokens, fonts, grounds) that every later section will reuse.

This project is UI/UX only: no backend, cart logic or checkout. Interactions are visual and stay in the browser.

## What Changes

- Replace the placeholder theme in `app.css` with the design-system tokens: colours for both grounds (`data-theme="on-white"` / `"on-black"`), type scale, spacing, radius, shadows and motion, plus a reduced-motion override. Map them into Tailwind v4 `@theme`.
- Load Sora, Instrument Sans, JetBrains Mono and Hind Siliguri.
- Add a client-side EN | বাংলা language toggle backed by a small string dictionary for the header and hero. It updates the document `lang` attribute.
- Rebuild **Header**: 72px sticky black bar with the interim wordmark (Sora 700 plus an orange dot), five nav links, the language toggle, a cart button with a visual-only count, and the primary "Get the card". It gains a hairline and `shadow-sm` after 8px of scroll. Under 760px it shows a menu button with an accessible menu panel.
- Rebuild **Hero**: black ground with an eyebrow, a two-tone `display-xl` headline, a lead, a primary and a secondary button, a price/delivery line and payment names. The visual is a matte NFC card render with an orange glow, a pointer tilt with glare, and a tap ripple on click.
- Add a skip link and semantic landmarks. Header and hero meet WCAG 2.2 AA.
- Out of scope (later changes): trust strip and every section below it, the WhatsApp pill, the mobile bottom order bar, real cart/checkout, `/bn/` routes and hreflang, and the footer redesign.

## Capabilities

### New Capabilities
- `design-foundation`: design tokens, fonts, section grounds, reduced motion and the language toggle that every section depends on.
- `homepage-header`: the sticky site header and its mobile menu.
- `homepage-hero`: the hero section with its interactive card visual.

### Modified Capabilities
<!-- none: no existing specs -->

## Impact

- Code: `src/app.css`, `src/app.html`, `src/routes/+layout.svelte`, `src/lib/components/layout/Header.svelte`, `src/lib/components/sections/Hero.svelte`, plus new small components/files under `src/lib/` (card visual, i18n strings).
- Dependencies: none added. The project keeps the already-installed Hugeicons instead of the Lucide set named in the design system; the line style matches closely enough. Fonts come from Google Fonts during development.
- Content placeholders: the price (`৳___`) and the delivery promise stay as marked samples until the business supplies real values.
