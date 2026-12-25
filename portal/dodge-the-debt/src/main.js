import { Mesh, Group, InstancedMesh, InstancedBufferGeometry, InstancedBufferAttribute, BufferGeometry, BufferAttribute, PlaneGeometry, CylinderGeometry, IcosahedronGeometry, ShaderMaterial, Matrix4, Vector3, Vector2, Color, Quaternion, AdditiveBlending, NormalBlending, CustomBlending, BackSide, DoubleSide, DynamicDrawUsage, Sphere } from 'three';
import { $, TEST, clamp, lerp, phone, renderer, scene, root, camera, progress, tex, file, T, U, NOISE, sceneryParts, propGeometry, dynamic, film, resize, draw, Q, wetMeshes, dryOnly } from '../../../games/coin3d/src/engine.js';
import { WORLDS as SITE_WORLDS, LOOKS, SIZE, TIPS } from '../../../games/coin3d/src/worlds.js';
import { makeRobot } from '../../../games/coin3d/src/robot.js';
import { sound } from 'game-sound';       // which files these two mean is set in build.sh, one pair for each game site
import { portal } from 'game-site';
import { UPGRADES, activeGoals } from './bank.js';

// shorter levels than the site version, so that the next, faster one is never far away
const WORLDS = SITE_WORLDS.slice(0, 2).map(w => ({ ...w, length: w.sea ? 620 : 540 }));
// metres a second in each level; after the last one it keeps creeping up to the top speed
const PACE = [13.5, 16.5, 19, 21.3, 23.4, 25.2, 26.7, 28], TOP = 31;
const pace = n => (n < PACE.length ? PACE[n] : Math.min(TOP, PACE.at(-1) + (n - PACE.length + 1) * .6)) + (Wd.sea ? .8 : 0);
const quick = () => Math.sqrt(Math.max(1, S.v / 13));            // jumps, slides and lane changes get snappier with speed
const LX = 2.42, CH = 48, body = document.body, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touchy = portal.touch ?? phone;                             // the site knows the device better than the browser does
const KEY = 'dodge_the_debt';
const save = (() => { let s = {}; try { s = JSON.parse(portal.read(KEY)) || {}; } catch (e) { } return { best: s.best || [], open: s.open || [true], coins: s.coins || 0, own: s.own || {}, goals: s.goals || [] }; })();
const keep = () => portal.write(KEY, JSON.stringify(save));
const own = id => save.own[id] || 0;

// ---------------------------------------------------------------- the world
let Wd, G, chunks = [], pools = {}, live = [], robot, coins, coinList = [], shades, back, arch, fx = {}, cityMat;
const loads = {};
const load = w => loads[w.id] ||= Promise.all([Promise.all([file('props'), file('props_' + w.id)]), Promise.all(w.chunks.map(file)), ...w.tex.map(tex), ...w.chunks.map(c => tex(c + '_lm'))]).then(([p, c]) => ({ p, c })).catch(e => { delete loads[w.id]; throw e; });
const add = (o, order = 0) => { o.renderOrder = order; root.add(o); return o; };
const VSP = `varying vec2 vUv; varying vec3 vP; uniform float mir; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vP.y *= mir; gl_Position = projectionMatrix*viewMatrix*w; }`;
const glass = (vs, fs, o = {}) => new ShaderMaterial({ vertexShader: vs, fragmentShader: NOISE + fs, transparent: true, depthWrite: false, blending: AdditiveBlending, ...o, uniforms: { ...U, ...(o.uniforms || {}) } });

function build(w, { p, c }) {
  root.clear(); wetMeshes.clear(); dryOnly.clear(); chunks = []; pools = {}; live = []; Wd = w; fx = {}; back = null; U.env.value = T.city_env || null; U.fogC.value.setRGB(...w.fogC);
  Object.assign(film.uniforms.expo, { value: w.expo }); film.uniforms.glow.value = w.glow; film.uniforms.vig.value = w.vig; film.uniforms.tone.value.setRGB(...w.tone);
  G ||= {}; for (const b of p) if (!b.used) { b.used = 1; Object.assign(G, propGeometry(b)); }
  const sets = w.chunks.map((n, i) => sceneryParts(c[i], T[n + '_lm'], LOOKS[w.look], w.sea, w.range));
  for (let i = 0; i < 6; i++) {
    const g = new Group(); g.userData.k = i; for (const s of sets[i % 3]) { const m = new Mesh(s.geo, s.mat); m.frustumCulled = false; g.add(m); if (s.wet) wetMeshes.add(m); } add(g); chunks.push(g);
  }
  cityMat = dynamic(w.sea); if (w.sea) cityMat.uniforms.mood.value.setRGB(.13, .14, .13); robot = makeRobot(G, w.sea); add(robot.R);
  coins = new InstancedMesh(G.coin, cityMat.clone(), 130); coins.material.uniforms = { ...cityMat.uniforms, glow: { value: 1 }, mood: { value: new Color(.26, .20, .05) } }; coins.frustumCulled = false; coins.instanceMatrix.setUsage(DynamicDrawUsage); add(coins);
  arch = add(new Mesh(G.finish, cityMat)); makeShades(); w.sea ? makeSea() : makeCity(); makeSparks(); makeBubble();
}
function piece(name) {
  const pool = pools[name] ||= []; let o = pool.find(o => !o.visible); if (!o) { const jelly = name === 'jelly'; o = add(new Mesh(G[name], jelly ? pools.jm ||= dynamic(true, { wave: 1.6, jelly: 1, clear: .82, two: 1 }) : cityMat), jelly ? 3 : 0); pool.push(o); }
  o.visible = true; o.rotation.set(0, 0, 0); o.scale.setScalar(1); return o;
}
const dummy = new Matrix4(), pos = new Vector3(), quat = new Quaternion(), scl = new Vector3(), UP = new Vector3(0, 1, 0);

function makeShades() {                                         // soft contact shadows under everything that moves
  const g = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2); shades = new InstancedMesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: NormalBlending, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    vertexShader: `varying vec2 vUv; varying float vA; void main(){ vUv = uv*2.-1.; vA = instanceMatrix[1][1]; vec4 p = instanceMatrix*vec4(position,1.); gl_Position = projectionMatrix*viewMatrix*modelMatrix*p; }`,
    fragmentShader: `varying vec2 vUv; varying float vA; void main(){ vec2 q = abs(vUv); float d = length(max(q-.45,0.))/.55; gl_FragColor = vec4(0.,0.,0.,vA*pow(max(1.-d,0.),1.6)); }` }), 60); shades.frustumCulled = false; add(shades, 1); dryOnly.add(shades);
}
let nShade = 0; const shade = (x, z, w, l, a, y = .02) => { if (nShade < 60) shades.setMatrixAt(nShade++, dummy.compose(pos.set(x, y, z), quat.identity(), scl.set(w, a, l))); };

