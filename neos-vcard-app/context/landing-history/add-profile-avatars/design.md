## Context

`static/profile pics.svg` is one 671x400 illustration: 15 faces on a 5x3 grid (slot pitch ~124.18 x ~120.7, first centre ~(87.2, 79.1), face circle ~93 across, beige background). VFeed renders initials in `.node` (network) and `.avatar` (posts). The site is prerendered (adapter-static).

## Goals / Non-Goals

**Goals:** one cached asset, one shared avatar style, minimal markup change.
**Non-Goals:** splitting the sheet into separate files; faces elsewhere on the page.

## Decisions

- **CSS sprite over `#svgView` fragments:** works in every browser and needs one style rule. Each avatar gets `background: url(/profiles.svg)`, with `background-size` scaled so one slot (~124 sheet units) fills the circle. `background-position` comes from `--col`/`--row` custom properties, and `border-radius: 50%` hides the corners.
- **Rename to `profiles.svg`:** no space in the URL.
- **Randomise in `onMount`:** prerendered HTML can't be random per visitor, and a random value during SSR would cause a hydration mismatch. A `$state` array `face[nodeIndex]` starts empty (neutral circle) and gets a Fisher-Yates shuffle of slots 0..14 on mount, taking the first `nodes.length`. Posts use `face[p.node]`, which keeps them consistent with the network.
- **Accessibility:** avatars are decorative (`aria-hidden`). The name is already in the post text and in the screen-reader list (line ~229). Nodes get `aria-label={n.name}`.

## Risks / Trade-offs

- [Grid offsets slightly irregular (row 3 is shifted ~0.7 units)] → Negligible at avatar size. Nudge per row if visible.
- [Faces pop in after hydration] → The circle size is fixed, so there is no layout shift. Only the image appears.
