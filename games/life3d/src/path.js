import { Mesh, InstancedMesh, PlaneGeometry, ShaderMaterial, Matrix4, Vector3, Quaternion, Euler, Points, BufferGeometry, BufferAttribute, AdditiveBlending } from 'three';
import { $, TEST, clamp, lerp, renderer, scene, camera, progress, tex, file, U, propGeometry, dynamic, film, resize, sized, draw, Q } from './engine.js';
import { PLACES, loadPlace, showPlace, reflect, forget } from './places.js';
import { QUESTIONS, PATHS } from './path-data.js';
import { SUITS } from './scenes.js';
import { makeRobot } from './actor.js';
import { sound } from './sound.js';

const body = document.body, still = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = s => new Promise(r => setTimeout(r, s * 1000)), track = name => window.va?.('event', { name });
const pop = t => t <= 0 ? .001 : t >= 1 ? 1 : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, narrow = () => innerWidth / innerHeight < .8;

// one day, five places, three questions in each
const PARTS = [
  { place: 'bedroom', time: 'morning', wear: ['a_sleep'], song: 'day' }, { place: 'office', time: 'morning', wear: ['a_tie'], song: 'day' }, { place: 'cafe', time: 'golden', wear: ['a_glasses'], song: 'day' }, { place: 'park', time: 'golden', wear: ['a_scarf'], song: 'out' }, { place: 'airport', time: 'dusk', wear: ['a_pack'], song: 'night' },
];
// an object for every answer
const THINGS = [
  ['i_idea', 'n_talk', 'n_bolt', 'n_lens'], ['n_mic', 'n_phones', 'n_swap', 'n_door'], ['i_loan', 'n_globe', 'n_trophy', 'n_balloon'],
  ['i_work', 'i_web', 'i_rocket', 'n_easel'], ['n_crown', 'n_puzzle', 'n_compass', 'n_gear'], ['i_up', 'i_grad', 'i_heart', 'n_palette'],
  ['i_up', 'piggy', 'i_shop', 'i_plane'], ['i_key', 'n_shield', 'n_bolt', 'n_plant'], ['n_wallet', 'i_clock', 'i_down', 'n_lock'],
  ['i_clock', 'i_cash', 'i_heart', 'n_target'], ['i_shop', 'i_case', 'i_house', 'n_trophy'], ['n_bricks', 'n_photo', 'n_plant', 'a_pack'],
  ['n_sign', 'n_wallet', 'n_lock', 'n_map'], ['n_dumbbell', 'n_swap', 'n_talk', 'n_book'], ['n_compass', 'i_loan', 'n_star', 'n_puzzle'],
];
const ENDS = {
  entrepreneur: { place: 'office', time: 'golden', wear: ['a_tie'], things: ['i_rocket', 'i_shop'] }, creative: { place: 'flat', time: 'golden', wear: ['a_beanie'], things: ['n_palette', 'n_easel'] },
  expert: { place: 'flat', time: 'night', wear: ['a_glasses', 'a_grad'], things: ['n_trophy', 'n_book'] }, leader: { place: 'office', time: 'morning', wear: ['a_glasses', 'a_tie'], things: ['n_crown', 'n_star'] },
  nomad: { place: 'airport', time: 'golden', wear: ['a_pack'], things: ['n_globe', 'n_balloon'] }, helper: { place: 'park', time: 'golden', wear: ['a_scarf'], things: ['i_heart', 'n_plant'] },
};
const MENU = { place: 'park', time: 'golden', wear: [], things: ['n_compass', 'n_globe', 'n_trophy', 'i_heart'] };