function makeCity() {
  back = add(new Mesh(new CylinderGeometry(230, 230, 150, 48, 1, true, Math.PI * .62, Math.PI * .76), new ShaderMaterial({ side: BackSide, uniforms: U, vertexShader: VSP, fragmentShader: NOISE + `varying vec2 vUv; varying vec3 vP; uniform float time; uniform vec3 fogC;
    float tower(vec2 p, float w, float s, out vec2 cell){ float i = floor(p.x/w), h = h1(vec2(i,s)), g = step(.12,h1(vec2(i,s+3.))); cell = vec2(p.x-i*w,p.y); float hh = (18.+h*h*62.)*g; float st = step(.55,h1(vec2(i,s+9.))); hh -= st*step(w*.28,abs(cell.x-w*.5))*hh*.22; return hh; }
    void main(){ vec2 p = vec2(vUv.x*560.,vP.y); vec3 c = mix(fogC*2.6,vec3(.010,.011,.030),smoothstep(0.,95.,p.y)); float cl = fbm(p*vec2(.018,.035)+vec2(time*.006,0.)); c += vec3(.075,.030,.085)*smoothstep(.35,.8,cl)*smoothstep(110.,12.,p.y);
      for(int k=0;k<3;k++){ float f = float(k), w = 17.-f*3.; vec2 q; float hh = tower(p+vec2(f*37.,0.),w,f*5.+1.,q)*(1.25-f*.22); float in_ = step(p.y,hh)*step(.6,q.x)*step(q.x,w-.6); vec3 b = mix(vec3(.030,.026,.062),vec3(.010,.010,.022),f*.5);
        vec2 g = vec2(1.5,2.2), id = floor(p/g)+f*31., u = fract(p/g); float on = step(.62,h1(id))*step(.22,u.x)*step(u.x,.80)*step(.25,u.y)*step(u.y,.75)*step(p.y,hh-2.5); vec3 wc = mix(vec3(1.,.66,.34),vec3(.55,.72,1.),step(.72,h1(id+5.))); b += wc*on*(.10+.42*h1(id+2.))*(.45+f*.35);
        c = mix(c,b,in_); float rd = length(vec2(q.x-w*.5,p.y-hh-1.2)); c += vec3(1.,.08,.06)*smoothstep(.9,.1,rd)*step(24.,hh)*(.6+.6*sin(time*2.+h1(vec2(floor((p.x+f*37.)/w),f))*20.)); }
      gl_FragColor = vec4(c,1.); }` }))); back.position.y = 60; back.frustumCulled = false;
  const n = phone ? 900 : 1500, g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); const a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); g.setAttribute('seed', new InstancedBufferAttribute(a, 4)); g.instanceCount = n; g.boundingSphere = new Sphere(new Vector3(), 1e5);
  fx.rain = add(new Mesh(g, glass(`attribute vec4 seed; varying vec2 vUv; varying float vA; uniform float time, mir, run; void main(){ vUv = uv; vec3 b = vec3(15.,11.,34.); vec3 o = vec3(seed.x, fract(seed.y-time*(1.15+seed.w*.35)), seed.z); vec3 c = cameraPosition; c.y = 0.;
      vec3 p = vec3((o.x-.5)*b.x, o.y*b.y, -o.z*b.z); p.z = c.z+3.-mod(o.z*b.z+c.z, b.z); p.x += c.x; vec3 dir = normalize(vec3(.05,1.,-run*.022)); float L = .34+seed.w*.38; vec3 side = normalize(cross(dir,cameraPosition-p)); p += dir*position.y*L+side*position.x*.011; vA = smoothstep(1.2,3.5,distance(cameraPosition,p))*(.5+.5*seed.w); p.y *= mir; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,
    `varying vec2 vUv; varying float vA; void main(){ float a = smoothstep(.5,0.,abs(vUv.x-.5))*smoothstep(0.,.3,vUv.y)*smoothstep(1.,.6,vUv.y); gl_FragColor = vec4(vec3(.62,.66,.86)*a*vA*.26,1.); }`, { uniforms: { run: { value: 0 } } })), 6); fx.rain.frustumCulled = false; dryOnly.add(fx.rain);
  fx.lamps = add(new Mesh(new BufferGeometry(), glass(`attribute vec3 at; attribute vec3 col; varying vec2 vUv; varying vec3 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = col; vec4 v = viewMatrix*modelMatrix*vec4(at,1.); v.z += .3; v.xy += position.xy*position.z; gl_Position = projectionMatrix*v; }`, `varying vec2 vUv; varying vec3 vC; void main(){ float d = length(vUv); gl_FragColor = vec4(vC*(pow(max(1.-d,0.),3.)*.5+pow(max(1.-d,0.),14.)*1.4),1.); }`)), 5); fx.lamps.frustumCulled = false;
  const ps = [], at = [], col = [], uv = [], ix = []; let v = 0; for (let k = -9; k < 12; k++) for (const s of [-1, 1]) { for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ps.push(x * 1.25, y * 1.25, 1); at.push(s * 3.4, 5.72, -(k * 16 + 8)); col.push(1, .68, .38); uv.push(x * .5 + .5, y * .5 + .5); } ix.push(v, v + 1, v + 2, v, v + 2, v + 3); v += 4; }
  const lg = fx.lamps.geometry; lg.setAttribute('position', new BufferAttribute(new Float32Array(ps), 3)); lg.setAttribute('at', new BufferAttribute(new Float32Array(at), 3)); lg.setAttribute('col', new BufferAttribute(new Float32Array(col), 3)); lg.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); lg.setIndex(ix);
}
function makeSea() {
  back = add(new Mesh(new CylinderGeometry(170, 170, 200, 40, 1, true), new ShaderMaterial({ side: BackSide, uniforms: U, vertexShader: VSP, fragmentShader: `varying vec2 vUv; varying vec3 vP; void main(){ float up = clamp(vP.y*.012,0.,1.); gl_FragColor = vec4(mix(vec3(.012,.115,.20),vec3(.10,.46,.60),up*up*.6+up*.4),1.); }` })), -5); back.position.y = 60; back.frustumCulled = false;
  const top = fx.top = add(new Mesh(new PlaneGeometry(240, 240).rotateX(Math.PI / 2), new ShaderMaterial({ uniforms: U, vertexShader: VSP, fragmentShader: NOISE + `varying vec2 vUv; varying vec3 vP; uniform float time; void main(){ vec2 p = vP.xz*.10; float a = fbm(p+time*.10), b = fbm(p*2.1-time*.13+a*2.); float g = pow(clamp(1.-abs(a+b-1.)*3.2,0.,1.),4.); float d = length(vP-cameraPosition); vec3 c = vec3(.10,.44,.58)+vec3(.8,1.,.95)*g*1.4; c += vec3(1.,1.,.9)*exp(-length(vP.xz-cameraPosition.xz-vec2(4.,-26.))*.10)*1.3; gl_FragColor = vec4(mix(c, vec3(.07,.37,.50), 1.-exp(-d*.018)),1.); }` })), -4); top.position.y = 19; top.frustumCulled = false;
  // shafts of light
  const n = 26, g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); const a = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) a[i] = Math.random(); g.setAttribute('seed', new InstancedBufferAttribute(a, 4)); g.instanceCount = n; g.boundingSphere = new Sphere(new Vector3(), 1e5);
  fx.rays = add(new Mesh(g, glass(`attribute vec4 seed; varying vec2 vUv; varying float vA; uniform float time; void main(){ vUv = uv; float z = cameraPosition.z-6.-mod(seed.y*78.+cameraPosition.z, 78.); vec3 p = vec3((seed.x-.5)*30.+sin(time*.12+seed.w*9.)*1.2, 0., z); float y = (position.y+.5)*18.; p.x += position.x*(1.+seed.z*2.4)*(1.-.35*position.y)+y*.24; p.y = y; p.z -= y*-.30; float d = cameraPosition.z-z; vA = smoothstep(5.,14.,d)*smoothstep(84.,50.,d)*(.35+.65*pow(.5+.5*sin(time*(.35+seed.z*.5)+seed.w*30.),2.)); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,
    `varying vec2 vUv; varying float vA; void main(){ float a = pow(sin(vUv.x*3.1416),2.)*smoothstep(0.,.35,vUv.y); gl_FragColor = vec4(vec3(.45,.85,.80)*a*vA*.115,1.); }`)), 5); fx.rays.frustumCulled = false;
  // drifting specks
  const m = phone ? 260 : 460, h = new InstancedBufferGeometry(); h.index = q.index; h.setAttribute('position', q.attributes.position); h.setAttribute('uv', q.attributes.uv); const b = new Float32Array(m * 4); for (let i = 0; i < m * 4; i++) b[i] = Math.random(); h.setAttribute('seed', new InstancedBufferAttribute(b, 4)); h.instanceCount = m; h.boundingSphere = g.boundingSphere;
  fx.dust = add(new Mesh(h, glass(`attribute vec4 seed; varying vec2 vUv; varying float vA; uniform float time; void main(){ vUv = uv*2.-1.; vec3 b = vec3(16.,8.,30.); vec3 p = vec3((seed.x-.5)*b.x+sin(time*.3+seed.w*20.)*.4, mod(seed.y*b.y+time*(.05+seed.w*.10),b.y), 0.); p.z = cameraPosition.z-1.-mod(seed.z*b.z+cameraPosition.z,b.z); vec4 v = viewMatrix*vec4(p,1.); float d = -v.z; vA = smoothstep(1.,4.,d)*smoothstep(30.,16.,d); v.xy += position.xy*(.03+.05*seed.w*seed.w); gl_Position = projectionMatrix*v; }`, `varying vec2 vUv; varying float vA; void main(){ gl_FragColor = vec4(vec3(.55,.8,.8)*pow(max(1.-length(vUv),0.),1.5)*vA*.34,1.); }`)), 6); fx.dust.frustumCulled = false;
  // schools of fish that swim along the reef
  const schools = []; ['fisha', 'fishb', 'fishc'].forEach((name, k) => { const N = [22, 18, 46][k], im = add(new InstancedMesh(G[name], cityMat, N)); im.frustumCulled = false; im.instanceMatrix.setUsage(DynamicDrawUsage); schools.push({ im, N, f: Array.from({ length: N }, (_, i) => ({ g: i % (k === 2 ? 2 : 4), a: Math.random() * 6.3, x: (Math.random() - .5) * (k === 2 ? 5 : 2.6), y: (Math.random() - .5) * 1.7, z: (Math.random() - .5) * (k === 2 ? 6 : 3.4), s: (k === 2 ? .42 : .50) * (.75 + Math.random() * .6) })), k }); });
  const eul = new Vector3(), Z = new Vector3(0, 0, -1), dir = new Vector3();
  fx.tick = () => { const t = U.time.value; for (const { im, N, f, k } of schools) { for (let i = 0; i < N; i++) { const o = f[i], side = (o.g + k) % 2 ? 1 : -1, span = 80, base = o.g * 23 + k * 11, dirz = o.g % 3 === 1 ? 1 : -1, zz = -S.d + 6 - ((((base + S.d * 1 - t * 1.3 * dirz) % span) + span) % span) ; const sw = Math.sin(t * 1.1 + o.a) * .3, cx = side * (5.4 + 1.6 * Math.sin(zz * .11 + o.g * 2)) , cy = (k === 2 ? 5.4 : 2.7) + Math.sin(zz * .16 + o.g) * .8;
      pos.set(cx + o.x + sw * .4, cy + o.y + Math.cos(t * .9 + o.a) * .12, zz + o.z); dir.set(Math.cos(zz * .11 + o.g * 2) * .18 * side * -dirz + Math.sin(t * 9 + o.a * 5) * .16, Math.sin(t * .9 + o.a) * .08, dirz * -1 * -1).normalize(); quat.setFromUnitVectors(Z, dir); if (dirz > 0) quat.setFromAxisAngle(UP, Math.PI + dir.x); im.setMatrixAt(i, dummy.compose(pos, quat, scl.setScalar(o.s))); } im.instanceMatrix.needsUpdate = true; } if (Math.random() < .3) fx.spark((Math.random() < .5 ? -1 : 1) * (4 + Math.random() * 3), .2, -S.d - 8 - Math.random() * 30, 0, 1.4, 0, .10, 2.6, [.25, .5, .55], { g: -.6 }); };
}
function makeSparks() {                                         // one pool of little bright bits: coin sparkle, jet, splash, confetti
  const n = 420, g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); const A = new Float32Array(n * 4), B = new Float32Array(n * 4); g.setAttribute('at', new InstancedBufferAttribute(A, 4).setUsage(DynamicDrawUsage)); g.setAttribute('co', new InstancedBufferAttribute(B, 4).setUsage(DynamicDrawUsage)); g.instanceCount = n; g.boundingSphere = new Sphere(new Vector3(), 1e5);
  const m = add(new Mesh(g, glass(`attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*modelMatrix*vec4(at.xyz,1.); v.xy += position.xy*at.w*smoothstep(-1.2,-2.6,v.z); gl_Position = projectionMatrix*v; }`, `varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); float s = vC.a>1.5 ? smoothstep(1.,.8,max(abs(vUv.x),abs(vUv.y)*1.6))*(vC.a-2.) : (pow(max(1.-d,0.),2.)+pow(max(1.-abs(vUv.x)*7.,0.),2.)*max(1.-abs(vUv.y),0.)*.6+pow(max(1.-abs(vUv.y)*7.,0.),2.)*max(1.-abs(vUv.x),0.)*.6)*vC.a; gl_FragColor = vec4(vC.rgb*s,1.); }`)), 7); m.frustumCulled = false;
  const L = Array.from({ length: n }, () => ({ t: 0 })); let k = 0;
  fx.spark = (x, y, z, vx, vy, vz, size, life, c, o = {}) => { const s = L[k = (k + 1) % n]; Object.assign(s, { x, y, z, vx, vy, vz, size, life, t: life, c, g: o.g ?? 6, sq: o.sq || 0, drag: o.drag || 0 }); };
  fx.stepSparks = d => { for (let i = 0; i < n; i++) { const s = L[i]; if (s.t <= 0) { A[i * 4 + 3] = 0; continue; } s.t -= d; s.vy -= s.g * d; const q = Math.exp(-s.drag * d); s.vx *= q; s.vy *= q; s.vz *= q; s.x += s.vx * d; s.y = Math.max(.03, s.y + s.vy * d); s.z += s.vz * d; const u = Math.max(0, s.t / s.life); A.set([s.x, s.y, s.z, s.size * (s.sq ? 1 : .4 + .6 * u)], i * 4); B.set([...s.c, s.sq ? 2 + Math.min(1, u * 3) : u], i * 4); } g.attributes.at.needsUpdate = g.attributes.co.needsUpdate = true; };
}
function makeBubble() { fx.shield = add(new Mesh(new IcosahedronGeometry(1.02, 4), glass(`varying vec3 vN, vV; varying vec3 vP; uniform float mir; void main(){ vec4 w = modelMatrix*vec4(position,1.); vP = position; vN = mat3(modelMatrix)*normal; vV = cameraPosition-w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`, `varying vec3 vN, vV, vP; uniform float time, on; void main(){ float f = 1.-abs(dot(normalize(vN),normalize(vV))); float s = fbm(vP.xy*2.+time*.4); gl_FragColor = vec4((vec3(1.,.35,.62)*pow(f,4.)*.26+vec3(.5,.35,1.)*pow(f,1.6)*s*.05)*on,1.); }`, { uniforms: { on: { value: 0 } } })), 6); fx.shield.scale.set(.84, .95, .84); }

