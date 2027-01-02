#!/bin/sh
# Exports the banner to png/ at 1500 x 500 and 2x (macOS, needs Google Chrome).
cd "$(dirname "$0")" && mkdir -p png
for s in 1 2; do
  [ $s = 1 ] && f=banner || f=banner@2x
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=$s --virtual-time-budget=3000 --window-size=1500,500 --screenshot="$PWD/png/$f.png" "file://$PWD/index.html" 2>/dev/null
done
