// Coin Dash levels 3 to 6 and the last room of Haunted Castle.
import { COIN_WORLDS_3D } from './coin-worlds.js';
import { CASTLE_NIGHTS } from './castle-nights.js';

export const COIN_LEVELS = {
  three: COIN_WORLDS_3D,
  levels: [
    {id:2,name:'Volcano',emoji:'🌋',color:'#ef4444',speed:6.0,grav:0.55,desc:'Age 26',unlocked:true,diff:'medium-hard', bgColors:['#1a0000','#2d0500','#000'],groundColor:'#7f1d1d', skyElements:'embers',groundDecor:'lava'},
    {id:3,name:'Space',emoji:'🚀',color:'#10b981',speed:6.8,grav:0.45,desc:'Age 30',unlocked:true,diff:'hard', bgColors:['#000008','#000818','#000'],groundColor:'#1a2040', skyElements:'nebula',groundDecor:'space'},
    {id:4,name:'Desert',emoji:'🏜️',color:'#f59e0b',speed:7.5,grav:0.58,desc:'Age 33',unlocked:true,diff:'hard', bgColors:['#1a0e00','#2d1800','#000'],groundColor:'#78350f', skyElements:'sand',groundDecor:'desert'},
    {id:5,name:'Ice',emoji:'❄️',color:'#67e8f9',speed:8.5,grav:0.66,desc:'Age 40',unlocked:true,diff:'extreme', bgColors:['#001a20','#002030','#000'],groundColor:'#0e7490', skyElements:'snowflakes',groundDecor:'ice'}
  ]
};

