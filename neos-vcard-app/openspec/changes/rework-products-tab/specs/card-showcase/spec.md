## MODIFIED Requirements

### Requirement: Scope and reduced motion
Only cards in My gears SHALL move; other owned product types, every Shop tile and contact tiles SHALL stay still. With reduced motion requested, neither the tilt nor the showcase loop SHALL run and the card SHALL be shown flat.

#### Scenario: Reduced motion
- **WHEN** the user's system requests reduced motion and they open Gears on a phone or PC
- **THEN** their card is flat and does not move on hover or on its own

#### Scenario: Shop stays still
- **WHEN** the user hovers a card in Shop at 1440px wide
- **THEN** that card does not tilt

#### Scenario: Owned keychain stays still
- **WHEN** the user owns a keychain and views My gears on a phone
- **THEN** the keychain visual does not animate while their card does
