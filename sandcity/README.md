# City Under Sand (private test version)

A small robot vacuums away the desert, sells the sand as glass, buys upgrades and uncovers a buried city.
Not linked from the site. Nothing here mentions PlayAI on purpose: it is meant for game sites.

- `src/kit.js` shapes, `world.js` layout, sand and materials, `robot.js`, `main.js` rules and menus, `sound.js`
- `bash build.sh` builds into `/tmp/thaw/out` (needs three 0.170, esbuild, @fontsource/rakkas and @fontsource/baloo-2 in `$TOOLS`); `bash build.sh site` leaves out the test buttons
- `node tools/play.js 22` automatic player, `tools/touch.js` touch test, `tools/looks.js` pictures
- `src/robotdata.js` is made by `tools/robot.py` from `games/coin3d/props.dat`
- Fonts: Rakkas and Baloo 2, SIL Open Font License
