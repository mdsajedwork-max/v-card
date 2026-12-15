## Why

Section 3 explains NFC with an X-ray of the card. Adding two hands holding phones that reach toward the card, drawn in the same line-art style, shows what NFC actually does (phone meets card) without more text. The illustration exists already (`static/hand with phone.svg`).

## What Changes

- Two line-art hands holding phones in section 3, one on each side, placed **outside the frame lines** and reaching toward the card. The right hand is mirrored (the source art already points right) so both phones point inward; each tilts about 15 degrees toward the card. Arms run off the screen edge and bottom.
- The art comes from `static/hand with phone.svg`, converted to line art: background, leaf shapes, screen glare and shading layers removed; hand, cuff, sleeve and phone kept as white outlines, each filled with the section's black so lines behind the phone stay hidden.
- **Bottom-to-top trace, scroll-linked:** each hand draws itself the same way as the card's X-ray: every outline traces along its path, led by a glowing orange tip, starting from the sleeve and working up to the phone. It is slower than the card (36% to 98% of section 3's scroll progress), freezes when scrolling stops and reverses when scrolling up. No horizontal scan line.
- **Only where there is room:** the hands show only when the space outside the frame lines is wide enough (viewport about 1456px and wider). Below that (most laptops, tablets, phones) they are hidden; section 3 is unchanged there. *(Assumption recorded: the user did not pick between hide / cross inside / peek; hiding keeps the hands strictly outside the frame lines.)*
- Reduced motion or no JavaScript: hands shown fully drawn (on wide screens), no sweep.
- Verification: `npm run check` and `npm run build`; visual testing is manual by the user.

## Capabilities

### New Capabilities
- `homepage-nfc-hands`: line-art hands with phones beside section 3's card, outside the frame lines, drawn bottom-to-top with scroll.

### Modified Capabilities
<!-- none: section 3 (homepage-nfc-explainer) is still in the unarchived change add-nfc-explainer-section -->

## Impact

- Code: new `src/lib/components/ui/HandLineArt.svelte` (cleaned paths generated once from the static SVG); `NfcExplainer.svelte` (place both hands, drive the sweep from its existing scroll progress `q`). `static/hand with phone.svg` stays as the source and is not served.
- Depends on `add-nfc-explainer-section` (implemented, not archived).
- No new dependencies.
