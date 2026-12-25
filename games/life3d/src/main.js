import { Group, Mesh, InstancedMesh, PlaneGeometry, ShaderMaterial, Matrix4, Vector3, Quaternion, Euler, Color, MultiplyBlending, AdditiveBlending, DynamicDrawUsage, InstancedBufferAttribute } from 'three';
import { $, TEST, clamp, lerp, phone, renderer, scene, root, camera, progress, tex, file, T, U, propGeometry, dynamic, film, resize, sized, draw, Q } from './engine.js';
import { SCENES, SUITS, HOMES } from './scenes.js';
import { PLACES, loadPlace, showPlace, reflect, forget } from './places.js';
import { LIVES, EVENTS } from './story.js';
import { makeRobot } from './actor.js';
import { sound } from './sound.js';

const body = document.body, still = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = s => new Promise(r => setTimeout(r, s * 1000));
const KEY = 'playai_life_simulator', NAME = 'playai_life_name', SECONDS = 45;
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const fmt = n => { const s = n < 0 ? '-' : ''; n = Math.abs(n); return n >= 1e6 ? s + '€' + (n / 1e6).toFixed(2) + 'M' : s + '€' + Math.round(n).toLocaleString('en'); };
const signed = n => (n > 0 ? '+' : '') + fmt(n), ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t), pop = t => t <= 0 ? .001 : t >= 1 ? 1 : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
const track = name => window.va?.('event', { name });
const plain = t => t.replace(/^[^\p{L}\d]+/u, '');

