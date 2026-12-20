## Purpose

Lets each profile carry background sections (experience, education, skills, projects and more) that visitors see on the public profile, that the owner manages from Me, and that prefill a new CV.

## ADDED Requirements

### Requirement: Sections belong to each profile
Each profile SHALL have its own optional sections, chosen from a fixed set and always shown in this order: Experience, Education, Skills, Projects, Certifications, Awards, Publications, Volunteer, References. Experience, Education, Projects, Publications, Volunteer and References SHALL be lists of entries. Skills, Certifications and Awards SHALL be lists of short items. A profile SHALL have at most one of each section. Name, occupation, bio, contacts and links SHALL keep working as they do today. Until there is a backend, sections SHALL last while the app stays open and reset on reload.

#### Scenario: Separate per profile
- **WHEN** the user adds Education to Work and then switches Me to Photography
- **THEN** Photography shows no Education section

#### Scenario: Fixed order
- **WHEN** a profile has Skills and Experience, added in that order
- **THEN** Experience shows above Skills everywhere sections are shown

### Requirement: Entry fields per section
Each entry SHALL have a title and MAY have an organisation, a place, a start month, an end month and a description. The labels SHALL fit the section:
- Experience: role, company, place, start, end, description.
- Education: degree, institution, result, start, end.
- Projects: name, role or client, link, start, end, description.
- Publications: title, publisher, link, date (start only), description.
- Volunteer: role, organisation, place, start, end, description.
- References: name, position and company, phone or email, with no dates.

An entry with a start and no end SHALL read as ongoing ("Present"). Text SHALL be plain, with no formatting.

#### Scenario: Ongoing role
- **WHEN** an Experience entry has start 2023-04 and no end
- **THEN** it shows "Apr 2023 - Present", with the month written in the app's language

#### Scenario: Publication date
- **WHEN** the user edits a Publications entry
- **THEN** it offers a single date and no end date

### Requirement: Who can see each section
Each section SHALL have its own Public or Hidden setting, changed with the same who-can-see menu as contacts and links. A newly added section SHALL be Public, except References, which SHALL be Hidden. A profile's own Public or Hidden status SHALL NOT change a section's setting.

#### Scenario: Hide a section
- **WHEN** the owner sets Skills to Hidden
- **THEN** visitors no longer see Skills, and the owner still sees it on Manage with the Hidden state

#### Scenario: References start hidden
- **WHEN** the owner adds References
- **THEN** its setting is Hidden until the owner changes it

### Requirement: Visitors see public sections on the Info tab
Wherever another person's profile or the owner's Preview is shown with its contact details (card tap, QR, bump, saved contact, a saved author from the feed, Me's Preview), the profile SHALL show its Public sections that have at least one entry or item. They SHALL appear below the contact buttons and tiles, inside the Info tab when the profile has tabs. Each section SHALL be a group that can be opened and closed. Every group SHALL start closed except the first, and its heading SHALL show the section name and how many entries or items it holds. Entry lists SHALL show each entry's title, then organisation and place, then dates, then description. Skills SHALL show as tags. Certifications and Awards SHALL show as a list. Hidden or empty sections SHALL NOT show, and no section heading SHALL appear without content. An unsaved author opened from the feed (posts only) SHALL NOT show sections.

#### Scenario: Visitor reads Experience
- **WHEN** a visitor opens a profile with Public Experience (2 entries) and Public Skills
- **THEN** below the contact tiles they see "Experience 2" open with both entries, and "Skills" closed

#### Scenario: Nothing to show
- **WHEN** every section of a profile is Hidden or empty
- **THEN** the Info tab looks exactly as it did before this change

#### Scenario: Posts-only author
- **WHEN** the user opens an unsaved author from the feed
- **THEN** only the posts show, with no sections

### Requirement: Owner manages sections on Me
On Me, in the Manage tab and below Links, the owner SHALL see a Profile sections group. It SHALL list every section the profile has, in the fixed order, each with its name, a one-line summary, an Edit control and the who-can-see menu. The summary SHALL be the first entry's title and organisation, or the first items joined with commas. Below the list, Add section SHALL offer only the sections the profile does not have yet, and picking one SHALL open its editor empty. When every section is added, Add section SHALL NOT show. When the profile has no sections, the group SHALL show a short line explaining what sections are for, with Add section.

#### Scenario: Add Education
- **WHEN** the owner taps Add section and picks Education
- **THEN** the Education editor opens with one empty entry ready to fill in

#### Scenario: Only missing sections offered
- **WHEN** the profile has Experience and Skills and the owner taps Add section
- **THEN** the list does not include Experience or Skills

### Requirement: Edit one section
The section editor SHALL edit one section of the shown profile on a copy. Save SHALL replace the section, and Cancel, back or Escape SHALL drop the changes. The owner SHALL be able to add, remove and move up or down entries or items. Months SHALL be picked with a month input. On Save, blank items and fully blank entries SHALL be dropped. An entry that has other content but no title SHALL block saving, with an error on that title that says what to fill in. If nothing is left after dropping blanks, the section SHALL be removed from the profile. The editor SHALL also offer Remove section, which asks for confirmation and then removes the section and its content.

#### Scenario: Blank rows dropped
- **WHEN** the owner saves Skills with items "Figma", an empty item and "SQL"
- **THEN** Skills holds Figma and SQL

#### Scenario: Entry needs a title
- **WHEN** the owner saves an Education entry with an institution and no degree
- **THEN** the editor stays open and the degree field says it is required

#### Scenario: Cancel drops changes
- **WHEN** the owner edits an Experience entry and taps Cancel
- **THEN** the profile's Experience is unchanged

#### Scenario: Remove section
- **WHEN** the owner confirms Remove section on Volunteer
- **THEN** Volunteer is gone from Manage and from visitors' view, and Add section offers it again

### Requirement: Copying a profile copies its sections
Creating a new profile as a copy of another SHALL copy all of its sections, with the same content and visibility. A new empty profile SHALL start with no sections. Later edits to either profile SHALL NOT affect the other.

#### Scenario: Copy then edit
- **WHEN** the user copies Work into a new profile and then edits the copy's Skills
- **THEN** Work's Skills are unchanged

### Requirement: New CVs are filled from the profile's sections
Creating a CV for a profile SHALL copy that profile's sections into the CV, whatever their visibility: Experience into Experience, Education into Education, Projects into Projects, Skills into Skills, Certifications into Certifications, Awards into Achievements, Publications into Publications, Volunteer into Volunteer, and References into References. A section the template does not suggest SHALL be added after the template's own sections. When the profile has Experience entries, those SHALL be used instead of entries built from career posts. Achievements SHALL keep milestone posts after the profile's Awards. The copy SHALL happen once. Later changes to the profile SHALL NOT change the CV, and changes to the CV SHALL NOT change the profile. The CV builder SHALL offer Publications and Volunteer as sections with entries, like its other sections.

#### Scenario: Prefill Education
- **WHEN** a profile has two Education entries and the user creates a Corporate CV
- **THEN** the CV's Education section holds those two entries

#### Scenario: Section outside the template
- **WHEN** a profile has Volunteer and the user creates a Government job CV
- **THEN** the CV has a Volunteer section after the template's own sections

#### Scenario: Profile experience wins over posts
- **WHEN** a profile has one Experience entry and two "new role" posts
- **THEN** the new CV's Experience holds the profile's one entry only

#### Scenario: One-way copy
- **WHEN** the user edits Skills on the profile after creating the CV
- **THEN** the CV's Skills are unchanged
