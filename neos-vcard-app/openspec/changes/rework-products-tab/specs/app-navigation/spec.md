## MODIFIED Requirements

### Requirement: Main destinations
The app SHALL have five main destinations, in this order: Home, Feed, QR, Gears and Insights, plus a Me page. Each SHALL have its own address, an icon and a label in English and Bangla; Gears SHALL live at `/preview/gears` with an NFC icon. Feed and Insights SHALL show a "coming soon" page until built. Me SHALL hold the language and theme switches and SHALL be reached from an avatar button at the right end of the top bar at every width; it SHALL NOT appear in the bottom bar or among the top-bar links.

#### Scenario: Open a destination
- **WHEN** the user picks Insights from the navigation
- **THEN** the Insights page opens at its own address and the browser back button returns to the previous page

#### Scenario: Language switch
- **WHEN** the user switches to Bangla on the Me page
- **THEN** every navigation label shows in Bangla, with Gears shown as "গিয়ার"

#### Scenario: Reach Me
- **WHEN** the user taps the avatar at the right of the top bar, on a phone or PC
- **THEN** the Me page opens, and the avatar is announced as "Me" and marked as the current page while there

#### Scenario: Gears
- **WHEN** the user picks Gears from the bottom bar or the PC links
- **THEN** the Gears page opens at `/preview/gears`

### Requirement: Phone bottom bar
Under 760px wide, the app SHALL show a bottom bar fixed to the bottom of the screen with Home, Feed, QR, Gears and Insights, each as an icon above its label, sharing the width equally. QR SHALL sit in the centre and be visually emphasised as the primary action (its icon in a filled brand-colour circle). Each target SHALL be at least 44px high. The bar SHALL sit above the device's home indicator safe area and page content SHALL never be hidden behind it.

#### Scenario: Phone view
- **WHEN** the app is shown 393px wide
- **THEN** a bottom bar with Home, Feed, QR, Gears and Insights is fixed at the bottom, QR in the centre in a filled brand circle, and the last line of page content can scroll fully into view above it

### Requirement: PC top-bar links
At 760px wide and up, the app SHALL NOT show the bottom bar. Home, Feed, My QR, Gears and Insights SHALL appear as text links on the right side of the top bar, followed by the Me avatar, with the logo on the left.

#### Scenario: PC view
- **WHEN** the app is shown 1440px wide
- **THEN** there is no bottom bar and the top bar shows the logo on the left and Home, Feed, My QR, Gears, Insights and the Me avatar on the right

#### Scenario: Crossing the breakpoint
- **WHEN** the viewport is resized from 700px to 800px wide
- **THEN** the bottom bar disappears and the links appear in the top bar
