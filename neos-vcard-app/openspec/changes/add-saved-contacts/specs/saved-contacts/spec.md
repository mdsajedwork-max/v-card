## Purpose

Shows, on Home, the contacts the user saved by tapping other people's V Cards, each as their card with name, number and occupation.

## ADDED Requirements

### Requirement: Saved contacts on Home
Home SHALL show a "Saved contacts" heading with the number of saved contacts, followed by one tile per contact, ordered A to Z by name. Heading and count SHALL be available in English and Bangla.

#### Scenario: User has contacts
- **WHEN** a user with 8 saved contacts opens Home
- **THEN** Home shows "Saved contacts" with a count of 8 and 8 tiles sorted alphabetically by name

### Requirement: Contact tile content
Each tile SHALL show, at the top, the contact's V Card front face in the V Card card design (the contact's finish and material, the V Card logo, the NFC mark, and the contact's name and occupation printed on the face). Below the card, the tile body SHALL show the contact's name, phone number and occupation. The card face SHALL be decorative to assistive technology; the body text carries the information.

#### Scenario: Tile for a contact
- **WHEN** Home shows Farzana Akter, a doctor with an ember metal card and number +880 1812-345678
- **THEN** her tile shows an ember metal-textured card face with her name and "Doctor" on it, and below it "Farzana Akter", "+880 1812-345678" and "Doctor"

#### Scenario: Screen reader
- **WHEN** a screen reader moves through a tile
- **THEN** it reads the name, number and occupation once, and does not read the card face

### Requirement: Call from the tile
The phone number SHALL be a link that starts a call to that number on devices that can call. No other part of the tile SHALL be interactive in this change.

#### Scenario: Tap the number on a phone
- **WHEN** the user taps a contact's number on a phone
- **THEN** the phone's dialler opens with that number

### Requirement: Responsive grid
Tiles SHALL be laid out in 1 column under 640px, 2 columns from 640px, 3 from 860px and 4 from 1264px wide, with equal-width columns and consistent gaps. Card faces SHALL keep the real card's proportions at every width.

#### Scenario: Phone
- **WHEN** Home is shown 393px wide
- **THEN** tiles stack in a single column, each card face spanning the content width

#### Scenario: PC
- **WHEN** Home is shown 1440px wide
- **THEN** tiles are laid out in 4 columns

### Requirement: Empty state
When the user has no saved contacts, Home SHALL show "No saved contacts yet" and one sentence explaining that tapping someone's V Card and saving them adds them here, in English and Bangla.

#### Scenario: No contacts
- **WHEN** a user with no saved contacts opens Home
- **THEN** the empty message shows instead of the grid, and the count is not shown
