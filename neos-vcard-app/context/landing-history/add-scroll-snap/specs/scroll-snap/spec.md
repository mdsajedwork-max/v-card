## Purpose

Makes the homepage scroll always come to rest on a finished section or animation step, so scroll-driven animations never stop part-way.

## ADDED Requirements

### Requirement: Rest points
The homepage SHALL define a set of rest points in document scroll positions: the page top; each step of every pinned, scroll-driven section where that section's animation is fully settled; and the top edge of every free-flowing section. Rest points SHALL be recomputed whenever the layout changes (resize, font load, language switch).

#### Scenario: Card showcase steps are rest points
- **WHEN** the card showcase is pinned and has N card variants
- **THEN** there is one rest point per variant, each where that variant's flip has fully completed

#### Scenario: Layout change
- **WHEN** the viewport is resized
- **THEN** subsequent settles use rest points measured for the new layout

### Requirement: Directional settle after a gesture
When a user scroll gesture (wheel, trackpad, touch, or keyboard scrolling) ends with the scroll position not on a rest point and not in a free range, the page SHALL settle on the nearest rest point lying in the direction of that gesture, regardless of how far the gesture moved.

#### Scenario: Small scroll down from the hero
- **WHEN** the user scrolls down a few pixels from the page top and stops
- **THEN** the page settles on section 2's first rest point

#### Scenario: Small scroll up
- **WHEN** the user is on card 2 of the card showcase and scrolls up slightly and stops
- **THEN** the page settles on card 1

#### Scenario: Already on a rest point
- **WHEN** a gesture ends with the scroll position within a few pixels of a rest point
- **THEN** no settle occurs

#### Scenario: Fling past several rest points
- **WHEN** a fast gesture carries the position past several rest points before stopping
- **THEN** the page settles on the next rest point beyond the stopping position in the gesture direction

### Requirement: Smooth settle plays the animations
A settle SHALL animate the scroll position continuously over a visible duration with eased motion, so every scroll-driven animation between start and target plays fully along the way. It SHALL NOT jump instantly.

#### Scenario: Hero to section 2
- **WHEN** a settle runs from part-way through the hero to section 2's first rest point
- **THEN** the fan cards visibly travel into the stack during the settle and arrive formed

#### Scenario: Card flip completes
- **WHEN** the user stops scrolling with a card 10% into its flip while scrolling down
- **THEN** the card completes its flip during the settle and the next variant is shown

### Requirement: User input cancels a settle
Any new user scroll input (wheel, touch, scroll keys) during a settle SHALL stop the settle immediately and return control to the user.

#### Scenario: Scroll during settle
- **WHEN** a settle is running and the user scrolls the wheel
- **THEN** the settle stops and the page follows the user's input

### Requirement: Free scrolling in free-flowing sections
Free-flowing sections (materials grid, reviews, and the footer below them) SHALL scroll freely. Their top edge is a rest point, but stopping anywhere from that top edge to the end of the section SHALL NOT trigger a settle.

#### Scenario: Stop inside reviews
- **WHEN** the user stops scrolling midway through the reviews section
- **THEN** the page stays where it stopped

#### Scenario: Enter materials grid
- **WHEN** the user scrolls down from the last comparison step and stops before the materials grid's top edge
- **THEN** the page settles on the materials grid's top edge

### Requirement: Scope of snapping
Snapping SHALL only respond to user scroll gestures. It SHALL NOT act on programmatic or anchor-link scrolls, while the page intro holds scrolling locked, or when section animations are inactive (no JavaScript or reduced-motion static rendering). Scroll speed and behaviour during a gesture SHALL be unchanged.

#### Scenario: Anchor link
- **WHEN** the user activates an in-page anchor link
- **THEN** the page scrolls to the anchor target and no settle follows

#### Scenario: Intro running
- **WHEN** the page intro animation is running
- **THEN** no settle occurs

#### Scenario: Static rendering
- **WHEN** the page renders without section animations
- **THEN** scrolling behaves natively with no settles
