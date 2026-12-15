## Purpose

Gives every profile a card face, even with no V Card gear, while keeping the real card clearly better so people want one.

## ADDED Requirements

### Requirement: Cardless is decided by added gear only
The app SHALL treat a profile as having a real card only when a card gear added in the app shows it: a card tied to that profile, or a card on Follow active while that profile is active. Tags and keychains SHALL NOT count. Nothing about orders or deliveries SHALL affect it. A profile with no such card SHALL be cardless. The app SHALL work in full for an account with no gear.

#### Scenario: One card tied to Work
- **WHEN** the user's only card is tied to Work and they look at their Photography profile
- **THEN** Photography shows the virtual card and Work shows the real card

#### Scenario: Keychain only
- **WHEN** the user's only gear is a keychain
- **THEN** every profile shows the virtual card

#### Scenario: Adding a card
- **WHEN** the user adds a card showing their default profile
- **THEN** the active profile shows the real card at once

### Requirement: Virtual card look
A cardless profile SHALL show a virtual card in place of the card face, at the same size and aspect, with the name, occupation and city where a real card prints them and the photo overlapping it the same way. It SHALL be plainer than any real card: a flat light-grey surface with a dashed outline, a one-colour muted logo, a "Virtual" tag where the NFC mark sits, no material texture, no finish choice, and no tilt, sheen, sway or X-ray. It SHALL meet text contrast on both themes.

#### Scenario: Me with no card
- **WHEN** a user with no gear opens Me
- **THEN** the virtual card is the cover, the photo overlaps it, and the layout matches a carded profile

#### Scenario: Home with no card
- **WHEN** a user with no card opens Home
- **THEN** the hero shows the virtual card without motion or X-ray

### Requirement: Get the real card, for the owner only
Under the owner's own virtual card on Home and on Me, the app SHALL show a Get the real card link that opens the Shop. Someone else's virtual card (after a bump, a scan, from Home, or in the Preview) SHALL show no sales prompt.

#### Scenario: Owner sees the prompt
- **WHEN** a cardless user opens Home
- **THEN** Get the real card shows under the virtual card and opens the Shop

#### Scenario: Strangers do not
- **WHEN** someone bumps a cardless person
- **THEN** that person's virtual card shows with no prompt

### Requirement: Empty My gears
My gears with no gear SHALL show the virtual card of the active profile, a short line saying the app works without gear, Add a gear, and Get the real card.

#### Scenario: New account
- **WHEN** a user with no gear opens Gears
- **THEN** My gears shows the virtual card, Add a gear and Get the real card

### Requirement: No shipping state
Owned gear SHALL be added or absent, with no Shipping status. Reading the code of a gear already added SHALL say it is already added; reading a new code SHALL go to set-up.

#### Scenario: No shipping chip
- **WHEN** the user opens My gears
- **THEN** no item shows a Shipping status
