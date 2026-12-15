## Purpose

Section 4 of the homepage: the V Feed showcase. It shows how the V Card app and web portal keep a visitor's network up to date (new roles, openings, CV updates) with a line-art phone whose feed fills, one update per scroll step, delivered from a network of connections.

## ADDED Requirements

### Requirement: Feed section content
Section 4 SHALL sit directly after section 3, with id `feed`, on the `black` ground inside the section frame. It SHALL show: a two-tone headline ("Your network, always up to date." then "Every new role, opening and CV change from people you've tapped."); three update types (01 New roles, 02 Openings, 03 CV updates), each with an orange mono index and one line of copy, separated by hairlines; the platforms "iOS · Android · Web"; and a secondary "See the feed" action. All text SHALL be available in English and Bangla.

#### Scenario: Desktop layout
- **WHEN** section 4 is viewed at 1280px wide
- **THEN** the headline and the update types are on the left, and the phone with its surrounding network is on the right

#### Scenario: Mobile layout
- **WHEN** section 4 is viewed at 360px wide
- **THEN** the connection nodes form a row above the phone, the update types sit below the phone, and nothing scrolls horizontally

### Requirement: Line-art phone and feed
The phone SHALL be drawn in white line art that traces itself in, each outline led by a glowing brand-colour tip, matching the X-ray card and hands. Inside it, a feed SHALL show posts as dark hairline cards, each with an initials avatar, the person's name, the update text, a mono timestamp and a brand-colour type tag (NEW ROLE, HIRING or CV).

#### Scenario: Phone draws in
- **WHEN** the visitor scrolls into section 4
- **THEN** the phone outline traces itself in with orange tips before any post appears

### Requirement: Connection network
Five connection nodes (line-art circles with the initials of the sample card holders) SHALL surround the phone, each joined to it by a hairline that draws in with the phone. The node sending the current update SHALL show a brand-colour ring.

#### Scenario: Sender highlighted
- **WHEN** Arif's update is being delivered
- **THEN** Arif's node shows an orange ring and the other nodes stay white

### Requirement: Scroll-driven updates
While section 4 is pinned, each scroll step SHALL deliver one update in order: Farzana Akter (new role), Arif Hossain (hiring), Nusrat Jahan (CV update). For each step, a brand-colour beam SHALL travel along the sender's connection line into the phone, the post SHALL slide in at the top of the feed while earlier posts move down, and the matching update type on the left SHALL become active while the others are muted. All of this SHALL be a function of scroll position: it freezes when scrolling stops and reverses exactly when scrolling up. After the last update the section SHALL stay pinned for a short hold (about 200px of scroll) and then the page continues.

#### Scenario: First update
- **WHEN** the visitor scrolls the first step
- **THEN** a beam runs from Farzana's node into the phone, her "started as Senior Consultant" post slides into the feed, and "01 New roles" lights up

#### Scenario: Reverse
- **WHEN** the visitor scrolls back up from the third update
- **THEN** Nusrat's post slides back out, the beam retracts to her node, and "02 Openings" is active again

#### Scenario: Exit
- **WHEN** the visitor scrolls about 200px past the third update
- **THEN** the section unpins and the page continues

### Requirement: Accessible fallback
When reduced motion is requested or JavaScript is unavailable, section 4 SHALL render statically with the phone and network fully drawn, all three posts in the feed and all update types visible, without pinning. The phone, network and posts SHALL be presented to assistive technology as a list of the three updates, with the decorative drawing hidden.

#### Scenario: Reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** section 4 shows its final state at once and does not pin
