# Signature Studio: staff feedback rollout and impact evaluation

## Scope and status

This feature adds a short optional evaluation form to Signature Studio v4.0. It is deliberately independent of the signature generator: no name, email address, ORCID, job title, phone number or signature content is collected with the feedback. Do not include those fields in the questionnaire.

The form is located at \`/feedback.html\` behind the existing Netlify Edge staff access gateway. Staff can reach it through "Give feedback" in the main header or a dismissible invitation that appears only after a successful standard signature copy.

Submissions use Netlify Forms (form name: \`signature-studio-feedback\`; schema/version \`1.0\`). A matching static HTML form is committed, and the build publishes it for detection at deploy time. Form submission is protected by existing staff authentication, a validation edge function, a request size limit, a per-IP burst limit and Netlify's optional spam controls.

**Important**: GitHub code changes alone do NOT prove form storage is working. The maintainer must perform the one-time Netlify checks and verify a real test response in Netlify's Forms dashboard before sending the staff invitation.

## Launch checklist (site maintainer)

1. Review and merge the pull request after the automated browser/analysis checks pass. The production Netlify site deploys from \`main\`. Do not remove the existing access gateway.
2. In Netlify, inspect the build and deploy logs; ensure \`feedback.html\`, \`feedback.js\` and \`feedback.css\` are present in the published \`dist\` directory.
3. In Netlify > Forms, ensure form detection is enabled. Confirm a form named \`signature-studio-feedback\` is registered for the new deploy. A form not registered by Netlify cannot be trusted to store responses merely because the browser returns HTTP 200.
4. Verify University information governance accepts Netlify storage of voluntary staff feedback, the access arrangements and proposed 12-month retention, or obtain approval for an alternative before collecting responses.
5. Sign into the protected site, open \`/feedback.html\`, submit one clearly labelled synthetic test response, and verify it appears in the Netlify Forms dashboard under the correct form. Delete this test response before the evaluation begins.
6. Test a non-installer response and check that irrelevant fields are not submitted. Check one rejected submission and successful recovery. Do not repeatedly submit from a single IP.
7. Verify \`/feedback.html\` without a staff session redirects to the access page, that \`/admin/\` is NOT published at Netlify, and that existing signature copying and logos continue working.
8. Confirm Netlify Forms usage limits, costs and spam filtering under the site's current account plan. Enable suitable submission notifications only if useful; do not forward individual comments indiscriminately.
9. Once verified, share the link: https://spss-signature-studio.netlify.app/feedback.html

The existing staff access code is unchanged. The form does not request an additional login.

## Staff communications

### Initial invitation (from the developer)

Subject: Signature Studio: 30 seconds of feedback

Dear colleagues,

It has been encouraging to see colleagues using Signature Studio to create their email signatures.

I would appreciate around 30 seconds of your time to understand what worked, what was useful and what we could improve. Feedback from those who tried it but did not complete their signature is just as helpful.

https://spss-signature-studio.netlify.app/feedback.html

The questions are mostly one-click, with no mandatory written comments.

Many thanks,

Mike

### One reminder (approximately halfway through a three-week collection period)

Subject: Quick reminder: Signature Studio feedback

Dear colleagues,

A quick reminder that I am gathering feedback on Signature Studio to help evaluate its usefulness and plan any improvements.

If you have used it, or tried it without completing your signature, your responses would be appreciated. It takes around 30 seconds.

https://spss-signature-studio.netlify.app/feedback.html

Thank you to everyone who has already contributed.

Best wishes,

Mike

### In-app invitation

"Did this make creating your signature easier? Share 30 seconds of feedback." [Not now]

The invitation should remain optional and appear only after a successful signature copy. The header link remains accessible to staff who did not finish the process.

## Data protection and retention

- Purpose: to evaluate the usefulness of a School-developed tool, its reported reach and potential future changes.
- Requested fields: questionnaire version, use status, School portfolio, conditional usefulness/time/benefit or non-completion barrier, optional short comment. No staff identity fields are requested.
- Collection and storage: Netlify Forms; controlled access to the Netlify account must be restricted to the authorised maintainer(s). Netlify may process technical/security metadata. This is not guaranteed anonymous.
- Do not add staff email, browser fingerprinting, IP address capture, identification cookies, hidden tracking tokens or signature data to the form.
- Staff are asked not to include identifiable or special-category information in optional text.
- Reporting: aggregated findings only. Small portfolio subgroups (fewer than five responses) must not be characterised in public-facing breakdowns. Avoid reproducing raw comments without careful review.
- Retention: propose manual deletion of the stored responses and downloaded CSV copies within 12 months, subject to University information governance requirements. Agree retention before rollout and set a calendar reminder; no automated deletion is included.
- Staff requests to access, correct or delete a response should be directed to the School/site owner through approved University processes. Because respondents are not identified by the form, locating a particular response may be difficult.
- If the University's required privacy notice, processor agreement or hosting approval differs, update the website wording before launch.

## Download, analysis and reporting

1. Netlify dashboard > Forms > \`signature-studio-feedback\` > Export CSV.
2. Save the export to an approved restricted location. Do not commit real responses or CSVs to GitHub.
3. On a trusted computer, open \`admin/feedback-dashboard.html\` from a checked-out repository or downloaded source with \`admin/feedback-core.js\`, \`admin/feedback-dashboard.js\` and CSS beside it. This folder is NOT included in the Netlify production build.
4. Select the CSV using the file input. Analysis runs entirely in the browser on that computer; the dashboard has no network calls and does not upload the file.
5. Optionally enter the evaluation date range. Export the report as text, metrics as CSV, or use Print to create a PDF.
6. Read optional comments and verify the keyword-based categories manually before turning them into recommendations. Do not quote potentially identifiable staff comments without consent.
7. Remove synthetic test responses before finalising results.

## Metrics and interpretation

The report provides counts with denominators for valid responses, reported installations, usefulness among installers, estimated time savings, barriers and School portfolio representation.

The time-saving total is a conservative **category-based illustrative sum**, calculated at 0 minutes for "none" and "under 5", 5 minutes for "5–10", 11 for "11–20", and 20 for "over 20". "Not sure" is excluded. This is not an observed saving, does not include all potential minutes and must not be extrapolated to all School staff.

The questionnaire is voluntary and self-selected; anonymous responses cannot be reliably deduplicated. Therefore report "**responses reporting installation**" rather than unique staff installations, and do not treat percentages of survey responses as adoption across all School staff.

A claim of School-wide impact should distinguish:
- evidence of responses from multiple portfolios;
- reports of successful installation and usefulness;
- documented examples of professional consistency;
- independently verified uptake (not provided by this survey);
- estimates of time saved (self-reported, not directly measured).

A baseline total staff count and independent installation evidence would be needed for a verified School adoption rate.

Recommended timeline: three-week collection window, one reminder midway, then publish an aggregated brief summary and list of prioritised enhancements. Repeat after significant future releases using a new questionnaire version if questions change.

## Technical maintenance

- \`feedback.html\`: static, build-detected Netlify form.
- \`feedback.js\`: conditional questions and AJAX submission.
- \`feedback.css\`: accessible/mobile design.
- \`netlify/edge-functions/feedback-validation.js\`: content/origin checks and scoped burst rate limit. Protected by \`studio-gate\` in \`netlify.toml\`.
- \`admin/\`: local-only analysis dashboard, never published to Netlify.
- \`tests/feedback-core.test.cjs\`: calculations and handling invalid rows.
- \`tests/feedback-ui.spec.mjs\`: Playwright checks using mocked submissions, not live Netlify responses.

If a new version changes survey fields, update the static Netlify form, edge validation, data dictionary, analysis normalisation and tests together. Record the schema version and avoid silently combining incompatible data.

Netlify documentation: https://docs.netlify.com/manage/forms/setup/ and https://docs.netlify.com/manage/forms/submissions/
