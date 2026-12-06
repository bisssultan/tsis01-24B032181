"""Build docs/tests.csv from automated results plus manually executed tests.

Sources:
  docs/evidence/auto/results.json   written by tools/site_tests.mjs (local run)
  docs/evidence/live/results.json   optional, same script run against the deployed URL
  docs/manual_tests.csv             tests executed by hand (same columns as tests.csv)
Usage: python3 tools/make_tests_csv.py
"""
import csv
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
COLS = ["test_id", "ac_id", "category", "steps", "expected", "actual", "result", "date", "evidence", "fix"]
EVIDENCE = {
    "T-01": "docs/evidence/auto/t01_kk.png", "T-02": "docs/evidence/auto/t02_ru.png",
    "T-03": "docs/evidence/auto/t03_en.png", "T-07": "docs/evidence/auto/t07_subjects.png",
    "T-09": "docs/evidence/auto/t09_mobile_kk.png", "T-10": "docs/evidence/auto/t10_menu_open.png",
    "T-11": "docs/evidence/auto/t11_form_errors_kk.png",
}
# Defects found in iteration 1 (docs/evidence/iteration1_test_results.json) and how they were fixed.
FIXES = {
    "T-04": "Iteration 1 FAIL: language not remembered. Fixed: localStorage + pickLanguage() in app.js",
    "T-05": "Iteration 1 FAIL: ?lang= ignored. Fixed: URL parameter has priority in pickLanguage()",
    "T-10": "Iteration 1 FAIL: menu stayed open after tapping a link. Fixed: nav click handler closes menu",
    "T-11": "Iteration 1 FAIL: no contact form. Fixed: form with translated validation (FR-09)",
    "T-12": "Iteration 1 FAIL: no contact form. Fixed: mailto builder + fallback link",
    "T-16": "Iteration 1 FAIL: no 404 page. Fixed: 404.html + ErrorDocument in .htaccess",
    "T-18": "Iteration 1 FAIL: 404.html missing. Fixed with T-16",
    "T-19": "Iteration 1 FAIL: Escape did not close menu. Fixed: keydown handler returns focus to button",
    "T-21": "Iteration 1 FAIL: 404 errors for missing 404.html. Fixed with T-16",
    "T-23": "First run FAIL: .contact-form display:grid overrode the hidden attribute. Fixed: [hidden] { display: none !important } (review R-03)",
    "T-24": "Added after review R-01: amber focus ring had 1.96:1 contrast; now --accent",
    "T-25": "Added after visual review: at 1024 px the Kazakh navigation wrapped to two rows (D-10). Fixed: menu collapses below 1120 px",
}

rows = []
for name, prefix in [("auto", ""), ("live", "L")]:
    f = ROOT / "docs" / "evidence" / name / "results.json"
    if not f.exists():
        continue
    data = json.loads(f.read_text(encoding="utf-8"))
    for r in data["results"]:
        tid = r["test_id"] if not prefix else r["test_id"].replace("T-", "TL-")
        row = {c: r.get(c, "") for c in COLS}
        row["test_id"] = tid
        if prefix:
            row["steps"] = f"[deployed {data['base']}] " + row["steps"]
            row["evidence"] = f"docs/evidence/live/results.json"
        else:
            row["steps"] = "[automated, Playwright/Chromium] " + row["steps"]
            row["evidence"] = EVIDENCE.get(tid, "docs/evidence/auto/results.json")
            row["fix"] = FIXES.get(tid, "")
        rows.append(row)

manual = ROOT / "docs" / "manual_tests.csv"
if manual.exists():
    with manual.open(encoding="utf-8") as fh:
        for r in csv.DictReader(fh):
            if r.get("result") in ("PASS", "FAIL"):
                rows.append({c: r.get(c, "") for c in COLS})

with (ROOT / "docs" / "tests.csv").open("w", encoding="utf-8", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=COLS)
    w.writeheader()
    w.writerows(rows)
print(f"{len(rows)} tests written to docs/tests.csv")