// ---------------------------------------------------------------- the course: worked out as you run, always with a way through
let R0 = 1; const rnd = () => { R0 = (R0 * 16807) % 2147483647; return R0 / 2147483647; }, pick = a => a[Math.floor(rnd() * a.length)];
const S = {};                                                   // the run
function reset(seed) {
  R0 = seed || (Date.now() % 2147480000) + 1; for (const o of live) o.m.visible = false; live = []; coinList = [];
  Object.assign(S, { mode: 'ready', d: 0, lane: 0, x: 0, y: 0, vy: 0, v: 0, slide: 0, fuel: 1, hold: false, hover: false, coins: 0, run: 0, chain: 0, chainT: 0, shield: 1 + own('fund'), magnet: 0, magnetMax: 7 + 2 * own('interest'), base: 0, stage: 0, jumps: 0, slides: 0, powers: 0, longest: 0, revived: false, asked: false, opened: '', paid: [], check: 0, next: 46, last: null, busy: [0, 0, 0], free: 0, safe: 0, bump: 0, t: 0, end: 0, dx: 0, power: 260, hits: 0, why: null, near: 0, bonus: 0 });
  arch.position.set(0, 0, -Wd.length); arch.visible = true;
}
const lay = (name, lane, d, o = {}) => { const m = piece(name), [w, l, b, t, kind] = SIZE[name] || []; m.position.set(lane * LX, 0, -d); const e = { name, m, lane, d, w, l, b, t, kind, ...o }; if (name === 'jelly') m.position.y = 2.05; if (name === 'mine2') e.roll = 1; if (o.flip) m.rotation.y = Math.PI; live.push(e); return e; };
const coin = (lane, d, y = .82) => coinList.push({ x: lane * LX, y, z: -d, r: rnd() * 6, on: true });
const row = (lane, d, n = 5, gap = 1.75) => { for (let i = 0; i < n; i++) coin(lane, d + i * gap); };
const hop = (lane, d, v) => { const L = v * .66; for (let i = 0; i < 5; i++) { const u = i / 4 * 2 - 1; coin(lane, d + u * L * .62, .95 + 1.35 * (1 - u * u)); } };
function section(d) {
  const at = d % Wd.length, stage = Math.floor(d / Wd.length), v = pace(stage) / Math.sqrt(pace(stage) / 13), lanes = [-1, 0, 1], open = lanes.filter(l => S.busy[l + 1] < d); let k = rnd(); const hard = clamp(.15 + stage * .22 + at / Wd.length * .2, 0, 1);
  if (open.length < 3) k = Math.min(k, .55); S.free = clamp(S.free + Math.round(rnd() * 2 - 1), -1, 1); if (!open.includes(S.free)) S.free = pick(open); const f = S.free, others = open.filter(l => l !== f);
  if (d > S.power && at < Wd.length - 80) { S.power += 240 + stage * 45 + rnd() * 60; const e = lay(S.shield || rnd() < .45 ? 'magnet' : 'piggy', f, d, { power: true }); e.y0 = .55; for (const l of others) if (rnd() < .7) lay(pick(Wd.low), l, d); return; }
  if (k < .22) { lay(pick(Wd.low), f, d); hop(f, d, v); for (const l of others) if (rnd() < .35 + hard * .5) lay(pick(rnd() < .5 ? Wd.low : Wd.block), l, d); }
  else if (k < .42) { lay(pick(Wd.high), f, d); row(f, d - 4, 5); for (const l of others) if (rnd() < .35 + hard * .5) lay(pick(rnd() < .5 ? Wd.high : Wd.block), l, d); }
  else if (k < .62) { row(f, d - 5, 7); for (const l of others) if (rnd() < .55 + hard * .45) lay(pick(Wd.block), l, d + (rnd() - .5) * 3); }
  else if (k < .78 && at < Wd.length - 70) { const l = pick(others); lay(Wd.long, l, d + 5); S.busy[l + 1] = d + 12; row(f, d - 4, 9); const o = others.find(q => q !== l); if (rnd() < hard) lay(pick(Wd.low), o, d); }
  else if (k < .90 && d > 110 && at < Wd.length - 90) { const l = pick(others); lay(pick(Wd.moving), l, d, { flip: !Wd.sea, move: .55 }); S.busy[l + 1] = d + Wd.gap * 2.4; row(f, d - 5, 6); const o = others.find(q => q !== l); if (rnd() < .5 * hard) lay(pick(Wd.low), o, d + 2); }
  else if (hard > .35) { const n = pick([Wd.low, Wd.high]); for (const l of open) lay(pick(n), l, d); if (n === Wd.low) hop(f, d, v); else row(f, d - 4, 5); }
  else { row(f, d - 5, 5); row(clamp(f + (f ? -f : 1), -1, 1), d + 6, 5); }
}

