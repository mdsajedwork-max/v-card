## Purpose

Lets the user add a card, tag or keychain they hold to My gears by tapping it or scanning it, and set up which profile it shows, on any phone.

## ADDED Requirements

### Requirement: Add a gear from My gears
My gears SHALL show an Add a gear button. It SHALL open an add screen offering Tap your gear when the browser can read NFC tags, and Scan its QR code always. Tap SHALL start reading only after the user presses it, and SHALL say to hold the gear to the back of the phone. Where NFC reading is not available the screen SHALL offer only the QR scan, with no broken control. Escape, a Close button or a tap outside SHALL close it without adding anything.

#### Scenario: Android with NFC
- **WHEN** the user opens Add a gear in Chrome on Android
- **THEN** both Tap your gear and Scan its QR code are offered

#### Scenario: iPhone
- **WHEN** the user opens Add a gear in Safari on iPhone
- **THEN** only Scan its QR code is offered

### Requirement: Gear link
Every gear SHALL carry one unique link, `https://neos-vcard.vercel.app/g/<code>`, in both its NFC chip and its printed QR. Opening that link SHALL, for the signed-in owner of an unclaimed gear, offer to add it (the same set-up as Add a gear); for anyone else it SHALL show the profile that gear shows; for an unknown code it SHALL say the gear was not found.

#### Scenario: Tap outside the app
- **WHEN** the user taps their new, unclaimed card to an iPhone and the link opens while they are signed in
- **THEN** the app offers to add that card

#### Scenario: A stranger opens the link
- **WHEN** someone else opens the link of the user's card
- **THEN** they see the profile that card shows

### Requirement: Code lookup
A read code SHALL be looked up. A new, unclaimed gear SHALL go on to set-up, showing the gear's product (type, design and material). A gear already in the user's gears SHALL say it is already added and offer to open it in My gears. A gear linked to another account SHALL be refused with a message that says so and what to do (contact support). An unreadable code or one that is not a gear link SHALL say what happened and offer to try again.

#### Scenario: Already yours
- **WHEN** the user scans the QR of a card already in My gears
- **THEN** the screen says it is already added and adds nothing

#### Scenario: Someone else's
- **WHEN** the user scans a card linked to another account
- **THEN** it is refused with a message and nothing is added

### Requirement: Set up what a new gear shows
For a new gear the screen SHALL ask what it should show: My default profile (follows the active profile), An existing profile (choosing one of the user's profiles), or A new profile. A new profile SHALL be unavailable, with a short reason, when the user already has the profile limit. Choosing default or existing SHALL add the gear with that Shows setting. Choosing new SHALL open the profile editor (start empty or copy, as New profile does); Save SHALL create the profile and add the gear showing it; Cancel SHALL add the gear on the default profile and say it can be changed any time in Gears. The added gear SHALL appear in My gears.

#### Scenario: Existing profile
- **WHEN** the user adds a new card and chooses An existing profile, Photography
- **THEN** the card appears in My gears showing Photography

#### Scenario: New profile, saved
- **WHEN** the user chooses A new profile, fills it in and saves
- **THEN** the new profile exists and the card shows it

#### Scenario: New profile, cancelled
- **WHEN** the user chooses A new profile and cancels the editor
- **THEN** the card is added showing the default profile, with a note that this can be changed

#### Scenario: At the profile limit
- **WHEN** the user has 3 profiles
- **THEN** A new profile is unavailable and says why

### Requirement: Change later and unlink
Each owned gear's Shows setting in Gears SHALL change what it shows at any time. Each owned gear SHALL have Unlink gear, confirmed first; once unlinked it SHALL leave My gears and its link SHALL no longer show the user's profile, and it SHALL be addable again as a new gear.

#### Scenario: Unlink a lost card
- **WHEN** the user unlinks a card and confirms
- **THEN** it leaves My gears, and opening its link no longer shows their profile

### Requirement: Simulated tap
The simulator panel SHALL offer Simulate gear tap, which tells the app the next sample gear was tapped. On the add screen it SHALL act as a read; elsewhere in the app it SHALL act as opening the gear's link. Sample codes SHALL cover a new gear, one already added and one linked to another account.

#### Scenario: Simulate on the add screen
- **WHEN** the add screen is open and the user presses Simulate gear tap
- **THEN** the next sample gear is read and its outcome is shown
