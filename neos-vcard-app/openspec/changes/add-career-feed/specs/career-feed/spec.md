## Purpose

A text-only career feed on the Feed tab where people post and react to career updates (new roles, promotions, hiring, open to work, milestones), comment, and share posts outside the app.

## ADDED Requirements

### Requirement: Career posts
The Feed tab SHALL list posts newest first. Each post SHALL show the author's avatar, name, occupation and city, how long ago it was posted, its post-type tag, and its text. Posts SHALL contain text only: no images, video or link previews. Text longer than about four lines SHALL be clamped with a "See more" control that expands it in place. On screens 760px and wider the feed SHALL be a single column about 640px wide. All interface labels SHALL be in English and Bangla.

#### Scenario: Reading a post
- **WHEN** the user opens the Feed tab
- **THEN** the newest post is first and shows the author's avatar, name, "occupation · city · 2h", a "New role" tag and its text, with no media

#### Scenario: Long post
- **WHEN** a post's text is longer than four lines
- **THEN** it is cut at four lines with "See more", and tapping it shows the full text

### Requirement: Post types
Every post SHALL have exactly one type, shown as its tag: New role, Promotion, Hiring, Open to work or Milestone. The feed SHALL NOT offer filtering by type.

#### Scenario: Tag on a post
- **WHEN** a post is a Hiring post
- **THEN** it shows a "Hiring" tag beside the author

### Requirement: Feed tabs
Above the posts, the feed SHALL offer two tabs: For you, selected on arrival, listing every post; and Saved contacts, listing only posts whose author is one of the user's saved contacts. Exactly one tab SHALL be selected at a time and its state SHALL be exposed to assistive technology. The user's own posts SHALL appear in For you only. When Saved contacts has no posts, the feed SHALL say that the user's saved contacts have not posted yet.

#### Scenario: For you
- **WHEN** the user opens the Feed tab
- **THEN** For you is selected and posts from saved contacts and from people the user has not saved are both listed

#### Scenario: Saved contacts
- **WHEN** the user selects Saved contacts
- **THEN** only posts by people in the user's saved contacts are listed

### Requirement: Like
Each post SHALL have a Like button showing the like count. Pressing it SHALL toggle the user's like, update the count at once, and show the button filled in the brand colour while liked, with a small press animation that is absent under reduced motion. The button SHALL expose its pressed state.

#### Scenario: Like and unlike
- **WHEN** the user likes a post with 24 likes
- **THEN** the button shows as liked and the count reads 25; pressing again returns it to 24 and unliked

### Requirement: Comments
Each post SHALL show its comment count and a Comment button. Pressing Comment SHALL open a comment section under that post showing the two most recent comments (author, text, time ago), a "View all" control when there are more, and a field to write a comment with a send button. Sending SHALL add the comment at the end, clear the field and update the count. Empty or whitespace-only comments SHALL NOT be sent. Pressing Comment again SHALL close the section.

#### Scenario: Add a comment
- **WHEN** the user opens comments on a post with 5 comments and sends "Congratulations!"
- **THEN** "Congratulations!" appears as the newest comment under the user's name and the count reads 6

#### Scenario: View all
- **WHEN** a post has 5 comments and the comment section is open
- **THEN** the 2 most recent are shown with "View all 5 comments", which reveals the rest

### Requirement: Share outside the app
Each post SHALL have a Share button that shares a link to the post outside the app and SHALL NOT repost it inside the app. Where the device offers a share sheet, Share SHALL open it with the post's link and a short title. Otherwise Share SHALL copy the link to the clipboard and briefly confirm "Link copied" in a way assistive technology announces. A cancelled share sheet SHALL do nothing.

#### Scenario: Phone with share sheet
- **WHEN** the user taps Share on a phone that supports sharing
- **THEN** the system share sheet opens with the post's link

#### Scenario: PC without share sheet
- **WHEN** the user clicks Share in a browser without a share sheet
- **THEN** the post's link is copied and "Link copied" shows briefly

### Requirement: Compose a career update
Above the feed, a "Share a career update" entry SHALL open a composer with the post types to choose from, a text field, a live remaining-character count, and Post and Cancel buttons. Post SHALL be disabled until a type is chosen and the text is not blank, and the text SHALL be limited to 1,500 characters. Posting SHALL add the post at the top of the feed as the user's own, "just now", and close the composer. Cancel SHALL close it without posting. Focus SHALL move into the composer when it opens and back to the entry when it closes.

#### Scenario: Post an update
- **WHEN** the user chooses Promotion, writes "Promoted to Head of Product" and presses Post
- **THEN** the composer closes and the feed starts with the user's Promotion post, "just now"

#### Scenario: Missing type
- **WHEN** the user writes text but has not chosen a type
- **THEN** Post stays disabled

#### Scenario: Length limit
- **WHEN** the text reaches 1,500 characters
- **THEN** no more characters can be typed and the counter shows 0 remaining

### Requirement: Session-only data
Until there is a backend, the feed SHALL start from sample posts, and likes, comments and new posts SHALL last only while the app stays open; reloading SHALL restore the sample feed.

#### Scenario: Reload
- **WHEN** the user likes a post, adds a comment and reloads the app
- **THEN** the feed shows the original sample posts and counts
