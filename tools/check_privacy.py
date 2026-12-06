"""Scan the public files for data that must never be published.

Looks for phone numbers, the student ID outside its allowed places (see STUDENT_ID policy), Kazakh IIN-like 12-digit numbers, insecure http:// URLs in src/,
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
# Student ID policy (see AGENTS.md). The ID may appear ONLY where the Submission Guide requires it:
#   1. submission.json -> "student_id" (required field)
#   2. the required repository name tsis01-<StudentID> inside the repository URL, in
#      submission.json -> "repo_url" and submission/02_Source.txt -> "Repository:"
#   3. docs/evidence/first_output/ -> the unchanged snapshot of the first AI output, which links to
#      the same repository URL (kept byte-for-byte as evidence)
# Everywhere else, and always inside src/ (the public website), it is an error.
STUDENT_ID = re.compile(r"(?i)(?<![0-9a-z])\d{2}B\d{6}(?![0-9a-z])")
REPO_URL = re.compile(r"(?i)https://github\.com/[\w-]+/tsis01-\d{2}B\d{6}")
ALLOWED_ID_LINES = {
    "submission.json": re.compile(r'^\s*"(student_id|repo_url)":'),
    "submission/02_Source.txt": re.compile(r"^Repository: "),
}


def id_allowed(rel, line):
    path = rel.as_posix()
    if path.startswith("src/"):
        return False
    rule = ALLOWED_ID_LINES.get(path)
    if rule and rule.search(line):
        if path == "submission.json" and line.strip().startswith('"student_id"'):
            return True
        return not STUDENT_ID.search(REPO_URL.sub("", line))  # only inside the repo URL
    if path.startswith("docs/evidence/first_output/"):
        return not STUDENT_ID.search(REPO_URL.sub("", line))
    return False


def binary_texts(path):
    """Text of generated PDFs and PPTX files, so the ID cannot hide in submission files."""
    if path.suffix == ".pptx":
        import zipfile
        with zipfile.ZipFile(path) as z:
            return [z.read(n).decode("utf-8", "ignore") for n in z.namelist() if n.endswith(".xml")]
    if path.suffix == ".pdf":
        try:
            from pypdf import PdfReader
        except ImportError:
            print(f"  (skipped {path.name}: install pypdf to scan PDFs)")
            return []
        return [pg.extract_text() or "" for pg in PdfReader(str(path)).pages]
    return []
HTTP = re.compile(r"http://(?!127\.0\.0\.1|localhost|www\.w3\.org/)")
TEXT = {".html", ".css", ".js", ".md", ".csv", ".json", ".txt", ".mmd", ".svg", ".htaccess", ""}


def main():
    hits = []
    for path in ROOT.rglob("*"):
        rel = path.relative_to(ROOT)
        if not path.is_file() or rel.parts[0] in {".git", "node_modules"}:
            continue
        if path.suffix in {".pdf", ".pptx"}:
            for chunk in binary_texts(path):
                for m in STUDENT_ID.finditer(chunk):
                    hits.append(f"{rel}: student ID in a generated submission file: {m.group(0)}")
            continue
        if path.suffix not in TEXT:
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
        for n, line in enumerate(text.splitlines(), 1):
            if STUDENT_ID.search(line) and not id_allowed(rel, line):
                where = "on the public website" if rel.parts[0] == "src" else "outside the allowed places"
                hits.append(f"{rel}:{n}: student ID {where}")
        if rel.parts[0] == "src":
            for m in HTTP.finditer(text):
                hits.append(f"{rel}: insecure URL: {text[m.start():m.start()+40]}")
    for h in hits:
        print("  " + h)
    print("OK: nothing private or insecure found" if not hits else f"{len(hits)} finding(s)")
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main())
