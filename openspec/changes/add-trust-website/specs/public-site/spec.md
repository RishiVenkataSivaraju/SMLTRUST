# Spec Delta

## Purpose

Gives visitors a clear, view-only picture of the trust: who it is, what it does, who supports it and how to get in touch.

## ADDED Requirements

### Requirement: Public pages need no account
The system SHALL let anyone view all public pages without signing in.

#### Scenario: First-time visitor
- **WHEN** a visitor opens the site address
- **THEN** the home page is shown without any sign-in prompt

### Requirement: Home page introduces the trust
The home page SHALL show the name "Sri Maha Lakshmi Charitable Trust", its logo, the tagline "Serving Humanity, Spreading Hope" and a short introduction, followed by the focus areas, photo slideshow, mission and vision, donations and top donors, in that order.

#### Scenario: Content exists in every section
- **WHEN** a visitor opens the home page and published content exists in every section
- **THEN** the introduction appears first and each section shows published items

#### Scenario: Seeing everything in a section
- **WHEN** there are more photos or donations than the home page shows
- **THEN** the visitor can follow a link to a page with all of them

### Requirement: Visitors can learn about the trust
The system SHALL show the trust's mission, vision, focus areas, initiatives and chairman's name.

#### Scenario: Learning what the trust does
- **WHEN** a visitor reads through the home page
- **THEN** the mission, vision, focus areas, initiatives and chairman's name are all available there

### Requirement: Contact details are available
The system SHALL show the trust's address, phone numbers, email address and UPI ID in a contact section at the bottom of every public page, leaving out any that have not been added.

#### Scenario: Contacting from a phone
- **WHEN** a visitor taps the phone number or email address on a phone
- **THEN** the phone offers to call or write to it

#### Scenario: Finding the trust
- **WHEN** a visitor selects the address
- **THEN** it opens in a map

#### Scenario: Copying the UPI ID
- **WHEN** a visitor uses the Copy button beside the UPI ID
- **THEN** the exact UPI ID is copied and the button confirms it

#### Scenario: Copying is blocked
- **WHEN** the browser does not allow copying
- **THEN** the UPI ID is selected so the visitor can copy it themselves

### Requirement: Social and policy links lead somewhere
The system SHALL show a social icon only when its profile link has been added, and a privacy policy or terms link only when its text has been added.

#### Scenario: Only one social profile
- **WHEN** only an Instagram link has been added
- **THEN** only the Instagram icon is shown, and it opens that profile

#### Scenario: Policy not written yet
- **WHEN** no privacy policy text has been added
- **THEN** no privacy policy link is shown

#### Scenario: Reading the terms
- **WHEN** terms text has been added and a visitor selects the terms link
- **THEN** a page with that text opens

### Requirement: Empty sections are hidden
The system SHALL leave out any home page section or text block that has no published content, and MUST NOT fill it with invented content.

#### Scenario: No donors yet
- **WHEN** no donors are published
- **THEN** the home page shows neither the top donors section nor its heading

### Requirement: Failed content is explained
The system SHALL keep the rest of the page usable when managed content cannot be loaded, and offer a way to retry.

#### Scenario: Content service unavailable
- **WHEN** a visitor opens the home page and managed content cannot be loaded
- **THEN** the trust's name, logo and tagline still appear, with a plain message and a retry control
- **AND** no outdated contact details are shown

### Requirement: No donating through the site
The system SHALL NOT collect money or payment information, and MUST NOT show a payment QR code or a link that starts a payment. The UPI ID SHALL appear only as text that can be copied.

#### Scenario: Looking for a way to pay
- **WHEN** a visitor browses any public page
- **THEN** no payment form, payment link or payment QR code is present

### Requirement: Works across devices and abilities
Public pages SHALL be usable from 320 pixels wide upwards, by keyboard alone, and with reduced motion requested.

#### Scenario: Small phone
- **WHEN** a visitor opens any public page on a 320 pixel wide screen
- **THEN** all content is readable without scrolling sideways

#### Scenario: Phone menu
- **WHEN** a visitor opens the menu on a small screen
- **THEN** it fills the screen with links to each section and ways to call or email, and closes on choosing a link or pressing Escape

#### Scenario: Reduced motion
- **WHEN** a visitor's device asks for reduced motion
- **THEN** opening animations are skipped and their final state is shown

#### Scenario: Keyboard only
- **WHEN** a visitor moves through a public page with the keyboard
- **THEN** every control can be reached and used, and shows visible focus

### Requirement: Unknown addresses are handled
The system SHALL show a not-found page with a link home for addresses that do not exist.

#### Scenario: Mistyped address
- **WHEN** a visitor opens an address that does not exist
- **THEN** a not-found message and a link to the home page are shown
