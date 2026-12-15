## Context

`CardShowcase.svelte` (section 2) pins a sticky stage; its scroll progress `p` runs 0..N-1 with one extra hold step before it unpins. At the end the front card is variant 4 (umber). Section 2 already uses the pattern this change reuses: measure positions in document coordinates on load/resize (ResizeObserver on `body`), compute everything from `scrollY` in one rAF per scroll, and hide the source element while a second copy travels (hero fan vs. showcase cards). Tests are manual.

## Goals / Non-Goals

**Goals:** a seamless, fully scrubbed hand-over from section 2 to section 3 with the same feel as the hero-to-stack travel; an accurate, simple line drawing of an NFC card's inlay.

**Non-Goals:** a technically exact antenna; interactive tap demos (that belongs to the future "Why V Card" section).

## Decisions

1. **Same two-copies pattern as section 2.** Section 3 renders its own travelling card (colour face plus line-art layer) inside its sticky stage. While handoff progress `h > 0`, section 2's front card is hidden (`visibility`), and section 3's card is offset from its landing spot back to the measured resting rect of section 2's front card (document coordinates), so at `h = 0` it is pixel-aligned with the card it replaces. Section 2 exposes that rect via a `data-front-card` attribute on the front `.scard`, which section 3 measures. No cross-component state.
2. **Layout and progress.** Section 3 is `100vh + 2 * step` tall with a `sticky; top: nav` stage (black ground set on the stage, so the colour change can start before it pins). Progress `q` runs 0..1 from "section 2 unpins" (section 3's top at the viewport bottom) to the end of the pinned distance.

   | q | Step |
   |---|---|
   | 0.00 to 0.35 | Card travels from section 2's front slot to the stage centre (eased, slight sway like the hero travel); scales 1 to 1.15 |
      | 0.20 to 0.65 | Colour face, texture and shadow fade out; line-art strokes draw in (`stroke-dashoffset` from length to 0), staggered: outline, coil loops outer to inner, chip, ghosts |
   | 0.60 to 0.85 | Title rises in above (12px plus opacity), then the explanation and facts below, staggered |
   | 0.85 to 1.00 | Orange pulse travels along the coil (a second dashed coil stroke whose `dashoffset` follows q) |

3. **Line art as one SVG** (`NfcLineArt.svelte`) in the card's 1.586:1 viewBox (e.g. 317x200): rounded-rect outline; a rectangular spiral antenna of 4 loops inset from the edge, with rounded corners; a chip square plus two bridge lines connecting the coil ends; ghost strokes for the logo block and the name/meta lines at 25% opacity. `vector-effect: non-scaling-stroke` keeps 1.5px lines at any size. Every path has `pathLength="1"`, so the draw is `stroke-dasharray: 1; stroke-dashoffset: 1 - t` with no length measuring.
4. **Background.** Section 3 is black from the start (`data-theme="black"`), with no colour transition. The line art is drawn by a short brand-colour beam at each stroke's leading tip (a second dashed stroke with `stroke-dasharray: 0.06 2` and `stroke-dashoffset: 0.06 - drawn`), with a drop-shadow glow; the name and meta are outline type revealed by a clip sweep with a beam at its edge. The drawing traces the real card face (shared logo paths, same percentages as `NfcCard`) so the colour card fades into its own skeleton.
5. **Fallback** under `html.reduced` or without `html.js`: the section is normal height, black, with the line art fully drawn (q = 1 styles), with no pin, travel or handoff hiding.
6. **i18n** keys: `nfc_claim`, `nfc_more`, `nfc_body`, `nfc_facts` (3), `nfc_art_label`.

## Risks / Trade-offs

- [Section 2 and section 3 both read scroll and resize] → Each keeps its own listener; both are cheap, rAF-throttled, with no layout reads in the frame.
- [The handoff rect depends on section 2's final stack transform] → Measure the front `.scard` at rest (p at its maximum), computed from section 2's own stack geometry rather than a live mid-animation rect.
- [`color-mix` support] → Supported in all current browsers; the fallback is a plain black background.
- [Long scroll distance on mobile] → Use 0.8 viewport per step under 640px, like section 2.
