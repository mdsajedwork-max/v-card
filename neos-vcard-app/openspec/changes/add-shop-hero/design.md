## Context

The Shop tab lives in `src/routes/preview/gears/+page.svelte` (My orders and Cart buttons, then the filter chips and the list). `CardIntro.svelte` is the Meet V Card scene: one GSAP timeline per loop on a black dot field, with `onbeat` and `onfirstplay` callbacks; its card width is fixed to Home's (340px phones, 420px from 760px) through `--cw`. Available: `NfcCard` (face), `DotMatrix` (ripple), GSAP, and `uqr` for QR codes. See proposal.md for why.

## Goals / Non-Goals

**Goals:** a hero carousel that hands from one finished animation to the next, slide 1 reused from onboarding, a new engraving scene, both smooth on phones.

**Non-Goals:** more than two slides, sound, video files, a pause button (it pauses itself off screen), changing the onboarding page.

## Decisions

**`ShopHero.svelte` owns the carousel.** A row of slides moved with one GSAP tween on `xPercent` (0.7 s, power3.inOut) inside an `overflow-hidden` black stage. Each slide is a component that takes `playing` and calls `onend` when one play is done; the hero sets the next slide `playing` once the glide finishes. Only the current slide plays, so the other costs nothing. Bars: one button per slide, its fill driven by the slide's reported progress (0..1). Swipe: pointer events with a 40px threshold and `touch-action: pan-y`. Off screen: an `IntersectionObserver` sets `paused`; a hidden tab pauses too. Alternative, a carousel library: rejected, two slides need a few lines.

**Slide 1 reuses `CardIntro`.** Add `onend` (called at the end of every loop, after `onfirstplay` on the first), `onprogress`, `playing` (pauses the timeline when false, restarts from 0 when it turns true) and a smaller `--cw` set by the hero (about 260px on phones, 340px from 760px). Onboarding keeps its current props and size.

**Slide 2, `CardEngrave.svelte` (about 8 s).**

```
 0.0 GLIDE   matte NfcCard with no name glides in from the right at an angle
             (x, rotationY -35 -> 0, rotation 6 -> 0, blur while fast), expo.out
 1.0 LASER   an orange beam (a thin line with a soft glow) moves along the name line;
             each letter is a span that goes transparent -> brand glow -> card ink as the
             beam passes; small spark dots fade behind it
 3.0 MARKS   logo and NFC mark fade and sharpen in under the same beam sweep
 4.2 TURN    rotationY 0 -> 180 on a preserve-3d wrapper: the back face shows a QR
             (uqr, the profile link) drawn as the same engraved ink, sheen across
 5.6 RETURN  rotationY 180 -> 360, a DotMatrix ripple as it faces front
 6.4 HOLD    caption "Your name, laser engraved. From ৳1,200." and Shop cards
 8.0 onend
```

The name is the active profile's, or "Your name". Letters are real text (so it stays crisp and Bangla shapes correctly); only colour, opacity and a text-shadow glow animate. Easing: expo.out for the glide, linear for the beam so letters land evenly, power2.inOut for the turns.

**Headline and button** sit under the stage and change with the slide: slide 1 "Meet V Card." with its beat caption, slide 2 the engraving line; Shop cards sets the page's filter to cards and scrolls to the list.

**Reduced motion.** No timelines: slide 1 the still fan with the tap, slide 2 the engraved card facing front; bars switch slides, nothing advances by itself.

## Risks / Trade-offs

- [Two heavy scenes on low-end phones] → only the current slide runs, transforms and opacity only, paused off screen and when hidden.
- [The hero pushes the list down] → a shorter stage than onboarding (cards about 260px wide on phones).
- [Bangla names and letter-by-letter reveal] → split by grapheme (`Intl.Segmenter`) so joined letters are not broken apart.
