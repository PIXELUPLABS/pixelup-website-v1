#!/bin/sh
# Usage: export-light.sh [names]; no names exports all.
# Exports the light banners to png/ at 3000 x 1000 (macOS, needs Google Chrome).
cd "$(dirname "$0")" && mkdir -p png
TMP_PROFILES=$(mktemp -d)
for i in ${@:-1a 1b 1c 1d 1e 1f 1g 1h 1i 1j 1k 1l 4a 4b 4c 4d mix}; do
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --user-data-dir="$TMP_PROFILES/$i" --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=2 --virtual-time-budget=3000 --window-size=1500,500 --screenshot="$PWD/png/light-$i@2x.png" "file://$PWD/light.html?v=$i" 2>/dev/null &
done
wait
