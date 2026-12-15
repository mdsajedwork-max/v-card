## Why

The app has no branded moment on load; it opens straight to content. A short splash that draws the V Card logo in line art and then fills it in gives the app the same crafted first impression as the landing page intro, inside the device container where users actually see the app.

## What Changes

- New splash overlay on the app route (`/preview`, the page the simulator loads in its device frame). It covers the app on load, traces the V Card logo as clean hairlines, crossfades to the solid logo, holds briefly and fades out to reveal the app.
- Motion follows the landing page's line-art style (stroke draw, staggered, then fill), simplified to be smooth and clean: no glowing beam, constant line width, one easing curve, overlapping strokes so it reads as one motion.
- Skippable by any tap, key or wheel input; not shown with reduced motion or without JavaScript; a CSS safety net removes it if the script never runs.
- The simulator shell (`/`) does not show the splash.

## Capabilities

### New Capabilities
- `splash-screen`: the logo line-art splash shown when the app loads: what it shows, its sequence, duration, skip and accessibility behaviour.

### Modified Capabilities

## Impact

- `src/routes/preview/+page.svelte`: mounts the splash.
- New `src/lib/Splash.svelte` and `src/lib/logo-paths.ts` (logo paths copied from `../neos-vcard/src/lib/data/logo-paths.ts`; the landing project stays read-only).
- No new dependencies. Uses existing `js` / `reduced` classes from `src/app.html` and theme tokens from `src/app.css`.
