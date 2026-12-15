## Context

Register (`src/routes/preview/register/+page.svelte`) calls `register(name, email)` then `goto('/preview')`. The layout shows some routes bare (no top bar or bottom nav) through its `bare` check. Add a gear is `GearAdd.svelte` on `/preview/gears/add`; its Back and Done go to `/preview/gears`. Art already in the app: `NfcCard` (the five finishes, with tilt and sheen), `NfcLineArt` (X-ray card), `HandLineArt` (hand and phone), `GearTapLoop` (the tap timing), `DotMatrix`, and GSAP. See proposal.md for why.

## Goals / Non-Goals

**Goals:** two bare onboarding pages reached only from registration, a page-1 scene built from existing art, and Add a gear reused with an exit to Home.

**Non-Goals:** remembering that onboarding was seen (mock, nothing persists), more than two pages, step dots, showing tags and keychains in the scene, dragging or tapping the scene, a way back to onboarding later.

## Decisions

**Routes.** `/preview/welcome` (Meet V Card), `/preview/welcome/gear` (Add a gear) and `/preview/welcome/profile` (basic profile). The layout adds `/preview/welcome` to `bare`. Both are ordinary signed-in routes; only Register links to them, so no extra guard. Alternative, one page with internal steps: rejected, because the browser Back and a reload would not land on the step the user was on.

**One scripted scene (`CardIntro.svelte`) replaces the first-cut `CardRing.svelte`.** A drag-to-spin ring read as generic; the scene is now a directed piece, like a product video. Five `NfcCard`s (the catalogue's cards, bamboo first) are absolutely placed in one stage and moved only with transforms, opacity and filter, all by one GSAP timeline that repeats. Alternatives: a real video file (rejected: no live name on the cards, heavy, not themable), Lottie (rejected: a new dependency and an export pipeline for what GSAP already does here).

**The timeline (about 12 s a loop).**

```
 0.0 CAMERA  the whole scene sits on a camera (perspective tilt, pan, dolly): it starts tilted and
             tilted, follows the card in, pulls back for the fan, drifts, pushes in on the tap,
             pulls back and swings away at the end; the dot field moves less, for depth
 0.0 ENTER   bamboo flies in fast from high on the left at an angle (tilted back, rotated,
             small, blurred), lands with a DotMatrix ripple and flows, without a stop, into one
             full spin (rotationY -40 -> 360, power2.inOut, a random 1.3-1.6 s); sheen at the end
 2.0 UNFOLD  bamboo stands on end and the other four, hidden behind it, fan out one after
             another (stagger 0.08, back.out(1.4)), upright like a hand of playing cards:
             each turned 90deg and spread round a pivot 0.9 card widths below, i * 9deg on
             phones and i * 12deg from 760px, i in -2..2 (bamboo in the middle), so a strip
             of every card shows; the tapped card turns back flat as it lifts
 3.2 HOLD    a glow travels along the fan
 4.3 X-RAY   the loop's card slides up out of the pack along its own length (0.6 card widths)
             while the rest drop back 0.5 card widths and dim, so it clears every card in
             front of it before its z-order changes; only then it lifts to the front (y up, z above all, never scaled: cards keep Home's size and corners) while the
             rest dim and step back; it cross-fades to NfcLineArt, and GearTapLoop (driven by
             progress, as now) brings the phone and ripples; DotMatrix ripple at the touch
 9.0 RETURN  colour fills back in, the card goes back to its pulled-out spot, takes its
             z-order back while clear, and slides in as the pack rises into place
 11.0 GATHER  the fan folds back behind bamboo, everything fades; the timeline repeats
```

The tapped card cycles ember, sun, matte, peach (never bamboo). Easing does the premium work: fast-in expo for the fly-in, one unbroken tween per property so the fly-in hands over to the spin without a seam, a little back overshoot on the fan; motion blur only while the drop is fast.

**Captions.** The scene reports its beat (`drop`, `fan`, `tap`, `open`); the page shows the matching line, not `aria-live`, so screen readers are not interrupted every loop. The scene itself is `aria-hidden`. The timeline pauses while the page is hidden.

**Continue reveal.** The scene calls `onfirstplay` when the first loop ends; the page then shows Continue (`visibility` and opacity, so its space is held from the start) with one soft scale-and-glow pulse.

**Reduced motion.** With the app's `reduced` class (set from `prefers-reduced-motion`) the scene renders the fan still plus one still tap frame (what `GearTapLoop` already does under reduced motion), no timeline is created, and `onfirstplay` fires at once so Continue shows.

**Skip.** A text link (`label` text, `ArrowRight01Icon` 16px, ink colour, hover underline or colour change, no background or border, 44px tall hit area) at the top right of both pages. Page 1 links to `/preview/welcome/gear`; page 2 to `/preview`.

**Add a gear onboarding mode.** `GearAdd` takes `onboarding` (boolean). When set: Skip at the top right on every step; the Back arrow only on inner steps (QR, result, set-up), where it returns to Tap as today; every place that goes to `/preview/gears` (Back from Tap, the result's My gear, Done), and Skip, goes to `/preview/welcome/profile` instead. The "show a new profile" path still opens Me's editor, as today. Alternative, copying the page: rejected, it would split one flow into two to maintain.

**Basic profile step.** Its own page with the same fields, labels and required rules as Edit profile's basic section (name, occupation required), plus phone and city; prefilled from the active profile and written straight to it on save. "Complete" is name, occupation, phone and city all filled: then the page sends on to Home on mount, so a later visitor or a gear that opened a new profile never sees it. Alternative, reusing `ProfileEditor`: rejected, it is the full editor (links, visibility, main contacts) and too much for a first step.

**Register exit.** Success goes to `/preview/welcome` (with `replaceState`, so Back does not return to the form).

## Risks / Trade-offs

- [A long-running scene on low-end phones] → five DOM cards, transforms, opacity and a short blur only, paused when hidden; reduced motion skips it.
- [Continue hidden for about 10 s may feel slow] → Skip is always there; the hidden time is one play only.
- [A reload on onboarding restores the demo account] → expected for the mock; the demo then sees onboarding once, which is harmless.
