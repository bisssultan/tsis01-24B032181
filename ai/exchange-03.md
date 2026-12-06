---
id: 3
date: 2026-12-06
tool: Claude (claude.ai agent mode) — separate read-only review agent started from the session
model: Claude Opus 5.5
stage: review
---
## Prompt summary

Agentic code review of the whole site against the requirements baseline, the grader rules,
security, WCAG 2.1 AA accessibility, maintainability and Kazakh/Russian language quality, with a
repository map, constraints and a fixed output format (context engineering).

> **Redaction note:** the student ID in this record was replaced with `[student ID redacted]`
> (repository name written as `tsis01-<StudentID>`). Nothing else was changed. The ID is published
> only where the course requires it (`submission.json`, the repository name and
> `submission/02_Source.txt`).

## Exact prompt

```
You are reviewing a student's static personal website for a Software Engineering course (KBTU, CSCI2208, TSIS #01). Do NOT modify any files. Only read and report.

## Context
- Repository root: /home/claude/repo
- Repository map:
  - src/index.html — single page, 8 sections with data-section (intro, education, subjects, activities, projects, plans, contact, privacy)
  - src/404.html — translated not-found page
  - src/.htaccess — InfinityFree (Apache) config: HTTPS redirect, 404, headers
  - src/assets/css/style.css — all styles
  - src/assets/js/i18n.js — kk/ru/en dictionaries
  - src/assets/js/app.js — language switching, mobile menu, contact form (mailto)
  - docs/requirements.csv — FR/NFR/US/AC with IDs (read it: it is the requirements baseline)
  - tools/site_tests.mjs — Playwright tests (currently 22/22 pass locally)
- Constraints: free InfinityFree hosting (static files + Apache .htaccess, no PHP mail), no frameworks, no third-party requests, public repo (no secrets/private data), languages kk/ru/en, automated grader checks: data-testid="lang-kk|lang-ru|lang-en" on every main page, data-testid="menu" on mobile menu button, <html lang> changes on switch, data-section markers, meta charset utf-8 + viewport + meaningful title, every img has alt, no horizontal scroll at 375 px, HTTPS only, no http:// assets.
- Known and intentional: some content strings contain "TODO" because the student has not yet supplied personal facts; do not report those as findings.

## Task
Review the code against (1) the requirements in docs/requirements.csv and the grader rules above, (2) security, (3) accessibility (WCAG 2.1 AA), (4) maintainability. Look for real, specific defects or improvements. Check the Kazakh and Russian strings for obvious language errors too.

## Output format
Return a numbered list of 6–10 findings. For each: ID (R-01...), file and line or selector, the problem, why it matters (which requirement / rule), and a concrete suggested fix. Rank by severity (high/medium/low). Be concise; do not pad with praise. If you are unsure about something (for example an InfinityFree behaviour), say so explicitly.
```

## Complete response

I reviewed all of src/, docs/requirements.csv and tools/ (site_tests.mjs, check_privacy.py). I changed no files. Contrast ratios below were computed with the WCAG relative-luminance formula. I did not report TODO strings.

**High**

