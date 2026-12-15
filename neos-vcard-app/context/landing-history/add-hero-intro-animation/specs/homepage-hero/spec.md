## MODIFIED Requirements

### Requirement: Hero reveal and performance
On every page load the site SHALL play an intro sequence of about 2.4 seconds before the page is fully shown:
1. The viewport is blank white, and four hairlines draw in from the screen edges: two horizontal and two vertical, each spanning the full viewport, forming a hash whose middle cell has a 1.586:1 card shape.
2. The black matte card fades and scales into that middle cell.
3. The lines move to their layout positions: the top line to the header's bottom border, the vertical lines to the section frame's side lines, and the bottom line down off screen. Page content is uncovered progressively from beneath the moving lines, and each element eases into its final position.
4. The black card travels into the centre slot of the hero fan, and the remaining cards fan out from behind it.

Motion SHALL use ease-out curves with no bounce, and SHALL animate only transform, opacity and clip/mask properties. Page scroll SHALL be locked while the intro plays. A click, tap, key press or wheel event during the intro SHALL end it at once in the final state. The intro SHALL NOT play when reduced motion is requested or JavaScript is unavailable; the content SHALL then be readable immediately. If the intro script fails, the page SHALL become visible within 4 seconds without it. Hero content SHALL be present in the prerendered HTML.

#### Scenario: First paint
- **WHEN** the page loads with JavaScript and no reduced-motion preference
- **THEN** the hash lines draw in, the black card lands in the middle cell, the lines open out to the header border and frame lines while revealing the content, and the black card ends as the centre card of the fan, all within about 2.4 seconds

#### Scenario: No JavaScript
- **WHEN** JavaScript is disabled
- **THEN** all hero content is visible at once with no intro overlay

#### Scenario: Reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** the page shows its final state immediately and no intro plays

#### Scenario: Skip
- **WHEN** the visitor clicks, taps, presses a key or scrolls the wheel during the intro
- **THEN** the intro ends immediately, the page is in its final state, and scroll is unlocked

#### Scenario: Every visit
- **WHEN** the visitor reloads the page or returns later
- **THEN** the intro plays again

#### Scenario: Script failure
- **WHEN** the intro overlay renders but its script never runs
- **THEN** the overlay removes itself within 4 seconds and the page is usable
