# Design

## Context

See proposal.md for motivation. The repo is a Vite 8, React 19 and TypeScript 7 single-page app with the Astryx design system and its neutral theme connected. It has a placeholder page, and no router, server or tests. Everything is new, so there is no data to migrate.

Constraints:

- MongoDB Atlas, Cloudinary and Vercel were chosen by the project owner, all on free plans to start.
- MongoDB cannot be reached safely from a browser, and Cloudinary's secret must stay private, so a server is required.
- Expected use is small: a few admins, hundreds of photos, and light visitor traffic.

## Goals / Non-Goals

**Goals:**

- One repo and one Vercel project.
- Privacy rules enforced on the server, not by hiding things in the browser.
- Not locked in to Vercel.

**Non-Goals:**

- Server-side rendering, offline support or real-time updates.
- Different admin roles. Every admin can do everything.
- A general content management system.

## Decisions

### Website and API together on Vercel

Vercel serves the built website as static files and runs the API as a function under `/api/*`, on the same address. Sharing one address avoids cross-origin setup and allows strict cookies. The API is written with Hono in `server/`, with a thin Vercel entry file in `api/`. Locally the same code runs as a small Node server, and Vite passes `/api` requests to it.

Functions start and stop often, so the database connection is created once and reused, with a small connection limit. Nothing important is kept in memory: sessions and sign-in limits live in the database.

Preview deployments use a separate test database, so trying a change cannot alter live content.

*Alternatives:* A server that runs all the time is simpler, but does not fit Vercel. Next.js would suit Vercel well, but means replacing the current setup for little gain on a site this small.

### Shared validation

Zod schemas in `shared/` define each input once. The admin forms use them for quick feedback, and the API uses them as the real check.

### Data model

| Collection | Main fields |
|---|---|
| `siteContent` | one record: `introduction`, `mission`, `vision`, `focusAreas[]` (exactly five), `initiatives[]`, `chairman`, `address`, `phones[]`, `email`, `upiId?`, `socialLinks` (one optional link per platform), `privacyPolicy?`, `terms?` |
| `photos` | `image`, `alt`, `caption?`, `date?`, `order`, `published` |
| `donations` | `title`, `date`, `description?`, `amountMinor?`, `images[]`, `published` |
| `donors` | `name`, `image?`, `amountMinor?`, `isAnonymous`, `showPhoto`, `showAmount`, `order`, `published` |
| `admins` | `email` (unique), `passwordHash` |
| `sessions` | `tokenHash`, `adminId`, `expiresAt` (automatic expiry) |
| `loginAttempts` | `key`, `count`, `expiresAt` (automatic expiry) |
| `pendingImageDeletions` | `publicId`, `attempts` |

`image` holds `publicId`, `version`, `width` and `height`. Amounts are whole numbers of paise, to avoid rounding errors, and are shown in Indian rupees using the `en-IN` format. Donation and photo dates are stored as `YYYY-MM-DD` so time zones cannot shift them.

Donations and donors are not linked. Linking them could reveal an anonymous donor.

### Separate public and admin responses

`/api/public/*` builds each response from an explicit list of allowed fields and never returns a database record directly. A donor with a hidden amount has no amount field, and an anonymous donor has only a neutral label plus an amount if allowed. The admin preview uses the same function, so it matches what visitors see.

Public donor IDs are left out, and donor image IDs are random, so neither gives away a name.

### Admin sessions stored in the database

Passwords are hashed with Node's built-in scrypt. Signing in creates a random token: its hash goes in `sessions`, and the token goes in an `HttpOnly`, `Secure`, `SameSite=Strict` cookie. Requests that change data must also come from the site's own origin.

*Alternatives:* Signed tokens (JWTs) cannot easily be cancelled at sign-out. A hosted login service is another account to manage for only a few admins.

A command-line script creates admins and resets passwords.

### Images go straight to Cloudinary

