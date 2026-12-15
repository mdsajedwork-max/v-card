## Why

Opening the app's root URL on a real phone shows the whole desktop simulator shrunk down: toolbar, ruler, dotted canvas and a scaled frame. Testing on a phone needs the project alone, at the phone's real size, with the simulator's tools (Simulate bump, Reload) still within reach.

## What Changes

- Under 760px wide (the app's own nav breakpoint), the root page enters phone mode: the `/preview` frame fills the viewport at the real size, and the toolbar, ruler, canvas background, resize handles and left panel are not shown.
- A translucent, round floating button stays over the project in phone mode and opens the simulator panel as a left side drawer over a dimmed backdrop.
- The drawer holds only the controls that mean something on a real phone: Simulate bump and Reload preview. Device, size, rotate and zoom are not offered, since the frame already is the real viewport.
- The inspector is not available in phone mode; persisted desktop settings (`vc-sim`) are left untouched.
- The frame stays above the phone's bottom safe area, since a page inside an iframe gets no safe-area insets of its own.
- At 760px and wider the simulator is unchanged.

Assumption, recorded because the explore question was not answered: the app stays in the full-screen iframe (so the existing same-origin bump message and frame reload keep working, and no dev tooling enters the `/preview` layout), rather than redirecting phones to `/preview`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `device-simulator`: adds phone mode (full-viewport frame, floating button, side drawer) below 760px. The capability is defined by the unarchived change `add-device-simulator`; this change adds requirements to it and does not alter its existing ones at 760px and wider.

## Impact

- `src/routes/+page.svelte` only: a phone-mode flag, hidden chrome, full-size frame, floating button and drawer.
- No new strings expected (reuses `sim_panel`, `sim_reload`, `sim_bump`, `sim_simulate`); no new dependencies; `/preview` and its layout are not changed.