1. **R-01: The focus ring fails WCAG non-text contrast.** `style.css:38` — `:focus-visible { outline: 3px solid var(--highlight) }`, where `--highlight` is `#e8a33d`. That amber has only 1.96:1 contrast on `--paper` (#f7f4ee) and 2.16:1 on white. WCAG 1.4.11 needs at least 3:1 for a focus indicator, and NFR-03 asks for visible keyboard focus. Nothing in the test suite checks this.
   - **Fix:** use `--accent` (#0e4f4c, 9.4:1 on white) for the outline, or a dark amber such as #8a5a00 (about 5:1).

2. **R-02: An image has empty alt, which conflicts with AC-11 as written.** `index.html:20` and `404.html:18` — `.brand img alt="" aria-hidden="true"`. AC-11 says "every image has **non-empty** alt text". T-14 makes an exception for `alt=""` with `aria-hidden`, but the requirement does not. The grader rule only checks that an alt attribute exists, so the grader should pass, but the requirements baseline and the test now disagree.
   - **Fix:** either reword AC-11 to "every content image has non-empty alt; decorative images use alt=\"\"", or draw the favicon mark with CSS (`background-image` on `.brand::before`) so there is no `<img>`.

3. **R-03: Without JavaScript, the contact form leaks data and the mobile nav disappears.** `index.html:126` and `style.css:138`. The form has no `action` or `method`. If app.js fails to load or is blocked, pressing submit sends a GET to `/?name=…&email=…&message=…`. The visitor's message then ends up in the URL, browser history and InfinityFree's access logs. That contradicts `privacy.text2` ("does not send data anywhere") and FR-09/FR-10. Separately, below 960 px `.site-nav` is `display:none` until JS adds `.open`, so with no JS there is no navigation on mobile (FR-12).
   - **Fix:** put `hidden` on the form and remove it in `initForm()`. Better still, add `method="post" action="mailto:…" enctype="text/plain"` as a no-JS fallback, which the CSP already allows through `form-action mailto:`. Also add `class="no-js"` on `<html>` and swap it in JS, with `.no-js .site-nav { display:block; position:static }`.

**Medium**

4. **R-04: The security headers may not be sent at all on InfinityFree.** `.htaccess:21-28`. The CSP, HSTS and other headers sit inside `<IfModule mod_headers.c>`. If InfinityFree does not provide mod_headers, they are silently skipped and NFR-05's "restrictive Content-Security-Policy" is not met. **I am not sure** whether InfinityFree enables mod_headers; check the live site with `curl -sI https://<site>/`.
   - **Fix:** add a fallback in both HTML files: `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self'; style-src 'self'; script-src 'self'; form-action 'self' mailto:; base-uri 'self'">`. `frame-ancestors` is ignored in a meta tag, so it must stay in the header. Record the curl output as deployment evidence.

5. **R-05: The email address in the mailto link is percent-encoded.** `app.js:165` — `"mailto:" + encodeURIComponent(to)` turns `@` into `%40`. RFC 6068 allows this and Gmail and Thunderbird decode it. **I am not sure** every client does (some Outlook and mobile handlers have been reported to show the raw `%40`), and if one doesn't, AC-09 breaks for that visitor.
   - **Fix:** the address is a constant you control, so don't encode it: `"mailto:" + to + "?subject=…"`. Keep encoding the subject and body.

6. **R-06: The brand link breaks WCAG 2.5.3 Label in Name.** `index.html:19` and `404.html:17` — `aria-label="Bissultan Amir"` is not translated, and the visible text "B.A." is not part of that accessible name. It also never says the link goes to the top or home.
   - **Fix:** remove the `aria-label` and use visible text plus a `.visually-hidden` span with a `data-i18n` key, e.g. "B.A. — Bissultan Amir, home". Add the key in all three languages.

7. **R-07: Some Russian strings are calques or awkward.** In `i18n.js`:
   - `nav.activities` "Активности" and `activities.title` "…и активности" are English calques. Use "Деятельность" / "Хобби, достижения и внеучебная деятельность".
   - `nav.privacy` / `privacy.title` "Приватность": the standard term is "Конфиденциальность". Keep the short form only if it wraps badly in the nav.
   - `intro.kicker` "Студент, программная инженерия · Алматы" reads awkwardly. Use "Студент направления «Программная инженерия» · Алматы".
   - "автомобильной мультимедиа" (ru lines 123, 151, 157): "мультимедиа" alone isn't the noun people use. Use "автомобильных мультимедийных систем".

   **Kazakh:** I found no clear errors (grammar, suffix harmony and the official university name all look right). Two optional changes: "Email-іңіз" could be "Электрондық поштаңыз", and "Белсенділік" could be "Қоғамдық белсенділік".

**Low**

8. **R-08: The name is spelled differently across languages.** "Bissultan" (en) has a double s; "Бисултан" (ru, line 105) and "Бисұлтан" (kk, line 199) have a single с. These appear in titles, meta descriptions and the h1 (FR-03). Make sure all three match the official document spelling, e.g. "Биссултан" / "Биссұлтан" if the Latin form is correct.

9. **R-09: Small maintainability and accessibility issues.**
   - `style.css:6` says `--muted` is "7.0:1 on --paper". It is actually 6.44:1, which still passes but the comment is wrong.
   - `index.html:105, 123`: the decorative " ↗" sits inside the link text, so screen readers read "north east arrow". Wrap it as `<span aria-hidden="true">↗</span>`.
   - The page ships with English HTML and gets translated after `DOMContentLoaded`, so Kazakh and Russian visitors briefly see English (including the `<title>`). It would be better to run the language pick and `document.documentElement.lang` assignment straight away, not on DOMContentLoaded.

10. **R-10: The privacy text is slightly contradicted by the repo URL.** `privacy.text3` says ID numbers are not published, but the repo URL linked at `index.html:103,161` contains the student ID ("tsis01-<StudentID>"). `docs/02_content_privacy.md:44` documents this as something the course requires, so it is a known exception. Still, the visible text is slightly untrue.
    - **Fix:** add "(except the course-required repository name)" to the privacy text, or link to the GitHub profile rather than the repo.

**Checked and OK:**
- data-testid values (lang-kk/ru/en, menu), `<html lang>` switching, data-section markers, charset, viewport and title.
- `rel="noopener noreferrer"` with https on external links; no http:// assets; textContent only.
- Form validation messages per language, the localStorage try/catch, and Escape closing the menu.
- Other contrast ratios: tags 7.63:1, error text 6.54:1, input border 3.12:1.
- The HTTPS rewrite: requiring both `%{HTTPS}` off and X-Forwarded-Proto not https is the pattern InfinityFree recommends.

## Output used

All findings were used as input; decisions per finding are in `docs/05_ai_review.md`
(at the time: 7 accepted, 3 corrected, 1 rejected; after the content update in exchange 04,
R-10 moved to accepted: 8 accepted, 2 corrected, 1 rejected).

## Problems found

- R-08's proposed spelling «Биссултан» was a guess; the official spelling is «Бисұлтан».
- R-09c (translate before DOMContentLoaded) conflicts with the strict CSP that forbids inline scripts.
- The review did not notice that adding `hidden` to a form with `display: grid` has no effect;
  this was caught by the new no-JS test T-23.

## Changes made

Commit `9ca8da4`: focus ring colour, `.no-js` fallback, hidden form with `mailto` POST fallback,
meta CSP in both pages, unencoded recipient, translated brand label, Russian wording, privacy
exception text, `aria-hidden` arrows, AC-11 reworded; then `[hidden] { display: none !important; }`
and Cyrillic name spelling. New tests T-23 and T-24.

## Verification sources

- Contrast recomputed with the WCAG 2.1 relative-luminance formula (SC 1.4.3, 1.4.11).
- WCAG 2.1 SC 2.5.3 Label in Name; WAI image tutorial on decorative images.
- RFC 6068 (`mailto` URI scheme).
- Browser test run after the changes: 24/24 PASS (`docs/evidence/auto/results.json`).
- MS Forms greeting screenshot for the name spelling (`docs/evidence/ms_forms_name_spelling.png`).
