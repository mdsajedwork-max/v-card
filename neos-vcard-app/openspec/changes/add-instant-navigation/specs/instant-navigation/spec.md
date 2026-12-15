## ADDED Requirements

### Requirement: Instant response to a navigation tap
When the user taps or clicks a navigation item (the bottom bar under 760px, the top-bar links from 760px), the item SHALL show as current and the destination page SHALL appear in the next frame: either the real page, if it is ready, or a skeleton of it. The previous page SHALL NOT stay on screen while the destination's code loads or its parts prepare.

#### Scenario: First visit to Feed
- **WHEN** the user taps Feed for the first time, before its code has loaded
- **THEN** the Feed tab highlights and Feed's skeleton (tabs and post placeholders) shows at once, and the real posts replace it when ready

#### Scenario: Repeat visit
- **WHEN** the user taps a tab whose page is already loaded
- **THEN** the real page shows at once, with any heavy parts showing their skeletons only until they start

### Requirement: A skeleton for every part until it is ready
Every visible part of each tab page that is not yet ready to show (its code, data or rendering still pending) SHALL show a skeleton in its place: a neutral placeholder in the part's shape and size (lines for text, circles for photos, blocks for cards, the QR, post art, the hero card and numbers, rows). Each part SHALL be replaced by its real content as soon as that part is ready, independently of the others, and the swap SHALL NOT move other content. Skeletons SHALL have a soft shimmer, be still under reduced motion, read correctly in light and dark themes, and be hidden from screen readers, which SHALL hear the page's real content when it is ready.

#### Scenario: Part by part
- **WHEN** Home opens and its contact list is ready before the hero card's motion
- **THEN** the rows show for real while the hero card area still shows its skeleton, and nothing shifts when the hero arrives

#### Scenario: Reduced motion
- **WHEN** reduced motion is on
- **THEN** skeletons show without shimmer

### Requirement: Light first, heavy after
On each tab page the light layout SHALL paint first; heavy parts (the Home hero's card, numbers and dot-matrix field, post-art cards, the Bump stage, contact rows and posts beyond the first screen) SHALL start only after that first paint, showing their skeletons until then.

#### Scenario: Feed with art
- **WHEN** the user opens Feed
- **THEN** the tabs and post text appear first and each post-art card shows a skeleton block until its art starts

### Requirement: Preloaded tabs
After the first page of the app has loaded and the browser is idle, the code for every navigation destination SHALL be loaded in the background, so later taps need no network wait.

#### Scenario: After start
- **WHEN** the app has been open for a few seconds on Home
- **THEN** tapping Feed, Share, Gears or Profile does not wait for code from the network

### Requirement: Post art without per-frame rebuilds
A post-art card's motion SHALL NOT cause its markup to be rebuilt through component state on every animation frame; motion SHALL be applied directly to the moving elements (or by CSS), so several animated cards on screen keep the page responsive. Its look and timing SHALL stay as they are.

#### Scenario: Scrolling Feed
- **WHEN** two animated post-art cards are on screen and the user scrolls or taps a tab
- **THEN** scrolling stays smooth and the tap responds at once
