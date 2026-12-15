## Why

Under the card fan the hero is only a blurred orange glow. A dot matrix shaped like a peak, reacting to the pointer, gives the fan a surface to sit on and echoes the NFC "field" idea already used by the cursor.

## What Changes

- Add a dot matrix under the hero card fan, shaped as a triangle with its apex tucked under the centre card and a wide base at the bottom of the hero.
- Dots are largest and brightest on the centre axis and fade toward the slanted edges and the base (soft edges; assumed, not yet confirmed by the user).
- Pointer movement over the matrix sends a ripple through the dots; a click sends one ring.
- Static dots when reduced motion is requested or JavaScript is unavailable; no animation on load.

## Capabilities

### New Capabilities
- `hero-dot-matrix`: the triangular, centre-faded dot matrix under the card fan and its pointer ripple.

### Modified Capabilities

## Impact

- `neos-vcard/src/lib/components/sections/Hero.svelte`: mount the matrix inside `.stage`, behind the fan.
- New component `neos-vcard/src/lib/components/ui/DotMatrix.svelte` (canvas). No new dependencies.
- Must respect homepage-hero: nothing besides the single reveal animates on load.