// ---------------------------------------------------------------- the robot, the objects round it and the sparkles
let G, hero, blobs, blobN = 0, place, sc, dust; const things = [], M4 = new Matrix4(), V = new Vector3(), QT = new Quaternion(), SC = new Vector3(), wrong = { piggy: 2.7, a_pack: .4 };
function stage() {
  hero = makeRobot(G, SUITS.you); hero.st = { mode: 'idle', speed: 0, dx: 0, sit: false }; scene.add(hero.R);
  for (let i = 0; i < 4; i++) { const m = new Mesh(G.i_idea, dynamic({ two: 1 })); m.material.uniforms.lift.value = .34; m.material.uniforms.glow.value = .38; m.visible = false; m.i = i; m.s = 0; m.at = new Vector3(); m.big = 0; things.push(m); scene.add(m); }
  blobs = new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    vertexShader: 'varying vec2 vU; varying float vA; void main(){ vU = uv*2.-1.; vA = instanceMatrix[1][1]; gl_Position = projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 vU; varying float vA; void main(){ float d = length(vU); gl_FragColor = vec4(0.,0.,0.,vA*pow(max(1.-d,0.),1.5)); }' }), 12); blobs.frustumCulled = false; blobs.renderOrder = 1; scene.add(blobs);
  const n = 70, g = new BufferGeometry(), s = new Float32Array(n * 3); for (let i = 0; i < s.length; i++) s[i] = Math.random(); g.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('seed', new BufferAttribute(s, 3));
  dust = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { k: { value: 9 }, h: { value: 500 } }, vertexShader: `attribute vec3 seed; uniform float k, h; varying float vA; varying vec3 vS; void main(){ vS = seed; float a = seed.x*6.283, b = seed.y*3.14-1.57, r = (1.-exp(-k*3.))*(.35+.75*seed.z); vec3 p = vec3(cos(a)*cos(b),sin(b),sin(a)*cos(b))*r; p.y -= k*k*.35; vA = max(1.-k*(.9+.5*seed.z),0.); vec4 v = viewMatrix*modelMatrix*vec4(p,1.); gl_Position = projectionMatrix*v; gl_PointSize = h*(.012+.02*seed.z)*vA/-v.z; }`,
    fragmentShader: `varying float vA; varying vec3 vS; void main(){ vec2 q = abs(gl_PointCoord-.5)*2.; float s = max(1.-length(q),0.)*.6+max(1.-q.x*q.y*40.-length(q),0.); gl_FragColor = vec4(mix(vec3(1.,.75,.25),vec3(.45,1.,.9),step(.6,vS.x))*s*vA*3.,1.); }` })); dust.frustumCulled = false; dust.renderOrder = 5; scene.add(dust);
}
const blob = (x, z, w, l, a) => { if (blobN < 12 && a > .01) blobs.setMatrixAt(blobN++, M4.compose(V.set(x, hero.R.position.y + .012, z), QT.identity(), SC.set(w, a, l))); };
const light = (u, at) => { const p = place.info.probe[at] || place.info.probe.mid; for (let i = 0; i < 4; i++) u[i].set(...p[i]); };
function setScene(r, s) {
  place = r; sc = s; showPlace(r, s.time, film); const p = r.info.act.mid; hero.R.position.set(p[0], p[1], p[2]); hero.R.rotation.y = Math.PI; hero.dress(s.wear); hero.look(0); hero.st.mode = 'idle'; light(hero.probe, 'mid'); const nite = s.time === 'night' || s.time === 'dusk';
  hero.mats.forEach(m => { m.uniforms.lift.value = PLACES[r.name].out ? .02 : nite ? .13 : .06; m.uniforms.glow.value = nite ? .62 : .85; }); things.forEach(m => { light(m.material.uniforms.probe.value, 'mid'); m.visible = false; });
  hero.R.visible = false; dust.visible = blobs.visible = false; reflect(PLACES[r.name]); hero.R.visible = dust.visible = blobs.visible = true; for (let i = 0; i < 40; i++) hero.update(hero.st, .05, i * .05); cam.cut = true;
}
// four places round the robot: left up, left down, right up, right down
const slot = (i, n) => { const p = hero.R.position, t = narrow(), side = n < 3 ? (i ? 1 : -1) : i < 2 ? -1 : 1, high = n < 3 ? 1 : i % 2 === 0; return new Vector3(p.x + side * (t ? .78 : .98) * (high ? 1 : 1.06), high ? (t ? 1.42 : 1.36) : .62, p.z + (high ? .25 : .42)); };
function put(names) { things.forEach((m, i) => { m.visible = i < names.length; if (!m.visible) return; m.geometry = G[names[i]]; const b = m.geometry.boundingBox, c = b.getCenter(V.set(0, 0, 0)), e = Math.max(b.max.x - b.min.x, b.max.y - b.min.y); m.mid = c.clone(); m.fit = (narrow() ? .44 : names.length < 3 ? .62 : .54) / e; m.flip = wrong[names[i]] || 0; m.t = -i * .09; m.state = 'in'; m.at.copy(slot(i, names.length)); m.big = 0; m.k = 0; }); }

