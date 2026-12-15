## 1. Snap controller

- [x] 1.1 Create `neos-vcard/src/lib/snap.ts` with the provider registry (`snapPoints`) and `initSnap()`, which does gesture tracking (wheel/touch/keys → direction, timestamp, cancel), the `scrollend` trigger with a debounce fallback, the intro-lock guard, target selection, and the rAF eased tween. Verify `npm run check` passes.
- [x] 1.2 Call `initSnap()` from `neos-vcard/src/routes/+page.svelte` `onMount` with cleanup. It is a no-op without `html.js` or with `html.reduced`. Verify `npm run check` passes.

## 2. Register rest points

- [x] 2.1 Hero (`0`) and CardShowcase (`pinAt + k*step`) register points in their `onMount` when animated. Verify `npm run check` passes. (Hero `0` is built into the controller)
- [x] 2.2 NfcExplainer and VFeed register their settled positions from their own `geo` formulas. Verify `npm run check` passes.
- [x] 2.3 HowItWorks, BusinessDashboard, AppShowcase and Comparison register one point per integer step of their progress variable (with `LEAD` applied). Verify `npm run check` passes.
- [x] 2.4 MaterialGrid and Reviews register their top edge plus a `free` range through the page end. Verify `npm run check` passes. (MaterialGrid's free range runs to the page end and covers Reviews and the footer)

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build` in `neos-vcard` and confirm both succeed. Then hand off to the user for manual checks against the spec scenarios: small scroll from the hero, a card flip completing, a cancel mid-settle, free scrolling in Reviews, anchor links not snapping. (check and build pass; manual checks pending with user)