// ---------------------------------------------------------------- the stage: people, objects, coins
let G, actors = {}, item, prop, coins, blobs, blobN = 0, place, sc, hero, spin = 0;
const pool = [], COINS = 46, M4 = new Matrix4(), V = new Vector3(), QT = new Quaternion(), EU = new Euler(), SC = new Vector3();
function stage() {
  item = new Mesh(G.i_work, dynamic({ two: 1 })); prop = new Mesh(G.i_work, dynamic({ two: 1 })); item.visible = prop.visible = false;
  for (const m of [item, prop]) { m.material.uniforms.lift.value = .32; m.material.uniforms.glow.value = .38; scene.add(m); }
  const cm = dynamic(); cm.uniforms.lift.value = .45; cm.uniforms.mood.value.setRGB(.22, .15, .03); coins = new InstancedMesh(G.coin, cm, COINS); coins.frustumCulled = false; coins.instanceMatrix.setUsage(DynamicDrawUsage); coins.count = 0; scene.add(coins);
  const g = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2); blobs = new InstancedMesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    vertexShader: 'varying vec2 vU; varying float vA; void main(){ vU = uv*2.-1.; vA = instanceMatrix[1][1]; gl_Position = projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 vU; varying float vA; void main(){ float d = length(vU); gl_FragColor = vec4(0.,0.,0.,vA*pow(max(1.-d,0.),1.5)); }' }), 40); blobs.frustumCulled = false; blobs.renderOrder = 1; scene.add(blobs);
}
const blob = (x, y, z, w, l, a) => { if (blobN < 40 && a > .01) blobs.setMatrixAt(blobN++, M4.compose(V.set(x, y + .012, z), QT.identity(), SC.set(w, a, l))); };
const actor = who => actors[who] ||= (() => { const r = makeRobot(G, SUITS[who]); r.who = who; r.st = { mode: 'idle', speed: 0, dx: 0, sit: false }; return r; })();
const lightAt = (m, at) => { const p = place.info.probe[at] || place.info.probe.mid, u = m.uniforms ? m.uniforms.probe.value : m; for (let i = 0; i < 4; i++) u[i].set(...p[i]); };
function setScene(r, s) {
  place = r; sc = s; for (const k in actors) actors[k].R.removeFromParent(); showPlace(r, s.time, film); clearItem(); prop.visible = false;
  s.cast.forEach(c => {
    const a = actor(c.who), p = r.info.act[c.at] || r.info.act.mid; a.R.position.set(p[0] + (c.dx || 0) * (tallView() ? .62 : 1), p[1], p[2] + (c.dz || 0)); a.R.rotation.y = Math.PI + (c.abs || c.sit ? 0 : p[3] * Math.PI / 180) + (c.turn || 0); a.seat = c.sit || 0; a.st.sit = !!c.sit; a.st.mode = c.pose; a.base = c.pose; a.dress(c.wear); a.look(0); lightAt(a.probe, c.at); const nite = s.time === 'night' || s.time === 'dusk'; a.mats.forEach(m => { m.uniforms.lift.value = PLACES[r.name].out ? .02 : nite ? .13 : .06; m.uniforms.glow.value = nite ? .62 : .85; }); scene.add(a.R); if (c.who === 'you') hero = a;
    for (let i = 0; i < 40; i++) a.update(a.st, .05, i * .05);
  });
  const c = s.cast[0]; for (const m of [item, prop]) lightAt(m.material, c.at); lightAt(coins.material, c.at);
  item.position.copy(spot()); if (s.show) { prop.geometry = G[s.show]; prop.flip = 0; prop.visible = true; prop.position.copy(spot()); prop.t = 0; }
  const seenNow = [item, prop, coins, blobs, ...s.cast.map(c => actors[c.who].R)].filter(o => o.visible); seenNow.forEach(o => o.visible = false); reflect(PLACES[r.name]); seenNow.forEach(o => o.visible = true); cam.cut = true;
}
// where an object appears: beside the hero, on the free side
function spot() {
  const p = hero.R.position, s = sc.put; if (s) return new Vector3(p.x + s[0], 1.18, p.z + s[1]);
  const two = sc.cast[1] && actors[sc.cast[1].who].R.position; return new Vector3(p.x + (two && two.x < p.x ? .86 : -.86), 1.02, p.z + .42);
}
const tallView = () => innerWidth / innerHeight < .8;
const clearItem = () => { item.visible = false; pool.length = 0; };
function rain(n, out) { const p = spot(); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, r = .25 + Math.random() * .75; pool.push(out ? { x: p.x, y: p.y, z: p.z, vx: Math.cos(a) * (.6 + Math.random()), vy: 2.6 + Math.random() * 1.6, vz: Math.sin(a) * .8 + .3, t: -i * .035, r: Math.random() * 6, out } : { x: p.x + Math.cos(a) * r * .6, y: 2.4 + Math.random() * .5, z: p.z + Math.sin(a) * r * .45, vx: 0, vy: 0, vz: 0, t: -i * .045, r: Math.random() * 6 }); } if (pool.length > COINS) pool.splice(0, pool.length - COINS); }
function react(i, c) {
  const n = sc.items[i]; prop.visible = false; item.geometry = G[n]; item.flip = n === 'piggy' ? Math.PI * .85 : 0; item.visible = true; item.t = 0; item.good = c.good; item.position.copy(spot()); sound.pop();
  hero.st.mode = c.good ? 'cheer' : 'sad'; hero.look(item.position.x < hero.R.position.x ? -.4 : .4); hero.glad = c.good ? 2.6 : 99; const w = c.wealthChange;
  if (w) setTimeout(() => { if (item.visible) { rain(Math.round(clamp(6 + Math.log10(Math.abs(w)) * 6, 8, 40)), w < 0); for (let k = 0; k < 6; k++) setTimeout(() => sound.coin(w > 0 ? k : 6 - k), k * 70); } }, 520);
  setTimeout(() => c.good ? sound.good() : sound.bad(), 260); cam.shot = 'react'; cam.t = 0;
}

