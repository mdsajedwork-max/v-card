## Why

The hero currently fades in with a simple 70ms stagger. The brand wants a premium first impression that builds the page's own structure on screen: hairlines draw a card-shaped grid, the black NFC card lands in it, and the grid opens out into the real layout (header border and frame lines), revealing the content beneath.

## What Changes

- Add an intro sequence that plays on **every page load** (about 2.4s):
  1. Blank white page; four hairlines draw in **edge to edge** in a hash (`#`) shape: two horizontal and two vertical. Their middle cell has the card's 1.586:1 shape.
  2. The black (matte) card appears and fits the middle cell.
  3. The lines travel to their layout positions: the top line rises to become the header's bottom border, the vertical lines move out to become the frame's side lines, and the bottom line slides down off screen. Content is uncovered from beneath the lines as they move, and each element settles into its current position.
  4. The black card moves into the centre of the hero fan, and the other four cards fan out from behind it.
- The intro is skippable: a click, tap, key press or wheel jumps straight to the final state.
- No intro under `prefers-reduced-motion` or without JavaScript; the page shows immediately.
- This **replaces** the current 70ms staggered hero reveal.
- Verification: `npm run check` and `npm run build`. Visual testing is done manually by the user.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `homepage-hero`: the reveal requirement changes from a staggered rise to the hash-line intro with a card handover.
- `homepage-header`: the header's bottom border is formed by the intro's top line.

## Impact

- Code: new `src/lib/components/sections/Intro.svelte`; `Hero.svelte` (remove `data-reveal`, expose the centre-card slot); `+layout.svelte` (mount the intro); `app.css` (remove the reveal keyframes, add the intro's pre-hydration CSS); `app.html` (existing `js` class reused).
- Performance: the headline paints after the intro (about 2.4s), which delays the Largest Contentful Paint measurement; the content stays in the prerendered HTML for SEO. Accepted for the brand moment.
- No new dependencies.
