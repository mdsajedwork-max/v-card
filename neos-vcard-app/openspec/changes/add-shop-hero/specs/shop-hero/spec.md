## Purpose

Gives the Shop tab a premium, animated hero that shows the cards and their personalisation before the product list.

## ADDED Requirements

### Requirement: Shop hero
The Shop tab SHALL open with a hero above My orders, Cart and the filters: a black stage with the dot field, a headline, and Shop cards, which SHALL filter the list below to cards. The animation SHALL be decorative: the headline and buttons carry the meaning for screen readers.

#### Scenario: Shop cards
- **WHEN** the user taps Shop cards in the hero
- **THEN** the list below shows only cards

### Requirement: Slides play in turn
The hero SHALL hold two slides. The current slide SHALL play its animation once to the end; then the hero SHALL glide to the next slide, which SHALL start from its beginning. After the last slide the hero SHALL return to the first. A progress bar per slide SHALL fill while that slide plays.

#### Scenario: Automatic advance
- **WHEN** slide 1 finishes playing
- **THEN** the hero glides to slide 2 and it starts playing, and slide 2's bar starts to fill

#### Scenario: Wrap round
- **WHEN** slide 2 finishes playing
- **THEN** the hero glides back to slide 1 and it plays again

### Requirement: Manual control
Swiping the hero sideways or tapping a slide's bar SHALL move to that slide and restart it. The bars SHALL be reachable by keyboard and named for their slide.

#### Scenario: Tap a bar
- **WHEN** slide 1 is playing and the user taps slide 2's bar
- **THEN** slide 2 shows and plays from its beginning

### Requirement: Slide 1, Meet V Card
Slide 1 SHALL play the onboarding Meet V Card scene (bamboo enters and spins, the designs fan out, one card turns to X-ray line art and is tapped, the fan gathers), sized to fit the hero.

#### Scenario: Slide 1
- **WHEN** slide 1 plays
- **THEN** the same beats as Meet V Card play, smaller

### Requirement: Slide 2, Your name, engraved
Slide 2 SHALL show a blank card gliding in, a laser line writing the user's profile name on it letter by letter (or "Your name" when the profile has no name), the logo and NFC mark tracing in, the card turning to show an engraved QR code on its back and turning front again, then holding with "Your name, laser engraved." and the starting card price.

#### Scenario: The user's name
- **WHEN** slide 2 plays for a user whose profile name is Rafiq Islam
- **THEN** "Rafiq Islam" is engraved on the card letter by letter

### Requirement: Pausing and reduced motion
The hero SHALL pause while the tab is hidden or the hero is off screen, and continue from where it was. With reduced motion turned on, each slide SHALL show a single still frame, nothing SHALL advance on its own, and slides SHALL change only by swipe or a bar.

#### Scenario: Off screen
- **WHEN** the user scrolls the hero out of view
- **THEN** the animation pauses and resumes when it comes back

#### Scenario: Reduced motion
- **WHEN** a user with reduced motion opens the Shop tab
- **THEN** slide 1 shows still, and slide 2 shows only after a swipe or a tap on its bar
