## ADDED Requirements

### Requirement: Looks per post type
Superseded by add-post-art-kit: every post type SHALL offer at least three looks, each the type's line-art picture with a motif and its own palette; the original fifteen hand-drawn looks map to their kit replacements. Each look's title SHALL read clearly on its background, and looks SHALL keep their own colours in light and dark app themes.

#### Scenario: Looks for a type
- **WHEN** the user picks Milestone on the New post page
- **THEN** the look row shows at least three Milestone looks and None


### Requirement: Pick a look and a title when posting
On the New post page, once a post type is picked, the page SHALL show a row of live mini previews of that type's looks followed by None, with the first look selected. Changing the type SHALL select the new type's first look. With a look selected, a "Title on the card" field SHALL show, up to 60 characters, starting with the type's headline (for example "Starting a new role" for New role) unless the user has already typed a title, and a live preview of the card SHALL show the look with that title. The caption field SHALL stay below. Post SHALL need a non-empty title when a look is selected; with None, the post SHALL be text only, as before.

#### Scenario: Default look and title
- **WHEN** the user picks New role
- **THEN** the first New role look is selected, the title reads "Starting a new role", and the preview shows the card

#### Scenario: Text only
- **WHEN** the user picks None
- **THEN** the title field and preview are hidden and the post is published without a card

### Requirement: The card in the feed
A post made with a look SHALL show its card above the caption at the post's full width, in a 1.91:1 frame: the post type as a small eyebrow, the title large in the look's primary colour, the scene behind them. The full caption SHALL follow under the card exactly as for other posts (clamped with See more). Posts without a look SHALL look as they do today. The card SHALL be decorative for assistive technology apart from its title, which SHALL be readable text.

#### Scenario: Post with a look
- **WHEN** the user posts a Promotion with the rocket look and the title "Head of Operations"
- **THEN** the feed shows the rocket card with "Head of Operations" in the look's primary colour, and the caption below it

### Requirement: Gentle motion, light weight
Superseded by add-post-art-kit (smooth motion, tap and tilt): scenes SHALL animate only movement, rotation, scale and fade, only while the card is at least half on screen (pausing in place when it leaves), and SHALL be completely still under reduced motion. Scenes SHALL be inline vectors without raster images, 3D effects, blur or shadow filters.

#### Scenario: Off screen
- **WHEN** a card scrolls out of view
- **THEN** its animation pauses where it is, and resumes from there when it comes back

#### Scenario: Reduced motion
- **WHEN** reduced motion is on
- **THEN** every card shows its scene still


### Requirement: A reusable library
Superseded by add-post-art-kit: post art SHALL live in its own folder with one catalogue that builds every look from tables (a picture per post type, palettes, motifs), one motion kit, and one frame component that renders any look by id with a given title and eyebrow, so that adding a post type needs only a catalogue row and other screens can show a card by look id.

#### Scenario: Add a post type
- **WHEN** a developer adds a post type and its catalogue row
- **THEN** its looks appear in the picker and can be posted, with no other code change

