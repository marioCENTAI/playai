# Haunted Castle 3D sample: what it is made from

Everything here is free to use on a commercial site.

| Part | Source | Licence |
|---|---|---|
| Armchair (ArmChair_01, Kirill Sannikov), round table (round_wooden_table_02, Ulan Cabanilla), brass vase (brass_vase_01, Rico Cilliers), leather | Poly Haven, through the npm package `fitout-assets` | CC0 |
| Stone photos (rock_05, mossy_rock, sandstone_cracks) | Poly Haven, through the npm package `aframe-enviropacks` | CC0 |
| Wood and cloth photos (WoodFloor041, Fabric026) | ambientCG, through the npm package `aframe-enviropacks` | CC0 |
| 3D engine | three.js | MIT |
| The hall, books, candles, portrait, ghost, light and all sounds | Made for PlayAI | – |

`hall.js` is built from `src/main.js`:
`esbuild src/main.js --bundle --minify --format=esm --target=es2020 --outfile=hall.js` (three 0.180).
`hall.dat` (the room) and `light_*.webp` (the calculated light) come from the Blender scripts kept in the project files under `games-3d/`.
