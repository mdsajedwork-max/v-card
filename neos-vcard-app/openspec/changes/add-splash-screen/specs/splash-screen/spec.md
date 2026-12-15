## Purpose

Shows a short, branded splash when the V Card app loads: the V Card logo draws itself in line art, fills in, and gives way to the app.

## ADDED Requirements

### Requirement: Splash covers the app on load
When the app page loads with JavaScript available and reduced motion not requested, the system SHALL show a full-viewport splash on the current theme's ground (white with black line art on the light theme, black with white line art on the dark theme) above all app content, with the V Card logo centred. The splash SHALL appear only on the app page, not on the simulator shell.

#### Scenario: App loads
- **WHEN** a user opens the app page
- **THEN** a full-viewport splash in the current theme with the centred V Card logo covers the app before any app content is visible

#### Scenario: Simulator shell
- **WHEN** a user opens the simulator shell page
- **THEN** the shell itself shows no splash, and the splash plays only inside the device frame that loads the app page

### Requirement: Logo draws in line art, then fills
The splash SHALL draw each logo shape as a single thin outline in that shape's final colour, in the order: V strokes, then the letters C, A, R, D left to right, with consecutive shapes overlapping in time. The small NEOS marks SHALL fade in rather than be traced. The outlines SHALL then crossfade to the solid-filled logo. Outline width SHALL stay constant regardless of logo size, and no beam, glow or other effect SHALL lead the lines.

#### Scenario: Drawing sequence
- **WHEN** the splash plays
- **THEN** the V outline starts drawing first, each of C, A, R, D starts after the previous one and before it finishes, and the NEOS marks fade in after the letters

#### Scenario: Fill
- **WHEN** all outlines have finished drawing
- **THEN** the solid logo fades in while the outlines fade out, ending with only the filled logo visible

### Requirement: Splash timing and exit
The full sequence SHALL complete in about 2.5 seconds: draw, fill, a short hold, then the splash fades out with a slight scale-down to reveal the app. Once finished, the splash SHALL be removed so it does not block input or appear to assistive technology. The page SHALL NOT scroll while the splash is shown.

#### Scenario: Natural end
- **WHEN** the sequence completes without user input
- **THEN** the splash is gone within about 2.5 seconds of load and the app is fully interactive

### Requirement: Splash is skippable
Any pointer down, key press, wheel or touch input during the splash SHALL end it immediately, revealing the app.

#### Scenario: User taps during splash
- **WHEN** the user taps or presses a key while the logo is drawing
- **THEN** the splash disappears at once and the app is interactive

### Requirement: Splash respects accessibility and failure modes
The splash SHALL NOT be shown when the user prefers reduced motion or when JavaScript is unavailable. The splash SHALL be hidden from assistive technology. If the splash script fails to run, the splash SHALL remove itself within about 4 seconds.

#### Scenario: Reduced motion
- **WHEN** the user's system requests reduced motion
- **THEN** the app shows immediately with no splash

#### Scenario: No JavaScript
- **WHEN** JavaScript is disabled
- **THEN** the app content shows with no splash

#### Scenario: Script never runs
- **WHEN** the splash markup renders but its animation script does not run
- **THEN** the splash fades away on its own within about 4 seconds
