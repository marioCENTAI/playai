Debt City. The page is games/debt-city.html.
src/ is the game code; game.js is the built file:
  esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=game.js   (needs three 0.188)
props_drive.dat: roadster, traffic, ramps, lamps. props_life.dat: bike, stand, puppy, parcel. props_wear.dat: outfits. shop_*: insides of the eight shops.
Copies from games/coin3d: street0-2, props, props_city, city_env and the road, pave, brick, conc, plast, win, shop and sign pictures.
Credits are the same as games/coin3d/CREDITS.txt.
