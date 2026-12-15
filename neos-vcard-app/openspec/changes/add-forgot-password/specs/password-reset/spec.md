## ADDED Requirements

### Requirement: Start from login
"Forgot password?" on the login page SHALL open the reset page with the phone or email typed on login already filled in. The reset page SHALL be reachable while signed out, SHALL have no app top bar or bottom navigation, and SHALL use the same layout as login (logo, form, card stage). Every step SHALL have Back: step 1 back to login, later steps to the step before.

#### Scenario: Prefilled
- **WHEN** the user has typed "01711123456" on login and taps Forgot password
- **THEN** the reset page opens with "01711123456" in its field

### Requirement: Find the account
Step 1 SHALL ask for the phone or email and offer Send code. It SHALL accept an email address or an 11-digit Bangladeshi mobile number starting with 01 (spaces, dashes and a leading +88 ignored), and otherwise SHALL say what is wrong under the field. It SHALL NOT reveal whether an account exists: any well-formed value goes on to step 2.

#### Scenario: Bad format
- **WHEN** the user enters "0171" and taps Send code
- **THEN** an error under the field asks for a valid phone number or email and the step does not change

### Requirement: One-time code
Step 2 SHALL say a 6-digit code was sent by SMS (phone) or email, showing the address partly hidden, and SHALL offer six digit boxes: typing a digit moves to the next box, Backspace on an empty box moves back, and pasting six digits fills all. Verify SHALL stay disabled until six digits are entered. A wrong code SHALL show an error and clear the boxes. Resend SHALL be locked for 30 seconds with a countdown, then send again and restart the countdown. Change SHALL go back to step 1. Until there is a backend the code SHALL be a fixed demo code shown in a small note.

#### Scenario: Wrong code
- **WHEN** the user enters six digits that are not the code
- **THEN** an error shows, the boxes clear and focus returns to the first box

#### Scenario: Resend
- **WHEN** 30 seconds have passed since the code was sent
- **THEN** Resend becomes available, and using it restarts the countdown

### Requirement: Try another way
The code step SHALL offer Try another way, which SHALL list the ways to verify: Get a code (the default, back to the code step) and, when the account has gear (a card or tag), Tap your V Card or tag. The tap step SHALL show the tap animation and ask the user to hold a card or tag linked to the account to the back of the phone. It SHALL read the tap with Web NFC where the browser supports it (with a Start button when the browser needs a press first) and with the simulator's gear tap. A tap from gear on the account SHALL go on to the new password; any other tag SHALL say it is not linked to this account. A browser without Web NFC SHALL say so and point to the code. Until there is a backend the tap step SHALL also offer a demo Simulate gear tap.

#### Scenario: Verify by tap
- **WHEN** the user picks Tap your V Card or tag and taps a card on their account
- **THEN** the new password step opens

#### Scenario: Someone else's tag
- **WHEN** the tapped tag is not on the account
- **THEN** an error says it is not linked to this account and the tap step stays open

#### Scenario: No gear
- **WHEN** the account has no gear
- **THEN** Try another way lists only Get a code

### Requirement: New password
Step 3 SHALL ask for a new password and its confirmation, each with show/hide, with the same live rules as Change password (at least 8 characters, letters and a number, both match). Save SHALL stay disabled until all rules are met and SHALL set the account password.

#### Scenario: Rules not met
- **WHEN** the new password is "abc"
- **THEN** the rules show as not met and Save is disabled

### Requirement: Outcome
After Save the page SHALL show "Password reset" and Sign in, which SHALL open login with the phone or email filled in. Until there is a backend the new password SHALL apply to the demo account for this session only.

#### Scenario: Sign in with the new password
- **WHEN** the user resets the password to "newpass123" and signs in with it
- **THEN** sign-in succeeds
