"""Build submission/01_Report.pdf and submission/03_AI_Evidence.pdf from the Markdown/CSV sources.

The PDFs are generated, never edited by hand, so they always say the same as docs/ and ai/.
Requires: pandoc, Python Playwright with Chromium (`pip install playwright && playwright install chromium`).
Usage: python3 tools/build_reports.py
"""
import csv
import html
import json
import pathlib
import subprocess

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = ROOT / "submission"

CSS = """
@page { size: A4; margin: 18mm 16mm; }
body { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 10pt; line-height: 1.45; color: #1d2422; }
h1 { font-size: 20pt; color: #0e4f4c; border-bottom: 2px solid #0e4f4c; padding-bottom: 4px; page-break-before: always; }
h1.first, .cover h1 { page-break-before: avoid; border: 0; }
h2 { font-size: 13pt; color: #0e4f4c; margin-top: 1.2em; }
h3 { font-size: 11pt; }
table { border-collapse: collapse; width: 100%; margin: .6em 0; font-size: 8.5pt; page-break-inside: auto; }
th, td { border: 1px solid #c9c2b4; padding: 3px 5px; vertical-align: top; text-align: left; overflow-wrap: anywhere; }
th { background: #dcebe8; }
tr { page-break-inside: avoid; }
code { font-family: "DejaVu Sans Mono", monospace; font-size: 8.5pt; background: #f2efe8; padding: 0 2px; }
pre { background: #f2efe8; padding: 8px; font-size: 8pt; white-space: pre-wrap; overflow-wrap: anywhere; }
blockquote { border-left: 3px solid #e8a33d; margin: .5em 0; padding-left: 10px; color: #4f5b58; }
img.diagram { max-width: 100%; max-height: 230mm; display: block; margin: .5em auto; border: 1px solid #ddd; }
.cover { text-align: center; padding-top: 70mm; }
.cover p { font-size: 12pt; }
.pass { color: #1b6e3a; font-weight: bold; } .fail { color: #b3261e; font-weight: bold; }
.toc li { margin: 2px 0; }
"""


def md_to_html(text):
    return subprocess.run(["pandoc", "-f", "gfm", "-t", "html"], input=text, capture_output=True,
                          text=True, check=True).stdout


def demote(fragment):
    # Each source file starts with "# Title"; keep it as the chapter heading.
    return fragment


def csv_table(path, cols=None):
    rows = list(csv.DictReader(path.open(encoding="utf-8")))
    cols = cols or list(rows[0].keys())
    head = "".join(f"<th>{html.escape(c)}</th>" for c in cols)
    body = []
    for r in rows:
        cells = []
        for c in cols:
            v = html.escape(r.get(c) or "")
            if c == "result":
                v = f'<span class="{v.lower()}">{v}</span>'
            cells.append(f"<td>{v}</td>")
        body.append("<tr>" + "".join(cells) + "</tr>")
    return f"<table><thead><tr>{head}</tr></thead><tbody>{''.join(body)}</tbody></table>"


def img(path):
    return f'<img class="diagram" src="{path.resolve().as_uri()}" alt="{html.escape(path.stem)}">'


def traceability():
    reqs = list(csv.DictReader((DOCS / "requirements.csv").open(encoding="utf-8")))
    tests = list(csv.DictReader((DOCS / "tests.csv").open(encoding="utf-8")))
    parent = {r["id"]: r["parent"] for r in reqs}
    rows = []
    for r in reqs:
        if r["type"] != "AC":
            continue
        us = r["parent"]
        req = parent.get(us, "")
        ts = [t for t in tests if t["ac_id"] == r["id"]]
        tids = ", ".join(t["test_id"] for t in ts) or "—"
        res = ", ".join(sorted({t["result"] for t in ts})) or "—"
        rows.append(f"<tr><td>{req}</td><td>{us}</td><td>{r['id']}</td><td>{html.escape(r['text'])}</td>"
                    f"<td>{tids}</td><td>{res}</td></tr>")
    return ("<table><thead><tr><th>Requirement</th><th>Story</th><th>AC</th><th>Acceptance criterion</th>"
            "<th>Tests</th><th>Result</th></tr></thead><tbody>" + "".join(rows) + "</tbody></table>")


def page(title, body):
    return f"<!DOCTYPE html><html><head><meta charset='utf-8'><title>{html.escape(title)}</title><style>{CSS}</style></head><body>{body}</body></html>"


