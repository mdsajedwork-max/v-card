## Context

`src/lib/post-art/` has `index.ts` (15 `LOOKS`, each with a palette and a lazily imported scene), `PostArt.svelte` (card or mini, `data-live` from an IntersectionObserver at 50%) and `motion.css` (ten CSS keyframe loops applied to whole SVG layers). Post types are `POST_TYPES` in `feed.svelte.ts` (28). Icons come from `@hugeicons/core-free-icons` as arrays of `[tag, attrs]` on a 24-unit grid. GSAP is installed. See proposal.md for why.

## Goals / Non-Goals

**Goals:** at least 3 smooth, interactive looks for all 28 types from about ten parts; one runtime shared by every card; no new dependency.

**Non-Goals:** bespoke illustration per look, Lottie, video, user-uploaded art, proximity sensing (no web API).

## Decisions

**A look is data.** `index.ts` builds `LOOKS` from two tables: `PICTURES: Record<PostType, Icon>` (one icon per type, e.g. role: door, promotion: stairs, hiring: megaphone, graduation: mortarboard, launch: rocket, partnership: handshake, speaking: microphone) and `PALETTES` (a dozen named palettes). Each type gets six looks, id `<type>-<motif>`, palette chosen per type and motif; `RECOMMENDED: Record<PostType, Motif[3]>` orders the picker. `lookOf(id)` also accepts the 15 old ids through an `OLD` map.

**One canvas, one loop per live card.** `PostArt` renders an inline SVG (viewBox 382x200; mini crops to the scene half) with three `<g>` layers. A small runtime (`kit.ts`) owns one `requestAnimationFrame` loop per live card, driving time `t` (seconds since start, kept across pauses). Each motif is a function `(t, rng) => particle and picture transforms` built from sines, seeded random phases and springs; it returns transforms and opacities only, applied as SVG `transform` / `opacity` on prebuilt elements (no re-render). Loops are periodic in `t`, so they never restart. Alternative: a GSAP timeline per motif; rejected because shared time plus springs for taps and tilt is simpler as one hand loop, and GSAP stays for the existing hero only.

**Pausing.** The IntersectionObserver toggles the loop, not the CSS; `t` freezes when off screen, so the frame stays where it was.

**Picture as line art.** The icon's paths are drawn with `stroke` in the palette colour, `pathLength=1`; Draw traces them with a glowing tip (as the X-ray does), the other motifs show them drawn, with a soft fill behind. Fade-in: the art's opacity eases from 0 on mount.

**Tap.** `pointerdown` on the art records a point and an impulse; a spring (stiffness/damping) squashes the picture (scaleX up, scaleY down, then back), a burst of 10 particles spawns at the point, and particles within a radius get an outward push that decays. All inside the same loop.

**Tilt and pointer.** One shared `tilt` store: `deviceorientation` (beta, gamma clamped to +/-25 degrees) or pointer position over the art, low-pass filtered (lerp 0.1 per frame). Layers translate by tilt times depth (back 2%, picture 4%, front 7%). iPhone: on the first tap on any post art, if `DeviceOrientationEvent.requestPermission` exists, call it once and remember the answer for the session.

**Reduced motion.** `html.reduced` or `prefers-reduced-motion`: the loop never starts; the frame at a fixed `t` with the picture fully drawn is rendered once.

**Old scenes go.** `motion.css` and `scenes/` are deleted; `OLD` maps sunrise, door, plane, steps, rocket, star, orbit, megaphone, chair, compass, signal, path, confetti, trophy and balloons to their type's nearest motif.

## Risks / Trade-offs

- [84 to 168 looks from shared motifs could feel samey] → each type has its own picture and palettes; motifs differ strongly in movement; recommended three vary by type.
- [Many cards with rAF loops] → only cards at least half on screen run, normally one or two.
- [iPhone permission prompt on first tap may surprise] → asked only after a deliberate tap on the art, once per session; refusal keeps everything else working.
- [Icon line weight at large size] → stroke width scales with the art, picked so the picture reads at card and mini sizes.
- [`add-post-art` spec superseded in part] → recorded in the proposal and updated in its folder.
