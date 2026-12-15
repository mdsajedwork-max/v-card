## Purpose

Section 2 of the homepage: a scroll-driven showcase of every card variant (colour and material), with a stacked 3D card display on the right and a synchronised specification panel on the left.

## ADDED Requirements

### Requirement: Showcase layout
Section 2 SHALL sit directly after the hero, with id `cards`, on the `white` ground inside the section frame. On viewports 860px and wider it SHALL show the spec panel on the left and the card stack on the right. Under 860px the card stack SHALL appear above the spec panel.

#### Scenario: Desktop
- **WHEN** the viewport is 1280px wide and section 2 is in view
- **THEN** the specs are on the left and the card stack is on the right, both inside the frame

#### Scenario: Mobile
- **WHEN** the viewport is 360px wide
- **THEN** the card stack is above the specs and nothing scrolls horizontally

### Requirement: Variant data
The showcase SHALL present five variants, each a colour with its own material: matte black (soft-touch matte PVC), ember orange (anodised metal), peach (recycled PVC), sun yellow (gold-finish metal) and umber brown (bamboo). Each variant SHALL show a name, material, one-line description, four spec rows (material, finish, thickness/weight, print method), shared features (NFC chip, QR code backup, works with any phone), a price and an "Order this card" action. All text SHALL be available in English and Bangla. Prices and specs are placeholders until the business confirms them.

#### Scenario: Specs match card
- **WHEN** the umber card is at the front of the stack
- **THEN** the spec panel shows the bamboo variant's name, material and spec rows

### Requirement: Material on the card face
Each card face SHALL show its material visually: a flat surface for PVC, a fine brushed grain for metal and a wood grain for bamboo.

#### Scenario: Metal finish
- **WHEN** the ember or sun card is displayed
- **THEN** its face shows a fine brushed-metal grain

### Requirement: Hero to stack travel
When JavaScript is available and reduced motion is not requested, scrolling from the hero into section 2 SHALL carry the five hero fan cards along a wavy, swinging path, staggered one after another, until they form the stack on the right of section 2. The motion SHALL be tied to scroll position, so scrolling back up returns the cards to the hero fan.

#### Scenario: Scroll down
- **WHEN** the visitor scrolls from the hero to section 2
- **THEN** the cards leave the fan one after another, swaying along a curved path, and settle as a stack with the matte card in front

#### Scenario: Scroll back
- **WHEN** the visitor scrolls back up to the hero
- **THEN** the cards travel back and re-form the fan

### Requirement: Scroll-driven card change
While section 2 is pinned, each scroll step SHALL advance one variant: the front card rotates back in 3D, tucks behind the stack, and the next card comes forward. The spec panel SHALL change in sync with a short cross-fade, and an "n / 5" indicator SHALL show the position. Scrolling up SHALL reverse the sequence. After the fifth card the section SHALL unpin and the page continues.

#### Scenario: Next card
- **WHEN** the visitor scrolls one step while card 1 is at the front
- **THEN** card 1 flips back in 3D behind the stack, card 2 comes to the front, the specs switch to card 2, and the indicator reads "2 / 5"

#### Scenario: Reverse
- **WHEN** the visitor scrolls up one step at card 3
- **THEN** card 2 returns to the front and the specs show card 2

#### Scenario: Exit
- **WHEN** the visitor scrolls past the fifth card
- **THEN** the section unpins and normal scrolling resumes

### Requirement: Accessible fallback
When reduced motion is requested or JavaScript is unavailable, the section SHALL NOT pin or animate; it SHALL list every variant as a card face followed by its specs. In all modes the specs SHALL be real text, and the card faces SHALL be decorative with one accessible description per variant.

#### Scenario: Reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** all five variants show as a static list with their specs, and nothing pins or flips

#### Scenario: Keyboard
- **WHEN** a keyboard user tabs through section 2 in the animated mode
- **THEN** each variant's "Order this card" action is reachable, and focusing it brings that variant to the front