1. The admin's browser asks the API for a short-lived upload signature.
2. The browser sends the file to Cloudinary, which allows progress and retry.
3. The browser sends the result to the API, which checks Cloudinary's signature on it before saving.

The signed settings fix the folder, allowed formats and a random ID. They also include an incoming transformation that limits dimensions and re-encodes the file, so the stored version carries no GPS data. Removing it only at display time would leave the original reachable by editing the image address.

The browser checks the 10 MB limit first, and the API checks the size Cloudinary reports before saving. Rejected files are queued for deletion.

*Alternative:* Sending files through our server uses more memory and bandwidth for no benefit here.

### Image removal can be retried

Deleting an item adds its image to `pendingImageDeletions`, then tries to remove it. Leftover entries are retried after later admin changes, so no separate scheduler is needed. The retry finishes before the response is sent, because Vercel may stop a function once it has replied.

### Public and admin interfaces

- **Routes:** `/`, `/gallery`, `/donations`, `/privacy`, `/terms`, `/admin/sign-in` and `/admin/*`, using React Router. Admin code loads separately so visitors do not download it.
- **Admin:** Astryx components and page templates, following `AGENTS.md`.
- **Public pages:** Astryx foundations with a custom theme built from the trust's logo, following the approved home page described below. `design-taste-frontend` leads the visual direction, Emil Kowalski's skills cover interaction, and `break-ui`, `mobile-native` and `fix-layout-shift` cover checks. Only one skill leads, to avoid conflicting advice.
- **Introduction and contact text:** stored in the database and edited on one admin form. The name, logo and tagline stay in the code because they are part of the design. They still appear if the database cannot be reached; contact details do not, so a removed phone number can never reappear.

### Approved home page

The owner approved the mockup `mockups/options/combined.html` as the final home page on 28 December 2026. The points that matter are also recorded here. The mockup is a visual reference; its code is not reused as is.

Sections, in order:

1. **Opening:** tagline, introduction and two buttons (See our work, Contact us) on handmade paper. Beside them, a gold sun opens from its centre with bright rings behind the emblem, and coins pour once.
2. **Five parts of one purpose:** a lotus with one focus area in each petal. It opens when the visitor reaches it, takes 1.7 seconds and runs once to the end. It is not tied to scroll position.
3. **Moments from our work:** a full-width slideshow with no frames. Each photo rests for 3 seconds, then the next sweeps in over 0.85 seconds. Clear, glass-like previous and next buttons sit at the middle of the left and right edges, with thumbnails below. There is no progress bar and no play or stop button, at the owner's request.
4. **Mission and vision.**
5. **Donations and top donors**, side by side on wide screens.
6. **Invitation to get in touch.**
7. **Footer, which is the contact section:** dark maroon silk with the logo tile, short description, chairman and social icons; quick links; initiatives; contact details with the UPI ID and a Copy button; then a bottom bar with copyright and policy links. On phones the contact details come straight after the logo and social icons.

Below 861 pixels the header becomes a slim bar that stays at the top, with a two-line button that opens a full-screen paper menu including Call and Email buttons.

- **Type:** Marcellus for headings and Figtree for text, both hosted with the site.
- **Textures:** paper, silk and gold leaf images made for this site.
- **Motion:** the browser's built-in animation features, with no extra library. With reduced motion requested, everything appears in its final state and the slideshow moves only when the visitor uses its controls.
- **Sample pictures and entries** in the mockup are placeholders and must not reach the live site.

The five petals need exactly five short focus areas, so the admin form asks for five and limits their length. The footer's initiatives are a separate list because the owner approved different wording there.

### UPI ID shown as text only

The UPI ID is shown with a Copy button. There is no QR code, `upi://` link or payment form, so no money moves through the site. It is stored with the other contact details rather than in the code. A change to it must be confirmed with the old and new values shown together, because a wrong value would send money to a stranger.

### Brand and content

The owner chose the maroon and gold logo over the multicoloured one on the visiting card.

