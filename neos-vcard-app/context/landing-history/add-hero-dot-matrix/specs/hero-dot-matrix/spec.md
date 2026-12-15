## Purpose
A decorative dot matrix under the hero card fan that gives the cards a surface to sit on and reacts to the pointer like an NFC field.

## ADDED Requirements

### Requirement: Matrix shape and fade
The hero SHALL show a grid of dots inside a triangle whose apex sits under the centre card and whose base spans the bottom of the card stage. Dots SHALL be largest and most opaque on the centre axis and fade toward both slanted edges and the base, with no hard outline. The matrix SHALL sit behind the cards and SHALL be hidden from assistive technology.

#### Scenario: Resting appearance
- **WHEN** the hero is visible and the pointer is elsewhere
- **THEN** a centre-faded triangle of brand-coloured dots shows under the fan, behind the cards

#### Scenario: Narrow viewport
- **WHEN** the page is viewed at 360 x 800
- **THEN** the matrix scales to the stage width and causes no horizontal scroll

### Requirement: Pointer ripple
On devices with a fine pointer, moving over the matrix SHALL send a ripple outward from the pointer through nearby dots, which swell and brighten as the wave passes and then settle. A click SHALL send one stronger ring.

#### Scenario: Pointer moves over dots
- **WHEN** the pointer moves across the matrix
- **THEN** dots near the pointer swell and brighten in an expanding wave and return to rest within about a second

#### Scenario: Touch device
- **WHEN** the device has no fine pointer
- **THEN** the matrix stays static

### Requirement: Calm and cheap
The matrix SHALL not animate on load, SHALL render static dots when reduced motion is requested or JavaScript is unavailable, and SHALL stop drawing while it is offscreen or at rest.

#### Scenario: Reduced motion
- **WHEN** reduced motion is requested
- **THEN** the dots render once and never move

#### Scenario: Scrolled away
- **WHEN** the hero is out of view
- **THEN** no animation frames are spent on the matrix
