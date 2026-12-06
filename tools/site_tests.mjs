// Automated browser tests for the site (Playwright + Chromium).
// Usage:  node tools/site_tests.mjs [baseUrl] [outDir]
//   baseUrl defaults to http://127.0.0.1:8080/ (run `python3 -m http.server 8080 -d src` first)
//   Works against the deployed site too:  node tools/site_tests.mjs https://<site>/
// Writes <outDir>/results.json and screenshots; exit code 1 if any test fails.
import { chromium, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = (process.argv[2] || "http://127.0.0.1:8080/").replace(/\/?$/, "/");
const OUT = process.argv[3] || "docs/evidence/auto";
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const today = new Date().toISOString().slice(0, 10);
async function test(id, ac, category, steps, expected, fn) {
  let actual, ok;
  try { actual = await fn(); ok = true; }
  catch (e) { actual = String(e.message || e).split("\n")[0]; ok = false; }
  results.push({ test_id: id, ac_id: ac, category, steps, expected, actual, result: ok ? "PASS" : "FAIL", date: today });
  console.log(`${ok ? "PASS" : "FAIL"}  ${id}  ${actual}`);
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }

const browser = await chromium.launch();
const consoleErrors = [];
async function newPage(opts = {}) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => consoleErrors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
  return page;
}
const desktop = { viewport: { width: 1280, height: 900 } };
const mobile = { ...devices["iPhone 13"], viewport: { width: 375, height: 740 } };
const SAMPLE = { kk: "Білім", ru: "Образование", en: "Education" };

// ---------- language ----------
for (const [i, lang] of [["01", "kk"], ["02", "ru"], ["03", "en"]]) {
  await test(`T-${i}`, "AC-01", "language", `Open home, click ${lang.toUpperCase()}`,
    `html lang=${lang}; headings and title in ${lang}`, async () => {
      const p = await newPage(desktop);
      await p.goto(BASE);
      if (lang === "en") await p.click("[data-testid=lang-ru]");
      await p.click(`[data-testid=lang-${lang}]`);
      const htmlLang = await p.getAttribute("html", "lang");
      const h2 = await p.textContent("#education-title");
      const title = await p.title();
      await p.screenshot({ path: path.join(OUT, `t${i}_${lang}.png`) });
      assert(htmlLang === lang, `html lang is ${htmlLang}`);
      assert(h2.trim() === SAMPLE[lang], `education heading is "${h2}"`);
      return `html lang=${htmlLang}; heading "${h2.trim()}"; title "${title}"`;
    });
}

await test("T-04", "AC-02", "language", "Select RU, reload page", "Site still in Russian after reload", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE);
  await p.click("[data-testid=lang-ru]");
  await p.goto(BASE);
  const htmlLang = await p.getAttribute("html", "lang");
  assert(htmlLang === "ru", `after reload html lang=${htmlLang}`);
  return `after reload html lang=${htmlLang}`;
});

await test("T-05", "AC-02", "language", "Open ?lang=kk link", "Kazakh version and KK button pressed", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE + "?lang=kk");
  const htmlLang = await p.getAttribute("html", "lang");
  const pressed = await p.getAttribute("[data-testid=lang-kk]", "aria-pressed");
  assert(htmlLang === "kk" && pressed === "true", `lang=${htmlLang}, pressed=${pressed}`);
  return `html lang=kk, KK aria-pressed=true`;
});

// ---------- content ----------
await test("T-06", "AC-03", "content", "In each language open Education", "KBTU, major and high school shown", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE);
  const out = [];
  for (const lang of ["kk", "ru", "en"]) {
    await p.click(`[data-testid=lang-${lang}]`);
    const txt = await p.textContent("[data-section=education]");
    assert(/KBTU|КБТУ|ҚБТУ/.test(txt), `${lang}: no KBTU`);
    const dds = await p.$$eval("[data-section=education] dd", (n) => n.map((x) => x.innerText.trim()));
    assert(dds.length === 2 && dds.every((d) => d.length > 10), `${lang}: education entries incomplete`);
    out.push(lang);
  }
  return `KBTU + major + school present in ${out.join(", ")}`;
});

