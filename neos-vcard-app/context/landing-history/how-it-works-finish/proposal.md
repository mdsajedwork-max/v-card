## Why

In "How it works", a step's line art un-draws as soon as the panel slides out to the left, even when scrolling forward. That makes progress feel undone. The finished drawings also stay as bare wireframes, so the section never feels complete.

## What Changes

- Panels that have passed the centre (scrolling down) stay fully drawn. The drawing reverses only when the user scrolls back up past it.
- Once a step's panel settles at the centre and its line art and orange motion are complete, a full-colour mockup fades in under the strokes: card finishes, phone bodies and screens, UI blocks and profile faces.
- The colour fades in over time after settling, not alongside the line trace. Passed panels keep their colour. Scrolling back up past a panel removes it.
- The static fallback (no JS or reduced motion) shows the coloured, finished illustrations.

## Capabilities

### New Capabilities
- `how-it-works-steps`: Draw-in, persistence and colour-finish behaviour of the How it works step illustrations.

### Modified Capabilities
<!-- none -->

## Impact

- `neos-vcard/src/lib/components/sections/HowItWorks.svelte`: one-sided `panel()` progress, plus a `done` flag per panel.
- `neos-vcard/src/lib/components/ui/StepArt.svelte`: new `done` prop and a fill layer per step.
- Uses the existing colour tokens and `static/profiles.svg`. No new dependencies.
