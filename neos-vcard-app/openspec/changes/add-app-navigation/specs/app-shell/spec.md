## MODIFIED Requirements

### Requirement: Top bar
Every app page SHALL show a top bar 72px high with a 1px hairline bottom border and the V Card logo on the left. Under 760px the bar SHALL show the logo only; at 760px and up it SHALL also show the main destination links. The bar SHALL stay at the top while the page scrolls and SHALL follow the active theme. The logo SHALL link to the app home and carry an accessible name. The bar SHALL NOT have a menu button.

#### Scenario: Home loads on a phone
- **WHEN** a user opens the app home 393px wide
- **THEN** the top bar shows only the V Card logo on the left, with a hairline below and no menu button

#### Scenario: Page scrolls
- **WHEN** the user scrolls the home page
- **THEN** the top bar stays fixed at the top of the viewport

## REMOVED Requirements

### Requirement: Hamburger menu contents
**Reason**: Main navigation moves to the bottom bar (phone) and top-bar links (PC); language and theme move to the Me page.
**Migration**: Home is a destination in both bars; language and theme switches are on the Me page.

### Requirement: Menu open and close behaviour
**Reason**: The hamburger menu no longer exists.
**Migration**: None needed; destinations are always visible.

### Requirement: Menu motion
**Reason**: The hamburger menu no longer exists.
**Migration**: Navigation colour changes follow the Active destination requirement in `app-navigation`.
