const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/a4c119fc-b62c-4850-810e-6b7470f8ceca_b08662e9-102f-4e9c-9d5d-6ef18a6ea84e/pptx/scripts/apply_theme.js");
const THEME = { name: "TSIS Teal", headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: "1D2422", lt1: "FFFFFF", dk2: "0E4F4C", lt2: "EEF5F3", accent1: "0E4F4C", accent2: "E8A33D",
    accent3: "1B7A73", accent4: "B3261E", accent5: "4F5B58", accent6: "DCEBE8", hlink: "0E4F4C", folHlink: "1B7A73" } };
const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "TSIS #01 — Vibe-Coded Personal Website"; pres.author = "Bissultan Amir";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

pres.defineSlideMaster({ title: "DARK", background: { color: C.text2 },
  objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.5, w: 8.8, h: 1.3, fontSize: 40, bold: true, color: C.background1, fontFace: "Cambria", valign: "bottom" }, text: "" } },
            { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 2.95, w: 8.8, h: 1.8, fontSize: 16, color: C.background2, valign: "top" }, text: "" } }] });
pres.defineSlideMaster({ title: "CONTENT", background: { color: C.background1 },
  objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9, h: 0.75, fontSize: 30, bold: true, color: C.text2, fontFace: "Cambria", valign: "middle" }, text: "" } },
            { text: { text: "TSIS #01 · Bissultan Amir · CSCI2208", options: { x: 0.5, y: 5.2, w: 6, h: 0.3, fontSize: 10, color: C.accent5 } } }],
  slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: C.accent5 } });

function card(s, x, y, w, h, fill) { s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.1, fill: { color: fill || C.background2 }, line: { color: C.accent6, width: 0.75 } }); }
function stat(s, x, y, w, num, label, color) {
  s.addText(num, { x, y, w, h: 0.8, fontSize: 44, bold: true, fontFace: "Cambria", color: color || C.text2, margin: 0, isTextBox: true });
  s.addText(label, { x, y: y + 0.8, w, h: 0.55, fontSize: 13, color: C.accent5, margin: 0, valign: "top", isTextBox: true });
}

// 1 Title
pres.addSection({ title: "Introduction" });
let s = pres.addSlide({ masterName: "DARK", sectionTitle: "Introduction" });
s.addText("Vibe-Coded Personal Website", { placeholder: "title" });
s.addText([{ text: "TSIS #01 · CSCI2208 Software Engineering · KBTU", options: { breakLine: true } },
  { text: "Bissultan Amir · Group Tue, 13 - 16", options: { breakLine: true } },
  { text: "https://24b032181.freedev.app", options: { color: C.accent2 } }], { placeholder: "body" });
s.addNotes("Introduce the project: a three-language personal website built with an AI assistant, with full engineering evidence.");

// 2 Overview
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Introduction" });
s.addText("The project in numbers", { placeholder: "title" });
const stats = [["3", "languages: Kazakh, Russian, English"], ["20", "requirements: 12 functional, 8 non-functional"], ["24", "automated browser tests, all passing"], ["10", "agentic review findings, each verified"]];
stats.forEach(([n, l], i) => { const x = 0.5 + i * 2.3; card(s, x, 1.4, 2.1, 2.2); stat(s, x + 0.2, 1.6, 1.75, n, l, i === 2 ? C.accent3 : C.text2); });
s.addText("One static page, 8 content sections, no frameworks or third-party requests, hosted free on InfinityFree over HTTPS.", { x: 0.5, y: 3.95, w: 9, h: 0.8, fontSize: 16, color: C.text1, isTextBox: true });

// 3 History
pres.addSection({ title: "Development" });
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Development" });
s.addText("Development history", { placeholder: "title" });
const steps = [["Requirements", "Audience, scope, risks; 9 user stories, 14 acceptance criteria"], ["Design", "Sitemap, wireframes, use-case, sequence and component UML"],
  ["Iteration 1", "First AI-generated version; tests: 13/22"], ["Iteration 2", "Fixed 9 defects: language memory, menu, form, 404; 22/22"],
  ["Agentic review", "10 findings → 7 accepted, 3 corrected, 1 rejected; 24/24"], ["Launch", "InfinityFree + HTTPS, hosted tests, tag v1.0"]];
