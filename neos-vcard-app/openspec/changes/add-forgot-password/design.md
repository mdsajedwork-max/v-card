## Context

Login (`/preview/login`) and Register share a layout: `LoginStage` (card stage) and a narrow form column with the logo; on phones the form sits on top so the keyboard does not cover it. Login's "Forgot password?" currently points at login itself. Change password (`/preview/me/settings/password`) already has the live password rules and the show/hide field. The layout keeps signed-out visitors on login except for pages in its `open` pattern. Login accepts any non-empty values (mock); `DEMO.password` is the demo password. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- A short, familiar reset: account, code, new password, done.
- Works for phone (SMS) and email, matching how people sign in.

**Non-Goals:**
- Sending real SMS or email, rate limits, or lockouts (backend work).
- Magic links (a link needs a real inbox; a code works in the app alone).

## Decisions

1. **One route, steps in state.** `/preview/forgot` holds `step: 'find' | 'code' | 'password' | 'done'`. Fewer files than four routes, and the typed values carry between steps. Back on step 1 is a link to login; on later steps it sets the previous step. Each step moves focus to its heading.
2. **Shared login id.** `session.svelte.ts` gets `login = $state({ id: DEMO.id })`; login binds its field to it and the reset page reads and writes it, so the value carries both ways without putting it in the URL.
3. **Format check.** Phone: strip spaces, dashes and `+88`, then `^01[3-9]\d{8}$`. Email: `^[^\s@]+@[^\s@]+\.[^\s@]+$`. Anything else: one error under the field.
4. **Masking.** Phone shows the first 3 and last 2 digits (`017•••••56`); email shows the first letter and the domain (`r•••@example.com`).
5. **Code boxes.** Six `inputmode="numeric"` inputs with `autocomplete="one-time-code"` on the first, in a group labelled for screen readers. Input keeps the last digit typed and moves on; Backspace on an empty box moves back; paste spreads digits. Demo code `246810` (in `session.svelte.ts` as `DEMO.code`), shown in a caption note.
6. **Resend timer.** A 30s countdown from `Date.now()` updated each second with `setInterval`, cleared on leave.
7. **Password step.** Same rules and field styles as Change password (rules list copied, not the "different from current" rule since the current one is unknown). Save sets `DEMO.password`.
8. **Stage.** `LoginStage` stays beside the form as on login and traces the phone or email; a wrong code or bad format shakes it. No success animation on Save (it flies the card away, which suits signing in, not a reset).

9. **Try another way.** Two more steps, `ways` (a list of methods) and `tap`. Tap reuses Add a gear's reading: Web NFC `NDEFReader` (first URL record, `codeOf`), the `vc-gear` simulator message, and `sheet.open` so the layout does not open the tapped gear's link meanwhile. A tap passes when its code is in `owned`. `GearTapLoop` is the animation. Signed out, the mock still has the demo account's gear, so the option shows; with a backend the account lookup says whether there is gear.

## Risks / Trade-offs

- [Two copies of the password rules (Change password and reset)] → small and stable; move to a shared helper if a third place needs them.
- [The tap option tells someone holding a phone number that the account has gear] → it only shows after a code is sent to that address, the same point the code would reach; a backend can hide it unless the device is known.
- [Demo code visible on screen] → labelled as a demo note; removed when the backend sends real codes.
