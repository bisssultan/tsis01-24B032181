"""Scan the public files for data that must never be published.

Looks for phone numbers, Kazakh IIN-like 12-digit numbers, insecure http:// URLs in src/,
and strings that look like secrets. Exit 1 if anything is found.
Usage: python3 tools/check_privacy.py
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PATTERNS = {
    "phone number": re.compile(r"(?<![\w.])(\+7|8)[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}(?!\d)"),
    "12-digit ID (IIN)": re.compile(r"(?<!\d)\d{12}(?!\d)"),
    "secret-like token": re.compile(r"(?i)(api[_-]?key|secret|password|passwd|token)\s*[:=]\s*['\"][^'\"]{6,}"),
}
# XML namespaces (http://www.w3.org/...) are identifiers, not downloads, so they are allowed.
HTTP = re.compile(r"http://(?!127\.0\.0\.1|localhost|www\.w3\.org/)")
TEXT = {".html", ".css", ".js", ".md", ".csv", ".json", ".txt", ".mmd", ".svg", ".htaccess", ""}


def main():
    hits = []
    for path in ROOT.rglob("*"):
        rel = path.relative_to(ROOT)
        if not path.is_file() or rel.parts[0] in {".git", "node_modules"} or path.suffix not in TEXT:
            continue
        if rel.parts[0] == "tools":
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        # Rendered diagrams are full of long coordinates, so only their .mmd sources are scanned.
        if path.suffix == ".svg" and rel.parts[0] == "docs":
            continue
        for name, rx in PATTERNS.items():
            for m in rx.finditer(text):
                hits.append(f"{rel}: {name}: {m.group(0)[:30]}")
        if rel.parts[0] == "src":
            for m in HTTP.finditer(text):
                hits.append(f"{rel}: insecure URL: {text[m.start():m.start()+40]}")
    for h in hits:
        print("  " + h)
    print("OK: nothing private or insecure found" if not hits else f"{len(hits)} finding(s)")
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main())
