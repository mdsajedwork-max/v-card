## MODIFIED Requirements

### Requirement: My cards
The Gears page SHALL first show a "My gears" section listing every product the user owns, of any type, one row each: the product's visual (for a card, the full V Card face printed with the user's name and role; for other types, that type's drawn visual in the owned variant), then its name and variant, its status (Active or On the way) and the date the user received or ordered it. Visuals SHALL be decorative to assistive technology; the text carries the information. All labels SHALL be in English and Bangla.

#### Scenario: Card and keychain owned
- **WHEN** a user who owns an active Matte black PVC card since 12 Aug 2026 and a black keychain that is on the way opens Gears
- **THEN** "My gears" shows the matte card face with their name and role, "Matte black · PVC", "Active", "Since 12 Aug 2026", and below it the black keychain visual with "Keychain · Black" and "On the way"

### Requirement: The collection
Below My gears, the Gears page SHALL show a "Shop" section with every product of every type. Each tile SHALL show the product's visual, its name, its material or colour, and its price in BDT; until prices are confirmed, the price SHALL show as `৳___`. Cards SHALL appear first in the landing page's design order (Matte black, Ember, Peach, Sun, Umber), followed by tags, then keychains.

#### Scenario: Shop listed
- **WHEN** the user scrolls to Shop with All selected
- **THEN** the five card designs appear first, then the tags, then the keychains, each with visual, name, material or colour, and price

### Requirement: Ownership marking
A product variant the user already owns SHALL show a "Yours" chip in place of any order control. A product whose type cannot be ordered yet SHALL show a "Coming soon" chip. Every other product SHALL show an order button.

#### Scenario: Owned card
- **WHEN** the user owns a Matte black card
- **THEN** the Matte black card tile shows "Yours" and no order button

#### Scenario: Type not on sale yet
- **WHEN** the user views a tag tile
- **THEN** it shows "Coming soon" and no order button

### Requirement: Order on the landing site
For cards, "Order this card" SHALL open `https://neos-vcard.vercel.app/?card=<finish>#cards` in a new tab, where `<finish>` is the design's finish id (`matte`, `ember`, `peach`, `sun` or `umber`). The button's accessible name SHALL include the design name and indicate that it opens in a new tab. Types without an order destination SHALL NOT link anywhere.

#### Scenario: Order Ember
- **WHEN** the user taps "Order this card" on Ember
- **THEN** a new tab opens `https://neos-vcard.vercel.app/?card=ember#cards`

#### Scenario: Screen reader
- **WHEN** a screen reader reaches the Ember order button
- **THEN** it announces the Ember design and that the link opens in a new tab

### Requirement: Responsive collection layout
The Shop tiles SHALL be laid out in a grid at every width, with no horizontal scrolling: 2 columns under 640px, 3 from 640px, 4 from 860px and 5 from 1264px. Card visuals SHALL keep real card proportions; other visuals SHALL sit in a stage of the same proportions so tiles line up. On a tile the order button SHALL read "Order" while its accessible name keeps the full "Order this card" wording.

#### Scenario: Phone
- **WHEN** Gears is shown 393px wide
- **THEN** Shop tiles are in 2 columns, several products are visible at once, and nothing scrolls sideways

#### Scenario: PC
- **WHEN** Gears is shown 1440px wide
- **THEN** Shop tiles are in 5 columns without horizontal scrolling and all tiles have equal-height visuals

## ADDED Requirements

### Requirement: Shop type filter
Above the Shop tiles, the page SHALL show filter chips: All, Cards, Tags and Keychains, in that order, with All selected on arrival. Selecting a chip SHALL show only that type's products; exactly one chip SHALL be selected at a time and its state SHALL be exposed to assistive technology. A type with no products SHALL NOT get a chip. New product types SHALL get a chip from data alone.

#### Scenario: Filter to keychains
- **WHEN** the user selects Keychains
- **THEN** only keychain tiles are shown and the Keychains chip is marked selected

#### Scenario: Back to all
- **WHEN** the user selects All
- **THEN** every product is shown again in the Shop order
