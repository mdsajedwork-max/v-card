## Purpose

Lets the user show their own V Card QR code and, on phones, scan someone else's with the camera.

## ADDED Requirements

### Requirement: My QR
The QR page SHALL open on My QR every time: a scannable QR code that encodes the user's profile link, shown large on a light background with quiet margins so phone cameras can read it in either theme, with the user's name and role below. The code SHALL be exposed to assistive technology as an image named "QR code for <name>'s profile". All labels SHALL be in English and Bangla.

#### Scenario: Landing on the page
- **WHEN** the user opens the QR page from the bottom bar
- **THEN** My QR is shown immediately with their QR code, name and role, and the camera is not started

#### Scenario: Code is scannable
- **WHEN** another phone's camera app scans the code shown on screen
- **THEN** it reads the user's profile link

#### Scenario: Dark theme
- **WHEN** the app is in the dark theme
- **THEN** the QR code still shows dark modules on a light square

### Requirement: Scan tab on phones only
Under 760px wide, the page SHALL show two tabs, My QR (selected on arrival) and Scan, as an accessible tab list. At 760px and up, the page SHALL show My QR only with no tabs and SHALL never start the camera.

#### Scenario: Phone tabs
- **WHEN** the QR page is shown 393px wide
- **THEN** tabs My QR and Scan are shown with My QR selected

#### Scenario: PC
- **WHEN** the QR page is shown 1440px wide
- **THEN** only My QR is shown and there is no Scan tab

### Requirement: Camera mode
Selecting the Scan tab SHALL switch the page to camera mode: request the rear camera, show its live view filling a square viewfinder with a framing guide, and look for a QR code continuously. Leaving the Scan tab, leaving the page, or hiding the app SHALL stop the camera and release it. While waiting for permission, the page SHALL say it is starting the camera.

#### Scenario: Open scanner
- **WHEN** the user taps Scan and allows camera access
- **THEN** the live camera view appears in the viewfinder with a hint to point it at a QR code

#### Scenario: Back to My QR
- **WHEN** the user taps My QR while the camera is on
- **THEN** the camera turns off (the device camera indicator goes out) and their QR code shows

### Requirement: Scan result
When a QR code is detected, the page SHALL stop scanning, keep the last camera frame or hide the view, and show the decoded text as plain, selectable text with a "Scan again" button that restarts scanning. Decoded text SHALL NOT be opened, followed or acted on automatically.

#### Scenario: Code detected
- **WHEN** the camera sees a QR code containing `https://example.com/x`
- **THEN** scanning stops and the page shows `https://example.com/x` as text with a Scan again button, without opening it

#### Scenario: Scan again
- **WHEN** the user taps Scan again
- **THEN** the result clears and the camera resumes looking for a code

### Requirement: Camera unavailable
If camera access is denied, no camera exists, or the page is not allowed to use it, the Scan tab SHALL show a short explanation of what went wrong and how to allow camera access, instead of a blank view. My QR SHALL keep working.

#### Scenario: Permission denied
- **WHEN** the user denies camera access
- **THEN** the Scan tab says camera access is blocked and how to allow it in the browser settings, and the My QR tab still shows the code
