## Purpose

The Me page is the user's own profile: their V Card as a cover, photo and basic info, contact details and any number of links, control over who sees each one, a preview of how others see it, editing, and the way into Settings.

## ADDED Requirements

### Requirement: Profile layout
Me SHALL show, top to bottom: the user's own V Card as a full-width cover at real card proportions (printed with their name and role, with the same pointer tilt from 760px and showcase loop under 760px as on Gears, and none under reduced motion); a round profile photo overlapping the cover's lower edge; the user's name as the page heading; their occupation; their bio as a paragraph directly under the occupation; then a "Contact" section (phone, WhatsApp, email, address); then a "Links" section; then the page actions. On screens 760px and wider the profile SHALL be centred in a column about 720px wide. The cover and photo SHALL be decorative to assistive technology. All labels SHALL be in English and Bangla.

#### Scenario: Opening Me
- **WHEN** the user taps the avatar in the top bar
- **THEN** Me shows their matte V Card as the cover, their photo overlapping it, "Rafiq Islam", "Founder", their bio directly below, then Contact, then Links

### Requirement: Detail rows
Every item in Contact and Links SHALL be a row in the V Card design system's list style: a 40px icon tile (1px line border, small radius, 20px icon), then a small muted label above the value, then, for the owner, the visibility control; rows SHALL be separated by hairlines. Values that are links (phone, WhatsApp, email, web and social links) SHALL be tappable. The visibility controls SHALL all have the same width and sit in one aligned column at the right edge, on phones and on PC. Long values SHALL truncate rather than push the control out of line.

#### Scenario: Aligned controls
- **WHEN** Me shows phone, email, address and three links with different visibilities
- **THEN** all six visibility controls line up in one column at the right, each the same width

### Requirement: Address
The profile SHALL have an address made of an optional street or area line and a city, shown as one line ("Banani, Dhaka") in the Contact section with a location icon, with its own visibility. When only the city is set, only the city SHALL show.

#### Scenario: Area and city
- **WHEN** the address area is "Banani" and the city is "Dhaka"
- **THEN** the Contact section shows "Banani, Dhaka" with a location icon

### Requirement: Profile links
The user SHALL be able to keep any number of links on their profile. Each link SHALL have a type (Website, LinkedIn, Facebook, Instagram, X, YouTube, TikTok, GitHub, Behance, Dribbble, Medium, Telegram, Pinterest, Threads, or Other with a label the user writes), a URL or handle, and its own visibility. Each link SHALL show the type's icon and a short readable form of the address (for example `instagram.com/rafiq`) and SHALL open in a new tab. Links SHALL appear in the order they were added. A handle typed for a known type SHALL become that service's profile URL. When there are no links, the Links section SHALL show only for the owner, as an Add link prompt.

#### Scenario: Instagram handle
- **WHEN** the user adds an Instagram link with the handle "rafiq"
- **THEN** the Links section shows an Instagram icon and "instagram.com/rafiq", which opens https://instagram.com/rafiq in a new tab

#### Scenario: Other link
- **WHEN** the user adds an Other link labelled "Portfolio" with the address "rafiq.design"
- **THEN** it shows a link icon, the label "Portfolio" and "rafiq.design"

