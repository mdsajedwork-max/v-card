## 1. Kit

- [x] 1.1 Add `src/lib/Skeleton.svelte` (line, circle, block; shimmer off under reduced motion; aria-hidden) and `src/lib/Ready.svelte` (skeleton until a promise or flag, or until mounted plus one frame; no size change on swap). Verify: `npm run check` passes.

## 2. Instant tap

- [x] 2.1 `RouteSkeleton.svelte` with a skeleton layout for each of the five tabs; the layout shows it while `navigating` targets a tab route; `BottomNav` and `TopBar` highlight the tapped item from `navigating.to`. Verify: `npm run check` passes.
- [x] 2.2 Preload every nav route's code with `preloadCode` when idle after the first load. Verify: `npm run build` passes.

## 3. Parts

- [x] 3.1 Home: hero card, numbers and matrix behind `Ready` with matching skeletons; contact rows past the first screen in a second step. Verify: `npm run check` passes.
- [x] 3.2 Feed: each post-art card behind `Ready` with a 1.91:1 skeleton block. Share: the QR and Bump stage behind `Ready`. Gears and Profile: cards and header behind `Ready`. Verify: `npm run check` and `npm run build` pass.

## 4. Post art

- [x] 4.1 `PostArt.svelte`: apply each frame directly to the moving SVG elements instead of through `$state`, keeping the same look, timing, tap burst and tilt. Verify: `npm run check` and `npm run build` pass.

## 5. Check

- [ ] 5.1 Manual check by the user on a phone: tab taps respond at once, skeletons show only while parts are not ready, no layout jumps, Feed scrolls smoothly, reduced motion.
