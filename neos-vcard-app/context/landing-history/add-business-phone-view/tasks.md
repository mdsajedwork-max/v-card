## 1. Phone mockup

- [x] 1.1 In `BusinessDashboard.svelte`, add a `phone(a, b)` snippet: solid device frame, `cqw`-scaled screen with a status bar, an analytics layer (2 numeric KPIs, `series` sparkline, 3 activity rows with faces) and a portal layer (search field, 3 candidate rows with faces), cross-faded by `b`. Verify `npm run check` passes.
- [x] 1.2 Add the face sprite helper (`profiles.svg`, fixed indices) and the phone styles. Verify `npm run check` passes.

## 2. Placement and motion

- [x] 2.1 Wrap the animated panel in a relative container with the phone overlapping bottom-right (`hidden lg:block`), driven by `A`, `B` and a slightly delayed entry. Verify `npm run check` passes.
- [x] 2.2 Add the phone beside both stacked views in the static fallback, fully built. Verify `npm run check` and `npm run build` pass.

## 3. Verification

- [x] 3.1 Hand off to the user for manual checks at desktop width: the phone overlaps the panel's right edge, builds with step 1, switches with step 2, reverses on scroll up, is hidden on mobile, and is present in the reduced-motion fallback. (manual checks pending with user)
