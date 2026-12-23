#!/bin/sh
# Builds the folder and ZIP to upload to a game site.  usage: build.sh <output folder> [ads]
# Needs node with esbuild and three in NODE_PATH. "ads" builds the version for the full release.
set -e
here=$(cd "$(dirname "$0")" && pwd); out=$1; ads=false; [ "$2" = ads ] && ads=true
rm -rf "$out"; mkdir -p "$out/coin3d"
"${ESBUILD:-esbuild}" "$here/src/main.js" --bundle --minify --format=esm --target=es2022 --define:ADS=$ads --outfile="$out/game.js" --log-level=warning
cp "$here/index.html" "$here/CREDITS.txt" "$out/"; cp -r "$here/fonts" "$out/"
cp "$here"/../../games/coin3d/*.webp "$here"/../../games/coin3d/*.dat "$out/coin3d/"
cp "$here"/coin3d/*.webp "$out/coin3d/"        # signs without another site's name
rm -f "$out.zip"; (cd "$out" && zip -qr "$out.zip" .)
