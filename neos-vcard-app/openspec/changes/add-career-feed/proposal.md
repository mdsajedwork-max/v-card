## Why

V Card's platform pitch is that the card is the entry point and the network is the reason to stay. The Feed tab is still a placeholder. A focused, text-only career feed (new roles, promotions, hiring, open to work, milestones) gives people a reason to come back without becoming another social network of photos and videos.

## What Changes

- The Feed tab shows a list of **text-only career posts**, newest first. Each post: author avatar, name, occupation and city, time ago, a **post-type tag**, and the text (long text clamps with "See more"). No images, video or link previews.
- **Post types:** New role, Promotion, Hiring, Open to work, Milestone, shown as a tag on each post.
- **Two tabs:** **For you** (every post, selected on arrival) and **Saved contacts** (only posts by people the user has saved). No filtering by type.
- **Like:** toggle with a live count; filled brand colour when liked.
- **Comment:** opens a comment section under the post with the latest comments, "View all", and a field to add one.
- **Share:** external only, never a repost. Uses the device share sheet where available; otherwise copies the post link and confirms "Link copied".
- **Compose:** a "Share a career update" entry at the top opens a composer: choose a type (required), write up to 1,500 characters, post. The new post appears at the top.
- **Mock data:** 16 posts, 10 by saved contacts and 6 by people the user has not saved; likes, comments and new posts last for the visit only (no backend). Post links are mock `https://neos-vcard.vercel.app/p/<id>`.
- Decision recorded: composing is included in this change (option A from exploration).

## Capabilities

### New Capabilities
- `career-feed`: the Feed tab: text-only career posts, post types, For you and Saved contacts tabs, like, comment, external share and composing.

### Modified Capabilities

## Impact

- `src/routes/preview/feed/+page.svelte` replaces the placeholder.
- New `src/lib/feed.svelte.ts` (post and comment types, mock posts, reactive feed state, helpers), `src/lib/FeedPost.svelte`, `src/lib/FeedComposer.svelte`.
- `src/lib/i18n.svelte.ts`: feed strings in en and bn (post texts stay in English as sample data).
- Reuses `faces.ts` avatars and `contacts.ts` people. No new dependencies.
