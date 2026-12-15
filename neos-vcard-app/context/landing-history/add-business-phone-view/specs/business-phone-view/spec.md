## Purpose

Shows a phone mockup next to the desktop business dashboard so visitors see the analytics and talent portal also work on a phone.

## ADDED Requirements

### Requirement: Phone overlaps the web panel on large screens
On viewports at the large breakpoint and above, the Business intelligence section SHALL show a solid phone mockup (dark bezel, light screen) overlapping the bottom-right edge of the web dashboard panel, offset lower and to the right, with a shadow. Below the large breakpoint the phone SHALL NOT be shown.

#### Scenario: Desktop
- **WHEN** the section is viewed at 1280px wide
- **THEN** a phone overlaps the right edge of the dashboard panel

#### Scenario: Mobile
- **WHEN** the section is viewed at 390px wide
- **THEN** no phone mockup is shown

### Requirement: Compact mobile content mirrors the active view
The phone SHALL show a compact mobile layout of the same sample data as the web panel. In the analytics view it SHALL show KPIs, a views sparkline and recent activity rows. In the portal view it SHALL show a search field and candidate rows. Rows SHALL show profile faces.

#### Scenario: Analytics
- **WHEN** the section is on step 1
- **THEN** the phone shows KPIs, a sparkline and activity rows with faces

#### Scenario: Portal
- **WHEN** the section is on step 2
- **THEN** the phone shows a search field and candidate rows with faces

### Requirement: Scroll-linked with the section steps
The phone SHALL enter slightly after the web panel, build its analytics during step 1 and switch to the portal during step 2, as a function of the same scroll progress as the web panel, reversing when scrolling up.

#### Scenario: Scroll up from step 2
- **WHEN** the user scrolls from step 2 back to step 1
- **THEN** the phone switches back to analytics together with the web panel

### Requirement: Static fallback
Without JavaScript or with reduced motion, on large screens the phone SHALL appear fully built beside each stacked view (analytics and portal).

#### Scenario: Reduced motion desktop
- **WHEN** the page renders with reduced motion at desktop width
- **THEN** each stacked view has its phone mockup, fully built
