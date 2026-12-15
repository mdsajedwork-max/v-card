## 1. Library

- [x] 1.1 Create `src/lib/post-art/` with `index.ts` (Look type, LOOKS catalogue with palettes and lazy scene loaders, `looksFor`, `lookOf`), `motion.css` (shared keyframes that run only under `[data-live]`) and `PostArt.svelte` (1.91:1 frame, eyebrow and title in the palette's primary colour, live only on screen and never under reduced motion). Verify: `npm run check` passes.
- [x] 1.2 Draw the 15 scenes in `src/lib/post-art/scenes/` (three per type), flat vectors with palette variables, no filters or raster, each about 3 KB. Verify: `npm run build` passes and each scene is its own small chunk.

## 2. Posting and the feed

- [x] 2.1 `feed.svelte.ts`: optional `look` and `title` on posts, `addPost` takes them, a few seed posts with looks. Verify: `npm run check` passes.
- [x] 2.2 New post page: look row (mini previews + None, first look preselected when a type is picked), "Title on the card" (60 characters, prefilled with the type headline), live preview, title required with a look. Verify: `npm run check` passes.
- [x] 2.3 `FeedPost`: the card above the caption when a post has a look. Verify: `npm run build` passes.
- [x] 2.4 en and bn strings: type headlines and look names. Verify: `npm run check` passes.

## 3. Check

- [ ] 3.1 Manual check by the user: every look on phone and PC, light and dark, reduced motion on and off, motion pauses off screen.
