# SPSS Email Signature Builder

Staff email-signature generator for the University of Bedfordshire School of Sport, Psychology and Social Science. Current version: 4.0.

The current interface is the **University Signature Studio**, a three-stage guided journey: Your details → Personalise → Ready to copy. The live preview continues using the existing Outlook-compatible renderer.

Live site: https://spss-signature-studio.netlify.app/

## How staff use the builder

1. Enter your name, job title, contact details, and optional profile/ORCID links.
2. Choose the subject area relevant to your role. The School and Faculty names are fixed.
3. Select optional professional affiliation logos that genuinely apply to your role.
4. Select and reorder up to three appropriate marketing claims. Sport, Psychology and Criminology claims are subject-specific and must never be presented as school-wide. Criminology is a separate subject from general Social Science.
5. Select **Copy my signature** for new messages, or **Copy compact reply signature** for replies. Both versions contain all nine mandatory student-support contacts.
6. Paste into Outlook > Settings > Accounts > Signatures (new Outlook / web) or File > Options > Mail > Signatures (classic Outlook).
7. Send a test message to an external address. Check layout, images, links and mobile display. You may use the HTML download fallback if your browser blocks clipboard access.

Only select affiliations and marketing claims applicable to your role or programme. Use of the builder does not confer individual accreditation.

## Maintainers

