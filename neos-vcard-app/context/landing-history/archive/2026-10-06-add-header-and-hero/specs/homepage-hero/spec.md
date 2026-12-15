## Purpose

The hero section that states the product claim, shows the NFC card as an interactive object and offers the primary order action, answering price, delivery and payment questions up front.

## ADDED Requirements

### Requirement: Hero content
The hero SHALL use the on-black ground and show, in order:
- an eyebrow ("Smart. Connected.") with an orange dot
- the page's only `h1`, a two-tone `display-xl` headline: "One tap shares everything you are." in ink, followed by "No app, no friction, just an instant contact." in muted
- a one-sentence lead
- the primary button "Order your card" and the secondary outline button "See live demo"
- a price line "From ৳___ · Delivery in 2 to 4 days"
- payment names as text: bKash · Nagad · Rocket · Cash on delivery

All copy SHALL be available in English and Bangla.

#### Scenario: Primary action
- **WHEN** the visitor activates "Order your card"
- **THEN** the page moves to the `#cards` anchor

#### Scenario: Secondary action
- **WHEN** the visitor activates "See live demo"
- **THEN** the page moves to the `#studio` anchor

#### Scenario: Bangla
- **WHEN** the language is বাংলা
- **THEN** every hero string, including button labels and the card visual's alt text, is in Bangla, and the price uses `৳`

### Requirement: Hero layout
On desktop (860px and up) the hero SHALL show two columns, about 55% text and 45% card visual, with 128px top padding inside the 1200px column. Under 860px the card (at most 280px tall) SHALL appear above the text. Under 640px the buttons SHALL stack at full width.

#### Scenario: 360px viewport
- **WHEN** the page is viewed at 360 x 800
- **THEN** the card sits above the headline, the headline is 44px, buttons stack full width, and nothing scrolls horizontally

### Requirement: Card visual
The hero SHALL show a matte NFC card render at a 1.586:1 ratio with an 18px-equivalent radius, a 1px inner highlight and an orange glow behind it. The card SHALL show the wordmark top left, an NFC mark top right, and a sample Bangladeshi name with one meta line bottom left. It SHALL have no chip. The card SHALL have descriptive alt text.

#### Scenario: Static rendering
- **WHEN** JavaScript has not loaded yet
- **THEN** the card, glow and all hero copy are visible

### Requirement: Card tilt
On devices with a fine pointer, the card SHALL tilt toward the pointer by at most 8 degrees and show a moving glare. It SHALL return to rest when the pointer leaves.

#### Scenario: Pointer leaves
- **WHEN** the pointer moves off the card
- **THEN** the card eases back to its resting angle within 220ms

#### Scenario: Reduced motion
- **WHEN** reduced motion is requested
- **THEN** the card does not tilt

### Requirement: Tap ripple
Activating the card by click, tap, or Enter/Space when focused SHALL emit two orange rings that expand from the card centre over 720ms, 160ms apart. A hint under the card SHALL invite the visitor to tap it. The card SHALL be a focusable control with an accessible name.

#### Scenario: Keyboard activation
- **WHEN** the card is focused and the visitor presses Enter
- **THEN** the ripple plays once

#### Scenario: Reduced motion
- **WHEN** reduced motion is requested and the card is activated
- **THEN** no ripple animation plays

### Requirement: Hero reveal and performance
The hero copy and card SHALL be visible immediately on load, with no splash or loader. Hero effects SHALL animate only transform and opacity.

#### Scenario: First paint
- **WHEN** the page loads
- **THEN** the headline is visible without waiting for any animation or scroll
