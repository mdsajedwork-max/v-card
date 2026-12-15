## Context

`CardShowcase.svelte` renders each card as `.scard` with two faces (`face-front` and `face-back`, `NfcCard side="back"`). The scroll animation sets `.scard`'s transform (rotateX tumble) every frame from scroll progress `p`. Which face shows is decided by a class (`.back`), not `backface-visibility`, because Chrome and Firefox disagree inside scroll-driven 3D transforms. The back face is mirrored with `scaleY(-1)` for the X-axis tumble. The scroll snap guarantees rest at integer `p`, and `current` is the front card index.

## Goals / Non-Goals

**Goals:** a manual flip that never fights the scroll transform; works with touch, mouse and keyboard.
**Non-Goals:** flipping non-front cards; changes to the static list; flipping during the snap glide.

## Decisions

- **Separate inner wrapper:** each `.scard` gets an inner `.turn` element. Only the front card's `.turn` receives `rotateY(±180deg)` via a CSS transition (~600ms, `--ease-in-out`). The scroll keeps owning `.scard`'s transform, so the two never conflict.
- **Face swap at the midpoint:** a `flipped` state flips immediately (drives the rotation). A `showBack` state flips after half the duration (`setTimeout`). `showBack` hides the front face and shows the back face, with the back mirrored by `scaleX(-1)` for the Y-axis turn. This avoids `backface-visibility`, consistent with the existing approach.
- **Direction:** `dir = ±1` from the swipe sign (click and keyboard use +1). Rotation is `rotateY(${dir * 180}deg)` when flipped and `0` otherwise.
- **Resting check:** a flip is allowed only when `Math.abs(p - Math.round(p)) < 0.01` and `tr >= 1` (the hero travel is done).
- **Reset:** a `$effect` watching `current` and the resting state clears `flipped` and `showBack` (after the half-time) when the section is no longer resting.
- **Pointer handling** (on the stack, `touch-action: pan-y` so vertical touch still scrolls):
  - `pointerdown` records x/y.
  - `pointerup`: if `|dx| > 30` and `|dx| > |dy|`, it's a swipe and flips with `dir = sign(dx)`. If the total movement is under 8px, it's a click and flips. Otherwise nothing happens.
  - The `click` event is not used, so a drag never double-fires.
- **Button semantics:** the stack element itself is `role="button"` (`tabindex=0`, `aria-label` "Flip card", `aria-pressed`), with an Enter/Space handler. Using the stack rather than a transparent overlay lets pointer events reach NfcCard, so its mouse tilt keeps working. The rotateY includes `perspective(1200px)` because `.scard`'s own transform flattens 3D for its children.
- **Hint:** a mono caption under the stack. The text depends on `matchMedia('(hover: hover) and (pointer: fine)')`. It hides after the first flip (a `hinted` state; no persistence beyond the page visit).

## Risks / Trade-offs

- [The button overlay could block the card's mouse-tilt effect (NfcCard `tilt`)] → Keep tilt by giving the overlay `pointer-events` only for the gestures, or accept losing tilt on the front card. Verify during implementation; if tilt breaks, forward pointer moves or drop tilt for the front card.
- [A swipe on touch that starts vertical then goes sideways] → The `|dx| > |dy|` check decides the swipe on release; `pan-y` lets the browser scroll vertically meanwhile.
- [The CardCursor widens over the button] → Desired: it signals that the card is interactive.
