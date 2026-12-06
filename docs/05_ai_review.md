# AI workflow and agentic review

## Tools and models

| Stage | Tool | Model (as shown) | Record |
| --- | --- | --- | --- |
| Planning, implementation, testing, debugging, refactoring | Claude (claude.ai, agent mode with file, shell and headless-browser tools) | Claude Opus 5.5 | `ai/exchange-01.md`, `02`, `04` … |
| Agentic code review | Separate Claude review agent started from the same session, with no access to the authoring history | Claude Opus 5.5 | `ai/exchange-03.md` |

## Context given to the agent

Instead of a vague "review my site", the review agent received (full prompt in `ai/exchange-03.md`):

1. **Role and limits:** read-only reviewer for a CSCI2208 TSIS #01 personal website; do not modify files.
2. **Repository map:** every file in `src/`, `docs/requirements.csv`, `tools/site_tests.mjs`, with one-line purposes.
3. **Constraints:** InfinityFree static hosting without PHP mail, no frameworks or third-party requests,
   public repo, kk/ru/en, and the grader's exact rules (`data-testid`, `data-section`, `<html lang>`,
   charset/viewport/title, alt text, 375 px, HTTPS).
4. **Known non-issues:** `TODO` content strings waiting for my personal facts.
5. **Review dimensions:** requirements (FR/NFR/AC), security, WCAG 2.1 AA accessibility,
   maintainability, Kazakh/Russian language quality.
6. **Output format:** 6–10 ranked findings with ID, location, problem, why it matters, fix, and explicit uncertainty.

## Review findings

Every important finding was verified by me before deciding (computation, test or reading the code).

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Focus ring colour `#e8a33d` has only ~2:1 contrast; use the dark accent | accepted | Verified: amber on `#f7f4ee` is below the 3:1 WCAG 1.4.11 minimum, which breaks NFR-03 | commit `9ca8da4`, `style.css` `:focus-visible`; new test T-24 PASS |
| R-02 | One `<img>` has `alt=""`, contradicting AC-11 "every image has non-empty alt"; remove the image or reword AC-11 | corrected | The finding is right that requirement and test disagreed, but the fix belongs in the requirement: WCAG says decorative images *should* have empty alt, so giving the decorative logo a text alt would make screen readers repeat the name. AC-11 reworded to "content images non-empty alt, decorative `alt=""` + `aria-hidden`" | commit `9ca8da4`, `docs/requirements.csv` AC-11; T-14 PASS |
| R-03 | Without JavaScript the form submits a GET with the message in the URL; mobile nav is invisible | accepted | Reproduced by reasoning and with a no-JS browser test: data would end up in the URL and server logs, contradicting the privacy text. Form is now `hidden` until JS runs, has a `mailto:` POST fallback, and `.no-js` shows the navigation | commit `9ca8da4`, `index.html`, `app.js`, `style.css`; new test T-23 (first FAIL → fixed, D-09) |
| R-04 | Security headers in `<IfModule mod_headers.c>` may be skipped on InfinityFree; add a `<meta>` CSP fallback | accepted | Cannot be sure mod_headers is enabled on the free plan, so a meta CSP guarantees NFR-05 either way (`frame-ancestors` stays in the header only) | commit `9ca8da4`, `index.html`, `404.html` |
| R-05 | Do not percent-encode the recipient address in `mailto:` | accepted | Verified in `app.js`: `@` became `%40`; the address is a constant I control so encoding gives no safety benefit, only compatibility risk. Subject and body are still encoded | commit `9ca8da4`, `app.js`; T-12 PASS |
| R-06 | Brand link `aria-label` not translated and does not contain visible "B.A." (WCAG 2.5.3) | accepted | Correct: the accessible name ignored the visible text and stayed English in kk/ru. Replaced with visible text + translated visually-hidden text (`brand.home`) | commit `9ca8da4`, `index.html`, `i18n.js` |
| R-07 | Russian calques: «Активности», «Приватность», awkward kicker, «автомобильной мультимедиа» | accepted | Checked each phrase myself; replaced with «Деятельность», «Конфиденциальность», «Студент направления «Программная инженерия»», «мультимедийных систем». Optional Kazakh changes not applied: «Email-іңіз» and «Белсенділік» are common and clear | commit `9ca8da4`, `i18n.js` |
| R-08 | Name spelled "Bissultan" in English but «Бисултан» in Russian and «Бисұлтан» in Kazakh; make them consistent, e.g. «Биссултан» | corrected | Inconsistency verified. But the reviewer's spelling is a guess: the spelling in my university Microsoft 365 account is «Бисұлтан» (MS Forms greeting). Russian and Kazakh now both use «Бисұлтан». Later I confirmed my English name order as "Amir Bissultan", so all languages now use first name + surname (Amir Bissultan / Амир Бисұлтан) | `docs/evidence/ms_forms_name_spelling.png`; `i18n.js` |
| R-09 | (a) wrong contrast comment, (b) "↗" read aloud, (c) English text flashes before translation — run language code before DOMContentLoaded | (a, b) accepted, (c) rejected | (a, b) verified and fixed. (c) Translating earlier would need either an inline script (blocked by our strict CSP `script-src 'self'`) or a render-blocking script in `<head>`; the flash is short and is the accepted trade-off of DD-02 | commit `9ca8da4`, `style.css`, `index.html`; `03_design.md` DD-02 |
| R-10 | Privacy text says ID numbers are not published, but the repository URL linked from the site contains the student ID; add an exception to the text **or link to the GitHub profile instead** | accepted | First I corrected it by adding an exception to the privacy text (commit `9ca8da4`). After the content update I decided that the student ID must not appear on the public website at all, so I applied the reviewer's second option: all links now point to my GitHub profile, the exception text was removed, and `check_privacy.py` now fails if a student ID appears in `src/` | `index.html`, `i18n.js`, `tools/check_privacy.py`; T-17 PASS |

**Totals:** 8 accepted (R-01, R-03, R-04, R-05, R-06, R-07, R-09a/b, R-10), 2 corrected (R-02, R-08),
1 rejected (R-09c), plus the optional Kazakh wording changes in R-07, which were not applied.

## What the review did not find (and tests did)

The review missed that the new `hidden` attribute would be overridden by `display: grid`; the
no-JS test written to verify R-03 caught it (D-09 in `04_testing.md`). This is why every accepted
suggestion was verified with a test rather than trusted.
