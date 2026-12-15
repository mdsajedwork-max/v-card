## MODIFIED Requirements

### Requirement: Manual theme override is remembered
Choosing Light or Dark on the Settings page SHALL apply that theme at once across the whole app and SHALL be remembered on the device for later loads. Choosing System SHALL clear the override and follow the device again.

#### Scenario: User picks Dark
- **WHEN** the user picks Dark on the Settings page on a device set to light mode and reloads the app
- **THEN** the app loads in the dark theme

#### Scenario: User picks System
- **WHEN** the user had picked Dark and then picks System on a device set to light mode
- **THEN** the app switches to the light theme and later loads follow the device
