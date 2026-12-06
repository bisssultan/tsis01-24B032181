# TSIS #01 personal website

## Student

| | |
| --- | --- |
| Name | Amir Bissultan |
| Course | CSCI2208 Software Engineering, KBTU, fall 2026 |
| Group | Tue, 13 - 16 |
| GitHub | [bisssultan](https://github.com/bisssultan) |


## Links

- Website (deployed): https://amirbissultan.freedev.app
- Repository: https://github.com/bisssultan/tsis01-24B032181
- Release: `v1.0` — pending final verification and release tag
- Vibe-coding platform: Claude (claude.ai) — conversation transcripts are in [`ai/`](ai/)

## Status

| Area | Status |
| --- | --- |
| Website code (`src/`) | Implemented; 25/25 automated browser tests pass locally (Chromium) |
| Deployment to InfinityFree | Deployed; public website accessible over HTTPS |
| Documentation, report, presentation | Prepared; deployment documentation requires final update |
| Production tests, Safari/iOS and manual test with another person | Pending verification |
| Release tag `v1.0` | Not created yet |

## Scope

A static, responsive personal website in **Kazakh, Russian and English** that presents my education at KBTU, previous high school, selected coursework, hobbies, achievements, extracurricular activities, projects, future plans, contact links and a privacy statement.

- In scope: one main page with eight sections, a translated 404 page, a contact form that opens the visitor's email client, HTTPS hosting on InfinityFree.
- Out of scope: login / private area (`has_auth: false`), database, server-side code, analytics, cookies, photos of people.

## How to run

The site has **no build step and no runtime dependencies**.

```bash
# 1. Serve the site locally
python3 -m http.server 8080 -d src        # then open http://127.0.0.1:8080/

# 2. Static checks (Python 3 standard library only)
python3 tools/check_i18n.py              # every key in kk/ru/en, no TODO left
python3 tools/check_privacy.py           # no phone numbers, secrets, http:// assets; student ID only where allowed (AGENTS.md)

# 3. Browser tests (Node 18+; installs Playwright for testing only)
npm install && npx playwright install chromium
node tools/site_tests.mjs http://127.0.0.1:8080/                       # local, writes docs/evidence/auto/
node tools/site_tests.mjs https://amirbissultan.freedev.app/ docs/evidence/live   # deployed site (after deployment)

# 4. Rebuild docs/tests.csv from the results
python3 tools/make_tests_csv.py

# 5. Rebuild the presentation (from the project root, after npm install)
node tools/presentation_assets.mjs       # screenshots + diagram -> docs/presentation/
node tools/build_presentation.js         # -> submission/05_presentation.pptx
```

Deploy: upload the **contents** of `src/` (including the hidden `.htaccess`) into `htdocs/`
with the InfinityFree File Manager or FTP — see [`docs/06_deployment.md`](docs/06_deployment.md).

## Repository map

```
README.md            this file
AGENTS.md            instructions for AI coding agents
LICENSES.md          sources and licenses of everything used
submission.json      machine-readable submission data
package.json         test tooling only (Playwright)
src/                 the website exactly as uploaded to htdocs
  index.html, 404.html, .htaccess
  assets/css/style.css, assets/js/{i18n,app}.js, assets/img/*.svg
tools/               checkers, browser tests, report and presentation builders
docs/
  01_requirements.md … 08_checkpoints.md
  requirements.csv, tests.csv, manual_tests.csv
  diagrams/          Mermaid sources (.mmd), rendered SVG, wireframes
  evidence/          initial prompt, first output, test screenshots and results
  presentation/      images used in the presentation (generated)
ai/                  exchange-01.md … AI exchanges (prompts and complete responses)
submission/          01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