// from level 3: one more thing to jump or slide under, straight after the last one
function second(d, n) {
  const l = S.free, up = rnd() < .5; if (S.busy[l + 1] > d) return;
  coinList = coinList.filter(c => Math.abs(c.x - l * LX) > .5 || Math.abs(-c.z - d) > 4); lay(pick(up ? Wd.low : Wd.high), l, d); if (up) hop(l, d, pace(n) / Math.sqrt(pace(n) / 13)); else row(l, d - 2, 3);
}

// ---------------------------------------------------------------- playing
const JUMP = 8.7, GRAV = 24;
function left() { move(-1); } function right() { move(1); }
function move(k) { if (S.mode !== 'run') return; const l = clamp(S.lane + k, -1, 1); if (l === S.lane) { S.bump = k * .35; return; } S.from = S.lane; S.lane = l; sound.lane(); }
function jump() { if (S.mode !== 'run') return; if (S.y <= .02) { S.vy = JUMP * quick(); S.y = .03; S.slide = 0; S.fuel = 1; S.jumps++; sound.jump(); puff(5); } else { S.queue = S.t; if (S.fuel > .1 && S.vy < 5) S.tap = .30; } }
function duck() { if (S.mode !== 'run') return; if (S.y > .05) { S.vy = -17; S.dive = true; } else { S.slide = .72 / quick(); S.slides++; sound.slide(); } }
const puff = n => { for (let i = 0; i < n; i++) fx.spark(S.x + (Math.random() - .5) * .5, .06, -S.d + .1, (Math.random() - .5) * 2.4, 1 + Math.random() * 1.6, -S.v * .5 + Math.random() * 3, .07, .35, Wd.sea ? [.25, .22, .16] : [.20, .23, .34], { g: 7 }); };
let toastT; const say = (t, ms = 2300) => { const e = $('say'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), ms); };
const seen = {}; const once = (k, t) => { if (!seen[k]) { seen[k] = 1; say(t, 3400); } };
const score = () => Math.floor(S.d) + S.coins * 15 + S.bonus;
const fund = () => { $('pig').classList.toggle('on', S.shield > 0); $('pig').textContent = 'Emergency fund' + (S.shield > 1 ? ' x' + S.shield : ''); };
function hit(o) {
  if (S.shield) { S.shield--; S.safe = 1.5; S.hits++; sound.save(); shake = .35; say('Your emergency fund saved you!'); fund(); for (let i = 0; i < 40; i++) { const a = Math.random() * 6.3; fx.spark(S.x + Math.cos(a) * .7, S.y + .9 + Math.sin(a) * .8, -S.d, Math.cos(a) * 4, Math.sin(a) * 4, -S.v * .8, .14, .6, [1, .35, .6], { g: 2 }); } if (o.name && !o.long) fling(o); return; }
  S.mode = 'crash'; portal.level('failed'); portal.play(false); S.end = 0; S.why = o.kind; S.vy = 4.2; S.v = -3.4; shake = .7; hurt = 1; sound.crash(); sound.stop(); const n = Math.min(26, S.coins); for (let i = 0; i < n + 12; i++) fx.spark(S.x, S.y + .9, -S.d - .3, (Math.random() - .5) * 7, 2 + Math.random() * 5, Math.random() * 6 - 1, .16, 1.1, i < n ? [1.6, .95, .22] : [.6, .6, .7], { g: 11 });
}
const fling = o => { o.gone = 1; o.vx = (Math.random() - .5) * 5 || 2; o.vy = 6; };
const label = () => { $('best').textContent = `Level ${S.stage + 1}` + (save.best[level] ? `, best ${save.best[level]}` : ''); };
function levelUp() {                                              // through the gate: a bonus, a new level, and the run goes on
  S.base += Wd.length; S.stage++; S.bonus += 200 * S.stage; S.coins += 10; sound.win(); portal.level('completed'); portal.level('started'); say(`Level ${S.stage + 1}. Faster!`, 2200); label(); for (let i = 0; i < 160; i++) fx.spark((Math.random() - .5) * 9, 4 + Math.random() * 3, -S.d - 4 - Math.random() * 12, (Math.random() - .5) * 3, Math.random() * 2, -4, .16, 2.4 + Math.random(), [[1.2, .3, .6], [.3, 1.1, 1], [1.2, .8, .2], [.7, .4, 1.4]][i % 4], { g: 2.6, sq: 1, drag: 1.2 });
  if (WORLDS[level + 1] && !save.open[level + 1]) { save.open[level + 1] = true; S.opened = WORLDS[level + 1].name; keep(); say(S.opened + ' is now open. Keep going!', 3400); }
}
const reached = { coins: () => S.coins, jumps: () => S.jumps, slides: () => S.slides, powers: () => S.powers, chain: () => S.longest, far: () => S.d, sea: () => Wd.sea ? S.d : 0, level: () => S.stage + 1, score: () => score() };
function goals() { for (const g of activeGoals(save.goals)) if (reached[g.of]() >= g.n) { save.goals.push(g.id); save.coins += g.pay; S.paid.push(g); keep(); sound.power(); say(`Goal done: ${g.text}. +${g.pay} coins`, 3000); } }
function step(d) {                                               // d is at most 1/30 s
  S.t += d; if (S.mode === 'ready') return; const p = clamp((S.d - S.base) / Wd.length, 0, 1), want = lerp(pace(S.stage), pace(S.stage + 1), p * .35), q = quick();
  if (S.mode === 'run') S.v = lerp(S.v, want, 1 - Math.exp(-2.4 * d)); else if (S.mode === 'crash') { S.v *= Math.exp(-2.6 * d); S.end += d; }
  const z0 = S.d; S.d += S.v * d;
  // sideways, up and down
  const tx = S.lane * LX, was = S.x; S.x += clamp((tx - S.x) * (1 - Math.exp(-15 * q * d)), -13 * q * d, 13 * q * d) + S.bump * d * 6; S.bump *= Math.exp(-14 * d); S.dx = lerp(S.dx, clamp((S.x - was) / d / 9, -1, 1), .4);
  S.tap = Math.max(0, (S.tap || 0) - d); const thrust = (S.hold && S.t > S.holdAt + .16 || S.tap > 0) && S.y > .1 && S.fuel > 0 && S.vy < 2.2 * q && S.mode === 'run'; if (thrust && !S.hover) sound.hover(); S.hover = thrust;
  if (thrust) { S.fuel -= d * 1.05 / (1 + .25 * own('jet')); S.vy = lerp(S.vy, .35, 1 - Math.exp(-13 * d)); for (const s of [-1, 1]) if (Math.random() < .8) fx.spark(S.x + s * .09, S.y + .62, -S.d + .24, (Math.random() - .5) * .6, -3.2, -S.v * .72, .15, .22, Wd.sea ? [.4, .8, .9] : [.35, .8, 1.4], { g: 0 }); } else S.vy -= GRAV * q * q * d;
  if (S.y > 0 || S.vy > 0) { S.y += S.vy * d; if (S.y <= 0) { S.y = 0; S.vy = 0; if (S.mode === 'run') { sound.land(); puff(6); if (S.dive) { S.slide = .6; sound.slide(); } else if (S.queue && S.t - S.queue < .13 && !S.hold) jump(); } S.dive = false; S.queue = 0; } } else S.vy = 0;
  if (S.slide > 0) { S.slide -= d; if (Math.random() < .6) puff(1); }
  S.safe = Math.max(0, S.safe - d); S.magnet = Math.max(0, S.magnet - d); $('mag').classList.toggle('on', S.magnet > 0); if (S.magnet) $('magb').style.width = S.magnet / S.magnetMax * 100 + '%';
  if (S.mode === 'run') {
    while (S.next < S.d + 150) {
      const at = S.next % Wd.length; if (at > Wd.length - 28 || S.next > Wd.length && at < 24) { S.next = Math.round(S.next / Wd.length) * Wd.length + 26; }       // leave the gate clear
      const n = Math.floor(S.next / Wd.length), gap = pace(n) * lerp(1.75, 1.08, Math.min(1, n / 7)); section(S.next);
      if (n > 1 && at < Wd.length - 60 && rnd() < Math.min(.6, (n - 1) * .14)) second(S.next + gap * .52, n); S.next += gap + rnd() * 4;
    }
    if (S.d >= S.base + Wd.length) levelUp();
    if (++S.check % 20 === 0) goals();
  }
  // obstacles and helpers
  const h = S.slide > 0 ? .78 : 1.42, lo = S.y, hi = S.y + h;
  for (const o of live) {
    let z = o.d; if (o.move) z = o.d + Math.max(0, o.d - S.d) * o.move; if (o.gone) { o.gone += d; o.vy -= 14 * d; o.m.position.x += o.vx * d; o.m.position.y += o.vy * d; o.m.position.z -= S.v * .9 * d; o.m.rotation.x -= d * 5; o.m.rotation.z += d * 3; } else { o.m.position.z = -z; o.z = z; if (o.name === 'jelly') o.m.position.y = 2.12 + Math.sin(S.t * 2 + o.d) * .10; if (o.name === 'mine') o.m.rotation.z = Math.sin(S.t * 1.4 + o.d) * .03; if (o.roll) { o.m.rotation.y = Math.PI * 0 + Math.sin(S.t * 1.7) * .5; o.m.position.y = .12 + Math.sin(S.t * 2.6) * .14; } }
    if (o.move && !o.honk && z - S.d < 32) { o.honk = 1; if (Math.abs(o.lane - S.lane) < 1) sound.horn(); }
    if (o.power) { o.m.position.y = o.y0 + Math.sin(S.t * 3) * .10; o.m.rotation.y = S.t * 2.2; if (S.mode === 'run' && !o.taken && Math.abs(z - S.d) < .9 && Math.abs(o.m.position.x - S.x) < 1.2 && lo < 1.9) { o.taken = 1; o.m.visible = false; S.powers++; sound.power(); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.3; fx.spark(S.x, S.y + .9, -S.d, Math.cos(a) * 4, Math.sin(a) * 4 + 1, -S.v, .15, .6, o.name === 'piggy' ? [1.4, .4, .7] : [1.4, .35, .25], { g: 2 }); } if (o.name === 'piggy') { S.shield = Math.max(S.shield, Math.min(S.shield + 1, 1 + own('fund'))); fund(); say('Emergency fund: it covers one surprise.'); } else { S.magnet = S.magnetMax; say('Interest: your savings pull in more coins.'); } } continue; }
    if (o.gone || o.taken || S.mode !== 'run' || S.safe > 0) continue;
    const m = .22; if (S.d + m > z - o.l && z0 - m < z + o.l && Math.abs(S.x - o.m.position.x) < o.w + .20 && lo < o.t - .10 && hi > o.b + .04) {
      const inside = S.d - (z - o.l); if (inside > .75 && S.lane === o.lane && S.from !== undefined && S.from !== S.lane && Math.abs(S.x - o.m.position.x) > .8) { S.lane = S.from; S.bump = Math.sign(S.x - o.m.position.x) * .5; shake = .2; sound.land(); }       // brushing the side only pushes you back
      else if (inside > .75 && Math.abs(S.x - o.m.position.x) > o.w - .05) { S.x = o.m.position.x + Math.sign(S.x - o.m.position.x) * (o.w + .24); } else { hit(o); if (S.mode !== 'run') break; }
    }
  }
  for (let i = live.length - 1; i >= 0; i--) if (live[i].d < S.d - 14 || live[i].gone > 1.6) { live[i].m.visible = false; live.splice(i, 1); }
  // coins
  if (S.chainT > 0 && (S.chainT -= d) <= 0) S.chain = 0;
  for (const c of coinList) {
    if (!c.on) continue; const dz = c.z + S.d, dy = c.y - (S.y + .75), dx = c.x - S.x; if (S.magnet && S.mode === 'run' && dz > -13 && dz < 1) { const k = 1 - Math.exp(-(9 + 40 / (1 + Math.abs(dz))) * d); c.x -= dx * k * .8; c.y -= dy * k * .8; c.z -= (dz) * k * .35 + S.v * d * .3; }
    if (S.mode === 'run' && Math.abs(dz) < .85 && Math.abs(dx) < .95 && Math.abs(dy) < 1.05) { c.on = false; S.coins++; S.chain++; S.longest = Math.max(S.longest, S.chain); S.chainT = 2.4; sound.coin((S.chain - 1) % 8); for (let i = 0; i < 7; i++) fx.spark(c.x, c.y, c.z - .3, (Math.random() - .5) * 3.4, Math.random() * 3.4, -S.v * .85 + (Math.random() - .5) * 2, .15, .42, [1.7, 1.05, .28], { g: 5 }); pulse(); }
  }
  if (coinList.length && coinList[0].z > -S.d + 8) coinList = coinList.filter(c => c.on && c.z < -S.d + 8);
  hud();
}
let pulseT; const pulse = () => { const e = $('coins'); e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); };
let hudS = ''; function hud() { const s = score() + '|' + S.coins; if (s !== hudS) { hudS = s; $('score').textContent = score(); $('cn').textContent = S.coins; } $('trk').style.transform = `scaleX(${clamp((S.d - S.base) / Wd.length, 0, 1)})`; }

