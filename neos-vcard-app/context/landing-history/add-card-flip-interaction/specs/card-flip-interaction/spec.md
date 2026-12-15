## Purpose

Lets visitors flip the front card in the card showcase (section 2) to see its back side, by tap, swipe or keyboard.

## ADDED Requirements

### Requirement: Flip by tap, click or keyboard
While the card showcase rests on a card, activating the front card (click, tap, Enter or Space) SHALL turn it side to side to show its back over a visible duration. Activating it again SHALL turn it back to its front. The stack SHALL be exposed as a button with an accessible "Flip card" label and a pressed state.

#### Scenario: Tap
- **WHEN** the user taps the front card while the section is resting on it
- **THEN** the card turns over horizontally and shows its QR back

#### Scenario: Keyboard
- **WHEN** the stack has focus and the user presses Enter
- **THEN** the card flips and the button reports pressed

### Requirement: Flip by horizontal swipe or drag
A horizontal swipe (touch) or drag (mouse) on the front card longer than a small threshold SHALL flip the card in the direction of the swipe. Movement under the threshold SHALL count as a click. Vertical touch movement SHALL scroll the page as before.

#### Scenario: Swipe left
- **WHEN** the user swipes left across the front card
- **THEN** the card turns over toward the left

#### Scenario: Vertical swipe on touch
- **WHEN** the user swipes up on the card on a phone
- **THEN** the page scrolls (and snaps to the next card) and the card does not flip

#### Scenario: Drag does not double-fire
- **WHEN** the user drags the card sideways with a mouse and releases
- **THEN** the card flips once

### Requirement: Only while resting, reset on scroll
Manual flipping SHALL only be possible while the section rests on a card. When the scroll moves away from that card, a manually flipped card SHALL return to its front.

#### Scenario: Scroll on
- **WHEN** the front card is flipped and the user scrolls to the next card
- **THEN** the flipped card turns back to its front as the scroll begins

### Requirement: Flip hint
Under the stack a small hint SHALL read "Tap to flip" on touch devices and "Click or drag to flip" with a mouse. It SHALL fade out after the first manual flip and stay hidden for the rest of the visit.

#### Scenario: First flip
- **WHEN** the user flips a card for the first time
- **THEN** the hint fades out and does not return

### Requirement: Static fallback unchanged
Without JavaScript or with reduced motion, the static card list SHALL be unchanged.

#### Scenario: Reduced motion
- **WHEN** the page renders with reduced motion
- **THEN** no flip control or hint is shown
