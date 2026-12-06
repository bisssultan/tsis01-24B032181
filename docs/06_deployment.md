# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Purpose | URL | HTTPS |
| --- | --- | --- | --- |
| InfinityFree (free plan, free subdomain) | Hosts `src/` in `htdocs/` | https://amirbissultan.freedev.app | Free SSL certificate issued in the InfinityFree control panel |
| GitHub | Public source repository and release tag | URL recorded in `submission.json` (`repo_url`) | Yes |

No domain or hosting was bought.

## Public URL

https://amirbissultan.freedev.app

## Release tag

`v1.0` — full commit SHA is printed by `git rev-parse v1.0` and entered in the submission form.

## Launch date

_Not launched yet._

## Deployment steps

**Status: not yet deployed.** These are the planned steps; this section will be updated with
what actually happened, the real subdomain and the real screenshots after deployment.

1. Created an InfinityFree account and a hosting account with the free subdomain (planned: `amirbissultan.freedev.app`; deliberately without the student ID).
2. Control panel → **SSL Certificates** → requested the free certificate for the subdomain and
   waited until its status was *Active*.
3. Online File Manager → opened `htdocs/`, deleted the default `index2.html`, uploaded the
   **contents** of `src/` (`index.html`, `404.html`, `.htaccess`, `assets/`).
4. Opened the site over `https://` and over `http://` to confirm the redirect.
5. Ran the browser test suite against the public URL and the manual tests M-01 … M-06.

## Screenshots

Planned evidence files (none exist yet):

| What | File |
| --- | --- |
| Desktop, Kazakh | `evidence/deploy_kk_desktop.png` |
| iPhone, Safari | `evidence/deploy_iphone.png` |
| macOS Safari | `evidence/deploy_safari_mac.png` |
| 404 page on hosting | `evidence/deploy_404.png` |
| HTTPS padlock / redirect | `evidence/deploy_https.png` |
| Contact form opens mail app | `evidence/deploy_form.png` |

## Checks on hosted site

| Check | Test | Result |
| --- | --- | --- |
| All three languages, Kazakh letters render | TL-01…TL-03, M-01 | see tests.csv |
| Navigation and every section | TL-07, TL-17 | see tests.csv |
| Assets load, no console errors, no third-party requests | TL-21, TL-22 | see tests.csv |
| Mobile layout 375 px | TL-09, M-02 | see tests.csv |
| Form | TL-11, TL-12, M-06 | see tests.csv |
| 404 page and HTTPS redirect | M-04, M-05 | see tests.csv |

## Hosting limitations

- InfinityFree shows a short JavaScript browser check on the first visit; plain command-line
  clients (curl, link checkers) receive that check page instead of the site, so hosted checks
  are done in a real browser.
- Free plan: no outgoing PHP mail (hence the `mailto:` form), limited CPU/entry processes, and
  possible short outages; there is no uptime guarantee.
- A new SSL certificate can take some time to become active after the subdomain is created.
- `mod_headers` support may vary; if a header from `.htaccess` is missing on the hosted site,
  the page still works but that header is not sent.
