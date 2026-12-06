---
id: 1
date: 2026-12-06
tool: Claude (claude.ai web app, agent mode)
model: Claude Opus 5.5
stage: planning
---
## Prompt summary

Asked the assistant to complete the whole TSIS #01 for full marks, using the lesson PDF, the
submission guide, the repository template and screenshots of the Teams assignment and the MS Forms form.

## Exact prompt

Attachments: `Lesson 14 - Software Engineering - TSIS 01.pdf`, `TSIS #01 Submission Guide 1.pdf`,
`tsis01-template 1.zip`, 5 screenshots (Teams assignment page, MS Forms questions 1–9).

> я собираюсь сдавать TSIS по Software Engineering, он весит 8 баллов, мне надо получить 8/8 а иначе у меня будет ритейк, поэтому, добей мне вот пряяммммм полностью 8/8 баллов вот прям чтоб по всем критериям вот прям 100% было, как ты видишь препод разрешает полное использование ИИ, так что давай сияй, помимо тебя я еще другому ИИ буду скидывать это чтоб прям удостоверится
>
> я загрузил тебе скрины, как выглядит, и файлы

## Complete response

The assistant read the two PDFs and unpacked the template (tool calls: `Read` on both PDFs,
`unzip` + listing of the template). Its visible reply was a short statement followed by a
four-question form:

> Перед тем как писать сайт, мне нужны факты о тебе. Сайт должен быть правдивым: выдуманные
> достижения или предметы прямо запрещены правилами TSIS.

Form "Данные для сайта (пиши как удобно, можно коротко, на русском)":

1. **Учёба:** специальность в KBTU и курс, школа (название + город, год окончания), какие предметы
   уже прошёл (5–8 штук, например Programming Principles, Calculus, Discrete Math...)?
2. **О себе:** Хобби, достижения (олимпиады, сертификаты, спорт), внеучебка (клубы, волонтёрство).
   Можно ли упомянуть бизнес по русификации авто-мультимедиа на сайте?
3. **Проекты:** Проекты (с GitHub-ссылками, если публичные), планы на будущее (учёба/карьера), и
   какой контакт показывать: email (какой?), GitHub bisssultan, LinkedIn, Telegram?
4. **Статус:** Что у тебя уже готово? — options: «Ничего, с нуля», «Есть GitHub-репо»,
   «Есть аккаунт InfinityFree», «Сайт уже частично сделан» (multi-select).

## Output used

- The plan derived from the PDFs: 8 assessed tasks (T1–T8), the required repository structure,
  file formats (`requirements.csv`, `tests.csv`, `exchange-NN.md`, review table), and the grader
  rules (`data-testid`, `data-section`, `<html lang>`, 375 px, HTTPS).
- The rule to never invent personal facts.

## Problems found

- The assistant could not know my major, school, subjects, achievements or email; guessing them
  would create false claims (explicitly forbidden in the brief).
- The request "get 8/8 on every criterion" also includes things only I can do (real user test,
  deployment, supervision checkpoints, submitting the form) — these cannot be generated.

## Changes made

- Decided on an approach where unknown facts stay as `TODO` and a checker blocks the release
  until I fill them in.
- Decided which parts I must do personally (see `08_checkpoints.md` and `04_testing.md`).

## Verification sources

- `Lesson 14 - Software Engineering - TSIS 01.pdf`, pages 17–35 (tasks and required content), 43–45 (submission package), 50–53 (definition of done).
- `TSIS #01 Submission Guide 1.pdf`, pages 1–4 (structure, formats, automated-check rules, integrity rules).