- \`config.js\`: School and Faculty names, University logo path and dimensions, ORCID icon, nine student support contacts, discipline list, affiliation approvals and marketing claim registry.
- \`app.js\`: display logic, selection controls, input validation and Outlook-compatible HTML generation.
- \`index.html\`: branded three-stage interface and accessible structure.
- \`studio.css\`: central interface design tokens, responsive typography, panels and interaction styles.
- \`studio.js\`: step navigation, accessible focus, inline guidance and restrained selection feedback. Does not change the signature HTML renderer.
- \`tests/studio.spec.mjs\`: Chromium regression checks for the journey, subject filters, required support contacts, signature HTML and mobile layout.
- \`.github/workflows/studio-qa.yml\`: automatic browser QA for the feature branch and pull requests.
- \`assets/logos/\`: approved or use-restricted branding assets. The current wordmark is \`university-of-bedfordshire-master.png\`. The legacy logo file is retained so existing emails do not break. Never rename an image file already used in sent email signatures.
- \`RELEASE_CHECKLIST.md\`: release checks for maintainers and University Marketing.
- \`MARKETING_CLAIMS.md\`: source-by-source provenance for the new Psychology and Criminology figures, including marketing artwork filenames.

The source branch is \`main\`, publishing from repository root via GitHub Pages. Do not change the repository name or the GitHub Pages path.

### Adding an affiliation

Upload the original colour logo to \`assets/logos/\` and add an entry to \`config.js > affiliations\`, supplying a unique \`id\`, \`name\`, \`path\`, \`w\`, \`h\`, \`audience\`, \`status\` and \`note\`. Use \`status: "pending-asset"\` and \`path: null\` until the official asset and permission are confirmed. Rendered logos preserve aspect ratio, display in compact groups of up to five per row and use Outlook-compatible tables.

The Career Powered Education logo is not a selectable affiliation. It is a fixed promotional image (the original 2026 artwork, preserved as a lossless high-resolution 640 × 669 PNG at `assets/logos/career-powered-2026-hires.png`) displayed on the left of a table-based promotional panel only when one to three marketing claims are selected. No claims means no promotional panel; the compact reply signature never includes it. The logo and claims appear side-by-side in both the preview and Outlook HTML. The promotional panel uses one Outlook-compatible table: a single Career Powered Education image cell spans the statement rows, with 4 px spacer rows and no nested table. The image scales proportionately to the combined height of one to three selected statements. The one-table structure avoids Word-based Outlook independently expanding a nested statement table. The image URL is absolute HTTPS in exported signatures.

The BASES Accredited Laboratory claim/logo has been withdrawn pending a review of accreditation, and its obsolete file was deleted from the repository. The CASES logo remains available. The British Psychological Society (BPS) accreditation logo is available to staff working with BPS-accredited Psychology programmes; the artwork currently comes from the University's Psychology course page (https://www.beds.ac.uk/media/j5nbse4p/bps-logo.png), and can be moved to a locally hosted approved asset if supplied. It does not imply individual accreditation. BPS and AHCS artwork have been approved for relevant programme staff. AHCS is enabled for Clinical Exercise Physiology staff within Sports Science and Physical Activity. The school-wide People & Planet logo now states the First Class Award for 2025/26. The previous hosted image file is retained for previously generated signatures. The Head of School option can select all approved affiliations.

### Adding a ranking

Add a new item to \`config.js > claims\` with:
\`id\`, \`discipline\` (one of \`all\`, \`sport\`, \`psychology\`, \`criminology\`; selecting Head of School in the UI exposes all permitted disciplines without creating new claim categories), \`category\`, \`figure\`, \`headline\`, \`source\`, \`year\`, \`review\`, \`status\`, \`priority\`.

Do not invent claims, conflate competing guide categories, or treat a discipline ranking as school-wide. The existing figures come from University marketing graphics and retain an internal \`review-required\` status. Confirm their accuracy and appropriate use before circulation. \`status: "withdrawn"\` hides a claim from the selector.

### Student support information

The nine addresses and exact descriptions supplied by the Head of School are centrally maintained in \`config.js\`, always printed in both signature variants and never editable by staff.

### ORCID iDs

Accepts the complete identifier or a full ORCID profile link; validates the ISO 7064 Mod 11-2 check digit. Displays the official green ORCID iD badge and linked 16-character identifier, not a full URL. Identifiers are manually entered and are not authenticated through ORCID OAuth; only the linked ORCID iD badge and identifier appear in the signature, without an authentication label.

### Compatibility and usage notes

- The university wordmark now uses the University-supplied transparent master PNG, trimmed of its surrounding transparent margins and optimised at **1024 × 318 px**, displayed at **176 × 55 px** for sharp high-density rendering. Test image display after pasting into each Outlook client.
- Approval is still required for applicable programme and institutional accreditation logos, marketing claims and any additional school-wide material.
- Real desktop/Mac Outlook and external Gmail compatibility checks are recommended. The builder generates HTML tables with inline styles and absolute hosted HTTPS asset URLs, but browser testing does not substitute for Outlook paste and send tests.
- Web browser clipboard behaviour and images being blocked by recipient mail clients cannot be entirely controlled by the site.
- Signature-builder personal details remain client-side and are not stored or transmitted to an application backend; normal remote image requests still occur. The separate, optional feedback questionnaire DOES store survey answers in Netlify Forms (no name or staff email requested).

## Change control

Content governance: Head of School and University Marketing.
Update the marketing claim registry and institutional images whenever a new annual guide or survey is released.

Do not announce the signature as an officially approved institution-wide standard until approval has been explicitly granted.

## Psychology and Criminology update (11 November 2026)

Eight claims were added to the central registry: four Psychology claims (including the 90% teaching statistic within the 96% support artwork), and four Criminology claims. Staff select Psychology or Criminology to see only relevant marketing claims; the Head of School selector now offers school-wide access to Sport, Psychology and Criminology choices, and the generic Social Science selector has been removed. Source files and exact wording are recorded in \`MARKETING_CLAIMS.md\`.

The original 2048-pixel artwork was supplied by the requester but is not hosted in the repository; only the statistics are rendered as compact email-safe cards. No full-resolution images are embedded in email signatures.


## Signature Studio visual approach

The interactive builder adopts the **Guided Signature Journey** concept with editorial typography informed by the Editorial Signature Studio. Staff work through details, optional personalisation and a clear final copy step. The Outlook HTML itself retains one institutionally consistent design. The email-style preview frame is interface-only and is never part of the copied signature. No personal data storage has been added. The application is protected by a Netlify Edge password gate using a short-lived, signed, HTTP-only session cookie; staff details and the generated signature remain in the browser.

The application uses a small named token scale in `studio.css`, explicit responsive breakpoints and a reduced-motion fallback. All nine support contacts are mandatory and remain in both outputs. The launch-stage notices are removed from the interface, without changing eligibility restrictions.

Browser tests run in the feature branch and on pull requests. Passing automated browser checks does not substitute for an Outlook Windows/Mac and external-recipient test before general staff rollout.


## Netlify hosting

The repository is ready for a Git-connected Netlify deployment. Netlify build settings are stored in `netlify.toml`, so no framework or package installation is required.

1. Sign in to Netlify and select **Add new project > Import an existing project > GitHub**.
2. Select `Dr-Mike-Newell/SPSS-Signature-Builder-` and set the production branch to `main`.
3. Confirm that the build command and publish directory are supplied by `netlify.toml` (output directory `dist`).
4. Deploy and test the Netlify URL, including the three stages, logo images, claim selection and Outlook copying.

Only website files and `assets/logos/` are copied to the public `dist` directory. Outlook exports use absolute HTTPS logo URLs on `https://spss-signature-studio.netlify.app/` from `config.js > emailImageBase`. Visitor access must remain set to **Public** in Netlify (Project configuration > General > Visitor access); otherwise staff outside the Netlify team and email recipients cannot see the website or its images. The builder requires a staff access password at a dedicated landing page, with a signed session cookie, and does not store signature form details. Before wider distribution, test a signature by pasting it into desktop Outlook, Outlook on the web, and an external recipient mailbox. Replacing the public image base later will not automatically update signatures previously sent.


