## Purpose

The sticky site header that orients the visitor, switches language, shows the cart and offers the primary path to the shop on every viewport.

## ADDED Requirements

### Requirement: Header content and layout
The header SHALL be a 72px bar on the on-black ground that stays fixed at the top while scrolling. From left to right it SHALL hold: the wordmark, which links to the homepage; five links (Cards, Features, CV Builder, Network, Pricing); the language toggle; a cart button showing a count; and the primary button "Get the card".

#### Scenario: Desktop layout
- **WHEN** the viewport is 760px or wider
- **THEN** all five links appear inline, and the wordmark, toggle, cart and primary button are visible

#### Scenario: Primary destination
- **WHEN** the visitor activates "Get the card"
- **THEN** they are taken to the cards and pricing anchor (`#cards`), never to a login page

### Requirement: Scroll state
At rest the header SHALL be flat. After the page scrolls more than 8px, it SHALL show a hairline bottom border and a small shadow, and SHALL remove them on returning to the top.

#### Scenario: Scrolled past threshold
- **WHEN** the page scrolls down 9px
- **THEN** the hairline border and shadow appear with a 220ms transition

### Requirement: Mobile menu
Under 760px the header SHALL show the wordmark, the language toggle, the cart and a menu button. The menu SHALL hold the five links and the primary button. The menu button SHALL expose its expanded state. The menu SHALL close on Escape, on link activation and on outside click, and focus SHALL return to the menu button.

#### Scenario: Open and close with keyboard
- **WHEN** a keyboard user opens the menu and presses Escape
- **THEN** the menu closes, `aria-expanded` is false, and focus is on the menu button

#### Scenario: Link selection
- **WHEN** the visitor taps a link in the open menu
- **THEN** the menu closes and the page moves to that anchor

### Requirement: Cart indicator
The cart button SHALL show an item count and an accessible label that includes the count. The count is visual only in this change and starts at 0. When the count changes it SHALL briefly scale up and settle.

#### Scenario: Screen reader label
- **WHEN** a screen reader focuses the cart button
- **THEN** it announces "Cart, 0 items" (or the Bangla equivalent)

### Requirement: Single primary per viewport
The header primary button and the hero primary button SHALL NOT both show as orange primaries in the same viewport on mobile.

#### Scenario: Mobile hero in view
- **WHEN** the viewport is under 760px and the hero is visible
- **THEN** "Get the card" is not shown in the header bar; it stays available in the menu

### Requirement: Interaction states
Nav links SHALL show an orange underline that scales in from the left on hover and focus. Every header control SHALL have a visible 2px focus ring with a 2px offset, and a touch target of at least 40px (44px for the primary).

#### Scenario: Keyboard focus
- **WHEN** a keyboard user tabs through the header
- **THEN** focus moves in visual order and each control shows the focus ring