// ---------------------------------------------------------------- camera: moves slowly, and keeps the people beside or above the text
const cam = { shot: 'wide', t: 0, cut: true, p: new Vector3(), l: new Vector3(), side: 0, up: 0, sway: 0 }, want = new Vector3(), look = new Vector3();
let tallHalf = 1;
function aim() {
  const home = sc.home, a = hero.R.position, b = sc.cast[1] && actors[sc.cast[1].who].R.position, tall = innerWidth / innerHeight < .8, t = cam.t;
  if (home) { const k = PLACES[place.name].shot || [0, 2.0, 8.4, 0, 2.1]; want.set(k[0] + Math.sin(t * .10) * .5, k[1], k[2] * (tall ? 1.22 : 1) - Math.min(t * .05, .5)); look.set(k[3], k[4], -2); return tall ? 56 : 46; }
  const cx = b ? (a.x + b.x) / 2 : a.x, cz = b ? Math.max(a.z, b.z) - Math.abs(a.z - b.z) * .12 : a.z, sit = sc.cast[0].sit ? .13 : 0, wide = b ? Math.abs(a.x - b.x) + Math.abs(a.z - b.z) * .15 : .9; let d, h, x = 0, ly;
  if (cam.shot === 'wide') { d = 3.1 + wide * .42 - Math.min(t * .035, .35); h = 1.45; x = -.35 + t * .018; ly = 1.02 - sit; }
  else if (cam.shot === 'choose') { d = 2.75 + wide * .42; h = 1.36; x = .12 + Math.sin(t * .22) * .14; ly = .98 - sit; }
  else { d = 2.50 + wide * .22; h = 1.24; x = Math.sin(t * .3) * .16; ly = 1.0 - sit * .7; }
  let lx = cam.shot === 'react' ? lerp(cx, (a.x + item.position.x) / 2, .75) : cx - (b ? 0 : .18); if (tall) { const asp = innerWidth / innerHeight, one = !b || cam.shot === 'react', half = one ? .94 : wide / 2 + .60; tallHalf = half; d = Math.min(half / (.577 * asp), 4.7) - (cam.shot === 'wide' ? Math.min(t * .03, .3) : 0); x *= .5; }
  if (tall && (!b || cam.shot === 'react') && (prop.visible || item.visible)) lx = lerp(a.x, item.visible ? item.position.x : prop.position.x, .44); else if (tall && !b) lx = cx; want.set(lx + x, h, cz + d); look.set(lx, ly, cz); const mz = (PLACES[place.name].deep || 99) - 0; if (want.z > mz) want.z = mz; return tall ? clamp(2 * Math.atan(tallHalf / ((want.z - cz) * innerWidth / innerHeight)) * 57.3, 52, 76) : 44;
}
function shoot(d) {
  const fov = aim(), k = cam.cut || still ? 1 : 1 - Math.exp(-2.6 * d); cam.p.lerp(want, k); cam.l.lerp(look, k); cam.cut = false; camera.position.copy(cam.p); camera.lookAt(cam.l); if (camera.fov !== fov) { camera.fov = fov; frame(); }
}
// the text panel covers part of the screen, so the middle of the picture moves to the free part
function frame() {
  const w = innerWidth, h = innerHeight, tall = w / h < .8, menu = body.dataset.screen === 'menu', p = tall ? (menu ? .50 : body.dataset.screen === 'title' ? 0 : body.dataset.screen === 'end' ? .74 : .52) : (body.dataset.screen === 'title' ? 0 : w > 900 ? .42 : .50);
  if (tall) camera.setViewOffset(w, h, 0, h * p * .40, w, h); else camera.setViewOffset(w, h, -w * p * .49, 0, w, h); camera.updateProjectionMatrix();
}
sized(frame);