// ---------------------------------------------------------------- camera
let facing = 1, shake = 0, hurt = 0, intro = 0, orbit = 0; const cp = new Vector3(), ct = new Vector3(), a0 = new Vector3(), b0 = new Vector3();
function view(d) {
  const tall = camera.aspect < .8, wide = camera.aspect > 1.5, R = robot.R.position; U.time.value = S.t0 + S.t; shake *= Math.exp(-4.5 * d); hurt *= Math.exp(-1.6 * d);
  // behind the runner
  const dist = tall ? 5.9 : 5.3, high = tall ? 3.5 : 2.75; a0.set(S.x * .74, high + S.y * .42, -S.d + dist); b0.set(S.x * .80, (tall ? 1.05 : 1.12) + S.y * .30, -S.d - 6.5);
  let fov = tall ? 70 : wide ? 56 : 62; fov += clamp((S.v - 12) * .8, 0, 13);
  // in front of the robot, for the start screen and the finish
  orbit += d; const front = S.mode === 'ready' ? 1 - intro : 0, f = front * front * (3 - 2 * front); facing = f;
  if (f > 0) {
    const a = Math.sin(orbit * .22) * .30 + (tall ? .16 : .62), r = tall ? 4.5 : 3.7; ct.set(R.x + (tall ? 0 : Math.cos(a) * 1.15), tall ? .02 : 1.02, R.z + (tall ? 0 : Math.sin(a) * 1.15)); cp.set(R.x + Math.sin(a) * r, 1.25, R.z - Math.cos(a) * r);
    const g = Math.min(1, f * 1.0), swing = Math.sin(g * Math.PI) * 3.4; a0.lerp(cp, g); a0.x += swing; b0.lerp(ct, g); fov = lerp(fov, tall ? 58 : 44, g);
  }
  const k = still ? 0 : shake; camera.position.copy(a0); camera.position.x += Math.sin(S.t * 61) * k * .22; camera.position.y += Math.sin(S.t * 47) * k * .22; camera.up.set(-S.dx * .035 * (1 - f), 1, 0); camera.lookAt(b0); if (Math.abs(camera.fov - fov) > .01) { camera.fov = fov; camera.updateProjectionMatrix(); }
  film.uniforms.rush.value = still ? 0 : clamp((S.v - 12) / 14, 0, 1) * (1 - f); film.uniforms.hurt.value = hurt * .8;
}
function place(d) {                                              // put everything where the run says it is
  const M = S.mode, mode = M === 'ready' ? (intro > .02 ? 'idle' : (S.t % 7 < 2.6 ? 'wave' : 'idle')) : M === 'crash' ? 'fall' : S.slide > 0 ? 'slide' : S.hover ? 'hover' : S.y > .06 ? 'jump' : 'run';
  robot.R.position.set(S.x, S.y, -S.d); if (Wd.sea && Math.random() < .12) fx.spark(S.x + .1, S.y + 1.5, -S.d, .2, 1.6, -S.v * .2, .09, 1.2, [.3, .55, .6], { g: -1 }); const turn = M === 'ready' ? (1 - intro) * -.32 : 0; robot.R.rotation.y = turn;
  robot.update({ mode, speed: S.v, dx: S.dx }, d, S.t); if (robot.footfall && M === 'run') { sound.step(robot.k ^= 1); if (Math.random() < .7) puff(2); } robot.R.visible = !(S.safe > 0 && Math.floor(S.t * 14) % 2);
  const front = facing > .5, i0 = Math.floor(S.d / CH - .25) - (front ? 3 : facing > 0 ? 1 : 0); for (const g of chunks) { const i = i0 + ((g.userData.k - i0) % 6 + 6) % 6; g.position.z = -i * CH; g.visible = i - i0 < (facing > 0 ? 6 : Wd.sea ? 3 : 5); }
  nShade = 0; shade(S.x, -S.d, .95 + S.y * .2, .95 + S.y * .2, .75 / (1 + S.y * 1.2)); for (const o of live) if (o.m.visible && !o.gone) { const s = o.power ? [.8, .8, .4] : SHADE[o.name] || [o.w * 2.25, o.l * 2.3 + .35, .8]; shade(o.m.position.x, o.m.position.z, ...s); }
  let n = 0; const spin = S.t * 3.4; for (const c of coinList) if (c.on && n < 130 && c.z < -S.d + 5) { coins.setMatrixAt(n++, dummy.compose(pos.set(c.x, c.y + Math.sin(S.t * 3 + c.z * .5) * .05, c.z), quat.setFromAxisAngle(UP, spin + c.z * .22), scl.setScalar(1))); if (c.y < 1.2) shade(c.x, c.z, .8, .5, .42); }
  coins.count = n; coins.instanceMatrix.needsUpdate = true; shades.count = nShade; shades.instanceMatrix.needsUpdate = true;
  if (fx.top) fx.top.position.z = -S.d; if (back) { back.position.z = -S.d; back.rotation.y = front ? Math.PI : 0; } if (fx.lamps) fx.lamps.position.z = -Math.floor(S.d / 16) * 16; if (fx.rain) fx.rain.material.uniforms.run.value = S.v; U.flick.value = 1; { const gate = S.stage && S.d - S.base < 12 ? S.base : S.base + Wd.length; arch.position.z = -gate; arch.visible = gate - S.d < 190; }
  const sh = fx.shield; sh.position.set(S.x, S.y + .82, -S.d); const on = sh.material.uniforms.on; on.value = lerp(on.value, S.shield && M !== 'ready' ? 1 : 0, .12); sh.visible = on.value > .02; fx.tick?.(d); fx.stepSparks(d);
}
const SHADE = { low: [2, .9, .6], high: [2.3, .5, .4], jelly: [1.8, 1, .3], mine: [1.4, 1.2, .35] };

