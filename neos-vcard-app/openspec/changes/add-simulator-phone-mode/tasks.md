## 1. Phone flag and frame

- [x] 1.1 In `src/routes/+page.svelte`, add `phone = new MediaQuery('(width < 760px)')` and `inspecting = inspect && !phone.current`; switch the overlay, inspector panel, capture-listener effect and key handler to `inspecting`; verify `npm run check` passes and `vc-sim` is still written with the unchanged `inspect`
- [x] 1.2 In phone mode, drop the frame's inline width, height and scale so it fills the canvas, remove canvas padding and background, and add `max-nav:hidden` to the header, ruler and resize handles; verify `npm run check` passes and the built `index.html` contains the `max-nav:hidden` classes
- [x] 1.3 Add `padding-bottom: env(safe-area-inset-bottom)` to the simulator root in phone mode; verify `npm run check` passes

## 2. Button and drawer

- [x] 2.1 Move the Simulate bump section into a snippet used by the desktop panel and the drawer, and share one reload action between the toolbar and the drawer; hide the desktop `<aside>` in phone mode; verify `npm run check` passes and the desktop panel still shows Device, Size and Simulate
- [x] 2.2 Add the floating 44px translucent round button (tokens only, `sim_panel` label, `aria-expanded`) shown only in phone mode, opening a native `<dialog>` drawer with `showModal()`; verify `npm run check` passes and grep finds no hex colours in the file
- [x] 2.3 Style the dialog as a 280px left drawer with a dimmed `::backdrop` and a slide-in under `prefers-reduced-motion: no-preference`; close it on backdrop click, Escape, and after Bump or Reload; verify `npm run check` passes

## 3. Verify

- [x] 3.1 Run `npm run check` and `npm run build` with zero errors; the user checks on a phone browser against specs/device-simulator/spec.md
