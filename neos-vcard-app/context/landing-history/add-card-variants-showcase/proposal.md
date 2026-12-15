## Why

Visitors need to see every card variant (each colour is its own material) and understand what they are buying. A plain product grid feels generic. A scroll-driven showcase that carries the hero cards into a 3D stack, with a matching spec panel, keeps the premium feel of the intro and makes the product the centre of attention.

## What Changes

- New section 2 (`#cards`) directly after the hero, on the `white` ground inside the section frame.
- **Hero to stack:** as the visitor scrolls out of the hero, the five fan cards travel along a wavy, swinging path, staggered one after another, and stack on the right side of section 2.
- **Pinned showcase:** the section pins while the visitor scrolls through it, one scroll step per card. Each step tips the front card back in 3D behind the stack and brings the next card forward. Scrolling up reverses it smoothly.
- **Spec panel (left):** shows the current card's name, material, a one-line description, spec rows (material, finish, thickness/weight, print method), shared features (NFC, QR backup, works with any phone), a price (`৳___` placeholder), "Order this card" and a "1 / 5" indicator. It changes in sync with the front card.
- **Material textures:** card faces show their material (brushed grain for metal, wood grain for bamboo, flat for PVC).
- Variant data (placeholders until the business confirms):

  | Colour | Material |
  |---|---|
  | Matte black | Soft-touch matte PVC |
  | Ember orange | Anodised metal |
  | Peach | Recycled PVC |
  | Sun yellow | Gold-finish metal |
  | Umber brown | Bamboo (eco) |

- Reduced motion or no JavaScript: no pinning or hero-to-stack travel; the section shows a simple list of card and specs per variant.
- Verification: `npm run check` and `npm run build`; visual testing is manual by the user.

## Capabilities

### New Capabilities
- `homepage-card-showcase`: section 2, the scroll-driven card variant showcase with its spec panel.

### Modified Capabilities
<!-- none: the hero fan stays as specified at rest; the scroll travel belongs to the showcase -->

## Impact

- Code: new `src/lib/components/sections/CardShowcase.svelte`, new `src/lib/data/cards.ts`, `NfcCard.svelte` (texture prop), `+page.svelte` (mount the section), `i18n.svelte.ts` (EN/BN labels).
- The new section takes the `#cards` id.
- No new dependencies. Scroll-linked motion is computed from scroll position with `requestAnimationFrame`.
