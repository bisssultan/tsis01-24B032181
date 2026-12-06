# Requirements baseline

Requirement IDs, user stories and acceptance criteria are the single source in
[`requirements.csv`](requirements.csv). This file explains the context around them.

## Target audience

1. **Teachers and teaching assistants** of CSCI2208 who assess the site and its evidence.
2. **Recruiters and internship coordinators** who want a quick, trustworthy picture of my studies and skills.
3. **Classmates and other KBTU students** who want to see what I study and how to reach me.
4. **Kazakh-, Russian- and English-speaking visitors** on desktop or on a phone.

## User goals

| Audience | Goal | Requirements |
| --- | --- | --- |
| Teacher | Verify required content, three languages, accessibility and evidence | FR-01..FR-12, NFR-01..NFR-08 |
| Recruiter | Learn education, skills and projects in under one minute | FR-03, FR-04, FR-07, FR-08 |
| Classmate | See subjects and activities, get in touch | FR-05, FR-06, FR-09 |
| Any visitor | Read in their own language on any device without being tracked | FR-01, FR-02, NFR-01, NFR-04 |

## Scope

- A static, single-page personal website (plus a 404 page) with eight content blocks:
  `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- Complete Kazakh, Russian and English versions of all content, navigation, buttons,
  validation messages and page metadata.
- A contact form that validates input in the browser and then opens the visitor's own email
  client (`mailto:`). No data is stored on the server.
- Hosting on InfinityFree with a free subdomain over HTTPS.

## Constraints

- Free tools only: InfinityFree free hosting and subdomain, free tier of the AI assistant, GitHub free.
- InfinityFree free plan: no outgoing PHP mail, limited `.htaccess`, file-count limits, a
  browser-check page on first visit. The site therefore uses only HTML, CSS and JavaScript.
- Public repository: no secrets, test logins, phone number, home address, grades or documents.
- Deadline: 6 December 2026, 23:59 (UTC+5).
- Individual work; every line must be explainable by me.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RK-01 | AI-generated text contains false or inflated claims about me | High | High | Every personal fact comes from me; content reviewed line by line (see 02_content_privacy.md) |
| RK-02 | Machine translation into Kazakh is wrong or unnatural | Medium | Medium | Own review of every Kazakh string; consistent terminology table |
| RK-03 | Oversharing personal data in a public repository | Medium | High | Public/private/omitted classification before writing content |
| RK-04 | InfinityFree outage or HTTPS certificate delay | Medium | Medium | Source backed up in GitHub; deploy early; re-check SSL status |
| RK-05 | Layout breaks on small phones | Medium | Medium | Automated 375 px overflow test in all three languages |
| RK-06 | Deadline pressure leads to untested release | Medium | High | Automated test script, test list mapped to every AC |

## Exclusions

- No authentication or private area (`has_auth: false`) — nothing on the site needs protection,
  and a cosmetic login would add risk without value.
- No database, no server-side code, no analytics, no cookies.
- No photographs of me or other people; the avatar is a generated SVG monogram.
- No grades, documents, ID numbers, phone number or home address.

## Backlog and iterations

Priority: high = must have for release, medium = should have.

| Backlog item | Requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| B-01 Page skeleton with eight `data-section` blocks | FR-03..FR-08, FR-10 | high | 1 | Done |
| B-02 Language dictionary and switcher (kk/ru/en) | FR-01, NFR-07 | high | 1 | Done |
| B-03 Responsive layout, mobile menu | FR-12, NFR-01 | high | 1 | Done |
| B-04 Accessibility pass: skip link, focus, alt, contrast | NFR-03 | high | 1 | Done |
| B-05 Remember language, update `<title>` and `lang` | FR-02 | high | 2 | Done |
| B-06 Contact form with translated validation | FR-09 | high | 2 | Done |
| B-07 Translated 404 page | FR-11 | medium | 2 | Done |
| B-08 HTTPS redirect and security headers (`.htaccess`) | NFR-05 | high | 2 | Done |
| B-09 Automated browser test script | NFR-01, NFR-03 | high | 2 | Done |
| B-10 Deploy to InfinityFree and test hosted site | NFR-05, NFR-08 | high | 2 | See 06_deployment.md |

### Iteration 1 — core site

Goal: all required content in three languages, responsive and accessible.
Output: first usable version (saved in `docs/evidence/first_output/`).

### Iteration 2 — quality and release

Goal: close gaps found while reviewing iteration 1: language was not remembered after reload,
the page title stayed English, no way to contact without exposing an address, no 404 page,
no HTTPS enforcement. What changed after each supervision checkpoint is recorded in
[`08_checkpoints.md`](08_checkpoints.md).
