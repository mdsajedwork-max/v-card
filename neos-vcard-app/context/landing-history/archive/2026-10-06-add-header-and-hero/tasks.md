## 1. Foundation

- [x] 1.1 Replace `src/app.css` with Appendix A tokens (both grounds, scales, motion, reduced-motion rule), `@theme inline` colour/radius/font mappings and type-style `@utility` classes; verify `npm run check` passes and `bg-surface-0` differs inside `data-theme="on-black"`
- [x] 1.2 Add Google Fonts preconnect + stylesheet link to `src/app.html`; verify Sora, Instrument Sans, JetBrains Mono and Hind Siliguri load in the network panel
- [x] 1.3 Create `src/lib/i18n.svelte.ts` (lang state, `t()`, en/bn strings for header + hero, localStorage persistence in try/catch, `<html lang>` sync); verify toggling changes `document.documentElement.lang` and survives reload
- [x] 1.4 Add skip link and `id="main"` target in `+layout.svelte`; verify first Tab shows "Skip to content" and moves focus to main

## 2. Header

- [x] 2.1 Rebuild `Header.svelte`: on-black 72px sticky bar, wordmark with orange dot, five anchor links, EN | বাংলা segmented toggle (`aria-pressed`), cart button with count and aria-label, primary "Get the card" → `#cards`; verify layout at 1280px
- [x] 2.2 Add scroll state (passive listener, >8px → hairline + `shadow-sm`, 220ms); verify by scrolling
- [x] 2.3 Add mobile menu under 760px (disclosure with `aria-expanded`, closes on Escape/outside/link, focus returns); verify with keyboard only at 375px
- [x] 2.4 Hide header primary under 760px (always in menu, per blueprint 3.1; covers the hero-visible rule without an observer); verify only one orange button visible at 360px on load
- [x] 2.5 Nav link underline hover/focus animation and focus rings on all controls; verify by tabbing through the header

## 3. Hero

- [x] 3.1 Create `src/lib/components/ui/NfcCard.svelte` (matte 1.586:1, 18px radius, inner highlight, wordmark, inline NFC mark, sample name + meta, no chip, alt text via `role="img"`/label); verify render at 340px wide
- [x] 3.2 Add pointer tilt (≤8°, glare, fine pointer only, off under reduced motion) and keyboard/click tap ripple (two rings, 720ms, 160ms apart) to `NfcCard`; verify with mouse, Enter key, and DevTools reduced-motion emulation
- [x] 3.3 Rebuild `Hero.svelte`: on-black, eyebrow, two-tone `display-xl` h1, lead, primary `#cards` + secondary `#studio`, price line, payment names, card with orange glow and tap hint, all strings via `t()`; verify desktop 55/45 layout at 1280px
- [x] 3.4 Responsive hero: card above text under 860px (max 280px tall), stacked full-width buttons under 640px; verify at 360 x 800 with no horizontal scroll

## 4. Verification

- [x] 4.1 Run `npm run check` and `npm run build`; both succeed with no errors
- [x] 4.2 Check header + hero in Bangla at 360px, 768px and 1280px; no overflow, no tofu, Bangla tracking ≥ -0.01em
- [x] 4.3 Keyboard and screen-reader pass: logical focus order, visible focus rings, one `h1`, cart announces count, toggle announces state