// ---------------------------------------------------------------- every frame
let last = 0, slow = 0, fast = 0, seen = 0;
function step(d) {
  U.time.value += d; const t = U.time.value; cam.t += d; blobN = 0; film.uniforms.hurt.value = lerp(film.uniforms.hurt.value, item?.visible && !item.good && item.t < 1.2 ? .22 : 0, 1 - Math.exp(-4 * d));
  if (place) {
    sc.cast.forEach((c, i) => { const a = actors[c.who]; if (a === hero && a.st.mode === 'cheer') { a.glad -= d; if (a.glad < 0) { a.st.mode = 'wave'; if (a.glad < -1.6) a.st.mode = 'idle'; } } a.update(a.st, d, t + i * 3.7); if (c.sit) return; const p = a.R.position; blob(p.x, p.y, p.z, .95, .75, .55); blob(p.x, p.y, p.z, .5, .4, .5); });
    for (const m of [item, prop]) if (m.visible) { m.t += d; const k = pop(m.t * 2.2), s = (m === prop ? .62 : .66) * k; m.scale.setScalar(s); m.rotation.set(0, m.flip + (m === prop ? Math.sin(t * .8) * .35 : Math.sin(t * .9) * .45 + (1 - Math.min(m.t * 1.4, 1)) * 5), 0); m.position.y = spot().y + Math.sin(t * 1.7) * .035 + (1 - Math.min(m.t * 2.2, 1)) * .5; blob(m.position.x, hero.R.position.y, m.position.z, .7 * k, .5 * k, .35); }
    let n = 0; for (let i = pool.length - 1; i >= 0; i--) { const c = pool[i]; c.t += d; if (c.t < 0) continue; const floor = hero.R.position.y + .035;
      c.vy -= 9 * d; c.y += c.vy * d; c.x += c.vx * d; c.z += c.vz * d; if (c.y < floor) { c.y = floor; c.vy = Math.abs(c.vy) > 1 ? -c.vy * .34 : 0; c.vx *= .5; c.vz *= .5; } const flat = c.y <= floor + .002 && !c.vy; c.f = lerp(c.f || 0, flat ? 1 : 0, 1 - Math.exp(-12 * d)); const s = .30 * (c.out ? clamp(1.5 - c.t, 0, 1) : 1); if (s < .01) { pool.splice(i, 1); continue; }
      QT.setFromEuler(EU.set(c.f * Math.PI / 2, c.r + t * 5 * (1 - c.f), 0)); coins.setMatrixAt(n++, M4.compose(V.set(c.x, c.y + (1 - c.f) * .1 * s, c.z), QT, SC.setScalar(s))); } coins.count = n; coins.instanceMatrix.needsUpdate = true; shoot(d);
  }
  blobs.count = blobN; blobs.instanceMatrix.needsUpdate = true;
}
function loop(now) {
  requestAnimationFrame(loop); if (document.hidden || !place) { last = now; return; } const d = Math.min((now - last) / 1000, .1); last = now; step(d); draw();
  if (++seen > 40) { d > .03 ? (slow++, fast = 0) : d < .019 ? (fast++, slow = Math.max(0, slow - 1)) : 0; if (slow > 24 && Q.ratio > .8) { Q.ratio = Math.max(.75, Q.ratio * .85); slow = 0; resize(); } else if (fast > 900 && Q.ratio < Q.max * .8) { Q.ratio = Math.min(Q.max, Q.ratio * 1.12); fast = 0; resize(); } }
}

