# Proposal

## Why

Sri Maha Lakshmi Charitable Trust has no website where people can see its work, the donations that have taken place and the people who support it. It also needs to keep that content current itself, without a developer changing code for every new photo or donor.

## What Changes

- Add a public, view-only website: introduction to the trust, photo slideshow and gallery, donations, top donors and contact details, under the trust's own logo. The home page follows the design the owner approved on 28 December 2026.
- Add a private admin area where trust staff sign in to manage photos, donations, top donors, and the trust's text, contact details, social links and policy pages.
- Show the trust's UPI ID as text that visitors can copy. The site itself takes no payments.
- Let the admin choose, for each donor, whether the name, photo and amount are public, or list the donor as anonymous.
- Store content in a hosted database and images in a hosted image service, reached through a small API.
- Replace the setup placeholder page.

Out of scope for this change:

- Giving money through the site, including payment forms, payment links, QR codes and receipts. This may follow later.
- Visitor accounts, comments and newsletters.
- Events and blog pages.
- Logos of other organisations. Only the trust's own logo is shown.
- More than one language.

## Capabilities

### New Capabilities
- `public-site`: Public pages, navigation, trust introduction, contact details, and behavior when content is missing or fails to load.
- `photo-gallery`: Showing photos to visitors and managing them as an admin.
- `donation-records`: Showing donations that have taken place and managing those records.
- `donor-recognition`: Showing top donors and controlling what is public about each one.
- `site-content`: Showing and editing the introduction, mission, vision, focus areas, initiatives, chairman's name, contact details, UPI ID, social links and policy text.
- `admin-access`: Signing in and out, and protecting all management functions.
- `image-uploads`: Accepting, checking and removing images used across the site.

### Modified Capabilities

None.

## Impact

- **Code**: new public and admin pages in `src/`, a new API in `server/`, and shared types and validation in `shared/`.
- **New services**: MongoDB Atlas (data), Cloudinary (images), and Vercel (hosting), using its free `vercel.app` address at first.
- **New dependencies**: a router, a small HTTP framework, the MongoDB driver, a validation library and a test runner.
- **Secrets**: database and image service credentials, held only on the server.
- **Needed from the trust**: the original logo file, which the owner has, and photos, which will come later. The introduction text and approved contact details have been supplied. Still needed: confirmation of the address, social profile links, and the privacy policy and terms text.
