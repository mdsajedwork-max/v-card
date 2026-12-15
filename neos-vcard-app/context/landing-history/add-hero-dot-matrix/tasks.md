## 1. Component

- [x] 1.1 Create `neos-vcard/src/lib/components/ui/DotMatrix.svelte`: canvas sized to its parent with devicePixelRatio scaling, `aria-hidden`, `pointer-events-none`
- [x] 1.2 Compute the dot grid, triangle mask and centre/base falloff on mount and resize; draw static dots
- [x] 1.3 Read the brand colour from `--brand`

## 2. Ripple

- [x] 2.1 Add pointer-move ring spawning (throttled) and click ring, filtered to the stage bounds
- [x] 2.2 Apply ring bumps to dot radius and alpha; run the frame loop only while rings exist
- [x] 2.3 Pause with IntersectionObserver when offscreen

## 3. Fallbacks and integration

- [x] 3.1 Skip listeners and animation for reduced motion and coarse pointers (static draw only)
- [x] 3.2 Mount in `Hero.svelte` inside `.stage`, behind `.fan`, over/instead of the glow; confirm no animation on load
- [x] 3.3 Run `npm run check` and `npm run build`; review at 360px and desktop widths
