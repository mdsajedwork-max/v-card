## Why

Tapping a tab in the bottom navigation can leave the old page on screen for a moment before the new one appears, so the app feels stuck. The tabs load no data; the wait is the page's code arriving on first visit and the new page building everything at once (the Home hero, the contact list, Feed's post-art cards, which also redraw themselves every frame). A tap should answer at once, and anything not ready yet should show as a skeleton until it is.

## What Changes

- A tap on a navigation item (bottom bar on phones, top-bar links on PC) highlights it at once and shows the destination page immediately, as skeletons of its parts if its code is not ready, never leaving the old page frozen on screen.
- Every part of every tab page that is still waiting for its code, data or render shows its own skeleton (cards, text, rows, the QR, post art, the hero card and numbers, profile header, gear cards), the same size as the real part, and is replaced by the real part the moment it is ready, part by part, without layout jumps.
- Heavy parts (the Home hero's motion and canvas, post-art cards, long lists past the first screen, the Bump stage) start after the page's light layout has painted.
- Every tab's code is preloaded in the background once the app is idle after the first load.
- Post art stops redrawing its SVG through Svelte state on every frame; its motion runs without rebuilding the card, so Feed scrolls and navigates smoothly.
- Skeletons shimmer softly, stay still under reduced motion, and look right in light and dark themes.

## Capabilities

### New Capabilities
- `instant-navigation`: instant response to a navigation tap, skeletons per part until ready, no layout jump, deferred heavy parts, background preloading of tab code, and the post-art per-frame cost.

### Modified Capabilities
(none: the navigation, home, feed and post-art specs are in changes that are not archived yet, so this change states its rules as its own capability)

## Impact

- New `src/lib/Skeleton.svelte` (line, circle, block shapes with shimmer) and `src/lib/Ready.svelte` (shows a skeleton snippet until its part is ready).
- `src/routes/preview/+layout.svelte`: route skeleton while navigating (`navigating`), idle `preloadCode` of the nav routes.
- `BottomNav.svelte` and `TopBar.svelte`: highlight the tapped item at once.
- Tab pages and their heavy parts: `+page.svelte` for Home, Feed, Share, Gears, Me; `HomeHero`, `FeedPost`, `PostArt`, `BumpDemo`, `ProfileView`, the contact list.
- `src/lib/post-art/PostArt.svelte`: motion without per-frame Svelte state.
- No new dependencies.
