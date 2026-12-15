## Context

Hero.svelte holds the fan inside `.stage` (220px high, 300px from `sm`) with a blurred `.glow` behind it. The existing CardCursor already uses an NFC "field" metaphor. homepage-hero requires nothing but the single reveal to animate on load.

## Goals / Non-Goals

**Goals:** triangle-shaped, centre-faded dot matrix behind the fan; pointer ripple; static fallback.
**Non-Goals:** per-card interaction, auto-playing ambient animation, new dependencies.

## Decisions

- **Canvas, not DOM dots.** 1-2k dots with per-frame wave math stays smooth; DOM dots would jank. A single `DotMatrix.svelte` canvas sized to `.stage` with devicePixelRatio scaling.
- **Shape and fade as a pure function of (col,row).** Triangle mask by normalised x/y; alpha and radius = falloff from the centre axis and from the base, giving soft edges. Computed once on resize.
- **Ripple = list of expanding rings.** Pointer move spawns a ring at most every ~60ms; click spawns a stronger one. Each dot's radius/alpha gets a bump from `sin`-shaped falloff around each ring's radius. Cheaper than a wave-equation grid and good enough.
- **Draw only when needed.** requestAnimationFrame runs while rings exist, then stops; IntersectionObserver pauses it offscreen. Reduced motion or coarse pointer: draw once, no listeners.
- **Pointer source.** Listen on `.stage` (already has pointer handlers) via a window-level listener filtered by bounds, so the cards above do not block ripples.
- **Colour.** Read `--brand` from CSS so it follows the theme.

## Risks / Trade-offs

- Soft vs crisp edges was left unconfirmed; soft edges assumed. Changing it is a one-line mask tweak.
- Canvas is not styled by CSS dark mode automatically; colour re-read on resize covers theme changes only on resize.
