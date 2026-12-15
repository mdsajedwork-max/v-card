## Context

- **Simulator** (`src/routes/+page.svelte`) loads `/preview` in a same-origin iframe (`frame`), and its toolbar already has a Reload button calling `frame?.contentWindow?.location.reload()`.
- **App chrome** lives in `src/routes/preview/+layout.svelte` (Splash, TopBar, page, BottomNav), so anything mounted there appears on every app page.
- **QR page** (`src/routes/preview/qr/+page.svelte`) has a phone-only `role="tablist"` with My QR and Scan, arrow-key switching, and a reset to My QR when the viewport grows past 760px.
- **Saved contacts** are a fixed array in `src/lib/contacts.ts`. It is used by Home, by the feed (`from()` marks authors `saved: true`), and by the Node self-check `scripts/check-contacts.ts`.
- **Feed** has six authors who are not contacts (`other()`), with sample posts.
- **Profile** (`profile.svelte.ts`) exposes `visible(field, 'public')` for what "Anyone" sees.
- **Motion:** reduced motion sets `html.reduced`; the splash already uses WAAPI.
- **NullMotion** (MIT) is a GSAP-based motion-ad draft tool, not an installable library. It is used here as the reference for the motion language, and GSAP is added as the engine.

## Goals / Non-Goals

**Goals:** one bump flow that works on every page; a tutorial that teaches it in a glance; motion that feels like NullMotion's; saved contacts that react across Home and Feed.

**Non-Goals:** real proximity, NFC, Bluetooth or networking; showing the received card's full profile page; persistence; multiple simultaneous nearby people.

## Decisions

- **No saving (review decision):** a bump is a visual moment only. The first build's reactive `src/lib/saved.svelte.ts` store and its use in Home (`saved.list`) and the feed (`isSaved`) are removed; Home and the feed read `contacts` from `contacts.ts` again, as before this change.
- **`src/lib/bump.svelte.ts`:**
  - `bump = $state({ person: null as Contact | null, key: 0 })`; `key` increments on every bump so the banner restarts even for back-to-back bumps.
  - `startBump()` picks the next sample nearby person, cycling through the list (eight people: the six non-contact feed authors plus two more, `Contact`-shaped), and bumps `key`.
  - `endBump()` clears `person`.
- **Simulator trigger:**
  - A "Simulate" section at the end of the simulator's left panel (`<aside id="sim-panel">`, after Size and Rotate) holds a full-width `vc-btn vc-btn--secondary` button with the `NfcIcon` and the label Simulate bump (en and bn), matching Rotate. The first build put an unlabelled icon in the top toolbar, which was easy to miss; that icon is removed.
  - The button calls `frame.contentWindow.postMessage({ type: 'vc-bump' }, location.origin)`.
  - `+layout.svelte` adds a `message` listener that checks `e.origin === location.origin` and `e.data?.type === 'vc-bump'`, then calls `startBump()`.
  - postMessage keeps the shell and the app decoupled even though they are same-origin.
- **`BumpGlow.svelte`** (mounted in `+layout.svelte`): the whole bump moment.
  - A fixed, full-width 3px line at the very top with a brand gradient and a soft bloom (`box-shadow` in brand colour), swept in from the left with GSAP, `scaleX 0 -> 1` over 0.6s `power3.out`, then faded over 0.5s. A new bump kills and restarts it.
  - An `aria-live="polite"` visually hidden line announces "Cards swapped with <name>"; `endBump()` clears it when the glow ends (or after 4s under reduced motion, where the line does not run).
  - Nothing else: the page is never transformed, filtered or covered.
  - **Review history:** a bottom sheet with Receive only / Share, then a "Cards swapped" banner, then a whole-UI pull-in, a bottom-anchored stretch-and-sway and an SVG ripple were each built and rejected. The user kept only the top-edge line, so `BumpSheet.svelte`, `BumpBanner.svelte`, the `data-bump-warp` markers and the ripple filter are gone.
