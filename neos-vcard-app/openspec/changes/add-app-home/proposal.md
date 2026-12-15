## Why

The app page is a bare "coming soon" block with no navigation and a fixed black ground. It needs a real home shell: a top bar with the V Card logo and a hamburger menu, and a light and dark theme the person controls, built strictly on the V Card design system so every later screen inherits it.

## What Changes

- Top bar on the app home: V Card logo on the left, hamburger menu button on the right, 72px high with a hairline bottom border, sticky at the top.
- Hamburger menu: a panel that drops under the top bar with the design system's menu motion (fade in, rise 6px, 200ms ease-out). It holds a Home link, a language switch (English / বাংলা) and a theme switch (Light / Dark / System). Closes on Escape, on outside tap and on the close button, returning focus to the menu button.
- App-wide light and dark theme: the whole app follows the device setting by default; the switch overrides it and the choice is remembered on the device. The correct theme is applied before first paint, so there is no flash of the wrong theme.
- The existing "coming soon" content stays as the home body for now, below the top bar, following the active theme instead of a fixed black ground.
- The design system's "two grounds, not a light/dark mode" rule is extended for this app only: the same white and black token sets become the app's light and dark themes. No new colour tokens.

## Capabilities

### New Capabilities
- `app-shell`: the app home's top bar and hamburger menu: layout, contents, open/close behaviour, motion and accessibility.
- `app-theme`: the app-wide light and dark theme: default from the device, manual override, persistence and first-paint behaviour.

### Modified Capabilities

## Impact

- `src/app.html`: an inline pre-paint script sets the theme on `<html>`.
- New `src/lib/theme.svelte.ts` (theme state and persistence), `src/lib/Logo.svelte` (wordmark from the existing `logo-paths.ts`), `src/lib/TopBar.svelte` (bar and menu).
- `src/routes/preview/+page.svelte`: mounts the top bar; the body drops its fixed black theme.
- `src/lib/i18n.svelte.ts`: new en and bn strings.
- Simulator shell (`/`) keeps its own white ground; the splash keeps its own black ground. No new dependencies.
