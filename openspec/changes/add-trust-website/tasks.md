# Tasks

## 1. Foundations

- [ ] 1.1 Add the router, Hono, MongoDB driver, Zod, Vitest and Playwright test runner, and verify install, build and lint pass
- [ ] 1.2 Create `server/` and `shared/` with TypeScript configs, one dev command for site and API, and the Vercel entry file and routing settings; verify `/api/health` and a directly opened page address work locally and in a Vercel preview
- [ ] 1.3 Add checked environment settings, `.env.example` and Git ignore rules for `.env` and original brand files; verify the server names any missing setting and `git check-ignore .env` succeeds
- [ ] 1.4 Set up API tests with in-memory MongoDB and a fake image service; verify a sample test passes without network credentials
- [ ] 1.5 Document local setup in `README.md` and verify the steps work from a fresh clone

## 2. Admin access

- [ ] 2.1 Add password hashing and a script to create admins and reset passwords; verify with tests that passwords are never stored or printed and that a reset ends existing sessions
- [ ] 2.2 Add sign-in, sign-out and session endpoints with 7-day expiry; verify tests cover identical failure messages and a copied cookie failing after sign-out
- [ ] 2.3 Add sign-in limiting; verify tests cover the 5-attempt limit and its 15-minute reset
- [ ] 2.4 Protect all admin routes and check request origin; verify a test goes through every admin route and confirms signed-out and cross-site requests are rejected
- [ ] 2.5 Build the sign-in page and admin layout; verify signed-out users are redirected and an expired session keeps unsaved form input

## 3. Image uploads

- [ ] 3.1 Add signed upload requests with fixed folder, formats, random ID and incoming transformation; verify tests cover the signed settings and signed-out rejection
- [ ] 3.2 Check upload results before saving; verify tests reject forged results, wrong types and files over 10 MB
- [ ] 3.3 Add image removal with retry; verify a test deletes an item during a simulated outage and removes its image later
- [ ] 3.4 Build the shared upload control with progress, retry, error messages and a consent reminder; verify component tests cover a mixed batch and a dropped connection
- [ ] 3.5 Build the responsive image component; verify it requests smaller images on small screens and reserves space
- [ ] 3.6 With a Cloudinary test account, upload a photo containing GPS data and verify the stored and displayed files contain none

## 4. Content management API

- [ ] 4.1 Add photo endpoints including ordering; verify tests cover required descriptions, order and publishing
- [ ] 4.2 Add donation endpoints; verify tests cover required fields, invalid amounts, date order and goods with no amount
- [ ] 4.3 Add donor endpoints and the shared public-view function; verify tests cover every visibility combination and private defaults
- [ ] 4.4 Add public endpoints with allowed fields only; verify tests search full responses for hidden donor values and unpublished items
- [ ] 4.5 Add site text and contact endpoints; verify tests cover required introduction, invalid email, plain-text output and removed phone numbers, exactly five focus areas, UPI ID format, and social links limited to their own platform

## 5. Admin screens

- [ ] 5.1 Build photo management with multiple upload, editing, ordering, publishing and deletion; verify by component tests and by using it in a browser
- [ ] 5.2 Build donation management; verify creating, editing, unpublishing, and cancelling a deletion
- [ ] 5.3 Build donor management with a live visitor preview; verify the preview matches the public response for each visibility choice
- [ ] 5.4 Build the form for site text, contact details, UPI ID, social links and policy text; verify saving, error messages, the unsaved changes warning and the UPI change confirmation
- [ ] 5.5 Write a short plain-language admin guide in `docs/admin-guide.md` and verify each step against the running app

## 6. Public website

- [ ] 6.1 Prepare the emblem, lotus mark and footer logo from the owner's original logo file, plus the paper, silk and gold textures and self-hosted fonts; verify the emblem and lotus have transparent backgrounds and are clear at their smallest sizes
- [ ] 6.2 Create the Astryx theme from the approved home page design; verify text contrast passes on paper and on dark maroon
- [ ] 6.3 Build the header, full-screen phone menu, footer contact section and not-found page; verify map, phone and email links, the UPI Copy button, hidden social icons and policy links when empty, and that Escape closes the menu and returns focus
- [ ] 6.4 Build the home page sections, including the opening and lotus animations; verify empty sections disappear, a failed API leaves the name, logo, tagline and retry control usable, each animation runs once, and reduced motion shows final states
- [ ] 6.5 Build the photo slideshow; verify the 3 second rest, buttons, thumbnails, swipe, looping, waiting during keyboard use, no automatic movement with reduced motion, and correct display with one photo and with none
- [ ] 6.6 Build the gallery and photo viewer; verify touch, keyboard, focus return and reduced motion
- [ ] 6.7 Build the donations page; verify entries with and without amounts, Indian rupee formatting, and that any total uses published records only
- [ ] 6.8 Build the top donors section; verify anonymous donors and hidden photos and amounts
- [ ] 6.9 Build the privacy policy and terms pages; verify each shows its saved text and is not linked while empty
- [ ] 6.10 Add the page title, description, icon and link preview image; verify they are present in the built HTML
- [ ] 6.11 Compare the finished home page with the approved mockup at 390, 800 and 1440 pixels, with and without photos; verify the owner approves it

## 7. Integration and launch readiness

- [ ] 7.1 Add browser tests for the main journeys: sign in, add each content type, see it publicly, unpublish it; verify they all pass
- [ ] 7.2 Test public pages with very long, missing and large amounts of content at 320, 768 and 1440 pixels; verify there is no sideways scrolling, layout shift or serious accessibility error
- [ ] 7.3 Add export and restore scripts for the database; verify a restore into an empty test database matches the original
- [ ] 7.4 Document deployment, secrets and rollback in `docs/deployment.md`; verify a Vercel preview can be deployed by following it
- [ ] 7.5 Confirm Vercel's free plan allows this site, then deploy to its `vercel.app` address and enter the approved text; verify sign-in, one upload and all public pages there, that the UPI ID shown and copied is exactly the owner's, and that no sample content or QR code is present
