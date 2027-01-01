#!/bin/bash
# preview.sh 006 [shot,shot]  -> build/006/sheet.jpg (two frames per shot; shots count from 0)
set -e; cd "$(dirname "$0")"; [ -f build/$1/timing.json ] && [ build/$1/timing.json -nt episodes/$1/script.json ] || python3 tts.py $1
node prev.mjs $1 $2 2>&1 | grep -v agent-proxy || true
montage build/$1/prev/*.jpg -resize 270x480 -tile 8x -geometry +3+3 build/$1/sheet.jpg
