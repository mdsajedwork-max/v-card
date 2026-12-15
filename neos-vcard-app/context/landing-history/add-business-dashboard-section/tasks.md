## 1. Content and data

- [x] 1.1 Add EN/BN strings (headline, switch labels, sidebar items, top bar, KPI labels and trends, chart months, table headers and actions, portal search, chips, match count, candidate headers, buttons, "Sample data") to `i18n.svelte.ts`; create `src/lib/data/dashboard.ts` (KPI targets, chart series, cities with positions and counts, activity rows, candidates using the card holders); verify `npm run check` passes

## 2. Section 6

- [x] 2.1 Create `BusinessDashboard.svelte` (id `business`, `ground-alt` band, `vc-frame`): headline, switch, white panel with sidebar, top bar, analytics view (KPIs, chart, dot map, activity table) and portal view (search, chips, count, candidate table), buttons; static fallback (both views stacked, fully built); mount after `HowItWorks` in `+page.svelte`; verify via check/build
- [x] 2.2 Animated mode: pinned stage; entry, step 1 (count-up, chart draw, map dots, rows) and step 2 (thumb slide, cross-fade, Talent active, chips, candidate rows), plus a 200px hold, all scroll-linked and reversible per the design; verify via check
- [x] 2.3 Mobile (< 860px): no sidebar, KPIs in two columns, chart, three rows, 0.8 viewport per step, no horizontal scroll; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (1920px, a laptop, 360px; EN/BN; scroll down, stop mid-step, up; reduced motion); record the result before archiving
