## Why

V Card has two business-facing products the page doesn't show yet: the **dashboard**, where card owners see who viewed their profile, when and where, and the **business portal**, where companies find skilled people. Section 6 sells both to a professional audience with a realistic, data-dense dashboard on a light stage. It drops line art in favour of clean product UI while keeping the page's scroll-linked motion and smoothness.

## What Changes

- New section 6 (`#business`) after "How it works", on the design system's **off-white band** (`ground-alt`) with a **white dashboard panel** (shadow-float), so it separates from the white section 5 and reads as a product screenshot on a light stage.
- **Headline (two-tone):** "Business intelligence, at your fingertips." / "Every tap is a data point. See who, when and where people connect."
- **Segmented switch** above the panel: "Your analytics" | "Business portal", with one sliding orange thumb (design system tabs pattern).
- **Dashboard panel** (HTML/CSS product UI, no line art): a left sidebar (Overview, Visitors, Leads, Talent), a top bar ("Last 30 days", a green "Live" dot), and a "Sample data" label.
  - **Analytics view:** three KPI tiles (540+ Profile views +12%, Global with 14 cities, 120 Contact saves +8%) that count up; a views-over-time line chart with light gridlines and axis labels, an orange line and flat faint-orange fill, drawing left to right; a dot-grid map of Bangladesh cities whose dots light up, with a city list; a recent-activity table (name, action, city, time) whose rows slide in.
  - **Business portal view:** the sidebar highlights Talent; a search field shows "Sales · Dhaka"; filter chips (Sales, Dhaka, 5+ yrs) light up; "48 matches"; a candidate table (name, role, experience, top skills, "View CV") whose rows slide in.
- **Scroll sequence (pinned, scroll-linked, reversible):** enter (headline rises, panel lifts in) → step 1 analytics builds → step 2 the switch slides and the panel cross-fades to the business portal → 200px hold → next section.
- Restrained, professional motion: no glows; orange only for data and the active states.
- Below the panel: "See the dashboard" and "For business" outlined buttons.
- **Mobile:** no sidebar; KPI tiles in two columns; chart; three table rows; same steps.
- Reduced motion or no JavaScript: the analytics view fully built, the business portal shown below it as a second static panel, no pinning.
- Copy in English and Bangla (placeholder); people are the card holders used across the page.
- *(Recorded assumptions: the user accepted the white/professional direction but didn't answer the switch structure or the "Sample data" label explicitly; both are applied as proposed and are easy to change.)*
- Verification: `npm run check` and `npm run build`; visual testing is manual by the user.

## Capabilities

### New Capabilities
- `homepage-business-dashboard`: section 6, the analytics dashboard and business portal showcase with a scroll-driven switch.

### Modified Capabilities
<!-- none -->

## Impact

- Code: new `src/lib/components/sections/BusinessDashboard.svelte`, new `src/lib/data/dashboard.ts` (KPIs, chart series, cities, activity, candidates); `+page.svelte` (mount after `HowItWorks`); `i18n.svelte.ts` (EN/BN).
- Reuses the scroll model from the other sections. No line art, no new dependencies.
