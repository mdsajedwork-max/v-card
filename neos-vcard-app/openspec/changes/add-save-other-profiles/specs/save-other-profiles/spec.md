## Purpose

Lets a person share more than one of their profiles with someone who saves them, while each owner decides which profiles can be offered, and keeps one person as one contact.

## ADDED Requirements

### Requirement: Public or Hidden per profile
Each of the user's own profiles SHALL have a Public or Hidden setting, shown and changed from its row in the profile switcher. A new profile SHALL start Public. A Hidden profile SHALL never be offered to someone who saves the user. The setting SHALL NOT change what a card, QR or bump shares: a Hidden profile that is active or tied to a card is still the one that opens.

#### Scenario: Hide a profile
- **WHEN** the user sets their Personal profile to Hidden
- **THEN** people who save them are not offered the Personal profile

#### Scenario: Hidden but active
- **WHEN** the Personal profile is Hidden and active, and someone bumps the user
- **THEN** that person sees the Personal profile

### Requirement: Default profile opens first
A bump, QR scan or card tap SHALL open the profile it shares (the owner's active profile for bump and QR, or the card's tied profile) and nothing else. Before saving, nothing on it SHALL list, count or link to the owner's other profiles.

#### Scenario: Bump shows one profile
- **WHEN** the user bumps Rafiq, whose active profile is Work
- **THEN** Rafiq's Work profile opens with no mention of his other profiles

### Requirement: Offer other Public profiles after saving
After the user saves a person, when that person has other Public profiles not yet saved and not declined, the app SHALL show a bottom sheet titled with the person's name and the number of those profiles, listing each with photo, name and occupation and a tick-box, all ticked. Save SHALL add the ticked profiles to that contact; Not now, Escape or a tap outside SHALL add none. Profiles left unticked or dismissed SHALL count as declined and SHALL NOT be offered again. With no such profiles, no sheet SHALL appear. Focus SHALL move into the sheet when it opens and return when it closes.

#### Scenario: Save with more profiles
- **WHEN** the user saves Rafiq's Work profile and Rafiq also has a Public Photography profile and a Hidden Personal one
- **THEN** a sheet offers only Photography, ticked

#### Scenario: Not now
- **WHEN** the user chooses Not now on that sheet
- **THEN** only Work is saved, and Photography is not offered again

#### Scenario: Nothing more to offer
- **WHEN** the user saves someone with no other Public profiles
- **THEN** no sheet appears

### Requirement: One contact per person
All saved profiles of one person SHALL be one contact: one row on Home, named after the profile saved first, with a "+n" mark when n more profiles are saved. Search on Home SHALL match any of the person's saved profiles. Remove from contacts SHALL remove the person with all their saved profiles.

#### Scenario: Two profiles, one row
- **WHEN** the user has saved Rafiq's Work and Photography profiles
- **THEN** Home shows one Rafiq row marked "+1"

#### Scenario: Remove the person
- **WHEN** the user removes Rafiq from contacts
- **THEN** both saved profiles are gone and Rafiq's row disappears

### Requirement: Swipe between a contact's profiles
Opening a contact with more than one saved profile SHALL show each saved profile as a page, the first-saved one first. The user SHALL move between pages by swiping left and right, by arrow buttons, and by the arrow keys. Dots SHALL show how many pages there are and which one is shown, and screen readers SHALL hear "Profile <i> of <n>". Each page SHALL use the saved-contact layout, and its bottom bar SHALL follow the page shown. A contact with one saved profile SHALL show no dots or arrows. Page changes SHALL slide, and SHALL switch without motion under reduced motion.

#### Scenario: Swipe to the next profile
- **WHEN** the user opens Rafiq and swipes left
- **THEN** his Photography profile shows, the second dot is marked, and the bar shows its main contact buttons

#### Scenario: One profile only
- **WHEN** the user opens a contact with one saved profile
- **THEN** no dots or arrows appear