// ---------------------------------------------------------------- screens
const show = n => { body.dataset.screen = n; };
let level = 0, paused = false, going = false;
const wallet = () => { for (const e of document.querySelectorAll('.wallet')) e.textContent = save.coins; const can = UPGRADES.some(u => u.cost[own(u.id)] <= save.coins); $('bankb').classList.toggle('new', can); $('bank2').classList.toggle('new', can); };
function goalList(el, paid = []) {
  el.textContent = ''; for (const [g, ok] of [...paid.map(g => [g, true]), ...activeGoals(save.goals).map(g => [g, false])].slice(0, 3)) { const d = document.createElement('div'), t = document.createElement('span'), p = document.createElement('b'); d.className = 'goal' + (ok ? ' ok' : ''); t.textContent = (ok ? 'Done: ' : '') + g.text; p.textContent = '+' + g.pay; d.append(t, p); el.append(d); }
  el.hidden = !el.children.length;
}
let from = 'menu';
function bank() { from = body.dataset.screen === 'bank' ? from : body.dataset.screen; sound.start(); shop(); show('bank'); $('bankx').focus({ preventScroll: true }); }
function shop() {
  const el = $('shop'); el.textContent = ''; wallet();
  for (const u of UPGRADES) {
    const n = own(u.id), cost = u.cost[n], row = document.createElement('div'), info = document.createElement('div'), b = document.createElement('button'); row.className = 'up'; const h = document.createElement('b'), t = document.createElement('span'), dots = document.createElement('i'); h.textContent = u.name; t.textContent = cost === undefined ? u.text(n) : u.text(n + 1); dots.setAttribute('aria-label', `level ${n} of ${u.cost.length}`); dots.innerHTML = u.cost.map((_, i) => `<s class="${i < n ? 'on' : ''}"></s>`).join(''); info.append(h, t, dots);
    b.textContent = cost === undefined ? 'Full' : cost; b.className = cost <= save.coins ? 'main price' : 'price'; b.disabled = !(cost <= save.coins); if (cost !== undefined) b.setAttribute('aria-label', `Buy ${u.name} for ${cost} coins`);
    b.onclick = () => { if (!(cost <= save.coins)) return; save.coins -= cost; save.own[u.id] = n + 1; keep(); sound.power(); shop(); }; row.append(info, b); el.append(row);
  }
}
// one more chance, once in a run, when the run was worth saving
let offer = null; const PRICE = 60;
function crashed() {
  if (S.revived || S.d < 350 || !portal.ads && save.coins < PRICE) return finish();
  S.revived = true; show('again'); $('rcoins').hidden = save.coins < PRICE; $('rcoins').textContent = `Pay ${PRICE} coins`; $('rad').hidden = !portal.ads; S.asked = portal.ads; let left = 6; const tickDown = () => { $('rt').textContent = `Your run ends in ${left}`; if (left-- <= 0) { clearInterval(offer); finish(); } }; tickDown(); offer = setInterval(tickDown, 1000);
}
const close = () => { clearInterval(offer); offer = null; };
function revive() {
  for (const o of live) if (o.d - S.d < 45 && o.d > S.d - 14) { o.m.visible = false; o.taken = 1; } S.mode = 'run'; S.end = 0; S.v = 8; S.y = S.vy = S.slide = 0; S.safe = 3; hurt = shake = 0; show('play'); portal.play(true); sound.duck(false); sound.play(Wd.song); say('Back on your feet!'); last = performance.now();
}
let busy = false; async function ad(kind) { if (busy) return false; busy = true; body.classList.add('busy'); const ok = await portal.ad(kind, v => sound.sleep(v || siteStop)); busy = false; body.classList.remove('busy'); return ok; }
$('rcoins').onclick = () => { close(); save.coins -= PRICE; keep(); revive(); };
$('rad').onclick = async () => { close(); if (await ad('rewarded')) revive(); else { say('No ad is available right now.'); finish(); } };
$('rno').onclick = () => { close(); finish(); };
function menu() {
  const el = $('levels'); el.textContent = ''; WORLDS.forEach((w, i) => { const b = document.createElement('button'), open = i === 0 || save.open[i]; b.className = 'lv' + (i === level ? ' sel' : ''); b.disabled = !open; b.innerHTML = `<b>${w.name}</b><small>${open ? (save.best[i] ? 'Best ' + save.best[i] : 'Not played yet') : 'Reach level 2 in ' + WORLDS[i - 1].name}</small>`; b.setAttribute('aria-pressed', i === level); b.onclick = () => choose(i); el.append(b); });
  $('intro').textContent = level ? 'The seabed is full of debt mines. Jump over, slide under and keep your coins safe.' : 'Bills, loans and debt collectors are in your way. Run as far as you can and bank your coins.'; wallet(); goalList($('goals'));
}
async function choose(i) { if (i === level || going) return; sound.click(); level = i; menu(); await ready(); }
async function ready() {
  const w = WORLDS[level]; body.classList.remove('ready'); $('load').hidden = false; $('loadt').textContent = 'Building ' + w.name;
  try { const a = await load(w); if (w !== WORLDS[level]) return; build(w, a); S.t0 = Math.random() * 40; reset(); intro = 0; S.lane = 0; resize(); body.classList.add('ready'); $('load').hidden = true; } catch (e) { console.error(e); $('loadt').textContent = 'The game did not finish loading. Check your connection and try again.'; $('reload').hidden = false; }
}
function go() {
  if (!body.classList.contains('ready') || going) return; sound.start(); sound.click(); going = true; reset(); show('play'); hud(); fund(); label(); const t0 = performance.now(), w = Wd;
  const f = () => { intro = clamp((performance.now() - t0) / 1250, 0, 1); if (intro < 1) return requestAnimationFrame(f); S.mode = 'run'; S.v = 6; going = false; portal.level('started'); portal.play(true); sound.play(w.song); if (!save.best[level]) once('how' + level, touchy ? 'Swipe left or right to change lane.' : 'Use the arrow keys. Up jumps, down slides.'); }; f();
}
function finish() {
  goals(); show('end'); const s = score(), best = save.best[level] || 0, fresh = s > best, earned = Math.round(S.coins * (1 + .2 * own('pay'))); if (fresh) save.best[level] = s; save.coins += earned; keep(); if (fresh && best) portal.cheer();
  $('et').textContent = { debt: 'Caught by debt', loan: 'Hit by a loan', bills: 'Buried in bills', spend: 'Stopped by a splurge', collector: 'The debt collectors got you' }[S.why] || 'Crashed'; $('es').textContent = s; $('ec').textContent = '+' + earned; $('ed').textContent = S.stage + 1; $('eb').textContent = [fresh && best ? 'New best score!' : fresh ? '' : 'Your best is ' + best + '.', S.opened ? S.opened + ' is now open.' : ''].filter(Boolean).join(' ');
  const L = TIPS[S.why] || TIPS.debt; $('tip').textContent = L[tipN++ % L.length]; goalList($('goals2'), S.paid); wallet(); $('againb').focus({ preventScroll: true }); sound.duck(true);
}
let tipN = Math.floor(Math.random() * 4);
async function retry() { if (busy) return; sound.click(); if (!S.asked) await ad('midgame'); sound.duck(false); reset(); portal.level('started'); portal.play(true); intro = 1; show('play'); S.mode = 'run'; S.v = 6; hud(); fund(); label(); sound.play(Wd.song); }
function home() { portal.play(false); sound.stop(); sound.duck(false); paused = false; body.classList.remove('paused'); reset(); intro = 0; show('menu'); menu(); }
function pause(v) { if (S.mode !== 'run' && v) return; paused = v; body.classList.toggle('paused', v); portal.play(!v); sound.duck(v); if (!v) last = performance.now(); else $('resume').focus({ preventScroll: true }); }
$('go').onclick = go; $('againb').onclick = retry; $('bankb').onclick = $('bank2').onclick = bank; $('bankx').onclick = () => { sound.click(); if (from === 'menu') menu(); else wallet(); show(from); }; $('menub').onclick = $('quit').onclick = home; $('pause').onclick = () => pause(true); $('resume').onclick = () => pause(false); $('reload').onclick = () => location.reload();
const mutes = () => { $('mute').setAttribute('aria-pressed', !sound.on); $('mute').textContent = sound.on ? 'Sound on' : 'Sound off'; };
let siteOff = false, playerOff = false; const applyMute = () => { if (sound.on === (siteOff || playerOff)) sound.toggle(); mutes(); $('mute').disabled = siteOff; };
$('mute').onclick = () => { playerOff = !playerOff; applyMute(); };
portal.onMute(off => { siteOff = off; applyMute(); });
let siteStop = false; portal.onPause(stop => { siteStop = stop; if (stop) pause(true); sound.sleep(stop || document.hidden); });
$('keys').textContent = touchy ? 'Swipe left or right to change lane, up to jump, down to slide. Hold a jump to hover.' : 'Arrow keys: left and right change lane, up jumps, down slides. Hold a jump to hover. P pauses.';

