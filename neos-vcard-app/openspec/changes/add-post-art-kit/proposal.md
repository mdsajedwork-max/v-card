## Why

The new-post type list grew from 5 to 28, but only the first 5 types have post art (3 looks each), so most posts can only be plain text. The 15 existing scenes are tiny two- or three-layer drawings with small, identical CSS loops; they snap back to rest whenever a card crosses half-visible, two loops restart with a visible jump, scenes pop in, and nothing answers a tap or a tilt. Post art is where a career update feels worth celebrating, so it should be rich, smooth and alive on a phone.

## What Changes

- **A motion kit instead of hand-drawn scenes.** A look = one **picture** (the post type's own line-art icon) + one **motif** (an animated pattern) + one **palette**. Six motifs: **Burst**, **Orbit**, **Rise**, **Draw**, **Confetti**, **Signal**.
- **Every one of the 28 post types gets at least 3 looks**; motifs are shared, so each type offers all six, its best three first.
- **Three depth layers** per look (motif field at the back, the picture in the middle, particles in front).
- **Smooth by construction:** one time-based loop per visible card, only transform and opacity animated, spring and sine easing with per-element phases, seamless loops; off-screen cards **pause where they are** instead of resetting; the art **fades in** when its picture loads.
- **Micro-interactions on every look:** a **tap** sends a burst from the touch point, squashes and springs the picture and scatters nearby particles; **tilting the phone** moves the three layers by different amounts (parallax), smoothed so it never jitters; on desktop the pointer does the same. iPhone asks once for motion access on the first tap on post art. (Browsers expose no proximity sensor; tilt is the closest phone movement available.)
- **Reduced motion:** a still frame; taps and tilt do nothing.
- **The 15 hand-drawn scenes are rebuilt in the kit** (assumption: the user did not choose; recommended so the feed is one visual family). Posts already using an old look id show its kit counterpart.

## Capabilities

### New Capabilities
- `post-art-kit`: looks built from picture, motif and palette; at least three looks for every post type; smooth motion; tap and tilt interactions; reduced motion; old look ids mapping to kit looks.

### Modified Capabilities
(none archived: `post-art` lives in the unarchived `add-post-art` change; its requirements "Looks per post type" and "Gentle motion, light weight" are superseded by this change and its spec text is updated in that change's folder)

## Impact

- `src/lib/post-art/`: new kit (motifs, pictures table, the loop and interaction runtime), `index.ts` looks generated per type, `PostArt.svelte` renders kit looks; `motion.css` and `scenes/` removed.
- `src/routes/preview/feed/new/+page.svelte` and `src/lib/FeedPost.svelte`: unchanged API (`look` id, `size`), more looks.
- `src/lib/feed.svelte.ts`: sample posts' old look ids map to kit looks.
- i18n: motif names (look labels) in en and bn. No new dependencies (GSAP is already installed; the icon set is already installed).