// ---------------------------------------------------------------- camera
const cam = { t: 0, cut: true, p: new Vector3(), l: new Vector3() }, want = new Vector3(), look = new Vector3(); let pick = -1, over = -1;
function shoot(d) {
  const a = hero.R.position, t = cam.t, tall = narrow(), scr = body.dataset.screen, asp = innerWidth / innerHeight, end = scr === 'end', dist = tall ? Math.min(1.12 / (.577 * asp), 4.2) : end ? 3.5 : 3.75; let z = a.z + dist - (still ? 0 : Math.min(t * .02, .2)); z = Math.min(z, PLACES[place.name].deep || 99);
  want.set(a.x + Math.sin(t * .21) * (still ? 0 : .13), 1.34, z); look.set(a.x, .98, a.z); const k = cam.cut || still ? 1 : 1 - Math.exp(-2.6 * d); cam.p.lerp(want, k); cam.l.lerp(look, k); cam.cut = false; camera.position.copy(cam.p); camera.lookAt(cam.l);
  const fov = tall ? clamp(2 * Math.atan(1.12 / ((z - a.z) * asp)) * 57.3, 50, 80) : clamp(2 * Math.atan(1.62 / (z - a.z)) * 57.3, 42, 52); if (Math.abs(camera.fov - fov) > .05) { camera.fov = fov; frame(); }
}
function frame() {
  const w = innerWidth, h = innerHeight, tall = narrow(), s = body.dataset.screen, p = s === 'title' ? 0 : tall ? (s === 'end' ? .62 : .54) : w > 900 ? .42 : .50;
  if (tall) camera.setViewOffset(w, h, 0, h * p * .40, w, h); else camera.setViewOffset(w, h, -w * p * .49, 0, w, h); camera.updateProjectionMatrix();
}
sized(frame);