await test("T-07", "AC-04", "navigation", "Desktop: click Subjects in navigation", "Subjects section in view, >=5 subjects with descriptions", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE);
  await p.click("nav a[href='#subjects']");
  await p.waitForTimeout(800);
  const inView = await p.$eval("#subjects", (el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; });
  const items = await p.$$eval("[data-section=subjects] li", (n) => n.map((li) => [li.querySelector("strong")?.textContent, li.querySelector("span")?.textContent]));
  assert(inView, "section not in viewport");
  assert(items.length >= 5 && items.every(([a, b]) => a && b), `only ${items.length} complete subjects`);
  await p.screenshot({ path: path.join(OUT, "t07_subjects.png") });
  return `in view; ${items.length} subjects with descriptions`;
});

await test("T-08", "AC-05", "content", "Read Activities in each language", "Hobbies, achievements, extracurricular lists not empty", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE);
  for (const lang of ["kk", "ru", "en"]) {
    await p.click(`[data-testid=lang-${lang}]`);
    const counts = await p.$$eval("[data-section=activities] ul", (n) => n.map((u) => u.children.length));
    assert(counts.length === 3 && counts.every((c) => c > 0), `${lang}: list sizes ${counts}`);
  }
  return "3 non-empty lists in kk, ru, en";
});

// ---------- responsive ----------
await test("T-09", "AC-06", "responsive", "375 px viewport, load page in kk, ru, en", "No horizontal scrolling", async () => {
  const p = await newPage(mobile);
  await p.goto(BASE);
  const res = [];
  for (const lang of ["kk", "ru", "en"]) {
    await p.click(`[data-testid=lang-${lang}]`);
    const [sw, cw] = await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    await p.screenshot({ path: path.join(OUT, `t09_mobile_${lang}.png`), fullPage: true });
    assert(sw <= cw, `${lang}: scrollWidth ${sw} > ${cw}`);
    res.push(`${lang} ${sw}<=${cw}`);
  }
  return res.join("; ");
});

await test("T-10", "AC-07", "responsive", "375 px: tap menu, then tap Contact", "Links shown; menu closes after tap", async () => {
  const p = await newPage(mobile);
  await p.goto(BASE);
  const navLink = p.locator("nav a[href='#contact']");
  assert(!(await navLink.isVisible()), "links visible before opening menu");
  await p.click("[data-testid=menu]");
  assert(await navLink.isVisible(), "links not visible after tapping menu");
  await p.screenshot({ path: path.join(OUT, "t10_menu_open.png") });
  await navLink.click();
  await p.waitForTimeout(400);
  const expanded = await p.getAttribute("[data-testid=menu]", "aria-expanded");
  assert(!(await navLink.isVisible()) && expanded === "false", `menu still open (aria-expanded=${expanded})`);
  return "menu opened, link tapped, menu closed";
});

// ---------- form ----------
await test("T-11", "AC-08", "forms", "Kazakh: submit empty contact form, then invalid email", "Kazakh validation messages, nothing sent", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE + "?lang=kk");
  const form = p.locator("form#contact-form");
  assert(await form.count() === 1, "contact form not found");
  await p.click("#contact-form button[type=submit]");
  const errs = await p.$$eval("#contact-form .error", (n) => n.map((x) => x.textContent.trim()).filter(Boolean));
  assert(errs.length === 3, `${errs.length} messages shown`);
  assert(errs[0].includes("Атыңызды"), `not Kazakh: ${errs[0]}`);
  await p.fill("#cf-name", "Test");
  await p.fill("#cf-email", "not-an-email");
  await p.fill("#cf-message", "Сәлем, бұл тест хабарламасы.");
  await p.click("#contact-form button[type=submit]");
  const errs2 = await p.$$eval("#contact-form .error", (n) => n.map((x) => x.textContent.trim()).filter(Boolean));
  const invalid = await p.getAttribute("#cf-email", "aria-invalid");
  await p.screenshot({ path: path.join(OUT, "t11_form_errors_kk.png") });
  assert(errs2.length === 1 && invalid === "true", `after fix: ${errs2.length} errors, aria-invalid=${invalid}`);
  return `3 Kazakh messages, then 1 email error with aria-invalid=true`;
});

