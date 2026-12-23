import { Mesh, Group, InstancedMesh, InstancedBufferGeometry, InstancedBufferAttribute, BufferGeometry, BufferAttribute, PlaneGeometry, IcosahedronGeometry, SphereGeometry, ShaderMaterial, Matrix4, Vector3, Color, Quaternion, Euler, AdditiveBlending, NormalBlending, BackSide, DynamicDrawUsage, Sphere } from 'three';
import { $, TEST, clamp, lerp, phone, renderer, root, scene, camera, tex, file, T, U, NOISE, LIGHT, sceneryParts, propGeometry, dynamic, shadowMat, film, resize, draw, Q } from './engine.js';
import { Rico, DIRS } from './rico.js';
import { ITEMS, TIPS, SAY, CHALLENGES, TIMES } from './words.js';
import { sound } from './sound.js';

const N = 20, HALF = 10, body = document.body, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'playai_money_snake_best';                           // the same best score as the original game
let best = 0; try { best = Number(localStorage.getItem(KEY)) || 0; } catch (e) { }
const LOOK = {
  slab: { c: 'slab_c', n: 'slab_n', g: .86, r: .72, b: 1.1, paved: 1 }, grass: { c: 'grass_c', n: 'grass_n', g: 1.25, b: 1.2 }, bark: { c: 'bark_c', n: 'bark_n', b: 1.3 }, moss: { c: 'moss_c', n: 'moss_n', b: 1.2 },
  leaf: { vl: 1, two: 1, sway: .014, g: 1.35 }, weed: { vl: 1, two: 1, sway: .05, g: 1.35 }, metal: { r: .45, mt: .6 }, gold: { r: .28, mt: 1 }, glow: { em: 1, g: 3.2, two: 1 }, water: { water: 1 },
};
const add = (o, order = 0) => { o.renderOrder = order; root.add(o); return o; };
const glass = (vs, fs, o = {}) => new ShaderMaterial({ vertexShader: vs, fragmentShader: NOISE + fs, transparent: true, depthWrite: false, blending: AdditiveBlending, ...o, uniforms: { ...U, ...(o.uniforms || {}) } });
const dummy = new Matrix4(), pos = new Vector3(), quat = new Quaternion(), scl = new Vector3(), eul = new Euler();
let G, rico, sets = {}, shades, fx = {}, info, shell;

