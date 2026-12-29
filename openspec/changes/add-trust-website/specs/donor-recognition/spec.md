# Spec Delta

## Purpose

Thanks the trust's top donors publicly while respecting how much each donor wants to be known.

## ADDED Requirements

### Requirement: Visitors can see top donors
The system SHALL show published donors in the order set by the admin, with only the details allowed for each one.

#### Scenario: All details allowed
- **WHEN** a donor's name, photo and amount are all set to public
- **THEN** visitors see all three, with the amount in Indian rupees

#### Scenario: Amount kept private
- **WHEN** a donor's name is public and the amount is not
- **THEN** visitors see the name with no amount and no hint that one is hidden

### Requirement: Donors can be anonymous
The system SHALL show a donor marked as anonymous with a neutral label in place of the name, and without a photo.

#### Scenario: Anonymous donor
- **WHEN** a donor is marked as anonymous
- **THEN** visitors see a neutral label, no name and no photo, and the amount only if it is set to public

### Requirement: Private details never leave the admin area
The system MUST NOT include any donor detail that is not public in anything sent to visitors, even when it is not displayed.

#### Scenario: Inspecting public data
- **WHEN** someone inspects the data delivered to a public page
- **THEN** hidden names, photos and amounts are absent, and nothing states that they exist

### Requirement: Private by default
The system SHALL treat a new donor's photo and amount as private until the admin makes them public.

#### Scenario: Donor added quickly
- **WHEN** an admin publishes a new donor with only the name filled in and no visibility choices changed
- **THEN** visitors see only the name

### Requirement: Admin can manage donors
The system SHALL let an admin add, edit, order, publish, unpublish and delete donors, with confirmation before deletion.

#### Scenario: Previewing before publishing
- **WHEN** an admin edits a donor's visibility choices
- **THEN** the admin can see how the donor will appear to visitors before saving

#### Scenario: Donor asks to be removed
- **WHEN** an admin confirms deletion of a donor
- **THEN** the donor's details are removed from the public site and the admin area
