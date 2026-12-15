## Purpose

Defines the empty V Card app project: a separate, buildable SvelteKit application that shares the V Card visual foundation and leaves the existing landing page project untouched.

## ADDED Requirements

### Requirement: Separate project folder
The new app SHALL live in its own folder next to the landing page project, with its own dependencies, version control and OpenSpec root. It SHALL NOT depend on, import from or be linked to files inside the landing page project at build or run time.

#### Scenario: Landing page is untouched
- **WHEN** the scaffold has been created
- **THEN** no file under the landing page project folder has been created, modified or deleted

#### Scenario: Builds on its own
- **WHEN** dependencies are installed and the build is run inside the new folder only
- **THEN** the build succeeds without the landing page folder being present

### Requirement: Empty placeholder page
The app SHALL serve one page at the root route that identifies the project as a V Card app that is not built yet, and SHALL NOT include header, footer, navigation or marketing sections.

#### Scenario: Root route renders
- **WHEN** the root route is opened
- **THEN** a single page renders with a page title, a main landmark and a short "coming soon" style placeholder, and no console errors

#### Scenario: Skip link and language plumbing present
- **WHEN** the page loads
- **THEN** a skip-to-content link is the first focusable element, and the document language attribute reflects the active language (English by default)

### Requirement: Shared V Card visual foundation
The app SHALL provide the same colour tokens, grounds (white and black), type families, radii, shadows and motion timings as the landing page, so that later screens look like V Card without redefining the foundation.

#### Scenario: Tokens resolve
- **WHEN** an element sets `data-theme="black"` or `data-theme="white"`
- **THEN** ground, ink, line and brand-ink tokens resolve to the same values the landing page uses for that ground

#### Scenario: Fonts load
- **WHEN** the page is loaded with network access
- **THEN** Geist (Latin) and Anek Bangla (Bangla) are requested and used as the base sans family

### Requirement: Static-capable build
The app SHALL produce a static build output and a type-check that passes with zero errors on the empty scaffold.

#### Scenario: Type check and build pass
- **WHEN** the project's check and build commands are run
- **THEN** both exit successfully with no errors
