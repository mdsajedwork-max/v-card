## Purpose

A simulated version of holding two phones together to swap V Cards: a short bump moment that can play on any page, and an animated tutorial on the QR page. In this simulation a bump is visual only; it does not save anyone or ask the user anything.

## ADDED Requirements

### Requirement: Bump moment on any page
When a bump happens, the app SHALL play a bump moment over whatever app page is open: a thin orange line of light that sweeps along the top edge of the screen and fades, lasting about a second. The page SHALL NOT move, change size, distort or be covered, and no banner or dialog SHALL appear. Assistive technology SHALL be told "Cards swapped with <name>" for the nearby person. Under reduced motion the line SHALL not play, but the announcement SHALL still be made. The announcement SHALL be in English and Bangla.

#### Scenario: Bump on the Feed
- **WHEN** the user is reading the Feed and a bump happens
- **THEN** an orange line sweeps along the top edge and fades, and the Feed stays exactly as it was

#### Scenario: Screen reader
- **WHEN** a bump happens with a screen reader running
- **THEN** it announces "Cards swapped with" and the nearby person's name

### Requirement: Bump is visual only
A bump SHALL NOT save the nearby person to contacts, change any page's data, or ask the user to choose anything. There SHALL be no Receive only or Share choice, no bottom sheet, no banner and no Undo.

#### Scenario: Contacts unchanged
- **WHEN** a bump happens and the user then opens Home
- **THEN** the saved contacts are the same as before the bump

### Requirement: Simulated trigger
The device simulator's left panel SHALL have a "Simulate" section with a full-width, labelled Simulate bump button (styled like the panel's Rotate button) that makes the app inside the device frame play the bump moment on its current page. The simulator's top toolbar SHALL NOT carry a separate bump control. Each bump SHALL show the next person from a set of sample nearby people, cycling through them. The app SHALL only act on this message when it comes from the same site.

#### Scenario: Bump from the simulator
- **WHEN** the app shows the Gears page in the simulator and the user clicks Simulate bump in the left panel
- **THEN** the bump moment plays over Gears inside the device frame

#### Scenario: Next person
- **WHEN** the user clicks Simulate bump twice with a screen reader running
- **THEN** the second announcement names a different sample person from the first

#### Scenario: Panel collapsed
- **WHEN** the simulator's left panel is collapsed
- **THEN** Simulate bump is not shown, and it is available again when the panel is opened

### Requirement: Bump tutorial tab
On the QR page under 760px wide, a third tab, Bump, SHALL show a tutorial that fits between the top and bottom bars without scrolling: a title, one short line explaining that holding the tops of two phones together swaps V Cards, a looping animation, and a Try it button that plays the bump moment. The tutorial SHALL contain no video. The animation SHALL be decorative to assistive technology.

#### Scenario: Open the tutorial
- **WHEN** the user opens the QR page 393px wide and selects Bump
- **THEN** the title, one line of text, the animation and Try it are all visible without scrolling

#### Scenario: Try it
- **WHEN** the user taps Try it
- **THEN** the bump moment plays with a sample nearby person

### Requirement: Head-to-head bump animation
The tutorial animation SHALL show two realistic phones on a dark stage in every app theme, behind which sits a field of small 0 and 1 glyphs in the brand colour (the landing page's dot matrix), strongest at the centre and fading outward: the other person's phone upside down above, the user's phone upright below, their top edges facing. Each phone SHALL be drawn with a metallic frame, a black bezel, a dynamic island at the top edge, side buttons, a soft shadow and a live-looking screen (status bar and content), not as outlines. In each loop (about five seconds) the phones SHALL glide in from the top and bottom, bump top to top with a small rebound, send a ripple out through the dot matrix from the point of contact (the glyphs grow as the ring passes), with a softer second ring behind it, and then show on each screen the other person's mini profile (their card as a cover, photo, name and occupation, all scaled to the phone), followed by "Cards swapped" with a check on the user's screen, before parting. The phone screens SHALL show no choice buttons. Nothing SHALL move from one phone onto the other, and the phones SHALL never overlap each other. The animation SHALL pause while off screen, and under reduced motion SHALL show the phones touching with each other's cards and "Cards swapped" on their screens, without moving and with a still matrix. There SHALL be no orange glow or light sweep on the stage.

#### Scenario: The bump
- **WHEN** the animation plays
- **THEN** the phones meet top to top in the middle of the stage, rebound slightly, and a ripple runs out through the dot matrix from where they touch

#### Scenario: Cards arrive
- **WHEN** the glow has spread
- **THEN** the upper phone's screen shows the user's card and the lower phone's screen shows the other person's card, each staying inside its own screen, and the lower screen then shows "Cards swapped" with a check

#### Scenario: Light theme
- **WHEN** the app is in the light theme
- **THEN** the animation stage is still dark

#### Scenario: Reduced motion
- **WHEN** reduced motion is requested and the user opens the Bump tab
- **THEN** the two phones are shown touching top to top, each screen showing the other's card and the lower one "Cards swapped", without animating

### Requirement: Matrix ripple with the bump
Together with the orange line, a bump SHALL show a field of small 0 and 1 glyphs in the brand colour over the top half of the screen on whatever page is open, strongest at the top edge and faded out by the middle of the viewport, with a strong ring and a softer second ring running out from the top centre through it. The field SHALL appear and fade with the orange line (about a second), SHALL not dim or move the page, SHALL let touches and clicks through, SHALL be hidden from screen readers, and SHALL not play under reduced motion.

#### Scenario: Bump on any page
- **WHEN** a bump happens on Feed
- **THEN** the orange line sweeps the top edge and a ripple of 0s and 1s runs from the top centre, fading out by the middle of the screen, while the feed stays still and usable

#### Scenario: Reduced motion
- **WHEN** reduced motion is on and a bump happens
- **THEN** no matrix or line plays

