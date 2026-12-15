## Context

`/preview/login` is a bare page (no top bar or bottom nav): logo, greeting, phone-or-email and password fields (demo account prefilled, show/hide eye), Forgot password, Sign in (calls `signIn()` and `goto('/preview')`), and a Get one link. Reusable pieces: `NfcLineArt.svelte` (props `t` 0..1 trace progress, `pulse` 0..1 coil signal, `name`, `meta`; name revealed by a sweeping beam), `NfcCard.svelte` (real card face, `finish`, `texture`), `DotMatrix.svelte` (field with `ripple(amp, x, y)`), GSAP, `html.reduced`. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- One stage component driven by the form's state, so the page stays a plain accessible form.
- Keep it light: one canvas, one SVG, one timeline.

**Non-Goals:**
- Real authentication, social sign-in, or sign-up flow changes.
- The hold-to-tap sign-in (concept B).

## Decisions

1. **Layout.** Page: `grid` with the stage and the form. Under 760px the stage is `min-h-[42dvh]` on top, the form below (logo moves into the form column). From 760px a 2-column grid, stage left (full height, `data-theme="black"`), form right centred at max 400px.
2. **`LoginStage.svelte`.** Props: `name` (the typed id), `focus: 'id' | 'password' | null`, `shown` (password visible), `state: 'idle' | 'error' | 'success'`. Inside: `DotMatrix` filling the stage; centred card box (max 340px) holding `NfcLineArt` and, layered under it, `NfcCard` (finish of the user's first card) at opacity 0.
   - Open: GSAP tweens a `t` value 0 to 1 over 1.4s into `NfcLineArt`.
   - Name: `NfcLineArt`'s `name` gets the typed text (empty shows nothing); a keystroke calls `ripple(0.8)` at the card's centre (an effect on `name` changes).
   - Password focus: `pulse` loops 0 to 1 (GSAP repeat) and the card box rotates `rotateY(-18deg)` with perspective; `shown` returns it to 0.
   - Error: GSAP x shake (`-8, 8, -5, 5, 0` over 0.4s).
   - Success: crossfade line art to `NfcCard` (0.4s), `ripple(2.2)` from the card, then the card lifts (y -40px, fade) over 0.5s; the page awaits the returned promise (max 1.2s) before `goto('/preview')`.
3. **Reduced motion.** `LoginStage` shows `NfcCard` still and skips every tween; the page navigates at once.
4. **Name source.** The stage shows the text typed in the id field as is (no lookup); the card's meta line stays empty until there are real accounts.

## Risks / Trade-offs

- [Long emails overflow the card's name line] → `NfcLineArt` clips its name by width; show the first 24 characters.
- [Too much motion on a form] → each reaction is short and tied to an action; reduced motion turns all of it off.
- [Delay before Home] → capped at 1.2s and only on success.
