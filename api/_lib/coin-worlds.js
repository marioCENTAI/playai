// Coin Dash in 3D: what is in the four Pro worlds
const T = ['rock_c', 'rock_n', 'sign_c'];
export const COIN_WORLDS_3D = {
  worlds: [
    { id: 'volcano', name: 'Volcano', length: 1080, v0: 13, v1: 18.4, gap: 24, song: 'volcano', chunks: ['volcano0', 'volcano1'], range: 2, look: 'LAND', expo: 1.15, glow: .42, vig: .6, fogC: [.105, .030, .018], tone: [1.05, .98, .96], tex: [...T, 'slab_c', 'slab_n'],
      low: ['v_low'], high: ['v_high'], block: ['v_rock', 'v_cols'], long: 'v_long', moving: ['v_roll'], start: 'Debt burns here. Keep off the lava rocks and reach the finish line.',
      land: { sun: [-.45, .70, -.55], sunC: [1.25, .62, .42], skyC: [.36, .17, .15], fireC: [3.0, .95, .20], zen: [.045, .014, .018], hor: [.62, .15, .045], fog: .0088, shadow: .32, dust: [.9, .25, .05] } },
    { id: 'space', name: 'Outer Space', length: 1160, v0: 13.6, v1: 19.4, gap: 24, song: 'space', chunks: ['space0', 'space1'], range: 2, look: 'LAND', expo: .80, glow: .28, vig: .5, fogC: [.012, .013, .022], tone: [1, 1, 1.03], tex: [...T, 'sand_c', 'sand_n'],
      low: ['s_low'], high: ['s_high'], block: ['s_crate', 's_sat'], long: 's_long', moving: ['s_roll'], start: 'Run across the moon base. Even up here, loans and bills are in the way.',
      land: { sun: [-.62, .55, .30], sunC: [2.05, 1.98, 1.88], skyC: [.16, .19, .30], fireC: [.35, .95, 1.25], zen: [.012, .014, .028], hor: [.05, .06, .10], fog: .0042, shadow: .62, dust: [.30, .30, .33] } },
    { id: 'desert', name: 'Desert', length: 1240, v0: 14.2, v1: 20.2, gap: 25, song: 'desert', chunks: ['desert0', 'desert1'], range: 2, look: 'LAND', expo: .66, glow: .28, vig: .45, fogC: [.86, .74, .58], tone: [1.03, 1, .96], tex: [...T, 'sand_c', 'sand_n', 'slab_c', 'slab_n', 'bark_c', 'bark_n'],
      low: ['d_low'], high: ['d_high'], block: ['d_block', 'd_cact'], long: 'd_long', moving: ['d_roll'], start: 'A long, hot road. Save as you go and watch out for debt.',
      land: { sun: [-.60, .62, .35], sunC: [3.1, 2.5, 1.6], skyC: [.50, .66, .92], fireC: [1, .6, .3], zen: [.03, .27, 1.15], hor: [.80, .90, .98], fog: .0050, shadow: .56, dust: [.75, .55, .32] } },
    { id: 'ice', name: 'Ice World', length: 1320, v0: 14.8, v1: 21, gap: 25, song: 'ice', chunks: ['ice0', 'ice1'], range: 2, look: 'LAND', expo: .95, glow: .30, vig: .5, fogC: [.085, .16, .30], tone: [.98, 1, 1.04], tex: [...T, 'sand_n', 'bark_c', 'bark_n'],
      low: ['i_low'], high: ['i_high'], block: ['i_block', 'i_man'], long: 'i_long', moving: ['i_roll'], start: 'The fastest world of all. Don’t let your savings freeze.',
      land: { sun: [.50, .60, -.40], sunC: [.68, .85, 1.25], skyC: [.26, .40, .70], fireC: [2.1, 1.35, .85], zen: [.008, .018, .055], hor: [.10, .22, .40], fog: .0062, shadow: .38, dust: [.6, .7, .85] } },
  ],
  size: {
    v_low: [.98, .4, 0, .86, 'debt'], v_high: [.98, .2, 1.14, 2.5, 'loan'], v_rock: [.95, .9, 0, 2, 'bills'], v_cols: [.95, .7, 0, 2, 'spend'], v_long: [.98, 4.6, 0, 2.2, 'collector'], v_roll: [.88, .8, 0, 1.8, 'debt'],
    s_low: [.98, .2, 0, .95, 'debt'], s_high: [.98, .2, 1.18, 2.5, 'loan'], s_crate: [.95, .5, 0, 1.9, 'bills'], s_sat: [.95, .5, 0, 2, 'spend'], s_long: [1, 4.6, 0, 2.6, 'collector'], s_roll: [.88, .8, 0, 1.9, 'debt'],
    d_low: [.98, .35, 0, .85, 'debt'], d_high: [.98, .2, 1.2, 2.5, 'loan'], d_block: [.95, .55, 0, 1.9, 'bills'], d_cact: [.92, .6, 0, 2, 'spend'], d_long: [.98, 4.6, 0, 2.9, 'collector'], d_roll: [.88, .8, 0, 1.8, 'debt'],
    i_low: [.98, .35, 0, .88, 'debt'], i_high: [.98, .2, 1.2, 2.5, 'loan'], i_block: [.95, .55, 0, 1.9, 'bills'], i_man: [.75, .6, 0, 2.2, 'spend'], i_long: [.95, 4.6, 0, 2.2, 'collector'], i_roll: [.88, .8, 0, 1.8, 'debt'],
  },
};
