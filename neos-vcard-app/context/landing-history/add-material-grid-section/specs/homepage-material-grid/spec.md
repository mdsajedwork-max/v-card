## Purpose

Section 9 of the homepage: "Choose your material", a simple product grid of all card variants with a buy action in each card's colour.

## ADDED Requirements

### Requirement: Material grid content
Section 9 SHALL sit directly after section 8, with id `materials`, on the `white` ground inside the section frame. It SHALL show a two-tone headline ("Choose your material." then "Premium cards for premium professionals.") and one tile per card variant (five). Each tile SHALL show the card face with its finish and texture, the variant name, its material, a one-line description, the price with "one-time", a "Buy now" button and a "See specifications" link. All text SHALL be available in English and Bangla.

#### Scenario: Tile content
- **WHEN** the Umber tile is viewed
- **THEN** it shows the bamboo card face, "Umber", "Bamboo", its one-line description, the price, "Buy now" and "See specifications"

### Requirement: Card-coloured buy buttons
Each tile's "Buy now" button SHALL use its card's colour as the fill (matte black, ember orange, peach, sun yellow, umber brown) with text colour chosen for readability on that fill, and SHALL end with a chevron. The "See specifications" link SHALL link to the card showcase (`#cards`) and have no other behaviour.

#### Scenario: Ember button
- **WHEN** the Ember tile is viewed
- **THEN** its "Buy now" button is orange with dark text

### Requirement: Featured tile
The Matte Black tile SHALL be featured with a "Best seller" chip, a brand-colour edge and the design system's glow.

#### Scenario: Featured
- **WHEN** the grid is shown
- **THEN** only the Matte Black tile has the chip, orange edge and glow

### Requirement: Layout and motion
The grid SHALL show 3 tiles then a centred row of 2 on desktop, 2 columns on tablet and 1 column under 640px, with no horizontal scroll. Tiles SHALL rise in with a short stagger as the section arrives (driven by scroll position, not pinned). On fine-pointer devices without reduced motion, hovering a tile SHALL lift it with a soft shadow, tilt its card face toward the pointer with a glare and slide the button chevron. With reduced motion or without JavaScript, tiles SHALL be shown at once.

#### Scenario: Hover
- **WHEN** the pointer rests on a tile
- **THEN** the tile lifts, its card face tilts toward the pointer and the chevron slides right
