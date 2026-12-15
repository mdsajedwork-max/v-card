## Why

On desktop, the Business intelligence section shows only a web dashboard, so visitors may assume the analytics and talent portal are desktop-only. A phone showing the same tools makes it clear they work from a phone too.

## What Changes

- On large screens, a phone mockup overlaps the bottom-right edge of the web dashboard panel.
- The phone shows a compact mobile layout of the same data: KPIs, a sparkline and recent activity in step 1, then a search bar and candidates in step 2.
- It follows the section's existing scroll steps: it lifts in just after the panel, builds with step 1, and switches to the portal with step 2. It stays reversible and snap-compatible.
- Rows in the phone show profile faces from `profiles.svg`. The web panel keeps its initials.
- Hidden below `lg`, where the section is already phone-sized. The static fallback (no JS or reduced motion) shows the phone beside each fully built view on large screens.

Assumptions (defaults chosen without explicit confirmation): the phone switches to the portal in step 2; faces only in the phone.

## Capabilities

### New Capabilities
- `business-phone-view`: The phone companion mockup in the Business intelligence section.

### Modified Capabilities
<!-- none -->

## Impact

- `neos-vcard/src/lib/components/sections/BusinessDashboard.svelte` (new phone snippet, layout wrapper, styles).
- Reuses `dashboard.ts` data and `static/profiles.svg`. No new dependencies.
