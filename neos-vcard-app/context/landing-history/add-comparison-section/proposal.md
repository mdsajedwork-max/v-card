## Why

Visitors need a clear reason to choose V Card over printed cards and the other NFC cards sold in Bangladesh. Section 8, "The upgrade", makes that case in one premium comparison table where V Card is the highlighted column, using the page's black ground and scroll-linked motion (no line art).

## What Changes

- New section 8 (`#compare`) after the app section, on the **black** ground.
- **Headline (two-tone):** "The upgrade." / "Why paper and basic NFC cards fall short." with "The upgrade." glowing orange at the end.
- **Table:** Feature | Paper cards | Other NFC cards | **V Card** (highlighted column: orange edge, soft glow, raised surface). Ten rows:

  | Feature | Paper cards | Other NFC cards | V Card |
  |---|---|---|---|
  | Initial cost | Recurring, every batch | One-time | One-time |
  | Updating details | Throw away and reprint | Limited, often re-order | Instant, in the app |
  | What you share | Text only | Contact and links | Contact, links, CV, files, feed |
  | Works without NFC | n/a | Varies | QR code on every card |
  | Network news feed | No | No | Yes |
  | One-tap CV (PDF) | No | No | Yes |
  | Tap analytics | No | Basic | Who, when and where |
  | Business and talent portal | No | No | Yes |
  | Bangla and English | Varies | Varies | Both, built in |
  | Sustainability | Single use, reprinted | Reusable | Reusable, one card for years |

- **Scroll sequence (pinned, scroll-linked, reversible, 200px hold):** headline and column headers in, the V Card column's orange edge draws down; rows reveal in groups across steps; per row the competitor cells appear muted, then the V Card cell lights with an orange tick; at the end a summary ("Everything in one card.") and the headline glow.
- **Mouse:** hovering a row highlights it across all columns; the V Card column lifts and tilts slightly toward the pointer.
- **Mobile:** a segmented switch ("vs Paper" | "vs Other NFC") with stacked rows showing the chosen competitor value beside the V Card value.
- Reduced motion or no JavaScript: the full table, static, no pinning.
- EN/BN copy (placeholder).
- **Content decisions (recorded):** competitors appear as one generic "Other NFC cards" column, not by brand name, so no specific company is misrepresented; competitor values use cautious wording ("Varies", "Basic"). The unverified "10k+ trees annually" claim is replaced by a checkable statement (reusable, one card for years). The user approved going ahead ("go for it") and asked for more rows than the original four.
- Verification: `npm run check` and `npm run build`; visual testing is manual by the user.

## Capabilities

### New Capabilities
- `homepage-comparison`: section 8, "The upgrade" comparison table with V Card highlighted.

### Modified Capabilities
<!-- none -->

## Impact

- Code: new `src/lib/components/sections/Comparison.svelte`, new `src/lib/data/compare.ts` (rows, with value kinds yes / no / partial / text); `+page.svelte` (mount after `AppShowcase`); `i18n.svelte.ts` (EN/BN).
- Reuses the scroll model, the claim-glow style and the segmented switch pattern. No new dependencies.
