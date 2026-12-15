## Purpose

Lets anyone create a V Card account with a name, an email and a password, with or without owning a card.

## ADDED Requirements

### Requirement: Register page
The login page's Register now SHALL open a Register page that signed-out people can reach, shown without the top bar or bottom navigation, with Back to sign in and an "Already have an account? Sign in" link. It SHALL use the same card stage as the login page.

#### Scenario: From sign in
- **WHEN** a signed-out person taps Register now
- **THEN** the Register page opens

#### Scenario: Back to sign in
- **WHEN** they tap Sign in on the Register page
- **THEN** the login page opens

### Requirement: Fields and checks
The form SHALL ask for name, email, password and agreement to the Terms and Privacy policy (each a link to its page). Name SHALL be required; email SHALL look like an email; password SHALL be at least 8 characters and have show and hide; agreement SHALL be ticked. Create account SHALL show each problem beside its field in words that say what to fix, move focus to the first one, and create nothing until all pass. The name typed SHALL trace onto the card stage.

#### Scenario: Short password
- **WHEN** the user enters a 5-character password and taps Create account
- **THEN** the password field says it needs at least 8 characters and no account is created

#### Scenario: Terms not ticked
- **WHEN** everything else is valid but the agreement is not ticked
- **THEN** the agreement says it is needed and no account is created

### Requirement: What a new account starts with
A successful sign-up SHALL fill the card stage with colour, then sign the user in and open Home with a new account: one profile with their name and email (occupation empty, everything Public), no gear (so the virtual card shows), no saved contacts and no posts of their own. Settings SHALL show the registered email as the account email.

#### Scenario: First look at Home
- **WHEN** a new account opens Home
- **THEN** the hero shows the virtual card with their name and Get the real card, and Contacts is empty

### Requirement: Mock account
Registration SHALL stay on the device: no email is sent, nothing is verified, and a reload SHALL restore the demo account.

#### Scenario: Reload
- **WHEN** a new account reloads the app
- **THEN** the demo account is back
