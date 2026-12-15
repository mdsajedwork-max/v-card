## Purpose

Lets developers inspect, measure and copy the real CSS values of any element rendered in the simulator preview, in a right-hand panel modelled on Figma Dev Mode, with values mapped to V Card design tokens.

## ADDED Requirements

### Requirement: Inspect mode
The simulator toolbar SHALL have an Inspect toggle. When inspect mode is on, a right-hand inspector panel SHALL be shown beside the canvas, and pointer clicks inside the preview SHALL select elements instead of activating them (links do not navigate, buttons do not fire). When it is off, the panel and all overlays SHALL be hidden and the preview SHALL behave normally. The on/off state SHALL be remembered with the other simulator settings.

#### Scenario: Turn inspect on
- **WHEN** the user turns Inspect on
- **THEN** the inspector panel opens on the right, the canvas narrows, and in Fit the frame rescales

#### Scenario: Click a link while inspecting
- **WHEN** inspect mode is on and the user clicks a link in the preview
- **THEN** the link is selected and the preview does not navigate

#### Scenario: Turn inspect off
- **WHEN** the user turns Inspect off
- **THEN** the panel and overlays disappear and clicks in the preview work normally

### Requirement: Real values
All sizes, distances and lengths SHALL be reported in CSS px as the preview lays them out at the simulated viewport. They SHALL be independent of the simulator zoom and of the host screen's pixel density, so they equal the values a real device with that viewport receives. Values SHALL be rounded to at most two decimal places.

#### Scenario: Zoom does not change values
- **WHEN** an element with 24px padding is selected at Fit 50% and then at 100%
- **THEN** the padding reads 24 in both cases

### Requirement: Hover outline
In inspect mode, the element under the pointer SHALL be outlined on the preview with a label showing its tag and width x height.

#### Scenario: Hover a heading
- **WHEN** the pointer is over an h1 that is 320 x 80
- **THEN** the h1 is outlined and labelled "h1 320 x 80"

### Requirement: Selection
Clicking an element in inspect mode SHALL select it. The selected element SHALL be outlined, and its margin and padding areas SHALL be shaded on the preview. The panel SHALL show the selected element. Clicking empty canvas outside the frame, or pressing Esc, SHALL clear the selection. If the selected element leaves the document, the selection SHALL clear.

#### Scenario: Select an element
- **WHEN** the user clicks a paragraph
- **THEN** it is outlined, its padding and margin are shaded, and the panel shows its values

#### Scenario: Clear with Esc
- **WHEN** an element is selected and the user presses Esc
- **THEN** the selection clears and the panel shows a prompt to select an element

### Requirement: Distance measurement
With an element selected, hovering another element SHALL show the distances between them as lines with px labels. When the two do not overlap on an axis, the gap on that axis SHALL be shown. When one contains the other, the distances from each inner edge to the matching outer edge SHALL be shown.

#### Scenario: Gap between siblings
- **WHEN** a heading is selected and the pointer is over the paragraph 16px below it
- **THEN** a vertical line between them is labelled "16"

#### Scenario: Element inside its parent
- **WHEN** a button is selected and the pointer is over its containing card
- **THEN** four lines show the distances from the button's top, right, bottom and left edges to the card's edges

### Requirement: Inspector panel content
For the selected element, the panel SHALL show:
- Element: tag, id and classes, plus a breadcrumb of ancestors up to `body`. Each ancestor can be selected.
- Size: width and height.
- Box model: margin, border width and padding for each side around the content size, as a nested-box diagram.
- Layout: display. For flex and grid: direction, wrap, gap (row and column), justify and align.
- Typography: font family, weight, size, line height, letter spacing, text align and transform, and the type utility (display-xl, heading-lg, heading-sm, body-lg, body-sm, label, caption) on the element or its nearest ancestor that has one.
- Colour: text colour, background colour and border colour, each with a swatch and a hex value (with alpha when not opaque). Transparent values are omitted.
- Appearance: border radius, box shadow and opacity, shown only when not default.
- Classes: the element's full class list.

#### Scenario: Flex container
- **WHEN** the user selects a flex column with a 16px gap
- **THEN** the Layout section shows "flex", "column" and gap "16"

#### Scenario: Select an ancestor from the breadcrumb
- **WHEN** the user activates "section" in the breadcrumb
- **THEN** that section becomes the selection

### Requirement: Token matching
Where a value equals a design token as resolved on the selected element, the panel SHALL show the token's custom property name and the matching utility class next to the raw value. This covers colours (for example `--brand-ink`, `text-brand-ink`) and radii (for example `--radius-sm`, `rounded-sm`). Colour and radius values that match no token SHALL be marked "no token". Matching SHALL use the token values that apply to that element's ground, so a black section resolves to the black theme's values.

