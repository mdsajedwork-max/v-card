## ADDED Requirements

### Requirement: Phone mode below 760px
When the browser viewport is narrower than 760px, the root page SHALL show only the project from `/preview`, filling the viewport, with no toolbar, breakpoint ruler, canvas background, resize handles or left panel. The project SHALL see the browser's real viewport size, unscaled. The page SHALL switch between phone mode and the full simulator live when the viewport crosses 760px. At 760px and wider the simulator SHALL behave as before.

#### Scenario: Opening the root page on a phone
- **WHEN** the user opens `/` in a 393px-wide phone browser
- **THEN** only the project is shown, filling the screen at 393px wide and 100% scale, with no simulator chrome

#### Scenario: Window crosses the breakpoint
- **WHEN** a desktop window showing the simulator is narrowed below 760px
- **THEN** the page switches to phone mode without a reload, and widening it again past 760px restores the simulator

### Requirement: Project stays above the bottom safe area
In phone mode the project's frame SHALL end above the device's bottom safe area (home indicator), so the project's bottom navigation is not covered.

#### Scenario: iPhone with a home indicator
- **WHEN** the root page is opened in phone mode on an iPhone with a home indicator
- **THEN** the project's bottom navigation sits fully above the home indicator

### Requirement: Floating panel button
In phone mode a round, translucent button SHALL float over the project, visible at all times, on the left edge, with an accessible name and its expanded state exposed. Activating it SHALL open the panel drawer. The button SHALL be at least 44 by 44px and SHALL NOT cover the project's top bar or bottom navigation.

#### Scenario: Open the drawer
- **WHEN** the user taps the floating button in phone mode
- **THEN** the panel drawer opens

#### Scenario: Project stays usable
- **WHEN** phone mode is shown and the drawer is closed
- **THEN** the project's top bar and bottom navigation are fully visible and can be tapped

### Requirement: Panel drawer
In phone mode the panel SHALL open as a drawer from the left edge, over the project, with a dimmed backdrop behind it. It SHALL offer Simulate bump and Reload preview, and SHALL NOT offer device presets, size inputs, rotate or zoom. The drawer SHALL close when the backdrop is tapped, when Escape is pressed, and after Simulate bump or Reload preview is activated. While it is open, the project behind it SHALL NOT receive input; when it closes, focus SHALL return to the floating button. The slide motion SHALL be removed under `prefers-reduced-motion: reduce`. The drawer SHALL start closed on every load.

#### Scenario: Simulate a bump from the drawer
- **WHEN** the user opens the drawer and taps Simulate bump
- **THEN** the drawer closes and the project shows its bump response

#### Scenario: Dismiss the drawer
- **WHEN** the drawer is open and the user taps the dimmed backdrop
- **THEN** the drawer closes and the project is usable again

#### Scenario: Reload from the drawer
- **WHEN** the user taps Reload preview in the drawer
- **THEN** the drawer closes and only the project reloads

### Requirement: Inspector and saved settings in phone mode
In phone mode the inspector SHALL be inactive, so taps reach the project. Entering or leaving phone mode SHALL NOT change the saved simulator settings (size, zoom, panel collapsed, inspector on or off), so the desktop simulator restores them unchanged.

#### Scenario: Inspector was on
- **WHEN** the saved settings have the inspector on and the root page opens in phone mode
- **THEN** taps on the project act normally, and the inspector is still on when the page is next shown at 760px or wider
