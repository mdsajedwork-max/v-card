## Purpose

Defines how the How it works step illustrations draw in, persist, and finish into full-colour mockups as the user scrolls through the section.

## ADDED Requirements

### Requirement: Passed steps stay drawn
A step panel that has moved past the centre while scrolling forward SHALL keep its line art and motion fully drawn. A panel's drawing SHALL reverse only while it moves back away from the centre toward the right, which happens when scrolling up.

#### Scenario: Scroll forward
- **WHEN** the user scrolls from step 2 to step 3
- **THEN** step 2's panel slides left with its illustration fully drawn

#### Scenario: Scroll back
- **WHEN** the user scrolls up from step 3 to step 2
- **THEN** step 3's illustration un-draws as it slides right and step 2 is shown complete

### Requirement: Colour finish after settling
When a step panel rests at the centre with its line art and motion complete, its illustration SHALL fade from line art into a full-colour mockup over a visible duration. The colour SHALL NOT appear while the lines are still tracing in. The line strokes SHALL remain visible over the colour.

#### Scenario: Settle at centre
- **WHEN** step 1 finishes snapping to the centre
- **THEN** the card, phone and screen fill with colour over roughly half a second, after the lines are done

#### Scenario: Passing through
- **WHEN** a panel moves through the centre without resting there
- **THEN** it does not start colouring until it rests

### Requirement: Colour persists forward, reverses backward
A panel that has been coloured SHALL keep its colour after it moves past the centre while scrolling forward. When the user scrolls back up so that a panel moves right of the centre, that panel SHALL lose its colour.

#### Scenario: Forward
- **WHEN** step 2 has coloured and the user moves to step 3
- **THEN** step 2 stays coloured

#### Scenario: Backward
- **WHEN** the user scrolls from step 3 back to step 2
- **THEN** step 3 returns to line art and step 2 stays coloured

### Requirement: Mockup content per step
Each step's coloured mockup SHALL depict its step with filled surfaces:
1. A coloured card and a phone showing a received-contact chip with a face.
2. Two phones, each showing a profile with a face.
3. A coloured card with its QR, and a phone showing a viewfinder.
4. A profile screen (face, name/role, dark Save button) and a contacts list with faces.
5. A browser window with a role field, and a coloured card showing the new role.
In the finished state, brand orange SHALL only be a muted accent (the dimmed motion), not a focal colour, and phones SHALL show a thin bezel.

#### Scenario: Step 4 mockup
- **WHEN** step 4 is coloured
- **THEN** the profile circle shows a face, the Save button is dark, and the contact rows show faces

### Requirement: Static fallback shows finished art
Without JavaScript or with reduced motion, every step illustration SHALL render in its coloured, finished state.

#### Scenario: Reduced motion
- **WHEN** the page renders with reduced motion
- **THEN** all five steps show full-colour mockups with no animation
