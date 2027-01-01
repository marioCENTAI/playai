// automatic player: node play.js <minutes> ; runs the real rules fast, without drawing, and prints how the game unfolds
const { chromium } = require('playwright');
(async () => {
  const mins = +process.argv[2] || 5, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 } }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log('CON', m.text()));
  await p.goto('file://' + (process.env.OUT || '/tmp/thaw/out') + '/index.html#test'); await p.waitForFunction(() => window.game, null, { timeout: 60000 });
  const shots = (process.argv[3] || '').split(',').filter(Boolean).map(Number);
  await p.evaluate(() => {
    const g = window.game, W = g.W, dt = 1 / 30; let target = null, n = 0, log = [], seen = '';
    window.run = sec => { const G = g.G(); log = []; for (let i = 0; i < sec * 30; i++, n++) {
      if (n % 12 === 0) { const a = Math.max(0, G.done.findIndex((v, i) => !v && i < G.open)), me = g.me; if (G.load >= g.val('tank') * .99 || (target?.sell && G.load > 0)) { const q = W.areaOf(me.z); target = { x: -6.4, z: -q * 36 - 3, sell: 1 }; } else { let best = 1e9; target = null; for (let j = a * 120 + 2; j < a * 120 + 118; j += 2) for (let i = 1; i < 128; i += 2) { const k = j * 128 + i; if (W.H[k] > .1 && !W.solid[k]) { const d = Math.hypot(W.wx(i) - me.x, W.wz(j) - me.z) - Math.min(1.5, W.H[k]); if (d < best) { best = d; target = { x: W.wx(i), z: W.wz(j) }; } } }
          if (target && W.areaOf(target.z) !== W.areaOf(me.z)) { const b = -Math.max(a, W.areaOf(me.z)) * 36; if (Math.abs(me.x) > 1.5 && Math.abs(me.z - b) > 2) target = { x: 0, z: b + (me.z > b ? 2.5 : -2.5) }; else target = { x: 0, z: target.z < me.z ? me.z - 5 : me.z + 5 }; } }
        // stuck against a wall: sidestep
        if (n % 60 === 0) { window.px ??= 0; if (Math.hypot(me.x - window.px, me.z - window.pz) < .4 && !target?.sell) window.side = 40; else if (Math.hypot(me.x - window.px, me.z - window.pz) < .4) window.side = 40; window.px = me.x; window.pz = me.z; window.sd = Math.random() * 6.28; }
        if (target) { const d = Math.hypot(target.x - me.x, target.z - me.z) || 1; if (window.side > 0) { window.side -= 12; g.set(Math.cos(window.sd), Math.sin(window.sd)); } else g.set((target.x - me.x) / d, (target.z - me.z) / d); } else g.set(0, 0);
        if (n % 60 === 0) { const ks = Object.keys(g.UP).filter(k => G.lv[k] < g.UP[k].max).sort((x, y) => g.price(x) - g.price(y)); if (ks[0] && G.coins >= g.price(ks[0])) g.buy(ks[0]); } }
      g.step(dt); const s = Object.keys(G.found).length + '|' + G.open + '|' + G.done; if (s !== seen) { seen = s; log.push((n / 30 / 60).toFixed(1) + 'm found ' + Object.keys(G.found).slice(-1) + ' open ' + G.open + ' done ' + G.done + ' coins ' + Math.round(G.coins)); } }
      return log.concat('== ' + (n / 1800).toFixed(1) + 'm coins ' + Math.round(G.coins) + ' lv ' + JSON.stringify(G.lv) + ' prog ' + g.prog.map(v => v.toFixed(2)) + ' sold ' + G.stat.sold + ' sand ' + Math.round(G.stat.sand) + ' at ' + g.me.x.toFixed(1) + ',' + g.me.z.toFixed(1)); };
  });
  const snap = async n => { await p.evaluate(() => { document.getElementById('logo').classList.add('off'); for (let i = 0; i < 14; i++) { game.step(1 / 60); game.frame(i < 12 ? .3 : .016); } game.hud(); game.guide(); }); await p.screenshot({ path: `/tmp/thaw/${n}.png` }); };
  await snap('m0'); for (let m = 1; m <= mins; m++) { for (const l of await p.evaluate(() => run(60))) console.log(l); if (shots.includes(m)) await snap('m' + m); } await b.close();
})();
