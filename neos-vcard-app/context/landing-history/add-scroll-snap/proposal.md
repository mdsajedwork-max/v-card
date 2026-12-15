## Why

The homepage animations are scroll-driven and reversible, so a user who stops scrolling halfway leaves the page between states: the hero half-travelled into section 2, a card half-flipped, a panel half-slid. Scrolling should always settle on a finished state while keeping the current smooth, scrubbable feel.

## What Changes

- After a user scroll gesture ends, the page smoothly settles on the next rest point in the direction of that gesture, however small the gesture was.
- The settle animates `scrollY`, so the scroll-driven animations along the way (hero -> stack travel, card flips, panel sweeps) play out fully rather than jumping.
- Rest points: the page top, every step of each pinned section (CardShowcase, NfcExplainer, VFeed, HowItWorks, BusinessDashboard, AppShowcase, Comparison), and the top edge of each free-flowing section (MaterialGrid, Reviews).
- Free-flowing content taller than the viewport scrolls freely; the page snaps only on entering it from its top edge.
- Any new user input during a settle cancels it immediately.
- Nothing changes while scrolling: no wheel hijacking, no altered scroll speed. Only the stopping position changes.

## Capabilities

### New Capabilities
- `scroll-snap`: Directional settling of the homepage scroll position onto section and step rest points after a user scroll gesture.

### Modified Capabilities
<!-- none -->

## Impact

- New shared snap controller under `neos-vcard/src/lib/` (no new dependencies).
- Each pinned section exposes its rest points from its existing measured geometry (`pinAt`, `step`, etc.); MaterialGrid and Reviews expose their top edge and free range.
- Controller is mounted once from the homepage route.
- Inactive when the section animations are inactive (no JS, or `html.reduced`), because there are no pinned steps then, and while the page intro locks scrolling.
