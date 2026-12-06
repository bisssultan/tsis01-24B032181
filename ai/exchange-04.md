---
id: 4
date: 2026-12-06
tool: Claude (claude.ai web app, agent mode)
model: Claude Opus 5.5
stage: implementation
---
## Prompt summary

Gave my confirmed personal information and strict instructions: use "Amir Bissultan", keep the
student ID off the website, present courses as selected coursework, invent nothing, update all
documents, re-check accessibility, responsiveness and grader markers, and do not create the
release yet.

> **Redaction note:** the student ID in this record was replaced with `[student ID redacted]`
> (repository name written as `tsis01-<StudentID>`). Nothing else was changed. The ID is published
> only where the course requires it (`submission.json`, the repository name and
> `submission/02_Source.txt`).

## Exact prompt

> Отлично, вот мои окончательно подтверждённые личные данные. Используй их для обновления сайта, документации, отчёта и презентации.
> Personal information:
>
> * Full name: Amir Bissultan
> * Student ID: [student ID redacted] (не публиковать на сайте)
> * University: KBTU
> * Major: SITE (School of Information Technology and Engineering)
> * Study year: 3rd year
> * Previous school: Republican Physics and Mathematics School (РФМШ), Almaty
> * Graduation year: 2024
> * Group: Tue, 13 - 16
>
> Selected coursework:
>
> 1. Software Engineering
> 2. Databases
> 3. Algorithms and Data Structures
> 4. Computer Networks
> 5. Object-Oriented Programming
>
> Представь их как Selected Coursework, а не как окончательно завершённые предметы, если это нельзя подтвердить.
> Hobbies and interests:
>
> * Grappling
> * Boxing
> * Programming
>
> Projects and achievements:
>
> * AYON — created an application for university applicants.
> * City Hackathon 2026 — participated in a city hackathon.
> * JasDay Incubator — developed my own startup idea within the startup incubator.
> * Automotive multimedia localization business — this is a real project of mine and can be included in the Projects section. Do not invent additional details about its scale or results.
>
> Future plans:
> Developing expertise in Software Engineering and Cybersecurity, building independent IT products and launching startups.
> Public contact email:
> [amir.bisultan2006@gmail.com](mailto:amir.bisultan2006@gmail.com)
> I authorize publishing this email as my professional contact address.
> Important corrections and instructions:
>
> 1. Use "Amir Bissultan" consistently as my English full name throughout the website and documents. Do not use "Bissultan Amir" unless a specific official field requires that order.
> 2. Keep my Student ID out of the public website.
> 3. Make sure all personal information is translated naturally into Kazakh, Russian and English.
> 4. Do not invent dates, achievements, project statistics, completed courses or technical features.
> 5. Update the content inventory, privacy assessment, README, report and presentation wherever necessary.
> 6. Review the website's accessibility, responsiveness and all automated grading markers after making changes.
> 7. Do not create the final v1.0 release yet. First show me what was changed and which checks were actually executed.
> 8. Preserve real AI conversation evidence and actual test results. Do not fabricate manual testing, teacher checkpoints or deployment evidence.
>
> After completing these changes, provide a concise summary of modified files, remaining TODOs, and the exact next actions I need to perform.

## Complete response

The assistant edited files, re-ran the checkers and the browser suite, inspected screenshots,
rebuilt the presentation and PDFs, and made the commits from `e26b927` onward. Its final chat
message, verbatim:

> Все подтверждённые данные внесены на трёх языках. Релиз v1.0 **не создавался**.
>
> **Что изменено**
> - **Сайт** (`index.html`, `404.html`, `i18n.js`, `style.css`, `avatar.svg`, `favicon.svg`):
>   - Имя Amir Bissultan / Амир Бисұлтан, инициалы AB.
>   - SITE, 3 курс; РФМШ, Алматы, 2024.
>   - Раздел «Selected coursework» из 5 курсов.
>   - Хобби, City Hackathon 2026 (только «участвовал»), JasDay, AYON, бизнес без деталей о масштабе, планы, email.
>   - Ссылки ведут на GitHub-профиль, а не на репозиторий: студенческого ID на сайте больше нет нигде.
> - **Найден и исправлен дефект D-10**: на 1024 px казахское меню переносилось в две строки. Теперь меню сворачивается ниже 1120 px, добавлен тест T-25.
> - **Документы**:
>   - `requirements.csv`: FR-04, FR-05, US-03, AC-03, AC-04 под «coursework».
>   - `02_content_privacy.md`: новый перечень контента и классификация.
>   - `04_testing.md`: 25 тестов, D-10, ручные тесты помечены как ещё не выполненные.
>   - `05_ai_review.md`: R-10 теперь accepted, итог 8 / 2 / 1.
>   - `06_deployment.md`: честный статус «not yet deployed».
>   - `07_reflection.md`: убраны утверждения о невыполненных проверках.
>   - README, AGENTS, LICENSES, `submission.json`.
> - **AI-обмены**: ревью переименовано из exchange-06 в exchange-03, чтобы шло по хронологии. Этот твой запрос записан дословно как exchange-04.
> - **Пересобраны** `01_Report.pdf`, `03_AI_Evidence.pdf` и `05_presentation.pptx` (в ней этап «Launch» помечен как следующий).
> - `check_privacy.py` теперь падает, если студенческий ID появится в `src/`.
>
> **Какие проверки реально выполнены (здесь, локально)**
> - `check_i18n.py`: 73 ключа × 3 языка, OK, `TODO` нет.
> - `check_privacy.py`: OK.
> - Playwright в Chromium: **25/25**. Маркеры `lang-kk/ru/en`, `menu`, 8 `data-section`, `html lang`, alt-тексты, 375 px без горизонтальной прокрутки, фокус, работа без JS, 404.
> - Скриншоты я просмотрел глазами: десктоп RU 1280, KK 1024, мобильный KK 375.
> - `validate.py` презентации: PASSED.
>
> **Не выполнено**: тесты на задеплоенном сайте, Safari и iPhone, Firefox, тест с другим человеком, проверка заголовков на хостинге.
>
> **Оставшиеся TODO и вопросы**
> - Кириллица имени: я написал «Амир Бисұлтан» в RU и KK. Если в документах «Әмір» или «Бисултан», скажи.
> - Однострочные описания курсов — общие темы курсов, а не твои результаты. Проверь, что они соответствуют твоим курсам.
> - Обменов сейчас 4 (planning, implementation, review, implementation). Нужны ещё testing, debugging и refactoring.
>
> **Твои следующие шаги**
> 1. Распакуй архив и создай на GitHub **публичный** пустой репозиторий `tsis01-<StudentID>`. Потом выполни: `git remote add origin https://github.com/bisssultan/tsis01-<StudentID>.git && git push -u origin main` (тег пока не ставь).
> 2. InfinityFree: аккаунт → субдомен → SSL Certificates до статуса Active. Затем загрузи **содержимое** `src/` в `htdocs/` вместе со скрытым `.htaccess`.
> 3. Пришли мне реальный адрес сайта и то, что пошло не так при загрузке. Это станет обменом «debugging».
> 4. Выполни M-01…M-07 из `docs/manual_tests.csv`, сделай скриншоты и попроси одного человека пройти задания M-07 с телефона. Пришли результаты и его имя (с его согласия). Это станет обменом «testing».
> 5. Отдельным сообщением отправь: «Отрефактори app.js: вынеси валидацию формы в отдельный модуль и убери дублирование в render()». Это обмен «refactoring».
> 6. После этого я обновлю deployment, тесты, рефлексию и PDF. Только потом ты запускаешь `bash tools/release.sh` и вносишь SHA в форму.

## Output used

All content changes in `src/assets/js/i18n.js` and `src/index.html`; updated documents; the new
privacy rule and test T-25.

## Problems found

- After the content update, the longer Kazakh/Russian navigation wrapped to two rows at 1024 px
  (D-10), found by looking at screenshots, not by an existing test.
- The previous project text contained a detail I had not stated ("I handle clients' requests and
  the technical side") — removed.
- The English school abbreviation "RPMS" was an AI guess — removed; only the official Russian
  abbreviation РФМШ that I gave is used.
- The repository link exposed the student ID on the website — replaced by the profile link.

## Changes made

Commits `e26b927` (content, ID removal), `fa871f5` (D-10, T-25), `342c518` (documents) and the
commit that adds this file (PDFs, presentation).

## Verification sources

- `python3 tools/check_i18n.py` → OK; `python3 tools/check_privacy.py` → OK.
- `node tools/site_tests.mjs` → 25/25 (`docs/evidence/auto/results.json`).
- Presentation validator → PASSED.
- My own reading of the kk/ru/en texts against the facts I provided.