s.addShape(pres.shapes.LINE, { x: 0.8, y: 1.75, w: 8.4, h: 0, line: { color: C.accent6, width: 2 } });
steps.forEach(([t, d], i) => { const x = 0.5 + i * 1.5;
  s.addShape(pres.shapes.OVAL, { x: x + 0.45, y: 1.5, w: 0.5, h: 0.5, fill: { color: i === 5 ? C.accent2 : C.text2 } });
  s.addText(String(i + 1), { x: x + 0.45, y: 1.5, w: 0.5, h: 0.5, fontSize: 14, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0, isTextBox: true });
  s.addText(t, { x, y: 2.15, w: 1.4, h: 0.4, fontSize: 14, bold: true, color: C.text2, align: "center", margin: 0, isTextBox: true });
  s.addText(d, { x, y: 2.6, w: 1.4, h: 1.9, fontSize: 11, color: C.text1, align: "center", valign: "top", margin: 0, isTextBox: true }); });

// 4 Features
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Development" });
s.addText("Key features", { placeholder: "title" });
s.addImage({ path: "desktop_ru.png", x: 0.5, y: 1.2, w: 4.6, h: 2.73, altText: "Russian version of the site on desktop" });
s.addImage({ path: "mobile_kk.png", x: 5.3, y: 1.2, w: 1.88, h: 3.7, altText: "Kazakh version of the site on a 375 px phone" });
s.addText([
  { text: "kk / ru / en switch on every page; html lang, title and URL follow", options: { bullet: true, breakLine: true } },
  { text: "No horizontal scroll at 375 px; menu with Escape support", options: { bullet: true, breakLine: true } },
  { text: "Contact form: translated validation → mailto", options: { bullet: true, breakLine: true } },
  { text: "Skip link, visible focus, alt text, no-JS fallback", options: { bullet: true } }],
  { x: 7.35, y: 1.2, w: 2.3, h: 3.7, fontSize: 13, color: C.text1, valign: "top", paraSpaceAfter: 6, margin: 0, isTextBox: true });
s.addText("Desktop (RU) and 375 px phone (KK)", { x: 0.5, y: 4.0, w: 4.6, h: 0.3, fontSize: 10, color: C.accent5, isTextBox: true });

// 5 Architecture
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Development" });
s.addText("Architecture and design decisions", { placeholder: "title" });
s.addImage({ path: "components.png", x: 0.5, y: 1.15, w: 4.3, h: 3.9, sizing: { type: "contain", w: 4.3, h: 3.9 }, altText: "Component diagram of the website" });
const dds = [["Single page + anchors", "Simple navigation; trade-off: one long page"], ["JS dictionary for 3 languages", "Identical structure; trade-off: needs JavaScript"],
  ["mailto contact form", "No PHP mail on free host, no stored data"], ["No framework, no web fonts", "< 50 KB page, strict CSP"]];
dds.forEach(([t, d], i) => { const y = 1.2 + i * 0.95; card(s, 5.1, y, 4.4, 0.8);
  s.addText([{ text: t, options: { bold: true, color: C.text2, breakLine: true } }, { text: d, options: { color: C.text1 } }], { x: 5.25, y, w: 4.1, h: 0.8, fontSize: 13, valign: "middle", margin: 0, isTextBox: true }); });

// 6 Testing chart
pres.addSection({ title: "Quality" });
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Quality" });
s.addText("Tests drove every iteration", { placeholder: "title" });
s.addChart(pres.charts.BAR, [{ name: "Passed", labels: ["Iteration 1", "Iteration 2", "After review"], values: [13, 22, 24] }, { name: "Failed", labels: ["Iteration 1", "Iteration 2", "After review"], values: [9, 0, 0] }],
  { x: 0.5, y: 1.15, w: 5.2, h: 3.9, barDir: "col", barGrouping: "stacked", chartColors: ["1B7A73", "B3261E"], showValue: true, dataLabelPosition: "ctr", dataLabelColor: "FFFFFF",
    showLegend: true, legendPos: "b", legendFontFace: "+mn-lt", catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontFace: "+mn-lt",
    catAxisLabelColor: "4F5B58", valAxisLabelColor: "4F5B58", valGridLine: { color: "DCEBE8", size: 0.5 }, catGridLine: { style: "none" },
    showTitle: true, title: "Automated browser tests (Playwright)", titleFontFace: "+mn-lt", titleFontSize: 13, titleColor: "1D2422" });
s.addText([
  { text: "Every acceptance criterion AC-01…AC-14 maps to a test", options: { bullet: true, breakLine: true } },
  { text: "Same suite re-run on the deployed HTTPS site", options: { bullet: true, breakLine: true } },
  { text: "Manual tests in Safari (macOS, iPhone) and with another person", options: { bullet: true, breakLine: true } },
  { text: "Checkers block release on missing translations or private data", options: { bullet: true } }],
  { x: 6.0, y: 1.3, w: 3.5, h: 3.6, fontSize: 14, color: C.text1, valign: "top", paraSpaceAfter: 8, margin: 0, isTextBox: true });

