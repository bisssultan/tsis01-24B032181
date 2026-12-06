# Design

## Sitemap and wireframes

| Artifact | Editable source | Rendered |
| --- | --- | --- |
| Sitemap | [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd) | `diagrams/sitemap.svg` |
| Desktop wireframe (1280 px) | [`diagrams/wireframe_desktop.svg`](diagrams/wireframe_desktop.svg) (hand-written SVG) | same file |
| Mobile wireframe (375 px) | [`diagrams/wireframe_mobile.svg`](diagrams/wireframe_mobile.svg) (hand-written SVG) | same file |

The site is one main page with eight anchored sections and a separate 404 page. On desktop the
sections are arranged in a two-column grid; on mobile they are stacked in one column and the
navigation collapses into a menu button. The language buttons stay visible in the header at
every width so a visitor never has to open the menu to change language.

## UML diagrams

| Diagram | Type | Source |
| --- | --- | --- |
| Use cases of visitor, teacher and owner | Use-case (Mermaid flowchart notation) | [`diagrams/use_case.mmd`](diagrams/use_case.mmd) |
| Switching the language | **Sequence** | [`diagrams/sequence_language_switch.mmd`](diagrams/sequence_language_switch.mmd) |
| Files and their dependencies | **Component** | [`diagrams/components.mmd`](diagrams/components.mmd) |

SVG renders were produced with `mmdc` (Mermaid CLI) from the `.mmd` sources.

## Architecture and page structure

Static client-side site, no build step, no server code:

```
src/
  .htaccess              HTTPS redirect, custom 404, security headers, UTF-8
  index.html             semantic page: header/nav, main with 8 <section data-section>, footer
  404.html               translated "not found" page
  assets/css/style.css   all presentation (CSS custom properties, grid, media queries)
  assets/js/i18n.js      I18N dictionary: { kk: {...}, ru: {...}, en: {...} }
  assets/js/app.js       behaviour: language switching, mobile menu, form validation
  assets/img/*.svg       avatar monogram and favicon (own work)
```

- **Content vs presentation:** markup carries structure and `data-i18n` keys; all words live in
  `i18n.js`; all styling lives in `style.css`; behaviour lives in `app.js`.
- The HTML contains the English headings and main texts as a fallback. If JavaScript fails to
  load, `<html class="no-js">` stays, the navigation is shown as a normal list, and the contact
  form stays hidden so nothing can be submitted into a URL (graceful degradation).
- A `<meta http-equiv="Content-Security-Policy">` in both pages repeats the policy from
  `.htaccess`, in case the free host does not send headers.

## Navigation

- Header navigation with anchor links to the eight sections (`#intro` … `#privacy`), so every
  section is one click away (NFR-02).
- Below 1120 px the links collapse behind a menu button (`data-testid="menu"`,
  `aria-expanded`, `aria-controls`); choosing a link or pressing Escape closes the menu.
- A "Skip to content" link is the first focusable element (NFR-03).
- The 404 page links back to `/` in the current language.

## Language switching

1. On load `app.js` chooses the language in this order: `?lang=` URL parameter → value saved in
   `localStorage` → browser language if it is `kk` or `ru` → otherwise `en`.
2. It replaces the text of every element with `data-i18n="key"`, and attributes listed in
   `data-i18n-attr` (e.g. `placeholder`, `aria-label`, `alt`).
3. It sets `<html lang>` to `kk`, `ru` or `en`, updates `<title>` and the meta description,
   and sets `aria-pressed="true"` on the active button.
4. It saves the choice in `localStorage` (wrapped in `try/catch` in case storage is blocked)
   and updates the URL with `?lang=` via `history.replaceState`, so a shared link keeps the
   language.

Buttons: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"` on every page.

## Storage

- No server storage, database or cookies.
- `localStorage["lang"]` keeps only the selected language code.
- The contact form does not store or send data itself; it opens a `mailto:` link in the visitor's
  own email client.
- Source of truth for the code is the GitHub repository; the hosted copy in InfinityFree
  `htdocs` is a deployment of `src/`.

## Design decisions and trade-offs

### DD-01 Single page with anchors instead of several HTML pages

- **Chosen:** one `index.html` with eight sections.
- **Why:** one place to switch language, no duplicated header/footer, simplest navigation,
  fewer files to upload to InfinityFree.
- **Trade-off:** the page is longer, and individual sections do not have their own `<title>`.
  Accepted because the content is short and anchors (`#education`) still allow deep links.

### DD-02 Client-side dictionary (JavaScript) instead of three static copies of the page

- **Chosen:** one HTML file plus `i18n.js` with three dictionaries.
- **Why:** structure and terminology stay identical across languages; adding a language means
  adding one object; the checker can compare keys automatically.
- **Trade-off:** search engines and no-JS visitors see only the English fallback; text flashes
  briefly before JS replaces it. Accepted for a personal portfolio; three static copies
  (`/kk/`, `/ru/`, `/en/`) would fix SEO but triple the maintenance.

### DD-03 `mailto:` contact form instead of a PHP mail form

- **Chosen:** validate in the browser, then open the visitor's email client.
- **Why:** InfinityFree free hosting blocks outgoing PHP mail; no server code means no
  injection, spam relay or data-storage risk.
- **Trade-off:** visitors without a configured email client cannot send from the form; the email
  address is also shown as a plain link as a fallback.

### DD-04 No CSS framework, no web fonts

- **Chosen:** hand-written CSS with custom properties and the system font stack.
- **Why:** no third-party requests (better privacy and CSP), page well under 300 KB (NFR-06),
  every rule is explainable.
- **Trade-off:** more CSS written by hand than with Bootstrap or Tailwind.

## Reused components

No third-party code, fonts, icons or images are reused. Tools used to produce, but not shipped
with, the site (Mermaid CLI, Playwright, Python) are listed in [`../LICENSES.md`](../LICENSES.md).