// ---------------------------------------------------------------- the story
let life, n = 0, S = {}, left = 0, clock, busy = false, run = 0;
const screen = v => { body.dataset.screen = v; frame(); }, show = (...ids) => ['story', 'ask', 'result'].forEach(i => $(i).hidden = !ids.includes(i));
const challenge = (() => { const q = new URLSearchParams(location.search), w = Number(q.get('beat')); return !Number.isFinite(w) || w <= 0 || w > 1e9 ? null : { w, by: (q.get('by') || '').trim().slice(0, 20) || 'Your friend' }; })();
function hud(from) {
  $('age').textContent = LIVES[life][Math.min(n, 5)].age; $('smart').textContent = S.good + '/' + S.total; [...$('steps').children].forEach((e, i) => { e.className = i < n ? (S.log[i]?.good ? 'g' : 'b') : i === n ? 'on' : ''; });
  const to = S.wealth, el = $('wealth'); if (from == null || from === to || TEST || still) { el.textContent = fmt(to); return; } const t0 = performance.now(); el.className = to > from ? 'num up' : 'num dn'; (function f(now) { const k = ease((now - t0) / 1100); el.textContent = fmt(from + (to - from) * k); if (k < 1) requestAnimationFrame(f); else el.className = 'num'; })(t0);
}
async function fade(on) { $('fade').className = on ? 'on' : ''; if (!TEST) await wait(on ? .45 : .1); }
async function ready(p) { let done; p.then(() => done = 1, () => { }); await Promise.race([p.catch(() => { }), wait(.35)]); if (!done) $('wait').hidden = false; for (let k = 0; ; k++) { try { const r = await p; $('wait').hidden = true; return r; } catch (e) { $('waitt').textContent = 'Trying to reach the next place again'; await wait(Math.min(2 + k * 2, 8)); p = loadPlace(p.place); } } }
const need = name => { const p = loadPlace(name); p.place = name; return p; };
async function chapter() {
  const my = run, s = SCENES[life][n], st = LIVES[life][n]; await fade(true); $('ta').textContent = 'Age ' + st.age; $('tb').textContent = plain(st.badge); screen('title'); hud(); sound.page();
  const [r] = await Promise.all([ready(need(s.place)), TEST ? 0 : wait(1.5)]); if (my !== run) return; setScene(r, s); sound.play(r.name === 'park' || r.name === 'airport' ? 'out' : s.time === 'night' || s.time === 'dusk' ? 'night' : 'day');
  cam.shot = 'wide'; cam.t = 0; $('badge').textContent = plain(st.badge); $('badge').className = st.badgeType; $('setting').textContent = st.setting; $('text').textContent = st.narrative; show('story'); screen('play'); $('panel').scrollTop = 0; await fade(false); if (!TEST) $('cont').focus({ preventScroll: true });
  const nx = SCENES[life][n + 1]; if (nx) { forget([s.place, nx.place]); if (!TEST) setTimeout(() => need(nx.place).catch(() => { }), 1500); } event();
}
function event() {
  if (!n || (TEST ? !window.game.event : Math.random() > .45)) return; const e = EVENTS[TEST ? window.game.event - 1 : Math.floor(Math.random() * EVENTS.length)], from = S.wealth, amt = e.isBonus ? Math.round(S.wealth * .12) || 500 : e.impact; S.wealth = Math.max(0, S.wealth + amt);
  setTimeout(() => { $('eh').textContent = plain(e.hdr); $('eb').textContent = e.body; $('ei').textContent = amt > 0 ? signed(amt) + ' added to your wealth' : fmt(amt) + ' from your wealth'; $('event').className = 'on ' + (amt > 0 ? 'good' : 'bad'); amt > 0 ? sound.power() : sound.ouch(); hud(from); clearTimeout(event.t); event.t = setTimeout(() => $('event').className = '', 7000); }, TEST ? 0 : 900);
}
function ask() {
  const st = LIVES[life][n], order = st.choices.map((_, i) => i); if (!TEST) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  sound.click(); $('q').textContent = st.question || 'What will you do?'; $('opts').replaceChildren(...order.map(i => { const b = document.createElement('button'); b.textContent = st.choices[i].text; b.dataset.i = i; b.onclick = () => choose(i); return b; })); show('ask'); $('panel').scrollTop = 0; cam.shot = 'choose'; cam.t = 0; busy = false;
  left = SECONDS; const tick = () => { $('tl').textContent = left; $('tf').style.transform = `scaleX(${left / SECONDS})`; $('timer').className = left <= 10 ? 'low' : ''; }; tick(); clearInterval(clock); if (!TEST) clock = setInterval(() => { if (document.hidden) return; left--; tick(); if (left <= 5 && left > 0) sound.tick(); if (left <= 0) choose(Math.floor(Math.random() * st.choices.length)); }, 1000);
}
async function choose(i) {
  if (busy) return; busy = true; clearInterval(clock); const my = run, st = LIVES[life][n], c = st.choices[i], from = S.wealth; S.wealth = Math.max(0, S.wealth + c.wealthChange); S.total++; if (c.good) S.good++; S.log.push({ age: st.age, choice: c.text, good: c.good, change: c.wealthChange });
  [...$('opts').children].forEach(b => { b.disabled = true; b.className = +b.dataset.i === i ? 'picked' : 'faded'; }); react(i, c); hud(from); if (!TEST) await wait(1.5); if (my !== run) return;
  $('rh').textContent = c.good ? 'Smart move' : 'That one cost you'; $('result').className = 'box ' + (c.good ? 'good' : 'bad'); $('rc').textContent = c.text; $('rf').textContent = c.feedback; $('rd').textContent = c.wealthChange ? signed(c.wealthChange) + (c.wealthChange > 0 ? ' to your wealth' : ' from your wealth') : 'Your wealth stays the same'; $('rd').className = c.wealthChange > 0 ? 'up' : c.wealthChange < 0 ? 'dn' : ''; $('coach').hidden = true; $('next').textContent = n === 5 ? 'See how your life turned out' : 'Continue'; show('result'); $('panel').scrollTop = 0; if (!TEST) $('next').focus({ preventScroll: true });
  coach(`You are a financial life coach in "Life Simulator", a money simulation game on PlayAI.live.\nPlayer: "${S.name || 'You'}", age ${st.age}\nThe situation: "${st.narrative}"\nTheir choice: "${c.text}"\nResult: ${c.good ? 'SMART decision' : 'POOR decision'}\nCurrent wealth: ${fmt(S.wealth)}\nWrite 2 sentences of personal coaching. If poor: what the smarter move was and what it cost in numbers. If smart: why it grows over time, with a number. Warm, direct and human, not preachy. Never name investment products, funds or brokers.`, 'coach', 'ct', my, n);
}
let noAI = TEST;
async function coach(prompt, box, out, my, at) { if (noAI) return; try { const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ feature: 'game', messages: [{ role: 'user', content: prompt }] }) }), d = await r.json(), t = d.content?.[0]?.text; if (!t) { noAI = true; return; } if (my === run && (at == null || at === n)) { $(out).textContent = t; $(box).hidden = false; } } catch (e) { noAI = true; } }
function next() { sound.click(); $('event').className = ''; n++; n > 5 ? finish() : chapter(); }
async function finish() {
  const my = run; track('Life Simulator finished'); await fade(true); const h = [...HOMES].reverse().find(h => S.wealth >= h[0]); $('ta').textContent = 'Your life'; $('tb').textContent = 'This is where your choices took you'; screen('title');
  const [r] = await Promise.all([ready(need(h[1])), TEST ? 0 : wait(1.6)]); if (my !== run) return; forget([h[1]]); const k = S.good / S.total; setScene(r, { place: h[1], time: h[1] === 'homeA' ? 'dusk' : 'golden', home: 1, cast: [{ who: 'you', at: 'mid', pose: k < .45 ? 'idle' : 'wave', wear: k >= .65 ? ['a_glasses', 'a_tie'] : ['a_scarf'] }], items: [] }); hero.st.mode = k < .45 ? 'idle' : 'cheer'; hero.glad = 3.5; cam.t = 0; sound.play('out');
  $('et').textContent = k >= .85 ? 'Financial genius' : k >= .65 ? 'Smart investor' : k >= .45 ? 'Getting there' : 'Room to grow'; $('en').textContent = S.name ? S.name + "'s life" : 'Your life'; $('ehome').textContent = h[2]; $('ew').textContent = fmt(S.wealth); $('es').textContent = S.good + ' of ' + S.total;
  const me = { name: S.name || 'You', wealth: S.wealth, at: Date.now() }, best = [...get(KEY, []).filter?.(b => b && Number.isFinite(b.wealth)) || [], me].sort((a, b) => b.wealth - a.wealth).slice(0, 5); put(KEY, best); const rank = best.findIndex(b => b.at === me.at);
  $('ebest').textContent = challenge ? (S.wealth > challenge.w ? `You beat ${challenge.by}'s ${fmt(challenge.w)}!` : `${challenge.by} still leads with ${fmt(challenge.w)}. Try again?`) : rank === 0 && best.length > 1 ? 'Your best life so far!' : '';
  const row = (...t) => { const e = document.createElement('li'); t.forEach(([c, v]) => { const s = document.createElement('span'); s.className = c; s.textContent = v; e.append(s); }); return e; };
  $('log').replaceChildren(...S.log.map(d => { const e = row(['a', 'Age ' + d.age], ['t', d.choice], [d.change < 0 ? 'm dn' : 'm', d.change ? signed(d.change) : '€0']); e.className = d.good ? 'g' : 'b'; return e; })); $('bests').replaceChildren(...best.map((b, i) => { const e = row(['a', i + 1], ['t', String(b.name || 'You').slice(0, 20) + (i === rank ? ' (this life)' : '')], ['m', fmt(b.wealth)]); if (i === rank) e.className = 'me'; return e; }));
  const worst = S.log.filter(d => !d.good).sort((a, b) => a.change - b.change)[0]; $('an').textContent = `${k >= .5 ? 'You have good money instincts: you were willing to build something instead of spending it all today.' : 'You often picked what felt good today over what helps you later.'}${worst ? ` The choice to look at again is at age ${worst.age}.` : ''} Small amounts add up: €200 a month from age 22, growing at 7% a year, would pass €500,000 by 65, although real returns go up and down. This week, write down everything you spend for seven days, then pick one amount to save automatically each month.`;
  screen('end'); $('end').scrollTop = 0; await fade(false); k >= .45 ? sound.win() : sound.good();
  coach(`You are a financial life coach giving an end-of-game analysis.\nPlayer: ${S.name || 'You'}\nTheir decisions:\n${S.log.map(d => `Age ${d.age}: "${d.choice}": ${d.good ? 'smart' : 'mistake'}`).join('\n')}\nFinal wealth: ${fmt(S.wealth)}\nSmart decisions: ${S.good}/${S.total}\nWrite 4 sentences: their greatest strength, the one decision that cost them most with a number, one concrete real step for this week (never name investment products, funds or brokers), and an encouraging close. No bullet points.`, 'abox', 'an', my);
}
let lastLife = get('playai_life_last', -1);
function start() {
  sound.start(); sound.click(); run++; S = { wealth: 0, good: 0, total: 0, log: [], name: $('name').value.trim().slice(0, 20) }; put(NAME, S.name); life = (lastLife + 1 + (lastLife < 0 ? 0 : Math.floor(Math.random() * 2))) % 3; lastLife = life; put('playai_life_last', life); n = 0; clearInterval(clock); chapter();
}
async function menu() { run++; clearInterval(clock); const my = run; await fade(true); show(); $('event').className = ''; const r = await ready(need('flat')); if (my !== run) return; setScene(r, MENU); cam.shot = 'wide'; cam.t = 0; screen('menu'); sound.play('day'); await fade(false); }
const MENU = { place: 'flat', time: 'golden', cast: [{ who: 'you', at: 'mid', pose: 'wave', wear: ['a_glasses'] }], items: [] };
async function share() {
  track('Life Simulator shared'); const url = 'https://www.playai.live/games/life-simulator-3d.html?' + new URLSearchParams({ beat: Math.round(S.wealth), by: S.name }), text = `I played Life Simulator and ended up with ${fmt(S.wealth)}. ${S.good} of ${S.total} smart moves. Can you beat me?`;
  try { if (navigator.share) await navigator.share({ title: 'Life Simulator', text, url }); else { await navigator.clipboard.writeText(text + ' ' + url); $('share').textContent = 'Copied'; setTimeout(() => $('share').textContent = 'Challenge a friend', 1800); } } catch (e) { }
}

