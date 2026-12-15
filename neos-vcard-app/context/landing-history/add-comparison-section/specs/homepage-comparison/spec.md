## Purpose

Section 8 of the homepage: "The upgrade", a comparison of paper cards, other NFC cards and V Card, with V Card highlighted, revealed row by row with scroll.

## ADDED Requirements

### Requirement: Comparison content
Section 8 SHALL sit directly after section 7, with id `compare`, on the `black` ground inside the section frame. It SHALL show a two-tone headline ("The upgrade." then "Why paper and basic NFC cards fall short.") and a table with the columns Feature, Paper cards, Other NFC cards and V Card, and ten rows: initial cost, updating details, what you share, works without NFC, network news feed, one-tap CV (PDF), tap analytics, business and talent portal, Bangla and English, and sustainability. Competitors SHALL be described generically (no brand names), with cautious values where practices differ ("Varies", "Basic"). No unverifiable figures SHALL be shown. All text SHALL be available in English and Bangla, and the table SHALL be real, accessible table markup.

#### Scenario: V Card column
- **WHEN** the table is fully shown
- **THEN** the V Card column has an orange edge and soft glow, and every one of its cells shows V Card's value with an orange tick where it is a yes

### Requirement: Arrival and focus sweep
All table information SHALL be visible on the section's first arrival (the table fades in once as the section reaches the top); no row or value SHALL be hidden behind scrolling. While the section is pinned (desktop and laptop), scrolling SHALL move an orange focus band down the rows: the focused row gets a soft brand-colour wash across its cells (strongest in the V Card cell) and its V Card tick glows and grows slightly. When the sweep reaches the last row the headline glows, then a short hold (about 200px) follows. The sweep SHALL follow scroll position: it freezes when scrolling stops and reverses when scrolling up.

#### Scenario: First arrival
- **WHEN** the section arrives at the top of the viewport
- **THEN** every row and value is visible

#### Scenario: Mid-sweep
- **WHEN** the visitor stops scrolling halfway through the pinned distance
- **THEN** a middle row is highlighted, all rows remain visible, and nothing moves

### Requirement: Pointer interaction
On fine-pointer devices without reduced motion, hovering a row SHALL highlight it across all columns, and the V Card column SHALL lift and tilt slightly toward the pointer anywhere in the section.

#### Scenario: Row hover
- **WHEN** the pointer rests on the "Tap analytics" row
- **THEN** that row is highlighted across all four columns

### Requirement: Mobile and fallback
Under 860px the section SHALL not pin; it SHALL show a segmented switch ("vs Paper" | "vs Other NFC") and stacked rows, each with the selected competitor's value next to V Card's, with no horizontal scroll. With reduced motion or without JavaScript, the full table SHALL be shown statically without pinning.

#### Scenario: Switch on mobile
- **WHEN** a visitor on a 360px screen taps "vs Other NFC"
- **THEN** every row shows the Other NFC value next to the V Card value
