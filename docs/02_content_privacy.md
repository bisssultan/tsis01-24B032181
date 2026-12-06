# Content, privacy and ethics

## Content inventory (kk, ru, en)

All visible text is stored once per language in `src/assets/js/i18n.js`. Every key exists in
all three languages; `tools/check_i18n.py` fails if a key is missing or still contains `TODO`.

All personal facts below were confirmed by me on 2026-12-06 (recorded in `ai/exchange-04.md`).
Course descriptions are short general summaries of each course's topics, not claims about results.

| Block (`data-section`) | Content | kk | ru | en | Source / owner |
| --- | --- | --- | --- | --- | --- |
| Navigation, buttons, metadata | Menu labels, language buttons, `<title>`, description | ✓ | ✓ | ✓ | Written by me |
| intro | Name (Amir Bissultan), 3rd-year SITE student at KBTU, interests in software engineering and cybersecurity | ✓ | ✓ | ✓ | Me |
| education | KBTU, School of Information Technology and Engineering (SITE), 3rd year; Republican Physics and Mathematics School (РФМШ), Almaty, graduated 2024 | ✓ | ✓ | ✓ | Me |
| subjects ("Selected coursework") | Software Engineering, Databases, Algorithms and Data Structures, Computer Networks, Object-Oriented Programming — presented as selected coursework, not as completed subjects | ✓ | ✓ | ✓ | Me |
| activities | Hobbies: grappling, boxing, programming. Participation: City Hackathon 2026; own startup idea developed in the JasDay Incubator. Own business (see projects) | ✓ | ✓ | ✓ | Me |
| projects | AYON (application for university applicants), automotive multimedia localisation business, this website | ✓ | ✓ | ✓ | Me |
| plans | Expertise in software engineering and cybersecurity; independent IT products; startups | ✓ | ✓ | ✓ | Me |
| contact | Public email, GitHub profile, form labels and validation messages | ✓ | ✓ | ✓ | Me |
| privacy | Privacy statement | ✓ | ✓ | ✓ | Me |
| 404 page | Error title and link home | ✓ | ✓ | ✓ | Me |

### Media and external items

| Item | File | Source | Owner | License |
| --- | --- | --- | --- | --- |
| Avatar monogram | `src/assets/img/avatar.svg` | Drawn as SVG code for this project | Me | Same as the project (see LICENSES.md) |
| Favicon | `src/assets/img/favicon.svg` | Drawn as SVG code for this project | Me | Same as the project |
| Icons | Inline text symbols only | — | — | No third-party icons used |
| Fonts | System font stack | Operating system | OS vendors | Not distributed |

No photographs, certificates or third-party images are used.

## Public / private / omitted

| Personal detail | Classification | Reason |
| --- | --- | --- |
| Full name (Amir Bissultan; Cyrillic Амир Бисұлтан) | Public | Needed to identify the portfolio |
| University (KBTU), school (SITE), year of study | Public | Required content |
| Previous high school (name, city, graduation year 2024) | Public | Required content; no class, teacher or address details |
| Selected coursework | Public | Required content; **grades omitted**; not claimed as completed |
| Hobbies (grappling, boxing, programming) | Public | Required content |
| City Hackathon 2026 participation, JasDay Incubator startup idea | Public | Only the facts I stated; no results, rankings or prizes claimed |
| AYON application | Public | My own project; no download numbers, users or other statistics claimed |
| Automotive multimedia localisation business | Public | My own real project; no client names, car plates, prices, scale or results published |
| Public email amir.bisultan2006@gmail.com | Public | I explicitly authorised it as my professional contact address |
| GitHub profile (bisssultan) | Public | Professional link |
| Student ID number | **Omitted from the website** | Private identifier. Published only where the Submission Guide requires it: `submission.json` (`student_id`) and the required repository name inside the repository URL (`repo_url`, `submission/02_Source.txt`). Not in the website, its domain (planned `amirbissultan.freedev.app`), README, other docs, PDFs or the presentation; redacted in verbatim AI evidence. `tools/check_privacy.py` enforces this allowlist (see AGENTS.md) |
| Phone number, WhatsApp number | Omitted | Private; email is enough |
| Home address, date of birth | Omitted | Private |
| Grades, GPA, transcripts, documents, certificates | Omitted | Forbidden by the brief |
| Photos of me, family, friends or clients | Omitted | Not needed; avoids consent issues |

## Permissions

No information or photographs about other people are published, so no permissions were needed.
The person who helps with manual testing will be named only by first name in `04_testing.md`,
and only with their agreement.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | What could go wrong | Control |
| --- | --- | --- |
| Oversharing | Phone, address, ID or grades leak into the site or Git history | Classification table above; `tools/check_privacy.py` scans `src/` and `docs/` for phone-number and ID patterns before every release; nothing private was ever committed |
| Copyright | Copying text, photos or templates from other sites | All text written by me with AI help, no stock photos, own SVG graphics, no copied templates; sample sites from the lecture used only for inspiration |
| False claims | AI invents achievements, certificates, dates or project results | AI used only facts I provided; unknown facts stayed `TODO` (blocked by the checker) until I supplied them on 2026-12-06; participation is described as participation, not as winning; courses are "selected coursework", not "completed"; no statistics about AYON or the business |
| Bias in generated text | AI output uses inflated, generic or stereotyped wording | I rewrote boastful phrases ("passionate expert") into factual statements; the same structure is used in all three languages so no language version is "better" |
| Account security | Hosting, GitHub or email account takeover; spam to the published email | Hosting and GitHub passwords are never committed, submitted or pasted into AI chats; no API keys exist in the project; 2FA on GitHub and on the published email account is recommended before launch; the address is published as a plain `mailto:` link, accepting some spam risk |

## Contact method

Visitors write to my public contact email (amir.bisultan2006@gmail.com, published with my
explicit permission), use the contact form, which opens their own email client addressed to it,
or use my GitHub profile. No phone number or messenger is shown,
and the form sends nothing to a server.
