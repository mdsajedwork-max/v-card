## Context

The hero has a five-card fan (`.slot` elements marked `data-intro-card` / `data-intro-slot`) in `Hero.svelte`. `NfcCard` takes a `finish` prop. The intro (`add-hero-intro-animation`, not yet archived) animates the fan on load and locks scroll while it runs. There is no animation library. Testing is manual by the user.

## Goals / Non-Goals

**Goals:** a smooth, scroll-linked sequence that runs on mid-range Android, with all state derived from scroll position, so it is reversible and never drifts.

**Non-Goals:** real pricing or ordering; button or swipe carousels; other sections.

## Decisions

1. **Scroll-linked, not time-based.** One passive scroll listener plus `requestAnimationFrame` computes progress and writes CSS custom properties. Every transform is a pure function of progress, so scrolling back reverses exactly. *Alternative:* CSS scroll-driven animations (`animation-timeline`), but Safari support is incomplete and the cross-section travel needs JS measurement anyway.
2. **Two card sets, one visible at a time.** The showcase renders its own five cards. During the hero-to-stack phase the hero fan is hidden, and the showcase cards are placed in a fixed layer with a transform interpolating from each measured fan-slot rect to its stack slot. Once settled they return to normal flow in the sticky stage. This avoids re-parenting DOM nodes.
3. **Wavy, swinging path.** For card `k`, progress is staggered by `k * 0.12` and eased (`easeInOutCubic`). Position = lerp(fanRect, stackRect, e), plus a sideways sway `sin(e * PI) * 40px * dir`. Rotation = lerp(fanRot, 0, e) + `sin(e * 2 * PI) * 8deg`. The travel runs from the hero bottom at 70% of the viewport until section 2's top reaches the top of the viewport.
4. **Pinning.** Section 2 is `(5 + 1) * 100vh` tall (0.8 viewport per step under 640px), with an inner `position: sticky; top: 0; height: 100vh` stage. Progress `p` runs 0..5; the front index is `floor(p)` and the flip fraction is `p - floor(p)`.
5. **3D flip.** The stage has `perspective: 1200px`. The front card at flip fraction `f` gets `rotateX(f * -75deg) translateY(f * -40px) translateZ(f * -160px)`, with opacity falling over the last 30%, then it is moved to the back of the stack. Cards behind it step forward by `f` (scale 0.92 to 1, translateY 24px to 0). Resting stack depth `d` uses `translateY(-14px * d) scale(1 - 0.04 * d)`.
6. **Spec panel sync.** `current = round(p)` picks the visible spec block. Blocks cross-fade over 200ms (opacity plus 8px translateY), keyed by index. `aria-live="polite"` sits on the name only, to keep announcements short.
7. **Textures** come from a `texture` prop on `NfcCard`: `metal` uses a low-opacity `repeating-linear-gradient` brushed grain, `bamboo` a layered `repeating-radial-gradient` wood grain, and `pvc` stays flat. CSS only, no images.
8. **Fallback.** Under `html.reduced` or without `html.js`, the section renders as a static list (card plus specs per variant), with no sticky stage and no travel.
9. **Keyboard.** Focusing an "Order this card" link scrolls the window to that variant's progress position.
10. **Data** lives in `src/lib/data/cards.ts` as `{ finish, texture, key }`; the EN/BN text comes from `i18n` by key.

## Risks / Trade-offs

- [Scroll jank on low-end Android] → Only transform and opacity; `will-change` on the five cards only; one rAF per frame; rects are measured on load and resize, never inside the frame loop.
- [The intro and the showcase both touch the fan] → The intro locks scroll until it ends, so they never overlap.
- [A 6-viewport section is long on mobile] → 0.8 viewport per step under 640px.
- [Placeholder materials and prices] → All in one data file plus i18n; replace when confirmed.

## Open Questions

- Final materials, specs and prices per colour. Placeholders don't change the structure.
