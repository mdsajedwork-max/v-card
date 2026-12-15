## Purpose

Section 5 of the homepage: "How it works", a pinned horizontal track of five steps (tap, mobile connect, scan QR, save profile, update anytime), each with a line-art illustration, driven by scroll.

## ADDED Requirements

### Requirement: Section content
Section 5 SHALL sit directly after section 4, with id `how`, on the `white` ground inside the section frame. It SHALL show a two-tone headline ("How it works." then "One card, five ways to connect."), a timeline of the numbers 01 to 05 joined by a hairline, and five steps, each with a number, title, one line of copy and a line-art illustration: 01 Tap the card, 02 Mobile connect, 03 Scan QR, 04 Save profile, 05 Update anytime. All text SHALL be available in English and Bangla.

#### Scenario: Step copy
- **WHEN** step 03 is shown
- **THEN** it reads "Scan QR" with one line explaining that the QR code opens the profile when NFC isn't available

### Requirement: Horizontal track
While section 5 is pinned, vertical scrolling SHALL move a track of five panels sideways, one panel per scroll step. The panel at the centre SHALL be fully visible and the neighbouring panels faded. The timeline's orange progress line SHALL extend to the current step, whose number turns orange. After step 05 the section SHALL stay pinned for a short hold (about 200px of scroll) and then the page continues. All of it SHALL follow scroll position: it freezes when scrolling stops and reverses when scrolling up.

#### Scenario: Next step
- **WHEN** the visitor scrolls one step while step 02 is centred
- **THEN** the track slides left, step 03 is centred, and the progress line reaches 03

#### Scenario: Reverse
- **WHEN** the visitor scrolls up one step at step 04
- **THEN** the track slides right and step 03 is centred again

### Requirement: Step illustrations
Each step's illustration SHALL be dark line art on the white ground that traces itself in, led by brand-colour tips, as its panel arrives at the centre, followed by a small scroll-driven motion in the brand colour: NFC waves (01), a spark between two phones (02), scan corners locking on (03), a save button filling then a tick (04), and a beam from a browser window to the card whose text updates (05).

#### Scenario: Arrival
- **WHEN** step 04's panel slides to the centre
- **THEN** its phone and profile lines trace in, then the "Save contact" button fills orange and shows a tick

### Requirement: Mobile layout
Under 860px each panel SHALL take nearly the full width, with the timeline as a compact row above, 0.8 viewport per step and no page-level horizontal scroll.

#### Scenario: 360px
- **WHEN** section 5 is viewed at 360px wide
- **THEN** one panel is visible at a time with the timeline above it, and the page does not scroll horizontally

### Requirement: Accessible fallback
When reduced motion is requested or JavaScript is unavailable, section 5 SHALL list the five steps vertically with complete illustrations and no pinning or sideways motion. Illustrations SHALL be decorative; the step text carries the meaning.

#### Scenario: Reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** all five steps show as a static vertical list