await test("T-12", "AC-09", "forms", "Fill valid name, email, message and submit", "mailto link with prefilled subject and body", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE + "?lang=en");
  await p.fill("#cf-name", "Aru");
  await p.fill("#cf-email", "aru@example.com");
  await p.fill("#cf-message", "Hello! Testing the contact form.");
  await p.click("#contact-form button[type=submit]");
  const href = await p.getAttribute("#cf-fallback", "href");
  const status = await p.textContent("#cf-status");
  assert(href && href.startsWith("mailto:") && href.includes("subject=") && href.includes("Testing"), `href=${href}`);
  return `status "${status.trim().slice(0, 40)}…"; ${href.slice(0, 60)}…`;
});

// ---------- accessibility ----------
await test("T-13", "AC-10", "accessibility", "Load page, press Tab once", "Visible Skip to content link focused", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE);
  await p.keyboard.press("Tab");
  const info = await p.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); return { cls: a.className, top: r.top, text: a.textContent }; });
  assert(info.cls.includes("skip-link") && info.top >= 0, `focused ${info.cls} at ${info.top}`);
  await p.keyboard.press("Enter");
  const focusedId = await p.evaluate(() => document.activeElement.id);
  return `skip link "${info.text}" visible; Enter moves focus to #${focusedId}`;
});

await test("T-14", "AC-11", "accessibility", "Check alt of every image in kk, ru, en and on 404", "Every content image has non-empty alt", async () => {
  const p = await newPage(desktop);
  let n = 0;
  for (const url of [BASE + "?lang=kk", BASE + "?lang=ru", BASE + "?lang=en", BASE + "404.html"]) {
    await p.goto(url);
    const imgs = await p.$$eval("img", (n) => n.map((i) => ({ alt: i.getAttribute("alt"), hidden: i.getAttribute("aria-hidden") })));
    for (const i of imgs) assert(i.alt !== null && (i.alt.trim() || i.hidden === "true"), `image without alt on ${url}`);
    n += imgs.length;
  }
  return `${n} images checked; all have alt (decorative ones alt="" + aria-hidden)`;
});

await test("T-15", "AC-12", "privacy", "Read Privacy section in each language", "Three paragraphs: no cookies/analytics, localStorage, data not published", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE);
  for (const lang of ["kk", "ru", "en"]) {
    await p.click(`[data-testid=lang-${lang}]`);
    const ps = await p.$$eval("[data-section=privacy] p", (n) => n.map((x) => x.textContent.trim()));
    assert(ps.length === 3 && ps.every((x) => x.length > 30) && /cookie/i.test(ps[0]), `${lang}: ${ps.length} paragraphs`);
  }
  return "complete in kk, ru, en";
});

await test("T-16", "AC-13", "error-handling", "Open 404.html, switch to RU, follow link home", "Translated 404 with working link home", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE + "404.html");
  await p.click("[data-testid=lang-ru]");
  const h1 = await p.textContent("h1");
  assert(h1.includes("404") && /не найдена/.test(h1), `h1=${h1}`);
  await p.click("a.btn");
  await p.waitForLoadState();
  const lang = await p.getAttribute("html", "lang");
  const isHome = await p.locator("[data-section=intro]").count();
  assert(isHome === 1 && lang === "ru", `home=${isHome} lang=${lang}`);
  return `"${h1.trim()}"; link opens home in ru`;
});

await test("T-17", "AC-14", "links", "Inspect every external link", "https, target=_blank, rel contains noopener", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE);
  const links = await p.$$eval("a[href^='http']", (n) => n.map((a) => ({ href: a.href, t: a.target, rel: a.rel })));
  for (const l of links) assert(l.href.startsWith("https://") && l.t === "_blank" && l.rel.includes("noopener"), `bad link ${l.href}`);
  const anchors = await p.$$eval("a[href^='#']", (n) => n.map((a) => a.getAttribute("href")));
  for (const a of anchors) assert(await p.locator(a).count() === 1, `anchor ${a} has no target`);
  return `${links.length} external links OK; ${anchors.length} internal anchors resolve`;
});

await test("T-18", "", "accessibility", "Check head of index and 404", "charset utf-8, viewport meta, meaningful title, one h1", async () => {
  const p = await newPage(desktop);
  for (const url of [BASE, BASE + "404.html"]) {
    await p.goto(url);
    const ok = await p.evaluate(() => !!document.querySelector("meta[charset='utf-8' i]") && !!document.querySelector("meta[name=viewport]") && document.title.length > 10 && document.querySelectorAll("h1").length === 1);
    assert(ok, `head check failed on ${url}`);
  }
  return "both pages OK";
});

