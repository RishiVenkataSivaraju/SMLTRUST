# Spec Delta

## Purpose

Provides one safe, dependable way to add images for the gallery, donations and donors, and to remove them when they are no longer needed.

## ADDED Requirements

### Requirement: Only suitable images are accepted
The system SHALL accept JPEG, PNG and WebP images up to 10 MB and reject anything else with a clear reason.

#### Scenario: File too large
- **WHEN** an admin selects an image larger than 10 MB
- **THEN** it is rejected with a message stating the limit, and other selected images are unaffected

#### Scenario: Wrong kind of file
- **WHEN** an admin selects a file that is not an accepted image type
- **THEN** it is rejected with a message listing the accepted types

### Requirement: Only admins can upload
The system SHALL allow uploads only from a signed-in admin.

#### Scenario: Upload without signing in
- **WHEN** someone who is not signed in asks to upload an image
- **THEN** the request is rejected

### Requirement: Upload progress and failure are visible
The system SHALL show the progress of each upload, and let the admin retry a failed one without selecting the file again.

#### Scenario: Connection drops
- **WHEN** an upload fails because the connection is lost
- **THEN** the admin sees which image failed and can retry it

### Requirement: Images suit the visitor's screen
The system SHALL deliver images sized for the visitor's screen and reserve their space before they load.

#### Scenario: Large original on a phone
- **WHEN** a visitor on a phone views a photo uploaded from a camera
- **THEN** a reduced version is delivered and the page does not jump when it appears

### Requirement: Location data is not published
The system SHALL NOT deliver location data embedded in an uploaded photo to visitors.

#### Scenario: Phone photo with location
- **WHEN** an admin uploads a photo containing GPS data and a visitor downloads the displayed image
- **THEN** the downloaded image contains no GPS data

### Requirement: Deleted images are removed
The system SHALL remove an image from storage when the item using it is deleted or its image is replaced.

#### Scenario: Storage temporarily unavailable
- **WHEN** an item is deleted while image storage cannot be reached
- **THEN** the item disappears from the site at once and removal of the image is tried again later