// ---------------------------------------------------------------- every frame
function step(d) {
  U.time.value += d; const t = U.time.value; cam.t += d; blobN = 0; dust.material.uniforms.k.value += d; dust.material.uniforms.h.value = innerHeight * Q.ratio; if (!place) return;
  if (hero.st.mode === 'cheer' && (hero.glad -= d) < 0) hero.st.mode = 'idle'; hero.update(hero.st, d, t); const p = hero.R.position; blob(p.x, p.z, .95, .75, .55); blob(p.x, p.z, .5, .4, .5);
  for (const m of things) if (m.visible) {
    m.t += d; let s = pop(m.t * 2.4), x = m.at.x, y = m.at.y + Math.sin(t * 1.6 + m.i * 1.7) * .03, z = m.at.z; m.big = lerp(m.big, m.i === over ? 1 : 0, 1 - Math.exp(-9 * d)); s *= 1 + m.big * .22;
    if (m.state === 'out') { m.k += d; s *= Math.max(1 - m.k * 4, 0); if (m.k > .3) m.visible = false; } if (m.state === 'go') { m.k += d; const k = clamp(m.k / .62, 0, 1), e = k * k * (3 - 2 * k); x = lerp(x, p.x, e); y = lerp(y, p.y + .98, e) + Math.sin(k * 3.14) * .28; z = lerp(z, p.z + .34, e); s *= lerp(1.2, .12, k * k); if (m.k > .64) { m.visible = false; dust.position.set(p.x, p.y + 1.0, p.z + .35); dust.material.uniforms.k.value = 0; sound.star(); hero.st.mode = 'cheer'; hero.glad = .95; } }
    const f = m.fit * s, r = m.flip + Math.sin(t * .8 + m.i * 2) * .38 + (1 - clamp(m.t * 1.5, 0, 1)) * 4 + (m.state === 'go' ? m.k * 7 : 0); m.scale.setScalar(Math.max(f, .001)); m.rotation.y = r; const c = Math.cos(r), q = Math.sin(r); m.position.set(x - (m.mid.x * c + m.mid.z * q) * f, y - m.mid.y * f, z - (-m.mid.x * q + m.mid.z * c) * f); if (m.at.y < 1) blob(x, z, .55 * Math.min(s, 1), .4, .28);
  }
  blobs.count = blobN; blobs.instanceMatrix.needsUpdate = true; shoot(d); tags();
}
// letters beside the objects, so that every object can be matched with its answer
function tags() { const on = body.dataset.screen === 'play', w = innerWidth, h = innerHeight; for (const m of things) { const e = $('tags').children[m.i], v = on && m.visible && m.state === 'in' && m.t > .25; e.hidden = !v; if (!v) continue; V.set(m.at.x, m.at.y - (narrow() ? .29 : .33), m.at.z).project(camera); e.style.transform = `translate(-50%,-50%) translate(${((V.x + 1) / 2 * w).toFixed(1)}px,${((1 - V.y) / 2 * h).toFixed(1)}px)`; e.classList.toggle('on', m.i === over); } }
let last = 0, slow = 0, fast = 0, seen = 0;
function loop(now) {
  requestAnimationFrame(loop); if (document.hidden || !place) { last = now; return; } const d = Math.min((now - last) / 1000, .1); last = now; step(d); draw();
  if (++seen > 40) { d > .03 ? (slow++, fast = 0) : d < .019 ? (fast++, slow = Math.max(0, slow - 1)) : 0; if (slow > 24 && Q.ratio > .8) { Q.ratio = Math.max(.75, Q.ratio * .85); slow = 0; resize(); } else if (fast > 900 && Q.ratio < Q.max * .8) { Q.ratio = Math.min(Q.max, Q.ratio * 1.12); fast = 0; resize(); } }
}

