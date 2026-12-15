## Purpose

Section 7 of the homepage: the Neos V Card app. Two real app screens are drawn as line art, revealed in full colour, then a recruiter-ready resume builds from them.

## ADDED Requirements

### Requirement: Section content
Section 7 SHALL sit directly after section 6, with id `app`, on the `black` ground inside the section frame. It SHALL show a two-tone headline ("Neos V Card App." then "Your taps, turned into a resume."), a short paragraph about the resume engine, two stat cells (99% ATS optimized; 0 sec manual formatting), a secondary "Get the app" action with "iOS · Android", two phone mockups showing the Home and post-details screens, and an A4 resume sheet. All text SHALL be available in English and Bangla.

#### Scenario: Desktop layout
- **WHEN** section 7 is viewed at 1280px wide
- **THEN** the copy and stats are on the left, and the two phones and the resume sheet are on the right

### Requirement: Line-art phones
Each phone SHALL first appear as white line art that traces itself in from top to bottom with brand-colour tips: the phone frame and the screen's contents (cards, tiles, icons and outlined text) traced from the supplied screen designs, with photos shown as empty frames. The line art SHALL match the layout of the real screens.

#### Scenario: Mid-draw
- **WHEN** the visitor stops scrolling during the draw step
- **THEN** the upper part of each screen is traced, the lower part is not yet, orange tips sit at the drawing edges, and nothing moves

### Requirement: Colour reveal
After the draw, the real screens (the supplied PNGs) SHALL be revealed through a soft, feathered top-to-bottom mask while the line art fades out. There SHALL be no visible scan line.

#### Scenario: Revealed
- **WHEN** the reveal step completes
- **THEN** both phones show the real coloured screens with photos, and no line art remains

### Requirement: Resume build
After the reveal, an A4 resume sheet SHALL slide out from the Home phone and build its content (name, role, summary, experience entries including the post's milestone), the stat values SHALL count up to 99% and 0 sec, and the headline phrase "turned into a resume." SHALL turn brand-coloured with a brief glow.

#### Scenario: Resume ready
- **WHEN** the resume step completes
- **THEN** the sheet is fully built beside the phones, the stats read 99% and 0 sec, and the phrase is orange

### Requirement: Scroll-linked sequence
The draw, reveal and resume steps SHALL be pinned and driven by scroll position: they freeze when scrolling stops and reverse exactly when scrolling up. A short hold (about 200px) SHALL follow the last step.

#### Scenario: Reverse
- **WHEN** the visitor scrolls back up from the finished resume
- **THEN** the sheet returns into the phone, the colour fades back to line art, and the lines un-trace

### Requirement: Mobile and fallback
Under 860px the section SHALL show one phone (Home) with the resume sheet overlapping its lower right (so the stage fits one screen) and the stats in a two-column row, with no horizontal scroll. With reduced motion or without JavaScript it SHALL show the real screens and the finished resume statically, without pinning; the line art is decorative.

#### Scenario: Reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** the coloured screens and the finished resume are shown at once and nothing pins
