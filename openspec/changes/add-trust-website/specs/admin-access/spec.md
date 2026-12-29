# Spec Delta

## Purpose

Makes sure only authorised people from the trust can change what the website shows.

## ADDED Requirements

### Requirement: Admin sign-in
The system SHALL let an admin sign in with an email address and password.

#### Scenario: Correct details
- **WHEN** an admin enters a correct email address and password
- **THEN** the admin area opens

#### Scenario: Wrong details
- **WHEN** someone enters a wrong email address or password
- **THEN** sign-in fails with the same message in both cases, without revealing which was wrong

### Requirement: Management functions are protected
The system SHALL reject every request to view private content or change any content unless it comes from a signed-in admin.

#### Scenario: Opening an admin page signed out
- **WHEN** someone who is not signed in opens an admin page
- **THEN** the sign-in page is shown and no private content is sent

#### Scenario: Calling the service directly
- **WHEN** a change request is sent without a valid admin session
- **THEN** it is rejected and nothing changes

#### Scenario: Request from another website
- **WHEN** another website causes a signed-in admin's browser to send a change request
- **THEN** it is rejected and nothing changes

### Requirement: Repeated failures are limited
The system SHALL temporarily block further sign-in attempts after repeated failures.

#### Scenario: Password guessing
- **WHEN** there are 5 failed attempts for one email address from one network address within 15 minutes
- **THEN** further attempts for that pair are refused for 15 minutes with a message to try again later

### Requirement: Sessions end
The system SHALL end an admin session on sign-out, and automatically after 7 days.

#### Scenario: Signing out
- **WHEN** an admin signs out
- **THEN** the session cannot be used again, even if its cookie was copied

#### Scenario: Session ends while editing
- **WHEN** an admin saves a form after the session has ended
- **THEN** the admin is asked to sign in again and what they typed is not lost

### Requirement: No public registration
The system SHALL NOT offer a public way to create an admin account. Accounts and password resets are handled by whoever maintains the site.

#### Scenario: Looking for registration
- **WHEN** a visitor opens the sign-in page
- **THEN** there is no option to create an account