// ---------------------------------------------------------------- the questions
let n = 0, answers = [], busy = false, run = 0, result = null; const screen = v => { body.dataset.screen = v; frame(); };
async function fade(on) { $('fade').className = on ? 'on' : ''; if (!TEST) await wait(on ? .45 : .1); }
const need = name => { const p = loadPlace(name); p.place = name; return p; };
async function ready(p) { let done; p.then(() => done = 1, () => { }); await Promise.race([p.catch(() => { }), wait(.35)]); if (!done) $('wait').hidden = false; for (let k = 0; ; k++) { try { const r = await p; $('wait').hidden = true; return r; } catch (e) { $('waitt').textContent = 'Trying to reach the next place again'; await wait(Math.min(2 + k * 2, 8)); p = need(p.place); } } }
async function part() {
  const my = run, k = Math.floor(n / 3), s = PARTS[k]; await fade(true); $('ta').textContent = QUESTIONS[n].part; $('tb').textContent = `Part ${k + 1} of 5`; screen('title'); sound.page(); const [r] = await Promise.all([ready(need(s.place)), TEST ? 0 : wait(1.3)]); if (my !== run) return;
  setScene(r, s); cam.t = 0; sound.play(s.song); screen('play'); question(); await fade(false); const nx = PARTS[k + 1]; forget([s.place, nx?.place]); if (nx && !TEST) setTimeout(() => need(nx.place).catch(() => { }), 1500);
}
function question() {
  const q = QUESTIONS[n]; busy = false; over = -1; $('qn').textContent = `Question ${n + 1} of 15`; $('fill').style.transform = `scaleX(${n / 15})`; $('q').textContent = q.text; $('sub').textContent = q.sub; $('back').hidden = n % 3 === 0;
  $('opts').replaceChildren(...q.choices.map(([t], i) => { const b = document.createElement('button'), l = document.createElement('i'), s = document.createElement('span'); l.textContent = 'ABCD'[i]; s.textContent = t; b.append(l, s); b.onclick = () => answer(i); b.onpointerenter = b.onfocus = () => over = i; b.onpointerleave = b.onblur = () => over = -1; return b; })); $('panel').scrollTop = 0; put(THINGS[n]); hero.st.mode = 'think'; sound.pop();
}
async function answer(i) {
  if (busy) return; busy = true; const my = run; answers[n] = i; [...$('opts').children].forEach((b, k) => { b.disabled = true; b.className = k === i ? 'picked' : 'faded'; }); over = -1; things.forEach(m => { m.k = 0; m.state = m.i === i ? 'go' : 'out'; }); hero.st.mode = 'idle'; sound.jump(); $('fill').style.transform = `scaleX(${(n + 1) / 15})`;
  if (!TEST) await wait(still ? .5 : 1.35); if (my !== run) return; n++; if (n > 14) finish(); else if (n % 3 === 0) part(); else question();
}
function back() { if (busy || n % 3 === 0) return; sound.click(); n--; question(); }
function score() {
  const t = {}; answers.forEach((a, i) => { const k = QUESTIONS[i].choices[a][1]; t[k] = (t[k] || 0) + 1; }); const v = k => t[k] || 0;
  const s = { entrepreneur: v('entrepreneur') * 3 + v('action') * 2 + v('startup') * 2 + v('risk'), creative: v('creative') * 5 + v('creator') * 4 + v('impact'), expert: v('methodical') * 2 + v('analytical') * 2 + v('expert') * 3 + v('excellence'), leader: v('leader') * 3 + v('social') * 2 + v('extrovert') + v('purpose'), nomad: v('freedom') * 3 + v('nomad') * 3 + v('flexible') * 2 + v('remote') * 2, helper: v('helper') * 3 + v('impact') * 2 + v('social') + v('purpose') * 2 };
  return { key: Object.entries(s).sort((a, b) => b[1] - a[1])[0][0], traits: Object.entries(t).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]) };
}
async function finish(force) {
  const my = run; track('Life Path finished'); const r0 = force ? { key: force, traits: [] } : score(), P = PATHS[r0.key], s = ENDS[r0.key]; result = r0.key; await fade(true); $('ta').textContent = 'Your life path'; $('tb').textContent = 'Putting your answers together'; screen('title');
  const [r] = await Promise.all([ready(need(s.place)), TEST ? 0 : wait(2)]); if (my !== run) return; forget([s.place]); setScene(r, s); put(s.things); hero.st.mode = 'cheer'; hero.glad = 3; cam.t = 0; sound.play('out');
  $('et').textContent = P.name; $('eg').textContent = P.tagline; $('nums').replaceChildren(...P.stats.map(([v, l]) => { const d = document.createElement('div'), b = document.createElement('b'); b.textContent = v; d.append(b, l); return d; })); for (const k of ['personality', 'career', 'money', 'action']) $('r_' + k).textContent = P[k];
  $('stepsbox').hidden = !P.steps.length; $('steps').replaceChildren(...P.steps.map(([t, d, url, label]) => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = t; li.append(b, d); if (url) { const a = document.createElement('a'); a.href = url; a.textContent = label; li.append(' ', a); } return li; }));
  screen('end'); $('end').scrollTop = 0; await fade(false); sound.win(); if (!force) coach(P, r0.traits, my);
}
const noAI = TEST;
async function coach(P, traits, my) {
  if (noAI) return; const list = answers.map((a, i) => `Q${i + 1}: ${QUESTIONS[i].choices[a][0]}`).join(' | ');
  const prompt = `You are a brilliant life coach AI on PlayAI.live. Based on someone's quiz answers, give them a personal life path analysis.\nTheir life path type: "${P.name}": ${P.tagline}\nTheir dominant traits: ${traits.join(', ')}\nTheir answers: ${list}\nWrite 4 short analyses of 2-3 sentences each. Respond ONLY with valid JSON: {"personality":"...","career":"... with 2-3 job titles","money":"... with one key advice","action":"one specific action for THIS WEEK"}. Use 'you', be specific, no line breaks inside strings. Never name investment products, funds or brokers.`;
  try { const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ feature: 'game', messages: [{ role: 'user', content: prompt }] }) }), d = await r.json(), j = JSON.parse(d.content[0].text.match(/\{[\s\S]*\}/)[0]); if (my === run) for (const k of ['personality', 'career', 'money', 'action']) if (typeof j[k] === 'string' && j[k]) $('r_' + k).textContent = j[k]; } catch (e) { }
}
async function share() {
  track('Life Path shared'); const P = PATHS[result], url = 'https://www.playai.live/games/life-path-3d.html', text = `My life path is ${P.name}: ${P.tagline}. What is yours?`;
  try { if (navigator.share) await navigator.share({ title: 'My life path', text, url }); else { await navigator.clipboard.writeText(text + ' ' + url); $('share').textContent = 'Copied'; setTimeout(() => $('share').textContent = 'Share my path', 1800); } } catch (e) { }
}
function start() { sound.start(); sound.click(); run++; n = 0; answers = []; part(); }
async function menu() { run++; const my = run; await fade(true); const r = await ready(need(MENU.place)); if (my !== run) return; setScene(r, MENU); put(MENU.things); hero.st.mode = 'wave'; cam.t = 0; screen('menu'); sound.play('out'); await fade(false); }