export const CASTLE_TOWER = {
  nights: CASTLE_NIGHTS,
  puzzlePool: [
    { id: 'lightning', name: '⚡ The Storm Clock', object: 'telescope',
      desc: 'Lightning strikes the tower every 4 minutes. The first strike is at 9:00. What time is the sixth strike?',
      visual: '<div style="font-size:44px;margin:8px 0;">⚡</div><div style="font-size:16px;color:#fbbf24;">9:00 → 9:04 → 9:08 → …</div>',
      answer: '920', also: ['920pm', '920am'], hints: ['The first strike is at 9:00, so there are only 5 gaps', '5 gaps of 4 minutes is 20 minutes', 'The answer is 9:20'], points: 300 },
    { id: 'star_price', name: '🔭 The Star Seller', object: 'telescope',
      desc: 'A star map costs 60 coins. Today it is 25% off. How many coins do you pay?',
      visual: '<div style="font-size:44px;margin:8px 0;">🔭</div><div style="font-size:16px;color:#fbbf24;">60 coins, 25% off</div>',
      answer: '45', hints: ['25% is one quarter', 'A quarter of 60 is 15', '60 − 15 = 45'], points: 250 },
    { id: 'shadow', name: '🌙 The Moon\'s Riddle', object: 'telescope',
      desc: 'The moon whispers: "I follow you all day, but I vanish in the dark. What am I?"',
      visual: '<div style="font-size:48px;margin:8px 0;">🌙</div>',
      answer: 'shadow', also: ['myshadow', 'yourshadow'], hints: ['You see me best on a sunny day', 'I copy every move you make', 'Your SHADOW!'], points: 250 },
    { id: 'ravens', name: '🐦‍⬛ The Raven\'s Gold', object: 'raven',
      desc: 'A raven has 10 coins. Every night its gold doubles. How many coins does it have after 3 nights?',
      visual: '<div style="font-size:44px;margin:8px 0;">🐦‍⬛</div><div style="font-size:16px;color:#fbbf24;">10 → 20 → ? → ?</div>',
      answer: '80', hints: ['After one night it has 20', 'After two nights it has 40', 'The answer is 80. Growth on growth adds up fast!'], points: 250 },
    { id: 'promise', name: '🪶 The Raven\'s Riddle', object: 'raven',
      desc: 'The raven croaks: "You can keep me even after you give me to someone. What am I?"',
      visual: '<div style="font-size:48px;margin:8px 0;">🪶</div>',
      answer: 'word', also: ['yourword', 'promise', 'yourpromise', 'apromise', 'myword'], hints: ['You give it when you promise something', 'A trustworthy person always keeps it', 'Your WORD!'], points: 300 },
    { id: 'halves', name: '🐦‍⬛ The Shared Treasure', object: 'raven',
      desc: 'Three ravens share 48 coins. The first takes half. The other two split what is left equally. How many coins does the second raven get?',
      visual: '<div style="font-size:44px;margin:8px 0;">💰</div><div style="font-size:16px;color:#fbbf24;">48 coins, 3 ravens</div>',
      answer: '12', hints: ['Half of 48 is 24', 'Two ravens share the other 24', 'The answer is 12'], points: 250 },
    { id: 'spell', name: '📖 The Backwards Spell', object: 'spellbook',
      desc: 'The spellbook only opens for a word read backwards: T E G D U B. It is a plan for your money. What is the word?',
      visual: '<div style="font-size:28px;letter-spacing:8px;color:#a78bfa;margin:12px 0;">TEGDUB</div>',
      answer: 'budget', hints: ['Read it from right to left', 'It starts with B', 'BUDGET!'], points: 200 },
    { id: 'squares', name: '🔢 The Glowing Numbers', object: 'spellbook',
      desc: 'Numbers glow on the page: 1, 4, 9, 16, ? What comes next?',
      visual: '<div style="font-size:18px;color:#a78bfa;margin:12px 0;">1 → 4 → 9 → 16 → ?</div>',
      answer: '25', hints: ['Look at the gaps: 3, 5, 7…', '1×1, 2×2, 3×3, 4×4…', '5 × 5 = 25'], points: 250 },
    { id: 'footsteps', name: '👣 The Last Riddle', object: 'spellbook',
      desc: 'The last page reads: "The more of them you take, the more you leave behind. What are they?"',
      visual: '<div style="font-size:48px;margin:8px 0;">📖</div>',
      answer: 'footsteps', also: ['steps', 'footstep', 'footprints'], hints: ['You make them when you walk', 'Look behind you on a sandy beach', 'FOOTSTEPS!'], points: 300 }
  ],
  scene: `
    <rect width="400" height="280" fill="#050a1c"/>
    <circle cx="318" cy="48" r="26" fill="#fef9c3"/><circle cx="328" cy="42" r="21" fill="#050a1c"/>
    <path d="M70 0L58 34L74 34L56 78" fill="none" stroke="#fde68a" stroke-width="3"/>
    <path d="M0 120Q200 70 400 120V280H0Z" fill="#111a33"/>
    <path d="M0 150H400M0 180H400M0 210H400M60 118V150M140 104V150M220 100V150M300 106V150M100 150V180M180 150V180M260 150V180M340 150V180" stroke="#1f2b4d"/>
    <rect y="232" width="400" height="48" fill="#0b1124"/>
    <g id="obj-telescope" class="clickable" onclick="clickObject('telescope')">
      <rect x="20" y="140" width="80" height="92" fill="transparent"/>
      <path d="M34 184L82 152L90 164L42 196Z" fill="#b45309"/><path d="M78 148L92 168" stroke="#fbbf24" stroke-width="6"/>
      <path d="M60 180L44 230M60 180L60 230M60 180L78 230" stroke="#94a3b8" stroke-width="4"/>
      <text x="60" y="246" font-size="10" fill="#c4b5fd" text-anchor="middle" font-family="DM Sans">🔭 Telescope</text>
    </g>
    <g id="obj-raven" class="clickable" onclick="clickObject('raven')">
      <rect x="118" y="140" width="64" height="92" fill="transparent"/>
      <path d="M150 196V230M134 230H166" stroke="#78350f" stroke-width="5"/>
      <ellipse cx="150" cy="178" rx="20" ry="16" fill="#312e81"/><circle cx="164" cy="162" r="10" fill="#312e81"/>
      <path d="M173 160L186 164L173 168Z" fill="#fbbf24"/><circle cx="166" cy="160" r="2.5" fill="#fff"/><path d="M134 180L112 196L136 192Z" fill="#1e1b4b"/>
      <text x="150" y="246" font-size="10" fill="#c4b5fd" text-anchor="middle" font-family="DM Sans">🐦‍⬛ Raven</text>
    </g>
    <g id="obj-door" onclick="clickObject('door')">
      <text x="230" y="156" font-size="10" fill="#a78bfa" text-anchor="middle" font-family="DM Sans">🔒 Locked</text>
      <path d="M202 260V192Q202 164 230 164Q258 164 258 192V260Z" fill="#050a1c" stroke="#64748b" stroke-width="3"/>
      <path d="M230 164V260M202 210H258" stroke="#64748b" stroke-width="3"/>
    </g>
    <g id="obj-spellbook" class="clickable" onclick="clickObject('spellbook')">
      <rect x="296" y="160" width="84" height="72" fill="transparent"/>
      <path d="M312 210H364L372 232H304Z" fill="#78350f"/>
      <path d="M338 206Q322 194 304 200V176Q322 170 338 182Q354 170 372 176V200Q354 194 338 206Z" fill="#7c3aed"/>
      <path d="M338 202Q324 191 309 196V180Q324 175 338 186Q352 175 367 180V196Q352 191 338 202Z" fill="#fef3c7"/>
      <path d="M338 186V202" stroke="#a16207"/>
      <text x="338" y="246" font-size="10" fill="#c4b5fd" text-anchor="middle" font-family="DM Sans">📖 Spellbook</text>
    </g>`
};
