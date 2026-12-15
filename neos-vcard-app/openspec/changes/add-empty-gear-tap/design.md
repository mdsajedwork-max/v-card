## Context

The simulator (`src/routes/+page.svelte`) runs the app in an iframe and posts `{ type: 'vc-gear' }`; the layout opens `/preview/g/<nextCode()>` (five fixed codes in `gear.svelte.ts`), unless Add a gear is open (`sheet.open`), which reads the tap itself. `codes` is the mock registry (`lookup` in `gear-rules.ts` returns `new`, `mine`, `other` or `unknown`). Signed out, the layout sends every page except login, register, Forgot password and the legal pages to login. Login's success flips `session.signedIn` and the layout sends the user Home; register goes to `/preview/welcome` (Meet V Card), then `/preview/welcome/gear` (Add a gear, `onboarding`), then `/preview/welcome/profile`. Add a gear accepts `?code=` to start at set-up. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- An endless supply of empty cards for testing.
- A signed-out tap of an empty card leads, through sign-in, to adding it.

**Non-Goals:**
- What a signed-out visitor sees on someone else's card (needs the backend's owner lookup; still goes to login).
- Remembering across tabs or devices.

## Decisions

1. **Fresh codes in the app frame.** The simulator posts `{ type: 'vc-gear', fresh: true }`; the app (not the simulator page, which has its own module state) calls `freshCode()`, which makes `VC` plus 2 and then 4 random characters from an unambiguous alphabet (`VCxx-xxxx`), picks a random product from the catalogue, adds it to `codes`, and returns the code. The layout and Add a gear both use it for a fresh tap.
2. **Remembered card in `sessionStorage`** (`vc-found`, `{ code, product }`): it survives the navigation through login or register and a reload in the same tab, and goes away with the tab. `found()` reads it and re-adds the code to `codes` (the registry resets on reload); `forget()` clears it. Wrapped in try/catch like the other stores.
3. **Signed-out gear link.** `/preview/g/` joins the layout's signed-out pages so the gear page can decide: an empty card is remembered, then login opens; anything else opens login as before. The page shows nothing while signed out.
4. **After login.** The layout's signed-in-on-login redirect goes to `/preview/found` when a card is remembered, else Home.
5. **One component, two routes.** `GearFound.svelte` (product art via `ProductArt`, name, code, Add it, Not now; `onboarding` adds Skip at the top like Add a gear). `/preview/found` (bare): Add it to `/preview/gears/add?code=…`, Not now to Home. `/preview/welcome/found`: Add it calls `addGear(code, product, 'active')` then the basic profile step; Not now and Skip go to `/preview/welcome/gear`. Meet V Card's next page is `/preview/welcome/found` when a card is remembered. Each route guards against an empty memory by going where Not now would.
6. **Register keeps the memory.** `register()` resets gear and profiles but not the remembered card, so the new account can add it.

## Risks / Trade-offs

- [A remembered card from a tap the user forgot about appears after their next sign-in in the same tab] → it is shown only once and Not now clears it.
- [The random product may repeat] → codes are what must be unique; the product only changes the picture.
