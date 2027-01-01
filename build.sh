#!/bin/bash
# build.sh 006  -> build/006/006.mp4. Safe to run again: finished shots are kept.
# Takes about 6-10 minutes, so run it in the background and wait.
cd "$(dirname "$0")"; E=$1; rm -f build/$E/seg/*.lock build/$E/seg/*.t.mp4
[ build/$E/timing.json -nt episodes/$E/script.json ] || python3 tts.py $E || exit 1
python3 mix.py $E || exit 1
node render.mjs $E & sleep 2; node render.mjs $E & wait
N=$(python3 -c "import json;print(len(json.load(open('episodes/$E/script.json'))['shots']))"); H=$(ls build/$E/seg/*.mp4 | wc -l)
[ $N = $H ] || { echo "MISSING SHOTS: $H of $N"; exit 1; }
ls build/$E/seg/*.mp4 | sort | sed "s|.*|file '$PWD/&'|" > build/$E/l.txt
ffmpeg -y -v error -f concat -safe 0 -i build/$E/l.txt -i build/$E/m.m4a -map 0:v -map 1:a -c copy -movflags +faststart build/$E/$E.mp4 && ffprobe -v error -show_entries format=duration,size -of csv=p=0 build/$E/$E.mp4 && echo DONE
