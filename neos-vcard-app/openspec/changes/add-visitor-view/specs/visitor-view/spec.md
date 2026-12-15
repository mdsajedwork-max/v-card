## ADDED Requirements

### Requirement: Visitor page
A signed-out visitor who meets a profile SHALL see a page with a top bar that stays at the top while scrolling, holding the V Card logo on the left and Get your own on the right, then the person's public profile exactly as the profile's Preview shows it (public items only), then a bottom bar with Save contact and Share. The page SHALL have no app top bar or bottom navigation. Signed-in users SHALL keep today's views.

#### Scenario: Visitor sees the profile
- **WHEN** a signed-out visitor opens a profile
- **THEN** the bar with the logo and Get your own is at the top, the public profile below it, and Save contact and Share at the bottom

### Requirement: Get your own
Get your own SHALL open the V Card landing page (neos-vcard.vercel.app) in a new tab, leaving the visitor page open.

#### Scenario: Open the landing page
- **WHEN** the visitor taps Get your own
- **THEN** the landing page opens in a new tab and the profile stays open

### Requirement: Get your own draws the eye
Get your own SHALL start as an outlined button. After 3 seconds a glowing brand-colour line SHALL trace once around its border, and as the line closes the button SHALL become the primary (filled) button with one soft glow ring; after that a single soft glow ring SHALL repeat every 8 seconds. The button SHALL work at every stage and SHALL NOT change size. With reduced motion it SHALL turn primary at 3 seconds with no trace and no glow.

#### Scenario: Reveal
- **WHEN** the visitor page has been open for 3 seconds
- **THEN** a line traces the button's border and the button turns primary

#### Scenario: Reduced motion
- **WHEN** reduced motion is on
- **THEN** the button turns primary at 3 seconds without the trace or glow

### Requirement: Save contact
Save contact SHALL download a contact file (vCard 3.0, `<name>.vcf`) holding the person's name, occupation and, when public, phone, email, address, bio and links, so the phone offers to add the person to its contacts. Hidden items SHALL NOT be included. No account SHALL be needed.

#### Scenario: Hidden phone left out
- **WHEN** the person's phone is hidden and the visitor taps Save contact
- **THEN** the file has their name and public details but no phone number

### Requirement: Ways in while signed out
While signed out, opening the user's own card link SHALL show the visitor page for the profile that card shows; the sample card linked to another account SHALL show the visitor page for a sample person; an empty card SHALL keep the remember-and-login flow; an unknown code SHALL open login. In the simulator, Simulate bump and Simulate QR scan SHALL open the visitor page for the next sample person.

#### Scenario: Own card while signed out
- **WHEN** the user is signed out and their own card is tapped
- **THEN** the visitor page shows the profile that card shows

#### Scenario: Bump while signed out
- **WHEN** the user is signed out and presses Simulate bump
- **THEN** the bump sweep plays and the visitor page opens for a sample person
