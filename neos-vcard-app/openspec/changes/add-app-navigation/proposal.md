## Why

The app has one page and a hamburger that hides everything. A phone app needs its main destinations one thumb-tap away, and a PC view has room to show them in the top bar. This sets the navigation every later screen hangs off.

## What Changes

- Five main destinations: **Home, Feed, Card, Insights, Me**. Home keeps today's content; the other four are new "coming soon" pages so the navigation can be built and tested now. (Assumed from the product: network feed, card and live profile, tap analytics, account and CV builder. Confirm or change the list before apply.)
- **Phone (under 760px):** a fixed bottom navigation bar with the five destinations (icon + label). The top bar shows the logo only.
- **PC (760px and up):** no bottom bar. The five destinations sit in the top bar beside the logo.
- **BREAKING (to `add-app-home`):** the hamburger menu is removed at every width. Language and theme switches move to the Me page.
- The splash and top bar move into a shared app layout so every app page has them; the splash still plays once per load, not on each tab change.

## Capabilities

### New Capabilities
- `app-navigation`: the main destinations, the phone bottom bar, the PC top-bar links, the active state and the 760px switch between them.

### Modified Capabilities
- `app-shell`: the top bar loses the hamburger menu and gains the PC links; the menu requirements are removed.
- `app-theme`: the theme switch lives on the Me page instead of the menu.

## Impact

- Depends on `add-app-home` being archived first (its `app-shell` and `app-theme` specs become the base this change edits).
- New `src/routes/preview/+layout.svelte` (splash, top bar, bottom bar), new pages `feed`, `card`, `insights`, `me` under `src/routes/preview/`, new `src/lib/BottomNav.svelte` and `src/lib/nav.ts`.
- `src/lib/TopBar.svelte` loses the menu; `src/routes/preview/+page.svelte` loses the splash and top bar mounts.
- `src/lib/i18n.svelte.ts`: destination labels and page strings (en and bn).
- No new dependencies.
