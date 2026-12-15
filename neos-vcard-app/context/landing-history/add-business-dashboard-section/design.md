## Context

Sections 2 to 5 share the scroll model: a section taller than the viewport, a `sticky; top: nav` stage, progress from `scrollY` in one rAF with `ResizeObserver(body)` re-measure, and a 200px hold. The header follows the ground under it; `ground-alt` belongs to the white theme, so the header stays white. The user asked for no more line art in this section, a professional look, and the same smoothness.

## Goals / Non-Goals

**Goals:** a credible, business-grade dashboard mock in HTML/CSS; motion that is calm but as smooth and reversible as the rest of the page.

**Non-Goals:** real data or charts libraries; interactivity inside the mock (tabs, hovering rows); line art.

## Decisions

1. **Progress.** `raw = (scrollY - pinAt) / step`; section height = `stageH + (2 + LEAD) * step + 200`, with `LEAD = 0.4`. Entry `e = clamp((raw + 0.6) / (LEAD + 0.6))`; step 1 `a = clamp(raw - LEAD)`; step 2 `b = clamp(raw - LEAD - 1)`. All derived values come from these, so everything reverses.
2. **Panel entry:** `translateY(24px to 0)` and `opacity`, with the panel's resting `shadow-float`; headline rise as in the other sections.
3. **Analytics build (driven by `a`):**
   - KPIs: displayed value `round(target * ease(span(a, 0, 0.5)))` with tabular figures; "Global" fades in with its "14 cities" sub-label.
   - Chart: one SVG (`viewBox 0 0 600 200`, `preserveAspectRatio="none"` for the fill only) with 4 gridlines and month labels as HTML; the line is a polyline from `dashboard.ts` with `pathLength="1"` and `stroke-dashoffset = 1 - span(a, 0.2, 0.75)`; the area fill reveals with a `clip-path: inset(0 X% 0 0)` matching the line; `vector-effect: non-scaling-stroke` is not used (dash), and the line uses a fixed-aspect wrapper instead.
   - Map: a 22x14 dot grid (CSS grid of 4px dots in `line`), with 6 city dots positioned by % (Dhaka, Chattogram, Sylhet, Khulna, Rajshahi, Barishal) that scale and turn brand-coloured with a stagger over `span(a, 0.3, 0.8)`; the city list shows counts.
   - Activity table: 4 rows; row `i` opacity and `translateY(8px)` over `span(a, 0.5 + i * 0.08, 0.7 + i * 0.08)`.
4. **Switch to portal (driven by `b`):** the thumb's `translateX` is `b * 100%` of one segment; the analytics view fades out over `span(b, 0, 0.4)` and the portal fades in over `span(b, 0.3, 0.7)` (same box, stacked with grid-area 1/1); the sidebar's active item moves from Overview to Talent at `b > 0.5`; the search text appears; chips go active with a stagger; candidate rows slide in over `span(b, 0.5, 1)`.
5. **Colours:** panel `surface-card` (white) on `ground-alt`; text `ink` / `ink-muted`; hairlines `line`; trends and data in `brand-ink` (accessible orange text on white) and chart stroke and fills in `brand` / `brand-tint`; the Live dot uses `positive`. No glows or gradients.
6. **Mobile (< 860px):** the sidebar is hidden, KPIs `grid-cols-2` (the third tile full-width), chart, table limited to 3 rows with name, action and time; 0.8 viewport per step.
7. **Fallback:** without JS or under reduced motion, `a = b = 1` for the analytics panel rendered as built; the portal is rendered as a second panel below it; the switch is shown as static labels above each panel.

## Risks / Trade-offs

- [The dashboard is dense at laptop heights] → Panel height capped at `min(560px, 64vh)`; the chart and map share a row; the table shows 4 rows on desktop.
- [Sample figures could read as company claims] → A visible "Sample data" label on the panel.