// ---------------------------------------------------------------- build the garden
async function load() {
  const [g, p] = await Promise.all([file('garden'), file('props'), tex('garden_lm'), tex('garden_gl'), ...['slab', 'grass', 'bark', 'moss'].flatMap(n => [tex(n + '_c'), tex(n + '_n')])]);
  U.gl.value = T.garden_gl; const parts = sceneryParts(g, T.garden_lm, LOOK); info = parts[0].info;
  for (const s of parts) { const m = add(new Mesh(s.geo, s.mat)); m.frustumCulled = false; }
  G = propGeometry(p); sky(); flames(); makeShades(); makeSparks(); fireflies(); rico = new Rico(G, root);
  for (const n in ITEMS) { const im = add(new InstancedMesh(G[n], dynamic(), 40)), sh = add(new InstancedMesh(G[n], shadowMat, 40), 2); for (const m of [im, sh]) { m.frustumCulled = false; m.instanceMatrix.setUsage(DynamicDrawUsage); m.count = 0; } sh.instanceMatrix = im.instanceMatrix; if (n === 'coin' || n === 'star') im.material.uniforms.mood.value.setRGB(.55, .50, .30); if (n === 'gem') im.material.uniforms.mood.value.setRGB(.25, .28, .6); sets[n] = { im, sh }; }
  shell = add(new Mesh(new IcosahedronGeometry(1, 4), glass(`varying vec3 vN, vV, vO; void main(){ vec4 w = modelMatrix*vec4(position,1.); vO = position; vN = mat3(modelMatrix)*normal; vV = cameraPosition-w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`, `varying vec3 vN, vV, vO; uniform float time, on; void main(){ float f = 1.-abs(dot(normalize(vN),normalize(vV))); float s = fbm(vO.xy*3.+time*.5); gl_FragColor = vec4((vec3(.35,.75,1.6)*pow(f,3.)*.9+vec3(.2,.5,1.)*pow(f,1.2)*s*.18)*on,1.); }`, { uniforms: { on: { value: 0 } } })), 6);
}
function sky() {
  const m = add(new Mesh(new SphereGeometry(200, 48, 24), new ShaderMaterial({ side: BackSide, depthWrite: false, uniforms: U, vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position = p; }`, fragmentShader: LIGHT + `varying vec3 vD; void main(){ vec3 d = normalize(vD); float y = max(d.y,0.); vec3 c = mix(hor, zen, pow(y,.55)); float s = max(dot(d,SUN),0.); c += sunC*(pow(s,6.)*.10+pow(s,600.)*6.*(1.-night)+smoothstep(.9994,.9997,s)*2.*night);
      vec2 p = d.xz/(d.y+.16)*1.1; float cl = fbm(p+vec2(time*.006,0.)), k = smoothstep(.50,.80,cl)*smoothstep(.02,.22,d.y); c = mix(c, hor*.65+sunC*(.22+.25*smoothstep(.8,.5,cl))+pow(s,4.)*sunC*.2, k*.75);
      vec2 st = floor(d.xz/(d.y+.4)*130.); c += vec3(.8,.85,1.)*step(.9965,h1(st))*night*(.5+.5*sin(time*2.+h1(st+3.)*40.))*step(.05,d.y)*(1.-k);
      float a = atan(d.x,-d.z); for(int i=0;i<3;i++){ float f = float(i), h = .115-.035*f+.05*fbm(vec2(a*(3.+f*2.)+f*9.,f))+.016*fbm(vec2(a*(34.+f*22.),f+2.)); vec3 tr = mix(vec3(.045,.085,.03),vec3(.02,.045,.012),f*.5)*(sunC*.5+skyC*.6); tr = mix(tr, hor*.75, .62-.24*f); c = mix(c,tr,smoothstep(.004,-.004,d.y-h)); } gl_FragColor = vec4(c,1.); }` })), -10); m.frustumCulled = false;
}
const instanced = (n, fill) => { const g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1), a = new Float32Array(n * 4); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); for (let i = 0; i < n; i++) a.set(fill(i), i * 4); g.setAttribute('seed', new InstancedBufferAttribute(a, 4)); g.instanceCount = n; g.boundingSphere = new Sphere(new Vector3(), 1e5); return g; };
function flames() {
  const F = info.flames.filter(f => f[3] > 0); const m = add(new Mesh(instanced(F.length, i => [F[i][0], F[i][2] - .06, -F[i][1], i * 1.7]), glass(`attribute vec4 seed; varying vec2 vUv; varying float vS; void main(){ vUv = uv; vS = seed.w; vec4 v = viewMatrix*vec4(seed.xyz+vec3(0.,position.y*1.5+.62,0.),1.); v.x += position.x*1.15; gl_Position = projectionMatrix*v; }`,
    `varying vec2 vUv; varying float vS; uniform float time, night; void main(){ vec2 p = vec2((vUv.x-.5)*2.,vUv.y); float t = time*1.7+vS*9.; p.x += (vn(vec2(p.y*3.-t*2.2,vS))-.5)*.75*p.y; float n = fbm(vec2(p.x*2.4+vS,p.y*2.2-t*1.9)); float w = .62*pow(1.-p.y,.7)*smoothstep(-.02,.16,p.y); float f = smoothstep(0.,.45,w-abs(p.x)*(.72+n*.6)+(n-.5)*.42*p.y); f *= smoothstep(1.,.55,p.y+n*.25); vec3 c = mix(vec3(1.,.16,.02),vec3(1.,.62,.16),f); c = mix(c,vec3(1.,.92,.6),pow(f,3.)); gl_FragColor = vec4(c*f*(1.8+2.6*night)+vec3(1.,.4,.1)*pow(max(1.-length((vUv-vec2(.5,.3))*vec2(2.,2.)),0.),2.)*.5*night,1.); }`)), 5); m.frustumCulled = false;
}
function fireflies() {
  const m = fx.flies = add(new Mesh(instanced(phone ? 70 : 120, i => { const a = Math.random() * 6.3, r = 8 + Math.random() * 12; return [Math.cos(a) * r, .4 + Math.random() * 3.2, Math.sin(a) * r, Math.random() * 60]; }), glass(`attribute vec4 seed; varying vec2 vUv; varying float vA; uniform float time; void main(){ vUv = uv*2.-1.; vec3 p = seed.xyz+vec3(sin(time*.5+seed.w)*1.6,sin(time*.8+seed.w*2.)*.5,cos(time*.4+seed.w*1.3)*1.6); vA = pow(.5+.5*sin(time*1.7+seed.w*5.),2.); vec4 v = viewMatrix*vec4(p,1.); v.xy += position.xy*.42; gl_Position = projectionMatrix*v; }`, `varying vec2 vUv; varying float vA; uniform float night; void main(){ float d = length(vUv); gl_FragColor = vec4(vec3(.75,1.,.25)*(pow(max(1.-d,0.),9.)*5.+pow(max(1.-d,0.),2.5)*.16)*vA*night,1.); }`)), 6); m.frustumCulled = false;
}
function makeShades() {                                         // soft contact shadows
  const g = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2); shades = new InstancedMesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: NormalBlending, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    vertexShader: `varying vec2 vUv; varying float vA; void main(){ vUv = uv*2.-1.; vA = instanceMatrix[1][1]; gl_Position = projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 vUv; varying float vA; void main(){ gl_FragColor = vec4(0.,0.,0.,vA*pow(max(1.-length(vUv),0.),1.3)); }` }), 160); shades.frustumCulled = false; add(shades, 1);
}
let nShade = 0; const shade = (x, z, w, a) => { if (nShade < 160) shades.setMatrixAt(nShade++, dummy.compose(pos.set(x, .025, z), quat.identity(), scl.set(w, a, w))); };
function makeSparks() {
  const n = 360, g = instanced(n, () => [0, 0, 0, 0]), A = new Float32Array(n * 4), B = new Float32Array(n * 4); g.setAttribute('at', new InstancedBufferAttribute(A, 4).setUsage(DynamicDrawUsage)); g.setAttribute('co', new InstancedBufferAttribute(B, 4).setUsage(DynamicDrawUsage));
  const vs = `attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*vec4(at.xyz,1.); v.xy += position.xy*at.w; gl_Position = projectionMatrix*v; }`;
  const m = add(new Mesh(g, glass(vs, `varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); float s = pow(max(1.-d,0.),2.)+(pow(max(1.-abs(vUv.x)*7.,0.),2.)*max(1.-abs(vUv.y),0.)+pow(max(1.-abs(vUv.y)*7.,0.),2.)*max(1.-abs(vUv.x),0.))*.8; gl_FragColor = vec4(vC.rgb*s*vC.a*step(.5,1.5-vC.a),1.); }`)), 7); m.frustumCulled = false;
  const L = Array.from({ length: n }, () => ({ t: 0 })); let k = 0;
  fx.spark = (x, y, z, vx, vy, vz, size, life, c, o = {}) => { Object.assign(L[k = (k + 1) % n], { x, y, z, vx, vy, vz, size, life, t: life, c, g: o.g ?? 6, drag: o.drag || 0 }); };
  fx.burst = (x, y, z, n, v, c, size = .2, life = .6, o) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, e = Math.random() * 1.4, w = v * (.4 + Math.random() * .8); fx.spark(x, y, z, Math.cos(a) * Math.cos(e) * w, Math.sin(e) * w * 1.2, Math.sin(a) * Math.cos(e) * w, size * (.6 + Math.random() * .8), life * (.6 + Math.random() * .7), c, o); } };
  fx.step = d => { for (let i = 0; i < n; i++) { const s = L[i]; if (s.t <= 0) { A[i * 4 + 3] = 0; continue; } s.t -= d; s.vy -= s.g * d; const q = Math.exp(-s.drag * d); s.vx *= q; s.vy *= q; s.vz *= q; s.x += s.vx * d; s.y = Math.max(.04, s.y + s.vy * d); s.z += s.vz * d; const u = Math.max(0, s.t / s.life); A.set([s.x, s.y, s.z, s.size * (.4 + .6 * u)], i * 4); B.set([...s.c, u], i * 4); } g.attributes.at.needsUpdate = g.attributes.co.needsUpdate = true; };
}

// ---------------------------------------------------------------- time of day follows the level
let dayAt = 0; const C1 = new Color(), mixC = (u, a, b, k) => u.value.setRGB(...a).lerp(C1.setRGB(...b), k);
function daylight(x) { const L = TIMES.length, i = Math.floor(x) % L, j = (i + 1) % L, k = x - Math.floor(x), a = TIMES[i], b = TIMES[j]; for (const n of ['sunC', 'skyC', 'fireC', 'zen', 'hor']) mixC(U[n], a[n], b[n], k); U.night.value = lerp(a.night, b.night, k); film.uniforms.expo.value = lerp(a.expo, b.expo, k); film.uniforms.tone.value.setRGB(...a.tone).lerp(C1.setRGB(...b.tone), k); }

// ---------------------------------------------------------------- the game
let R0 = 1; const rnd = () => (R0 = (R0 * 16807) % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)], any = a => a[Math.floor(Math.random() * a.length)];
const S = {};
const CELLS = [[-3, -2, 1], [-2, -2, 1], [-1, -2, 2], [-1, -1, 2], [-1, 0, 1], [0, 0, 2], [0, 1, 2]];     // Rico waits here, looking at you
function reset(seed) {
  R0 = seed || (Date.now() % 2147480000) + 1; rico.reset(CELLS); Object.assign(S, { mode: 'ready', t: S.t || 0, q: CELLS.length - .5, len: 4, score: 0, level: 1, lives: 3, items: [], turns: [], shield: 0, safe: 0, stun: 0, v: 0, n: { coin: 0, gem: 0, star: 0, bomb: 0, tax: 0 }, end: 0, grown: 0, combo: 0, comboT: 0, shown: 0 });
  for (let i = 0; i < 6; i++) spawn(false); for (let i = 0; i < 2; i++) spawn(true); hud();
}
const speed = () => 1000 / Math.max(88, 205 - (S.level - 1) * 13);  // steps each second
const kindOf = bad => { const L = Object.entries(ITEMS).filter(([, o]) => !!o.bad === bad && !(o.shield && S.level < 2)); let r = rnd() * L.reduce((s, [, o]) => s + o.weight, 0); for (const [n, o] of L) if ((r -= o.weight) <= 0) return n; return L[0][0]; };
const free = (x, z) => !S.items.some(i => i.x === x && i.z === z && !i.gone) && !rico.on(x, z, S.len + 2);
function spawn(bad) {
  const h = rico.cell(), d = DIRS[h.out ?? 2]; let x, z, t = 0; do { x = Math.floor(rnd() * N) - HALF; z = Math.floor(rnd() * N) - HALF; t++; const fx_ = (x - h.x) * d[0] + (z - h.z) * d[1], fy = Math.abs((x - h.x) * d[1]) + Math.abs((z - h.z) * d[0]); if (free(x, z) && !(fx_ > -1 && fx_ < (bad ? 8 : 3) && fy < 2) && !(bad && S.items.some(i => i.bad && Math.abs(i.x - x) + Math.abs(i.z - z) < 3)) && !(bad && (Math.abs(x + .5) > 9 || Math.abs(z + .5) > 9))) break; } while (t < 80);
  if (t < 80) S.items.push({ n: kindOf(bad), bad, x, z, a: 0, r: rnd() * 6 });
}
function turn(k) {                                              // k: 0 up, 1 right, 2 down, 3 left
  if (S.mode !== 'run' || paused) return; const lastDir = S.turns.length ? S.turns[S.turns.length - 1] : rico.cell().out; if (k === lastDir || (k + 2) % 4 === lastDir) return;
  if (S.turns.length < 2) S.turns.push(k); if (S.turns.length === 1) late();
}
function late() {                                               // just entered a cell: the turn can still happen here
  const h = rico.cell(), f = S.q - rico.top(); if (h.done || f > .30 || S.stun > 0) return; const k = S.turns[0]; if ((k + 2) % 4 === h.in || k === h.in) return; const [x, z] = step1(h, k); if (Math.max(Math.abs(x + .5), Math.abs(z + .5)) > HALF) return; h.out = k; h.done = true; S.turns.shift(); sound.turn();
}
const step1 = (h, k) => [h.x + DIRS[k][0], h.z + DIRS[k][1]], inside = ([x, z]) => Math.max(Math.abs(x + .5), Math.abs(z + .5)) < HALF;
function enter() {                                              // the head moves into the next cell
  const h = rico.cell(), [x, z] = step1(h, h.out), c = rico.push(x, z, h.out);
  if (S.turns.length) { const k = S.turns[0]; if ((k + 2) % 4 !== c.in && inside(step1(c, k))) { c.out = k; c.done = k !== c.in; S.turns.shift(); if (c.done) sound.turn(); } else S.turns.shift(); }
  if (!inside(step1(c, c.out))) {                                // at the wall Rico turns along it, to the side with more room
    const L = [(c.in + 1) % 4, (c.in + 3) % 4].filter(k => inside(step1(c, k))); const room = k => { let n = 0, p = c; while (n < 20) { const q = step1(p, k); if (!inside(q) || rico.on(...q, S.len)) break; p = { x: q[0], z: q[1] }; n++; } return n + (S.turns[0] === k ? 50 : 0); }; c.out = L.sort((a, b) => room(b) - room(a))[0]; c.done = true; sound.turn();
  }
  if (S.safe <= 0 && rico.hits(S.len)) ouch();
}
function ouch() {
  S.lives--; S.stun = 1.05; shake = .5; hurt = 1; sound.ouch(); const p = rico.head; fx.burst(p.x, .6, p.z, 26, 4, [1.4, 1.1, .5], .24, .7); lostLife = 1; hud(); if (S.lives <= 0) { S.mode = 'over'; S.end = 0; sound.stop(); sound.crash(); say(any(SAY.die), 2600); return; }
  say(S.lives === 1 ? 'You bit your own tail! Last life.' : 'You bit your own tail! ' + S.lives + ' lives left.', 2600);
}
let lostLife = 0;
function eat(i) {
  const o = ITEMS[i.n], x = i.x + .5, z = i.z + .5; i.gone = true; S.items.splice(S.items.indexOf(i), 1); S.n[i.n] = (S.n[i.n] || 0) + 1;
  if (o.shield) { S.shield = 8; sound.power(); say(any(SAY.shield)); fx.burst(x, .6, z, 24, 4, [.4, .9, 1.8], .2); spawn(false); }
  else if (o.bad) {
    if (S.shield > 0) { S.shield = 0; sound.save(); say('Insurance covered it. No money lost.'); fx.burst(x, .5, z, 40, 6, [.4, .9, 1.8], .22, .7); pop('Covered', x, z, 'blue'); }
    else { S.len = Math.max(3, S.len - 3); const lost = Math.min(30, S.score); S.score -= lost; shake = i.n === 'bomb' ? .75 : .3; hurt = .7; i.n === 'bomb' ? sound.boom() : sound.rip(); say(any(SAY[i.n])); pop('−€' + lost, x, z, 'red'); if (i.n === 'bomb') { fx.burst(x, .4, z, 46, 7, [2.2, .8, .15], .5, .6, { g: 3, drag: 2 }); fx.burst(x, .3, z, 30, 4, [.5, .35, .3], .9, .9, { g: -1, drag: 3 }); } else fx.burst(x, .5, z, 22, 4, [1.1, 1., .85], .22, .8); S.combo = 0; }
    spawn(true);
  } else {
    S.score += o.value; S.len += 1; S.combo = S.comboT > 0 ? S.combo + 1 : 0; S.comboT = 3; rico.swallow(); i.n === 'coin' ? sound.eat(Math.min(7, S.combo)) : i.n === 'gem' ? sound.gem() : sound.star(); pop('+€' + o.value, x, z, i.n); fx.burst(x, .5, z, i.n === 'coin' ? 12 : 34, i.n === 'coin' ? 3.2 : 5.5, i.n === 'coin' ? [1.8, 1.15, .3] : i.n === 'gem' ? [.5, .55, 2] : [.5, 1.9, .7], i.n === 'coin' ? .2 : .28);
    if (i.n !== 'coin' && !S['said' + i.n]) { S['said' + i.n] = 1; say(any(SAY[i.n])); } bump(); level();
  }
  while (S.items.filter(i => !i.bad).length < 6) spawn(false); const bad = Math.min(9, 1 + Math.ceil(S.level * .9)); let g = 0; while (S.items.filter(i => i.bad).length < bad && g++ < 9) spawn(true); hud();
}
function level() { const l = Math.floor(S.score / 100) + 1; if (l > S.level) { S.level = l; sound.win(); $('lv').classList.remove('hop'); void $('lv').offsetWidth; $('lv').classList.add('hop'); say('Level ' + l + '. ' + TIPS[tipN++ % TIPS.length], 4600); if (l === 5) sound.play('dusk'); } }
function step(d) {
  S.t += d; U.time.value = S.t; if (S.mode === 'ready' || S.mode === 'intro') return;
  if (S.mode === 'over') { S.end += d; return; }
  S.shield = Math.max(0, S.shield - d); S.safe = Math.max(0, S.safe - d); S.comboT -= d;
  if (S.stun > 0) { S.stun -= d; if (S.stun <= 0) { S.len = 4; S.safe = 2.2; S.turns = []; } return; }
  S.v = lerp(S.v, speed(), 1 - Math.exp(-3 * d)); S.q += S.v * d; while (S.q >= rico.top() + 1 && S.mode === 'run' && S.stun <= 0) enter(); if (S.stun > 0) { S.q = Math.min(S.q, rico.top() + .02); return; }
  const h = rico.cell(), f = S.q - rico.top(); if (f > .22) { const i = S.items.find(i => i.x === h.x && i.z === h.z); if (i) eat(i); }
}

// ---------------------------------------------------------------- words on the screen
let toastT; const say = (t, ms = 2800) => { const e = $('say'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), ms); };
const pops = []; function pop(t, x, z, c) { const e = document.createElement('b'); e.className = 'pop ' + c; e.textContent = t; $('pops').append(e); for (const p of pops) if (Math.abs(p.x - x) + Math.abs(p.z - z) < 3) p.t = Math.max(p.t, .7); pops.push({ e, x, z, t: 0 }); }
const bump = () => { const e = $('score'); e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); };
let hs = ''; function hud() { const s = [S.score, S.level, S.lives].join(); if (s === hs) return; hs = s; $('score').textContent = '€' + S.score; $('lv').textContent = 'Level ' + S.level; $('lb').style.transform = `scaleX(${clamp((S.score - (S.level - 1) * 100) / 100, 0, 1)})`; $('next').textContent = '€' + (S.level * 100 - S.score) + ' to level ' + (S.level + 1); [...$('lives').children].forEach((e, i) => e.classList.toggle('off', i >= S.lives)); $('lives').setAttribute('aria-label', S.lives + ' lives left'); }

// ---------------------------------------------------------------- camera
let shake = 0, hurt = 0, intro = 0; const fo = new Vector3(), a0 = new Vector3(), b0 = new Vector3(), a1 = new Vector3(), b1 = new Vector3(), look = new Vector3();
function view(d, snap) {
  const asp = camera.aspect, tall = asp < .8, h = rico.head, D = DIRS[rico.cell().out ?? 2]; shake *= Math.exp(-5 * d); hurt *= Math.exp(-1.8 * d);
  const fov = tall ? 46 : 42, k = Math.tan(fov * Math.PI / 360), wide = tall ? 10.2 : 0, dist = Math.max(wide / 2 / (k * asp), (asp > 1.2 ? 11.6 : 13) / 2 / k), W = k * dist * asp, tilt = tall ? .98 : .90;
  look.set(h.x + D[0] * 1.6, 0, h.z + D[1] * 1.6); const mx = Math.max(0, 11.6 - W), mz = tall ? 5.2 : 6.6; look.x = clamp(look.x, -mx, mx); look.z = clamp(look.z, -mz - (tall ? .5 : 1.2), mz); fo.lerp(look, snap ? 1 : 1 - Math.exp(-3.2 * d));
  a0.set(fo.x, Math.sin(tilt) * dist, fo.z + Math.cos(tilt) * dist); b0.set(fo.x, 0, fo.z - (tall ? .6 : 0)); let F = fov;
  const f = S.mode === 'ready' ? 1 : S.mode === 'intro' ? 1 - intro : 0, g = f * f * (3 - 2 * f);
  if (g > 0) { const sw = Math.sin(S.t * .25) * .28; tall ? (a1.set(h.x + .5 + sw, 1.0, h.z + 4.3), b1.set(h.x + .05, .92, h.z)) : (a1.set(h.x - .35 + sw, .82, h.z + 3.25), b1.set(h.x - (asp > 1.5 ? 1.05 : .8), 1.08, h.z)); a0.lerp(a1, g); a0.y += Math.sin(g * Math.PI) * 1.5; b0.lerp(b1, g); F = lerp(fov, tall ? 50 : 44, g); }
  const s = still ? 0 : shake; camera.position.copy(a0); camera.position.x += Math.sin(S.t * 61) * s * .3; camera.position.z += Math.sin(S.t * 47) * s * .3; camera.lookAt(b0); if (Math.abs(camera.fov - F) > .01) { camera.fov = F; camera.updateProjectionMatrix(); } film.uniforms.hurt.value = hurt * .55;
}
function place(d) {
  dayAt = lerp(dayAt, S.level - 1, 1 - Math.exp(-.7 * d)); daylight(S.mode === 'ready' || S.mode === 'intro' ? dayAt = 0 : dayAt);
  let near = 9; const hd = rico.head; for (const i of S.items) { const x = i.x + .5 - hd.x, z = i.z + .5 - hd.z; near = Math.min(near, (x * hd.dx + z * hd.dz) > -.2 ? Math.hypot(x, z) : 9); }
  rico.update({ q: S.q, len: S.len, near: S.mode === 'run' && S.stun <= 0 ? near : 9, lift: S.mode === 'ready' ? 1 : S.mode === 'intro' ? 1 - intro : 0, stun: S.stun > 0 || S.mode === 'over' ? 1 : 0, blink: S.safe > 0 && S.stun <= 0, t: S.t }, d);
  nShade = 0; rico.each(.42, (x, z, r, y) => shade(x, z, r * 4.4, .62 * clamp(1.2 - y, 0, 1)));
  for (const n in sets) sets[n].k = 0;
  const tilt = -.62; for (const i of S.items) { i.a = Math.min(1, i.a + d * 3); const s = sets[i.n], o = ITEMS[i.n], b = i.a < 1 ? 1 + Math.sin(i.a * Math.PI) * .25 : 1, e = i.a * b * o.size, x = i.x + .5, z = i.z + .5, y = o.y + Math.sin(S.t * 2.4 + i.r) * .05;
    if (o.spin) eul.set(tilt * .55, S.t * 2.3 + i.r, 0, 'XYZ'); else eul.set(tilt * (i.n === 'bomb' ? .75 : .9), Math.sin(S.t * 1.6 + i.r) * .22, i.n === 'bomb' ? Math.sin(S.t * 5 + i.r) * .05 : 0, 'XYZ'); s.im.setMatrixAt(s.k++, dummy.compose(pos.set(x, y, z), quat.setFromEuler(eul), scl.setScalar(e))); shade(x, z, 1.15, .5);
    if (i.n === 'bomb' && Math.random() < .35 && S.mode !== 'ready') { pos.set(.11, .48, 0).applyQuaternion(quat).multiplyScalar(o.size); fx.spark(x + pos.x, y + pos.y, z + pos.z, (Math.random() - .5) * 1.4, .6 + Math.random(), (Math.random() - .5) * 1.4, .17, .3, [2.2, 1.1, .3], { g: 3 }); } }
  for (const n in sets) { const s = sets[n]; s.im.count = s.sh.count = s.k; s.im.instanceMatrix.needsUpdate = true; }
  const on = shell.material.uniforms.on; on.value = lerp(on.value, S.shield > 0 ? (S.shield < 2 ? .5 + .5 * Math.sin(S.t * 14) : 1) : 0, .15); shell.visible = on.value > .02; shell.position.set(hd.x, hd.y + .02, hd.z); shell.scale.setScalar(.78);
  if (S.stun > 0 || S.mode === 'over') for (let k = 0; k < 2; k++) { const a = S.t * 6 + k * Math.PI; if (Math.random() < .6) fx.spark(hd.x + Math.cos(a) * .55, hd.y + .55, hd.z + Math.sin(a) * .55, 0, .1, 0, .2, .35, [1.8, 1.4, .4], { g: 0 }); }
  if (Math.random() < d * 9) { const F = info.flames, f = F[Math.floor(Math.random() * F.length)]; if (f[3]) fx.spark(f[0] + (Math.random() - .5) * .4, f[2] + .3, -f[1] + (Math.random() - .5) * .4, (Math.random() - .5) * .5, 1.4 + Math.random(), (Math.random() - .5) * .5, .07, 1.4, [2, .8, .2], { g: -.4, drag: .4 }); }
  shades.count = nShade; shades.instanceMatrix.needsUpdate = true; fx.flies.visible = U.night.value > .05; fx.step(d);
}
function placePops(d) { for (let i = pops.length - 1; i >= 0; i--) { const p = pops[i]; p.t += d; if (p.t > .9) { p.e.remove(); pops.splice(i, 1); continue; } pos.set(p.x, .8 + p.t * 1.4, p.z).project(camera); p.e.style.transform = `translate(${(pos.x * .5 + .5) * innerWidth}px,${(-pos.y * .5 + .5) * innerHeight}px) translate(-50%,-50%) scale(${Math.min(1, .5 + p.t * 5)})`; p.e.style.opacity = clamp((.9 - p.t) * 4, 0, 1); } }

// ---------------------------------------------------------------- screens
const show = n => { body.dataset.screen = n; }; let paused = false, going = false, tipN = Math.floor(Math.random() * TIPS.length), chN = Math.floor(Math.random() * CHALLENGES.length);
function go() {
  if (!body.classList.contains('ready') || going) return; sound.start(); sound.click(); going = true; reset(); S.mode = 'intro'; show('play'); $('best').textContent = best ? 'Best €' + best : ''; const t0 = performance.now();
  const f = () => { intro = still ? 1 : clamp((performance.now() - t0) / 1500, 0, 1); if (intro < 1) return requestAnimationFrame(f); begin(); }; f();
}
function begin() { S.mode = 'run'; S.v = 2; going = false; sound.play('garden'); say(phone ? 'Swipe the way you want Rico to go.' : 'Steer Rico with the arrow keys.', 3200); }
function retry() { sound.click(); sound.duck(false); clearPops(); reset(); intro = 1; show('play'); $('best').textContent = 'Best €' + best; view(0, true); begin(); }
const clearPops = () => { pops.splice(0).forEach(p => p.e.remove()); };
function finish() {
  show('end'); const s = S.score, fresh = s > best; if (fresh) { best = s; try { localStorage.setItem(KEY, best); } catch (e) { } }
  $('et').textContent = s >= 500 ? 'Money genius!' : s >= 300 ? 'Smart saver!' : s >= 150 ? 'Getting there!' : 'Keep practising!'; $('es').textContent = '€' + s; $('el').textContent = S.level; $('en').textContent = S.n.coin + S.n.gem + S.n.star; $('eb').textContent = fresh ? 'New best score!' : 'Your best is €' + best + '.';
  const hit = S.n.bomb + S.n.tax; $('tip').textContent = (hit > 2 ? `Debt and bills caught you ${hit} times. ` : '') + TIPS[tipN++ % TIPS.length]; $('ch').textContent = CHALLENGES[chN++ % CHALLENGES.length]; $('againb').focus({ preventScroll: true });
}
function home() { sound.stop(); sound.duck(false); clearPops(); paused = false; body.classList.remove('paused'); reset(); intro = 0; show('menu'); menu(); }
const menu = () => { $('mb').textContent = best ? 'Your best: €' + best : ''; };
function pause(v) { if (S.mode !== 'run' && v) return; paused = v; body.classList.toggle('paused', v); sound.duck(v); if (!v) last = performance.now(); else $('resume').focus({ preventScroll: true }); }
$('go').onclick = go; $('againb').onclick = retry; $('menub').onclick = $('quit').onclick = home; $('pause').onclick = () => pause(true); $('resume').onclick = () => pause(false); $('reload').onclick = () => location.reload();
$('mute').onclick = () => { const o = sound.toggle(); $('mute').setAttribute('aria-pressed', !o); $('mute').textContent = o ? 'Sound on' : 'Sound off'; };
$('share').onclick = async () => { const t = `I earned €${S.score} in Money Snake 3D on PlayAI. Can you beat me?`, url = 'https://www.playai.live/games/money-snake-3d.html'; try { if (navigator.share) await navigator.share({ text: t, url }); else { await navigator.clipboard.writeText(t + ' ' + url); $('share').textContent = 'Copied'; setTimeout(() => $('share').textContent = 'Share score', 1800); } } catch (e) { } };

addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if (S.mode !== 'run' || paused) { if (k === 'escape' && paused) pause(false); return; } const n = { arrowup: 0, w: 0, arrowright: 1, d: 1, arrowdown: 2, s: 2, arrowleft: 3, a: 3 }[k]; if (n !== undefined) { e.preventDefault(); if (!e.repeat) turn(n); } else if (k === 'escape' || k === 'p' || k === ' ') { e.preventDefault(); pause(true); } });
const v = $('view'); let touch = null;                           // a swipe turns at once; keep the finger down to swipe again
v.addEventListener('pointerdown', e => { if (S.mode !== 'run' || paused) return; touch = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { v.setPointerCapture(e.pointerId); } catch (_) { } });
v.addEventListener('pointermove', e => { if (!touch || e.pointerId !== touch.id) return; const dx = e.clientX - touch.x, dy = e.clientY - touch.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return; turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy > 0 ? 2 : 0); touch.x = e.clientX; touch.y = e.clientY; });
const lift = e => { if (touch && e.pointerId === touch.id) touch = null; }; v.addEventListener('pointerup', lift); v.addEventListener('pointercancel', lift); v.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (S.mode === 'run') pause(true); sound.sleep(true); } else sound.sleep(false); });
addEventListener('resize', () => { if (rico) resize(); });

// ---------------------------------------------------------------- loop
let last = 0, slow = 0, frames = 0;
function advance(d, snap) { if (paused) return; const n = Math.max(1, Math.ceil(d / .02)); for (let i = 0; i < n; i++) step(d / n); place(d); view(d, snap); placePops(d); if (Math.random() < d * .12 && U.night.value < .5) sound.bird(); if (S.mode === 'over' && S.end > 1.7 && body.dataset.screen === 'play') finish(); }
function frame(now) {
  requestAnimationFrame(frame); if (!body.classList.contains('ready')) return; const ms = now - last; last = now; if (paused) return; advance(clamp(ms / 1000, .001, .05)); draw();
  if (ms < 200) { slow = lerp(slow || ms, ms, .04); if (++frames > 70) { if (slow > 24 && Q.ratio > .62) { Q.ratio = Math.max(.6, Q.ratio * .86); resize(); frames = 0; } else if (slow < 13 && Q.ratio < Q.max && frames > 400) { Q.ratio = Math.min(Q.max, Q.ratio * 1.1); resize(); frames = 0; } } }
}
film.uniforms.glow.value = .30; film.uniforms.vig.value = .45;
if (TEST) window.game = { S, step, advance, draw, place, view, reset, begin, turn, finish, home, rico: () => rico, camera, U, film, Q, resize, root, renderer, DIRS, inside, step1, setIntro: x => intro = x, setDay: x => dayAt = x, spawn, eat, show };
show('menu'); menu(); load().then(() => { reset(); resize(); place(0); view(0, true); body.classList.add('ready'); $('load').hidden = true; if (location.hash !== '#test') requestAnimationFrame(frame); }).catch(e => { console.error(e); $('loadt').textContent = 'The game did not finish loading. Check your connection and try again.'; $('reload').hidden = false; });