// keys and touch
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if (S.mode !== 'run' || paused) { if (k === 'p' && paused) pause(false); return; } const f = { arrowleft: left, a: left, arrowright: right, d: right, arrowdown: duck, s: duck, arrowup: jump, w: jump, ' ': jump, p: () => pause(true) }[k]; if (!f) return; e.preventDefault(); if (e.repeat) return; if (f === jump) { S.hold = true; S.holdAt = S.t; } f();
});
addEventListener('keyup', e => { if (['arrowup', 'w', ' '].includes(e.key.toLowerCase())) S.hold = false; });
const v = $('view'); let touch = null;
v.addEventListener('pointerdown', e => { if (S.mode !== 'run' || paused) return; touch = { id: e.pointerId, x: e.clientX, y: e.clientY, used: false, t: performance.now() }; try { v.setPointerCapture(e.pointerId); } catch (_) { } if (S.y > .3) { S.hold = true; S.holdAt = S.t - .1; } });
v.addEventListener('pointermove', e => { if (!touch || e.pointerId !== touch.id || touch.used) return; const dx = e.clientX - touch.x, dy = e.clientY - touch.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; touch.used = true; if (Math.abs(dx) > Math.abs(dy)) dx < 0 ? left() : right(); else if (dy < 0) { S.hold = true; S.holdAt = S.t; jump(); } else duck(); });
const lift = e => { if (!touch || e.pointerId !== touch.id) return; if (!touch.used && performance.now() - touch.t < 320) jump(); touch = null; S.hold = false; }; v.addEventListener('pointerup', lift); v.addEventListener('pointercancel', lift); v.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (S.mode === 'run') pause(true); sound.sleep(true); } else sound.sleep(siteStop); });
addEventListener('resize', () => { if (robot) resize(); });

