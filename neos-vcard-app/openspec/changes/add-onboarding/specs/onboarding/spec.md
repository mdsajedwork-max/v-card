## Purpose

Welcomes a newly registered account with a short first-run flow: what a V Card is and how a tap works, then adding their gear, before Home.

## ADDED Requirements

### Requirement: Onboarding after registration
A successful registration SHALL open onboarding page 1 (Meet V Card) instead of Home. Onboarding pages SHALL be shown without the top bar or bottom navigation. Signing in to an existing account SHALL open Home directly, without onboarding.

#### Scenario: New account
- **WHEN** a person completes Create account
- **THEN** Meet V Card opens, with no top bar or bottom navigation

#### Scenario: Sign in
- **WHEN** a person signs in with the demo account
- **THEN** Home opens and no onboarding page is shown

### Requirement: Skip
Each onboarding page SHALL have Skip at the top, shown as plain text with a right arrow icon and no fill or outline. Skip on Meet V Card SHALL open Add a gear; Skip on Add a gear SHALL open the profile step; Skip on the profile step SHALL open Home. Skip SHALL be reachable by keyboard and announced as a link or button named Skip.

#### Scenario: Skip the intro
- **WHEN** the user taps Skip on Meet V Card
- **THEN** the onboarding Add a gear page opens

#### Scenario: Skip adding gear
- **WHEN** the user taps Skip on the onboarding Add a gear page, at any step
- **THEN** the profile step opens (or Home, if the profile already has its basics) and no gear is added

### Requirement: Meet V Card
Meet V Card SHALL play a scripted introduction of about twelve seconds on the black dot field, looping until the user leaves, with no interaction needed or offered. In order: the bamboo card SHALL enter fast from above and settle with a ripple through the dot field; it SHALL spin once; the other card designs SHALL unfold from behind it into a fan, like a hand of playing cards; one card other than bamboo SHALL slide out of the fan while the rest dim, come to the front, turn to X-ray line art, and be tapped by a phone with a ripple; it SHALL fill back with colour and slide back into its place; a card leaving or returning to the fan SHALL never appear to pass through another card; the fan SHALL gather behind bamboo and the scene SHALL start again. The card that is tapped SHALL change from one loop to the next. A short caption SHALL follow each beat. The scene SHALL be decorative: the caption and Continue carry the meaning for screen readers.

#### Scenario: First play
- **WHEN** Meet V Card opens
- **THEN** the bamboo card drops in from the top, spins, and the other designs fan out from behind it

#### Scenario: How a tap works
- **WHEN** the fan is open
- **THEN** one card rises out of it, shows as X-ray line art, a phone taps it with a ripple, and it returns to colour

#### Scenario: Next loop
- **WHEN** the scene starts again
- **THEN** a different card is tapped than in the loop before

### Requirement: Continue after the first play
Continue SHALL be hidden until the first play of the introduction ends; it SHALL then appear as the main button with a single soft pulse and stay for every later loop. The space it takes SHALL be kept from the start, so nothing moves when it appears. Continue SHALL open Add a gear. Skip SHALL be available throughout.

#### Scenario: Before the first play ends
- **WHEN** the introduction is still in its first play
- **THEN** Continue is not shown and Skip is

#### Scenario: Continue
- **WHEN** the first play has ended and the user taps Continue
- **THEN** the onboarding Add a gear page opens

### Requirement: Reduced motion
With reduced motion turned on, Meet V Card SHALL show the card designs still and fanned out, and a single still frame of the phone tapping a card, with a caption, Skip, and Continue shown at once.

#### Scenario: Reduced motion
- **WHEN** a user with reduced motion opens Meet V Card
- **THEN** nothing drops, spins, glows or loops, and Continue is shown from the start

### Requirement: Add a gear in onboarding
The onboarding Add a gear page SHALL offer the same steps as Add a gear (tap, scan QR, set-up). Where Add a gear would return to or end on My gear, the onboarding page SHALL open the profile step instead.

#### Scenario: Gear added
- **WHEN** the user adds a card and taps Done
- **THEN** the profile step opens, and Home afterwards shows that card in the hero instead of the virtual card

### Requirement: Basic profile step
After Add a gear in onboarding, if the active profile is missing any of name, occupation, phone or city, a page SHALL ask for name, occupation, phone, city and an optional bio (up to 160 characters), each prefilled with what the profile already has. Name and occupation SHALL be required: Save and finish SHALL show each problem beside its field, move focus to the first, and save nothing until both are filled. Save and finish SHALL save the answers to the active profile and open Home; Skip SHALL open Home without saving. If the profile already has all four, the step SHALL not be shown and Home SHALL open.

#### Scenario: New account
- **WHEN** a new account reaches the profile step
- **THEN** the form shows with their registered name filled in and the other fields empty

#### Scenario: Occupation missing
- **WHEN** the user taps Save and finish without an occupation
- **THEN** the occupation field says what to enter, focus moves to it and nothing is saved

#### Scenario: Saved
- **WHEN** the user fills name and occupation and taps Save and finish
- **THEN** Home opens and the profile shows what they entered

#### Scenario: Already complete
- **WHEN** the active profile already has name, occupation, phone and city
- **THEN** Home opens without the profile step
