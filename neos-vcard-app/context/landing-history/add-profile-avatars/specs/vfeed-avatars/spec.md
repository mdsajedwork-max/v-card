## Purpose

Shows illustrated profile faces for the people in the V Feed section, randomly assigned on each page load.

## ADDED Requirements

### Requirement: Faces replace initials
Each network node and each delivered post avatar in the V Feed section SHALL show a profile face from the avatar sheet, clipped to a circle, instead of the person's initials. The person's name SHALL remain available to assistive technology.

#### Scenario: Network node
- **WHEN** the V Feed section is shown with JavaScript enabled
- **THEN** every network node shows a face and no initials are visible

#### Scenario: Placeholder posts
- **WHEN** the feed shows its grey placeholder posts
- **THEN** their avatars stay blank

### Requirement: Random distinct assignment per load
On every page load, faces SHALL be assigned to people at random from all faces in the sheet, with no two people sharing a face. The same person SHALL show the same face in the network and in the feed. Assignment SHALL NOT change until the page is reloaded.

#### Scenario: Reload
- **WHEN** the user reloads the page
- **THEN** people may show different faces than before, and still no two share one

#### Scenario: Consistency
- **WHEN** Farzana's post arrives in the feed
- **THEN** its avatar shows the same face as Farzana's network node

### Requirement: Without JavaScript
Without JavaScript, avatars SHALL render as neutral circles with no face and no layout shift once faces load.

#### Scenario: No JS
- **WHEN** the page renders without JavaScript
- **THEN** the avatars are plain circles and the layout is unchanged
