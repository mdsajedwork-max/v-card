## Why

The design source has changed. `v-card-design-system.md` replaces the old Neos VCard system. It uses a Stripe Issuing-style layout (a 1264px hairline frame, a floating section bar, light 300-weight two-tone headlines), the Geist and Anek Bangla fonts, sharper radii and new token names. The header and hero built in `add-header-and-hero` follow the old system and need restyling before any further sections are built on top of them.

## What Changes

- **BREAKING (tokens):** replace the tokens with the new system: grounds `white` / `black`, plus `ground-alt`, `surface-card`, `surface-sunken`, `line`, `line-control`, `ink-subtle`, `brand-tint-strong`, `positive`, `critical`, the `art-*` card colours and `glow-brand`. Also new type, radius (4/8/16/28), shadow (float/lift/glow/card), layout, duration and easing values. `data-theme` values become `white` and `black`.
- Fonts move to Geist, Geist Mono and Anek Bangla. Bangla gets its own `bn-display`, `bn-heading` and `bn-body` styles.
- Add the **section frame**: a 1264px container with 1px `line` borders left and right that runs through every section, including on mobile.
- **Header** becomes white with a `line` bottom border. It holds the "V Card" wordmark, Products / Solutions / Resources hover menus (icon rows, placeholder entries), the language toggle restyled as a 4px segmented control, "Sign in" (secondary) and "Order a card" (primary with a chevron). Under 760px the menus collapse into a menu button.
- Add a **floating section bar** (56px, sticky under the header) with tabs that share one sliding `brand-tint` thumb.
- **Hero** becomes white: a centred two-tone `display-xl` headline (56px, weight 300), primary plus secondary actions, and a fan of five card faces (matte, ember, peach, sun, umber) over `glow-brand`. The fan spreads on hover and drifts slightly with the pointer, and it plays the page's one staggered reveal.
- **Removed:** the cart indicator (not in the new system) and the hero tap ripple (moves to the future "Why V Card" tap demo).
- Brand name changes from "Neos VCard" to "V Card".
- Verification is `npm run check` and `npm run build`. Visual testing is done manually by the user.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `design-foundation`: new grounds, typography, frame and reduced-motion reveal rules.
- `homepage-header`: white header, hover menus, section bar, cart removed, Sign in added.
- `homepage-hero`: white centred hero with a five-card fan replacing the single card, ripple removed.

## Impact

- Code: `src/app.css`, `src/app.html` (fonts), `src/lib/i18n.svelte.ts` (strings, name), `Header.svelte`, `Hero.svelte`, `NfcCard.svelte` (finishes, tilt up to 9°, ripple removed); new `SectionBar.svelte`.
- No new dependencies. Hugeicons stays.
- Footer and the rest of the page are untouched (they come later). Anchor targets for the menus and section bar don't exist yet; the build keeps warning about them instead of failing.
