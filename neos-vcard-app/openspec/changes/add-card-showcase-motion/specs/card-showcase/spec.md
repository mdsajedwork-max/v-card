## Purpose

Makes the user's own V Card on the Card tab feel like a premium physical object: it reacts to the pointer on larger screens and gently shows itself off on phones.

## ADDED Requirements

### Requirement: Pointer tilt from 760px
At 760px wide and up, on a device with a precise pointer that can hover, each card in My cards SHALL tilt toward the pointer while it moves over the card, up to 9 degrees on each axis, with a soft glare that follows the pointer position. When the pointer leaves, the card SHALL ease back flat over the design system's slow duration.

#### Scenario: Hover on PC
- **WHEN** the user moves the mouse to the top-right of their card at 1440px wide
- **THEN** the card tilts toward the top-right and the glare moves to that corner

#### Scenario: Pointer leaves
- **WHEN** the pointer leaves the card
- **THEN** the card eases back to flat and the glare returns to its resting position

### Requirement: Showcase loop under 760px
Under 760px wide, each card in My cards SHALL play a continuous showcase loop of about 6 seconds: a slow 3D sway (turning a little left and right with a slight tilt) while a light sheen sweeps across the card face. Only the front face SHALL be shown; the card SHALL NOT flip. The motion SHALL be smooth and eased, with no jumps between loops.

#### Scenario: Phone
- **WHEN** the user opens the Card tab 393px wide
- **THEN** their card gently sways and a sheen passes across it, repeating about every 6 seconds, and their name stays readable throughout

### Requirement: Showcase pauses and stops
The showcase loop SHALL pause while the card is scrolled out of view and resume when it returns. Tapping the card SHALL stop the loop and leave the card still for the rest of the visit to the page.

#### Scenario: Scrolled away
- **WHEN** the user scrolls down to The collection so their card is off screen
- **THEN** the loop is paused, and it resumes when they scroll back up

#### Scenario: Tap to hold
- **WHEN** the user taps their card during the loop
- **THEN** the card stops moving and stays still while they remain on the Card tab

### Requirement: Scope and reduced motion
Only cards in My cards SHALL move; cards in The collection and on contact tiles SHALL stay still. With reduced motion requested, neither the tilt nor the showcase loop SHALL run and the card SHALL be shown flat.

#### Scenario: Reduced motion
- **WHEN** the user's system requests reduced motion and they open the Card tab on a phone or PC
- **THEN** their card is flat and does not move on hover or on its own

#### Scenario: Collection stays still
- **WHEN** the user hovers a design in The collection at 1440px wide
- **THEN** that card does not tilt
