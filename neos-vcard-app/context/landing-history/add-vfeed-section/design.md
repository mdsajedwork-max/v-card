## Context

Sections 2 and 3 already establish the patterns this section reuses: a tall section with a `sticky; top: nav` stage, progress computed from `scrollY` in one rAF per scroll with geometry measured on mount and via `ResizeObserver(body)`, a 200px end hold, `pathLength="1"` line drawing with a short brand-colour dash tip (`NfcLineArt`, `HandLineArt`), and `data-theme="black"` (the header turns black over it automatically). The sample people live in `src/lib/data/cards.ts`. Visual testing is manual.

## Goals / Non-Goals

**Goals:** feel like the same page (black, hairlines, white line art, orange tips, two-tone headline, mono indices); one clear story per scroll step; everything reversible and frozen when scrolling stops.

**Non-Goals:** a real or interactive feed; app store badges (the platforms are text only, per the design system's no-third-party-logos rule); the section 3 phone handoff (the user chose drawing in).

## Decisions

1. **Progress model.** The section height is `stageH + (ENTER + 3) * step + 200` with a pinned stage. Progress `f` (in steps) = `(scrollY - pinAt) / step`, clamped to `0..ENTER+3`, with `ENTER = 1` (one step for drawing the phone and network). Within an update step `k` (1..3) the local fraction `u` splits: 0 to 0.45 beam travels; 0.35 to 0.8 post slides in (translateY from -100% with opacity, older posts move down by one card height); 0.3 to 0.6 the left type cross-fades to active. The headline rises during the first half of ENTER, before pinning finishes, so it is visible from the start.
2. **Phone line art** (`PhoneLineArt.svelte`): a rounded-rect body, inner screen rect, notch pill and side buttons as `pathLength="1"` paths, white strokes with the same orange dash tip as `NfcLineArt` (a short 0.05 dash riding the drawn edge), driven by a `t` prop (0..1). The feed UI is HTML inside the screen rect (clipped), so text stays real and accessible.
3. **Network geometry.** Nodes are positioned in a fixed layout around the phone, defined as percentages of a stage box that contains the phone (`feed.ts`): two left, two right, one top. Lines are an SVG overlay in the same box: `M node -> phone edge point`, `pathLength="1"`. Draw-in uses the same dash technique during ENTER. The beam is a second stroke on the sender's line: `stroke-dasharray: 0.18 2`, `stroke-dashoffset` from 0.18 to -1 across `u` 0..0.45, in brand colour with a glow, so it reads as a pulse travelling into the phone. The sender's ring is an orange circle stroke whose opacity follows `u`.
4. **Posts.** `feed.ts` holds three posts `{ person, typeKey, textKey, time }` (person from `cards.ts`). Each post is an absolutely positioned card in the feed column; its `translateY` is `slot * cardH` where `slot` = number of posts that arrived after it (fractional during a step), so the list moves continuously and reverses exactly. Avatars are initials in a 1px circle.
5. **Type list.** Three items with hairline separators; active index = the step whose `u > 0.45`, else the previous one (none before the first update); the colour transitions between `ink-muted` and `ink`, and the active index number turns from muted to brand.
6. **Mobile (< 860px):** nodes in one row above the phone (lines drop vertically), a smaller phone (max 260px wide), the type list below; same steps with 0.8 viewport per step.
7. **Fallback** under `html.reduced` or without `html.js`: normal section height, everything drawn, all posts in place, the first type active; the drawing is `aria-hidden`, and a visually hidden list carries the three updates.

## Risks / Trade-offs

- [Dense composition on laptops (left list + phone + 5 nodes)] → Nodes sit within the right half only; phone height is capped at about 70% of the stage.
- [Many animated elements] → Only transform, opacity and stroke-dashoffset; one rAF; no layout reads per frame.
- [Placeholder content (roles, companies)] → Kept in `feed.ts` plus i18n; easy to replace.
