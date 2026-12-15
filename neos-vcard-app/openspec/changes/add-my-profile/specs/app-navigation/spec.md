## MODIFIED Requirements

### Requirement: Main destinations
The app SHALL have five main destinations, in this order: Home, Feed, QR, Gears and Profile. Each SHALL have its own address, an icon and a label in English and Bangla; Gears SHALL live at `/preview/gears` with an NFC icon, and Profile SHALL be the user's Me page at `/preview/me` with a user icon, in the bottom bar on phones and among the top-bar links on PC. Insights SHALL NOT appear in the navigation for now. The language and theme switches SHALL live on a Settings page under Profile (`/preview/me/settings`), reached from a Settings gear in the top bar at every width. Next to the gear, at the right end of the top bar, SHALL be a Notifications bell; there SHALL be no avatar button in the top bar.

#### Scenario: Open a destination
- **WHEN** the user picks Profile from the navigation
- **THEN** the Me profile opens at its own address and the browser back button returns to the previous page

#### Scenario: Language switch
- **WHEN** the user switches to Bangla on the Settings page
- **THEN** every navigation label shows in Bangla, with Gears shown as "গিয়ার" and Profile as "প্রোফাইল"

#### Scenario: No Insights
- **WHEN** the navigation is shown on a phone or PC
- **THEN** it has no Insights item

#### Scenario: Gears
- **WHEN** the user picks Gears from the bottom bar or the PC links
- **THEN** the Gears page opens at `/preview/gears`

## ADDED Requirements

### Requirement: Notifications
The top-bar bell SHALL open a dropdown under it listing the user's notifications, newest first: someone liked their post, liked their comment, commented on their post or replied to their comment (with the comment text on one line), saved their card, bumped cards with them, and app notifications such as an order shipping or a new feature. Each notification SHALL show an icon for its kind, its text in English or Bangla, how long ago it happened, and a dot while unread. Notifications SHALL be separated only by hairlines, with no box around each. The bell SHALL show a dot and announce the unread count while any are unread. Opening a notification SHALL mark it read, and Mark all as read SHALL mark them all. Escape or a tap outside SHALL close the dropdown. Until there is a backend, the list SHALL be sample data that resets on reload.

#### Scenario: Unread notifications
- **WHEN** the user has unread notifications and opens the bell
- **THEN** unread rows show a dot and a highlighted icon, read rows are muted, and rows are split by hairlines

#### Scenario: Mark all as read
- **WHEN** the user taps Mark all as read
- **THEN** every dot disappears, including the bell's

### Requirement: Login
The app SHALL have a login page at `/preview/login` with the V Card logo at the top, a greeting, a phone-or-email field, a password field with a show/hide control and a Forgot password link, a full-width Sign in button, and a link to get a card on the landing page. The fields SHALL sit directly on the page with no bordered box around the form, and the page SHALL have no top bar or bottom navigation. Sign out in Settings SHALL end the session and show the login page; while signed out, every other app page SHALL send the user to the login page, and the signed-out state SHALL survive a reload. Until there is a backend, the demo account SHALL be filled in so Sign in works without typing, and any non-empty values SHALL sign in; blank fields SHALL show an error.

#### Scenario: Sign out and back in
- **WHEN** the user taps Sign out in Settings, then Sign in on the login page without typing
- **THEN** the login page shows, and Sign in returns them to Home

#### Scenario: Signed out
- **WHEN** a signed-out user opens any app page or reloads
- **THEN** the login page is shown instead