### Requirement: Field visibility
Each of bio, phone, WhatsApp, email, address and every link SHALL have a visibility: Public (anyone who taps the user's card or scans their QR), Saved contacts (only people the user has saved), or Hidden (only the user). Name, occupation and photo SHALL always be public. On Me, each of these SHALL show a compact visibility control with the current choice; activating it SHALL open a menu with Public, Saved contacts and Hidden, the current one marked, and choosing one SHALL apply at once and close the menu. The menu SHALL close on Escape or a tap outside, return focus to its control, and be operable by keyboard. A field with no value SHALL NOT be shown to others regardless of its visibility.

#### Scenario: Change visibility inline
- **WHEN** the user taps the control on the email row and chooses Hidden
- **THEN** the menu closes and the email row shows Hidden

#### Scenario: Keyboard
- **WHEN** a keyboard user opens a visibility menu, moves with the arrow keys and presses Enter
- **THEN** the highlighted choice applies and focus returns to the control

### Requirement: Page actions
Edit profile and Preview SHALL sit on the photo's row, to the right of the photo and just under the card cover, as icon-and-text controls with no button box or fill, at every width. When they do not fit on one line they SHALL wrap, staying right-aligned. There SHALL be no Edit profile or Preview buttons below the profile content.

#### Scenario: Beside the photo
- **WHEN** Me is shown at any width
- **THEN** Edit profile and Preview appear as an icon with text to the right of the photo, under the card

#### Scenario: Nothing below the profile
- **WHEN** the user scrolls to the end of Me
- **THEN** there are no Edit profile or Preview buttons there

### Requirement: Preview as others see it
Me SHALL offer Preview, showing the profile the way a stranger sees it after tapping the user's card or scanning their QR: only Public items, never Saved contacts or Hidden ones. There SHALL be no audience choice in the preview. The preview SHALL keep the top of the profile unchanged (card cover, photo, name, occupation). The bio SHALL sit on the same off-white band as on Me (edge to edge on phones, a rounded panel from 760px), cut to two lines with a Read more control that expands it in place; when the bio fits in two lines there SHALL be no Read more. Below the bio, every Public contact item and link (phone, WhatsApp, email, address, then the links in the user's order) SHALL appear as a tile in a grid, four per row under 760px and six per row from 760px, with no gaps for items that are not shown. Each tile SHALL show its icon with the item's name under it in small type on one line; a name too long for the tile SHALL end in an ellipsis and never spill out of the tile. Each tile SHALL have an accessible name with what it is and its value, show a tooltip with the same on pointer devices, and open its target: phone dials, WhatsApp opens a chat, email opens a new email, address opens a map search for the address, and links open in a new tab (handed to the service's app where the device does that). The preview SHALL show no visibility controls, Add link or row labels. While previewing, the app's bottom navigation bar SHALL be hidden, under 760px the top bar SHALL be hidden too (the preview starts with the card cover), and a bar fixed to the bottom of the screen SHALL hold Edit profile and Close; Close SHALL leave the preview and bring the bottom navigation back, and Edit profile SHALL leave the preview and open the editor. Escape SHALL close the preview.

#### Scenario: What a stranger sees
- **WHEN** phone is Public, email is Saved contacts, WhatsApp is Hidden and one link is Saved contacts, and the user opens Preview
- **THEN** the grid shows the phone tile but no email, WhatsApp or that link tile, and there is no way to switch to another audience

#### Scenario: Long bio
- **WHEN** the bio is longer than two lines
- **THEN** it shows two lines on the off-white band and Read more, and tapping Read more shows the whole bio

#### Scenario: Icon grid
- **WHEN** the preview is shown 393px wide with seven Public items
- **THEN** they appear as icon tiles, four in the first row and three in the second, without text, and tapping the Instagram tile opens the Instagram profile

#### Scenario: Address tile
- **WHEN** the user taps the address tile in the preview
- **THEN** a map search for "Banani, Dhaka" opens in a new tab

#### Scenario: Bottom bar
- **WHEN** the user opens Preview on a phone
- **THEN** the top bar and the bottom navigation bar are gone, the screen starts with the card cover, and Edit profile and Close are fixed at the bottom of the screen

#### Scenario: Close
- **WHEN** the user taps Close in the preview
- **THEN** Me is shown again with visibility controls and actions, and the bottom navigation bar is back

### Requirement: Edit profile
Me SHALL offer Edit profile, opening a form with name, occupation, bio (up to 160 characters, with a remaining-character count), phone, email, address (area and city), and the list of links, where each link has its type, its URL or handle (and a label for Other), and a remove button, plus an Add link button. Name and occupation SHALL be required; Save SHALL stay disabled while either is blank or while a link has no address. Saving SHALL update Me and the cover's printed name and role at once; Cancel SHALL discard changes, including added or removed links. Visibility SHALL be changed on the profile rows, not in this form. Edits SHALL last while the app stays open and reset on reload until there is a backend. Focus SHALL move into the form when it opens and back to Edit profile when it closes. While editing, the app's bottom navigation bar SHALL be hidden and SHALL come back when the editor closes. The form SHALL be laid out as flat sections (basic info: name, occupation, bio; contact; links; main contacts; Save and Cancel) on the off-white band, edge to edge under 760px and a rounded panel from 760px, separated only by hairlines, with no box drawn around a section or around each link; links SHALL be separated from each other by hairlines. The basic info section SHALL sit on the white card surface to mark it as the most important.

