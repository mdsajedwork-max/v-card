## Why

Swapping details by holding two phones together (as with iPhone NameDrop) is the fastest way to connect in person, and it fits V Card's promise of instant contact. The app cannot sense another phone from a web page, so for now the experience is a visual simulation: a bump plays a short, polished moment on whatever page is open, without saving anything or asking anything. People also need to learn that this exists, so the QR page gets a short animated tutorial.

## What Changes

- **Bump moment on any app page:** a thin orange line of light sweeps along the top edge and fades. The page does not move or get covered. Screen readers hear "Cards swapped with <name>".
- **Visual only:** a bump saves no one, changes no data and asks nothing: no Receive only / Share choice, no bottom sheet, no banner, no Undo. (Decided at review: the sheet with choices, a banner and whole-screen warp, sway and ripple effects were all tried and dropped; only the top-edge line stays. Saving is out of scope for the simulation.)
- **Simulated trigger:** a labelled **Simulate bump** button in a new "Simulate" section of the device simulator's left panel tells the app inside the frame to show the sheet on whatever page is open. On the live app without the simulator, the tutorial's **Try it** is the trigger.
- **QR page third tab, Bump (phones only):** a no-scroll tutorial: a title, one line of text, a looping animation, and **Try it**. No video.
- **Head-to-head animation, Apple-ad style:** on an always-dark stage, two realistic phones (metallic frame, bezel, dynamic island, side buttons, shadow, live screens) glide in from top and bottom, bump top to top, release a glow across both screens, and each screen shows the other person's V Card, then "Cards swapped" with a check on the user's phone; no buttons on the screens. Nothing crosses between phones. (Revised at review: the first side-by-side version overlapped and looked like a wireframe.)
- **Animation with GSAP** in the motion language of NullMotion (github.com/blixvip/NullMotion, MIT): GSAP timelines with `power3.out` entrances, `back.out` pops, staggers, a shine sweep and a gentle float. It pauses off screen and shows a still final frame under reduced motion.
- Decisions recorded from exploration: trigger option A (simulator button, in the left panel), animation option A (GSAP), stage option A (always dark), bump is a visual moment only with no Undo (option A).

## Capabilities

### New Capabilities
- `bump-share`: the simulated phone-to-phone exchange: the visual bump moment on any page, the simulator trigger, and the QR page's Bump tutorial with its animation.

### Modified Capabilities
- `qr-code`: the phone-only tab list grows from My QR and Scan to My QR, Scan and Bump.

## Impact

- Depends on `add-qr-page` being archived first (it defines the `qr-code` spec this change edits), which waits on `add-app-home` and `add-app-navigation`.
- **New dependency:** `gsap`.
- New `src/lib/bump.svelte.ts` (bump state, sample nearby people), `src/lib/BumpGlow.svelte`, `src/lib/BumpDemo.svelte`. The interim `BumpSheet.svelte` and the reactive `saved.svelte.ts` store from the first build are removed.
- `src/routes/preview/+layout.svelte` mounts the glow and listens for the simulator's message; `src/routes/preview/qr/+page.svelte` gains the Bump tab; Home and the feed go back to reading the fixed sample contacts.
- `src/routes/+page.svelte` (simulator): Simulate bump button in the left panel.
- `src/lib/i18n.svelte.ts`: bump strings in en and bn.
