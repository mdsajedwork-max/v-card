## Context

`HowItWorks.svelte` computes `panel(i)` from `d = |i - fx|`: `t` (line trace) and `m` (orange motion) both fall as a panel moves away from the centre in either direction. `StepArt.svelte` draws each step as strokes (`currentColor`) plus a brand-colour motion group, in a 320x220 viewBox, with no fills. The scroll snap (`add-scroll-snap`) guarantees panels come to rest at integer `fx`.

## Goals / Non-Goals

**Goals:** colour reads as "finishing" the drawing; everything lives in the two existing files.
**Non-Goals:** new image assets; randomised faces here; changes to the timing of the line trace or motion.

## Decisions

- **One-sided progress:** in `panel(i)`, if `i < fx` (the panel is left of the centre) return `t = m = 1`. Otherwise keep the current formulas. This is still a pure function of scroll, so reversing on scroll up is automatic.
- **`done` via a `reached` index, time-based colour:** when scrolling has been still for ~120ms and a panel is centred (`|fx - k| < 0.02`), `reached = max(reached, k)`. Every scroll frame lowers it to `floor(fx + 0.02)`, so panels that move right of the centre lose colour. A panel is done when `i <= reached`, and always done when not animated. A plain `centred || i < fx - 0.5` check was dropped: it un-coloured a just-passed panel while `fx` was between `i + 0.02` and `i + 0.5`. The fill layer's CSS `opacity` transition (~600ms) does the fade, so colour never plays during the snap glide.
  - Alternative considered: colour as a scroll range after `t = 1`. Rejected because it rushes inside the snap glide and colours panels that are just passing through.
- **Fill layer in StepArt:** a `<g class="fill">` rendered before the stroke group, so the strokes stay on top, with `opacity` set from `done`. Per step it uses existing tokens:
  - card faces: `--art-ember` (1), `--art-matte` with a `--art-cream` QR (3), `--art-sun` (5)
  - phone bodies: `--ink`
  - screens: `--surface-card`
  - UI bars: `--line` / `--ink-subtle`
  - buttons and highlights: `--brand`, `--brand-tint`
  - browser: `--ground-alt` title bar, with the three dots in `--art-ember`, `--art-sun` and `--art-peach`
- **Faces:** a nested `<svg viewBox>` crop of `/profiles.svg` around a face centre (same grid maths as VFeed), clipped to a circle. Fixed slot indices per spot, so no randomness.
- **Fallback:** `StepArt` gets `done = true` when not animated, so the static list is coloured.

## Risks / Trade-offs

- [Clip ids collide across five StepArt instances] → Prefix ids with the step number.
- [Strokes lose contrast on dark phone bodies] → Screens are light and the outlines sit on their edges. Tune if needed.
- [Settle timeout fires during a slow drag] → Only the centred panel (`|i - fx| < 0.02`) colours, and it is effectively at rest anyway.
