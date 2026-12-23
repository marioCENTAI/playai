// what each world is made of, and what gets in the way there
export const WORLDS = [
  {
    id: 'city', name: 'City Streets', age: 18, sea: false, length: 820, v0: 11.2, v1: 15.6, gap: 25, calm: true, song: 'city',
    chunks: ['street0', 'street1', 'street2'], range: 12, look: 'CITY', expo: 1.7, glow: .60, vig: .72, fogC: [.021, .018, .046], tone: [1.02, .98, 1.05],
    tex: ['road_c', 'road_n', 'road_m', 'pave_c', 'pave_n', 'brick_c', 'brick_n', 'brickw_c', 'brickw_n', 'conc_c', 'conc_n', 'plast_c', 'plast_n', 'win_c', 'shop_c', 'sign_c', 'city_env'],
    low: ['low'], high: ['high'], block: ['crates', 'taxi', 'van'], long: 'bus', moving: ['taxi', 'van'], start: 'Dodge the debt, grab the coins and reach the finish line.',
  },
  {
    id: 'sea', name: 'Ocean Deep', age: 22, sea: true, length: 980, v0: 12.4, v1: 17.4, gap: 24, song: 'sea',
    chunks: ['reef0', 'reef1', 'reef2'], range: 2, look: 'SEA', expo: 1.55, glow: .55, vig: .55, fogC: [.02, .16, .26], tone: [1.05, 1, .97],
    tex: ['sand_c', 'sand_n', 'rock_c', 'rock_n', 'sign_c'],
    low: ['coralrow', 'clam'], high: ['jelly', 'mine'], block: ['boulder', 'chestrock', 'mast'], long: 'wreck', moving: ['mine2'], start: 'The seabed is full of debt mines. Jump over, slide under and keep your coins safe.',
  },
];
export const PRO = ['Volcano', 'Outer Space', 'Desert', 'Ice World'];      // these come from the site once PlayAI Pro is on
export const LOOKS = {
  LAND: {
    rock: { c: 'rock_c', n: 'rock_n', b: 1.3 }, basalt: { c: 'rock_c', n: 'rock_n', b: 1.4, r: .55, crack: 1 }, sand: { c: 'sand_c', n: 'sand_n', b: 1.2 }, stone: { c: 'slab_c', n: 'slab_n', b: 1.1, r: .75 }, bark: { c: 'bark_c', n: 'bark_n', b: 1.3 }, snow: { n: 'sand_n', b: .8, snow: 1 }, ice: { ice: 1, r: .12 },
    metal: { r: .36, mt: .35 }, glassd: { r: .08, mt: .6 }, cloth: { r: .8, two: 1 }, leaf: { vl: 1, two: 1, g: 1.35 }, lava: { lava: 1 }, crys: { crys: 1, g: 2.2 }, glow: { em: 1, g: 2.6, two: 1 }, lamp: { em: 1, g: 3.4, two: 1 },
  },
  CITY: {
    road: { c: 'road_c', n: 'road_n', m: 'road_m', wet: 1, b: .8 }, pave: { c: 'pave_c', n: 'pave_n', m: 'road_m', wet: .8 }, paint: { wet: .8, m: 'road_m', up: 1 },
    brick: { c: 'brick_c', n: 'brick_n', b: 1.2 }, brickw: { c: 'brickw_c', n: 'brickw_n', b: 1.1 }, conc: { c: 'conc_c', n: 'conc_n' }, plast: { c: 'plast_c', n: 'plast_n', b: 1.4 }, metal: { r: .32, g: 1.2 }, fab: { r: .8, two: 1, g: 1.15 }, leaf: { r: .5, two: 1, g: 1.6 },
    glow: { em: 1, g: 5, two: 1 }, win: { c: 'win_c', em: 1, g: .95 }, shop: { c: 'shop_c', em: 1, g: 1.35 }, sign: { c: 'sign_c', em: 1, g: 2.6 },
  },
  SEA: {
    sand: { c: 'sand_c', n: 'sand_n', b: 1.2 }, rock: { c: 'rock_c', n: 'rock_n', b: 1.3 }, coral: { vl: 1, g: 1.35 }, weed: { two: 1, sway: 1, vl: 1, g: 2. }, wood: { c: 'rock_c', n: 'rock_n' }, metal: {}, glow: { em: 1, g: 1.4 },
  },
};
// size of each obstacle: half width, half length, bottom, top; kind decides the tip after a crash
export const SIZE = {
  low: [.95, .25, 0, .92, 'debt'], high: [.98, .16, 1.12, 2.4, 'loan'], crates: [.92, .5, 0, 1.9, 'bills'], taxi: [.90, 2.2, 0, 1.5, 'spend'], van: [.98, 2.5, 0, 2.4, 'collector'], bus: [1.05, 4.7, 0, 3, 'bills'],
  coralrow: [.95, .35, 0, .85, 'debt'], clam: [.85, .5, 0, .85, 'spend'], jelly: [.95, .4, 1.12, 2.6, 'loan'], mine: [.95, .4, 1.15, 2.6, 'debt'], mine2: [.8, .8, 0, 1.75, 'collector'], boulder: [.95, .9, 0, 2, 'bills'], chestrock: [.95, .8, 0, 2, 'spend'], mast: [.9, .6, 0, 3, 'bills'], wreck: [1.0, 4.4, 0, 3, 'collector'],
};
export const TIPS = {
  debt: ['Debt is money you borrowed and still have to pay back. Paying off the most expensive debt first saves you the most.', 'A small debt grows if you only pay the minimum. Paying a little extra each month clears it much sooner.', 'Before you borrow, ask how much you will pay back in total, not just per month.'],
  loan: ['A loan costs more than the amount you borrow, because you also pay interest. Borrow €100 at 10% for a year and you give back €110.', 'Two loans of the same size can cost very different amounts. Always compare the interest rate.', 'Fast loans are often the most expensive ones. Waiting and saving can cost nothing at all.'],
  bills: ['Bills come every month, so plan for them first. What is left over is what you can really spend.', 'Write down your regular bills once. Most people find at least one they no longer need.', 'Put money for bills aside on the day you get paid, and they can never surprise you.'],
  spend: ['Try the 24-hour rule: wait a day before you buy something you did not plan. Often you will not want it any more.', 'Small costs add up. €3 a day is more than €1,000 a year.', 'Ask yourself: do I need it, or do I just want it right now?'],
  collector: ['If you cannot pay a bill, talk to the company early. Most will agree to smaller payments.', 'Ignoring a debt does not make it go away. Late fees make it bigger.', 'An emergency fund is money kept for surprises, so that a surprise does not become a debt.'],
  win: ['You reached the finish by avoiding debt and collecting a little at a time. Real saving works the same way.', 'Save first, spend second: move some money to savings on the day you get it.', 'Money that earns interest grows by itself. The earlier you start, the longer it has to grow.', 'The 50/30/20 idea: about half for needs, 30% for wants and 20% for savings.'],
};
