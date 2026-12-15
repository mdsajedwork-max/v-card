## Purpose

A reusable starter project: copy it, build a new project at `/preview`, and get a device simulator and design inspector around it that carry no design system or content of their own into the project.

## ADDED Requirements

### Requirement: Standalone project
The starter SHALL be a standalone SvelteKit project in its own folder and git repository, with no files, imports or references to the V Card projects. `npm install`, `npm run check` and `npm run build` SHALL succeed in a fresh copy.

#### Scenario: Fresh copy builds
- **WHEN** the folder is copied, `npm install` is run, and then `npm run check` and `npm run build`
- **THEN** both commands finish with no errors

### Requirement: No V Card content
The starter SHALL contain no V Card names, copy, Bangla strings, brand references, landing-page context, OpenSpec history, or V Card fonts. A case-insensitive search for "vcard", "v card", "neos", "anek" and "vc-" across the project (excluding `node_modules`) SHALL find nothing.

#### Scenario: Search finds nothing
- **WHEN** the project is searched for those terms
- **THEN** there are no matches

### Requirement: Blank preview
`/preview` SHALL render the single word "Preview" as unstyled text, with no simulator styles, no fonts, and no tokens applied. The project's stylesheet SHALL contain only the Tailwind import, ready for a new design system.

#### Scenario: Open the preview
- **WHEN** `/preview` is opened directly
- **THEN** the page shows "Preview" in the browser's default Tailwind base styles, and none of the simulator's colours or fonts

### Requirement: Style isolation
The simulator's tokens, fonts and component styles SHALL load only on the simulator page. The project's styles SHALL load only on `/preview`. Neither stylesheet SHALL contain utilities generated from the other side's source files.

#### Scenario: Project defines a clashing token
- **WHEN** the project's stylesheet defines `--ink: red`
- **THEN** the simulator chrome is unchanged, and the inspector reports red for project elements that use `--ink`

### Requirement: Simulator preserved
The simulator SHALL keep the current look and behaviour: the left panel with the device dropdown (Phone 1 360 x 800, iPhone 15 393 x 852, iPad 820 x 1180, Galaxy Tab S9 800 x 1280, MacBook Air M1 1440 x 900, MacBook Air M2 1470 x 956, and "Custom size"), width and height inputs (320 to 2560), rotate, and a collapsible panel; the toolbar with the size and breakpoint readout, Fit and 100% zoom and the Inspect toggle; the canvas with the sticky ruler, the centred frame and drag handles with breakpoint snapping; and saved settings. The look SHALL keep the same colours, hairlines, radii, font and layout as now.

#### Scenario: Same controls
- **WHEN** the starter's simulator is opened
- **THEN** every control listed above is present and behaves as it does in the V Card app

### Requirement: Inspector preserved
The inspector SHALL keep its current behaviour: hover outline, selection with margin and padding shading, distance measurement, keyboard navigation, the right-hand panel (Element title with the breadcrumb, Code with Show code and the CSS, Tailwind and Flutter tabs, Box, Layout, Typography, Colour, Appearance, Classes, simulation note), click-to-copy, Copy CSS and live updates. The type-utility chip and its Tailwind shortcut SHALL be removed, because they are V Card specific.

#### Scenario: Inspect the blank preview
- **WHEN** Inspect is on and the user selects the "Preview" text
- **THEN** the panel shows its real values, and Typography shows no type-utility chip

### Requirement: Runtime token discovery
The inspector SHALL find design tokens by reading the custom properties declared in the preview document's same-origin stylesheets, in rules whose selector targets `:root`, `:host` or a `[data-*]` attribute. A colour or radius value SHALL be matched against those properties as resolved on the selected element. The matching utility SHALL be shown only when the property follows Tailwind's theme naming (`--color-X` gives `text-X`, `bg-X` or `border-X`; `--radius-X` gives `rounded-X`). With no tokens defined, values SHALL show without the "no token" mark.

#### Scenario: Project adds a Tailwind theme colour
- **WHEN** the project's stylesheet defines `--color-primary: #0055ff` in `@theme` and an element uses `bg-primary`
- **THEN** the inspector shows `--color-primary` and `bg-primary` beside `#0055ff`

#### Scenario: No tokens yet
- **WHEN** the project defines no custom properties
- **THEN** colours show only their hex values, with no "no token" mark

### Requirement: Spacing scale from the project
Tailwind code output SHALL use the preview's `--spacing` value as the scale step when it is defined, and 4px when it is not.

#### Scenario: Custom spacing step
- **WHEN** the project sets `--spacing: 8px` and an element has 24px padding
- **THEN** the Tailwind code contains `p-3`

### Requirement: Configurable breakpoints
The breakpoints used by the ruler, the readout and drag snapping SHALL come from one constant, defaulting to 640 (sm), 768 (md), 1024 (lg), 1280 (xl) and 1536 (2xl), with "base" below the first.

#### Scenario: Default readout
- **WHEN** the frame is 800 wide
- **THEN** the toolbar reads "md"

### Requirement: Neutral storage and text
Saved settings SHALL use `sim-`-prefixed storage keys. All interface text SHALL be English, held in one strings module.

#### Scenario: Storage keys
- **WHEN** settings are saved
- **THEN** only keys starting with `sim-` are written

### Requirement: Starter guide
The project SHALL include a README that explains how to start a new project from a copy (copy, rename in `package.json`, `npm install`, `npm run dev`, build inside `src/routes/preview` and `src/app.css`), what is simulator code (do not edit for project work), and how to change presets and breakpoints. It SHALL include a neutral CLAUDE.md and an OpenSpec setup with no changes or specs.

#### Scenario: Follow the README
- **WHEN** a developer follows the README on a fresh copy
- **THEN** they reach a running simulator showing `/preview` without other steps
