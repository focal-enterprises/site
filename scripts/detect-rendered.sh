#!/bin/sh
# Impeccable slop detector on the RENDERED pages (the same mode that is clean
# locally), at desktop and phone widths. Blocking: any finding fails the run.
# Usage: sh scripts/detect-rendered.sh   (after `npm run build`)
set -eu
PORT=4322
PAGES="/ /steel/ /tools/ /tools/cutting-tools/ /tools/welding-consumables/ /search/ /enquiry-sent/ /enquiry-not-sent/ /404/"
export DO_NOT_TRACK=1
if [ -z "${CHROME_PATH:-}" ]; then
  CHROME_PATH=$(node -e "import('@playwright/test').then(m => console.log(m.chromium.executablePath()))")
  export CHROME_PATH
fi
npx wrangler dev --port "$PORT" --ip 127.0.0.1 > /tmp/detect-wrangler.log 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 60); do
  curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break
  sleep 1
done
URLS=""
for p in $PAGES; do URLS="$URLS http://127.0.0.1:$PORT$p"; done
status=0
for vp in 1280x800 390x844; do
  echo "Impeccable detect, rendered at $vp"
  # shellcheck disable=SC2086
  npx --yes impeccable@4.13.2 detect --viewport "$vp" ${GITHUB_ACTIONS:+--github} $URLS || status=1
done
exit $status
