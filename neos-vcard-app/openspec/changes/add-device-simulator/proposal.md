## Why

The app needs a way to check the project's responsiveness while it is being built, without browser dev tools. A device simulator at the app root lets the user set a viewport size (a preset or a custom width and height) and see the real project render at that size, inside chrome that follows the V Card design system.

## What Changes

- The app root (`/`) becomes the device simulator: a left panel, a toolbar and a canvas.
- The project moves to its own route, `/preview`. Today's "Coming soon" placeholder moves there unchanged. What the project contains is out of scope.
- The canvas shows `/preview` in a frame sized to the chosen viewport, so the project's media queries and breakpoints respond to that size.
- The panel offers device presets (Phone 1, iPhone 15, iPad, Galaxy Tab S9, MacBook Air M1, MacBook Air M2), plus custom width and height inputs and rotate. The toolbar offers zoom (Fit and 100%).
- The frame can be resized by dragging. It snaps to the design system's breakpoints (640, 760, 860, 1264), and a ruler marks those breakpoints.
- The panel collapses so the canvas can take the full width.
- The last settings are remembered on this device.

## Capabilities

### New Capabilities
- `device-simulator`: the root-page simulator that sizes, zooms and controls a live preview of the project.

### Modified Capabilities
<!-- none: this app has no specs yet -->

## Impact

- `src/routes/+page.svelte`: replaced by the simulator.
- `src/routes/preview/+page.svelte`: new; holds the current placeholder page.
- `src/lib/i18n.svelte.ts`: new strings for the simulator chrome.
- No new dependencies. Icons come from the already-installed `@hugeicons/svelte`.
- The static build gains a second prerendered page (`/preview`).
