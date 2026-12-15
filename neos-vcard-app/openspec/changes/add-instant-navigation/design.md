## Context

The app is SvelteKit with adapter-static; the five tab routes (`/preview`, `/preview/feed`, `/preview/qr`, `/preview/gears`, `/preview/me`) have no loaders, so navigation waits only for each route's code chunk (first visit) and for the new page's synchronous render. `app.html` sets `data-sveltekit-preload-data="hover"`, which on phones starts only at touch start. SvelteKit keeps the old page until the new one is ready and has no built-in route loading UI. Heavy parts: `HomeHero` (GSAP, `DotMatrix` canvas, live `NfcCard`), the contact list (38 rows), `FeedPost` with `PostArt` (which runs a `requestAnimationFrame` loop and assigns `$state` every frame, so Svelte re-renders the SVG 60 times a second per visible card), `BumpDemo`, `ProfileView`. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- Tap to visible response in one frame; skeletons wherever a part is not ready; no layout shift.
- Small reusable pieces, not per-page loading code.

**Non-Goals:**
- Real network data, caching or offline (there is no backend yet; the same `Ready` pattern takes a promise when there is).
- Page transition animations.

## Decisions

1. **Skeleton kit.**
   - `Skeleton.svelte`: `shape: 'line' | 'circle' | 'block'`, `w`, `h` (any CSS size), `r` (radius). A `surface-sunken` fill with a moving highlight (`background-position` animation on a gradient, transform-free so it is cheap), off under `html.reduced`. `aria-hidden`.
   - `Ready.svelte`: props `when?: Promise<unknown> | boolean` and two snippets, `skeleton` and `children`. Shows `skeleton` until `when` resolves or is true; with no `when`, until the part has mounted and one animation frame has passed (so heavy children start after first paint). The wrapper keeps the skeleton's box until the real part mounts, then swaps without a size change (each skeleton is given the real part's size: aspect ratios for cards and art, line heights for text).
   *Alternative:* `{#await}` blocks per page. Rejected: repeated code and no "after first paint" option.
2. **Instant tap.** The layout reads SvelteKit's `navigating`; while it targets a tab route it renders that route's skeleton (`RouteSkeleton.svelte`, one small layout per tab built from `Skeleton`) instead of the old page. `BottomNav`/`TopBar` mark an item current from `navigating.to` as well as the current path, so the highlight moves on tap.
3. **Preloading.** After the first load the layout calls `preloadCode()` for every nav href inside `requestIdleCallback` (with a timeout fallback), so later taps never fetch code.
4. **Heavy parts after paint.** Wrap each heavy part in `Ready` with its own skeleton: `HomeHero` card, numbers and matrix; contact rows past the first ~10 (rendered in a second step); each `PostArt`; `BumpDemo`; the CV/Profile header card. Light text and layout render directly.
5. **Post art motion.** Keep the timing function (`frame(motif, t)`), but stop storing `t` and derived frames in `$state`. The loop writes attributes and transforms directly to the moving SVG elements through refs (or sets CSS custom properties read by transforms), so no Svelte re-render happens per frame. The static picture and palette render once.

## Risks / Trade-offs

- [A skeleton flash on fast devices] → `Ready` swaps on the first frame when parts are ready, so the skeleton is at most a frame there.
- [Mismatched skeleton sizes cause a jump] → each skeleton uses the part's own aspect ratio or line height; checked page by page.
- [Post-art rewrite touches another change's code] → behaviour and look unchanged; only how frames are applied.
- [`navigating` covers all navigations] → route skeletons only for the five tab routes; other links behave as now.
