## Purpose

Gives every post type a set of rich, smooth, interactive post-art looks from one shared kit, so any career update can carry art that feels alive on a phone.

## ADDED Requirements

### Requirement: Looks for every post type
Every post type SHALL offer at least three looks. A look SHALL combine the type's own picture (line art that says what the post is about), one of six motifs (Burst, Orbit, Rise, Draw, Confetti, Signal) and a palette. The look picker SHALL show the type's recommended three first, then the rest, then None. Each look SHALL have a name in English and Bangla.

#### Scenario: A new type has art
- **WHEN** the user picks Product launch while writing a post
- **THEN** at least three looks with the launch picture appear in the picker

#### Scenario: Every type covered
- **WHEN** the look list is built
- **THEN** each of the 28 post types has at least three looks

### Requirement: Depth layers
Each look SHALL draw three layers on one canvas: the motif field at the back, the picture in the middle and particles in front, keeping the title side of the card calm and readable at 4.5:1 against the look's background.

#### Scenario: Title stays readable
- **WHEN** any look shows a post title
- **THEN** no moving element crosses the title area

### Requirement: Smooth motion
Motion SHALL run only while at least half of the card is on screen, and SHALL pause in place when it leaves, resuming from the same frame (no snap back). Only position, scale, rotation and opacity SHALL animate. Loops SHALL be seamless (no visible restart). Elements SHALL move with their own phases and spring or sine easing, not in lock step. A look SHALL fade in when its picture is ready rather than appear at once. A long feed SHALL animate no more than the cards on screen.

#### Scenario: Scroll a card half away
- **WHEN** a moving card scrolls until less than half is visible and then back
- **THEN** it stops where it was and continues from there, with no jump

### Requirement: Tap response
A tap or click on post art SHALL send a burst from the touch point, squash the picture and spring it back, and push nearby particles away, settling within about a second. Taps SHALL not open or change the post.

#### Scenario: Tap the picture
- **WHEN** the user taps a post's art
- **THEN** a burst starts where they tapped and the picture springs

### Requirement: Tilt and pointer parallax
On a phone, tilting it SHALL shift the three layers by different amounts (the front most), smoothed so small sensor noise does not jitter. Where the browser needs permission for motion (iPhone), the first tap on any post art SHALL ask once; if refused, tap response still works and no further prompt appears. On a device with a mouse, the pointer over the art SHALL give the same parallax.

#### Scenario: Tilt the phone
- **WHEN** the user tilts their phone while a post's art is on screen
- **THEN** the front particles move more than the picture, and the picture more than the background

#### Scenario: Motion access refused
- **WHEN** the user refuses motion access on iPhone
- **THEN** taps still respond and the app does not ask again

### Requirement: Reduced motion
Under reduced motion, post art SHALL show a still, complete frame; taps and tilt SHALL not animate it.

#### Scenario: Reduced motion on
- **WHEN** the device asks for reduced motion
- **THEN** every look is still, with its picture fully drawn

### Requirement: Existing looks keep working
Posts that use one of the 15 original look ids SHALL show the kit look that replaces it (same type, closest motif and palette).

#### Scenario: An old sample post
- **WHEN** the feed shows a sample post saved with the old trophy look
- **THEN** it shows the milestone kit look that replaced it