#### Scenario: Editing hides the bottom navigation
- **WHEN** the user taps Edit profile
- **THEN** the bottom navigation bar is gone until they Save or Cancel

#### Scenario: Sections without nested boxes
- **WHEN** the editor is open
- **THEN** its sections are split by single hairlines, the basic info section is white, and no link sits in a bordered box

#### Scenario: Add a link
- **WHEN** the user presses Add link, chooses YouTube, types "rafiqbuilds" and saves
- **THEN** the Links section on Me ends with a YouTube link to "youtube.com/@rafiqbuilds", Public by default

#### Scenario: Remove a link
- **WHEN** the user removes the GitHub link and saves
- **THEN** it no longer shows on Me or in any preview

#### Scenario: Required name
- **WHEN** the user clears the name field
- **THEN** Save is disabled

#### Scenario: Cancel
- **WHEN** the user adds a link, edits the bio and presses Cancel
- **THEN** Me shows the previous bio and no new link

### Requirement: Settings behind a gear
The top bar SHALL show a gear icon button, named "Settings" for assistive technology, immediately left of the Me avatar on every page and at every width. It SHALL open the Settings page at `/preview/me/settings`, which SHALL hold the language and theme switches and a way back to Me. On Settings the gear SHALL be marked as the current page; on Me the avatar SHALL be. The Me page itself SHALL NOT show a page label or gear above the profile; the cover is the first thing on it.

#### Scenario: Open settings from anywhere
- **WHEN** the user taps the gear in the top bar on any page
- **THEN** the Settings page opens with the language and theme switches, and the gear is marked as the current page

#### Scenario: Back to profile
- **WHEN** the user taps Back on Settings
- **THEN** Me is shown, starting with the card cover

### Requirement: Main contact buttons
The user SHALL be able to mark up to two contact items or links as main contacts, from the star on the profile rows or the main contacts section of Edit profile; once two are marked, the rest SHALL lock. Main contacts SHALL appear in the preview as labelled buttons under the bio, in the order picked, and SHALL leave the icon grid. Because they are shown to strangers, only Public items SHALL be pickable; an item that is not Public SHALL show its pick control disabled with the hint, and changing a picked item to Saved contacts or Hidden SHALL unpick it.

#### Scenario: Two Public picks both show
- **WHEN** the user marks phone and a Public link as main contacts and opens Preview
- **THEN** both appear as buttons under the bio

#### Scenario: Non-Public item cannot be picked
- **WHEN** email is set to Saved contacts
- **THEN** its main contact control is disabled

#### Scenario: Making a pick private unpicks it
- **WHEN** a main contact is changed to Hidden
- **THEN** it is no longer a main contact and a different item can be picked

### Requirement: Manage and Your posts tabs
On Me, right after the bio, the owner SHALL see two tabs, Manage (selected when Me opens) and Your posts, styled like the Feed tabs (edge to edge with a hairline under them under 760px). Manage SHALL show the main contacts, Contact and Links sections with their controls. Your posts SHALL list, newest first and in the same post layout as the Feed, every feed post made as the profile shown on Me; posts made as another of the user's profiles SHALL NOT appear. With none, it SHALL say so and offer New post. The stranger's preview SHALL have no tabs.

#### Scenario: Your posts
- **WHEN** the user opens Your posts on the Work profile
- **THEN** only the posts made as Work are listed, newest first

#### Scenario: No posts yet
- **WHEN** a new profile has no posts and the user opens Your posts
- **THEN** a short message and a New post button show
