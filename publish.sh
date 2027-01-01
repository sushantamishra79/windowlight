#!/bin/bash
# publish.sh 006 -> puts the finished video at a public link (branch town-reels-video, one file only) and prints the link.
# publish.sh --clear -> removes the public copy after YouTube has it.
set -e; cd "$(dirname "$0")"; R=$(git remote get-url origin); D=$(mktemp -d); E=$1
git -C "$D" init -q; git -C "$D" checkout -q -b town-reels-video
if [ "$E" = --clear ]; then echo "Empty between uploads" > "$D/README.md"; else cp build/$E/$E.mp4 "$D/$E.mp4"; fi
git -C "$D" add -A; git -C "$D" commit -q -m "Video for upload"; git -C "$D" push -q -f "$R" town-reels-video
S=$(git -C "$D" rev-parse HEAD); rm -rf "$D"
[ "$E" = --clear ] && echo cleared || echo "https://raw.githubusercontent.com/sushantamishra79/windowlight/$S/$E.mp4"
