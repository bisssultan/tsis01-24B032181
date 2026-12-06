# Exact initial prompt

- **Tool:** Claude (claude.ai web app, agent mode with file and browser-test tools)
- **Model:** Claude Opus 5.5 (as shown in the app)
- **Date:** 2026-12-06, 16:17 (UTC+5)
- **Attached files:** `Lesson 14 - Software Engineering - TSIS 01.pdf`, `TSIS #01 Submission Guide 1.pdf`,
  `tsis01-template 1.zip`, five screenshots of the MS Teams assignment and the MS Forms submission form.

## Prompt (verbatim, Russian)

> я собираюсь сдавать TSIS по Software Engineering, он весит 8 баллов, мне надо получить 8/8 а иначе у меня будет ритейк, поэтому, добей мне вот пряяммммм полностью 8/8 баллов вот прям чтоб по всем критериям вот прям 100% было, как ты видишь препод разрешает полное использование ИИ, так что давай сияй, помимо тебя я еще другому ИИ буду скидывать это чтоб прям удостоверится
>
> я загрузил тебе скрины, как выглядит, и файлы

## English translation

> I am going to submit the Software Engineering TSIS; it is worth 8 points and I need 8/8,
> otherwise I will have a retake. So finish it completely for 8/8, so that every criterion is
> 100% met. As you can see, the teacher allows full use of AI, so shine. Besides you, I will also
> send this to another AI to double-check.
>
> I uploaded screenshots of how it looks and the files.

## Follow-up the assistant asked before generating code

The assistant asked four questions (major and school, hobbies and achievements, projects and
contacts, what is already done). Only the last one was answered: "Ничего, с нуля" (nothing, from
scratch). The assistant therefore generated the structure with the facts it already knew and left
every unknown personal fact as a `TODO`, which `tools/check_i18n.py` blocks from release.

## First usable output

The first usable version is saved unchanged in [`first_output/`](first_output/)
(commit `800b712`, "Iteration 1"). Its automated test run is in
[`iteration1_test_results.json`](iteration1_test_results.json): 13 of 22 tests passed.
