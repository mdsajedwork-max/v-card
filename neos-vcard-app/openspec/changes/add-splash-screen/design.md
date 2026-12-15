## Context

The landing page (`../neos-vcard`, read-only) has the reference motion: `Intro.svelte` + `NfcLineArt.svelte` trace the logo with `pathLength="1"` and `stroke-dashoffset` 1 → 0, a glowing beam leads each line, then a fill crossfades in. Progress is driven by a rAF loop writing `$state` every frame. The logo is 10 filled paths in `logo-paths.ts` (viewBox 0 0 122 24) tagged `muted` (grey V stroke), `ink` (white V stroke + 4 tiny NEOS marks) and `accent` (C, A, R, D). `src/app.html` already sets `html.js` and `html.reduced`.

In this app, `/` is the simulator shell and `/preview` is the app it loads in an iframe; the splash belongs to `/preview`.

## Goals / Non-Goals

**Goals:** smooth, clean motion with no per-frame JS; one self-contained component; same skip and safety behaviour as the landing intro.

**Non-Goals:** logo-to-header handoff (the app has no header yet); waiting on real loading work (there is none); once-per-session memory (plays on every load, like the landing).

## Decisions

- **Placement: `Splash.svelte` mounted in `/preview/+page.svelte`.** Not the root layout, which would also cover the simulator shell. If the app later grows more routes, move it to a `/preview` layout.
- **Copy the logo paths into `src/lib/logo-paths.ts`.** The landing project is read-only and not importable as a package; a 4KB copy is simpler than any sharing setup.
- **Animation runs on the Web Animations API, not rAF + state.** Each stroke path gets `pathLength="1"`, `stroke-dasharray: 1` and an `el.animate({ strokeDashoffset: [1, 0] })` with its own delay. The browser interpolates, Svelte never re-renders, and `finish()` on every animation gives skip for free (same pattern as `Intro.svelte`). Alternative, pure CSS keyframes: fine for playback, but skip and completion detection still need JS, so WAAPI keeps it in one place.
- **Clean line:** no beam. `vector-effect: non-scaling-stroke`, about 1.25px, round caps and joins. One easing for every stroke, `cubic-bezier(0.65, 0, 0.35, 1)`, so all lines accelerate and settle alike.
- **Timeline (ms):** V left 0–600, V right 120–720; C, A, R, D each 700ms long, starting 300 / 420 / 540 / 660; NEOS marks fade 1150–1450; fill 0 → 1 from 1300–1800; outlines 1 → 0 from 1450–1800; hold to 2100; splash opacity 1 → 0 and scale 1 → 0.98 from 2100–2400. The overlaps keep it reading as one motion.
- **Two stacked SVG layers** with the same viewBox: an outline layer (`fill: none`, strokes) and a fill layer (`stroke: none`, fills, starts at opacity 0). Crossfading the layers avoids animating fill on each path.
- **Colours via tokens:** splash uses `data-theme="black"`; `accent` → `var(--brand)`, `ink` → `var(--ink)`, `muted` → `var(--ink-muted)`. The original grey is #D1D2D3 and `--ink-muted` is #a8a8a3, so the left V stroke is a little darker than in the source SVG. This is accepted to keep the token-only rule; if it reads wrong, add a token rather than a hard-coded hex.
- **Size:** logo width `min(60vw, 280px)`, centred with flex.
- **Lifecycle:** `done` state removes the overlay. A `running` class cancels a CSS safety-net animation (opacity → 0 and visibility hidden after 4s) that only applies under `html.js:not(.reduced)`. The overlay is `display: none` otherwise. It sets `html` overflow hidden while running and restores it in cleanup. Input listeners (`pointerdown`, `keydown`, `wheel`, `touchstart`) call skip and are removed on cleanup.

## Risks / Trade-offs

- [`stroke-dashoffset` is not compositor-accelerated] → 10 short paths are cheap to repaint; the exit fade uses opacity and transform, which are.
- [Filled-glyph outlines trace each glyph's contour, not a centreline, so letters draw as double outlines] → This matches the landing art and reads as line art; acceptable.
- [Iframe reloads in the simulator replay the splash each time] → Expected; that is "every load".
