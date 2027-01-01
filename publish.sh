#!/bin/bash
# publish.sh 006 (or L01) -> puts the finished video at a public link and prints the link.
# publish.sh --clear  (daily reels) or  publish.sh --clear-long  -> removes the public copy after YouTube has it.
# Reels use branch town-reels-video, long videos town-reels-video-long, so the two never clash.
set -e; cd "$(dirname "$0")"; R=$(git remote get-url origin); D=$(mktemp -d); E=$1; BR=town-reels-video
case "$E" in L*|--clear-long) BR=town-reels-video-long;; esac
git -C "$D" init -q; git -C "$D" checkout -q -b $BR
case "$E" in --clear*) echo "Empty between uploads" > "$D/README.md";; *) cp build/$E/$E.mp4 "$D/$E.mp4";; esac
git -C "$D" add -A; git -C "$D" commit -q -m "Video for upload"; git -C "$D" push -q -f "$R" $BR
S=$(git -C "$D" rev-parse HEAD); rm -rf "$D"
case "$E" in --clear*) echo cleared;; *) echo "https://raw.githubusercontent.com/sushantamishra79/windowlight/$S/$E.mp4";; esac
