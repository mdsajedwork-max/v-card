## MODIFIED Requirements

### Requirement: Hero content
The hero SHALL use the `white` ground and show, centred:
- the page's only `h1`: a two-tone `display-xl` headline at most 880px wide, "Your whole profile, one tap away." in `ink` followed by "Order a card, set it up, and start sharing in minutes." in `ink-muted`
- a one-line `body-lg` lead in `ink-muted`, at most 560px wide
- the primary "Order a card" with a chevron, and the secondary "See live demo" without one

All copy SHALL be available in English and Bangla. The Bangla headline is "এক ট্যাপেই আপনার পুরো পরিচয়।" followed by "অর্ডার করুন, সেটআপ করুন, শেয়ার করুন।", and the buttons are "কার্ড অর্ডার করুন" and "লাইভ ডেমো দেখুন".

#### Scenario: Primary action
- **WHEN** the visitor activates "Order a card"
- **THEN** the page moves to the `#programs` anchor

#### Scenario: Secondary action
- **WHEN** the visitor activates "See live demo"
- **THEN** the page moves to the `#build` anchor

#### Scenario: Bangla
- **WHEN** the language is বাংলা
- **THEN** every hero string, including the card fan's accessible description, is in Bangla and the headline uses `bn-display`

### Requirement: Hero layout
The hero SHALL stack the headline block above the card fan, centred inside the section frame, with 128px top padding on desktop. Under 640px the buttons SHALL stack at full width and the fan SHALL show three cards.

#### Scenario: 360px viewport
- **WHEN** the page is viewed at 360 x 800
- **THEN** the headline, stacked buttons and a three-card fan fit with no horizontal scroll

### Requirement: Card visual
The hero SHALL show a fan of five NFC card faces at a 1.586:1 ratio with `radius-lg`, in the finishes matte, ember, peach, sun and umber, resting with `shadow-card` over a soft `glow-brand`. Each face SHALL show the wordmark, an NFC mark and a sample Bangladeshi name with one meta line, in the text colour that fits its finish (`art-cream` on matte and umber, `on-brand`-dark on ember, peach and sun). Faces SHALL have no chip. The fan SHALL expose one accessible description, and the individual faces SHALL be hidden from assistive technology.

#### Scenario: Static rendering
- **WHEN** JavaScript has not loaded yet
- **THEN** the fan, glow and all hero copy are visible in their resting positions

### Requirement: Card tilt
On devices with a fine pointer, the fan SHALL spread wider on hover and drift a few pixels toward the pointer, and the card under the pointer SHALL tilt by at most 9 degrees with a soft glare. Everything SHALL return to rest when the pointer leaves.

#### Scenario: Pointer leaves
- **WHEN** the pointer moves off the fan
- **THEN** the cards ease back to their resting fan within 360ms

#### Scenario: Reduced motion
- **WHEN** reduced motion is requested
- **THEN** the fan neither spreads, drifts nor tilts

### Requirement: Hero reveal and performance
The hero SHALL play the page's single orchestrated reveal: the headline, actions and card fan rise in with a 70ms stagger over 600ms. Content SHALL be readable immediately when reduced motion is set or JavaScript is unavailable. Hero effects SHALL animate only transform and opacity.

#### Scenario: First paint
- **WHEN** the page loads
- **THEN** the headline, actions and fan rise in once in order, and nothing else on the page animates on load

#### Scenario: No JavaScript
- **WHEN** JavaScript is disabled
- **THEN** all hero content is visible without waiting for the reveal

## REMOVED Requirements

### Requirement: Tap ripple
**Reason**: In the V Card design system the tap rings belong to the tap demo in the "Why V Card" feature section, not the hero.
**Migration**: Re-specify it as a three-ring tap demo when the "Why V Card" section is built.
