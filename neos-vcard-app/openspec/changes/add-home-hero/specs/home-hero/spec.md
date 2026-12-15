## ADDED Requirements

### Requirement: Hero content
Home SHALL open with a hero above the contact search. The hero SHALL show, in this order: the user's own V Card with its live motion, printed with the active profile's name and occupation; a strip of three totals, each with its label and its change from a week ago (for example "+11%", or "-3%" muted): Engagement (likes, comments, shares and other reactions to the user's posts and profile, added up), Saved you (people who saved this profile) and You saved (the user's saved contacts), with a note that the change is from last week; and two actions, Share card and My QR. There SHALL be no greeting. The card SHALL be the owned card tied to the active profile in Gears, or the user's first owned card when none is tied. Every text SHALL be available in English and Bangla, with numbers in the app's language.

#### Scenario: Active profile on the card
- **WHEN** the user opens Home with Work active
- **THEN** the hero shows the card printed "Rafiq Islam" and "Founder", with Work's numbers under it, and no greeting

#### Scenario: Card tied to the active profile
- **WHEN** the metal card is tied to the Photography profile and Photography is active
- **THEN** the hero shows the metal card printed with the Photography profile

#### Scenario: Bangla
- **WHEN** the app is in Bangla
- **THEN** the labels and numbers are in Bangla

### Requirement: Weekly numbers
You saved SHALL be the real number of the user's saved contacts and SHALL change at once when a contact is saved or removed. Until there is an analytics backend, Engagement and Saved you SHALL be sample values per profile that stay the same while the app is open, and so SHALL the number of contacts saved this week (used for You saved's change). A change SHALL be shown as a signed whole percentage; a rise SHALL use the positive colour with an up arrow and a fall SHALL be muted with a down arrow. Each number SHALL have an accessible name that reads the value, label and change together.

#### Scenario: Saving a contact
- **WHEN** the user saves someone after a bump
- **THEN** You saved goes up by one

#### Scenario: Switching profile changes the numbers
- **WHEN** the user makes the Photography profile active and returns to Home
- **THEN** the hero shows Photography's card print, Engagement and Saved you, and You saved is unchanged

### Requirement: Hero actions
Share card SHALL open the device share sheet with the active profile's name and link, or, where sharing is not available, copy the link and confirm with a short message. My QR SHALL open the QR page.

#### Scenario: Share without a share sheet
- **WHEN** the user taps Share card in a browser without a share sheet
- **THEN** the profile link is copied and a short "Link copied" message appears

### Requirement: Hero layout
Under 760px the hero SHALL fill about half the screen height below the top bar (never less than its content), with the content stacked: card, numbers, actions. From 760px the hero SHALL be two columns: the card on the left, and the numbers and actions on the right, vertically centred. The contact search and list SHALL follow the hero unchanged, and the alphabet rail SHALL still jump to the list's letters.

#### Scenario: Phone
- **WHEN** Home is shown 393px wide
- **THEN** the hero takes about half the screen and the search sits right under it

#### Scenario: PC
- **WHEN** Home is shown 1440px wide
- **THEN** the card is on the left and the numbers and actions are on the right

### Requirement: Hero motion
The hero's motion SHALL be subtle and run once per visit to Home: the numbers and actions fade and rise in, and the numbers count up from zero to their values over about a second. A faint field of 0 and 1 glyphs in the brand colour SHALL sit behind the card, strongest around it; a tap or click on the card SHALL send one ripple out through the field from the card and give the card a small spring. As the user scrolls past the hero, it SHALL ease slightly smaller and fainter. Every 7 seconds the card SHALL turn into the landing page's X-ray of the card for 3 seconds: the card fades out, its line art (outline, antenna coil, chip, logo, NFC mark, name and occupation) traces itself in with a glowing brand-colour beam, a signal runs once around the coil, then the line art fades and the real card returns. Under reduced motion there SHALL be no fade, count, ripple, spring, X-ray or scroll effect: the final state is shown at once and the card keeps no motion. The field SHALL be decorative and hidden from screen readers.

#### Scenario: First load
- **WHEN** the user opens Home
- **THEN** the numbers fade in and count up once

#### Scenario: Tap the card
- **WHEN** the user taps the card in the hero
- **THEN** one ripple runs through the dot field from the card and the card springs slightly

#### Scenario: X-ray every 7 seconds
- **WHEN** the user stays on Home
- **THEN** every 7 seconds the card shows its X-ray line art for 3 seconds, then the real card again

#### Scenario: Reduced motion
- **WHEN** reduced motion is on
- **THEN** the hero shows the final numbers at once and nothing moves
