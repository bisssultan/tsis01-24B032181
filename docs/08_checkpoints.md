# Supervision checkpoints

> Honesty note: the whole project was carried out on 6 December 2026. No separate meeting with
> the teacher was held for the checkpoints below before submission. Each checkpoint was therefore
> done as a **self-review against that checkpoint's criteria**, recorded with the commit it
> produced. Feedback from the teacher at the demonstration will be added here.

## 01 Requirements

- **Criteria:** scope, public/private content, stories, criteria and backlog.
- **Reviewed:** `01_requirements.md`, `02_content_privacy.md`, `requirements.csv` (12 FR, 8 NFR, 9 US, 14 AC).
- **Result / what changed:** added exclusions (no login, no photos) and the public/private/omitted
  table before any code; unknown personal facts marked `TODO` instead of being invented.
- **Commit:** `783fdec`.

## 02 Design

- **Criteria:** sitemap, wireframes, UML, architecture and multilingual plan.
- **Reviewed:** `03_design.md`, `diagrams/` (sitemap, desktop and mobile wireframes, use-case,
  sequence, component diagrams).
- **Result / what changed:** chose a single page + JavaScript dictionary (DD-01, DD-02) and a
  `mailto` form because InfinityFree blocks PHP mail (DD-03).
- **Commit:** `700e3fc`.

## 03 Prototype

- **Criteria:** first deployed or local version, repository structure and identified risks.
- **Reviewed:** iteration 1 running locally; automated tests 13/22.
- **Result / what changed:** found 9 failing tests (language not remembered, `?lang` ignored,
  menu not closing, no form, no 404). These became the iteration 2 backlog (B-05 … B-08).
- **Commits:** `800b712` (prototype), `6ff9277` (tests and results).

## 04 Quality

- **Criteria:** traceability, executed tests, defects, agentic review and corrections.
- **Reviewed:** `tests.csv` (every AC covered), `04_testing.md` defects D-01 … D-09, `05_ai_review.md`.
- **Result / what changed:** iteration 2 reached 22/22; agentic review produced 10 findings,
  which led to two new tests and 24/24.
- **Commits:** `d9cec2f`, `9ca8da4`, `47ba052`.

## 05 Launch

- **Criteria:** public URL, final evidence, reflection and short demonstration.
- **Reviewed:** deployed site on InfinityFree over HTTPS, hosted test run (TL-NN), manual tests
  M-01 … M-07, `06_deployment.md`, `07_reflection.md`.
- **Result / what changed:** see `06_deployment.md`; release tagged `v1.0`.