- **Name:** Sri Maha Lakshmi Charitable Trust, spelled as in the logo. The card's "Mahalakshmi" is not used.
- **Tagline:** Serving Humanity, Spreading Hope. The full logo includes a different line, "Serve, Empower, Elevate", so the opening uses the emblem without its lettering and sets the name and tagline as real text. Only the footer shows the full logo, on a white tile.
- **Colours:** maroon `#70101a`, deep maroon `#4a0910` and gold `#c08410` on light paper, with bright gold `#e6b84f` on dark maroon. These become theme tokens. Gold is for decoration and large shapes; small gold text on white is too faint to read. The card's black panels and five bright icon colours are not used.
- **Small sizes:** the full emblem is too detailed, so the browser icon and phone header use only the maroon lotus.
- **Introduction, mission, vision and focus areas** (Educate, Health, Empower, Support, Sustain): taken from the visiting card and entered through the admin area during setup, so the site's code holds no contact details.
- **Approved for publication:** both phone numbers, the email address, the chairman's name, the address and the UPI ID. The owner confirmed these are real. The values are not written in this plan.
- **Not published:** the payment QR code.
- **Social icons and policy links:** each appears only once its link or text has been added, so nothing on the live site leads nowhere.

The owner has the original logo file and will supply it. The 1254 by 1254 pixel image already shared has a near-white background and is only a fallback.

### Testing

Vitest covers shared rules and the API, using an in-memory MongoDB and a fake image service. Playwright covers the main visitor and admin journeys. Tests never use the real database or Cloudinary account.

## Risks / Trade-offs

- [Hidden donor details leak] → Explicit allowed-field responses, with tests that search the whole public response for hidden values.
- [Photos show people, including children, without consent] → A reminder beside the upload control. The trust stays responsible for getting consent.
- [The visiting card carries a UPI ID and QR code, and the GitHub repo may be public] → Keep the original card out of Git, and enter the approved details through the admin area. The mockups contain them too, so committing those makes them public in the repo's history.
- [Someone who gets into the admin area could swap the UPI ID for their own] → Sign-in limits, confirmation of every change, and advice in the admin guide to check the public UPI ID regularly.
- [The slideshow moves by itself with no stop button, which some visitors find hard to use and which accessibility guidelines advise against] → It waits during keyboard use and does not move by itself when reduced motion is requested. This does not fully meet the guideline; the owner chose it.
- [Free plans have limits, and Vercel restricts what its free plan may be used for] → Keep images small. Public data is not cached, so anything an admin hides or removes disappears at once. Before launch, confirm that a charity site is allowed on Vercel's free plan.
- [Vercel has no fixed network address on standard plans, so Atlas must accept connections from anywhere] → Use a long random database password and a database user limited to this one database.
- [The first visit after a quiet period can be slower] → Show the name, logo and tagline at once while the rest loads.
- [Real photos will come later] → The design must work with no photos, using the emblem, colour and type. Never use stock photos as if they showed the trust's own work.
- [Free Atlas plans may not include automatic backups] → Provide an export script and document how to restore.
- [Search engines and link previews handle single-page apps less well] → Put the title, description and preview image directly in the HTML.

## Migration Plan

1. Create the Atlas, Cloudinary and Vercel accounts under an email address the trust controls.
2. Add the secrets in Vercel, deploy to the free `vercel.app` address, and create the first admin with the script.
3. Enter the text and approved contact details, add real content, and check it.
4. Connect the trust's own domain later, if it has one. No code change is needed.

To roll back, restore the previous deployment in Vercel. Content is unaffected because this change only adds data.

## Open Questions

- Is the address supplied for the contact section exact? Visitors will use it for directions.
- Which social profiles does the trust have, and what are their links?
- Who will write the privacy policy and terms? Their links stay hidden until the text exists.
- Will the trust connect its own domain later? The card shows `smctrust.com`, but ownership is not confirmed. The site launches on a `vercel.app` address either way.
