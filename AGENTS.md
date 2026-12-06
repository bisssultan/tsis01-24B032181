# Agent instructions

Instructions for any AI coding agent (Claude, Cursor, Copilot, …) working in this repository.

## Scope

- Static personal website of Amir Bissultan (KBTU) in Kazakh (`kk`), Russian (`ru`) and English (`en`).
- Only `src/` is deployed (to InfinityFree `htdocs/`). `docs/`, `ai/`, `tools/`, `submission/` are
  engineering evidence.
- Do **not** add: frameworks, build steps, third-party scripts/fonts/CDNs, analytics, cookies,
  server-side code, login pages.
- Do **not** invent personal facts (subjects, achievements, schools, dates). If a fact is missing,
  leave a `TODO` and ask the owner. `tools/check_i18n.py` blocks a release while any `TODO` remains.
- Never write phone numbers, home address, grades, documents, ID numbers, passwords or tokens
  anywhere in the repository — with the single student-ID exception below.

### Student ID exception (required by the TSIS #01 Submission Guide)

The student ID may appear **only** in these places, because the course requires them:

| Place | Why |
| --- | --- |
| `submission.json` → `"student_id"` | Required field of the submission format |
| The repository name `tsis01-<StudentID>`, i.e. only inside the repository URL in `submission.json` → `"repo_url"` and `submission/02_Source.txt` → `Repository:` | Required repository naming |
| `docs/evidence/first_output/` | Byte-for-byte snapshot of the first AI output (links to the same repository URL); must stay unchanged as evidence |

It must **never** appear in `src/` (HTML, CSS, JavaScript, images — the public website), in the
website's domain name, in README or other documentation, in generated PDFs or the presentation.
In verbatim AI evidence (`ai/`), it is replaced by `[student ID redacted]` with a visible note.
`python3 tools/check_privacy.py` enforces exactly this allowlist (including inside PDF/PPTX text).

## Commands

| Task | Command |
| --- | --- |
| Serve locally | `python3 -m http.server 8080 -d src` |
| Translation completeness | `python3 tools/check_i18n.py` |
| Privacy / insecure URL scan | `python3 tools/check_privacy.py` |
| Browser tests (local) | `node tools/site_tests.mjs http://127.0.0.1:8080/` |
| Browser tests (deployed) | `node tools/site_tests.mjs https://<site>/ docs/evidence/live` |
| Regenerate `docs/tests.csv` | `python3 tools/make_tests_csv.py` |
| Build PDFs for `submission/` | `python3 tools/build_reports.py` |
| Presentation images | `node tools/presentation_assets.mjs` |
| Build `submission/05_presentation.pptx` | `node tools/build_presentation.js` (run from the project root after `npm install`) |

All checks must pass before a commit that changes `src/`.

## Conventions

- **Text:** every visible string is a key in `src/assets/js/i18n.js`, present in all three
  languages; markup refers to it with `data-i18n="key"` (or `data-i18n-attr` for attributes,
  `data-i18n-list` / `data-i18n-pairs` for arrays). Insert text with `textContent`, never `innerHTML`.
- **Grader markers (do not rename):** `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`,
  `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`.
- **HTML:** semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` per page,
  `<meta charset="utf-8">`, viewport meta, every `img` has `alt` (decorative: `alt=""` + `aria-hidden`).
- **CSS:** one file, custom properties in `:root`, mobile rules in media queries at 1120 px and 760 px,
  no horizontal scrolling at 375 px.
- **JS:** plain ES5-compatible JavaScript in an IIFE with `"use strict"`; wrap `localStorage` in `try/catch`.
- **Links:** external links use `https://`, `target="_blank"` and `rel="noopener noreferrer"`.
- **Files:** UTF-8, LF line endings, 2-space indentation; file names lowercase.
- **Commits:** imperative, meaningful messages (`Add …`, `Fix …`), one logical change per commit.
- **IDs:** requirements `FR-NN`, `NFR-NN`, `US-NN`, `AC-NN`; tests `T-NN` (automated),
  `TL-NN` (automated on deployed site), `M-NN` (manual); review findings `R-NN`.

## Acceptance criteria

A change is done when:

1. Every acceptance criterion `AC-01`…`AC-14` in `docs/requirements.csv` still has a passing test in `docs/tests.csv`.
2. `python3 tools/check_i18n.py` and `python3 tools/check_privacy.py` print `OK`.
3. `node tools/site_tests.mjs` reports all tests passed.
4. The page works with JavaScript storage blocked and has no console errors.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
