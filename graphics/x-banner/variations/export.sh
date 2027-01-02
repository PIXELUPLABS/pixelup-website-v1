#!/bin/sh
# Exports all variations to png/ at 3000 x 1000 (macOS, needs Google Chrome).
cd "$(dirname "$0")" && mkdir -p png
for i in 1 2 3 4 5; do
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=2 --virtual-time-budget=3000 --window-size=1500,500 --screenshot="$PWD/png/$i@2x.png" "file://$PWD/banner.html?v=$i" 2>/dev/null
done