- **`BumpDemo.svelte`** (the tutorial animation, GSAP), rebuilt head to head after review:
  - **Why the first version failed:** the phones stood side by side and leaned 9 degrees around their bottom edges with a 4% gap, so their tops collided. The cards were drawn above both phones and slid across the other phone's frame. Outline phones on a plain panel read as a wireframe. NameDrop is a top-to-top gesture, so the pose itself was wrong.
  - **Stage:** always dark, whatever the app theme: `data-theme="black"` on the stage, with a radial spotlight (`--surface-card` centre fading to `--ground`) and a soft floor reflection. Portrait layout with a container-query size, so it scales to the space left between the title and Try it.
  - **Phones** (`.device`, all CSS, no images):
    - A titanium frame (a `linear-gradient` border built from `--ink-subtle` and `--line-control` with a highlight), a black bezel, a rounded screen (`--surface-card` in the black theme), a dynamic island pill at the top edge, two side buttons, and a long soft shadow.
    - Each phone is at most about 40% of the stage height so two fit vertically with a gap. The upper phone is the other person's, rotated 180 degrees; the lower one is the user's, upright. Their dynamic-island edges face each other at the stage centre.
    - A slight shared `rotationX` of 8 degrees under `perspective` gives depth.
  - **Screens:** each has a status bar (time and signal dots) and a content area clipped to the screen (`overflow: hidden`, screen radius). The incoming card is a mini `NfcCard` inside that clip: the upper screen shows the user's matte card, the lower screen Farzana's peach card. Below the card on the lower screen are "Cards swapped" and a check; there are no buttons on either screen (review decision). Because every element lives inside its own screen, nothing can cover the other phone.
  - **Timeline** (`gsap.timeline({ repeat: -1, repeatDelay: 0.6 })`, NullMotion timings):
    - 0.0: the phones glide in from the top and bottom, `y` from minus or plus 60% with `autoAlpha` 0 to 1, 0.7s `power3.out`, stagger 0.1.
    - 0.7: the bump. Both move to touching, then rebound a few px apart, 0.35s `back.out(2.2)`.
    - 1.0: a glow at the contact point (`scale` 0 to 1, then fade, `power2.out`), and a light band sweeps away from the island edge across each screen (`yPercent`, 0.6s `power2.out`).
    - 1.4: each card rises from the island edge into its screen, `y` from -30% to 0 with `scale` 0.9 to 1, 0.5s `back.out(1.6)`.
    - 2.2: "Cards swapped" fades up under the card on the lower screen, 0.4s `power3.out`.
    - 2.8: the check pops (`back.out(2)`), then a hold with a gentle float (`y` plus or minus 3 yoyo, `sine.inOut`) and a 2-degree `rotationX` drift.
    - 4.2: the phones part to the top and bottom and fade, 0.5s `power2.in`.
  - An `IntersectionObserver` pauses and resumes the timeline. Under `html.reduced` it stops at the label `saved` (phones touching, cards, "Cards swapped" and check shown) and never loops.
  - Created in `onMount` and rebuilt on resize (`ResizeObserver`, one frame later); `tl.kill()` on destroy.
- **Bump tab layout:** the tab panel is `flex flex-col` with height `calc(100dvh - top bar - bottom bar - tablist - padding)`: the title (`heading-lg`), one line (`body-sm` muted), the demo stage (`flex-1 min-h-0`) and Try it (`vc-btn--primary`). The tab list gains Bump, and arrow keys cycle through three tabs.
- **GSAP import:** `import { gsap } from 'gsap'` in the two components only (the layout's glow and the QR page's demo).

## Risks / Trade-offs

- [GSAP adds weight to every page through the layout glow] → The core is about 25KB gzipped. The glow could lazy-import GSAP on the first bump, or switch to a CSS animation, if size matters later.
- [postMessage from a different origin could fake a bump] → Messages are ignored unless the origin is the app's own.
- [Two portrait phones need height] -> Each phone is at most about 40% of the stage height and sized with container units, so they shrink on short screens before anything scrolls.
- [Tutorial must not scroll on short phones] → The stage is the only flexible part and scales with container units. The user's manual check covers a 360×640 phone viewport in the simulator.
- [Spec chain] → `qr-code` lives in `add-qr-page`, which is not archived yet. Archive order: `add-app-home`, `add-app-navigation`, `add-qr-page`, then this change.

## Matrix ripple with the bump (review addition)

`BumpGlow.svelte` adds a fixed overlay covering the top 50% of the viewport (`pointer-events: none`, `aria-hidden`, above page content and below the line) holding the shared `DotMatrix.svelte` with its centre at the top edge (`cx 0.5, cy 0`) and a fade radius reaching the middle of the screen. A CSS mask (`linear-gradient(to bottom, #000, transparent)`) makes the field fade to nothing by the bottom of the overlay. The existing GSAP timeline fades the overlay in with the line, calls `ripple(2)` at the start and `ripple(1)` 0.25s later from the top centre, and fades the overlay out with the line. Skipped entirely under reduced motion, like the line.

