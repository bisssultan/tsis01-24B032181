#!/usr/bin/env bash
# Final release: checks, commit, tag v1.0, push, print the SHA for the MS Form.
# Usage: bash tools/release.sh
set -euo pipefail
cd "$(dirname "$0")/.."
python3 tools/check_i18n.py
python3 tools/check_privacy.py
git add -A
git commit -m "Release v1.0" || true
git tag -f v1.0
git push origin main
git push -f origin v1.0
echo
echo "Commit SHA of v1.0 for the form (question 6):"
git rev-parse v1.0