await test("T-19", "", "keyboard", "375 px: open menu with keyboard, press Escape", "Menu closes and focus returns to menu button", async () => {
  const p = await newPage(mobile);
  await p.goto(BASE);
  await p.focus("[data-testid=menu]");
  await p.keyboard.press("Enter");
  await p.keyboard.press("Escape");
  const exp = await p.getAttribute("[data-testid=menu]", "aria-expanded");
  const focused = await p.evaluate(() => document.activeElement.dataset.testid);
  assert(exp === "false" && focused === "menu", `aria-expanded=${exp}, focus=${focused}`);
  return "closed, focus on menu button";
});

await test("T-20", "", "error-handling", "Block localStorage (throws) and load page", "Page works; language buttons still switch", async () => {
  const ctx = await browser.newContext(desktop);
  await ctx.addInitScript(() => { Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } }); });
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(BASE);
  await p.click("[data-testid=lang-kk]");
  const lang = await p.getAttribute("html", "lang");
  assert(errors.length === 0 && lang === "kk", `errors=${errors.join(";")} lang=${lang}`);
  return "no JS errors, switched to kk";
});

await test("T-21", "", "error-handling", "Load all pages and interact; collect console errors", "No JavaScript errors in console", async () => {
  assert(consoleErrors.length === 0, consoleErrors.slice(0, 2).join(" | "));
  return "0 console errors during the whole run";
});

await test("T-22", "", "performance", "Load home page, sum transferred bytes", "Total < 300 KB, no third-party requests", async () => {
  const p = await newPage(desktop);
  const reqs = [];
  p.on("response", async (r) => { try { reqs.push({ url: r.url(), size: (await r.body()).length }); } catch { } });
  await p.goto(BASE, { waitUntil: "networkidle" });
  const total = reqs.reduce((s, r) => s + r.size, 0);
  const host = new URL(BASE).host;
  const third = reqs.filter((r) => new URL(r.url).host !== host);
  assert(total < 300 * 1024 && third.length === 0, `total ${total} B, third-party ${third.length}`);
  return `${reqs.length} requests, ${(total / 1024).toFixed(1)} KB, 0 third-party`;
});

await test("T-23", "", "error-handling", "375 px with JavaScript disabled", "Navigation visible, contact form hidden (nothing can leak into the URL), English text readable", async () => {
  const p = await newPage({ ...mobile, javaScriptEnabled: false });
  await p.goto(BASE);
  const navVisible = await p.locator("nav a[href='#contact']").isVisible();
  const formHidden = !(await p.locator("#contact-form").isVisible());
  const h1 = await p.textContent("h1");
  assert(navVisible && formHidden && h1.length > 5, `nav=${navVisible} formHidden=${formHidden}`);
  return `nav visible, form hidden, h1 "${h1.trim()}"`;
});

await test("T-24", "AC-10", "accessibility", "Tab to the language buttons and check focus outline colour", "Focus outline uses the dark accent (contrast >= 3:1)", async () => {
  const p = await newPage(desktop);
  await p.goto(BASE);
  await p.focus("[data-testid=lang-ru]");
  await p.keyboard.press("Shift+Tab"); await p.keyboard.press("Tab");
  const color = await p.evaluate(() => getComputedStyle(document.activeElement).outlineColor);
  assert(color === "rgb(14, 79, 76)", `outline ${color}`);
  return `outline ${color} (9.4:1 on white)`;
});

await test("T-25", "", "responsive", "Widths 1121, 1280, 1920 px in kk, ru, en: measure header height", "Header stays one row (no wrapped navigation)", async () => {
  const out = [];
  for (const w of [1121, 1280, 1920]) {
    const p = await newPage({ viewport: { width: w, height: 800 } });
    await p.goto(BASE);
    for (const lang of ["kk", "ru", "en"]) {
      await p.click(`[data-testid=lang-${lang}]`);
      const h = await p.$eval(".site-header", (e) => e.getBoundingClientRect().height);
      assert(h <= 72, `${w}px ${lang}: header ${h}px`);
    }
    out.push(`${w}px OK`);
  }
  return out.join("; ");
});

await browser.close();
fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify({ base: BASE, results }, null, 2));
const failed = results.filter((r) => r.result === "FAIL").length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
