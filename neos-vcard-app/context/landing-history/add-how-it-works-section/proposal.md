## Why

Visitors have seen the card, the NFC inside it and the feed. Section 5 explains the whole V Card flow in five steps (tap, phone-to-phone, QR, save, update) so the product is clear end to end. It keeps the page's language (line art with orange tips, mono numbering, hairlines, scroll-linked motion) but switches to a white ground and a sideways track, so it reads as a new chapter after two black sections.

## What Changes

- New section 5 (`#how`) after the V Feed section, on the **white** ground inside the section frame (the header switches back to white automatically).
- **Headline (two-tone):** "How it works." / "One card, five ways to connect."
- **Timeline:** numbers 01 to 05 joined by a hairline across the top; an orange progress line extends to the current step and its number glows orange.
- **Horizontal track (pinned):** five hairline panels slide sideways, one per scroll step. The panel at the centre is fully shown; the neighbours are faded. Each panel has a line-art illustration (dark lines, orange tips, traced in as it arrives), the step number, title and one line of copy, plus a small scroll-driven motion:
  1. **Tap the card:** card tilting onto a phone; orange NFC waves pulse out.
  2. **Mobile connect:** two phones meeting; an orange spark crosses between them.
  3. **Scan QR:** phone camera frame over the card's QR back; orange scan corners lock on.
  4. **Save profile:** phone showing a profile with a "Save contact" button that fills orange, then a tick.
  5. **Update anytime:** a browser window editing a field, with the card beside it; an orange beam runs to the card and its text updates.
- Fully scroll-linked (freezes when scrolling stops, reverses on scroll up), with a 200px hold after step 5.
- **Mobile:** one panel nearly full width, a compact timeline row above, 0.8 viewport per step.
- Reduced motion or no JavaScript: the five panels as a vertical list, drawings complete, no pinning.
- **Copy:** tidied versions of the user's step texts (same meaning, shortened to fit), EN and BN placeholder. *(Recorded assumption: the user didn't choose between the tidied and original wording.)*
- Verification: `npm run check` and `npm run build`; visual testing is manual by the user.

## Capabilities

### New Capabilities
- `homepage-how-it-works`: section 5, the five-step "How it works" horizontal track with line-art illustrations and timeline.

### Modified Capabilities
<!-- none -->

## Impact

- Code: new `src/lib/components/sections/HowItWorks.svelte`, new `src/lib/components/ui/StepArt.svelte` (the five illustrations, reusing `PhoneLineArt` and the card line art), `+page.svelte` (mount after `VFeed`), `i18n.svelte.ts` (EN/BN copy).
- Reuses the existing scroll patterns (pinned sticky stage, rAF progress, ResizeObserver, 200px hold, `pathLength` drawing with orange tips).
- No new dependencies.
