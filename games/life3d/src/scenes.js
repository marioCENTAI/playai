// how every chapter is played: place, time of day, who is there, and what each choice brings
const P = [.40, .24, .98];
export const SUITS = { you: P, boss: [.10, .22, .40], marco: [.95, .45, .08], sofia: [.95, .16, .42], partner: [.06, .58, .52], cousin: [.98, .62, .08], agent: [.10, .48, .22], brother: [.12, .40, .92], banker: [.08, .16, .46], client: [.80, .12, .14] };
const you = (at, pose, wear = [], o = {}) => ({ who: 'you', at, pose, wear, ...o });
export const SCENES = [
  [
    { place: 'bedroom', time: 'night', cast: [you('mid', 'think', ['a_phones'])], items: ['i_case', 'i_grad', 'i_work', 'i_web'] },
    { place: 'flat', time: 'night', cast: [you('mid', 'think', ['a_tie'])], show: 'i_card', items: ['i_beach', 'i_card', 'i_shred', 'i_up'] },
    { place: 'office', time: 'morning', cast: [you('mid', 'idle', ['a_tie'], { turn: .5 }), { who: 'boss', at: 'boss', dz: -.16, pose: 'talk', wear: ['a_glasses', 'a_tie'], sit: .52, turn: -.35 }], show: 'i_cash', items: ['i_beach', 'piggy', 'i_up', 'i_key'] },
    { place: 'bedroom', time: 'night', cast: [you('mid', 'phone', ['a_sleep', 'h_phone'])], items: ['i_cash', 'i_heart', 'piggy', 'i_doc'] },
    { place: 'cafe', time: 'golden', cast: [you('left', 'think', ['a_scarf'], { sit: .50, turn: .95, abs: 1 }), { who: 'sofia', at: 'right', pose: 'talk', wear: ['a_bow'], sit: .50, turn: -.95, abs: 1 }], items: ['i_work', 'i_rocket', 'i_up', 'i_doc'], shift: [-.35, 0] },
    { place: 'flat', time: 'morning', cast: [you('table', 'think', ['a_glasses'], { sit: .50 }), { who: 'partner', at: 'two', pose: 'idle', wear: ['a_scarf', 'h_mug'], turn: -.6, dx: 1.35, dz: -.2 }], items: ['i_house', 'i_clock', 'i_up', 'i_loan'], put: [-.95, .75] },
  ],
  [
    { place: 'flat', time: 'morning', cast: [you('mid', 'idle', ['a_cap'], { turn: .35 }), { who: 'cousin', at: 'two', pose: 'talk', wear: ['a_lei', 'a_glasses'], turn: -.5 }], items: ['i_plane', 'i_work', 'i_web'] },
    { place: 'flat', time: 'night', cast: [you('mid', 'phone', ['a_beanie', 'h_phone'])], show: 'i_car', items: ['i_car', 'piggy', 'i_loan'] },
    { place: 'bedroom', time: 'morning', cast: [you('mid', 'think', ['a_phones'])], show: 'i_cash', items: ['i_cash', 'i_rocket', 'i_doc'] },
    { place: 'flat', time: 'morning', cast: [you('table', 'think', ['h_mug'], { sit: .50 })], items: ['i_down', 'i_up', 'piggy'], put: [-.95, .75] },
    { place: 'park', time: 'golden', cast: [you('mid', 'think', ['a_scarf'], { turn: .5 }), { who: 'partner', at: 'two', pose: 'talk', wear: ['a_bow'], turn: -.5 }], items: ['i_box', 'i_heart', 'i_case'] },
    { place: 'office', time: 'golden', cast: [you('mid', 'think', ['a_glasses'], { turn: .5 }), { who: 'agent', at: 'boss', dz: -.16, pose: 'talk', wear: ['a_tie'], sit: .52, turn: -.35 }], show: 'i_rent', items: ['i_key', 'i_house', 'i_clock'] },
  ],
  [
    { place: 'bedroom', time: 'golden', cast: [you('mid', 'think', ['a_cap'], { turn: .4 }), { who: 'brother', at: 'two', pose: 'talk', wear: ['a_beanie'], turn: -.5 }], items: ['i_web', 'i_shop', 'i_work'] },
    { place: 'flat', time: 'dusk', cast: [you('table', 'think', ['a_phones'], { sit: .50 })], items: ['i_work', 'i_web', 'i_clock'], put: [-.95, .75] },
    { place: 'office', time: 'morning', cast: [you('mid', 'think', ['a_tie'], { turn: .5 }), { who: 'banker', at: 'boss', dz: -.16, pose: 'talk', wear: ['a_glasses', 'a_tie'], sit: .52, turn: -.35 }], show: 'i_loan', items: ['i_grad', 'piggy', 'i_down'] },
    { place: 'airport', time: 'morning', cast: [you('mid', 'think', ['a_pack'])], items: ['i_plane', 'i_web', 'i_heart'] },
    { place: 'cafe', time: 'morning', cast: [you('left', 'think', ['a_glasses'], { sit: .50, turn: .95, abs: 1 }), { who: 'client', at: 'right', pose: 'talk', wear: ['a_tie'], sit: .50, turn: -.95, abs: 1 }], items: ['i_rocket', 'i_idea', 'i_work'], shift: [-.35, 0] },
    { place: 'flat', time: 'dusk', cast: [you('mid', 'think', ['a_glasses', 'a_scarf'])], show: 'i_house', items: ['i_rent', 'i_up', 'i_loan'] },
  ],
];
// where the life ends: a room to rent, a house, or a villa
export const HOMES = [[0, 'homeA', 'A flat of your own'], [20000, 'homeB', 'A house with a garden'], [75000, 'homeC', 'A villa with a pool']];
