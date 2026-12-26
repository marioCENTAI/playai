// The free puzzles, by room and by how hard they are (level 1 to 3). A make() puzzle gets new numbers every time.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), one = a => a[R(0, a.length - 1)];
const roman = n => [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, t]) => { while (n >= v) { s += t; n -= v; } return s; }, '');
const clock = m => { m = ((m - 60) % 720 + 720) % 720 + 60; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
const shift = (w, k) => [...w.toUpperCase()].map(c => String.fromCharCode((c.charCodeAt(0) - 65 + k + 26) % 26 + 65)).join(' ');
const time = (name, ask, m, d) => ({ name, ask: `${ask(clock(m), d)} Leave out the dots, so 7:05 is 705.`, answer: clock(m + d).replace(':', ''), hints: ['An hour has 60 minutes.', `First count up to ${clock(Math.ceil(m / 60) * 60)}.`, `It is ${clock(m + d)}.`] });
const seq = (name, ask, a, hints) => ({ name, ask, show: a.slice(0, -1).join(', ') + ', ?', answer: String(a.at(-1)), hints: [...hints, `The answer is ${a.at(-1)}.`] });
const word = (name, ask, answer, hints, also) => ({ name, ask, answer, hints, also });
const num = (name, ask, answer, ...hints) => ({ name, ask, answer: String(answer), hints: [...hints, `The answer is ${answer}.`] });
const lights = n => ({ kind: 'lights', n, name: 'The dancing flames', ask: 'The flames turn green one after another. Remember the order, then tap the candles the same way.', hints: ['Say it out loud as you watch: left, middle, right.', 'Watch it in small groups of two or three.', 'Tap “Watch again” as often as you like.'] });
const blinks = n => ({ kind: 'blinks', n, name: 'The blinking skull', ask: `The skull’s eyes blink a secret code with ${n} numbers. Count the blinks. A long pause means the next number begins.`, hints: ['Count only one number at a time and type it in.', 'Tap “Watch again” as often as you like.', 'No number is bigger than 5.'] });
const books = (name, ask, tap, hints) => ({ name, ask, tap, hints });

export const PUZZLES = {
  hall: {
    candles: [[], [
      () => lights(5),
      () => { const a = R(11, 29), b = R(11, 29); return { name: 'The Roman candles', ask: 'Add the two Roman numbers on the candles.', show: `${roman(a)} + ${roman(b)}`, answer: String(a + b), hints: ['X is 10, V is 5 and I is 1.', `${roman(a)} is ${a}.`, `${a} + ${b} = ${a + b}`] }; },
    ], [
      () => lights(7),
      () => { const t = R(3, 8), b = t + R(5, 9), a = b + t; return num('The two candles', `One candle is ${a} cm tall and burns down 2 cm every hour. The other is ${b} cm tall and burns down 1 cm every hour. After how many hours are they the same height?`, t, `The tall one starts ${t} cm higher.`, 'Every hour it catches up by 1 cm.'); },
    ]],
    bookshelf: [[], [
      () => books('The rainbow lock', 'Push all six books in the order of the rainbow. Start with red.', ['red', 'orange', 'yellow', 'green', 'blue', 'violet'], ['Red, orange, and then…', 'Red, orange, yellow, green, and then…', 'Red, orange, yellow, green, blue, violet.']),
      () => { const w = one(['ghost', 'castle', 'night', 'candle']); return { name: 'The secret alphabet', ask: 'Every letter in this word moved one step forward in the alphabet. Move each one back. What is the word?', show: shift(w, 1), answer: w, hints: ['B goes back to A, and C goes back to B.', `The first letter is ${w[0].toUpperCase()}.`, `The word is ${w.toUpperCase()}.`] }; },
    ], [
      () => books('The painter’s books', 'Push three books. First the colour you need for both orange and green. Then the other colour in orange. Then the other colour in green.', ['yellow', 'red', 'blue'], ['Orange is red mixed with yellow.', 'Green is blue mixed with yellow.', 'Yellow, red, blue.']),
      () => books('The librarian’s rule', 'Go through the rainbow backwards, from violet to red. Push only the books whose colour has fewer than six letters.', ['blue', 'green', 'red'], ['Violet, orange and yellow have six letters.', 'That leaves blue, green and red.', 'Blue, green, red.']),
      () => { const w = one(['shadow', 'dragon', 'secret', 'window']); return { name: 'The old alphabet', ask: 'Every letter in this word moved three steps forward in the alphabet. What is the word?', show: shift(w, 3), answer: w, hints: ['D goes back to A, and E goes back to B.', `The first letter is ${w[0].toUpperCase()}.`, `The word is ${w.toUpperCase()}.`] }; },
    ]],
    portrait: [[], [
      () => word('The Count’s joke', 'The Count asks: “What gets bigger the more you take away from it?”', 'hole', ['You can make one with a spade.', 'It is empty inside.', 'A HOLE!'], ['pit', 'ditch']),
      () => { const y = R(1561, 1589), a = R(27, 58); return num('The painted date', `The Count was born in ${y}. The painter finished this picture ${a} years later. In what year was that?`, y + a, `Add ${a} to ${y}.`, `${y} + ${Math.floor(a / 10) * 10} = ${y + Math.floor(a / 10) * 10}`); },
    ], [
      () => word('The other portrait', 'The Count points at a painting: “I have no brothers or sisters. But that man’s father is my father’s son.” Who is the man? The Count’s…', 'son', ['Who is “my father’s son” if the Count has no brothers?', 'It is the Count himself. So the Count is that man’s father.', 'It is his SON.']),
      () => { const b = R(1, 4), d = R(2, 5), a = b + d; return num('The number in the frame', `A number with two digits is hidden in the frame. The digits add up to ${a + b}. The first digit is ${d} more than the second. What is the number?`, a * 10 + b, `Find two digits that add up to ${a + b}.`, `The second digit is ${b}.`); },
    ]],
    fire: [[
      () => { const a = R(2, 4), h = R(4, 9); return num('The hungry fire', `This fire eats ${a} logs every hour. There are ${a * h} logs left. How many hours will it burn?`, h, `Count in steps of ${a} until you reach ${a * h}.`, `${a * h} ÷ ${a} = ?`); },
      () => word('The whispering fire', 'The fire crackles: “Feed me and I live. Give me a drink and I die. What am I?”', 'fire', ['Its food is wood.', 'You are looking at it.', 'It is FIRE!'], ['flame', 'flames']),
    ], [
      () => time('The Count’s soup', (t, d) => `The soup went on the fire at ${t}. It needs ${d} minutes. What time is it ready?`, R(3, 9) * 60 + R(7, 10) * 5, R(6, 11) * 5),
      () => { const h = R(3, 5), s = 10 * 2 ** h; return num('The cooling pot', `A pot is ${s} degrees hot. Every hour it loses half of its heat. After how many hours is it 10 degrees?`, h, `After one hour it is ${s / 2} degrees.`, `After two hours it is ${s / 4} degrees.`); },
    ], [
      () => { const n = R(2, 4), k = R(2, 3); return num('The castle cooks', `${n} cooks bake ${n} pies in ${n} hours. How many pies do ${n * k} cooks bake in ${n * k} hours?`, n * k * k, `One cook needs ${n} hours for one pie.`, `In ${n * k} hours, one cook bakes ${k} pies.`); },
      () => num('The last logs', 'Boo burns half of the logs, and then one more. After that, 6 logs are left. How many logs were there at the start?', 14, 'Work backwards. Put the one extra log back first.', '7 logs were half of them.'),
    ]],
    chair: [[
      () => { const a = R(2, 7), b = R(2, 5); return num('The long nap', `The Count sat down at ${a} o’clock and slept for ${b} hours. At what hour did he wake up?`, a + b, `Count ${b} hours on from ${a}.`, `${a} + ${b} = ?`); },
      () => word('The tired riddle', 'A note is stuck to the chair: “I have four legs and a back, but I can’t walk.” What am I?', 'chair', ['You don’t stand on it.', 'It is right in front of you.', 'A CHAIR!'], ['seat', 'armchair', 'throne']),
    ], [
      () => word('The note in the cushion', 'A note is hidden in the cushion: “I have teeth, but I can’t bite. What am I?”', 'comb', ['You use it in the morning.', 'It is good for your hair.', 'A COMB!'], ['zip', 'zipper', 'saw', 'hairbrush', 'rake']),
      () => { const p = R(3, 9) * 20, q = one([10, 25, 50]); return num('The price tag', `The price tag is still on. The chair cost ${p} coins, but the Count got ${q}% off. How many coins did he pay?`, p - p * q / 100, `${q}% of ${p} is ${p * q / 100}.`, `${p} − ${p * q / 100} = ?`); },
    ], [
      () => word('The four guests', 'Four guests sit in a row. Dan sits first on the left. Ada is not at an end. Ben sits right after Cora. Who sits last?', 'ben', ['Ben and Cora sit next to each other.', 'The order starts with Dan, then Ada.', 'Dan, Ada, Cora, BEN.']),
      () => word('The strange word', 'What five-letter word becomes shorter when you add two letters to it?', 'short', ['The answer is in the question, almost.', 'Add E and R to the end.', 'SHORT becomes shorter!']),
    ]],
    window: [[
      () => { const a = R(6, 9), b = R(2, 5); return num('The night flight', `${a} bats fly past the window. Then ${b} of them turn back. How many wings do the other bats have?`, (a - b) * 2, `${a - b} bats are left.`, 'Every bat has 2 wings.'); },
      () => word('The night light', '“I change my shape every night, but I’m always round. What am I?”', 'moon', ['Look up at night.', 'Wolves howl at it.', 'The MOON!'], ['themoon']),
    ], [
      () => { const [a, b, c] = one([[4, 6, 12], [6, 8, 24], [6, 9, 18], [8, 12, 24], [4, 10, 20], [10, 15, 30]]); return num('The two bells', `Outside, one bell rings every ${a} minutes and the other every ${b} minutes. They just rang together. In how many minutes will they ring together again?`, c, `Count up in steps of ${b}.`, `Which of those numbers can you also reach in steps of ${a}?`); },
      () => word('The traveller', '“I travel all around the world, but I always stay in one corner. What am I?”', 'stamp', ['It is small and has a picture on it.', 'You find it on a letter.', 'A STAMP!']),
    ], [
      () => { const h = one([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]); return num('The clock in the glass', `You see a clock in the window, but it is a mirror image. In the mirror it says ${h} o’clock. What hour is it really?`, 12 - h, 'A mirror swaps left and right. The 12 stays at the top.', 'The 3 and the 9 change places. What about the others?'); },
      () => { const m = R(14, 16) * 30; return time('The late moon', t => `The moon comes up 50 minutes later every night. Tonight it came up at ${t}. What time will it come up three nights from now?`, m, 150); },
    ]],
    carpet: [[
      () => { const a = R(2, 9), d = R(3, 6); return seq('The woven numbers', 'Numbers are woven into the carpet. What comes next?', [0, 1, 2, 3, 4].map(i => a + d * i), ['Look at the step from one number to the next.', `Each number is ${d} more.`]); },
      () => { const n = one([10, 13, 16]); return word('The threads', `The threads repeat: red, blue, blue, red, blue, blue, and so on. What colour is thread number ${n}?`, 'red', ['Every group has three threads.', 'Threads 1, 4 and 7 are red.', 'It is RED.']); },
    ], [
      () => { const a = R(2, 9), l = [a]; for (let i = 1; i < 6; i++) l.push(l.at(-1) + i); return seq('The growing pattern', 'The pattern grows in its own way. What comes next?', l, ['The steps get bigger each time.', 'Add 1, then 2, then 3, then 4, and then…']); },
      () => { const w = R(4, 8), h = R(3, 6); return num('The golden edge', `The carpet is ${w} metres long and ${h} metres wide. How many metres of golden thread go all the way around it?`, 2 * (w + h), 'It has two long sides and two short sides.', `${w} + ${h} + ${w} + ${h} = ?`); },
    ], [
      () => num('The squares', 'The pattern is a big square made of 3 rows with 3 small squares each. How many squares of every size can you count?', 14, 'There are 9 small ones and 1 big one.', 'Don’t forget the squares made of four small ones. There are 4.'),
      () => { const l = [R(2, 5)]; for (let i = 1; i < 5; i++) l.push(l.at(-1) * 2 + 1); return seq('The magic weave', 'This pattern does two things at every step. What comes next?', l, ['Double it, and then do a little more.', 'Double the number and add 1.']); },
    ]],
  },
  dungeon: {
    chest: [[], [
      () => { const k = R(3, 9); return num('The shared treasure', `You find ${12 * k} coins. You give away half. Then you spend a third of what is left. How many coins do you still have?`, 4 * k, `Half of ${12 * k} is ${6 * k}.`, `A third of ${6 * k} is ${2 * k}.`); },
      () => { const p = R(12, 24), n = R(2, 3), q = p * n > 50 ? 100 : 50; return num('The key seller', `A key costs ${p} coins. You buy ${n} keys and pay with a bag of ${q} coins. How many coins do you get back?`, q - p * n, `${n} keys cost ${p * n} coins.`, `${q} − ${p * n} = ?`); },
    ], [
      () => { const b = R(1, 6) * 100; return num('The hungry debt', `You borrow ${b} coins from a goblin. Every week the debt grows by 10% of what you owe. How many coins do you owe after 2 weeks?`, b * 1.21, `After one week you owe ${b * 1.1} coins.`, `Now add 10% of ${b * 1.1}.`); },
      () => num('The false coin', 'Nine coins look the same, but one is a little lighter. You have scales with two sides. How many weighings do you need to be sure which one it is?', 2, 'Start with three coins on each side.', 'After that you know which three coins to look at.'),
    ]],
    skeleton: [[], [
      () => blinks(2),
      () => word('The hollow voice', 'The skeleton whispers: “The more of me there is, the less you see. What am I?”', 'darkness', ['Candles chase it away.', 'It comes when the sun goes down.', 'DARKNESS!'], ['dark', 'thedark', 'fog', 'night']),
    ], [
      () => blinks(4),
      () => word('The bony riddle', 'The skeleton rattles: “I have one eye, but I can’t see. What am I?”', 'needle', ['It is small and sharp.', 'You use it with thread.', 'A NEEDLE!'], ['aneedle', 'storm', 'hurricane']),
    ]],
    chains: [[], [
      () => { const a = R(1, 5); return seq('The heavy links', 'Numbers are scratched on the links. What comes next?', [0, 1, 2, 3, 4].map(i => (a + i) ** 2), [`Try ${a} × ${a}, then ${a + 1} × ${a + 1}.`, 'Every number is a number times itself.']); },
      () => { const [w, t] = one([['budget', 'a plan for your money'], ['savings', 'money you keep for later'], ['wallet', 'a place to keep your notes and coins']]); return { ...word('The mixed-up letters', `The letters on the chain spell ${t}. What is the word?`, w, [`It starts with ${w[0].toUpperCase()}.`, `It ends with ${w.at(-1).toUpperCase()}.`, `${w.toUpperCase()}!`]), exact: true }; },
    ], [
      () => { const l = [R(2, 4), R(5, 8)]; while (l.length < 7) l.push(l.at(-1) + l.at(-2)); return seq('The long chain', 'Each link is made from the ones before it. What comes next?', l, ['Look at two links at a time.', 'Add the last two numbers.']); },
      () => seq('The stubborn numbers', 'These numbers can’t be shared out equally, except by 1 and by themselves. What comes next?', [5, 7, 11, 13, 17], ['9 is missing because 3 × 3 = 9.', '14, 15 and 16 can all be shared out. So…']),
    ]],
    cage: [[
      () => { const a = R(2, 4), b = R(2, 4), d = R(3, 5); return num('The dragon’s menu', `The dragon ate ${a} apples every morning and ${b} every evening. How many apples did it eat in ${d} days?`, (a + b) * d, `That makes ${a + b} apples a day.`, `${a + b} × ${d} = ?`); },
      () => word('The old tenant', 'Someone else lives here now. “I sleep upside down and fly at night. What am I?”', 'bat', ['It has wings, but it is not a bird.', 'Vampires like to turn into one.', 'A BAT!'], ['abat', 'bats']),
    ], [
      () => { const d = R(2, 5), b = R(3, 6); return num('Dragons and bats', `The cage once held baby dragons with 4 legs and bats with 2 legs. The guard counted ${d + b} heads and ${4 * d + 2 * b} legs. How many dragons were there?`, d, `If they were all bats, there would be ${2 * (d + b)} legs.`, 'Every dragon adds 2 extra legs.'); },
      () => word('The rain riddle', '“I go up when the rain comes down. What am I?”', 'umbrella', ['You hold it in your hand.', 'It keeps you dry.', 'An UMBRELLA!'], ['anumbrella']),
    ], [
      () => { const h = R(7, 12); return num('The climbing dragon', `A dragon climbs out of a hole ${h} metres deep. Every day it climbs 3 metres. Every night it slides back 2 metres. On which day does it reach the top?`, h - 2, 'It gains 1 metre for each full day and night.', 'On the last day it climbs 3 metres and does not slide back.'); },
      () => word('The locked riddle', '“The person who makes me doesn’t need me. The person who buys me doesn’t use me. The person who uses me never sees me. What am I?”', 'coffin', ['Dracula sleeps in one.', 'It is a long wooden box.', 'A COFFIN!'], ['acoffin', 'grave']),
    ]],
    barrels: [[
      () => { const a = R(4, 8), d = R(4, 9); return num('The leaking barrel', `A barrel holds ${a * d} cups of water and loses ${a} cups a day. After how many days is it empty?`, d, `Count in steps of ${a} until you reach ${a * d}.`, `${a * d} ÷ ${a} = ?`); },
      () => { const a = R(3, 6), b = R(4, 8), c = R(2, 3); return num('The pickled cabbages', `There are ${a} barrels with ${b} cabbages in each. The cook takes ${c}. How many cabbages are left?`, a * b - c, `${a} × ${b} = ${a * b}`, `${a * b} − ${c} = ?`); },
    ], [
      () => { const e = R(3, 8), w = R(9, 15); return num('The heavy barrel', `A full barrel weighs ${e + 2 * w} kilos. When it is half full, it weighs ${e + w} kilos. How much does the empty barrel weigh?`, e, `Half of the water weighs ${w} kilos.`, `Take ${w} kilos away from the half-full barrel.`); },
      () => word('The barrel’s riddle', '“You can see me in water, but I never get wet. What am I?”', 'reflection', ['Look into a still lake.', 'A mirror shows it too.', 'A REFLECTION!'], ['areflection', 'yourreflection', 'image']),
    ], [
      () => num('The two jugs', 'You fill a 5-litre jug and pour it into a 3-litre jug until that is full. You empty the small jug and pour in what is left. Then you fill the big jug again and top up the small one. How many litres are in the big jug?', 4, 'After the first pour, 2 litres are left in the big jug.', 'The small jug now has 2 litres, so only 1 more fits in.'),
      () => { const n = R(3, 5); return num('The four taps', `One tap fills a barrel in ${n * 2} minutes. How many minutes do two of these taps need to fill three barrels?`, n * 3, `Two taps fill one barrel in ${n} minutes.`, `${n} × 3 = ?`); },
    ]],
    bench: [[
      () => time('The long lunch', (t, d) => `The guard went to lunch at ${t} and said: “Back in ${d} minutes!” What time was that?`, one([11, 12, 1]) * 60 + R(5, 9) * 5, R(7, 11) * 5),
      () => { const a = R(3, 6), b = R(2, 4); return num('The snoring guards', `${a} guards sat on benches. Every guard had ${b} keys. One guard lost all his keys. How many keys were left?`, (a - 1) * b, `Only ${a - 1} guards still had keys.`, `${a - 1} × ${b} = ?`); },
    ], [
      () => word('The guard’s week', 'The guard works three nights and then rests one night, again and again. His first working night is Monday. On which day is his second night off?', 'monday', ['His first night off is Thursday.', 'Then he works Friday, Saturday and Sunday.', 'It is MONDAY.']),
      () => { const n = R(4, 7); return num('The guards’ greeting', `${n} guards meet, and everyone shakes hands with everyone else once. How many handshakes is that?`, n * (n - 1) / 2, `The first guard shakes ${n - 1} hands.`, `The second has ${n - 2} new hands to shake, and so on down to 1.`); },
    ], [
      () => word('The three guards', 'Ann says: “Bob is lying.” Bob says: “Cal is lying.” Cal says: “Ann and Bob are both lying.” Only one of them tells the truth. Who?', 'bob', ['Try it out: what if Ann told the truth?', 'Then Cal would be telling the truth too. That is one too many.', 'It is BOB.']),
      () => { const d = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], i = R(0, 6), C = s => s[0].toUpperCase() + s.slice(1); return word('The guard’s calendar', `The day before yesterday was ${C(d[i])}. What day will it be the day after tomorrow?`, d[(i + 4) % 7], [`Yesterday was ${C(d[(i + 1) % 7])}.`, `Today is ${C(d[(i + 2) % 7])}.`, `It is ${d[(i + 4) % 7].toUpperCase()}.`]); },
    ]],
    window: [[
      () => word('The heavy question', 'What weighs more: a kilo of iron or a kilo of feathers? Or are they the…', 'same', ['Read how much each one weighs.', 'A kilo is a kilo.', 'They are the SAME.'], ['equal', 'neither', 'both']),
      () => { const a = R(5, 9), b = R(2, 4); return num('The window bars', `The guard paints ${b} bars every day. There are ${a * b} bars in the castle. How many days does it take?`, a, `Count in steps of ${b}.`, `${a * b} ÷ ${b} = ?`); },
    ], [
      () => { const w = one(['key', 'moon', 'gold', 'bat', 'owl']); return { name: 'The scratched numbers', ask: 'A prisoner scratched numbers into the stone. A is 1, B is 2, C is 3, and so on. What is the word?', show: [...w].map(c => c.charCodeAt(0) - 96).join('  '), answer: w, hints: ['Count through the alphabet on your fingers.', `The first letter is ${w[0].toUpperCase()}.`, `The word is ${w.toUpperCase()}.`] }; },
      () => time('The night train', (t, d) => `A ghost train passes at ${t}. The next one comes ${d} minutes later. What time is that?`, R(4, 9) * 60 + R(6, 11) * 5, R(13, 20) * 5),
    ], [
      () => { const w = one(['escape', 'tunnel', 'prison', 'silver']); return { name: 'The prisoner’s code', ask: 'The prisoner moved every letter two steps back in the alphabet, so nobody could read it. What is the word?', show: shift(w, -2), answer: w, hints: ['Move each letter two steps forward again.', `The first letter is ${w[0].toUpperCase()}.`, `The word is ${w.toUpperCase()}.`] }; },
      () => word('The way out', '“Rich people need me. Poor people have me. If you eat me, you starve. What am I?”', 'nothing', ['What does a rich person need?', 'Look into an empty pocket.', 'NOTHING!']),
    ]],
    fire: [[
      () => word('The coal riddle', '“I’m black when you buy me, red when you use me and grey when you throw me away. What am I?”', 'coal', ['Look into the fire bowl.', 'It is dug out of the ground.', 'COAL!'], ['charcoal', 'coals']),
      () => { const a = R(3, 6); return num('Boo’s marshmallows', `Boo toasts ${a} marshmallows at a time. How many can Boo toast in 4 rounds, if 2 fall into the fire?`, a * 4 - 2, `${a} × 4 = ${a * 4}`, `${a * 4} − 2 = ?`); },
    ], [
      () => word('The smoke riddle', '“I have no wings, but I fly. I have no eyes, but I can make you cry. What am I?”', 'smoke', ['Fires make it.', 'It goes up the chimney.', 'SMOKE!'], ['cloud', 'thesmoke']),
      () => { const n = R(3, 6); return num('The pot of eggs', `One egg needs ${n} minutes in boiling water. How many minutes do 5 eggs need in the same pot at the same time?`, n, 'They all go in together.', 'Nobody has to wait for anybody.'); },
    ], [
      () => { const g = R(2, 4), a = R(3, 4), b = R(6, 8); return num('The fire bell', `A bell strikes ${a} times in ${g * (a - 1)} seconds. How many seconds does it need to strike ${b} times?`, g * (b - 1), 'Count the gaps between the strikes, not the strikes.', `There are ${a - 1} gaps in the first one, so each gap lasts ${g} seconds.`); },
      () => { const a = R(2, 4), k = R(3, 5); return num('The coal bags', `Two bags hold ${a * (k + 1)} coals together. One bag holds ${k} times as many as the other. How many coals are in the small bag?`, a, `Think of ${k + 1} equal parts.`, `${a * (k + 1)} ÷ ${k + 1} = ?`); },
    ]],
  },
};
