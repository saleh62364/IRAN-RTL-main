#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="$ROOT/dist/firefox"

if [ ! -f "$SRC/manifest.json" ]; then
  "$ROOT/build-firefox.sh"
fi

if command -v web-ext >/dev/null 2>&1; then
  exec web-ext run --source-dir "$SRC"
fi

echo "web-ext نصب نیست. یک‌بار نصبش کن:"
echo "  npm install --global web-ext"
echo "یا بدون نصب سراسری اجرا کن:"
echo "  npx web-ext run --source-dir \"$SRC\""