// ---------------------------------------------------------------- start
async function boot() {
  $('reload').hidden = true; $('loadt').textContent = 'Loading'; progress.reset();
  try { const [a, b, c, r] = await Promise.all([file('props'), file('items'), file('path'), need(MENU.place), tex('print_c')]); G ||= { ...propGeometry(a), ...propGeometry(b), ...propGeometry(c) }; if (!hero) stage(); resize(); setScene(r, MENU); put(MENU.things); hero.st.mode = 'wave'; step(.016); draw(); body.classList.add('ready'); if (!TEST) { need('bedroom').catch(() => { }); requestAnimationFrame(loop); } }
  catch (e) { console.warn(e); $('loadt').textContent = 'The game did not load. Check your connection.'; $('reload').hidden = false; }
}
$('tags').innerHTML = [0, 1, 2, 3].map(i => `<button tabindex="-1" aria-hidden="true" hidden>${'ABCD'[i]}</button>`).join(''); [...$('tags').children].forEach((b, i) => { b.onclick = () => answer(i); b.onpointerenter = () => over = i; b.onpointerleave = () => over = -1; });
// tapping an object chooses it as well
$('view').onclick = e => { if (body.dataset.screen !== 'play' || busy) return; let best = 9, hit = -1; for (const m of things) if (m.visible) { V.copy(m.at).project(camera); const d = Math.hypot((V.x + 1) / 2 * innerWidth - e.clientX, (1 - V.y) / 2 * innerHeight - e.clientY) / innerHeight; if (d < best) { best = d; hit = m.i; } } if (best < .11) answer(hit); };
$('go').onclick = $('again').onclick = start; $('back').onclick = back; $('share').onclick = share; $('home').onclick = menu; $('reload').onclick = boot; $('mute').onclick = () => { const on = sound.toggle(); $('mute').textContent = on ? 'Sound on' : 'Sound off'; $('mute').setAttribute('aria-pressed', !on); };
addEventListener('keydown', e => { if (body.dataset.screen !== 'play') return; const i = 'abcd'.indexOf(e.key.toLowerCase()), k = i >= 0 ? i : '1234'.indexOf(e.key); if (k >= 0 && e.key.length === 1) answer(k); });
addEventListener('resize', () => { resize(); things.forEach(m => { if (m.visible) m.at.copy(slot(m.i, things.filter(x => x.visible).length)); }); if (TEST) draw(); }); addEventListener('visibilitychange', () => sound.sleep(document.hidden));
if (TEST) window.game = { step, draw, answer, finish, menu, start, set(k) { run++; n = k - k % 3; answers = []; return part().then(() => { n = k; question(); }); }, advance(s) { for (let i = 0; i < s * 20; i++) step(.05); }, camera, get hero() { return hero; }, hover(i) { over = i; }, things };
boot();
