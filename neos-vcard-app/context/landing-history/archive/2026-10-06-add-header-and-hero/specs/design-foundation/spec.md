## Purpose

Provides the shared visual foundation for every homepage section: design-system tokens, typefaces, section grounds, motion rules and the EN/BN language toggle.

## ADDED Requirements

### Requirement: Section grounds
Each section SHALL declare one of two grounds, on-white or on-black. Every colour, border and shadow token used inside a section SHALL take its value from that ground. Components SHALL NOT use hard-coded colour values.

#### Scenario: Same component on both grounds
- **WHEN** a button is placed in an on-black section and in an on-white section
- **THEN** its text, border and focus ring use each ground's token values and meet the contrast pairs in design system §3.4

#### Scenario: Default ground
- **WHEN** a section declares no ground
- **THEN** it renders with the on-white token values

### Requirement: Typography
The site SHALL render headlines in Sora, body and UI text in Instrument Sans, and eyebrows in JetBrains Mono. Bangla glyphs SHALL fall back to Hind Siliguri. The type styles SHALL follow the design-system scale, including the responsive sizes at the 640px and 860px breakpoints.

#### Scenario: Bangla text
- **WHEN** Bangla text is rendered in any type style
- **THEN** it displays in Hind Siliguri without tofu boxes, and Bangla headlines use tracking no tighter than -0.01em

#### Scenario: Responsive hero headline
- **WHEN** the viewport is under 640px wide
- **THEN** `display-xl` renders at 44px with a 48px line height

### Requirement: Reduced motion
When the visitor's system requests reduced motion, the site SHALL remove animated movement while keeping all content visible and usable.

#### Scenario: Reduced motion preference
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** transitions and animations complete instantly, and pointer tilt and tap ripple effects are disabled

### Requirement: Language toggle
The site SHALL offer an EN | বাংলা toggle that switches all in-scope copy between English and Bangla with no page reload. The site SHALL set the document `lang` attribute to `en` or `bn` to match, and SHALL remember the choice for the next visit.

#### Scenario: Switch to Bangla
- **WHEN** the visitor selects বাংলা
- **THEN** header and hero copy appear in Bangla, `<html lang>` becomes `bn`, the layout does not shift horizontally, and the toggle reports the selected state to assistive technology

#### Scenario: Remembered choice
- **WHEN** a visitor who chose বাংলা reloads the page
- **THEN** the page renders in Bangla

#### Scenario: Storage unavailable
- **WHEN** browser storage is blocked
- **THEN** the toggle still works for the current page and defaults to English on reload

### Requirement: Skip link and landmarks
The page SHALL provide a skip link to the main content as the first focusable element, and SHALL use `header`, `nav` and `main` landmarks with exactly one `h1`.

#### Scenario: Keyboard skip
- **WHEN** a keyboard user presses Tab on page load
- **THEN** a visible "Skip to content" link appears, and activating it moves focus to the main content
