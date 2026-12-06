# Reflection (400-600 words)

## From first prompt to launch

My first prompt was emotional and vague: I asked Claude to "finish the TSIS for 8/8" and attached
the lesson PDF, the submission guide, the template and screenshots. The most useful thing the
assistant did was not to write code immediately. It first read both PDFs, turned them into a plan
of eight tasks, and asked me for facts about my studies. When I did not answer those questions,
it refused to invent my school of study, high school or achievements and left them as `TODO`, with a checker that
blocks the release until I fill them in. That changed how I saw the project: the AI can produce
structure and code very fast, but the truth of the content is my responsibility.

The first usable version (iteration 1) was a single page with a JavaScript dictionary for Kazakh,
Russian and English. It looked finished, but the automated browser tests passed only 13 of 22.
The language was forgotten after a reload, `?lang=kk` links did not work, the mobile menu stayed
open after a tap, and there was no contact form and no 404 page. Iteration 2 fixed these and
reached 22 of 22.

The agentic review then found problems that none of my tests looked for: the amber focus ring
had only about 2:1 contrast, the contact form would put a visitor's message into the URL if
JavaScript failed, and the brand link's accessible name did not match its visible text. I
accepted most findings, but not blindly. I rejected the suggestion to translate before the page
loads, because it conflicts with my strict Content-Security-Policy. I also corrected the
reviewer's guess about my name spelling using the spelling from my university account.
The best lesson was that a fix I accepted from the review was itself broken: `hidden` on a form
with `display: grid` does nothing, and only the new no-JavaScript test caught it.

## What I verified

Locally, every acceptance criterion is covered by at least one test: 25 automated Playwright
tests pass, including three languages, a 375 px screen, keyboard use, blocked storage and
disabled JavaScript. I confirmed every personal fact myself, removed my student ID from the
website, and checked that achievements are described only as participation. Hosted checks
(HTTPS, Kazakh letters on the server, 404) and manual tests in Safari and with another person
are planned in `manual_tests.csv` and will be recorded here only after they are done.

## Remaining limitations

Language switching depends on JavaScript, so search engines and visitors without JavaScript see
only the English text. The contact form relies on the visitor's own email app. Automated tests
run only in Chromium; Safari was tested by hand. InfinityFree's free plan has a browser-check
page, no uptime guarantee, and may not send all security headers, which is why I added a meta
CSP as a fallback.

## Next improvement

I would generate three static language versions (`/kk/`, `/ru/`, `/en/`) from the same dictionary
with a small build script. This would remove the dependence on JavaScript, give every language
its own indexable URL and title, and keep the single source of truth for translations. I would
also add Firefox and WebKit to the automated test run.
