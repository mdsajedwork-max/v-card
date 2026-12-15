## 1. Contact file

- [x] 1.1 `src/lib/vcard.ts` (vCard 3.0 from a profile's public items, escaping, CRLF) and `scripts/check-vcard.ts` asserts (escaping, hidden phone left out). Verify: `node scripts/check-vcard.ts` and `npm run check` pass.

## 2. Visitor page

- [x] 2.1 `/preview/v/[id]`: sticky bar (logo, Get your own to the landing page in a new tab), `ProfilePreview`, bottom bar (Save contact, Share); unknown id to login, signed in to Home; layout opens `v/` while signed out. Verify: `npm run check` passes.
- [x] 2.2 Ways in: gear link page signed out (own and other cards to the visitor page; empty and unknown as before), the other-account sample code's owner, signed-out bump (sweep, then the page) and scan from the simulator. Verify: `npm run check` and `npm run build` pass.
- [x] 2.3 en and bn strings (Get your own, Save contact, saved note). Verify: `npm run check` passes.

- [x] 2.4 Get your own reveal: outlined, then at 3s a glowing line traces the border and it turns primary with a glow ring, then a glow ring every 8s; reduced motion turns primary at 3s only. Verify: `npm run check` and `npm run build` pass.

## 3. Check

- [ ] 3.1 Manual check by the user, signed out: own card tap, other card tap, bump, QR scan, Get your own opens the landing page in a new tab, Save contact on iPhone and Android, Share; signed in nothing changes.
