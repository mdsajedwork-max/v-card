## Why

Feed posts are text only, so a promotion and a hiring notice look the same and the feed feels flat. Letting people post with a colourful, gently animated card for the kind of update, the way LinkedIn's occasion posts work, makes career news feel like news and the feed feel alive, without making the app heavy.

## What Changes

- A new reusable library of post art in its own folder (`src/lib/post-art/`): a catalogue of looks, one frame component every look uses, shared gentle motion, and one file per scene. Adding a look is one scene file and one catalogue line.
- Fifteen flat 2D vector looks to start, three per post type (New role, Promotion, Hiring, Open to work, Milestone), each with its own palette (a primary colour for the title, a background and two accents). No 3D, no raster images, no gradients beyond a plain background wash, no filters.
- On the New post page, after a type is picked: a row of live mini looks for that type plus None (the first look is pre-selected), a "Title on the card" field (up to 60 characters, starting as the type's headline, e.g. "Starting a new role"), and a live preview of the card. The full update text stays below as the caption.
- In the feed, a post with a look shows its card at full post width (the type as a small eyebrow, the title large in the look's primary colour, the scene behind), with the full caption under it as today. Posts without a look are unchanged.
- Motion is CSS only (transform and opacity), slow and looping, runs only while the card is on screen, and stops under reduced motion. Scenes load lazily, only when needed.
- Mock data: the sample feed gets a few posts with looks; new posts keep their look and title until reload.

## Capabilities

### New Capabilities
- `post-art`: the post-art library (catalogue, frame, motion, scenes), the looks per type, picking a look and title on New post, the card in the feed, motion and weight rules.

### Modified Capabilities
(none: the feed specs are in changes that are not archived yet, so the card's place in a post is stated in `post-art`)

## Impact

- New folder `src/lib/post-art/` (`index.ts`, `PostArt.svelte`, `motion.css`, `scenes/*.svelte`).
- `src/lib/feed.svelte.ts`: `Post` gains optional `look` and `title`; `addPost` takes them; a few seed posts use looks.
- `src/routes/preview/feed/new/+page.svelte`: look picker, title field, preview.
- `src/lib/FeedPost.svelte`: renders the card above the caption.
- i18n: type headlines and look names (en and bn). No new dependencies.
