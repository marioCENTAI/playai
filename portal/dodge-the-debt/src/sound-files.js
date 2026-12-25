// the same sound controls as games/coin3d/src/sound.js, played from audio files (made by tools/make_sound.py)
// for sites that ask for real music and effect files
const LOOPS = { city: [.1, 66.306897], sea: [.1, 76.9], rain: [.1, 6.1], water: [.1, 6.1] }, AIR = { city: 'rain', sea: 'water' }, MUSIC = .42, LOW = .15, FX = .75;
const SHORT = ['coin0', 'coin1', 'coin2', 'coin3', 'coin4', 'coin5', 'coin6', 'coin7', 'jump', 'hover', 'slide', 'lane', 'land', 'step0', 'step1', 'crash', 'save', 'power', 'win', 'horn', 'click'];
let c, mus, fxg, on = true, low = false, asleep = false, tune = null, tuneName = null, bed = null; const files = {}, ready = {};
const load = n => files[n] ||= fetch(`sound/${n}.mp3`).then(r => { if (!r.ok) throw new Error(n + ' ' + r.status); return r.arrayBuffer(); }).then(b => new Promise((ok, no) => c.decodeAudioData(b, ok, no))).then(b => ready[n] = b).catch(e => { delete files[n]; console.warn('Sound missing', e); });
const level = (g, v, t = .05) => g.gain.setTargetAtTime(v, c.currentTime, t);
function fx(n, vol = 1, rate = 1) { if (!c || !on || c.state !== 'running') return; const b = ready[n]; if (!b) return void load(n); const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g).connect(fxg); s.start(); }
async function loop(n, dest, vol, wanted) { await load(n); const b = ready[n]; if (!b || !wanted()) return null; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true;[s.loopStart, s.loopEnd] = LOOPS[n]; g.gain.value = 0; g.gain.setTargetAtTime(vol, c.currentTime, .12); s.connect(g).connect(dest); s.start(0, LOOPS[n][0]); return { stop() { level(g, 0, .08); s.stop(c.currentTime + .5); } }; }
const wake = () => { if (c && !asleep) c.resume().catch(() => { }); };
let turn = 0;
export const sound = {
  get on() { return on; },
  start() {
    if (c) return wake(); const C = window.AudioContext || window.webkitAudioContext; if (!C) return; c = new C(); mus = c.createGain(); fxg = c.createGain(); mus.gain.value = on ? MUSIC : 0; fxg.gain.value = on ? FX : 0;
    const out = c.createDynamicsCompressor(); mus.connect(out); fxg.connect(out); out.connect(c.destination); SHORT.forEach(load);
  },
  toggle() { on = !on; if (c) { level(mus, on ? low ? LOW : MUSIC : 0); level(fxg, on ? FX : 0); } return on; },
  sleep(z) { asleep = z; if (c) z ? c.suspend() : wake(); },
  play(name) {
    if (!c || tuneName === name) return; this.stop(); const my = ++turn, mine = () => my === turn; tuneName = name;
    loop(name, mus, 1, mine).then(l => { if (l) mine() ? tune = l : l.stop(); }); loop(AIR[name], fxg, .5, mine).then(l => { if (l) mine() ? bed = l : l.stop(); });
  },
  stop() { turn++; tuneName = null; tune?.stop(); bed?.stop(); tune = bed = null; },
  duck(v) { low = v; if (c && on) level(mus, v ? LOW : MUSIC, .15); },
  coin(k) { fx('coin' + Math.min(k, 7), .7); }, jump() { fx('jump'); }, hover() { fx('hover'); }, slide() { fx('slide'); }, land() { fx('land'); }, lane() { fx('lane'); },
  step(k) { fx('step' + (k ? 1 : 0), 1, .94 + Math.random() * .12); }, crash() { fx('crash'); }, save() { fx('save'); }, power() { fx('power'); }, win() { fx('win'); }, horn() { fx('horn'); }, click() { fx('click'); },
};
