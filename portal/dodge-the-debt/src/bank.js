// what coins buy, and the goals that pay extra coins
export const UPGRADES = [
  { id: 'fund', name: 'Emergency fund', cost: [150, 500, 1500], text: n => n ? `Start every run with ${n} extra ${n > 1 ? 'shields' : 'shield'}` : 'Start every run with an extra shield' },
  { id: 'interest', name: 'Interest', cost: [80, 200, 450, 900, 1800], text: n => `The coin magnet lasts ${7 + n * 2} seconds` },
  { id: 'jet', name: 'Jet pack', cost: [80, 200, 450, 900, 1800], text: n => n ? `Hover ${n * 25}% longer` : 'Hover for longer after a jump' },
  { id: 'pay', name: 'Pay rise', cost: [120, 300, 700, 1400, 2800], text: n => n ? `Earn ${n * 20}% more coins from every run` : 'Earn more coins from every run' },
];
export const GOALS = [
  { id: 'g1', text: 'Collect 30 coins in one run', of: 'coins', n: 30, pay: 40 },
  { id: 'g2', text: 'Jump 8 times in one run', of: 'jumps', n: 8, pay: 40 },
  { id: 'g3', text: 'Slide 6 times in one run', of: 'slides', n: 6, pay: 40 },
  { id: 'g4', text: 'Run 500 metres', of: 'far', n: 500, pay: 60 },
  { id: 'g5', text: 'Pick up 2 power-ups in one run', of: 'powers', n: 2, pay: 60 },
  { id: 'g6', text: 'Reach level 2', of: 'level', n: 2, pay: 100 },
  { id: 'g7', text: 'Collect 90 coins in one run', of: 'coins', n: 90, pay: 90 },
  { id: 'g8', text: 'Get 20 coins in a row', of: 'chain', n: 20, pay: 90 },
  { id: 'g9', text: 'Slide 15 times in one run', of: 'slides', n: 15, pay: 100 },
  { id: 'g10', text: 'Reach level 3', of: 'level', n: 3, pay: 180 },
  { id: 'g11', text: 'Run 1,000 metres in the ocean', of: 'sea', n: 1000, pay: 180 },
  { id: 'g12', text: 'Pick up 6 power-ups in one run', of: 'powers', n: 6, pay: 160 },
  { id: 'g13', text: 'Collect 220 coins in one run', of: 'coins', n: 220, pay: 200 },
  { id: 'g14', text: 'Jump 40 times in one run', of: 'jumps', n: 40, pay: 200 },
  { id: 'g15', text: 'Reach level 4', of: 'level', n: 4, pay: 300 },
  { id: 'g16', text: 'Get 45 coins in a row', of: 'chain', n: 45, pay: 250 },
  { id: 'g17', text: 'Run 2,500 metres in the ocean', of: 'sea', n: 2500, pay: 400 },
  { id: 'g18', text: 'Score 9,000 points', of: 'score', n: 9000, pay: 400 },
  { id: 'g19', text: 'Collect 450 coins in one run', of: 'coins', n: 450, pay: 500 },
  { id: 'g20', text: 'Reach level 6', of: 'level', n: 6, pay: 700 },
  { id: 'g21', text: 'Run 6,000 metres', of: 'far', n: 6000, pay: 900 },
];
export const activeGoals = done => GOALS.filter(g => !done.includes(g.id)).slice(0, 3);
