## Purpose

Section 6 of the homepage: a professional dashboard showcase covering the card owner's analytics (views, locations, contact saves) and the business portal for finding skilled people, switched by scroll.

## ADDED Requirements

### Requirement: Section content and look
Section 6 SHALL sit directly after section 5, with id `business`, on the off-white band ground (`ground-alt`) inside the section frame. It SHALL show a two-tone headline ("Business intelligence, at your fingertips." then "Every tap is a data point. See who, when and where people connect."), a segmented switch ("Your analytics" | "Business portal") with one sliding brand-colour thumb, a white dashboard panel, and two outlined actions ("See the dashboard", "For business"). The panel SHALL be built as product UI (solid panels, hairlines, tables, chart) with no line-art illustrations, and SHALL carry a visible "Sample data" label. Brand colour SHALL be limited to data marks and active states. All text SHALL be available in English and Bangla.

#### Scenario: Professional look
- **WHEN** section 6 is viewed on desktop
- **THEN** a white dashboard with a sidebar, top bar, KPI tiles, chart, map and table sits on the off-white band, with orange only on the chart line, trends, active items and the switch thumb

### Requirement: Analytics view
The analytics view SHALL show three KPI tiles (540+ Profile views with a +12% trend, Global location tracking with a city count, 120 Contact saves with a +8% trend), a views-over-time line chart with gridlines and axis labels, a dot-grid map with highlighted Bangladesh cities and a city list, and a recent-activity table (name, action, city, time) of sample card holders.

#### Scenario: Built
- **WHEN** the analytics step is complete
- **THEN** the KPI numbers show their final values, the chart line is fully drawn, the city dots are lit, and the activity rows are listed

### Requirement: Business portal view
The business portal view SHALL show the sidebar's Talent item as active, a search field reading "Sales · Dhaka", active filter chips (Sales, Dhaka, 5+ yrs), a match count, and a candidate table (name, role, experience, top skills, "View CV").

#### Scenario: Switch to portal
- **WHEN** the visitor scrolls to the second step
- **THEN** the switch thumb slides to "Business portal", the panel cross-fades to the talent search, and the candidate rows slide in

### Requirement: Scroll-linked sequence
The section SHALL pin while the visitor scrolls through: an entry (headline rises, panel lifts in), step 1 (KPIs count up, chart draws, map dots light, activity rows slide in) and step 2 (switch slides, portal view appears with its rows), followed by a short hold (about 200px) before the page continues. Every change SHALL be a function of scroll position: it freezes when scrolling stops and reverses exactly when scrolling up. Motion SHALL be restrained (no glow effects).

#### Scenario: Stop mid-step
- **WHEN** the visitor stops scrolling halfway through step 1
- **THEN** the KPI numbers are part-way, the chart line is half drawn, and nothing moves

#### Scenario: Reverse
- **WHEN** the visitor scrolls up from the portal view
- **THEN** the switch slides back and the analytics view returns

### Requirement: Mobile and fallback
Under 860px the panel SHALL drop the sidebar, show the KPI tiles in two columns, the chart and three table rows, with the same steps and no horizontal page scroll. When reduced motion is requested or JavaScript is unavailable, the section SHALL show the analytics view fully built and the business portal view as a second static panel below it, without pinning.

#### Scenario: Reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** both views are shown fully built, one under the other, and nothing pins
