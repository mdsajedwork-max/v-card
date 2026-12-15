## 1. Flip mechanics

- [x] 1.1 In `CardShowcase.svelte`, wrap each card's faces in a `.turn` element, add `flipped` / `showBack` / `dir` state, the rotateY transition for the front card, and the midpoint face swap (back mirrored with `scaleX(-1)`). Verify `npm run check` passes.
- [x] 1.2 Add the resting check and the reset effect: flipping only when the section rests on a card, auto-unflip when the scroll moves. Verify `npm run check` passes.

## 2. Input

- [x] 2.1 Make the stack itself a `role="button"` (`aria-label`, `aria-pressed`, `touch-action: pan-y`, Enter/Space handler) so NfcCard tilt keeps working with pointerdown/pointerup handling: under 8px is a click, a horizontal move over 30px is a swipe with direction. Keyboard comes from the native button. Keep or document NfcCard tilt behaviour. Verify `npm run check` passes.

## 3. Hint and copy

- [x] 3.1 Add en and bn strings for the hint (touch and mouse variants) and the flip label, and the mono hint under the stack that hides after the first flip. Verify `npm run check` and `npm run build` pass.

## 4. Verification

- [x] 4.1 Hand off to the user for manual checks: tap, click, keyboard and swipe flips; vertical swipe still scrolls; a flipped card resets on scroll; the hint fades after the first flip; the reduced-motion list is unchanged. (manual checks pending with user)
