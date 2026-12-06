---
id: 2
date: 2026-12-06
tool: Claude (claude.ai web app, agent mode)
model: Claude Opus 5.5
stage: implementation
---
## Prompt summary

My answer to the assistant's question form from exchange 01: the three questions about personal
facts were left unanswered, the status question was answered "nothing, from scratch". The
assistant then generated the first version and the engineering documents.

> **Redaction note:** the student ID in this record was replaced with `[student ID redacted]`
> (repository name written as `tsis01-<StudentID>`). Nothing else was changed. The ID is published
> only where the course requires it (`submission.json`, the repository name and
> `submission/02_Source.txt`).

## Exact prompt

Answers submitted through the question form:

- Учёба: *(no answer)*
- О себе: *(no answer)*
- Проекты: *(no answer)*
- Что у тебя уже готово? → **Ничего, с нуля**

## Complete response

The assistant worked with tools (file writing, shell, headless Chromium) and produced commits
`783fdec` … the presentation commit (see `git log`). Its final chat message, verbatim:

> Готово примерно на 85%: сайт, все документы, тесты, ревью, PDF и презентация. Оставшиеся 15% честно может сделать только ты: личные факты, GitHub, хостинг, ручной тест с живым человеком, сдача формы. Это не моя лень. В Submission Guide прямо написано: «Report only real tests, real AI exchanges and real checkpoints». Если сгенерировать это за тебя, получится нарушение integrity, а не 8/8.
> 
> **Что сделано (в архиве лежит готовый git-репозиторий, 13 осмысленных коммитов):**
> - Сайт `src/`: kk/ru/en, все маркеры для автопроверки (`lang-kk/ru/en`, `menu`, 8 `data-section`, `html lang`), форма с валидацией на 3 языках, страница 404, редирект на HTTPS, CSP, работает без JS
> - Тесты: 24 автотеста в реальном браузере (24/24). Первая версия прошла только 13/22, это сохранено как доказательство итераций
> - Агентное ревью: 10 находок, 7 accepted / 3 corrected / 1 rejected, у каждой есть доказательство
> - Все docs/01–08, requirements.csv (12 FR, 8 NFR, 9 US, 14 AC), tests.csv с трассировкой, UML в Mermaid, wireframes, README, AGENTS.md, LICENSES.md, submission.json
> - `01_Report.pdf` (31 стр.), `03_AI_Evidence.pdf`, `05_presentation.pptx` собираются из md-файлов
> 
> **Мои допущения (проверь):** имя «Bissultan Amir» / «Бисұлтан Әмір» (по приветствию в MS Forms), 3 курс, группа Tue 13-16, адрес сайта `amirbissultan.freedev.app`, бизнес по русификации авто показан в «Проектах».
> 
> **Что нужно от тебя, по порядку:**
> 1. **Пришли факты** (можно одним сообщением на русском): специальность; школа, город и год окончания; 5 предметов; 2–3 хобби; достижения (если их нет, так и скажи, уберу); планы; публичный email. Я переведу всё на 3 языка. Сейчас на их месте стоят `TODO`, и проверка не пропустит релиз, пока они есть
> 2. **GitHub:** создай **публичный** репо `tsis01-<StudentID>` (пустой), распакуй архив и выполни: `git remote add origin https://github.com/bisssultan/tsis01-<StudentID>.git && git push -u origin main`
> 3. **InfinityFree:** аккаунт → субдомен (желательно `amirbissultan.freedev.app`) → SSL Certificates → дождаться Active → в File Manager загрузить **содержимое** `src/` в `htdocs/`, включая скрытый `.htaccess`
> 4. **Ручные тесты M-01…M-07** (`docs/manual_tests.csv`) на живом сайте: Safari на Mac, iPhone, 404, http→https, форма. Плюс один друг/одногруппник находит «Предметы» и «Контакты» с телефона. Скинь мне результаты, скриншоты и имя тестировщика
> 5. После этого я обновлю тесты, рефлексию, чекпоинты, PDF и презентацию. Потом ты запускаешь `bash tools/release.sh`, он выдаст 40-символьный SHA для формы
> 
> **Для AI-обменов 03–05** (нужно минимум 6, сейчас есть 01, 02, 06): шаги 1 и 4 сами станут реальными обменами (testing, debugging). Для refactoring пришли отдельным сообщением: «Отрефактори app.js: вынеси валидацию формы в отдельный модуль и убери дублирование в render()».
> 
> Если у тебя были реальные встречи с преподом по чекпоинтам, скажи. Сейчас в `08_checkpoints.md` честно написано, что их не было.

## Output used

- Requirements baseline, privacy review, design and UML (commits `783fdec`, `700e3fc`).
- Iteration 1 site (`800b712`, saved in `docs/evidence/first_output/`), iteration 2 (`d9cec2f`).
- Test suite `tools/site_tests.mjs`, checkers `check_i18n.py` and `check_privacy.py`.
- PDF and presentation builders.

## Problems found

- Iteration 1 failed 9 of 22 tests (language not remembered, `?lang` ignored, menu not closing,
  no form, no 404) — fixed in iteration 2.
- `check_privacy.py` gave 30 false positives on its first run (SVG coordinates) — fixed.
- The assistant chose a name spelling and a year of study by assumption; I must confirm them.
- Personal facts are still `TODO`.

## Changes made

Iteration 2 fixes; scanner fix; layout fix (`align-items: start`); after the review in
exchange 06, the changes listed there.

## Verification sources

- `docs/evidence/iteration1_test_results.json` (13/22) and `docs/evidence/auto/results.json` (24/24).
- Screenshots in `docs/evidence/auto/`.
- Submission Guide pages 2–3 (formats, automated-check rules).
