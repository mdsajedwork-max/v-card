## Purpose

The app's main navigation: five destinations reached from a bottom bar on phones and from the top bar on larger screens.

## ADDED Requirements

### Requirement: Main destinations
The app SHALL have five main destinations, in this order: Home, Feed, Card, Insights and Me. Each SHALL have its own address, an icon and a label in English and Bangla. Feed, Card and Insights SHALL show a "coming soon" page until built. Me SHALL hold the language and theme switches.

#### Scenario: Open a destination
- **WHEN** the user picks Insights from the navigation
- **THEN** the Insights page opens at its own address and the browser back button returns to the previous page

#### Scenario: Language switch
- **WHEN** the user switches to Bangla on the Me page
- **THEN** every navigation label shows in Bangla

### Requirement: Phone bottom bar
Under 760px wide, the app SHALL show a bottom bar fixed to the bottom of the screen with all five destinations, each as an icon above its label, sharing the width equally. Each target SHALL be at least 44px high. The bar SHALL sit above the device's home indicator safe area and page content SHALL never be hidden behind it.

#### Scenario: Phone view
- **WHEN** the app is shown 393px wide
- **THEN** a bottom bar with Home, Feed, Card, Insights and Me is fixed at the bottom and the last line of page content can scroll fully into view above it

### Requirement: PC top-bar links
At 760px wide and up, the app SHALL NOT show the bottom bar. The five destinations SHALL appear as text links on the right side of the top bar, with the logo on the left.

#### Scenario: PC view
- **WHEN** the app is shown 1440px wide
- **THEN** there is no bottom bar and the top bar shows the logo on the left and Home, Feed, Card, Insights and Me on the right

#### Scenario: Crossing the breakpoint
- **WHEN** the viewport is resized from 700px to 800px wide
- **THEN** the bottom bar disappears and the links appear in the top bar

### Requirement: Active destination
The current destination SHALL be marked in both bars with the brand ink colour and exposed to assistive technology as the current page. Other destinations SHALL use muted ink and turn to full ink on hover. The colour change SHALL ease over 200ms, and be instant with reduced motion.

#### Scenario: On the Card page
- **WHEN** the user is on the Card page
- **THEN** Card is shown in brand ink in whichever bar is visible and a screen reader announces it as the current page