## Restricted staff access and rollout instructions

The Studio uses a real Netlify Edge Function as a password gate. This is not a cosmetic JavaScript-only lock. The `access.html` page accepts the shared password; `netlify/edge-functions/studio-gate.js` checks it against a secret held in Netlify's environment variables, and issues a signed, secure, HTTP-only 8-hour cookie. The password is NEVER checked or embedded in client-side JavaScript. The application fails closed if no password is configured.

**Essential Netlify set-up, once per site:**
1. In Netlify, open `spss-signature-studio` then `Project configuration > Environment variables`.
2. Add a new secret variable named `SIGNATURE_STUDIO_PASSWORD` with a strong shared password (minimum 12 characters). Use All scopes on the Free plan or the **Functions** scope if available, and apply it to Production (and Deploy Previews if staff need to test previews). Do not put this value in GitHub, `netlify.toml`, a chat message, or source code.
3. Trigger a **new production deployment** after setting the variable. Edge functions only receive values applied at build/deploy time.
4. Keep **Netlify project visibility Public**; otherwise its platform login gate will prevent staff entering the custom password and block images used by email recipients. The custom Edge gateway protects app pages, JS and CSS.
5. Open a private/incognito browser: the root address must redirect to `/access.html`, incorrect passwords must fail, a correct password must open the builder, and `Sign out` must return to the landing page. Check direct requests to `/app.js` and `/config.js` also redirect when unauthenticated.

**Important public image exception:** `/assets/logos/*.png|jpg|jpeg|webp` remains publicly accessible so logos in signatures already sent to external recipients can load. These images are non-sensitive institutional branding. The app itself, form, scripts, and data registry require a valid password.

**Security limitation:** This GitHub repository is currently public, and an earlier GitHub Pages deployment may still provide an unrestricted copy of the builder. A password-protected Netlify site alone cannot prevent someone from copying public source or imitating a signature. Before claiming the site is access-controlled across all distribution routes, make the GitHub repository private where feasible and **disable GitHub Pages** under repository `Settings > Pages`. Review downstream effects before changing repository visibility. Protect against spoofed emails using the University's SPF, DKIM and DMARC policies, with IT approval; this builder cannot authenticate sender identity.

No passwords, full names, staff addresses or signature-builder inputs are transmitted or stored on the builder's servers, except that the password is submitted to the Netlify Edge gateway for verification and the browser stores the signed access cookie.

## Signature output quality

