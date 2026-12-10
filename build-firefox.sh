#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$ROOT/dist/firefox"

rm -rf "$OUT"
mkdir -p "$OUT"

cp "$ROOT/manifest.firefox.json" "$OUT/manifest.json"
cp "$ROOT/background.js" "$OUT/background.js"
cp -R "$ROOT/content" "$OUT/content"
cp -R "$ROOT/popup" "$OUT/popup"
cp -R "$ROOT/icons" "$OUT/icons"

echo "Firefox build ready: $OUT"
echo "Load it via about:debugging#/runtime/this-firefox -> Load Temporary Add-on -> $OUT/manifest.json"
