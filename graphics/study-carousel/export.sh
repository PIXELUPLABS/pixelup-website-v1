#!/bin/sh
# Exports slides to png/ at 2160 x 2700, then all 9 into brands-to-study.pdf (macOS, needs Google Chrome).
cd "$(dirname "$0")" && mkdir -p png
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for i in 1 2 3 4 5 6 7 8 9; do
  "$CHROME" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=2 --virtual-time-budget=3000 --window-size=1080,1350 --screenshot="$PWD/png/$i.png" "file://$PWD/index.html?s=$i" 2>/dev/null
done
{
  echo '<!doctype html><title>Brands to study</title><style>@page{size:1088px 1360px;margin:0}body{margin:0}img{display:block;width:1088px;height:1360px;break-after:page}img:last-child{break-after:auto}</style>'
  for i in 1 2 3 4 5 6 7 8 9; do echo "<img src=\"png/$i.png\">"; done
} > .pdf.html
"$CHROME" --headless --disable-gpu --allow-file-access-from-files --no-pdf-header-footer --print-to-pdf="$PWD/brands-to-study.pdf" "file://$PWD/.pdf.html" 2>/dev/null
rm .pdf.html
