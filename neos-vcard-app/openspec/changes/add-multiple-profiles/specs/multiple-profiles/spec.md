## ADDED Requirements

### Requirement: Profiles per account
An account SHALL hold between 1 and 3 profiles. The account itself SHALL hold only the sign-in email and password. Each profile SHALL hold its own name, photo, occupation, bio, phone, email, address, links, who-can-see settings and main contacts, edited and previewed on Me exactly as the single profile is today. A profile's email SHALL be independent of the sign-in email; changing one SHALL NOT change the other. Exactly one profile SHALL be active at any time. Until there is a backend, profiles SHALL be sample data that lasts while the app stays open.

#### Scenario: Separate profile details
- **WHEN** the user edits the email on their Work profile
- **THEN** the Personal profile's email and the sign-in email are unchanged

#### Scenario: Me shows the active profile
- **WHEN** the user opens Me
- **THEN** it shows, edits and previews the active profile

### Requirement: Profile switcher
On Me, the profile's name SHALL act as a switcher with a chevron. Tapping it SHALL open a list of all the user's profiles, as a bottom sheet under 760px and a dropdown from 760px. Each row SHALL show the profile's photo, name and occupation, with the active one marked. Choosing the active profile SHALL just close the list (and return Me to it). Choosing another profile SHALL NOT make it active; Me SHALL show that profile as the owner sees it, with its own Edit profile and Preview, the bottom navigation hidden, and a bar fixed to the bottom holding Set active and Back. Edits and the preview there SHALL apply to that profile without making it active. Set active SHALL make it active; Back SHALL return Me to the active profile unchanged. The list SHALL offer New profile while the account has fewer than 3, and per profile Rename and Delete. Escape or a tap outside SHALL close the list, and focus SHALL return to the switcher.

#### Scenario: Open an inactive profile
- **WHEN** the user opens the switcher and picks Personal while Work is active
- **THEN** Me shows Personal with Edit profile and Preview, Set active and Back at the bottom and no bottom navigation, and Work is still active

#### Scenario: Edit without switching
- **WHEN** the user edits Personal's bio from there and taps Back
- **THEN** Personal keeps the new bio and Work is still active

#### Scenario: Make it active
- **WHEN** the user taps Set active while looking at Personal
- **THEN** Personal becomes active, Me shows Personal, and the switcher marks Personal

#### Scenario: Limit reached
- **WHEN** the account already has 3 profiles
- **THEN** New profile is not offered and the list says the limit is 3

### Requirement: New profile
New profile SHALL ask how to start: Empty (only the name and occupation to fill in, everything else blank and Public by default) or Copy of an existing profile, chosen from the user's profiles. The new profile SHALL open in Edit profile; Save SHALL add it and make it active, and Cancel SHALL add nothing.

#### Scenario: Copy a profile
- **WHEN** the user chooses New profile, then Copy of Work, changes the occupation and saves
- **THEN** a new profile exists with Work's details and the new occupation, it is active, and Work is unchanged

#### Scenario: Empty profile
- **WHEN** the user chooses New profile, then Empty
- **THEN** Edit profile opens with every field blank, and Save stays disabled until name and occupation are filled in

### Requirement: Rename and delete profiles
Each profile SHALL have a profile type, shown only to the owner, in the switcher and after the occupation on Me (for example "Work"). New profile and Edit profile SHALL have a Profile type field that takes any text, with suggestions to tap (Work, Personal, Student, Business, Freelance, Creator, in the app's language); left empty, it SHALL be the occupation. Rename in the switcher SHALL change the same profile type. Delete SHALL ask for confirmation naming the profile. The last remaining profile SHALL NOT be deletable. Deleting the active profile SHALL make the first remaining profile active. Gear tied to a deleted profile SHALL go back to Follow active.

#### Scenario: Set the type when creating
- **WHEN** the user creates a profile and taps the Student suggestion
- **THEN** the switcher lists the new profile as Student

#### Scenario: Delete a tied profile
- **WHEN** the user deletes Personal while their metal card is tied to it
- **THEN** after confirming, Personal is gone and the metal card shows Follow active

#### Scenario: Last profile
- **WHEN** the account has one profile
- **THEN** Delete is not offered for it

### Requirement: Which profile each gear shares
Each owned gear (card, tag or keychain) in Gears SHALL have a "Shows" setting: Follow active (the default) or one of the user's profiles by name. A gear on Follow active SHALL share the active profile; a gear tied to a profile SHALL share that profile whatever is active. My QR and bump SHALL always share the active profile. My QR SHALL encode the shared profile's own address and show that profile's name and occupation. When a gear's tied profile is deleted it SHALL show Follow active.

#### Scenario: Tied card ignores the active profile
- **WHEN** the metal card is tied to Personal, Work is active, and someone taps the metal card
- **THEN** they see the Personal profile

#### Scenario: Follow active
- **WHEN** a keychain is on Follow active and the user switches the active profile from Work to Personal
- **THEN** tapping the keychain shows Personal

#### Scenario: QR follows the active profile
- **WHEN** the user switches to Personal and opens My QR
- **THEN** the code and the name under it are Personal's

### Requirement: Strangers see one profile
Someone who taps a gear, scans the QR or bumps SHALL see only the one profile it shares, with that profile's own who-can-see rules. Nothing they can see SHALL list, count, name or link to the user's other profiles. The owner's Preview SHALL show the active profile.

#### Scenario: No hint of other profiles
- **WHEN** a stranger opens the Work profile
- **THEN** nothing on it mentions that the user has other profiles

### Requirement: Saving keeps the shared profile
Saving someone SHALL save the specific profile they shared. If that person later switches their active profile, the saved contact SHALL keep showing the profile that was saved. If that person edits the saved profile, the saved contact SHALL show the edits. If the saved profile is deleted, the saved contact SHALL keep its last known details.

#### Scenario: Owner switches after being saved
- **WHEN** Tahmid saved Rafiq's Work profile and Rafiq makes Personal active
- **THEN** Tahmid's contact still shows Rafiq's Work profile

#### Scenario: Owner edits the saved profile
- **WHEN** Rafiq changes the occupation on his Work profile
- **THEN** Tahmid's saved contact shows the new occupation

### Requirement: Account details in Settings
Settings' Account group SHALL show the sign-in email and Password, not a profile's phone or email. The summary at the top of Settings SHALL show the active profile.

#### Scenario: Sign-in email in Settings
- **WHEN** the user opens Settings with Work active
- **THEN** the Account group shows the sign-in email, which can differ from Work's email

### Requirement: Posting as the active profile
A new feed post SHALL be posted as the profile active at the time, showing that profile's name, photo and occupation. Switching the active profile later SHALL NOT change who earlier posts are by.

#### Scenario: Post after switching
- **WHEN** the user switches to Personal and posts an update
- **THEN** the post shows Personal's name and occupation, and earlier posts still show Work
