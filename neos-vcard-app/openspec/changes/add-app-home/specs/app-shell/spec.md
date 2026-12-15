## Purpose

The app's top-level chrome: a top bar with the V Card logo and a hamburger menu that holds navigation and app settings.

## ADDED Requirements

### Requirement: Top bar
The app home SHALL show a top bar 72px high with a 1px hairline bottom border, the V Card logo on the left and a menu button on the right. The bar SHALL stay at the top while the page scrolls and SHALL follow the active theme. The logo SHALL link to the app home and carry an accessible name.

#### Scenario: Home loads
- **WHEN** a user opens the app home
- **THEN** the top bar shows the V Card logo on the left and a menu button on the right, with a hairline below

#### Scenario: Page scrolls
- **WHEN** the user scrolls the home page
- **THEN** the top bar stays fixed at the top of the viewport

### Requirement: Hamburger menu contents
The menu SHALL contain, in order: a Home link, a language switch with English and বাংলা, and a theme switch with Light, Dark and System. The current language and current theme choice SHALL be shown as selected. All labels SHALL be available in English and Bangla.

#### Scenario: Menu opened
- **WHEN** the user opens the menu
- **THEN** it shows Home, the language switch and the theme switch, with the current language and theme marked selected

#### Scenario: Language changed
- **WHEN** the user picks বাংলা in the menu
- **THEN** the app's text switches to Bangla and the choice is remembered on the next load

### Requirement: Menu open and close behaviour
The menu button SHALL toggle the menu and swap its icon between menu and close. The menu SHALL close on the close button, on Escape, on a tap outside the menu and top bar, and after following the Home link. Closing with the close button or Escape SHALL return focus to the menu button. The button SHALL expose its expanded state and an accessible name that says whether it opens or closes the menu.

#### Scenario: Escape closes
- **WHEN** the menu is open and the user presses Escape
- **THEN** the menu closes and focus returns to the menu button

#### Scenario: Outside tap closes
- **WHEN** the menu is open and the user taps the page outside the menu and top bar
- **THEN** the menu closes

#### Scenario: Screen reader
- **WHEN** a screen reader reaches the menu button
- **THEN** it announces "Open menu" with collapsed state, or "Close menu" with expanded state while open

### Requirement: Menu motion
The menu SHALL open by fading in and rising 6px over 200ms with the design system's ease-out curve, and close with the reverse. The menu icon swap SHALL use the same timing. With reduced motion requested, the menu SHALL open and close without animation.

#### Scenario: Menu opens
- **WHEN** the user taps the menu button
- **THEN** the menu panel fades in while moving up 6px into place over about 200ms

#### Scenario: Reduced motion
- **WHEN** the user's system requests reduced motion and they open the menu
- **THEN** the menu appears at once with no movement
