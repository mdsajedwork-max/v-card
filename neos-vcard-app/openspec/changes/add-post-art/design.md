## Context

Posts (`src/lib/feed.svelte.ts`) are `{ id, author, type, text, at, likes, liked, comments }` with five types; `FeedPost.svelte` renders author, type tag and clamped text; `routes/preview/feed/new/+page.svelte` has type chips and a caption textarea. Motion elsewhere uses GSAP and CSS keyframes, with `html.reduced` for reduced motion; the bump and hero art already pause off screen with `IntersectionObserver`. The user asked for a separate, growing library, flat 2D only, and nothing heavy. See proposal.md for why.

## Goals / Non-Goals

**Goals:**
- A self-contained `src/lib/post-art/` that any screen can use by look id.
- Fifteen light scenes; feed first load unaffected by how many exist.

**Non-Goals:**
- User-uploaded images, editing a scene's colours, video or Lottie, 3D or depth effects.
- Changing posts after they are published (no edit-post yet).

## Decisions

1. **Library layout.**
   ```
   src/lib/post-art/
     index.ts         LOOKS catalogue + helpers (looksFor(type), lookOf(id))
     PostArt.svelte   the frame: 1.91:1 card, eyebrow + title over the scene, live/still switch
     motion.css       shared keyframes and utility classes (drift, bob, sweep, pulse, rise, spin-slow)
     scenes/<id>.svelte  one scene per file: a stack of <svg viewBox="0 0 382 200" class="layer"> sheets
   ```
   `index.ts`: `type Look = { id; type: PostType; name: Key; palette: { title, bg, a, b }; scene: () => Promise<{ default: Component }> }`, where `scene` is a dynamic `import('./scenes/<id>.svelte')`. Vite splits each scene into its own small chunk.
   *Alternative:* one big component with a `switch`. Rejected: everything would load at once and the file would grow without limit.
2. **Frame.** `PostArt.svelte` props: `look`, `title`, `eyebrow`, `size: 'card' | 'mini'`. It awaits the scene (`{#await}`), paints the palette background first so there is no flash, places the eyebrow and title at the left over the scene's open area (each scene leaves its left 55% calm), and sets `data-live` from an `IntersectionObserver` (and never under `html.reduced`). `motion.css` animates only inside `[data-live]`, so off-screen and reduced-motion cards are still by CSS alone.
3. **Scenes.** Flat fills from the look's palette passed as CSS variables (`--a`, `--b`, `--bg`), plain shapes and paths, split into layers that move as wholes (see 7). No filters, masks or raster. Budget about 3 KB per scene file. The 15:
   - role: `role-sunrise`, `role-door`, `role-plane`
   - promotion: `promo-steps`, `promo-rocket`, `promo-star`
   - hiring: `hiring-orbit`, `hiring-megaphone`, `hiring-chair`
   - open: `open-compass`, `open-signal`, `open-path`
   - milestone: `milestone-confetti`, `milestone-trophy`, `milestone-balloons`
4. **Data.** `Post` gains optional `look?: string` and `title?: string`; `addPost(type, text, look?, title?)`. Three or four seed posts get looks so the feed shows the idea at once.
5. **New post page.** After the type chips: a horizontal, scrollable row of `PostArt size="mini"` buttons (aria-pressed) plus a None button; the title field (maxlength 60) prefilled from `post_head_<type>` until the user types; a full-width live preview. Post requires a title when a look is chosen.
6. **Feed.** `FeedPost` renders `PostArt` above the text when `post.look` is set; eyebrow = the type label; the existing type tag in the header stays.

7. **Smooth motion (by review: the first build dropped frames).** Moving shapes inside one SVG makes the browser repaint the drawing on the main thread every frame. A scene is instead a stack of full-size `<svg class="layer">` sheets sharing one viewBox; only whole layers move, by transform and opacity, so the compositor (GPU) moves them without repainting. Each moving layer sets its pivot with `--ox`/`--oy` (percent of the card) and its delay with `--d`. A card is live only while at least half of it is on screen, so a long feed animates one or two cards at a time.

## Risks / Trade-offs

- [Fifteen hand-drawn scenes is real design work] → start from simple compositions (a few shapes each) and refine visually in review.
- [Title contrast per palette] → palette chosen per look with the title colour tested against its background; titles are short (60 characters, two lines at most).
- [Many cards animating in a long feed] → only on-screen cards animate; transform and opacity only.
- [Dynamic imports and prerendering] → scenes load on the client after the frame paints its background; fine for a decorative card.
