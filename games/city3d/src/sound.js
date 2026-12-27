// all sound is made in the browser: no audio files to download
let mot, c, out, mus, fxg, noise, on = true, song = null, next = 0, step = 0, timer;
const hz = n => 440 * 2 ** ((n - 69) / 12);
export const sound = {
  get on() { return on; },
  start() {
    if (c) { c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; c = new C();
    out = c.createDynamicsCompressor(); const g = c.createGain(); g.gain.value = .8; out.connect(g).connect(c.destination); mus = c.createGain(); mus.gain.value = on ? .34 : 0; fxg = c.createGain(); fxg.gain.value = on ? .7 : 0; mus.connect(out); fxg.connect(out);
    noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    timer = setInterval(tick, 60);
  },
  toggle() { on = !on; if (c) { mus.gain.setTargetAtTime(on ? .34 : 0, c.currentTime, .05); fxg.gain.setTargetAtTime(on ? .7 : 0, c.currentTime, .05); } return on; },
  sleep(z) { if (c) z ? c.suspend() : c.resume(); },
  play(name) { song = SONGS[name]; step = 0; if (c) next = c.currentTime + .1; air(name); }, stop() { song = null; },
  duck(v) { if (c && on) mus.gain.setTargetAtTime(v ? .12 : .34, c.currentTime, .15); },
  coin(k) { const n = 79 + [0, 2, 4, 7, 9, 12, 14, 16][Math.min(k, 7)]; tone(n, .09, 'square', .10); tone(n + 5, .22, 'triangle', .22, .055); },
  jump() { sweep(260, 620, .20, 'triangle', .28); hiss(.12, 1800, .07); }, hover() { hiss(.32, 900, .22); sweep(180, 330, .3, 'sawtooth', .05); }, slide() { hiss(.45, 1300, .24, 400); }, land() { sweep(130, 60, .12, 'sine', .5); }, lane() { hiss(.10, 2400, .09); },
  yip(v = 1) { sweep(620, 980, .07, 'triangle', .30 * v); setTimeout(() => sweep(560, 900, .08, 'triangle', .26 * v), 130); },
  step(k) { sweep(k ? 150 : 170, 80, .05, 'sine', .11); hiss(.035, 3800, .035); },
  bump(k) { sweep(150, 45, .22, 'sine', .3 + k * .5); hiss(.16 + k * .2, 900, .2 + k * .5, 220); }, beep(hi) { tone(hi ? 84 : 72, hi ? .5 : .16, 'square', .12); }, bad() { [64, 60, 55].forEach((n, i) => tone(n, .3, 'sawtooth', .10, i * .14)); }, cash() { [76, 81, 88].forEach((n, i) => tone(n, .28, 'triangle', .26, i * .07)); hiss(.18, 6000, .12); },
  // engine, tyres and siren run all the time and are turned up and down
  motor(speed, gas, skid, siren) {
    if (!c) return; const t = c.currentTime; if (!mot) { mot = {}; const g = mot.g = c.createGain(), f = mot.f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 2; g.gain.value = 0; mot.o = [1, 1.005, .5].map((k, i) => { const o = c.createOscillator(); o.type = i === 2 ? 'square' : 'sawtooth'; o.connect(f); o.start(); return [o, k]; }); f.connect(g).connect(fxg); const s = c.createBufferSource(), b = c.createBiquadFilter(), h = mot.h = c.createGain(); s.buffer = noise; s.loop = true; b.type = 'bandpass'; b.frequency.value = 1500; b.Q.value = 3; h.gain.value = 0; s.connect(b).connect(h).connect(fxg); s.start(); const so = mot.s = c.createOscillator(), sg = mot.sg = c.createGain(), sf = c.createBiquadFilter(); so.type = 'square'; sf.type = 'lowpass'; sf.frequency.value = 1400; sg.gain.value = 0; so.connect(sf).connect(sg).connect(fxg); so.start(); }
    const gear = speed < 1 ? 0 : (speed % 6.5) / 6.5, f0 = 46 + Math.min(speed, 30) * 1.5 + gear * 34; for (const [o, k] of mot.o) o.frequency.setTargetAtTime(f0 * k, t, .05); mot.f.frequency.setTargetAtTime(260 + Math.max(0, gas) * 520 + speed * 22, t, .08); mot.g.gain.setTargetAtTime(gas < 0 ? 0 : .055 + gas * .045, t, .08); mot.h.gain.setTargetAtTime(skid * .30, t, .05); mot.s.frequency.setTargetAtTime(Math.floor(t * 2.2) % 2 ? 620 : 830, t, .02); mot.sg.gain.setTargetAtTime(siren * .055, t, .1);
  },
  crash() { sweep(190, 38, .55, 'sawtooth', .30); hiss(.6, 700, .75, 160); sweep(90, 30, .7, 'sine', .8); }, save() { [67, 71, 74, 79].forEach((n, i) => tone(n, .25, 'triangle', .24, i * .05)); hiss(.25, 1000, .3); },
  power() { [72, 76, 79, 84, 88].forEach((n, i) => tone(n, .22, 'square', .09, i * .055)); }, win() { [[0, 72], [.12, 76], [.24, 79], [.36, 84], [.6, 79], [.72, 84], [.84, 88]].forEach(([t, n]) => { tone(n, .5, 'triangle', .30, t); tone(n - 12, .5, 'sawtooth', .05, t); }); }, horn() { [55, 59].forEach(n => tone(n, .35, 'sawtooth', .09)); }, click() { tone(84, .06, 'triangle', .15); },
};
function env(g, t, a, v, d) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + a + d); }
function tone(n, d, type, v, w = 0, dest = fxg, cut) { if (!c) return; const t = c.currentTime + w; note(n, t, d, type, v, dest, cut); }
function note(n, t, d, type, v, dest, cut) { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = hz(n); env(g, t, .006, v, d); let last = g; if (cut) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 4; f.frequency.setValueAtTime(cut * 2.4, t); f.frequency.exponentialRampToValueAtTime(cut, t + d); g.connect(f); last = f; } o.connect(g); last.connect(dest); o.start(t); o.stop(t + d + .1); }
function sweep(a, b, d, type, v) { if (!c) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + d); env(g, t, .006, v, d); o.connect(g).connect(fxg); o.start(t); o.stop(t + d + .1); }
function hiss(d, f, v, f2, t = c?.currentTime, dest = fxg, type = 'bandpass') { if (!c) return; const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise; s.loop = true; b.type = type; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); env(g, t, .008, v, d); s.connect(b).connect(g).connect(dest); s.start(t, Math.random()); s.stop(t + d + .1); }
let bed; function air(name) { if (!c) return; bed?.stop(); const s = bed = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise; s.loop = true; f.type = 'lowpass'; f.frequency.value = 5200; g.gain.value = .035; s.connect(f).connect(g).connect(fxg); s.start(); }
const MIN = [0, 7, 12, 15, 19, 15, 12, 7], MAJ = [0, 7, 12, 16, 19, 16, 12, 7];
const SONGS = {
  city: { bpm: 116, roots: [45, 41, 48, 43], arp: MIN, arp2: MAJ, min: [0], drums: true, lead: 'sawtooth', cut: 1500 },
  chase: { bpm: 138, roots: [45, 44, 41, 40], arp: MIN, arp2: MIN, min: [0, 1, 2, 3], drums: true, lead: 'sawtooth', cut: 1900 },
};
function tick() {
  if (!song || !c || c.state !== 'running') { if (c) next = Math.max(next, c.currentTime + .05); return; } const s = 60 / song.bpm / 4; if (next < c.currentTime) next = c.currentTime + .02;
  while (next < c.currentTime + .2) {
    const bar = step >> 4, b = step & 15, root = song.roots[(bar >> 1) % 4], minor = song.min.includes((bar >> 1) % 4), arp = minor ? song.arp : song.arp2;
    if (b % 2 === 0 || b % 8 === 3) note(root - 12 + (b === 14 ? 12 : 0), next, s * 1.7, 'sawtooth', song.soft ? .16 : .26, mus, song.soft ? 260 : 340);
    if (bar > 1 || song.soft) note(root + 12 + arp[b % 8], next, s * 2.2, song.lead, song.soft ? .13 : .06, mus, song.cut);
    if (b === 0) [0, arp[3], 7, 12].forEach(n => note(root + 12 + n, next, s * 15, 'triangle', .055, mus, 1200));
    if (bar > 3 && [0, 3, 6, 10, 12].includes(b)) note(root + 24 + [12, 10, 7, 12, 14][[0, 3, 6, 10, 12].indexOf(b)] - ((bar >> 2) & 1 ? 5 : 0), next, s * 3, 'square', song.soft ? .02 : .035, mus, 1900);
    if (song.drums && bar > 0) { if (b % 8 === 0 || (b === 10 && !song.soft)) { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(140, next); o.frequency.exponentialRampToValueAtTime(44, next + .12); env(g, next, .003, song.soft ? .4 : .75, .2); o.connect(g).connect(mus); o.start(next); o.stop(next + .3); } if (b === 4 || b === 12) hiss(.13, 1700, song.soft ? .10 : .30, 900, next, mus); if (b % 2 === 0) hiss(.03, 8000, b % 4 === 2 ? .12 : .05, 0, next, mus, 'highpass'); }
    next += s; step++;
  }
}