// 7 Review
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Quality" });
s.addText("Agentic code review", { placeholder: "title" });
[["7", "accepted"], ["3", "corrected"], ["1", "rejected"]].forEach(([n, l], i) => { const x = 0.5 + i * 1.55; card(s, x, 1.3, 1.4, 1.6); stat(s, x + 0.2, 1.4, 1.1, n, l, i === 2 ? C.accent4 : C.text2); });
s.addText([
  { text: "Accepted: ", options: { bold: true, color: C.text2 } }, { text: "focus ring had 2:1 contrast → dark accent (WCAG 1.4.11)", options: { breakLine: true } },
  { text: "Corrected: ", options: { bold: true, color: C.text2 } }, { text: "name spelling taken from the official university account, not the AI's guess", options: { breakLine: true } },
  { text: "Rejected: ", options: { bold: true, color: C.text2 } }, { text: "translating before page load — conflicts with strict CSP", options: {} }],
  { x: 5.3, y: 1.3, w: 4.2, h: 3.0, fontSize: 14, color: C.text1, valign: "top", paraSpaceAfter: 10, margin: 0, isTextBox: true });
s.addText("Lesson: a fix suggested by the AI was itself broken (hidden + display:grid) — only a new test caught it.", { x: 0.5, y: 3.3, w: 4.5, h: 1.2, fontSize: 13, italic: true, color: C.accent5, valign: "top", margin: 0, isTextBox: true });

// 8 Challenges
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Quality" });
s.addText("Challenges", { placeholder: "title" });
[["Truthful content", "The AI must not invent achievements; unknown facts stayed TODO until I supplied them"],
 ["Kazakh quality", "Every Kazakh and Russian string reviewed; reviewer caught Russian calques"],
 ["Free-hosting limits", "No PHP mail, browser-check page, uncertain headers → mailto + meta CSP"],
 ["Looks done ≠ is done", "First version looked complete but failed 9 of 22 tests"]].forEach(([t, d], i) => {
  const x = 0.5 + (i % 2) * 4.6, y = 1.25 + Math.floor(i / 2) * 1.9; card(s, x, y, 4.4, 1.7);
  s.addText(t, { x: x + 0.25, y: y + 0.15, w: 3.9, h: 0.45, fontSize: 18, bold: true, color: C.text2, fontFace: "Cambria", margin: 0, isTextBox: true });
  s.addText(d, { x: x + 0.25, y: y + 0.65, w: 3.9, h: 0.95, fontSize: 14, color: C.text1, valign: "top", margin: 0, isTextBox: true }); });

// 9 Report summary
pres.addSection({ title: "Summary" });
s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Summary" });
s.addText("Report summary", { placeholder: "title" });
const hdr = { bold: true, color: "FFFFFF", fill: { color: "0E4F4C" } };
const rows = [[{ text: "Task", options: hdr }, { text: "Evidence", options: hdr }],
 ["T1 Requirements & Agile", "01_requirements.md, requirements.csv, 2 iterations"], ["T2 Content & privacy", "02_content_privacy.md: inventory, classification, risks"],
 ["T3 Design & UML", "03_design.md, diagrams/*.mmd, wireframes"], ["T4 Implementation", "src/, README.md, AGENTS.md, initial prompt + first output"],
 ["T5 Three languages", "i18n.js, check_i18n.py, tests T-01…T-08"], ["T6 Testing & security", "tests.csv (traceability), 04_testing.md"],
 ["T7 AI workflow & review", "ai/exchange-*.md, 05_ai_review.md"], ["T8 Deployment & reflection", "06_deployment.md, 07_reflection.md, tag v1.0"]];
s.addTable(rows, { x: 0.5, y: 1.15, w: 9, colW: [2.8, 6.2], fontSize: 12, color: "1D2422", border: { type: "solid", color: "DCEBE8", pt: 0.75 }, rowH: 0.42, fontFace: "Calibri" });

// 10 Closing
s = pres.addSlide({ masterName: "DARK", sectionTitle: "Summary" });
s.addText("Limitations and next step", { placeholder: "title" });
s.addText([{ text: "Language switching needs JavaScript; automated tests run in Chromium only", options: { bullet: true, breakLine: true } },
  { text: "Next: generate static /kk/, /ru/, /en/ pages from the same dictionary and add Firefox and WebKit to the test run", options: { bullet: true } }], { placeholder: "body" });

(async () => { await pres.writeFile({ fileName: "05_presentation.pptx" }); await applyTheme("05_presentation.pptx", THEME); console.log("ok"); })();
