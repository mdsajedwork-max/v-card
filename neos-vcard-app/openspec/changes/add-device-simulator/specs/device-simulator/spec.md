## Purpose

The app's root page is a device simulator. It renders the project live at a chosen viewport size so its responsiveness can be checked, using chrome built on the V Card design system.

## ADDED Requirements

### Requirement: Root page is the simulator
The app root SHALL show the simulator: a left panel, a toolbar and a canvas. The canvas SHALL show the project from the `/preview` route in a frame. The `/preview` route SHALL also work when opened directly at full size.

#### Scenario: Opening the app
- **WHEN** the user opens `/`
- **THEN** the panel, the toolbar and a canvas containing the `/preview` page are shown

#### Scenario: Opening the project directly
- **WHEN** the user opens `/preview`
- **THEN** the project renders full size with no simulator chrome

### Requirement: Preview responds to the simulated viewport
The frame SHALL give the project a viewport equal to the chosen width and height, so that the project's width-based media queries and breakpoints respond to the simulated size and not to the browser window.

#### Scenario: Phone width triggers mobile layout
- **WHEN** the frame is 360px wide in a browser window wider than 1264px
- **THEN** the project renders its below-640px layout

### Requirement: Device presets
The panel SHALL offer these presets in a single dropdown, each option showing its name and size, with the selected device's type icon beside the dropdown: Phone 1 (360 x 800), iPhone 15 (393 x 852), iPad (820 x 1180), Galaxy Tab S9 (800 x 1280), MacBook Air M1 (1440 x 900) and MacBook Air M2 (1470 x 956). Sizes are CSS viewport pixels, portrait for phones and tablets. Choosing a preset SHALL set the frame to its size and show it as selected. When the size matches no preset, the dropdown SHALL show "Custom size".

#### Scenario: Choose a preset
- **WHEN** the user chooses "iPad"
- **THEN** the frame becomes 820 wide and 1180 high, and the dropdown shows "iPad"

#### Scenario: Size diverges from the preset
- **WHEN** the user changes the width to 400 after choosing "Phone 1"
- **THEN** the dropdown shows "Custom size"

### Requirement: Custom size
The panel SHALL have numeric width and height inputs in CSS pixels. Each value SHALL be clamped to 320 through 2560. The frame SHALL follow the inputs, and the inputs SHALL follow any other size change (preset, rotate, drag).

#### Scenario: Enter a custom size
- **WHEN** the user enters width 1024 and height 700
- **THEN** the frame is 1024 x 700

#### Scenario: Out-of-range value
- **WHEN** the user enters width 100
- **THEN** the width is set to 320

### Requirement: Rotate
A rotate control SHALL swap the frame's width and height.

#### Scenario: Rotate the phone
- **WHEN** the frame is 360 x 800 and the user activates rotate
- **THEN** the frame becomes 800 x 360

### Requirement: Zoom
The simulator SHALL offer two zoom modes. In Fit, the frame SHALL scale down to fit the canvas and never scale above 100%. In 100%, the frame SHALL render at actual size and the canvas SHALL scroll when the frame is larger. Zoom SHALL NOT change the viewport the project sees. The toolbar SHALL show the current scale as a percentage.

#### Scenario: Large frame in Fit
- **WHEN** the frame is 2560 wide, the canvas is narrower, and zoom is Fit
- **THEN** the whole frame is visible, scaled below 100%, and the project still renders its 2560px layout

#### Scenario: Small frame in Fit
- **WHEN** the frame is 360 x 800 and fits the canvas
- **THEN** the frame is shown at 100%

### Requirement: Drag to resize with breakpoint snapping
The frame SHALL have handles on its right edge, bottom edge and bottom-right corner to resize it by dragging. While dragging, the width SHALL snap to 640, 760, 860 or 1264 when it comes within 8 CSS pixels of one of them. Drag distances SHALL be measured in frame pixels at the current zoom.

#### Scenario: Snap near a breakpoint
- **WHEN** the user drags the right edge to a width of 765
- **THEN** the width becomes 760

### Requirement: Size readout and breakpoint ruler
The toolbar SHALL show the frame's width x height and the name of the active breakpoint range: base (below 640), sm (640), nav (760), md (860) or frame (1264 and above). A ruler along the canvas SHALL mark 640, 760, 860 and 1264 at the current zoom, and SHALL highlight the range the current width falls in.

#### Scenario: Readout at tablet width
- **WHEN** the frame is 800 x 1024
- **THEN** the toolbar reads "800 x 1024" and "nav"

### Requirement: Collapsible panel
The toolbar SHALL have a control that collapses and expands the panel. When collapsed, the canvas SHALL take the freed width. On a window narrower than 860px, the panel SHALL start collapsed.

#### Scenario: Collapse the panel
- **WHEN** the user collapses the panel
- **THEN** the panel is hidden, the canvas widens, and in Fit the frame rescales to the new space

### Requirement: Settings are remembered
The simulator SHALL remember the width, height, zoom mode and panel state on this device and restore them on the next visit. If stored settings are missing or unreadable, the simulator SHALL start at Phone 1, Fit, panel expanded (or collapsed under 860px).

#### Scenario: Return visit
- **WHEN** the user sets 1024 x 700 and 100%, then reloads
- **THEN** the simulator opens at 1024 x 700 and 100%

#### Scenario: Storage unavailable
- **WHEN** storage access throws
- **THEN** the simulator opens with the defaults and still works

### Requirement: Design system and accessibility
The simulator chrome SHALL use only the app's design tokens and utilities (no hard-coded colours). Orange SHALL be used only for the active state. Every control SHALL be reachable and operable by keyboard with a visible focus ring, SHALL have an accessible name, and SHALL meet 4.5:1 text contrast. The preview frame SHALL have a title. All chrome text SHALL come from the en and bn string tables.

#### Scenario: Keyboard use
- **WHEN** the user tabs through the panel and toolbar
- **THEN** every control receives a visible focus ring and can be activated with the keyboard
