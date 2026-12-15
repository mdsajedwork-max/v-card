## Context

`add-app-home` gave the app a `TopBar.svelte` (logo + hamburger with Home, language and theme) mounted with the splash in `src/routes/preview/+page.svelte`. `/preview` is the app root that the simulator loads; the simulator's `nav` breakpoint is 760px, matching the design system's "under 760px the menus collapse". Tokens and type utilities (`label`, `caption`, `ink-muted`, `brand-ink`, `line`, `ground`) are in `src/app.css`; `@theme` already defines `--breakpoint-nav: 760px`, so `nav:` variants work.

## Goals / Non-Goals

**Goals:** one list of destinations feeding both bars; every app page gets the same chrome from one layout; no hamburger.

**Non-Goals:** real content for Feed, Card, Insights or Me beyond the settings; a desktop side rail; hiding the bottom bar on scroll.

## Decisions

- **`src/lib/nav.ts`** exports one array `{ key, href, icon }` for Home (`/preview`), Feed, Card, Insights, Me (`/preview/<key>`), with icons `Home01Icon`, `News01Icon`, `IdentityCardIcon`, `Analytics01Icon`, `UserCircleIcon`. Both bars map it, so they cannot drift.
- **`src/routes/preview/+layout.svelte`** mounts `<Splash />`, `<TopBar />`, the page, then `<BottomNav />`. A layout persists across client-side navigation, so the splash plays on a full load only, not on tab changes. The home page drops its own mounts.
- **Active state** from `page.url.pathname` (`$app/state`): exact match for Home, prefix match for the others. `aria-current="page"` on the active link; colour `text-brand-ink`, others `text-ink-muted hover:text-ink`, `transition-colors duration-(--dur-base) ease-(--ease-out)`, off under `html.reduced`.
- **Breakpoint switch in CSS only:** the bottom bar is `nav:hidden` and the top-bar links `hidden nav:flex`. No JS width checks, so there is no flash and the simulator's resize is instant.
- **Bottom bar:** `fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ground`, `padding-bottom: env(safe-area-inset-bottom)`, a 5-column grid, each cell a link 56px high with the 20px icon (1.5 stroke) over a `caption` label. Page content gets matching bottom padding (`calc(56px + env(safe-area-inset-bottom))`) on the layout's main wrapper under 760px so nothing hides behind the bar. `viewport-fit=cover` is added to the viewport meta so the safe-area value is non-zero on notched phones.
- **Top bar:** the menu button, panel, window listeners and segment snippet are removed. At `nav` and up, links are `label` text, 24px apart, pushed to the right edge.
- **Me page:** gets the language and theme segmented controls moved from the menu (same radio-group markup), under a page heading. Feed, Card, Insights reuse a small "coming soon" pattern: heading + `body-lg text-ink-muted` line, all strings via i18n.
- **Spec ordering:** this change MODIFIES/REMOVES requirements introduced by `add-app-home`, so `add-app-home` is archived first; archiving this one second then applies cleanly.

## Risks / Trade-offs

- [Five labels in Bangla may be wide at 360px] → `caption` size, equal columns, labels single-line with ellipsis as a last resort; checked at 360px by the user.
- [Fixed bottom bar overlaps content] → layout bottom padding equal to the bar height plus safe area.
- [Removing the hamburger reverses part of `add-app-home` before it is archived] → Archive `add-app-home` first so the history shows both steps.
