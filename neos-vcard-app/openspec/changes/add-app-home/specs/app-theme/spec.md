## Purpose

App-wide light and dark theme built on the V Card design system's white and black token sets, following the device by default with a remembered manual override.

## ADDED Requirements

### Requirement: Theme follows the device by default
With no saved choice, the app SHALL use the light theme (white ground tokens) when the device prefers light and the dark theme (black ground tokens) when it prefers dark. While on System, the app SHALL switch live when the device setting changes.

#### Scenario: Device in dark mode
- **WHEN** a first-time user opens the app on a device set to dark mode
- **THEN** the app renders with the black ground and its tokens

#### Scenario: Device setting changes while open
- **WHEN** the theme choice is System and the user switches the device from light to dark
- **THEN** the app switches to the dark theme without a reload

### Requirement: Manual theme override is remembered
Choosing Light or Dark in the menu SHALL apply that theme at once across the whole app and SHALL be remembered on the device for later loads. Choosing System SHALL clear the override and follow the device again.

#### Scenario: User picks Dark
- **WHEN** the user picks Dark on a device set to light mode and reloads the app
- **THEN** the app loads in the dark theme

#### Scenario: User picks System
- **WHEN** the user had picked Dark and then picks System on a device set to light mode
- **THEN** the app switches to the light theme and later loads follow the device

### Requirement: No flash of the wrong theme
The correct theme SHALL be applied before the app first paints, so a user with a saved or device dark theme never sees a light frame on load. If saved preferences cannot be read, the app SHALL fall back to following the device.

#### Scenario: Dark user reloads
- **WHEN** a user whose effective theme is dark reloads the app
- **THEN** the first painted frame already uses the dark ground

#### Scenario: Storage blocked
- **WHEN** the browser blocks site storage
- **THEN** the app follows the device theme and the theme switch still works for the current visit

### Requirement: Theme change is smooth and scoped
Switching theme SHALL ease background, text and line colours over the design system's slow duration (360ms) rather than snapping, and SHALL be instant with reduced motion. The theme SHALL apply to the app only; the simulator shell and the splash keep their own fixed grounds.

#### Scenario: Switching theme
- **WHEN** the user switches from Light to Dark
- **THEN** the ground, text and hairlines ease to the dark values over about 360ms

#### Scenario: Simulator shell
- **WHEN** the app inside the simulator is in the dark theme
- **THEN** the simulator's own panel and toolbar stay on their white ground
