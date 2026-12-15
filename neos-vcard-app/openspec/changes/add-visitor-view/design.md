## Context

Signed in, a bump or a QR scan opens `PersonProfile` (a full-screen dialog over the page, Save adds to Contacts), and a card link (`/preview/g/<code>`) shows the owner's `ProfilePreview` or a "not found" message. Signed out, the layout sends every page except login, register, forgot, the legal pages and `/preview/g/` to login; `/preview/g/` itself sends everything but empty cards to login, and `PersonProfile` is not rendered on bare pages. `profileOf(contact)` (bump.svelte.ts) turns a sample person into a `Profile`; `ProfilePreview` shows any `Profile` with only its public items. `Logo.svelte` is the wordmark. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- One visitor page for every signed-out way of meeting someone.
- A visitor can keep the person's details without an account, and sees a clear way to get a V Card.

**Non-Goals:**
- Real owner lookup for any card (needs the backend); the mock maps its sample codes.
- Saving to a V Card account from the visitor page, or a Sign in link in the bar.
- The photo inside the vCard.

## Decisions

1. **A page, not the dialog.** `/preview/v/[id]`: a real link a tap or scan lands on, bare, open while signed out. `id` is a sample person's contact id or one of the user's profile ids; anything else goes to login. A signed-in visitor to this route goes Home (they have the in-app views).
2. **Bar.** Sticky, `vc-frame`, hairline under it, ground background: `Logo` on the left, `Get your own` (primary button, chevron) on the right, `target="_blank" rel="noopener"` to the landing page. Phone width keeps both on one line (logo height 24px, button compact).
3. **Body.** `ProfilePreview` with the person's profile (profile store for own ids, `profileOf` for sample people) and face/card as the existing views pass them, so it matches Preview.
4. **Bottom bar.** Fixed, like `PersonProfile`'s: Save contact (primary) and Share (secondary, the same share as `PersonProfile`: device share sheet or copy).
5. **vCard.** `src/lib/vcard.ts` `vcard(p: Profile): string`: `BEGIN/VERSION:3.0/N/FN/TITLE`, then `TEL`, `EMAIL`, `ADR`, `NOTE` (bio) and `URL` (links) only when `visible(item, 'public', p)`; values escaped (`\`, `,`, `;`, newlines), CRLF lines. Download via a `Blob` (`text/vcard`) and an `<a download="<name>.vcf">`. A `scripts/check-vcard.ts` assert script covers escaping and hidden items.
6. **Ways in.** Gear link page, signed out: `mine` goes to `/preview/v/<profile it shows>`, `other` to `/preview/v/<owner>` (the sample other-account code gets `owner: '<contact id>'` in `codes`), `new` keeps remember-and-login, `unknown` login. Layout, signed out: `vc-bump` plays the sweep then opens `/preview/v/<next sample person>`; `vc-scan` opens it directly (no scanner page signed out). `bump.svelte.ts` exports `nextPersonId()` for this.

7. **Get your own reveal.** CSS only, on the page. The button starts `vc-btn--secondary`; a `setTimeout` (3s) adds a `lit` state that swaps it to `vc-btn--primary` once the trace ends. The trace is an absolutely placed SVG `rect` over the border (`rx` matching the button radius, `pathLength="1"`, a short dash with a brand drop-shadow glow) animated by `stroke-dashoffset` from 1 to 0 over 1.2s, then removed. The glow ring is a `box-shadow` keyframe (as onboarding's Continue reveal), played once on fill and then every 8s with `animation-delay`/`iteration`. `html.reduced` and `prefers-reduced-motion` skip the trace and ring. Nothing changes the box size.

## Risks / Trade-offs

- [Android may save the .vcf to Downloads instead of opening Contacts] → it then shows a download notification that opens Contacts; iOS opens the add-contact sheet directly.
- [The visitor page for the user's own card while signed out could surprise the owner] → it is what anyone tapping their card sees, which is the point of the demo.
