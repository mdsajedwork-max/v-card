## Why

Section 2 shows the card's back (QR code) only for a moment during the scroll tumble. Visitors can't inspect the back of the card they're looking at. A direct tap or swipe to flip makes the card feel physical and shows the QR fallback.

## What Changes

- The front card in the section 2 stack can be flipped to its back, and back again, by click/tap, by a horizontal swipe or drag (touch and mouse), or with Enter/Space.
- The manual flip turns the card side to side (rotateY), distinct from the scroll tumble (rotateX) that means "next card". A swipe turns the card in the swipe direction.
- Only while the section is resting on a card. A flipped card turns back to its front automatically as soon as the scroll moves to another card.
- Vertical touch gestures keep scrolling the page (and snapping).
- A small mono hint under the stack ("Tap to flip" on touch, "Click or drag to flip" on mouse) fades out after the first flip.
- Static fallback (no JS or reduced motion) is unchanged.

## Capabilities

### New Capabilities
- `card-flip-interaction`: Manual flip of the section 2 front card to show its back.

### Modified Capabilities
<!-- none -->

## Impact

- `neos-vcard/src/lib/components/sections/CardShowcase.svelte` (state, pointer/keyboard handlers, inner flip wrapper, hint, styles).
- i18n strings for the hint and the button label (`neos-vcard/src/lib/i18n.svelte.ts`, en + bn).
