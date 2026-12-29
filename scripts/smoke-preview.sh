#!/usr/bin/env bash
set -euo pipefail
browser="$(command -v google-chrome || command -v chromium || command -v chromium-browser)"
test -n "$browser"
work="$(mktemp -d)"
mkdir -p "$work/site/kxm"
cp -a dist/. "$work/site/kxm/"
python3 -m http.server 4173 --bind 127.0.0.1 --directory "$work/site" > "$work/server.log" 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true; rm -rf "$work"' EXIT
for i in {1..20}; do
  if curl -fsS http://127.0.0.1:4173/kxm/ >/dev/null; then break; fi
  sleep 1
done
# Verify the real compiled application renders beneath the Pages project path.
timeout 60s "$browser" --headless --no-sandbox --disable-dev-shm-usage --disable-gpu \
  --user-data-dir="$work/chrome" --virtual-time-budget=10000 --dump-dom \
  http://127.0.0.1:4173/kxm/ > "$work/rendered.html" 2> "$work/chrome.log" || {
  cat "$work/chrome.log"; exit 1;
}
if ! grep -q 'id="main-content"' "$work/rendered.html" ||
   ! grep -q 'Hair that feels like you.' "$work/rendered.html" ||
   grep -q 'id="startup-fallback"' "$work/rendered.html"; then
  cat "$work/chrome.log"
  head -c 4000 "$work/rendered.html"
  exit 1
fi
echo "Compiled kxm rendered successfully at /kxm/."
