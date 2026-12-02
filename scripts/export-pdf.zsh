#!/usr/bin/env zsh
set -euo pipefail

# Export HTML presentation to 16:9 PDF ready for classroom submission.
# Usage:
#   ./scripts/export-pdf.zsh            # exports dist/KelompokXX-skillhub.pdf
#   ./scripts/export-pdf.zsh 05         # exports dist/Kelompok05-skillhub.pdf

SCRIPT_DIR="${0:A:h}"
ROOT_DIR="${SCRIPT_DIR:h}"
GROUP_NUM="${1:-XX}"
INPUT_HTML="${ROOT_DIR}/index.html"
OUTPUT_PDF="${ROOT_DIR}/dist/Kelompok${GROUP_NUM}-skillhub.pdf"

mkdir -p "${ROOT_DIR}/dist"

CHROME_BIN=""
for candidate in google-chrome chromium chromium-browser; do
  if command -v "$candidate" >/dev/null 2>&1; then
    CHROME_BIN="$candidate"
    break
  fi
done

if [[ -z "$CHROME_BIN" ]]; then
  print -u2 "Error: Google Chrome atau Chromium tidak ditemukan di PATH."
  exit 1
fi

print "Mengekspor ${INPUT_HTML} -> ${OUTPUT_PDF}..."
"$CHROME_BIN" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --print-to-pdf="$OUTPUT_PDF" \
  --no-pdf-header-footer \
  --virtual-time-budget=3000 \
  "file://${INPUT_HTML}"

print "Selesai: ${OUTPUT_PDF}"
