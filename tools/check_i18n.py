"""Check that the kk/ru/en dictionaries in src/assets/js/i18n.js are complete.

Fails (exit 1) if a key is missing in a language, an array has a different length,
a value is empty, or any value still contains the marker TODO.
Usage: python3 tools/check_i18n.py
"""
import json
import pathlib
import re
import sys

SRC = pathlib.Path(__file__).resolve().parent.parent / "src" / "assets" / "js" / "i18n.js"


def load():
    text = SRC.read_text(encoding="utf-8")
    body = text[text.index("{"): text.rindex("}") + 1]
    body = re.sub(r"^\s*//.*$", "", body, flags=re.M)
    body = re.sub(r",(\s*[}\]])", r"\1", body)  # trailing commas
    body = re.sub(r"^(\s*)(kk|ru|en):", r'\1"\2":', body, flags=re.M)
    return json.loads(body)


def flat(value):
    if isinstance(value, list):
        for v in value:
            yield from flat(v)
    else:
        yield value


def main():
    data = load()
    problems = []
    langs = ["kk", "ru", "en"]
    keys = set().union(*(data[l].keys() for l in langs))
    for key in sorted(keys):
        values = {l: data[l].get(key) for l in langs}
        for l, v in values.items():
            if v is None:
                problems.append(f"missing  {l}:{key}")
                continue
            for s in flat(v):
                if not str(s).strip():
                    problems.append(f"empty    {l}:{key}")
                if "TODO" in str(s):
                    problems.append(f"TODO     {l}:{key} -> {str(s)[:60]}")
        lens = {len(v) for v in values.values() if isinstance(v, list)}
        if len(lens) > 1:
            problems.append(f"length   {key}: {lens}")
    html_dir = SRC.parent.parent.parent
    for page in sorted(html_dir.glob("*.html")):
        for n, line in enumerate(page.read_text(encoding="utf-8").splitlines(), 1):
            if "TODO" in line:
                problems.append(f"TODO     {page.name}:{n} -> {line.strip()[:60]}")
    print(f"{len(keys)} keys x {len(langs)} languages checked")
    for p in problems:
        print("  " + p)
    print("OK" if not problems else f"{len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
