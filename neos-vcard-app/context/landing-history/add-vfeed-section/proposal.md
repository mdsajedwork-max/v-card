## Why

The card is the entry point; the V Card app and web portal are why people stay. Its feed page shows updates from your connections, much like LinkedIn: new roles, job openings and CV changes. Section 4 sells that: after the card (sections 1 to 3), it shows the network you build with it staying up to date, in the same black, line-art, scroll-linked style.

## What Changes

- New section 4 (`#feed`) after the NFC explainer, on the **black** ground inside the section frame.
- **Headline (two-tone):** "Your network, always up to date." / "Every new role, opening and CV change from people you've tapped."
- **Left column:** three update types with orange mono indices (01 New roles, 02 Openings, 03 CV updates), each with one line of copy, divided by hairlines; the active type is white, the others muted. Below: "iOS · Android · Web" and a secondary "See the feed" button.
- **Right:** a phone in white line art that **draws itself in** (traced outlines with orange tips, the same as the X-ray card and hands), showing a minimal feed UI: dark hairline post cards with an initials avatar, name, the update text, a mono timestamp and an orange type tag (NEW ROLE / HIRING / CV).
- **Network around the phone:** five line-art connection nodes (initials of the card holders: Tahmid, Farzana, Arif, Nusrat, Sabbir) with hairline connections to the phone.
- **Scroll-linked steps (pinned):** after the phone and network draw in, each scroll step delivers one update. The sender's node gets an orange ring, an orange beam runs along their line into the phone, the post slides in at the top of the feed (older posts move down), and the matching type on the left lights up. Three steps: Farzana (new role), Arif (hiring), Nusrat (CV update). Scrolling up reverses it exactly. A 200px hold follows the last step, then the page continues.
- **Mobile:** nodes form a small row above the phone, with beams dropping straight down; the type list sits under the phone.
- Reduced motion or no JavaScript: a static layout with everything drawn and all three posts present, no pinning.
- English and Bangla copy (placeholder; sample people are the card holders already used on the page).
- Verification: `npm run check` and `npm run build`; visual testing is manual by the user.

## Capabilities

### New Capabilities
- `homepage-vfeed`: section 4, the V Feed showcase: update types, line-art phone with a live-filling feed, and the connection network whose beams deliver each update.

### Modified Capabilities
<!-- none -->

## Impact

- Code: new `src/lib/components/sections/VFeed.svelte`, new `src/lib/components/ui/PhoneLineArt.svelte`, new `src/lib/data/feed.ts` (posts and nodes); `+page.svelte` (mount after `NfcExplainer`); `i18n.svelte.ts` (EN/BN copy). The header already turns black over black sections.
- Reuses the patterns already in the codebase: scroll progress from `scrollY` with rAF and ResizeObserver, pinned sticky stage, `pathLength` line drawing with orange tips, and a 200px end hold.
- No new dependencies.
