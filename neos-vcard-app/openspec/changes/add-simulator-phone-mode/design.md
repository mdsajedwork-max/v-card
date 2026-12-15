## Context

The simulator is one file, `src/routes/+page.svelte`: a 280px `<aside>` panel, a header toolbar, a ruler and a dotted canvas holding an iframe of `/preview` that is sized in inline px and scaled with a transform. Bump is a same-origin `postMessage` to the frame; Reload calls the frame's `location.reload()`. Settings persist under `vc-sim`, and the panel already collapses under 860px on mount. The page is prerendered, so the first paint is the desktop markup until hydration.

## Goals / Non-Goals

**Goals:**
- Phone mode inside the existing page with no change to `/preview` or its layout.
- Native browser behaviour for the drawer (focus, Escape, inert background) instead of hand-written code.

**Non-Goals:**
- Device detection by user agent or touch; width is the only signal.
- A draggable button, or the inspector on touch.
- Landscape phones wider than 760px; they get the full simulator.

## Decisions

**Keep the iframe, full size.** In phone mode the frame drops its inline width, height and scale and fills its container. Bump and Reload keep working unchanged and no dev code ships in the app layout. Alternative: redirect phones to `/preview` and put the button there; rejected because it moves simulator tooling into the product's layout.

**Phone flag from `MediaQuery('(width < 760px)')` (`svelte/reactivity`).** Reactive, so crossing the breakpoint switches live (spec: Window crosses the breakpoint). 760px matches `--breakpoint-nav`, where the app itself switches to its phone layout. Alternative: reuse the `innerWidth < 860` mount check; rejected because it is not live and would put 760-860px tablets-in-a-window into phone mode while the app is in its desktop nav.

**Chrome hidden by CSS as well as by the flag.** Header, ruler and handles get `max-nav:hidden` so the prerendered first paint on a phone does not flash the toolbar before hydration. The frame sizing still needs the flag, since its size is inline style.

**Drawer is a native `<dialog>` opened with `showModal()`.** That gives the dimmed `::backdrop`, Escape to close, an inert project behind it and focus return to the opener for free. A click whose target is the dialog element itself (the backdrop area) closes it. The slide is a CSS transform transition with `@starting-style`, inside `prefers-reduced-motion: no-preference`. Alternative: a fixed `<aside>` with a hand-made backdrop, focus handling and key listener; rejected as more code for what the platform does.

**Separate drawer state, not `collapsed`.** The drawer's open state is local and never persisted, so phone mode never writes `collapsed`. The Simulate and Reload controls become snippets rendered in both the desktop panel and the drawer, so the actions are defined once.

**Inspector gated, not cleared.** An `inspecting = inspect && !phone` derived value drives the capture listeners, the overlay, the panel and the key handler; `inspect` itself stays persisted as it was (spec: Inspector and saved settings in phone mode).

**Safe area on the container.** A page inside an iframe gets no safe-area insets, so in phone mode the simulator's own root takes `padding-bottom: env(safe-area-inset-bottom)` (the page already sets `viewport-fit=cover`), and the frame ends above the home indicator.

**Button styling with tokens.** 44px `rounded-pill`, `bg-ground/60` with `backdrop-blur`, 1px `border-line`, `text-ink`, the existing `SidebarLeftIcon` at 20px / 1.5 stroke, fixed at the left edge and vertically centred so it clears the top bar and bottom nav. Label `sim_panel`; `aria-expanded` reflects the drawer.

## Risks / Trade-offs

- [The button covers a 44px strip of project content at the left edge, mid-screen] → acceptable for a test tool; a draggable button can follow if it gets in the way.
- [Brief desktop-sized frame on the very first paint on a phone, before hydration] → chrome is hidden by CSS, so only the frame size flickers while the frame is still loading.
- [Older Safari without `@starting-style`] → the drawer appears without the slide; behaviour is unchanged.
- [Backdrop tap relies on the click target being the dialog element] → the dialog's content fills a padded inner element so taps on the panel never target the dialog itself.
