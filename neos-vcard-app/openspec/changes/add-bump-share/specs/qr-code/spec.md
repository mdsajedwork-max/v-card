## MODIFIED Requirements

### Requirement: Scan tab on phones only
Under 760px wide, the page SHALL show three tabs, My QR (selected on arrival), Scan and Bump, as an accessible tab list. At 760px and up, the page SHALL show My QR only with no tabs and SHALL never start the camera.

#### Scenario: Phone tabs
- **WHEN** the QR page is shown 393px wide
- **THEN** tabs My QR, Scan and Bump are shown with My QR selected

#### Scenario: PC
- **WHEN** the QR page is shown 1440px wide
- **THEN** only My QR is shown and there are no Scan or Bump tabs
