## Context

The page currently uses `data-reveal` with a CSS `vc-reveal` keyframe, gated by an `html.js` class set inline in `app.html`. The header is sticky with a `border-b border-line` inside a `vc-frame`, which has 1px side lines and a 1264px max width. The hero fan is five `.slot` elements positioned with `--i` and `--spread`; the matte card is `--i: 0`, the centre. Tests are manual (see proposal).

## Goals / Non-Goals

**Goals:**
- One self-contained `Intro.svelte` that measures the real layout and animates to it, so the end state always matches the page at any viewport size.
- No flash of the final page before the intro starts, and no stuck overlay if JS fails.

**Non-Goals:**
- A loader that waits for assets. The intro is purely choreographic and doesn't wait on fonts or images.
- Intros for other sections or pages.

## Decisions

1. **Overlay plus four "curtain" panels.** `Intro.svelte` renders a fixed full-viewport layer (z above everything) containing four white panels, one per line (top, bottom, left, right). Each panel's inner edge is a 1px line in the `line` colour. Together the panels cover everything except the middle cell. Moving a line also moves its panel, so the page content beneath is uncovered from the lines outward, which literally reveals content "from under the lines". The panels only translate, which keeps it cheap. *Alternative:* `clip-path` on every content element, which needs per-element bookkeeping and repaints more.
2. **Measure targets after mount.** The final positions come from the live DOM: the header's bottom edge (`72px`), `getBoundingClientRect()` of the hero's `vc-frame` (left and right lines), and the centre fan slot's rect (the card's destination). On mobile the frame lines are at the viewport edges, so the vertical panels slide out of view.
3. **Middle cell size:** card width `min(340px, 72vw)`, height `width / 1.586`, centred in the viewport.
4. **Timeline** (all `cubic-bezier(0.22, 0.8, 0.24, 1)` except where noted, driven by the Web Animations API `element.animate()` with explicit delays; one `Promise.all` resolves the end):

   | ms | Step |
   |---|---|
   | 0 to 600 | Lines draw in: horizontals `scaleX 0 to 1` from the screen edges, verticals `scaleY 0 to 1`, staggered 80ms |
   | 500 to 1100 | Black card: opacity 0 to 1, scale 0.92 to 1, in the middle cell |
   | 1100 to 2000 | Panels and lines travel: top line/panel to y=72, left and right to the frame lines, bottom line/panel down off screen |
   | 1100 to 2000 | Content behind settles: hero text, CTAs and header items get a gentle `translateY(12px) to 0` and opacity fade with a 60ms stagger |
   | 1500 to 2200 | Black card FLIP: from the cell rect to the centre-slot rect (translate plus scale, ending with the fan's 0deg rotation) |
   | 1800 to 2400 | Other four fan slots: from `--i * 0` (stacked behind the centre) to their resting spread |
   | 2400 | Overlay removed; the real centre card is shown; scroll unlocked |

5. **Card handover.** The intro's card is a copy of `NfcCard` (finish matte, same name). The real centre slot stays at `opacity: 0` until the copy lands, then they swap in the same frame, so there's no visible jump. The other slots start with the `.intro-stacked` class (`--spread: 0`) and transition out with the existing `.slot` transition.
6. **No flash, no stuck states.** The overlay markup is prerendered, but CSS shows it only under `html.js:not(.reduced)`: an inline head script adds `reduced` when `matchMedia('(prefers-reduced-motion: reduce)')` matches. A CSS `@keyframes` safety net fades the overlay out by 4s if hydration never happens. Without JS it is `display: none`.
7. **Skip.** `pointerdown`, `keydown` and `wheel` listeners (once, passive) call `finish()` on every running animation, which jumps to the end state.
8. **Remove `data-reveal`.** The old reveal is replaced entirely; `vc-reveal` keyframes are deleted from `app.css`.
9. **Header handover.** The header sits under the top panel until the line arrives. Because the line and the border are both 1px `line` at y=72, the panel's line simply ends on the border and the overlay is removed.

## Risks / Trade-offs

- [LCP is delayed by about 2.4s] → Accepted for the brand moment; the content is in the HTML for SEO.
- [Viewport resize mid-intro gives stale targets] → On resize during the intro, call `finish()`.
- [Low-end Android jank with five moving layers] → Only transform and opacity animate on composited layers (`will-change: transform` during the intro only).
- [Repeating on every visit may annoy returning users] → User choice; skip-on-interaction mitigates it.
