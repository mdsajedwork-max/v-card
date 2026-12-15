# design-foundation Specification

## Purpose
Provides the shared visual foundation for every homepage section: design-system tokens, typefaces, section grounds, motion rules and the EN/BN language toggle.

## Requirements

### Requirement: Section grounds
Each section SHALL declare one of two grounds, `white` or `black`, with `ground-alt` available as a quiet band within a ground. Every colour, border and shadow token used inside a section SHALL take its value from that ground, as listed in the V Card design system token table. Components SHALL NOT use hard-coded colour values.

#### Scenario: Same component on both grounds
- **WHEN** a button is placed in a `black` section and in a `white` section
- **THEN** its text, border and focus ring use each ground's token values and meet 4.5:1 for text and 3:1 for control borders

#### Scenario: Default ground
- **WHEN** a section declares no ground
- **THEN** it renders with the `white` token values

#### Scenario: Focus ring colour
- **WHEN** any control receives keyboard focus
- **THEN** a 2px `focus-ring` outline (brand-ink on white, brand on black) appears with a 2px offset

### Requirement: Typography
The site SHALL render Latin text in Geist and code/meta in Geist Mono. Bangla SHALL fall back to Anek Bangla. Display and stat styles SHALL use weight 300, body 400 and labels 500, following the V Card type scale (display-xl 56/60, heading-lg 34/40, body-lg 18/28, body 15/24, label 14/20, caption 12/16). Bangla text SHALL use the `bn-display` (44/64), `bn-heading` (28/44) and `bn-body` (16/28) styles, with zero tracking.

#### Scenario: Bangla text
- **WHEN** the language is বাংলা
- **THEN** the hero headline renders in Anek Bangla at 44px with a 64px line height and 0 tracking

#### Scenario: Responsive hero headline
- **WHEN** the viewport is under 640px wide
- **THEN** `display-xl` scales down so that a seven-word headline fits without horizontal scroll

### Requirement: Reduced motion
When the visitor's system requests reduced motion, the site SHALL remove animated movement while keeping all content visible and usable.

#### Scenario: Reduced motion preference
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** transitions complete instantly, card tilt and fan drift are off, and content marked for the hero reveal shows at once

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

### Requirement: Section frame
Every section SHALL place its content inside a centred frame with a maximum width of 1264px and 1px `line` borders on both sides. The frame lines SHALL continue unbroken across sections and grounds. Inner padding SHALL be 32px, or 20px under 640px. The frame lines SHALL stay visible on mobile.

#### Scenario: Frame across sections
- **WHEN** the header, section bar and hero are stacked
- **THEN** their left and right frame lines align vertically into one continuous line

#### Scenario: Mobile
- **WHEN** the viewport is 360px wide
- **THEN** the frame lines sit at the viewport edges and content has 20px inner padding
