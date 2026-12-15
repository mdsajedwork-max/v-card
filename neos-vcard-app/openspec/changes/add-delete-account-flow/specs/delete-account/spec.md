## ADDED Requirements

### Requirement: Warning first
Tapping Delete account in Settings SHALL open a bottom sheet (a centred panel from 760px) that warns the account and everything in it will be deleted for good, with Cancel and Continue. Cancel or Escape SHALL close it with nothing changed; Continue SHALL open the pause offer.

#### Scenario: Cancel
- **WHEN** the user taps Delete account and then Cancel
- **THEN** the sheet closes and Settings is unchanged

### Requirement: Offer to pause instead
The pause offer page SHALL explain that the account does not need to be deleted: pausing takes every profile offline (anyone opening a card, tag or the QR sees that the profile is paused), keeps all profiles, contacts, posts and CVs, and can be undone any time from Settings. Its main action SHALL be Pause my account; a less prominent I still want to delete SHALL open the loss summary. Pause my account SHALL pause the account and return to Settings, which SHALL show a "Your account is paused" banner with Resume, while Me SHALL show a Paused tag. Resume SHALL end the pause and remove both. The paused state SHALL survive a reload.

#### Scenario: Pause
- **WHEN** the user taps Pause my account
- **THEN** Settings shows the paused banner with Resume, and Me shows Paused

#### Scenario: Resume
- **WHEN** the user taps Resume on the banner
- **THEN** the banner and the Paused tag disappear

### Requirement: Show what will be lost
The loss summary page SHALL list, with the user's actual numbers, what deletion removes: their profiles, their CVs, their saved contacts, their posts with their likes and comments, and that their cards and tags will stop opening a profile. It SHALL offer Keep my account (back to Settings, nothing changed) and Continue (the confirm page).

#### Scenario: Real numbers
- **WHEN** the user has 2 profiles, 1 CV, 38 saved contacts and 3 posts and opens the loss summary
- **THEN** it lists 2 profiles, 1 CV, 38 contacts and 3 posts

### Requirement: Prove intent
The confirm page SHALL ask for the current password and for the exact phrase "yes i want to delete my account" (in Bangla when the app is in Bangla; letter case ignored). Delete account SHALL stay disabled until the password field is filled and the phrase matches. A wrong password SHALL show an error under its field and not continue.

#### Scenario: Phrase not yet right
- **WHEN** the user has typed the password and "yes i want to delete"
- **THEN** Delete account is still disabled

#### Scenario: Wrong password
- **WHEN** the phrase matches but the password is wrong and the user taps Delete account
- **THEN** an error shows under the password and the flow stays on the page

### Requirement: Mock outcome
Delete account with the right password and phrase SHALL show an "Account deleted" goodbye screen and then sign the user out to the login page. Until there is a backend nothing SHALL actually be deleted, so the demo account still signs in. Every page in the flow SHALL have a Back control and no app top bar or bottom navigation.

#### Scenario: Delete
- **WHEN** the user confirms correctly
- **THEN** the goodbye screen shows, then the login page
