# Content, privacy and ethics

## Content inventory (kk, ru, en)

All visible text is stored once per language in `src/assets/js/i18n.js`. Every key exists in
all three languages; `tools/check_i18n.py` fails if a key is missing or still contains `TODO`.

| Block (`data-section`) | Content | kk | ru | en | Source / owner |
| --- | --- | --- | --- | --- | --- |
| Navigation, buttons, metadata | Menu labels, language buttons, `<title>`, description | ✓ | ✓ | ✓ | Written by me |
| intro | Name, one-paragraph introduction | ✓ | ✓ | ✓ | Me |
| education | KBTU, major, high school | ✓ | ✓ | ✓ | Me |
| subjects | Completed subjects with descriptions | ✓ | ✓ | ✓ | Me (from my course list) |
| activities | Hobbies, achievements, extracurricular | ✓ | ✓ | ✓ | Me |
| projects | This website, my car-multimedia localisation work | ✓ | ✓ | ✓ | Me |
| plans | Study and career plans | ✓ | ✓ | ✓ | Me |
| contact | Form labels, validation messages, links | ✓ | ✓ | ✓ | Me |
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
| Full name | Public | Needed to identify the portfolio |
| University (KBTU), major, year of study | Public | Required content |
| Previous high school (name and city) | Public | Required content; no class or address details |
| Completed subjects | Public | Required content; **grades omitted** |
| Hobbies, achievements, activities | Public | Required content, only facts I can confirm |
| GitHub profile | Public | Professional link |
| Contact email | Public | Only an address I created for public contact |
| Car-multimedia localisation work | Public | My own public activity; no client names or car numbers |
| Student ID number | Omitted from the site | Private identifier (appears only in the repo name, as the course requires) |
| Phone number, WhatsApp number | Omitted | Private; not needed because email exists |
| Home address, date of birth | Omitted | Private |
| Grades, GPA, transcripts, documents | Omitted | Forbidden by the brief |
| Photos of me, family, friends or clients | Omitted | Not needed; avoids consent issues |

## Permissions

No information or photographs about other people are published, so no permissions were needed.
The person who helped with manual testing is named only by first name in `04_testing.md`, with
their agreement.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | What could go wrong | Control |
| --- | --- | --- |
| Oversharing | Phone, address, ID or grades leak into the site or Git history | Classification table above; `tools/check_privacy.py` scans `src/` and `docs/` for phone-number and ID patterns before every release; nothing private was ever committed |
| Copyright | Copying text, photos or templates from other sites | All text written by me with AI help, no stock photos, own SVG graphics, no copied templates; sample sites from the lecture used only for inspiration |
| False claims | AI invents achievements, certificates or skills | AI was told to use only facts I provided; every claim reviewed by me; unknown facts were left as `TODO` and blocked by the checker until I filled them in |
| Bias in generated text | AI output uses inflated, generic or stereotyped wording | I rewrote boastful phrases ("passionate expert") into factual statements; the same structure is used in all three languages so no language version is "better" |
| Account security | Hosting, GitHub or email account takeover | Unique passwords and 2FA on GitHub and email; hosting password never committed or submitted; no API keys in the project |

## Contact method

Visitors use the contact form, which opens their own email client addressed to my public
contact email, or they use my GitHub profile. No phone number or messenger is shown,
and the form sends nothing to a server.
