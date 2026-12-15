## Purpose

Section 3 of the homepage: a scroll-linked explainer that turns the last card from section 2 into an X-ray line drawing of its NFC antenna and chip, and explains what NFC is.

## ADDED Requirements

### Requirement: Explainer content
Section 3 SHALL sit directly after the card showcase, with id `nfc`, on the `black` ground inside the section frame. When fully revealed it SHALL show, centred: a two-tone title ("One tap. That's NFC."), the line-art card at about 1.15x the showcase card size, a short explanation of what NFC is, and three facts (works within about 4 cm; needs no battery; every modern phone reads it, with a QR code as backup). All text SHALL be available in English and Bangla and SHALL be real text in the page.

#### Scenario: Final state
- **WHEN** the visitor has scrolled through section 3's animation
- **THEN** the title is above the line-art card, the explanation and three facts are below it, all centred on a black ground

#### Scenario: Bangla
- **WHEN** the language is বাংলা
- **THEN** the title, explanation and facts show in Bangla

### Requirement: Card handoff from section 2
When section 2 has shown its last variant, its front card (the umber card) SHALL detach and follow the scroll into section 3, while the remaining cards stay in section 2's stack and scroll away with it. Scrolling back up SHALL return the card to the front of section 2's stack.

#### Scenario: Handoff
- **WHEN** the visitor scrolls past section 2's last variant
- **THEN** only the front card travels down with the scroll, and the other four stay behind in section 2

#### Scenario: Return
- **WHEN** the visitor scrolls back up into section 2
- **THEN** the card travels back and is again the front card of the stack

### Requirement: X-ray line-art morph
Section 3 SHALL be black from the start (no background transition). While the card travels, it SHALL change from its coloured face into a line drawing of itself that matches the real card: the same outline and corner radius, the logo and NFC mark traced at the same positions, and the name and meta line in outline type at the same position and size, plus the NFC antenna coil inside and the chip in the brand colour. The colour, texture and shadow fade out while the lines draw in, and each line SHALL be drawn by a glowing brand-colour beam at its leading tip. When the card lands, a soft brand-coloured pulse SHALL run along the coil.

#### Scenario: Mid-morph
- **WHEN** the visitor stops scrolling halfway through the travel
- **THEN** the card is part-coloured and part-drawn, the orange beams sit at the tips of the half-drawn lines, and nothing continues to move

#### Scenario: Landed
- **WHEN** the travel completes
- **THEN** only the line drawing remains, matching the real card (outline, logo, NFC mark, name) with the coil and orange chip inside, centred and about 1.15x larger, and no beams remain

### Requirement: Scroll-linked motion
Every step of the handoff, morph, landing, text reveal and coil pulse SHALL be a function of scroll position: it advances only while the visitor scrolls, freezes when scrolling stops, and reverses exactly when scrolling up. Only transform, opacity, colour and stroke properties SHALL animate.

#### Scenario: Reverse
- **WHEN** the visitor scrolls up from the landed state
- **THEN** the text lowers and fades, the lines un-draw, the colour returns and the card travels back up to section 2 in reverse order

### Requirement: Accessible fallback
When reduced motion is requested or JavaScript is unavailable, section 3 SHALL render as a static black section showing the finished line-art card, title, explanation and facts, with no pinning or travel. The line drawing SHALL be decorative, with one accessible description of what it shows.

#### Scenario: Reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** section 3 shows the final state immediately and does not pin or animate
