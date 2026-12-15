## ADDED Requirements

### Requirement: Header border handover
During the page intro, the header SHALL stay hidden until the intro's top line reaches the header's bottom-border position. The header SHALL then be revealed with its border in place, so the moving line and the header border read as one continuous line. The header's own content SHALL ease into position as it is uncovered.

#### Scenario: Line becomes border
- **WHEN** the intro's top horizontal line arrives at 72px from the top of the viewport
- **THEN** the header's bottom border sits exactly where the line is, with no visible jump or double line

#### Scenario: No intro
- **WHEN** the intro does not play (reduced motion, no JavaScript, or skipped)
- **THEN** the header is visible at once with its border
