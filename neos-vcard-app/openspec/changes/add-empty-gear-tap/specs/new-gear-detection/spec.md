## ADDED Requirements

### Requirement: Empty card tap in the dev tools
The simulator SHALL offer Simulate empty card tap next to Simulate gear tap. Each press SHALL create a new code that belongs to no account, for a randomly chosen card, tag or keychain, and SHALL tap it in the app frame exactly as a gear tap would (the open Add a gear page reads it; otherwise the gear's link opens).

#### Scenario: Fresh every time
- **WHEN** the user presses Simulate empty card tap twice while signed in
- **THEN** Add a gear opens at set-up each time, with a different code

### Requirement: Remember an empty card while signed out
Opening an empty card's link while signed out SHALL remember that card (code and product) on this browser tab and open the login page. The card SHALL stay remembered through login, the Register link, registration and a reload, and SHALL be forgotten once the detected-gear page is answered. Claimed and unknown codes opened while signed out SHALL go to login without being remembered.

#### Scenario: Tap while signed out
- **WHEN** the user is signed out and presses Simulate empty card tap
- **THEN** the login page opens and the card is remembered

### Requirement: Offer after login
Signing in with a remembered card SHALL open a "We detected a new gear" page showing the product picture, its name and code, with Add it and Not now. Add it SHALL open Add a gear at set-up for that card. Not now SHALL open Home. Both SHALL forget the card. Without a remembered card, signing in SHALL open Home as before.

#### Scenario: Add after login
- **WHEN** a signed-out user taps an empty card, signs in and taps Add it
- **THEN** Add a gear opens at set-up for that card

#### Scenario: Not now after login
- **WHEN** the user taps Not now
- **THEN** Home opens and signing in again later shows no offer

### Requirement: Offer during onboarding
After registration with a remembered card, Meet V Card SHALL go on to the detected-gear page instead of the Add a gear step. Add it SHALL add the card to the account's profile and open the basic profile step. Not now and Skip SHALL open the Add a gear onboarding step. Both SHALL forget the card. Without a remembered card, onboarding SHALL be unchanged.

#### Scenario: Add during onboarding
- **WHEN** a signed-out user taps an empty card, registers, watches Meet V Card and taps Add it
- **THEN** the card is in their gear and the basic profile step opens

#### Scenario: Not now during onboarding
- **WHEN** they tap Not now instead
- **THEN** the Add a gear onboarding step opens
