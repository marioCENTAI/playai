#!/bin/sh
# Builds the folder and ZIP to upload to a game site.
# usage: build.sh <output folder>            CrazyGames, first test without ads
#        build.sh <output folder> ads        CrazyGames, full release
#        build.sh <output folder> playgama   Playgama (real audio files, saving and ads through the Playgama Bridge)
# Needs node with esbuild and three in NODE_PATH.
set -e
here=$(cd "$(dirname "$0")" && pwd); out=$1; ads=false; [ "$2" = ads ] && ads=true
site="$here/src/portal.js"; sound="$here/../../games/coin3d/src/sound.js"
[ "$2" = playgama ] && { site="$here/src/portal-playgama.js"; sound="$here/src/sound-files.js"; }
rm -rf "$out"; mkdir -p "$out/coin3d"
"${ESBUILD:-esbuild}" "$here/src/main.js" --bundle --minify --format=esm --target=es2022 --define:ADS=$ads --alias:game-site="$site" --alias:game-sound="$sound" --outfile="$out/game.js" --log-level=warning
cp "$here/index.html" "$here/CREDITS.txt" "$out/"; cp -r "$here/fonts" "$out/"
cp "$here"/../../games/coin3d/*.webp "$here"/../../games/coin3d/*.dat "$out/coin3d/"
cp "$here"/coin3d/*.webp "$out/coin3d/"        # signs without another site's name
for f in volcano space desert ice props_volcano props_space props_desert props_ice bark slab; do rm -f "$out/coin3d/$f"*; done   # worlds this game does not use
if [ "$2" = playgama ]; then
  cp -r "$here/playgama/sound" "$here/playgama/playgama-bridge-config.json" "$out/"
  sed -i 's#https://sdk.crazygames.com/crazygames-sdk-v3.js#https://bridge.playgama.com/v2/stable/playgama-bridge.js#' "$out/index.html"
  printf 'Music and effects: played with the Fluid R3 sound bank by Frank Wen, MIT License.\n' >> "$out/CREDITS.txt"
fi
rm -f "$out.zip"; (cd "$out" && zip -qr "$out.zip" .)
