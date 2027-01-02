#!/bin/sh
# Exports strips to png/ at 880 x 4096 (macOS, needs Google Chrome).
cd "$(dirname "$0")" && mkdir -p png
for i in 1 2 3 4 5 6 7 8 9; do
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=1 --virtual-time-budget=2000 --window-size=880,4096 --screenshot="$PWD/png/$i.png" "file://$PWD/index.html?s=$i" 2>/dev/null
done