#### Scenario: Colour on a black section
- **WHEN** the selected text sits in a `data-theme="black"` section and its colour is #ffffff
- **THEN** the panel shows `--ink` and `text-ink`

#### Scenario: Hard-coded colour
- **WHEN** an element's background is #123456 and no token has that value
- **THEN** the panel shows #123456 marked "no token"

### Requirement: Copy
Activating any single value in the panel SHALL copy it to the clipboard: the raw value, a token name or a utility class, whichever is activated. Each section (box model, layout, typography, colour, appearance) SHALL have a "Copy CSS" control that copies that section's non-default declarations as CSS. The class list SHALL copy as one string. Each copy SHALL be confirmed with a short visible and screen-reader-announced message.

#### Scenario: Copy a value
- **WHEN** the user activates the font size "36px"
- **THEN** "36px" is on the clipboard and "Copied" is announced

#### Scenario: Copy a section as CSS
- **WHEN** the user activates "Copy CSS" in Typography
- **THEN** the clipboard holds declarations such as `font-size: 36px; line-height: 40px; font-weight: 300;`

### Requirement: Code export
The panel SHALL have a Code section, right after Element. The code SHALL stay hidden until the user activates a "Show code" control, and SHALL then stay shown for later selections until hidden again. Once shown, it shows the selected element's styling as code in one of three formats chosen with a control: CSS, Tailwind or Flutter. The chosen format SHALL be remembered on this device. A copy control SHALL copy the shown code. All values SHALL be the real CSS px values (Flutter logical pixels equal CSS px). Where a colour or radius matches a design token, the code SHALL use it: CSS as `var(--token, raw)`, Tailwind as the token utility (for example `text-brand-ink`, `rounded-sm`) and Flutter as the raw colour with the token name in a comment. Tailwind SHALL use the 4px spacing scale where a value is a multiple of 4 and arbitrary values otherwise, and SHALL use the element's type utility in place of separate size, line height, weight and tracking classes when one applies. Flutter SHALL produce a `Container` with size, margin, padding and decoration; its child SHALL be a `Row` or `Column` (with alignment and spacing) for flex elements and otherwise a `Text` with a `TextStyle`; an opacity below 1 SHALL wrap it in `Opacity`.

#### Scenario: Tailwind for a padded card
- **WHEN** the selected element has 24px padding, a `--surface-card` background and a 16px radius
- **THEN** the Tailwind code contains `p-6`, `bg-surface-card` and `rounded-lg`

#### Scenario: Flutter for a heading
- **WHEN** the selected element is a 36px/40px weight 300 heading
- **THEN** the Flutter code contains `Text(` with `fontSize: 36`, `fontWeight: FontWeight.w300` and `height: 1.11`

#### Scenario: Hidden until asked
- **WHEN** the user selects an element
- **THEN** the Code section shows only a "Show code" control, and no code

#### Scenario: Format is remembered
- **WHEN** the user picks Flutter and later selects another element or reloads
- **THEN** the Code section still shows Flutter

### Requirement: Live values
Overlays and panel values SHALL stay correct while the frame is resized, the zoom changes, the preview scrolls (the page or any inner scroller), or the selected element's size changes.

#### Scenario: Resize across a breakpoint
- **WHEN** a `display-xl` heading is selected and the frame is dragged from 600 to 700 wide
- **THEN** the font size in the panel changes from 36 to 56 without reselecting

### Requirement: Keyboard navigation
In inspect mode with a selection, and while focus is not in a text field: ArrowUp SHALL select the parent, ArrowDown the first child element, and ArrowLeft and ArrowRight the previous and next sibling elements. Esc SHALL clear the selection. All panel controls SHALL be keyboard operable with a visible focus ring.

#### Scenario: Move to parent
- **WHEN** a span is selected and the user presses ArrowUp
- **THEN** the span's parent element is selected

### Requirement: Simulation note
The panel SHALL state that values are CSS px and match a real device of the simulated size, and SHALL list what the simulator does not reproduce: hover capability, mobile browser toolbars reducing the visible height, device pixel ratio for image selection, and safe-area insets.

#### Scenario: Note is visible
- **WHEN** the inspector panel is open
- **THEN** the note is present in the panel

### Requirement: Read-only and on-system
The inspector SHALL NOT change the preview's DOM, styles or layout. Overlays SHALL be drawn by the simulator over the frame, not inside the preview. The panel and overlays SHALL use only design tokens, and all text SHALL come from the en and bn string tables.

#### Scenario: Preview untouched
- **WHEN** an element is inspected
- **THEN** the preview document contains no elements, attributes or styles added by the inspector