def render_pdf(html_text, target):
    tmp = target.with_suffix(".html")
    tmp.write_text(html_text, encoding="utf-8")
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.goto(tmp.resolve().as_uri())
        pg.pdf(path=str(target), format="A4", print_background=True,
               display_header_footer=True,
               header_template="<span></span>",
               footer_template="<div style='font-size:8px;width:100%;text-align:center;color:#777'>"
                               "TSIS #01 · Bissultan Amir · <span class='pageNumber'></span>/<span class='totalPages'></span></div>",
               margin={"top": "16mm", "bottom": "16mm", "left": "14mm", "right": "14mm"})
        b.close()
    tmp.unlink()


def build_report():
    sub = json.loads((ROOT / "submission.json").read_text(encoding="utf-8"))
    parts = [f"""<div class="cover"><h1>TSIS #01 — Vibe-Coded Personal Website</h1>
<p><b>{html.escape(sub['full_name'])}</b> · Student ID {sub['student_id']} · Group {html.escape(sub['group'])}</p>
<p>CSCI2208 Software Engineering, KBTU, fall 2026</p>
<p>Website: {sub['site_url']}<br>Repository: {sub['repo_url']}<br>Release: {sub['release_tag']} · Vibe-coding platform: {sub['vibe_platform']}</p>
<p style="font-size:9pt;color:#555">Generated from the Markdown and CSV files in the repository by tools/build_reports.py</p></div>"""]
    sections = [
        ("01_requirements.md", [("Requirements, user stories and acceptance criteria (requirements.csv)", csv_table(DOCS / "requirements.csv"))]),
        ("02_content_privacy.md", []),
        ("03_design.md", [("Sitemap", img(DOCS / "diagrams/sitemap.svg")),
                          ("Wireframe — desktop", img(DOCS / "diagrams/wireframe_desktop.svg")),
                          ("Wireframe — mobile", img(DOCS / "diagrams/wireframe_mobile.svg")),
                          ("Use-case diagram", img(DOCS / "diagrams/use_case.svg")),
                          ("Sequence diagram — language switching", img(DOCS / "diagrams/sequence_language_switch.svg")),
                          ("Component diagram", img(DOCS / "diagrams/components.svg"))]),
        ("04_testing.md", [("Requirements traceability (AC → test → result)", traceability()),
                           ("Executed tests (tests.csv)", csv_table(DOCS / "tests.csv", ["test_id", "ac_id", "category", "steps", "expected", "actual", "result", "date", "fix"]))]),
        ("05_ai_review.md", []),
        ("06_deployment.md", []),
        ("07_reflection.md", []),
        ("08_checkpoints.md", []),
    ]
    for name, extras in sections:
        frag = md_to_html((DOCS / name).read_text(encoding="utf-8"))
        parts.append(frag)
        for title, content in extras:
            parts.append(f"<h2>{html.escape(title)}</h2>{content}")
    for shot in sorted((DOCS / "evidence").glob("deploy_*.png")):
        parts.append(f"<h2>Launch evidence: {shot.name}</h2>{img(shot)}")
    render_pdf(page("01_Report", "\n".join(parts)), OUT / "01_Report.pdf")


def build_ai_evidence():
    parts = ["""<div class="cover"><h1>TSIS #01 — AI Evidence</h1>
<p>Exact prompts, complete responses and my evaluation of every meaningful AI exchange.</p>
<p style="font-size:9pt;color:#555">Generated from ai/exchange-NN.md and docs/evidence/initial_prompt.md by tools/build_reports.py</p></div>"""]
    parts.append(md_to_html((DOCS / "evidence" / "initial_prompt.md").read_text(encoding="utf-8")))
    for f in sorted((ROOT / "ai").glob("exchange-*.md")):
        text = f.read_text(encoding="utf-8")
        meta, body = "", text
        if text.startswith("---"):
            _, meta, body = text.split("---", 2)
        rows = "".join(f"<tr><th>{html.escape(k.strip())}</th><td>{html.escape(v.strip())}</td></tr>"
                       for k, v in (l.split(":", 1) for l in meta.strip().splitlines() if ":" in l))
        parts.append(f"<h1>{f.stem}</h1><table>{rows}</table>{md_to_html(body)}")
    parts.append(md_to_html((DOCS / "05_ai_review.md").read_text(encoding="utf-8")))
    render_pdf(page("03_AI_Evidence", "\n".join(parts)), OUT / "03_AI_Evidence.pdf")


if __name__ == "__main__":
    build_report()
    build_ai_evidence()
    print("Built submission/01_Report.pdf and submission/03_AI_Evidence.pdf")
