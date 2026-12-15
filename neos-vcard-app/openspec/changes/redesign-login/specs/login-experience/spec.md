## ADDED Requirements

### Requirement: Card stage
The login page SHALL show a dark stage holding a V Card drawn as X-ray line art (outline, chip, antenna coil, logo, NFC mark) over a faint field of 0 and 1 glyphs in the brand colour. Under 760px the stage SHALL take the top part of the screen with the form below it; from 760px the stage SHALL take the left half and the form the right half. On open, the card's line art SHALL trace itself in once. The stage SHALL be decorative and hidden from screen readers.

#### Scenario: Phone
- **WHEN** the login page opens 393px wide
- **THEN** the dark stage with the tracing card fills the top of the screen and the form sits below it, all on one screen

#### Scenario: PC
- **WHEN** the login page opens 1440px wide
- **THEN** the stage is on the left and the form on the right

### Requirement: The card responds to the form
While the user types in the phone-or-email field, the card's name line SHALL show the typed text traced in outline, and each keystroke SHALL send a small ripple through the glyph field. When the password field is focused, the card's NFC mark SHALL pulse and the card SHALL turn slightly away; when the password is shown with the eye button, the card SHALL turn back. When Sign in fails because a field is blank, the card SHALL give one short shake and the message SHALL show under the form as now.

#### Scenario: Typing the email
- **WHEN** the user types "rafiq" in the phone-or-email field
- **THEN** the card's name line reads "rafiq" in outline and the field ripples with each letter

#### Scenario: Blank sign-in
- **WHEN** the user clears the password and taps Sign in
- **THEN** the card shakes once and the "Enter your phone or email and your password" message shows

### Requirement: Sign-in moment
When Sign in succeeds, the X-ray card SHALL fill into the real coloured card with a matrix ripple from the card, then the card SHALL lift away and Home SHALL open, all within about 1.2 seconds. The form SHALL keep working with the keyboard and screen readers throughout; Sign in SHALL not be blocked by the animation.

#### Scenario: Sign in
- **WHEN** the user taps Sign in with the demo account filled in
- **THEN** the card fills with colour, a ripple runs out, and Home opens

### Requirement: Reduced motion
Under reduced motion the stage SHALL show the finished card still, with no tracing, ripples, turning, shaking or fill; Sign in SHALL open Home at once.

#### Scenario: Reduced motion
- **WHEN** reduced motion is on and the user signs in
- **THEN** nothing on the stage moves and Home opens at once
