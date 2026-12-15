## Context

Sections 2 to 4 share one scroll model: a section taller than the viewport with a `sticky; top: nav` stage, progress from `scrollY` in one rAF, geometry re-measured via `ResizeObserver(body)`, and a 200px hold at the end. Line art uses `pathLength="1"` strokes with a short brand-colour dash tip (`NfcLineArt`, `PhoneLineArt`, `HandLineArt`). The header follows the section ground under it. Section 5 is white, so line art draws in `--ink` (dark).

## Goals / Non-Goals

**Goals:** a sideways track that feels as smooth and reversible as the other sections; five illustrations in one consistent style, built from the existing drawings where possible.

**Non-Goals:** swipe or drag interaction on the track (scroll only); real product screenshots.

## Decisions

1. **Scroll to track mapping.** Section height = `stageH + (STEPS - 1 + LEAD) * step + 200`, with `LEAD = 0.5` (the headline and timeline draw in before step 01 is active). Progress `f = clamp((scrollY - pinAt) / step - LEAD, 0, STEPS - 1)` (negative values feed the entry). The track is a flex row of panels of width `P` with a gap `G`; `translateX = centreOffset - f * (P + G)`, where `centreOffset` centres panel 0 in the frame. Translate only (GPU), with no scroll-snap, so it stays tied to scroll.
2. **Panel state.** For panel `i`, `d = i - f`: opacity `1 - min(1, |d|) * 0.65`; drawing progress `draw_i = clamp(1 - |d| * 1.4)` (lines trace in as the panel nears the centre and stay drawn while it's there); motion progress `m_i = clamp((1 - |d|) * 2 - 1)` (the orange motion plays in the last half of arrival). All derived from `f`, so everything reverses.
3. **Timeline.** An SVG hairline across the top with five number labels at panel-relative positions; an orange line `scaleX(f / (STEPS - 1))` from the left, with `transform-origin: left`; the active number (`round(f)`) gets `text-brand-ink` and a soft glow.
4. **Illustrations** (`StepArt.svelte`, props `step`, `t` (draw) and `m` (motion)), one 320x220 viewBox each, all `pathLength` paths in `currentColor` with orange dash tips:
   - 01: a card outline rotated -12deg above a phone outline (`PhoneLineArt` geometry inlined as paths); NFC arcs (3) in brand colour that scale and fade with `m`.
   - 02: two phone outlines tilted toward each other; a brand-colour spark (a short dashed segment plus a small star) travels between their top corners with `m`.
   - 03: phone outline with a camera viewfinder; the card's back with the dummy QR (the same generator as `NfcCard`, exported) behind; four brand-colour corner brackets close in with `m`.
   - 04: phone with a profile screen (avatar circle, name and meta lines, a button outline); the button fill grows left to right with `m`, then a tick path draws in.
   - 05: browser window outline (bar, three dots, a form field "Role") beside a card outline; a brand-colour beam travels from the field to the card with `m`; the card's role line cross-fades from the old to the new text.
5. **Mobile (< 860px):** panel width `calc(100vw - 2 * gutter)`, track gap 16px, compact timeline row (numbers only); 0.8 viewport per step.
6. **Fallback** under `html.reduced` or without `html.js`: the track becomes a vertical stack (`flex-col`), `f` is not used, every panel is fully drawn (`t = m = 1`), and the timeline is hidden.

## Risks / Trade-offs

- [Horizontal motion on vertical scroll can surprise users] → It's pinned with a visible timeline and the next panel peeking in, so the direction is clear; the hold is short (200px).
- [Five new drawings] → Kept simple and built from the same primitives (rounded rects, arcs), reusing existing geometry.
- [Translating a wide track on mobile] → Transform only, and only the visible panels draw; the others render static.
