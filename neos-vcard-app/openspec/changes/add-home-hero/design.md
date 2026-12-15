## Context

Home (`src/routes/preview/+page.svelte`) is a search box, a grouped contact list and an alphabet rail; its visible heading was just removed. The pieces the hero needs already exist: `NfcCard.svelte` with `live` motion (tilt and glare on PC, sway and sheen on phones), the 0/1 dot-matrix canvas with ring ripples inside `BumpDemo.svelte` (ported from the landing page), the active profile and gear ties in `profile.svelte.ts` (`active()`, `store.ties`, `sharedBy`), `profileUrl(p)`, `owned`/`byId` in `products.ts`, GSAP, and the `html.reduced` class for reduced motion. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- One self-contained `HomeHero.svelte` dropped above the search, reusing the card and the matrix rather than drawing new ones.
- Motion that is cheap: one GSAP timeline on mount, a canvas that only animates while a ripple lives, a scroll effect driven by CSS.

**Non-Goals:**
- Real analytics, date pickers or drill-down into the numbers (Insights).
- Changing the contact list, search or rail.

## Decisions

1. **Shared dot matrix.** Move the canvas code from `BumpDemo.svelte` into `DotMatrix.svelte` with props for the field's centre and fade radius and an exported `ripple(x, y, amp)`; BumpDemo and the hero both use it. Colour comes from `--brand`, opacity is low (about 0.25 at the centre) so it reads in both themes.
   *Alternative:* a second copy in the hero. Rejected: two copies of the same canvas maths to keep in step.
2. **Which card.** `heroCard()` = the owned card whose id is tied to the active profile in `store.ties`, else the first owned card; printed with `active()`'s name and occupation through `NfcCard`'s `name`/`meta`.
3. **Numbers.** `src/lib/stats.ts` (plain TypeScript): `totals(profileId)` gives Engagement and Saved you as `{ now, before }` (sample table per profile, stable fallback from the id); `savedByMe(n)` turns the real saved-contacts count into `{ now, before }` using a sample `SAVED_THIS_WEEK`; `trend` gives the signed whole percentage. `scripts/check-stats.ts` covers trends, the saved totals and the fallback. (Views, taps and saves this week, and a time-of-day greeting, were built first and replaced by review.)
4. **Motion.** On mount (skipped under `html.reduced`), a GSAP timeline fades and lifts the numbers and actions (power3.out), then tweens a proxy object 0 to 1 over 1s (power2.out) that drives the three displayed numbers. The card tap calls `ripple()` at the card's centre and a GSAP `scale` 0.98 to 1 spring (`back.out`). Scroll: a CSS scroll-driven animation (`animation-timeline: view()`) scales the hero to 0.96 and fades to 0.6 as it leaves; where unsupported it simply does not run.
   *Alternative:* a scroll listener. Rejected: more code and main-thread work for a decorative effect.
5. **Layout.** Phone: `min-h-[50dvh]` flex column, card width capped (about 340px) so it never dominates; PC (`nav:`): two-column grid `[minmax(0,420px)_1fr]`, content centred. Numbers sit in a three-column row separated by hairlines, values in `heading-lg` with `tabular-nums`, labels in `caption`.
6. **Share.** Same pattern as `PersonProfile`: `navigator.share` when `canShare`, else `navigator.clipboard.writeText(profileUrl(active()))` and a 3s `aria-live` note.

## Risks / Trade-offs

- [Made-up numbers could mislead] → labelled as this week's sample until Insights; one table to replace.
- [Two live cards on screen (hero and none else on Home)] → only the hero card is live; no other card on Home.
- [Scroll-driven animations are not in every browser] → progressive enhancement, no fallback needed.
- [Moving the matrix out of BumpDemo could change the tutorial] → keep BumpDemo's call sites and parameters identical; check the Bump tab after.
