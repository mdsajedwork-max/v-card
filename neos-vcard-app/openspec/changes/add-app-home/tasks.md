## 1. Theme

- [x] 1.1 Add the pre-paint theme script to `src/app.html` (saved choice, else device preference, sets `data-theme` and `color-scheme` on `<html>`, try/catch around storage) and verify `npm run check` passes
- [x] 1.2 Create `src/lib/theme.svelte.ts` with `theme` state, `initTheme()` (storage + live `prefers-color-scheme` listener while on System) and `setTheme()`; call `initTheme` from the root layout; verify `npm run check` passes
- [x] 1.3 Add the `html` colour transition over `--dur-slow` / `--ease-out` in `src/app.css`, disabled under `html.reduced`; verify `npm run build` passes

## 2. Top bar and menu

- [x] 2.1 Create `src/lib/Logo.svelte` from `logo-paths.ts` with token fills and an accessible name; verify `npm run check` passes
- [x] 2.2 Add en and bn strings for menu open/close, Home, language, theme, Light, Dark, System to `src/lib/i18n.svelte.ts`; verify `npm run check` passes (both languages share keys)
- [x] 2.3 Create `src/lib/TopBar.svelte`: sticky 72px bar with hairline, logo link, 40px menu button with crossfading menu/close icons, `aria-expanded` / `aria-controls` / open-close label; verify `npm run check` passes
- [x] 2.4 Add the menu panel: Home row with icon tile, language segmented switch, theme segmented switch (Light / Dark / System) wired to `setTheme`, design-system surface, radius, shadow and the fade + 6px rise over `--dur-base`, `inert` when closed; verify `npm run check` passes
- [x] 2.5 Add close on Escape (refocus button), outside tap, close button (refocus) and Home link; verify `npm run check` passes

## 3. Home page

- [x] 3.1 Mount `<TopBar />` in `src/routes/preview/+page.svelte`, remove the section's fixed `data-theme="black"`, and size the body to the viewport minus the bar; verify `npm run check` and `npm run build` pass
- [x] 3.2 Hand off to the user for a manual check in the simulator: bar and logo in both themes, menu motion and every close path, theme switch persists across the reload button, System follows the device, no wrong-theme flash, splash and simulator shell unaffected
