# Spec Delta

## Purpose

Lets admins keep the trust's text, contact details and links correct without needing a developer.

## ADDED Requirements

### Requirement: Admin can edit the trust's text
The system SHALL let an admin edit the introduction, mission, vision, focus areas, initiatives, chairman's name, privacy policy and terms. There SHALL be exactly five focus areas, each short enough to fit its lotus petal.

#### Scenario: Changing the mission
- **WHEN** an admin saves a new mission text
- **THEN** visitors see it the next time they load the page

#### Scenario: Empty introduction
- **WHEN** an admin tries to save without an introduction
- **THEN** nothing is saved and the admin is told that it is required

#### Scenario: Missing focus area
- **WHEN** an admin tries to save with only four focus areas
- **THEN** nothing is saved and the admin is told that five are needed

### Requirement: Admin can edit contact details
The system SHALL let an admin add, change and remove the address, phone numbers, email address and UPI ID shown to visitors.

#### Scenario: Removing a phone number
- **WHEN** an admin removes a phone number and saves
- **THEN** it no longer appears on any public page or in any data sent to visitors

#### Scenario: Invalid email address
- **WHEN** an admin enters an email address that is not valid
- **THEN** nothing is saved and the admin is told why

#### Scenario: Changing the UPI ID
- **WHEN** an admin changes the UPI ID and saves
- **THEN** the old and new values are shown together, and the change is saved only after the admin confirms

#### Scenario: Invalid UPI ID
- **WHEN** an admin enters a UPI ID that is not in a valid format
- **THEN** nothing is saved and the admin is told why

### Requirement: Admin can edit social links
The system SHALL let an admin add, change and remove one profile link each for Facebook, Instagram, X, LinkedIn and YouTube.

#### Scenario: Link to the wrong site
- **WHEN** an admin enters a link in the Facebook field that is not a secure Facebook address
- **THEN** nothing is saved and the admin is told why

### Requirement: Text is shown safely
The system SHALL show edited text as plain text, keeping line breaks.

#### Scenario: Pasted code
- **WHEN** an admin saves text that contains HTML or script code
- **THEN** visitors see those characters as text and nothing runs

### Requirement: Unsaved changes are protected
The system SHALL warn an admin before they leave the text editor with unsaved changes.

#### Scenario: Leaving by accident
- **WHEN** an admin changes the text and tries to leave without saving
- **THEN** they are asked to confirm before the changes are lost
