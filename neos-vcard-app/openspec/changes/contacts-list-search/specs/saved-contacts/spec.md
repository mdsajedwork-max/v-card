## MODIFIED Requirements

### Requirement: Saved contacts on Home
Home SHALL show a "Saved contacts" heading with the number of saved contacts, a search field, and the contacts as a list ordered A to Z by name, grouped under letter headers (A to Z, then `#` for names that do not start with a letter). A letter header SHALL stay pinned below the top bar while its section scrolls. Heading, count and headers SHALL be available in English and Bangla where they contain words.

#### Scenario: User has contacts
- **WHEN** a user with 40 saved contacts opens Home
- **THEN** Home shows "Saved contacts" with a count of 40, a search field, and the contacts in alphabetical order under A, B, C… headers

#### Scenario: Sticky header
- **WHEN** the user scrolls through the F section
- **THEN** the F header stays pinned below the top bar until the G section reaches it

### Requirement: Contact tile content
Each contact SHALL be a list row: a round avatar, the contact's name as the most prominent text, their occupation and city in muted text below, and their contact actions at the end of the row. From 760px wide the row SHALL also show the phone number as a call link, or the email address when there is no number. Rows SHALL be separated by hairlines and be at least 64px high. Rows SHALL NOT show the contact's card or its colour. The avatar SHALL be decorative to assistive technology.

#### Scenario: Row for a contact
- **WHEN** Home shows Farzana Akter, a doctor in Sylhet with an ember metal card
- **THEN** her row shows her avatar, "Farzana Akter", "Doctor · Sylhet" below, and her Call and WhatsApp buttons at the end, with no card or card colour

#### Scenario: Screen reader
- **WHEN** a screen reader moves through a row
- **THEN** it reads the name, occupation, city and each action's name, and does not read the avatar

#### Scenario: Number on PC
- **WHEN** Home is shown 1440px wide
- **THEN** each row also shows the phone number, which starts a call when clicked

### Requirement: Call from the tile
Each contact SHALL list the one or two ways they shared to be reached, from: Call (phone), WhatsApp (phone), Email and LinkedIn. Each row SHALL show those channels as icon buttons, in the order the contact lists them, and never more than two. Call SHALL start a call, WhatsApp SHALL open a chat with the number, Email SHALL open a new email to the address, and LinkedIn SHALL open the profile in a new tab. Every button's accessible name SHALL include the channel and the contact's name. A channel without the data it needs SHALL NOT be shown. The action area SHALL be the same width whether a row has one or two buttons, so rows line up.

#### Scenario: Call and WhatsApp
- **WHEN** Farzana Akter shared Call and WhatsApp and the user taps Call on her row on a phone
- **THEN** the dialler opens with +8801812345678

#### Scenario: Email and LinkedIn
- **WHEN** a contact shared Email and LinkedIn
- **THEN** their row shows an Email button that opens a new email to their address and a LinkedIn button that opens their profile in a new tab, and no Call or WhatsApp button

#### Scenario: One channel
- **WHEN** a contact shared only WhatsApp
- **THEN** their row shows a single WhatsApp button, right-aligned in the same space two buttons would take

#### Scenario: Screen reader
- **WHEN** a screen reader reaches the Email button on Nusrat Jahan's row
- **THEN** it announces "Email Nusrat Jahan"

### Requirement: Empty state
When the user has no saved contacts, Home SHALL show "No saved contacts yet" and one sentence explaining that tapping someone's V Card and saving them adds them here, in English and Bangla. The search field and the index rail SHALL NOT be shown.

#### Scenario: No contacts
- **WHEN** a user with no saved contacts opens Home
- **THEN** the empty message shows instead of the list, and the count, search field and index rail are not shown

## REMOVED Requirements

### Requirement: Responsive grid
**Reason**: A grid of panels does not scale to many contacts; Home becomes a single sectioned list.
**Migration**: See "Contact list layout".

## ADDED Requirements

### Requirement: Contact list layout
The contact list SHALL use the full content width at every size, with room on the right for the index rail, and nothing SHALL scroll sideways. Below 860px each row SHALL stack occupation and city under the name. From 860px each row SHALL be laid out as aligned columns (name with avatar, occupation, city, phone number or email, actions) under a row of column names, so wide screens are filled with information rather than empty space.

#### Scenario: PC
- **WHEN** Home is shown 1440px wide
- **THEN** the list spans the page width with columns Name, Occupation, City and Contact, every row's values line up under them, and the index rail sits at the right edge

#### Scenario: Phone
- **WHEN** Home is shown 393px wide
- **THEN** each row shows the name with "occupation · city" below it and no column names

### Requirement: Search contacts
A search field SHALL filter the list as the user types, matching the query against name, occupation, city, phone number and email, ignoring case, spaces and dashes, so "01712" matches "+880 1712-345678". Matching contacts SHALL keep their letter sections; sections with no matches SHALL be hidden. When nothing matches, the page SHALL say no contacts match the query. Clearing the field SHALL restore the full list. The field SHALL have a visible clear button while it has text and an accessible label.

#### Scenario: Search by occupation
- **WHEN** the user types "doctor"
- **THEN** only contacts whose occupation contains "doctor" are shown, under their letter headers

#### Scenario: Search by number fragment
- **WHEN** the user types "01812"
- **THEN** the contact with number +880 1812-345678 is shown

#### Scenario: No matches
- **WHEN** the user types "zzz"
- **THEN** the list is replaced by a message that no contacts match "zzz"

### Requirement: Alphabet index
A vertical A to Z index (plus `#`) SHALL sit on the right edge of the list area while the list is not being searched. Tapping or clicking a letter SHALL scroll its section to the top, just below the top bar. On touch devices, dragging a finger along the index SHALL jump section by section as the finger passes letters. Letters with no contacts SHALL be shown dimmed and SHALL do nothing. The index SHALL be operable by keyboard and named for assistive technology. It SHALL be hidden while the search field has text.

#### Scenario: Jump to a letter
- **WHEN** the user taps "R" on the index
- **THEN** the R section scrolls to just below the top bar

#### Scenario: Scrub on touch
- **WHEN** the user drags a finger from "A" down to "M" on the index
- **THEN** the list jumps through each letter's section as the finger passes it, ending on M

#### Scenario: Empty letter
- **WHEN** there are no contacts starting with "Q"
- **THEN** "Q" is dimmed on the index and tapping it does nothing

#### Scenario: Hidden while searching
- **WHEN** the user types in the search field
- **THEN** the index rail disappears, and it returns when the field is cleared
