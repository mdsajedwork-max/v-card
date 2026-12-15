## 1. Data and strings

- [x] 1.1 Create `src/lib/feed.svelte.ts` (types, sample posts across all five types by saved and unsaved authors, reactive `feed` state, `toggleLike`, `addComment`, `addPost`, `ago`, `postUrl`); verify `npm run check` passes
- [x] 1.2 Add en and bn feed strings (post types, For you, Like, Comment, Share, counts, See more, View all, write a comment, send, Link copied, composer labels, characters left, Post, Cancel, no posts from saved contacts, just now); verify `npm run check` passes

## 2. Components

- [x] 2.1 Create `src/lib/FeedPost.svelte`: header with tag, clamped text with See more, counts, Like toggle with press animation, inline comments with View all and send, external Share with clipboard fallback and live "Link copied"; verify `npm run check` passes
- [x] 2.2 Create `src/lib/FeedComposer.svelte`: collapsed entry, type chips, 1,500-character textarea with counter, Post disabled until valid, focus moved in and back; verify `npm run check` passes

## 3. Page

- [x] 3.1 Replace the Feed placeholder in `src/routes/preview/feed/+page.svelte` with heading, composer, For you and Saved contacts tabs and the post column, including the empty Saved contacts message; verify `npm run check` and `npm run build` pass
- [ ] 3.2 Hand off to the user for a manual check in the simulator: feed at 393 and 1440 wide in both themes and languages, both tabs, like, comments, share on phone and PC, composing and its validation
