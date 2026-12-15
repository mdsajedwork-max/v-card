## Context

Sections 2 to 7 share the scroll model (sticky stage, rAF progress, ResizeObserver, 200px hold), the claim-glow CSS, and pointer tilt patterns. Section 7 is also black; the user asked for black here too, so consecutive black sections are intended.

## Goals / Non-Goals

**Goals:** a premium, readable comparison; V Card unmistakably the winner without misrepresenting competitors; the same smoothness as the rest of the page.

**Non-Goals:** naming competitor brands; prices; line art.

## Decisions

1. **Data** (`compare.ts`): ten rows `{ key, paper, other, vcard }`, each value `{ kind: 'yes' | 'no' | 'partial' | 'text', textKey? }`; display text comes from i18n. Kinds render as: yes = orange tick in a `brand-tint` circle; no = a muted dash; partial = a muted half-circle with its text; text = plain text (V Card text in `ink`, competitors in `ink-muted`).
2. **Table markup:** a real `<table>` with `<th scope="col">` headers and `<th scope="row">` feature names (accessible). The V Card column cells share a background (`surface-card`); an absolutely positioned overlay spanning the column carries the orange 1px edge, rounded ends and `shadow-glow`, so the column reads as one raised card.
3. **Progress.** `raw = (scrollY - pinAt) / step`; section height `stageH + (STEPS + LEAD) * step + 200` with `STEPS = 3`, `LEAD = 0.4`. Entry `e` covers the headers and column edge (`scaleY` from 0 to 1, origin top). Rows are split into groups of 4/3/3 across the three steps; row `i` in its step gets `rowP = span(stepProgress, k * 0.2, k * 0.2 + 0.5)` (k = index in group): competitor cells fade and rise over the first 60%, the V Card cell lights over the last 50% (the tick scales in, the cell gets a faint brand wash). The summary and glow come at the end of step 3.
4. **Pointer:** a section-level `pointermove` gives `mx`/`my`; the V Card column overlay and its cells get `translateY(-4px) perspective rotateY(mx * 4deg)` easing, and row hover uses CSS `:hover` on `<tr>` (a `surface-card` tint across the cells).
5. **Mobile (< 860px):** the table is replaced by a list: the switch (`vs Paper` | `vs Other NFC`, a sliding thumb, real buttons with `aria-pressed`) and for each row the feature name, then two values side by side (competitor muted, V Card with the tick). Reveal uses the same row progress. The switch is the one interactive control (state, not scroll).
6. **Fallback:** the static table (or list on mobile), everything shown.

## Risks / Trade-offs

- [Generic competitor claims could still be disputed] → Values are cautious ("Varies", "Basic", "Limited, often re-order") and describe typical offerings, not any named company.
- [Ten rows plus headers at laptop height] → Compact row height (44px), a two-line headline, about 560px for the table; trimming to 8 rows on short screens is an easy fallback.
