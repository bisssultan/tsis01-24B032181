---
id: 5
date: 2026-12-06
tool: Claude (claude.ai web app, agent mode)
model: Claude Opus 5.5
stage: debugging
---
## Prompt summary

I found a contradiction: AGENTS.md forbade ID numbers anywhere in the repository, while the
Submission Guide requires `student_id` in the committed `submission.json`. I asked to allow the
ID only there, keep it out of the website, keep the JSON format, update AGENTS.md, and prove the
exception with the privacy checker.

> **Redaction note:** the student ID in this record was replaced with `[student ID redacted]`
> (repository name written as `tsis01-<StudentID>`). Nothing else was changed. The ID is published
> only where the course requires it (`submission.json`, the repository name and
> `submission/02_Source.txt`).

## Exact prompt

> I noticed a contradiction between AGENTS.md and the official TSIS Submission Guide.
> AGENTS.md currently prohibits Student IDs anywhere in the repository, but the official Submission Guide explicitly requires student_id in submission.json and requires this file to be committed to the public repository.
> Please resolve this contradiction:
>
> 1. Allow Student ID exclusively in the required submission.json field.
> 2. Keep Student ID completely out of the public website, HTML, CSS, JavaScript, public images and unnecessary documentation.
> 3. Preserve the required submission.json format.
> 4. Update AGENTS.md accordingly.
> 5. Run the privacy checker and confirm that the exception is handled correctly.
>
> Do not create the v1.0 release.

## Complete response

The assistant searched the repository for the ID, changed files, rewrote the ID rule in
`tools/check_privacy.py`, rebuilt the PDFs and the presentation, and ran positive and negative
checks. Its final chat message, verbatim (ID redacted):

> Противоречие устранено. Релиз v1.0 не создавался.
>
> **Правило теперь такое (AGENTS.md, раздел «Student ID exception»).** ID разрешён только там, где этого требует гайд:
> 1. `submission.json` → `"student_id"`.
> 2. Обязательное имя репозитория `tsis01-<StudentID>`, и только внутри URL репозитория: `submission.json` → `"repo_url"` и `submission/02_Source.txt` → `Repository:`. Это неизбежно: гайд требует и такое имя, и эту ссылку.
> 3. `docs/evidence/first_output/` — побайтовый снимок первого вывода ИИ со ссылкой на тот же репозиторий. Если его менять, это будет подделка доказательства.
>
> Везде остальное запрещено: `src/` (HTML, CSS, JS, картинки), домен сайта, README, документы, PDF, презентация.
>
> **Что ещё нашёл и исправил**
> - **Запланированный адрес сайта `<StudentID>.freedev.app` сам содержал ID**, то есть ID оказался бы в публичном домене. Поменял план на `amirbissultan.freedev.app`. Если это имя занято на InfinityFree, бери любое без ID и скажи мне.
> - ID был на обложке `01_Report.pdf`, в README (ссылка на репозиторий), в имени `package.json` и в презентации. Всё убрано.
> - В дословных AI-обменах (02, 03, 04) ID заменён на `[student ID redacted]`, в каждом файле есть видимая пометка о редактировании. Больше там ничего не менялось.
> - Формат `submission.json` сохранён: ключи и их порядок совпадают с шаблоном.
>
> **Проверки (реально выполнены)**
> - `check_privacy.py`: OK. Теперь он сканирует ещё и текст внутри PDF и PPTX. Первый прогон честно упал на 16 находках в старых PDF и pptx, после пересборки — OK.
> - Негативные тесты на копии репозитория: подложил ID в 10 запрещённых мест (HTML, URL репо на сайте, JS в нижнем регистре, CSS, SVG, README, другое поле `submission.json`, лишняя строка в `02_Source.txt`, строка `repo_url` вне самого URL, docs). **Все 10 пойманы**, а неизменённый репозиторий проходит.
> - Мой собственный тестовый стенд в первый раз сломался: `git checkout` откатывал незакоммиченный новый чекер. Я заметил это по старому формату сообщений и перезапустил тесты на свежих копиях.
> - `check_i18n.py`: OK. Автотесты: 25/25.
>
> Этот обмен записан как exchange-05 (stage: debugging), с редактированием ID.
>
> **Дальше**: при создании субдомена на InfinityFree выбирай имя **без** ID. Остальные шаги прежние: GitHub push → хостинг → ручные тесты → обмен по refactoring → потом я обновлю документы, и только после этого `release.sh`.

## Output used

The allowlist in AGENTS.md and `tools/check_privacy.py`, the new subdomain plan, the removals and
redactions.

## Problems found

- The planned subdomain contained the student ID (I had not noticed this).
- The first negative-test harness was invalid because `git checkout` restored the old checker;
  detected from the old message format and re-run on fresh copies.
- Full exclusivity to the `student_id` field is impossible: the guide also requires the repository
  name `tsis01-<StudentID>` and its URL. These are the only additional allowed places.

## Changes made

AGENTS.md (Student ID exception), `tools/check_privacy.py` (allowlist + PDF/PPTX scanning),
README, `package.json`, `docs/02_content_privacy.md`, `docs/04_testing.md` (D-11),
`docs/06_deployment.md`, `tools/build_reports.py` (no ID on the cover), redactions in
`ai/exchange-02..05.md`, rebuilt `submission/*.pdf` and `05_presentation.pptx`.

## Verification sources

- `python3 tools/check_privacy.py` → OK; 10 negative cases on copies of the repository → all detected.
- `submission.json` keys compared with the course template → identical order.
- `python3 tools/check_i18n.py` → OK; `node tools/site_tests.mjs` → 25/25.
- TSIS #01 Submission Guide, pages 1–2 (repository name, `submission.json`, `02_Source.txt`).
