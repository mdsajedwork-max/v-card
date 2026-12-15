## Why

After seeing the card variants, visitors need to understand what makes the card work. Section 3 explains NFC by showing it: the last card from section 2 turns into an X-ray line drawing that reveals the antenna coil and chip inside, then sits centre stage under a short explanation. It continues the same scroll-linked motion language as the hero-to-section-2 travel.

## What Changes

- New section 3 (`#nfc`) after the card showcase, on the **black** ground.
- **Handoff:** when section 2 finishes, its front card (umber, the last variant) detaches and follows the scroll; the other four cards stay in section 2's stack and scroll away with it.
- **X-ray morph:** section 3 is black from the start. While travelling, the card's colour, texture and shadow fade out as a white line drawing of the same card draws in (outline, traced logo and NFC mark, name in outline type) together with the NFC antenna coil and the orange chip inside. A glowing orange beam leads every line as it draws.
- **Landing:** the line-art card settles in the centre at about 1.15x; the title rises in above it ("One tap. That's NFC.") and the explanation plus three short facts below it. A soft orange pulse runs through the coil at the end.
- **Fully scroll-linked:** every step is tied to scroll position. Stopping the scroll freezes the animation mid-way; scrolling up reverses it exactly.
- Reduced motion or no JavaScript: a static black section with the finished line-art card, title and text.
- English and Bangla copy (placeholder until a native copywriter reviews it).
- Verification: `npm run check` and `npm run build`; visual testing is manual by the user.

## Capabilities

### New Capabilities
- `homepage-nfc-explainer`: section 3, the scroll-linked X-ray NFC explainer, including the handoff of section 2's front card.

### Modified Capabilities
<!-- none in the main specs: section 2 (homepage-card-showcase) is still in the unarchived change add-card-variants-showcase; its handoff behaviour is specified here -->

## Impact

- Code: new `src/lib/components/sections/NfcExplainer.svelte` and `src/lib/components/ui/NfcLineArt.svelte`; `CardShowcase.svelte` (hide its front card during the handoff and expose the front card's resting rect); `+page.svelte` (mount the section); `i18n.svelte.ts` (EN/BN copy).
- Depends on `add-card-variants-showcase` being in place (it is implemented but not yet archived).
- No new dependencies.
