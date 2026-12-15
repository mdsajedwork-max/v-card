## Purpose

Two line-art hands holding phones that reach toward the X-ray card in homepage section 3 from outside the frame lines, drawn bottom-to-top with scroll.

## ADDED Requirements

### Requirement: Hands beside the card
On viewports wide enough to fit them outside the section frame (about 1456px and wider), section 3 SHALL show two line-art hands holding phones, one outside the left frame line and one outside the right frame line. The left hand SHALL be a mirror of the right so both phones point toward the card, each tilted about 15 degrees inward. The arms SHALL extend off the screen edge and bottom, and no part of a hand SHALL cross inside the frame lines. The hands SHALL be decorative and hidden from assistive technology.

#### Scenario: Wide desktop
- **WHEN** section 3 is viewed at 1920px wide after the hands are drawn
- **THEN** a hand with a phone sits outside each frame line, phones angled toward the card, arms running off the screen

#### Scenario: Narrower screens
- **WHEN** the viewport is narrower than the space the hands need outside the frame (for example 1366px, tablets and phones)
- **THEN** no hands are shown and section 3 looks as it does without them

### Requirement: Line-art rendering
The hands SHALL be rendered from `static/hand with phone.svg` as white line art matching the card's X-ray style: only the hand, cuff, sleeve and phone outlines, with the background, leaf shapes, screen glare and shading removed. Lines hidden behind the phone in the original SHALL stay hidden.

#### Scenario: Clean outline
- **WHEN** a hand is fully drawn
- **THEN** it shows only white outlines of the hand, cuff, sleeve and phone on the black ground, with no lines visible through the phone

### Requirement: Bottom-to-top scroll-linked trace
Each hand SHALL draw itself like the card's X-ray: every outline traces along its own path, led by a short glowing brand-colour tip, with the shapes starting from the bottom (sleeve) and working up to the phone. The drawing SHALL be a function of section 3's scroll progress (between about 36% and 98%, slower than the card): it advances only while the visitor scrolls, freezes when scrolling stops and reverses when scrolling up. The glowing tips SHALL show only on lines that are still being drawn. There SHALL be no horizontal scan line.

#### Scenario: Stop mid-sweep
- **WHEN** the visitor stops scrolling halfway through the sweep
- **THEN** the sleeve and lower outlines are drawn, the upper outlines are part-traced with orange tips at their ends, and nothing moves

#### Scenario: Reverse
- **WHEN** the visitor scrolls back up
- **THEN** the outlines un-trace in reverse, the phone first and the sleeve last

### Requirement: Fallback
When reduced motion is requested or JavaScript is unavailable, the hands SHALL be shown fully drawn (on wide viewports) with no tracing or glowing tips.

#### Scenario: Reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is set on a 1920px viewport
- **THEN** both hands are fully drawn and static
