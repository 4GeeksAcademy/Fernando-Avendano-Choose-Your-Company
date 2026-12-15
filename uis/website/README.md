# Nexova public website

Static public landing page and candidate application demonstration. Form
validation runs locally; applications and consent are not submitted or stored.
Because no approved privacy policy is available, the consent checkbox is
disabled and full validation is blocked. Do not enable consent until an approved
policy is available and linked.
The briefing does not provide verified contact details or legal-policy URLs.

The landing page includes SEO and Open Graph metadata and Organization
JSON-LD. Canonical and Open Graph URLs, a social preview image, and a logo are
omitted until verified assets and a production domain are available.
English is the milestone language; Spanish is a possible future enhancement.

## Local development

Node.js, npm, and Python 3 are required. The site uses static HTML,
JavaScript, and Tailwind CSS. From the repository root:

```sh
npm ci --prefix uis/website
npm --prefix uis/website run dev
```

Open <http://localhost:3000>. The server binds to loopback by default. The dev
command builds Tailwind once before starting the server; restart it after
changing Tailwind classes. From the repository root, use
`npm --prefix uis/website run build` to generate `dist/styles.css` without
starting the server.

The available pages are:

- `/index.html` (also available at `/`): the public landing page.
- `/application.html`: the candidate application demonstration.

The application validates inputs in the browser and does not send or store
applications or consent. Full validation remains blocked until an approved
privacy policy is available.

## GitHub Codespaces

1. From the repository root, install dependencies with
   `npm ci --prefix uis/website`, then start the server:

   ```sh
   HOST=0.0.0.0 npm --prefix uis/website run dev
   ```

2. Open the **Ports** tab in VS Code. Port `3000` is configured for forwarding
   in the dev container; if it is not listed, select **Forward a Port** and
   enter `3000`.
3. Use the port's context menu to set **Port Visibility** to **Public**, if
   allowed by your GitHub organization. Anyone with the URL can access it.
4. Copy the forwarded address shown in the Ports tab. Open it in an external
   browser and check the landing page, then follow the application link or
   open `/application.html` on the same address.
5. Test navigation, styling, and form validation. Use fictional information:
   this is a demonstration, not a way to submit an application.

Codespaces provides a forwarded address; its visibility must be configured
separately. Do not use a public port to expose real candidate information.

## Lighthouse evaluation

Start the site as described above, then open a page in Google Chrome. Open
DevTools (`F12` or `Ctrl+Shift+I`), select the **Lighthouse** tab, choose
**Navigation** and **Mobile**, select Performance, Accessibility, Best
Practices, and SEO, then select **Analyze page load**. Repeat for both pages
and optionally for Desktop. The milestone targets a Performance score of at
least 80, ideally above 90; measure the deployed or forwarded site as well,
since hosting and network conditions affect results.

Page markup and navigation links live in `index.html` and `application.html`.
The native mobile menu works without JavaScript; `components/navigation.js`
adds Escape and link-close behavior. Tailwind input is in `src/`, and validation
is in `validation.js`. Generated CSS and installed dependencies are not committed.

## Candidate form decisions

The form contract is specific to this milestone, not an implemented domain
schema. `firstName`, `lastName`, `email`, `phone`, `location`,
`currentPosition`, `yearsOfExperience`, `professionalArea`, `employmentStatus`,
`preferredLocation`, and `employmentType` are required. `linkedinUrl`,
`resumeUrl`, and `additionalInformation` are optional; URLs must be valid,
experience must be non-negative, and additional information is limited to
1,000 characters. Consent uses the requested wording and will be required once
an approved privacy policy can be linked.

The phone number must contain at least one digit and may contain spaces, `+`,
parentheses, periods, and hyphens. This flexible milestone rule was approved
for the international form; the briefing does not define a phone format.
Fields are validated on blur, as edited after interaction, and on submission.
Errors are announced and visually marked; clearing the form resets all feedback.
With JavaScript disabled, validation and submission remain unavailable.

The `professionalArea` choices reuse service-line values `headhunting`,
`support_outsourcing`, and `training`, plus the milestone-only `other`.
`preferredLocation` uses the documented office values `valencia` and `miami`,
plus `other`. Employment status (`employed`, `self_employed`,
`not_currently_employed`, `other`) and employment type (`full_time`, `part_time`,
`contract`, `other`) are milestone-only choices; they are not domain entity IDs.

### Data-minimization review

- Name and email identify a candidate and provide a contact channel; phone is
  an additional required contact channel whose necessity should be confirmed.
- Current and preferred locations express geographic availability.
- Current position, experience, and professional area describe the candidate's
  background; employment status may not be necessary at the initial stage and
  should be reviewed with the recruitment and privacy owners.
- Preferred employment type describes the kind of engagement sought.
- LinkedIn, résumé URL, and additional information are optional supporting
  context; their necessity and safe handling require review before real use.
- Consent is disabled because no approved policy exists. A future real workflow
  must document its privacy basis and record and respect consent as required by
  repository rules; this frontend does neither.

These are preliminary purpose assessments, not proof that each field is legally
necessary. The approved milestone fields are unchanged pending stakeholder and
privacy review.

## Visual foundation

The provisional identity uses Tailwind's slate, stone, and deep emerald colors:
slate for text and primary actions, stone for backgrounds and borders, and
emerald for focus and restrained accents. The company name is plain text, not
an official logo. System sans-serif body text and serif headings avoid external
font requests.

Reusable Tailwind class sets in `components/styles.js` cover containers,
section spacing, headings, primary and secondary buttons, and cards. Import
them in JavaScript components; static page markup can use the same utilities.
The container uses `max-w-7xl` with responsive horizontal padding, and sections
use `py-16`, `sm:py-20`, and `lg:py-28`. Buttons use `rounded-md`, cards use
`rounded-xl` and `shadow-sm`, and interactive elements use a visible
`focus-visible` outline. Color transitions respect reduced-motion preferences.
