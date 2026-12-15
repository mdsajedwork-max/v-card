## ADDED Requirements

### Requirement: One CV per profile
Each of the user's profiles SHALL have at most one CV, kept with that profile: switching the active profile SHALL switch which CV Me shows, and deleting a profile SHALL delete its CV. Until there is a backend, CVs SHALL last while the app stays open and reset on reload.

#### Scenario: Separate CVs
- **WHEN** the user builds a CV on Work and then opens Me on Photography
- **THEN** Photography shows no CV until one is built for it

### Requirement: Start from a template, prefilled
With no CV yet, Me SHALL offer Create CV, which asks the user to pick one of the templates: Corporate / MNC, Government job, Fresh graduate, Medical, Engineering / technical, Creative, Business / founder, Overseas. Each template SHALL show its name, who it is for and a small preview. Creating SHALL fill the CV once from the profile: a header with name, occupation, phone, email, address and links; a Summary from the bio; an Experience entry for each "new role" or "promotion" post made as that profile (its text as the description, its date as the start); an Achievements entry for each "milestone" post. Sections and fields the template adds that the profile cannot fill (for example NID, BMDC registration, GPA) SHALL be present and empty. Later changes to the profile or posts SHALL NOT change the CV.

#### Scenario: Prefill from posts
- **WHEN** the user creates a Corporate CV on Work, which has one milestone post and one hiring post
- **THEN** the CV has the Work header and Summary, an Achievements entry from the milestone post, and nothing from the hiring post

#### Scenario: Government template fields
- **WHEN** the user creates a Government job CV
- **THEN** it includes empty fields for father's name, mother's name, NID, date of birth, religion, present address and permanent address

### Requirement: Edit sections, fields and entries
The builder SHALL list the CV's sections in order. The user SHALL be able to remove any section (with Undo shown briefly), move a section up or down, rename a section, and add a new section by giving it a title and choosing its kind: a paragraph, a bullet list, or a list of entries (each entry with title, organisation, place, start, end and description). Inside a section the user SHALL be able to add and remove entries, and remove any field or add a new labelled field. Changes SHALL show in a live preview beside the builder from 760px and on a Preview tab under 760px.

#### Scenario: Remove a built-in field
- **WHEN** the user removes Religion from the Government job personal details
- **THEN** it disappears from the builder and the preview

#### Scenario: Add a custom section
- **WHEN** the user adds a section "Languages" as a bullet list with "Bangla" and "English"
- **THEN** it appears in the preview where it was added

### Requirement: Change template and language later
The user SHALL be able to change the CV's template at any time without losing content: sections and fields the new template does not suggest SHALL stay and render in the template's plain style, and the builder SHALL mark them as not usual for this template. The user SHALL be able to set the CV's language to English or Bangla, which changes the built-in headings and labels only, never the user's own text. The photo SHALL be on or off per CV, defaulting by template (off for Overseas, on for the others).

#### Scenario: Switch template
- **WHEN** a Government job CV with filled NID is switched to Overseas
- **THEN** all content stays, the NID field is kept and marked as not usual for Overseas, and the photo turns off

### Requirement: CV page and PDF
Each CV SHALL have its own page showing it in its template on an A4-proportioned sheet, with Download PDF, which uses the browser's print to save a PDF with only the CV on it (no app chrome). The CV's text SHALL be real text, not an image, in a single reading order so applicant tracking systems can read it.

#### Scenario: Download
- **WHEN** the user taps Download PDF on the CV page
- **THEN** the browser's save as PDF opens with just the CV, page-sized

### Requirement: Where the CV shows
On Me, once a CV exists, the Links section SHALL list a "CV" row with the template's name, the same who-can-see menu as links (Public or Hidden), Edit (opens the builder) and opening the row SHALL show the CV page. With no CV, the Links section SHALL offer Create CV. In the stranger's preview and on a profile opened by others, a Public CV SHALL appear as a tile labelled CV in the icon grid, opening the CV page; a Hidden CV SHALL not appear anywhere outside Me.

#### Scenario: Public CV in the grid
- **WHEN** the user's Work CV is Public and someone opens the Work profile
- **THEN** the grid has a CV tile that opens the CV page

#### Scenario: Hidden CV
- **WHEN** the CV is set to Hidden
- **THEN** the preview has no CV tile, and Me still lists it with Edit

### Requirement: A design per template
Each template SHALL have its own visual design, not a shared style:
- Corporate / MNC: one clean column, sans-serif, black and grey only.
- Government job: formal, centred header with the photo, personal details as a two-column labelled table, ruled section headings.
- Fresh graduate: one column with light brand-colour accents; skills shown as chips.
- Medical: calm serif headings, registration and qualifications high on the page, a thin teal rule.
- Engineering / technical: a band under the header with skills and tools side by side, then one column.
- Creative: a coloured sidebar on the left holding the photo, contact, skills and links; experience and work in the main column; a bold name.
- Business / founder: a bold header band with the name and the company, sections in a compact one-page layout.
- Overseas: international minimal, no photo by default, generous spacing.
Every design SHALL keep the CV's text as real, selectable text. Each template SHALL be labelled "ATS-friendly" (single reading column: Corporate, Government, Fresh graduate, Medical, Overseas) or "Design-forward" (Engineering, Creative, Business), with the label shown in the template picker and next to the template control in the builder.

#### Scenario: Creative looks different
- **WHEN** the user switches a CV from Corporate to Creative
- **THEN** the preview shows a coloured sidebar with the photo and contact, and the template is labelled Design-forward

### Requirement: Real previews in the template picker
Each template card in the picker SHALL show the user's own CV as it would look in that template: built from the same profile and posts the CV will be filled from, in that template's design, shrunk to fit the card. Nothing SHALL be saved until a template is picked.

#### Scenario: Pick by looking
- **WHEN** the user opens the template picker on the Work profile
- **THEN** every card shows "Rafiq Islam", "Founder" and the Work profile's details in that card's design

### Requirement: Same look at every size
The CV SHALL be laid out at A4 width and scaled as a whole to fit wherever it is shown (template cards, the builder's preview, the CV page at any screen width), so text, spacing and line breaks stay the same as on paper. Printing and Download PDF SHALL use the unscaled A4 layout.

#### Scenario: Phone matches paper
- **WHEN** the CV page is opened on a 375px-wide phone
- **THEN** the sheet is a shrunk copy of the A4 page, with the same line breaks as the PDF

### Requirement: Builder on phones
Under 760px the builder SHALL fit the screen width with no sideways scrolling: every field, select, date input and button SHALL shrink to the screen, and the Edit and Preview tabs SHALL stay pinned under the builder's top bar while scrolling.

#### Scenario: Narrow phone
- **WHEN** the builder is used at 360px wide with long template names and date fields
- **THEN** nothing extends past the screen edge and the tabs stay visible while scrolling