Standard signatures include a two-line contact block (address and telephone with optional extension; UoB Staff Weblink, email and linked ORCID iD badge and identifier), optional affiliation imagery, a scaled fixed Career Powered Education emblem beside up to three claims, and a single-column directory containing all nine student support contacts, with email links in University red. Reply signatures omit claims and affiliations but retain University branding and support contacts. Images in copied or downloaded HTML use the public Netlify domain; preview images use local relative paths.


## Version 3.3.0

Staff may add multiple optional professional responsibilities on the Your details screen, including Portfolio Leader, Course Leader, Research Lead, School Lead, Faculty Lead, or a custom role. Only completed role/detail pairs appear in the preview, standard and compact Outlook signatures. The primary job title and School always occupy separate lines, with additional responsibilities beneath the School and above the Faculty. The portfolio labels have been updated without changing the internal filtering IDs. The StudyHub and Learning Development descriptions have been shortened; all nine support addresses remain mandatory. People & Planet artwork and award year were subsequently updated in 3.3.2. Authentication and public email image hosting are unchanged.

## Version 3.3.2

Includes the approved People & Planet First Class Award (2025/26) and AHCS artwork supplied by the School, and marks the existing BPS logo as approved for programme-specific use. The supplied PNG proportions are maintained, and earlier asset paths are retained for previously sent emails. Authentication, logo row sizing, identity formatting and student support contacts remain unchanged.


## 3.3.5 Outlook feedback adjustments

Restored a maximum of three promotional claims. The Career Powered Education artwork and stacked claim cards have a matched nominal total height. The image table cell uses explicit pixel dimensions, zero font-size and line-height, and Outlook-specific line-height rules to avoid a Word/Outlook baseline offset. The ORCID contact now displays the official iD badge alongside the linked identifier, not a full profile URL. Desktop Outlook still requires a final manual paste-and-send check due to differences between Outlook rendering engines.


## 3.3.6 Windows Outlook promotional alignment

Replaced the nested marketing campaign layout with a single three-column HTML presentation table. The image cell uses HTML `rowspan` across one to three ranking rows (and spacer rows), top alignment, explicit pixel dimensions, and zero font/line-height. Promotional labels use consistent, sufficiently tall rows and Word/Outlook table-spacing overrides. Browser automation checks image/top/bottom geometry, absence of nested promotional tables, rowspan count, and standard versus compact output. A real Windows Outlook paste-and-send test is still required before treating this as confirmed in Word-based Outlook; Outlook on Mac and browsers use a different rendering engine.


## 3.3.7 Higher-resolution campaign artwork

Replaced the low-resolution 160 × 167 JPEG used by the Career Powered Education promotional panel with a new lossless 640 × 669 PNG derived from the supplied original high-resolution artwork. The signature renderer still calculates its visible dimensions from the number of chosen claims (maximum three), so image display size and the Windows Outlook single-table/rowspan alignment fix remain unchanged. The old JPEG file and URL are preserved for previously sent signatures. Email image URLs point to the public Netlify domain. Automated regression tests verify the PNG's natural size, actual rendering size and exported URL.


## Version 4.0

The School-wide staff release removes launch-stage labels and banners from the interface and uses version `4.0` throughout. Approval restrictions on programme-specific logos and review guidance for marketing claims remain. This presentation update does not modify signature HTML, image hosting, Outlook compatibility logic, or server-side password protection.

## Staff feedback and impact evaluation (December 2026)

The optional staff feedback form is at `/feedback.html`, behind the existing password gateway. Colleagues can access it from the main header or a dismissible invitation after copying a signature. Feedback is stored in Netlify Forms under `signature-studio-feedback` and must not be confused with signature-builder personal details, which remain in-browser.

The offline-only analysis tool is `admin/feedback-dashboard.html`; this directory is **not** published by Netlify's build. Export CSV from Netlify Forms, open the admin tool on a trusted computer and import the file to generate aggregate statistics, charts and a draft impact report. Data are not uploaded by the dashboard.

Read `docs/FEEDBACK_ROLLOUT.md` before launch for test-submission verification, privacy approval, retention, staff communication templates and interpretation guidance. Automated browser and calculation checks are in `tests/feedback-*.mjs` and `tests/feedback-core.test.cjs`.
