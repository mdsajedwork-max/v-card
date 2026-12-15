## Why

After the comparison, visitors are ready to choose. Section 9 is a calm, simple product grid on white where every card variant can be compared at a glance and bought directly, a quiet close after the more theatrical sections.

## What Changes

- New section 9 (`#materials`) after the comparison section, on the **white** ground, no pinning, no line art.
- **Headline (two-tone):** "Choose your material." / "Premium cards for premium professionals."
- **Grid of five product tiles** (3 then a centred row of 2 on desktop, 2 columns on tablet, 1 on phones), each with:
  - the real card face (`NfcCard` with its finish and texture) on a light `surface-sunken` stage;
  - name, material (brand-ink), the one-line description, price (`৳___` placeholder) with "one-time";
  - a **Buy now** button in the **card's own colour** (matte black, ember orange, peach, sun yellow, umber brown, with readable text on each) ending in a chevron;
  - a **See specifications** text link that simply points to section 2 (`#cards`); no flip, modal or other behaviour.
- **Featured: Matte Black**, with a "Best seller" chip, an orange edge and the design system's glow.
- **Motion:** tiles rise in with a short stagger as the section arrives (scroll-linked, not pinned); hover lifts the tile 4px with a soft shadow, tilts the card face with glare toward the pointer, and slides the chevron.
- Reuses the existing variant data (`cards.ts`) and EN/BN strings (`variants`); adds only the headline, chip, link and button labels.
- Reduced motion or no JavaScript: tiles shown at once; hover styles stay (pure CSS), card tilt off.
- Verification: `npm run check` and `npm run build`; visual testing is manual by the user.

## Capabilities

### New Capabilities
- `homepage-material-grid`: section 9, the card material product grid.

### Modified Capabilities
<!-- none -->

## Impact

- Code: new `src/lib/components/sections/MaterialGrid.svelte`; `+page.svelte` (mount after `Comparison`); `i18n.svelte.ts` (headline, chip, CTA labels). Reuses `NfcCard`, `cards.ts` and the card colour swatches (moved to `cards.ts` so section 2 and section 9 share them).
- No new dependencies.
