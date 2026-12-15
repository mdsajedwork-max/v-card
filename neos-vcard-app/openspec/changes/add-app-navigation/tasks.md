## 1. Prerequisite

- [ ] 1.1 Archive `add-app-home` (after its manual check) so `app-shell` and `app-theme` exist in `openspec/specs/`; verify `openspec list --specs` shows both

## 2. Navigation data and routes

- [x] 2.1 Create `src/lib/nav.ts` with the five destinations (key, href, icon) and add en and bn labels plus Feed / Card / Insights / Me page strings to `src/lib/i18n.svelte.ts`; verify `npm run check` passes
- [x] 2.2 Create `src/routes/preview/+layout.svelte` mounting Splash, TopBar, the page and BottomNav, and remove those mounts from `src/routes/preview/+page.svelte`; verify `npm run check` passes
- [x] 2.3 Add `feed`, `card`, `insights` pages with the coming-soon pattern and a `me` page holding the language and theme switches; verify `npm run build` writes all five routes

## 3. Bars

- [x] 3.1 Add `viewport-fit=cover` to `src/app.html`; verify `npm run check` passes
- [x] 3.2 Strip the hamburger, menu panel, listeners and settings from `src/lib/TopBar.svelte` and add the `hidden nav:flex` destination links with the active state; verify `npm run check` passes
- [x] 3.3 Create `src/lib/BottomNav.svelte` (fixed, safe-area padding, 5 equal columns, icon over caption label, active state, `nav:hidden`) and pad the layout content by the bar height under 760px; verify `npm run check` and `npm run build` pass
- [ ] 3.4 Hand off to the user for a manual check in the simulator: bottom bar at 360 and 393 wide (English and Bangla), links at 1440 wide, switch at 760, active state on each page, Me settings work, splash only on full load
