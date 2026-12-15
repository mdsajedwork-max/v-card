## Purpose

Defines how the new V Card app carries the V Card concept, so people and models can start work from it without having the whole story retold.

## ADDED Requirements

### Requirement: Verbatim context bundle
The new project SHALL contain byte-for-byte copies of the V Card reference material, not summaries: both design-system documents, the homepage blueprint, the landing page's main specs and its archived change history. Each copy SHALL be identical to its source at copy time.

#### Scenario: Copies match sources
- **WHEN** a copied file is compared with its source
- **THEN** the contents are identical

#### Scenario: Superseded document is labelled
- **WHEN** both design-system documents are present
- **THEN** the folder layout or a README names which one reflects the shipped landing page (Geist and Anek Bangla) and which is the earlier Sora and Instrument Sans version

#### Scenario: Landing specs are reference only
- **WHEN** the new project's own OpenSpec spec list is inspected
- **THEN** it does not list the landing page's header, hero or design-foundation capabilities as its own

### Requirement: Own OpenSpec root
The new project SHALL have its own OpenSpec root whose configuration carries the V Card concept (what the product is, who it is for, brand and content rules, languages, stack and conventions) and points to the copied context files for detail.

#### Scenario: Config is discovered
- **WHEN** OpenSpec commands are run from inside the new project folder
- **THEN** they resolve to the new project's own root, not the landing page's

#### Scenario: Context is available to proposals
- **WHEN** a new change is proposed in the new project
- **THEN** the project `context:` is loaded and names the concept, the stack and the location of the copied reference files

### Requirement: Orientation file for assistants
The new project SHALL include a short `CLAUDE.md` that tells an assistant to read the copied context before planning and not to modify the landing page project.

#### Scenario: Guardrail stated
- **WHEN** `CLAUDE.md` is read
- **THEN** it states the context folder to read first and that the landing page project is read-only
