## Context

`/preview/feed` renders `<Soon>`. People data lives in `src/lib/contacts.ts` (name, occupation, city, face) and the user in `holder` (`src/lib/products.ts`, with `face`). Avatars come from `faceStyle()`. The landing page's V Feed shows the same post anatomy in miniature (avatar, name, two lines, a tag such as "New role", a time). UI patterns already in the app: filter chips as visually hidden radio inputs (Gears Shop), 40px icon tiles, `vc-btn` buttons, 44px inputs with `line-control` border and `brand-ink` focus with a `brand-tint-strong` ring, `surface-card` panels with hairlines and `radius-md`. Reduced motion zeroes transitions globally.

## Goals / Non-Goals

**Goals:** a calm, readable, text-first feed; every interaction works without a backend; one state module the components share.

**Non-Goals:** images, video, link previews, reposting, editing or deleting posts or comments, following, notifications, infinite scroll, translating post bodies, persistence.

## Decisions

- **`src/lib/feed.svelte.ts`:**
  - Types `PostType = 'role' | 'promotion' | 'hiring' | 'open' | 'milestone'`, `Comment = { id, author: Person, text, at: number }`, `Post = { id, author: Person, type, text, at, likes, liked, comments: Comment[] }`, where `Person = { name, occupation, city, face, saved }` and `saved` marks authors who are in the user's contacts (drives the Saved contacts tab).
  - `feed = $state({ posts: seed() })`: 16 sample posts (all five types, some long, comment counts 0 to 5), 10 by saved contacts and 6 by people not saved so the two tabs differ, `at` relative to now.
  - Actions mutate the state in place (`toggleLike`, `addComment`, `addPost`); the `$state` proxy makes every component update. A module-level rune store is the same pattern as `i18n.svelte.ts` and `theme.svelte.ts`.
  - `ago(at, lang)` uses `Intl.RelativeTimeFormat` (`narrow` style, en / bn) for "2h" or "২ ঘণ্টা আগে"; "just now" under a minute.
  - `postUrl(id)` gives the mock public link.
- **`FeedPost.svelte`:** `<article aria-labelledby>` on `surface-card`, `radius-md`, 1px `line`, padding 20px.
  - Header: 40px avatar, name (`label`), "occupation · city · ago" (`body-sm` muted), tag chip on the right (28px, `brand-tint` / `brand-ink`).
  - Body: `body-lg`-sized text with `whitespace-pre-line`; clamped with `line-clamp-4` and a "See more" text button shown only if the element overflows (measured once with `scrollHeight > clientHeight`).
  - Counts row (`body-sm` muted), hairline, then three equal buttons (Like / Comment / Share), 44px high with icon and label.
  - Like: `aria-pressed`; liked state fills the button with `brand-tint` and turns it `brand-ink` with a bolder thumb (the Hugeicons component has no fill option); press animation scales the icon to 0.82 while pressed and springs back over `dur-fast` with `ease-spring`.
  - Comments open inline (`{#if open}`), the field is a 44px input with a 40px send icon button; Enter sends.
- **Share:** `navigator.share({ title, url })` when `navigator.canShare?.({ url })`; `AbortError` (user cancelled) is ignored. Fallback `navigator.clipboard.writeText(url)` and a 2s "Link copied" message in an `aria-live="polite"` span inside the post.
- **`FeedComposer.svelte`:** collapsed state is a row (user's avatar plus a button styled like an input, "Share a career update"). Expanded: type chips (radio group), a `<textarea maxlength=1500>` auto-growing to 8 rows, "N left" counter, Cancel (`vc-btn--secondary`) and Post (`vc-btn--primary`, disabled until valid). Focus moves to the type group on open and returns to the entry on close.
- **Page:** heading "Feed", composer, a two-option segmented control (For you, Saved contacts; radio inputs as in the Me switches), then the posts in a `max-w-[640px]` column with 16px gaps; a message when Saved contacts has no posts. Type filter chips were dropped at review: two tabs are simpler and match how people browse.
- **Strings:** interface labels in en and bn (tags, actions, counts with plural-free forms like "Likes 24", composer, share messages). Sample post bodies and comments stay in English.

## Risks / Trade-offs

- [`navigator.share` is missing on most desktop browsers and inside some iframes] → Clipboard fallback; the simulator iframe may also block clipboard writes without focus, so a failed copy shows the link text to copy by hand.
- [Clamp detection measured once can miss a font that loads later] → Re-measure on the `document.fonts.ready` promise.
- [Mock state resets on reload] → Stated in the spec as intended until a backend exists.
