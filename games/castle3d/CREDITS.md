# Haunted Castle 3D: what it is made from

Everything here may be used on a commercial site. The skeleton needs a visible credit, which is on the start screen: keep it there.

| Part | Source | Licence |
|---|---|---|
| Armchair (ArmChair_01, Kirill Sannikov), round table (round_wooden_table_02, Ulan Cabanilla), brass vase (brass_vase_01, Rico Cilliers), leather | Poly Haven, through the npm package `fitout-assets` | CC0 |
| Stone photos (rock_05, mossy_rock, sandstone_cracks) | Poly Haven, through the npm package `aframe-enviropacks` | CC0 |
| Wood and cloth photos (WoodFloor041, Fabric026) | ambientCG, through the npm package `aframe-enviropacks` | CC0 |
| Skeleton | Anatomy: BodyParts3D, © The Database Center for Life Science. Modified by open-anatomy-3d (https://github.com/MervinR07/open-anatomy-3d). Changed again here: posed sitting, simplified and recoloured | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 3D engine | three.js | MIT |
| The three rooms, books, candles, portrait, ghost, raven, telescope, light and all sounds | Made for PlayAI | – |

`castle.js` is built from `src/main.js` and `src/rooms.js`:
`esbuild src/main.js --bundle --minify --format=esm --target=es2020 --outfile=castle.js` (three 0.180).
`<room>.dat` (the room) and `<room>_R/G/B.webp` (the calculated light) come from the Blender scripts kept in the project files under `games-3d/`.
The Dark Tower's puzzles are not in these files: they come from `/api/pro?item=castle-tower` for Pro players.
