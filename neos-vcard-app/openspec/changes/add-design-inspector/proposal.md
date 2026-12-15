## Why

Developers building the project in the simulator need the real CSS values of what they see (box model, gaps between elements, type, colour) without opening browser dev tools. Those values should be easy to copy and should match what a real device of that size gets. A Figma Dev Mode style inspector in a right-hand panel provides this, and it can also map values back to the V Card design tokens.

## What Changes

- An **Inspect** toggle in the simulator toolbar. When it is on, a right-hand inspector panel opens beside the canvas, and pointer input over the preview selects elements instead of using the page.
- Hovering an element outlines it with its size. Clicking selects it and shows its margin and padding on the preview.
- With an element selected, hovering another shows the distances between them in px.
- The inspector panel shows the selected element's tag, ancestor breadcrumb, size, box model, layout (display, direction, gap, alignment), typography, colours, border, radius, shadow, opacity and class list.
- Every value copies on click. Each section can also be copied as CSS.
- Values are matched to design tokens where possible (for example `#aa4c0e` → `--brand-ink` / `text-brand-ink`), and values that match no token are flagged.
- All values are CSS px measured inside the preview, so they ignore simulator zoom and equal what a real device of the simulated size gets. The panel notes what the simulator does not reproduce (hover capability, mobile browser toolbars, device pixel ratio, safe areas).
- Values stay live while the frame is resized or the preview scrolls.
- Keyboard navigation: parent, child and sibling selection, and Esc to clear.
- Inspect only: values cannot be edited.

## Capabilities

### New Capabilities
- `design-inspector`: inspecting, measuring and copying the design values of elements rendered in the simulator preview.

### Modified Capabilities
<!-- none: device-simulator is still an unarchived change (add-device-simulator); this change builds on it without altering its requirements -->

## Impact

- Depends on `add-device-simulator` (simulator at `/`, project at `/preview`).
- `src/routes/+page.svelte`: Inspect toggle, the right panel slot, the overlay layer over the frame, and `inspect` added to the saved settings.
- New `src/lib/inspector/`: reading element values, token lookup, distance maths, the overlay and the panel.
- `src/lib/i18n.svelte.ts`: inspector strings (en and bn).
- The project at `/preview` is not modified; the inspector only reads it.
- No new dependencies.
