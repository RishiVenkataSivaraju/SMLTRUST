# Spec Delta

## Purpose

Keeps an open record of donations that have taken place, so visitors can see what the trust has been part of.

## ADDED Requirements

### Requirement: Visitors can see donations
The system SHALL show published donations, newest first, each with a title and date, plus a description, amount and photos when provided.

#### Scenario: Donation of money
- **WHEN** a published donation has an amount
- **THEN** the amount is shown in Indian rupees with Indian digit grouping, such as ₹1,00,000

#### Scenario: Any kind of donation
- **WHEN** a visitor views the donations section
- **THEN** its general wording fits both money and goods, without stating who gave or received beyond what the admin wrote

#### Scenario: Donation of goods
- **WHEN** a published donation has no amount
- **THEN** it is shown without an amount and without a zero or empty placeholder

### Requirement: Admin can record donations
The system SHALL let an admin create, edit, publish and unpublish donations. Title and date are required; description, amount and photos are optional.

#### Scenario: Recording a donation
- **WHEN** an admin saves a published donation with a title and date
- **THEN** visitors see it in date order the next time they load the page

#### Scenario: Invalid amount
- **WHEN** an admin enters an amount that is zero, negative or not a number
- **THEN** the donation is not saved and the admin is told why

### Requirement: Admin can delete donations
The system SHALL delete a donation only after the admin confirms.

#### Scenario: Cancelled deletion
- **WHEN** an admin starts to delete a donation and then cancels
- **THEN** the donation is unchanged

### Requirement: Totals are not invented
The system SHALL NOT show a total or statistic that is not calculated from published donations.

#### Scenario: Unpublished donation
- **WHEN** a public total is shown and an unpublished donation has an amount
- **THEN** that amount is not included in the total