// ---------------------------------------------------------------- start
async function boot() {
  $('reload').hidden = true; $('loadt').textContent = 'Loading'; progress.reset();
  try { const [a, b, r] = await Promise.all([file('props'), file('items'), need('flat'), tex('print_c')]); G ||= { ...propGeometry(a), ...propGeometry(b) }; if (!item) stage(); resize(); setScene(r, MENU); step(.016); draw(); body.classList.add('ready'); if (!TEST) { need('bedroom').catch(() => { }); requestAnimationFrame(loop); } }
  catch (e) { console.warn(e); $('loadt').textContent = 'The game did not load. Check your connection.'; $('reload').hidden = false; }
}
$('steps').innerHTML = '<i></i>'.repeat(6); $('name').value = get(NAME, ''); if (challenge) { $('chal').textContent = `${challenge.by} reached ${fmt(challenge.w)}. Can you beat that?`; $('chal').hidden = false; }
$('go').onclick = $('again').onclick = start; $('cont').onclick = ask; $('next').onclick = next; $('share').onclick = share; $('home').onclick = menu; $('reload').onclick = boot; $('name').onkeydown = e => { if (e.key === 'Enter' && body.classList.contains('ready')) start(); };
$('mute').onclick = () => { const on = sound.toggle(); $('mute').textContent = on ? 'Sound on' : 'Sound off'; $('mute').setAttribute('aria-pressed', !on); };
addEventListener('keydown', e => { if (body.dataset.screen === 'play' && !$('ask').hidden && /^[1-4]$/.test(e.key)) $('opts').children[e.key - 1]?.click(); });
addEventListener('resize', () => { resize(); if (TEST) draw(); }); addEventListener('visibilitychange', () => sound.sleep(document.hidden));
if (TEST) window.game = { step, draw, get S() { return S; }, set(l, k, w = 5000) { run++; life = l; n = k; S = { wealth: w, good: Math.min(k, 4), total: k, log: LIVES[l].slice(0, k).map((s, i) => ({ age: s.age, choice: s.choices[0].text, good: i < 4, change: s.choices[0].wealthChange })), name: '' }; return chapter(); }, ask, choose, react, clearItem, next, finish, start, cam, SCENES, LIVES, get hero() { return hero; }, advance(s) { for (let i = 0; i < s * 20; i++) step(.05); }, renderer, camera, setScene, need, resize, menu };
boot();
