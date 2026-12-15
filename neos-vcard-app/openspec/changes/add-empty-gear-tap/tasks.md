## 1. Fresh cards and memory

- [x] 1.1 `gear.svelte.ts`: `freshCode()` and the remembered card (`remember`, `found`, `forget`, `sessionStorage`). Simulator: Simulate empty card tap posting `fresh: true`; the layout and Add a gear read it. Verify: `npm run check` passes.
- [x] 1.2 Signed-out gear link: `/preview/g/` open while signed out; an empty card is remembered and login opens, other codes go to login. After sign-in the layout goes to `/preview/found` when a card is remembered. Verify: `npm run check` passes.

## 2. Detected-gear offer

- [x] 2.1 `GearFound.svelte`, `/preview/found` (Add it to set-up, Not now to Home) and `/preview/welcome/found` (Add it adds the card then the basic profile step, Not now and Skip to Add a gear); Meet V Card goes to it when a card is remembered; layout bare list. Verify: `npm run check` and `npm run build` pass.
- [x] 2.2 en and bn strings (simulator button, page title, body, actions). Verify: `npm run check` passes.

## 3. Check

- [ ] 3.1 Manual check by the user: empty tap signed in (twice), signed out then login (Add it, Not now), signed out then Register (Add it, Not now, Skip), reload on the login page keeps the card.