// ---------------------------------------------------------------- loop
let last = 0, slow = 0, frames = 0;
function advance(d) {
  if (paused) return; const n = Math.max(1, Math.ceil(d / .022)); for (let i = 0; i < n; i++) step(d / n); if (S.mode === 'ready') S.t += 0; view(d); place(d);
  if (S.mode === 'crash' && S.end > 1.25 && body.dataset.screen === 'play') crashed();
}
function frame(now) {
  requestAnimationFrame(frame); if (!body.classList.contains('ready')) return; const ms = now - last; last = now; const d = clamp(ms / 1000, .001, .05); if (paused) return; advance(d); draw();
  if (ms < 200) { slow = lerp(slow || ms, ms, .04); if (++frames > 70) { if (slow > 24 && Q.ratio > .62) { Q.ratio = Math.max(.6, Q.ratio * .86); resize(); frames = 0; } else if (slow < 13 && Q.ratio < Q.max && frames > 400) { Q.ratio = Math.min(Q.max, Q.ratio * 1.1); resize(); frames = 0; } } }
}
if (TEST) window.game = { S, step, advance, draw, lay, coin, place, view, reset, build, load, WORLDS, section, live: () => live, coins: () => coinList, robot: () => robot, camera, film, U, Q, resize, left, right, jump, duck, go, finish, crashed, revive, goals, root, renderer, setIntro: x => intro = x, fx, ready, choose, save, chunks: () => chunks };
portal.loading(true); show('menu'); menu(); ready().then(() => { portal.loading(false); if (location.hash !== '#test') requestAnimationFrame(frame); setTimeout(() => WORLDS[1] && save.open[1] && load(WORLDS[1]).catch(() => { }), 4000); });
