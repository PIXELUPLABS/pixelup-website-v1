#!/bin/sh
# Exports slides to png/ at 2160 x 2700 (macOS, needs Google Chrome).
cd "$(dirname "$0")" && mkdir -p png
for i in 1 2 3 4 5 6 7; do
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=2 --virtual-time-budget=2000 --window-size=1080,1350 --screenshot="$PWD/png/$i.png" "file://$PWD/index.html?s=$i" 2>/dev/null
done
