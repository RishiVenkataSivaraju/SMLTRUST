# Spec Delta

## Purpose

Shows the trust's work through photos, and lets admins keep those photos current without a developer.

## ADDED Requirements

### Requirement: Visitors can browse photos
The system SHALL show published photos, with their captions, in the order set by the admin.

#### Scenario: Opening the gallery
- **WHEN** a visitor opens the gallery
- **THEN** all published photos can be reached and no unpublished photo appears

#### Scenario: Viewing one photo
- **WHEN** a visitor selects a photo
- **THEN** it opens larger with its caption, and the visitor can go to the next or previous photo or close it by touch or keyboard

### Requirement: Home page slideshow
The home page SHALL show published photos one at a time in a slideshow that moves on by itself after each photo has rested for 3 seconds, and starts again after the last one.

#### Scenario: Watching
- **WHEN** the slideshow is on screen and the visitor does nothing
- **THEN** each photo rests for 3 seconds with its caption and date, if it has them, before the next one appears

#### Scenario: Choosing a photo
- **WHEN** a visitor uses the previous or next button, a thumbnail or a swipe
- **THEN** that photo appears and the 3 second rest starts again

#### Scenario: Using the keyboard
- **WHEN** a visitor moves keyboard focus into the slideshow
- **THEN** it stops moving by itself until focus leaves

#### Scenario: Reduced motion
- **WHEN** a visitor's device asks for reduced motion
- **THEN** photos change only when the visitor chooses

#### Scenario: Only one photo
- **WHEN** exactly one photo is published
- **THEN** it is shown still, without buttons or thumbnails

### Requirement: Admin can add photos
The system SHALL let an admin add one or more photos, each with a required text description and an optional caption and date.

#### Scenario: Several photos at once
- **WHEN** an admin selects several valid images and describes each one
- **THEN** all of them are saved and listed in the admin area

#### Scenario: Missing description
- **WHEN** an admin tries to save a photo without a description
- **THEN** the photo is not saved and the admin is told what is missing

### Requirement: Admin can edit and order photos
The system SHALL let an admin change a photo's description, caption, date, order and published state.

#### Scenario: Unpublishing
- **WHEN** an admin unpublishes a photo
- **THEN** it no longer appears publicly but stays in the admin area

#### Scenario: Reordering
- **WHEN** an admin moves a photo to the first position
- **THEN** visitors see it first the next time they load the gallery

### Requirement: Admin can delete photos
The system SHALL delete a photo only after the admin confirms.

#### Scenario: Confirmed deletion
- **WHEN** an admin confirms deletion of a photo
- **THEN** it is removed from the gallery and the admin area
