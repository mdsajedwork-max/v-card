## MODIFIED Requirements

### Requirement: Contact tile content
Each tile SHALL be a contact panel on the card surface with a hairline border and medium radius. Across its top, the panel SHALL show a band in the contact's card finish and material carrying the V Card logo and NFC mark, without the contact's name. A round avatar of the contact SHALL overlap the band's lower edge. Below, the panel SHALL show the contact's name as the most prominent text, then their occupation and city in muted text, then a hairline, then a row with their phone number and the contact actions. The band and avatar SHALL be decorative to assistive technology; the text carries the information. The information SHALL take more of the tile's height than the band. The panel SHALL lift slightly on hover, and SHALL not move with reduced motion.

#### Scenario: Tile for a contact
- **WHEN** Home shows Farzana Akter, a doctor in Sylhet with an ember metal card and number +880 1812-345678
- **THEN** her panel has an ember metal-textured band with the V Card logo and NFC mark, her avatar overlapping it, "Farzana Akter" as the largest text, "Doctor · Sylhet" below it, and "+880 1812-345678" with Call and WhatsApp actions at the bottom

#### Scenario: Screen reader
- **WHEN** a screen reader moves through a tile
- **THEN** it reads the name, occupation, city, number and the two action names, and does not read the band or avatar

#### Scenario: Information leads
- **WHEN** a tile is shown 393px wide
- **THEN** the band is shorter than the information area below it and no name appears on the band

### Requirement: Call from the tile
Each tile SHALL offer a Call action that starts a call to the contact's number and a WhatsApp action that opens a WhatsApp chat with that number. The phone number text SHALL also start a call. Both actions SHALL have accessible names that include the contact's name. No other part of the tile SHALL be interactive in this change.

#### Scenario: Call
- **WHEN** the user taps Call on Farzana Akter's tile on a phone
- **THEN** the dialler opens with +8801812345678

#### Scenario: WhatsApp
- **WHEN** the user taps WhatsApp on Farzana Akter's tile
- **THEN** a WhatsApp chat with 8801812345678 opens in a new tab or the WhatsApp app

#### Scenario: Action names
- **WHEN** a screen reader reaches the WhatsApp action on Farzana Akter's tile
- **THEN** it announces "WhatsApp Farzana Akter"
