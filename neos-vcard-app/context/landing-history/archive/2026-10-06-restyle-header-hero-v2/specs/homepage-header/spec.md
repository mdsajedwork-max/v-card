## MODIFIED Requirements

### Requirement: Header content and layout
The header SHALL be a 72px bar on the `white` ground with a 1px `line` bottom border, placed inside the section frame. From left to right it SHALL hold: the "V Card" wordmark, which links to the homepage; the Products, Solutions and Resources menus; and on the right, the language toggle, "Sign in" (secondary button) and "Order a card" (primary button ending in a chevron).

#### Scenario: Desktop layout
- **WHEN** the viewport is 760px or wider
- **THEN** the wordmark, the three menu triggers, the toggle, Sign in and Order a card are all visible

#### Scenario: Primary destination
- **WHEN** the visitor activates "Order a card"
- **THEN** they are taken to the `#programs` anchor, never to a login page

### Requirement: Scroll state
The header SHALL stay fixed at the top of the viewport while scrolling, on the white ground with its `line` border at all times. It SHALL NOT gain a shadow, because shadow is reserved for floating elements.

#### Scenario: Scrolled past threshold
- **WHEN** the page scrolls 200px
- **THEN** the header stays at the top with its white ground and line border, and has no shadow

### Requirement: Mobile menu
Under 760px the header SHALL show the wordmark, the language toggle and a menu button. The menu panel SHALL list each menu's entries as grouped links, followed by Sign in and Order a card. The menu button SHALL expose its expanded state. The panel SHALL close on Escape, on link activation and on outside click, and focus SHALL return to the menu button on Escape.

#### Scenario: Open and close with keyboard
- **WHEN** a keyboard user opens the menu and presses Escape
- **THEN** the menu closes, `aria-expanded` is false, and focus is on the menu button

#### Scenario: Link selection
- **WHEN** the visitor taps a link in the open menu
- **THEN** the menu closes and the page moves to that anchor

### Requirement: Single primary per viewport
Only one orange primary button SHALL be visible at a time on mobile.

#### Scenario: Mobile hero in view
- **WHEN** the viewport is under 760px and the page loads
- **THEN** "Order a card" is not in the header bar (it is in the menu panel), and the hero primary is the only orange button

### Requirement: Interaction states
Every header control SHALL show the 2px `focus-ring` with a 2px offset, and SHALL have a touch target of at least 40px (44px for buttons). Primary buttons SHALL slide their chevron 3px right on hover, scale to 98% on press, and step their fill from `brand` to `brand-hover` to `brand-press`.

#### Scenario: Keyboard focus
- **WHEN** a keyboard user tabs through the header
- **THEN** focus moves in visual order and each control shows the focus ring

## ADDED Requirements

### Requirement: Hover menus
Each of Products, Solutions and Resources SHALL open a 340px menu panel on hover or keyboard focus. The panel SHALL use `surface-card`, `radius-md` and `shadow-float`, and SHALL fade in while rising 6px. Each row SHALL hold a 40px icon tile, a title and a one-line description, and rows SHALL wash with `brand-tint` on hover. The trigger's arrow SHALL turn over while the menu is open. Triggers SHALL expose `aria-expanded`, and Escape SHALL close an open menu and return focus to its trigger.

#### Scenario: Pointer hover
- **WHEN** the pointer rests on "Products"
- **THEN** its panel appears within 200ms and the trigger arrow rotates 180 degrees

#### Scenario: Keyboard
- **WHEN** a keyboard user focuses "Solutions" and presses Enter, then Escape
- **THEN** the panel opens with its rows reachable by Tab, then closes with focus back on "Solutions"

### Requirement: Floating section bar
Directly below the header, a 56px section bar SHALL float inside the frame on `surface-card` with `radius-md` and `shadow-float`. It SHALL stick under the header while the page scrolls. It SHALL hold tabs (Overview, Programs, Build your card, Why V Card, Stories) linking to their section anchors. A single `brand-tint` thumb SHALL slide to the hovered or current tab, and the current tab text SHALL be `brand-ink` with `aria-current`. On narrow screens the tabs SHALL scroll horizontally without a page-level horizontal scroll.

#### Scenario: Hover thumb
- **WHEN** the pointer moves from "Overview" to "Stories"
- **THEN** one thumb slides between them over 360ms instead of each tab fading

#### Scenario: Sticky
- **WHEN** the page scrolls past the hero
- **THEN** the section bar stays visible directly under the header

#### Scenario: 360px viewport
- **WHEN** the viewport is 360px wide
- **THEN** the tabs scroll sideways inside the bar and the page does not scroll horizontally

## REMOVED Requirements

### Requirement: Cart indicator
**Reason**: The V Card design system has no cart in its navigation; "Order a card" is the header action.
**Migration**: None. Cart UI will be specified with the future checkout pages.
