## Purpose

The Card tab: shows the V Cards the user owns and the full V Card collection, and sends them to the landing site to order a design.

## ADDED Requirements

### Requirement: My cards
The Card tab SHALL first show a "My cards" section with each card the user owns as the full V Card face printed with the user's name and role, in that card's finish and material. Next to or below each card SHALL be its design name and material, its status (Active or On the way) and the date the user received or ordered it. The card face SHALL be decorative to assistive technology; the text carries the information. All labels SHALL be in English and Bangla.

#### Scenario: One active card
- **WHEN** a user who owns an active Matte black PVC card since 12 Aug 2026 opens the Card tab
- **THEN** "My cards" shows a matte black card face with their name and role, "Matte black · PVC", an "Active" status and "Since 12 Aug 2026"

### Requirement: The collection
Below My cards, the Card tab SHALL show "The collection" with all five V Card designs in this order: Matte black (PVC), Ember (Metal), Peach (PVC), Sun (Metal), Umber (Bamboo). Each design SHALL show its card face, its name, its material and its price in BDT. Until prices are confirmed, the price SHALL show as `৳___`.

#### Scenario: Collection listed
- **WHEN** the user scrolls to The collection
- **THEN** five designs appear in the stated order, each with its card face, name, material and price

### Requirement: Ownership marking
A design the user already owns SHALL show a "Yours" chip in place of the order button. Every other design SHALL show an "Order this card" button.

#### Scenario: Owned design
- **WHEN** the user owns a Matte black card
- **THEN** Matte black shows "Yours" and no order button, and the other four show "Order this card"

### Requirement: Order on the landing site
"Order this card" SHALL open `https://neos-vcard.vercel.app/?card=<finish>#cards` in a new tab, where `<finish>` is the design's finish id (`matte`, `ember`, `peach`, `sun` or `umber`). The button's accessible name SHALL include the design name and indicate that it opens in a new tab.

#### Scenario: Order Ember
- **WHEN** the user taps "Order this card" on Ember
- **THEN** a new tab opens `https://neos-vcard.vercel.app/?card=ember#cards`

#### Scenario: Screen reader
- **WHEN** a screen reader reaches the Ember order button
- **THEN** it announces the Ember design and that the link opens in a new tab

### Requirement: Responsive collection layout
Under 760px wide, the collection SHALL be a horizontal row the user swipes through, snapping so one design sits in view at a time with the next one peeking. At 760px and up, the five designs SHALL be laid out in a grid with no horizontal scrolling. Card faces SHALL keep real card proportions at every width.

#### Scenario: Phone
- **WHEN** the Card tab is shown 393px wide
- **THEN** the collection scrolls sideways one design at a time and the edge of the next design is visible

#### Scenario: PC
- **WHEN** the Card tab is shown 1440px wide
- **THEN** all five designs are visible at once without horizontal scrolling
