## Context

Scroll is native (no smooth-scroll library). Every animated section derives its state from `scrollY` against geometry measured on load/resize (`geo.pinAt`, `geo.step`, `LEAD`, a ~200px end hold). Rest positions therefore already exist implicitly, e.g. CardShowcase `pinAt + k*step` (see `focusVariant`). The intro (`Intro.svelte`) locks scroll with `html.style.overflow = 'hidden'`. With no JS or with `html.reduced`, sections render statically. Requirements: `specs/scroll-snap/spec.md`.

## Goals / Non-Goals

**Goals:**
- One small controller, sections only supply numbers.
- Zero change to scroll feel during a gesture.

**Non-Goals:**
- Scrollbar-thumb dragging (no gesture signal; left native).
- Changing any section's animation math or pin lengths.
- Snapping on pages other than the homepage.

## Decisions

### 1. JS settle on gesture end, not CSS `scroll-snap`
CSS `scroll-snap-type: y mandatory` with marker elements was considered: native, but trackpad/touch use nearest-point rather than directional selection, the settle speed is browser-fixed (too fast for a full flip), and mandatory snap fights tall free sections. Wheel hijacking (fullpage.js style) was rejected because it removes scrubbing, which the user likes.

### 2. Registry of rest-point providers
`src/lib/snap.ts` exports `snapPoints(fn: () => SnapSet)` returning an unregister function, where `SnapSet = { points: number[]; free?: [number, number] }` in document coordinates. Providers are functions, read fresh at settle time, so they always reflect the latest `measure()`. Each section registers in its existing `onMount` only when `animated` is true:
- Hero: `0`.
- CardShowcase: `pinAt + k*step`, k = 0..N-1.
- NfcExplainer: `pin + P` (animation end).
- VFeed / HowItWorks / BusinessDashboard / AppShowcase / Comparison: the scroll position for each integer step of their progress variable (`pinAt + (k + LEAD)*step` or the section's equivalent), derived from that section's own formula.
- MaterialGrid, Reviews: point = section top minus nav height; `free = [top - nav, next section top - nav or max scroll]`.
The ~200px end holds are not rest points; they become pass-through.

### 3. Gesture tracking and direction
Listen (passive) to `wheel` (sign of `deltaY`), `touchstart`/`touchmove`/`touchend` (finger Y delta; no settle while a finger is down), and `keydown` for scroll keys (ArrowUp/Down, PageUp/Down, Space, Shift+Space, Home, End). Each records `dir` and a `lastGesture` timestamp, and cancels a running settle. Settles only run when a gesture happened in the last ~1s, which excludes anchor links, `focusVariant` and other programmatic scrolls.

### 4. Trigger on `scrollend`, with fallback
Use `scrollend` (fires after trackpad/touch momentum). Where it's unsupported, fall back to a ~150ms debounce of `scroll`. Skip when `document.documentElement.style.overflow === 'hidden'` (intro running).

### 5. Target selection
Merge all points, sorted. Given `y = scrollY`: if within any `free` range, or `|y - p| < 4px` for some point, do nothing. Otherwise the target is the first point `> y` (dir down) or the last `< y` (dir up). If none exists, do nothing. Clamp to max scroll.

### 6. Custom rAF tween instead of `behavior: 'smooth'`
Native smooth scroll duration is not controllable. Tween `scrollY` with easeOutCubic over `clamp(distance / innerHeight * 700, 450, 900)` ms, calling `scrollTo({ top, behavior: 'instant' })` each frame. Each frame goes through `scroll`, so sections animate as usual. Tween-driven scrolls do not count as gestures, so a settle never re-triggers itself. When the tween ends, nothing follows because the position is on a point.

### 7. Mounting
`initSnap()` is called once from `+page.svelte` `onMount`. It is a no-op without `html.js` or with `html.reduced`, and returns a cleanup function.

## Risks / Trade-offs

- [Accidental tiny nudge commits a full step] → Intentional (user request). Revisit with a threshold if it feels twitchy.
- [Trackpad momentum ends late, so the settle starts after a pause] → `scrollend` waits for momentum by design. The debounce fallback stays short.
- [Section formulas drift from their registered points] → Points are computed from the same `geo` values in the same file as the animation math.
- [Safari without `scrollend`] → The debounce fallback covers it.
- [Keyboard Home/End jump far] → They are gestures. The target lands at or near the jump end, so the result is the same.
