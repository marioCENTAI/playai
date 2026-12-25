import {
  WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, Group, TextureLoader,
  RepeatWrapping, ClampToEdgeWrapping, SRGBColorSpace, RedFormat, LinearMipmapLinearFilter, LinearFilter, Vector2, Vector3, Vector4, Color,
  ACESFilmicToneMapping, AdditiveBlending, NormalBlending, PlaneGeometry, InstancedBufferGeometry, InstancedBufferAttribute, Points,
  DoubleSide, FrontSide, BackSide, CylinderGeometry, Raycaster, Box3, CanvasTexture, Sphere, MathUtils,
} from 'three';
import { ROOMS } from './rooms.js';
import { PUZZLES } from './puzzles.js';

const BASE = new URL('castle3d/', document.baseURI).href;
const $ = id => document.getElementById(id);
const TEST = location.hash === '#test', LIVE = location.hash === '#test-live';      // both only expose the internals to the test scripts
const ease = t => t * t * (3 - 2 * t);
const clamp = MathUtils.clamp, lerp = MathUtils.lerp;

// ---------------------------------------------------------------- renderer
let renderer;
try { renderer = new WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('start').classList.add('nogl'); throw e; }
const gl = renderer.getContext();
renderer.toneMapping = ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.3;
const scene = new Scene();
let world = new Group(); scene.add(world);          // everything that belongs to the current room
const camera = new PerspectiveCamera(62, 1, 0.05, 60);
const phone = matchMedia('(pointer: coarse)').matches;
let quality = Math.min(devicePixelRatio || 1, phone ? 1.75 : 2);

// ---------------------------------------------------------------- textures
let total = 1, done = 0;
const tick = () => { done++; if (done <= total) $('bar').style.width = Math.round(done / total * 100) + '%'; };
const loader = new TextureLoader();
const aniso = Math.min(phone ? 4 : 8, renderer.capabilities.getMaxAnisotropy());
const cache = {};
const picture = (name, { srgb = false, red = false } = {}) => new Promise((ok, no) => loader.load(BASE + name + '.webp', t => {
  if (srgb) t.colorSpace = SRGBColorSpace;
  if (red) t.format = RedFormat;
  t.wrapS = t.wrapT = red ? ClampToEdgeWrapping : RepeatWrapping;
  t.anisotropy = red ? 1 : aniso;
  t.minFilter = red ? LinearFilter : LinearMipmapLinearFilter;
  t.generateMipmaps = !red;
  ok(t);
}, undefined, no));
const tex = name => cache[name] ||= picture(name, { srgb: name.endsWith('_c') || name === 'portrait' });
async function roomData(id) {
  const r = await fetch(BASE + id + '.dat');
  if (!r.ok) throw new Error(id + ' ' + r.status);
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
const COMMON = ['wall', 'floor', 'oak'].flatMap(k => [k + '_c', k + '_n', k + '_m']).concat('trim_c', 'trim_n', 'leather_c', 'leather_n');
const T = {}, loads = {};
function load(room) {                 // fetches a room once; the promise is kept so that the next room can load early
  return loads[room.id] ||= (async () => {
    const step = p => { total++; return p.then(v => (tick(), v)); };
    const [buf, R, G, B] = await Promise.all([step(roomData(room.id)), ...['R', 'G', 'B'].map(k => step(picture(room.id + '_' + k, { red: true }))),
      ...[...COMMON, ...room.tex].map(n => step(tex(n).then(t => { T[n] = t; })))]);
    return { buf, lm: { R, G, B } };
  })().catch(e => { delete loads[room.id]; for (const k in cache) if (!T[k]) delete cache[k]; throw e; });
}

// ---------------------------------------------------------------- the castle's own material:
// three pre-computed light layers (candles, moon, fire) that flicker separately,
// re-shaped per pixel by the surface bumps, with highlights from the real flame positions.
const U = {
  time: { value: 0 },
  lmR: { value: null }, lmG: { value: null }, lmB: { value: null },
  cR: { value: new Color(1.0, 0.60, 0.29) }, cG: { value: new Color(0.40, 0.60, 1.0) }, cB: { value: new Color(1.0, 0.43, 0.14) },
  src: { value: [] },
  fire: { value: new Vector3() },
  moon: { value: new Vector3(1, 0.64, -0.24).normalize() }, win: { value: [0, 0, 0, 0].map(() => new Vector3()) },
};
const NSRC = 6; U.lamp = { value: new Vector4(0, 0, 0, 0) }; U.night = { value: new Color(1, 1, 1) };
const VS = `
attribute vec2 uvl; attribute vec3 tint;
varying vec2 vUv; varying vec2 vL; varying vec3 vP; varying vec3 vN; varying vec3 vC;
uniform vec4 uvx;
void main(){
  vUv = uv*uvx.zw+uvx.xy; vL = uvl; vC = tint*1.6;
  vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vN = mat3(modelMatrix)*normal;
  gl_Position = projectionMatrix*viewMatrix*w;
}`;
const FS = `
varying vec2 vUv; varying vec2 vL; varying vec3 vP; varying vec3 vN; varying vec3 vC;
uniform sampler2D map, nmap, mmap, lmR, lmG, lmB;
uniform vec3 cR, cG, cB, fire, moon, glow, win[4]; uniform float alpha, sat; uniform vec4 src[${NSRC}];
uniform float rough, metal, bump, gain; uniform float lift; uniform vec4 lamp;
vec3 bumped(vec3 N){
#ifdef NMAP
  vec3 t = texture2D(nmap, vUv).xyz*2.-1.; t.xy *= bump;
  vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv);
  vec3 a = cross(dy,N), b = cross(N,dx);
  vec3 T = a*ux.x+b*uy.x, B = a*ux.y+b*uy.y;
  float m = max(dot(T,T),dot(B,B)); if(m<=0.) return N;
  return normalize(mat3(T,B,N/inversesqrt(m))*t);
#else
  return N;
#endif
}
float ggx(vec3 N, vec3 V, vec3 L, float r){
  vec3 H = normalize(V+L); float a = r*r, nh = max(dot(N,H),0.), d = nh*nh*(a*a-1.)+1.;
  float k = (r+1.)*(r+1.)/8., nv = max(dot(N,V),.02), nl = max(dot(N,L),0.);
  return a*a/(3.1416*d*d) / (4.*(nv*(1.-k)+k)*(nl*(1.-k)+k)) * nl;
}
// how much more (or less) light this bump catches than the flat surface did when the light was calculated
float relief(vec3 N, vec3 G, vec3 L){ return mix(1., clamp((dot(N,L)+.12)/(max(dot(G,L),0.)+.22)*1.12, 0., 2.6), .85); }
void main(){
  vec3 G = normalize(vN); vec3 V = normalize(cameraPosition-vP); if(!gl_FrontFacing) G = -G;
  vec3 N = bumped(G);
  vec3 alb = vC; float r = rough, ao = 1., mt = metal;
#ifdef MAP
  vec3 tx = texture2D(map, vUv).rgb; alb *= mix(vec3(dot(tx,vec3(.35,.5,.15))), tx, sat);
#endif
#ifdef MMAP
  vec3 m = texture2D(mmap, vUv).rgb; ao = m.r; r = clamp(m.g*rough, .08, 1.); mt = max(metal, m.b);
#endif
  float eR = texture2D(lmR, vL).r, eG = texture2D(lmG, vL).r, eB = texture2D(lmB, vL).r;
  eR *= eR*8.; eG *= eG*10.; eB *= eB*10.;
  vec3 Lc = vec3(0.); float best = 0.; vec3 Ls = G;
  for(int i=0;i<${NSRC};i++){ vec3 d = src[i].xyz-vP; float q = dot(d,d)+.02; float w = src[i].w/q; vec3 l = d*inversesqrt(q); w *= max(dot(G,l),.0)+.02; Lc += l*w; if(w>best){best=w;Ls=l;} }
  Lc = normalize(Lc); vec3 Lf = normalize(fire-vP);
  vec3 Lw = vec3(0.); for(int i=0;i<4;i++){ vec3 d = win[i]-vP; float q = dot(d,d)+.05; Lw += d*inversesqrt(q)/q*(max(dot(G,d),0.)+.02); } Lw = normalize(Lw); vec3 Lm = normalize(mix(Lw, moon, smoothstep(.5,1.6,eG)));
  vec3 iR = cR*eR, iG = cG*eG, iB = cB*eB;
  vec3 dif = iR*relief(N,G,Lc)+iG*relief(N,G,Lm)+iB*relief(N,G,Lf);
  vec3 Lh = lamp.xyz-vP; float hd = dot(Lh,Lh); Lh *= inversesqrt(hd); float eH = lamp.w/(hd+.35); dif += vec3(1.,.74,.48)*eH*max(dot(N,Lh),0.);
  vec3 F0 = mix(vec3(.04), alb, mt);
  float fr = pow(1.-max(dot(N,V),0.),5.);
  vec3 F = F0+(max(vec3(1.-r),F0)-F0)*fr;
  vec3 sp = iR/max(dot(G,Ls),.18)*ggx(N,V,Ls,r)*.8 + iG/max(dot(G,Lm),.18)*ggx(N,V,Lm,r) + iB/max(dot(G,Lf),.18)*ggx(N,V,Lf,r);
  sp += vec3(1.,.74,.48)*eH*ggx(N,V,Lh,max(r,.3))*.5;
  vec3 R = reflect(-V,N); float up = .35+.65*smoothstep(-.6,.7,R.y);
  vec3 amb = (iR+iG+iB)*up*mix(.55,1.3,1.-r);
  vec3 c = alb*(1.-mt)*dif*mix(1.,ao,.55) + (min(sp,vec3(24.))*F*1.6 + amb*F)*mix(ao,1.,.3);
  c = c*gain + alb*lift + glow*alb;
  float fog = 1.-exp(-length(cameraPosition-vP)*.014); c = mix(c, vec3(.020,.022,.034), fog);
  gl_FragColor = vec4(c,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function surface(m, o, T) {
  const d = {}; if (o.c) d.MAP = 1; if (o.n) d.NMAP = 1; if (o.m) d.MMAP = 1;
  return new ShaderMaterial({
    vertexShader: VS, fragmentShader: FS, defines: d, side: o.two ? DoubleSide : FrontSide, transparent: !!o.a, depthWrite: !o.a,
    uniforms: {
      lmR: U.lmR, lmG: U.lmG, lmB: U.lmB, cR: U.cR, cG: U.cG, cB: U.cB, src: U.src, fire: U.fire, moon: U.moon, lamp: U.lamp, win: U.win, alpha: { value: o.a ?? 1 }, sat: { value: o.sat ?? 1 },
      map: { value: T[o.c] || null }, nmap: { value: T[o.n] || null }, mmap: { value: T[o.m] || null },
      uvx: { value: new Vector4(...m.lo, ...m.sz) }, rough: { value: o.r ?? 1 }, metal: { value: o.mt ?? 0 }, bump: { value: o.b ?? 1 },
      gain: { value: o.g ?? 1 }, lift: { value: o.l ?? .0025 }, glow: { value: new Color(0, 0, 0) },
    },
  });
}
const LOOK = {
  floor: { c: 'floor_c', n: 'floor_n', m: 'floor_m', r: .92, b: 1.15 }, wall: { c: 'wall_c', n: 'wall_n', m: 'wall_m', b: 1.25 },
  trim: { c: 'trim_c', n: 'trim_n', r: .82, b: 1.1 }, oak: { c: 'oak_c', n: 'oak_n', m: 'oak_m', r: .8, sat: .72 },
  iron: { r: .46, mt: .85, g: 1.5 }, soot: { r: 1 }, brass: { r: .30, mt: 1, g: 1.5 }, canvas: { c: 'portrait', r: .75, g: 1.75, l: .015 },
  leather: { c: 'leather_c', n: 'leather_n', r: .55 }, plain: { r: .9 }, wax: { r: .42, g: 1, l: .10 },
  rug: { c: 'rug_c', n: 'rug_n', r: .95, two: 1, g: 1.35 }, cloth: { c: 'leather_c', n: 'leather_n', r: .8, two: 1, b: .5, g: 1.25 },
  chair: { c: 'chair_c', n: 'chair_n', m: 'chair_m' }, table: { c: 'table_c', n: 'table_n', m: 'table_m' }, vase: { c: 'vase_c', n: 'vase_n', m: 'vase_m', g: 1.4 },
  gate: { r: .46, mt: .85, g: 1.6 }, bone: { c: 'bone_c', n: 'bone_n', r: .7, g: 1.25 }, straw: { r: .9, two: 1 }, water: { r: .075, a: .62, g: 1.2 },
  rrug: { c: 'rrug_c', n: 'rug_n', r: .95, two: 1, g: 1.5 }, page: { c: 'page_c', r: .85, two: 1 }, chart: { c: 'chart_c', r: .85, two: 1, g: 1.1 }, glass: { r: .12, g: 1.5, l: .06 },
  raven: { r: .36, two: 1, g: 2.1, l: .015 }, rvhead: { r: .36, two: 1, g: 2.1, l: .015 }, rvbeak: { r: .2, two: 1, g: 3 },
};
const lookOf = n => LOOK[n] || (n.startsWith('door') ? LOOK.oak : n.startsWith('iron') ? LOOK.iron : n.endsWith('_g') ? LOOK.brass : { ...LOOK.leather, g: 1.5 });

// ---------------------------------------------------------------- build
const Y = (x, y, z) => new Vector3(x, z, -y);          // from the modelling axes (z up) to three's (y up)
let ROOM, S, parts, doors, books, flames, glows, fireMesh, spill, boo, dust, gate, head, eyes, motes, storm;
function clear() {
  world.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { o.material.uniforms?.map?.value?.isCanvasTexture && o.material.uniforms.map.value.dispose(); o.material.dispose(); } });
  scene.remove(world); world = new Group(); scene.add(world); parts = {}; doors = {}; books = {}; flames = glows = fireMesh = spill = dust = gate = head = eyes = motes = storm = null;
}
function build(room, { buf, lm }) {
  clear(); ROOM = room;
  for (const k of ['R', 'G', 'B']) U['lm' + k].value = lm[k];
  const hl = new DataView(buf).getUint32(0, true), head_ = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), o0 = 4 + hl;
  S = head_.s;
  const attr = (A, off, n, c, norm) => {               // planar -> interleaved
    const s = new A(buf, o0 + off, n * c), stride = c === 3 && A.BYTES_PER_ELEMENT < 4 ? 4 : c, d = new A(n * stride);
    for (let k = 0; k < c; k++) for (let i = 0; i < n; i++) d[i * stride + k] = s[k * n + i];
    return new BufferAttribute(d, stride, norm);
  };
  if (S.YD) for (const s of ['L', 'R']) { const g = new Group(); g.position.set((s === 'L' ? -1 : 1) * S.dw, 0, -S.YD); world.add(g); doors[s] = g; }
  if (S.GY) world.add(gate = new Group());
  if (S.head) { head = new Group(); head.position.copy(Y(...S.head)); world.add(head); }
  for (const m of head_.m) {
    const g = new BufferGeometry();
    const p = attr(Int16Array, m.p, m.v, 3), f = new Float32Array(m.v * 3);
    for (let i = 0; i < m.v; i++) for (let k = 0; k < 3; k++) f[i * 3 + k] = p.array[i * 4 + k] / 2500;
    g.setAttribute('position', new BufferAttribute(f, 3));
    g.setAttribute('normal', attr(Int8Array, m.nr, m.v, 3, true));
    const uv = attr(Int16Array, m.a, m.v, 2), u0 = new Float32Array(m.v * 2); for (let i = 0; i < u0.length; i++) u0[i] = (uv.array[i] + 32768) / 65535;
    const ul = attr(Int16Array, m.b, m.v, 2), u1 = new Uint16Array(m.v * 2); for (let i = 0; i < u1.length; i++) u1[i] = ul.array[i] + 32768;
    g.setAttribute('uv', new BufferAttribute(u0, 2)); g.setAttribute('uvl', new BufferAttribute(u1, 2, true));
    const tint = attr(Uint8Array, m.c, m.v, 3, true); if (m.n === 'canvas') tint.array.fill(159); if (m.n === 'bk_orange') for (let i = 0; i < m.v; i++) tint.array.set([255, 118, 6], i * 4); if (m.n === 'bk_red') for (let i = 0; i < m.v; i++) tint.array.set([128, 7, 9], i * 4); g.setAttribute('tint', tint);
    g.setIndex(new BufferAttribute(m.big ? new Uint32Array(buf.slice(o0 + m.x, o0 + m.x + m.i * 4)) : new Uint16Array(buf.slice(o0 + m.x, o0 + m.x + m.i * 2)), 1));
    const mesh = new Mesh(g, surface(m, lookOf(m.n), T)); parts[m.n] = mesh; mesh.matrixAutoUpdate = false;
    const leaf = /^(door|iron)([LR])$/.exec(m.n), pin = h => { mesh.position.copy(h.position).negate(); mesh.updateMatrix(); h.add(mesh); };
    if (leaf) pin(doors[leaf[2]]);
    else if (m.n === 'gate') gate.add(mesh);
    else if (m.n === 'rvhead') pin(head);
    else if (m.n === 'rvbeak') {                       // beak and eyes turn with the head, the feet stay on the perch
      const ix = g.index.array, up = [], low = []; for (let i = 0; i < ix.length; i += 3) (f[ix[i] * 3 + 1] > S.head[2] - .08 ? up : low).push(ix[i], ix[i + 1], ix[i + 2]);
      const feet = g.clone(); feet.setIndex(low); g.setIndex(up); pin(head); world.add(new Mesh(feet, mesh.material));
    }
    else if (m.n.startsWith('bk_')) { const k = m.n.split('_')[1]; (books[k] ||= new Group()).add(mesh); world.add(books[k]); }
    else { if (m.n === 'water') mesh.renderOrder = 1; world.add(mesh); }
  }
  // light sources for highlights
  const F = S.flames.map(f => ({ p: Y(...f), s: f[3] }));
  const mean = a => { const v = new Vector3(); let w = 0; a.forEach(f => { v.addScaledVector(f.p, f.s); w += f.s; }); return new Vector4(v.x / w, v.y / w, v.z / w, w); };
  if (room.id === 'hall') {
    const table = F.slice(0, 3), door = F.filter(f => f.s > 3.1), back = F.filter(f => f.s === 3), ring = F.filter(f => f.s === 1), side = F.filter(f => f.s === 1.1);
    U.src.value = [mean(table), mean([door[0]]), mean([door[1]]), mean(ring), mean(side), mean(back)];
  } else {                                             // group the nearest flames until there are six sources
    const c = F.map(f => [f]), at = a => { const m = mean(a); return new Vector3(m.x, m.y, m.z); };
    while (c.length > NSRC) { let b = [1e9]; for (let i = 0; i < c.length; i++) for (let k = i + 1; k < c.length; k++) { const d = at(c[i]).distanceTo(at(c[k])); if (d < b[0]) b = [d, i, k]; } c[b[1]].push(...c.splice(b[2], 1)[0]); }
    U.src.value = c.map(mean);
  }
  if (S.sun) U.moon.value.copy(Y(...S.sun[0])).negate().normalize(); else U.moon.value.set(1, .64, -.24).normalize();
  const wins = room.id === 'hall' ? S.win.map(y => [5, y, 2.6]) : S.areas.map(a => a[0]); U.win.value.forEach((v, i) => v.copy(Y(...wins[i % wins.length])));
  flames = makeFlames(F.map(f => S.wins && f.s > 2 ? { ...f, s: 1.9 } : f)); makeDust(); makeSpill(); boo = makeBoo(); makeWebs(room.webs || []);
  if (S.fire) { U.fire.value.copy(Y(S.fire[0], S.fire[1], S.fire[2] + .3)); if (room.id === 'hall') { U.fire.value.copy(Y(S.fire[0] + .1, S.fire[1], S.fire[2] + .2)); makeFire(); } else makeBrazier(); }
  if (S.book) { U.fire.value.copy(Y(S.book[0], S.book[1], S.book[2] + .22)); makeMotes(); }
  if (room.id === 'hall') { makeSky(18, [-19.6, 7.4]); makeShafts(S.win.map(y => ({ x: S.W + .1, z: -y, w: .56, y0: 1.3, top: u => 2.75 + Math.sqrt(Math.max(0, 1.24 ** 2 - (Math.abs(u * .6) + .62) ** 2)) })), 1); makeWayOut(0, 1.7, -11.5, 2.6, 3.4); }
  if (room.id === 'dungeon') { makeSky(-18, [.45, 10.7]); makeShafts([{ x: -S.W - .1, z: -S.wy, w: .38, y0: 1.08, top: u => 1.86 - .22 * u * u }], 1.6); makeWayOut(0, 4.3, -9.4, 2.2, 2.6); makeEyes(); }
  if (room.id === 'tower') makeStorm();
  sparks = null; makeTwinkles();
}

const NOISE = `float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08; }`;
const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;
const fx = (vs, fs, u = {}, o = {}) => new ShaderMaterial({ vertexShader: vs, fragmentShader: NOISE + fs, uniforms: { time: U.time, ...u }, transparent: true, depthWrite: false, blending: AdditiveBlending, ...o });
const PLAIN = `varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;

function makeFlames(F) {
  const quad = new PlaneGeometry(1, 1), mk = (mat, order) => {
    const g = new InstancedBufferGeometry(); g.index = quad.index; g.setAttribute('position', quad.attributes.position); g.setAttribute('uv', quad.attributes.uv);
    const a = new Float32Array(F.length * 4), b = new Float32Array(F.length * 2);
    F.forEach((f, i) => { a.set([f.p.x, f.p.y, f.p.z, f.s], i * 4); b.set([i * 7.31, 0], i * 2); });
    g.setAttribute('ip', new InstancedBufferAttribute(a, 4)); g.setAttribute('is', new InstancedBufferAttribute(b, 2)); g.instanceCount = F.length;
    g.boundingSphere = new Sphere(new Vector3(), 50); const m = new Mesh(g, mat); m.renderOrder = order; world.add(m); return m;
  };
  const head = `attribute vec4 ip; attribute vec2 is; varying vec2 vUv; varying float vS, vE, vB; uniform float time;`;
  const flame = fx(`${head} void main(){ vUv=uv; vS=is.x; vE=is.y; vB=step(2.,ip.w); vec2 z=mix(vec2(.052,.105)*ip.w,vec2(.115,.20)*sqrt(ip.w)*.95,vB);
      vec3 d=cameraPosition-ip.xyz; vec3 r=normalize(vec3(d.z,0.,-d.x)); vec3 p=ip.xyz+r*position.x*z.x+vec3(0.,(position.y+.42)*z.y,0.);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    `varying vec2 vUv; varying float vS,vE,vB; uniform float time; void main(){ vec2 u=vUv; float t=time+vS;
      float sway=(vn(vec2(t*1.7,vS))-.5)*.34+(vn(vec2(t*5.,vS+3.))-.5)*.12; float x=(u.x-.5)*2.-sway*u.y*u.y*1.6;
      x+=vB*(fbm(vec2(u.x*3.,u.y*3.-t*3.2))-.5)*1.3*u.y; float tall=.86+.14*vn(vec2(t*3.,vS)); float y=u.y/tall;
      float w=mix(.40,.62,vB)*pow(max(y,0.),.42)*pow(max(1.-y,0.),mix(.72,.85,vB))*1.75; float b=smoothstep(w,w*.25,abs(x))*step(y,1.);
      vec3 c=mix(vec3(1.,.36,.06),vec3(1.,.80,.42),smoothstep(.1,.75,b)); c=mix(c,vec3(.12,.25,1.),(1.-vB)*smoothstep(.16,.0,y)*.8);
      c=mix(c,vec3(.25,1.,.45)*dot(c,vec3(.6)),vE); gl_FragColor=vec4(c*b*b*5.5,1.);${END}}`);
  const glow = fx(`${head} void main(){ vUv=uv; vS=is.x; vE=is.y; vB=step(2.,ip.w); vec4 v=viewMatrix*vec4(ip.xyz+vec3(0.,.04,0.),1.); v.z+=.12; float k=.42*sqrt(ip.w)*(1.+.35*vE); v.xy+=position.xy*k*2.; gl_Position=projectionMatrix*v; }`,
    `varying vec2 vUv; varying float vS,vE,vB; uniform float time; void main(){ float d=length(vUv-.5)*2.; float f=.85+.15*vn(vec2(time*6.,vS)); float g=pow(max(1.-d,0.),3.2)*.26+pow(max(1.-d,0.),12.)*.5; vec3 c=mix(vec3(1.,.50,.17),vec3(.2,1.,.4),vE); gl_FragColor=vec4(c*g*f,1.);${END}}`);
  glows = mk(glow, 6); const m = mk(flame, 5); m.frustumCulled = false; glows.geometry.setAttribute('is', m.geometry.attributes.is); return m;
}
function makeFire() {
  fireMesh = new Group(); const [x, y] = S.fire;
  const mat = fx(PLAIN, `varying vec2 vUv; uniform float time, seed; void main(){ vec2 u=vUv; float t=time*1.15+seed;
    float n=fbm(vec2(u.x*4.5+seed,u.y*2.8-t*1.9)), n2=fbm(vec2(u.x*9.+seed*3.,u.y*5.-t*3.1)); float x=abs(u.x-.5)*2.;
    float h=(1.-x*x)*(.62+.38*vn(vec2(u.x*5.+seed,t*.9))); float b=h*1.18-u.y*1.12+(n-.5)*.85+(n2-.5)*.4*u.y; b*=smoothstep(.02,.34,u.y)*smoothstep(1.,.75,x);
    b=smoothstep(.12,.95,b); vec3 c=mix(vec3(.9,.10,.01),vec3(1.,.38,.05),smoothstep(.0,.45,b)); c=mix(c,vec3(1.,.78,.36),smoothstep(.45,.95,b)); gl_FragColor=vec4(c*b*1.5,1.);${END}}`, { seed: { value: 0 } }, { side: DoubleSide });
  for (let i = 0; i < 3; i++) {
    const m = new Mesh(new PlaneGeometry(1.12 - i * .16, .86 - i * .1), mat.clone()); m.material.uniforms.time = U.time; m.material.uniforms.seed.value = i * 4.7;
    m.position.copy(Y(x - .19 + i * .1, y + (i - 1) * .06, .52 - i * .03)); m.rotation.y = Math.PI / 2; m.renderOrder = 4; fireMesh.add(m);
  }
  const ember = new Mesh(new PlaneGeometry(1.0, .42), fx(PLAIN, `varying vec2 vUv; uniform float time; void main(){ vec2 u=vUv; float n=fbm(u*vec2(22.,10.)); float g=smoothstep(.52,.8,n)*(.6+.4*sin(time*1.6+n*30.)); float e=smoothstep(.5,.2,length(u-.5)); gl_FragColor=vec4(vec3(1.,.25,.04)*g*e*3.,1.);${END}}`));
  ember.position.copy(Y(x - .1, y, .1)); ember.rotation.x = -Math.PI / 2; ember.rotation.z = Math.PI / 2; fireMesh.add(ember);
  const halo = new Mesh(new PlaneGeometry(2.6, 2.2), fx(PLAIN, `varying vec2 vUv; uniform float time; void main(){ float d=length((vUv-.5)*2.); float f=.8+.2*vn(vec2(time*4.,1.)); gl_FragColor=vec4(vec3(1.,.36,.09)*pow(max(1.-d,0.),2.6)*.30*f,1.);${END}}`));
  halo.position.copy(Y(x + .34, y, .62)); halo.rotation.y = Math.PI / 2; halo.renderOrder = 6; fireMesh.add(halo); world.add(fireMesh);
}
function makeSky(x, moon) {
  const m = new Mesh(new PlaneGeometry(60, 30), new ShaderMaterial({ uniforms: { time: U.time, night: U.night, mo0: { value: new Vector2(...moon) } }, vertexShader: PLAIN, fragmentShader: NOISE + `varying vec2 vUv; varying vec3 vP; uniform float time; uniform vec2 mo0; uniform vec3 night; void main(){
    vec2 p=vec2(vP.z,vP.y); vec3 c=mix(vec3(.030,.055,.12),vec3(.006,.011,.03),smoothstep(0.,14.,p.y));
    vec2 mo=p-mo0; float d=length(mo); float disc=smoothstep(1.02,.97,d); float cr=fbm(mo*1.6+4.)*.6+.55;
    float cl=fbm(p*vec2(.22,.5)+vec2(time*.02,0.)); float cloud=smoothstep(.42,.8,cl);
    c+=vec3(.55,.68,.95)*(exp(-d*.55)*.32+exp(-d*1.6)*.35)*(1.-cloud*.4); c+=vec3(.16,.20,.30)*cloud*exp(-d*.22)*.8;
    float s=step(.9965,h1(floor(p*9.)))*step(3.,d)*smoothstep(.22,.05,length(fract(p*9.)-.5)); c+=vec3(.6,.7,.9)*s*(1.-cloud)*.7; c=mix(c,vec3(1.5,1.5,1.35)*cr*1.35,disc*(1.-cloud*.55));
    float hill=1.3+fbm(vec2(p.x*.35,2.))*2.4+fbm(vec2(p.x*3.,5.))*.55; c=mix(c,vec3(.004,.007,.014),smoothstep(hill+.06,hill-.06,p.y)); gl_FragColor=vec4(c*night,1.);${END}}` }));
  m.position.set(x, 9, 0); m.rotation.y = -Math.PI / 2 * Math.sign(x); world.add(m);
}
function makeShafts(wins, power) {
  const shafts = new Group(); const dir = U.moon.value.clone().negate(); const n = 9;
  const mat = fx(`attribute float edge; varying vec3 vP; varying vec2 vUv; varying float vE; void main(){ vUv=uv; vE=edge; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    `varying vec3 vP; varying vec2 vUv; varying float vE; uniform float time, pw; uniform vec3 night; void main(){ float a=smoothstep(0.,.12,vUv.x)*pow(1.-vUv.x,.8)*smoothstep(0.,.16,vUv.y)*smoothstep(1.,.84,vUv.y);
      float n=.55+.9*fbm(vP.xy*1.1+vec2(time*.05,time*.03)+vP.z); vec3 V=normalize(cameraPosition-vP); a*=vE*n*smoothstep(.15,1.,length(cameraPosition-vP)); gl_FragColor=vec4(vec3(.36,.55,1.)*night*a*.0105*pw,1.);${END}}`, { pw: { value: power }, night: U.night }, { side: DoubleSide });
  for (const w of wins) for (let i = 0; i < n; i++) {
    const u = (i + .5) / n * 2 - 1, z = w.z + u * w.w, top = w.top(u), x0 = w.x;
    const P = [], L = t => dir.clone().multiplyScalar(t);
    const a = new Vector3(x0, top, z), b = new Vector3(x0, w.y0, z); const ta = a.y / -dir.y, tb = b.y / -dir.y;
    [a, b, a.clone().add(L(ta)), b.clone().add(L(tb))].forEach(v => P.push(v.x, v.y, v.z));
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([0, 1, 0, 0, 1, 1, 1, 0]), 2));
    g.setAttribute('edge', new BufferAttribute(new Float32Array(4).fill(.65 + .35 * (1 - u * u)), 1)); g.setIndex([0, 1, 2, 2, 1, 3]);
    const m = new Mesh(g, mat); m.renderOrder = 7; shafts.add(m);
  }
  world.add(shafts);
}
function makeDust() {
  const n = phone ? 220 : 420, p = new Float32Array(n * 3), s = new Float32Array(n); let q = 5; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { p.set([lerp(-3.4, 3.4, r()), lerp(.1, 3.3, r()), lerp(-4, 4, r())], i * 3); s[i] = r(); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('s', new BufferAttribute(s, 1));
  dust = new Points(g, fx(`attribute float s; varying float vA; varying float vW; uniform float time, px; void main(){ vec3 p=position; float t=time*.12+s*50.;
      p+=vec3(sin(t+s*9.),sin(t*.7+s*20.)*.6,cos(t*.9+s*5.))*.35; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float d=-v.z; gl_PointSize=min(px*(.5+s)*.010/d,px*.012); vA=smoothstep(.3,1.2,d)*smoothstep(7.,2.,d)*(.35+.65*s); vW=smoothstep(-1.,2.5,p.x); }`,
    `varying float vA, vW; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(mix(vec3(1.,.62,.32),vec3(.55,.72,1.),vW)*pow(max(1.-d,0.),2.)*vA*.38,1.);${END}}`, { px: { value: 800 } }));
  dust.frustumCulled = false; dust.renderOrder = 8; world.add(dust);
}
function makeWebs(list) {
  if (!list.length) return;
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.strokeStyle = '#fff'; let q = 9; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  const A = []; for (let i = 0; i <= 9; i++) A.push(i / 9 * Math.PI / 2 + (i % 9 ? (r() - .5) * .09 : 0));
  g.lineWidth = 1.4; g.globalAlpha = .55; for (const a of A) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 500 * (.8 + r() * .2), Math.sin(a) * 500 * (.8 + r() * .2)); g.stroke(); }
  for (let k = 1; k < 17; k++) for (let i = 0; i < 9; i++) { if (r() < .1) continue; const R = 24 + k * 24 + r() * 6, m = (A[i] + A[i + 1]) / 2; g.globalAlpha = .28 + r() * .3; g.lineWidth = .8 + r() * .7; g.beginPath(); g.moveTo(Math.cos(A[i]) * R, Math.sin(A[i]) * R); g.quadraticCurveTo(Math.cos(m) * R * .84, Math.sin(m) * R * .84, Math.cos(A[i + 1]) * R, Math.sin(A[i + 1]) * R); g.stroke(); }
  const t = new CanvasTexture(c); t.anisotropy = 4; const mat = new ShaderMaterial({ uniforms: { map: { value: t } }, vertexShader: PLAIN, fragmentShader: `varying vec2 vUv; uniform sampler2D map; void main(){ float a=texture2D(map,vUv).a; gl_FragColor=vec4(vec3(.20,.17,.14),a*.42);${END}}`, transparent: true, depthWrite: false, side: DoubleSide });
  // canvas origin (top-left) is the corner the web hangs from
  const web = (corner, a, b, s) => { const g = new BufferGeometry(), C = new Vector3(...corner), X = new Vector3(...a).multiplyScalar(s), Z = new Vector3(...b).multiplyScalar(s); const P = [C, C.clone().add(X), C.clone().add(Z), C.clone().add(X).add(Z)].flatMap(v => [v.x, v.y, v.z]); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([0, 1, 1, 1, 0, 0, 1, 0]), 2)); g.setIndex([0, 2, 1, 1, 2, 3]); const m = new Mesh(g, mat); m.renderOrder = 3; world.add(m); };
  for (const w of list) web(...w);
}
function makeSpill() {
  const z0 = -ROOM.doorZ - 4.45;
  spill = new Mesh(new PlaneGeometry(3.4, 5), fx(PLAIN, `varying vec2 vUv; uniform float k; void main(){ vec2 u=vUv; float w=.26+.20*(1.-u.y); float a=smoothstep(w,w*.55,abs(u.x-.5))*pow(u.y,1.5)*smoothstep(1.,.93,u.y); gl_FragColor=vec4(vec3(1.,.66,.34)*a*k*.42,1.);${END}}`, { k: { value: 0 } }));
  spill.rotation.x = -Math.PI / 2; spill.position.set(0, .03, -2.62 - z0); spill.renderOrder = 2; world.add(spill);
  const beam = new Mesh(new PlaneGeometry(4.6, 4.6), fx(PLAIN, `varying vec2 vUv; uniform float k; void main(){ float d=length((vUv-.5)*vec2(2.3,2.)); gl_FragColor=vec4(vec3(1.,.72,.42)*pow(max(1.-d,0.),2.)*k*.42,1.);${END}}`, { k: spill.material.uniforms.k })); beam.position.set(0, 1.5, -4.7 - z0); beam.renderOrder = 7; world.add(beam);
}
function makeWayOut(x, y, z, w, h) {      // the glow at the far end of the corridor
  const m = new Mesh(new PlaneGeometry(w, h), new ShaderMaterial({ uniforms: { time: U.time }, vertexShader: PLAIN, fragmentShader: NOISE + `varying vec2 vUv; uniform float time; void main(){ vec2 u=vUv-vec2(.5,.42); float d=length(u*vec2(1.5,1.)); float n=fbm(vUv*4.+vec2(time*.12,-time*.2)); vec3 c=mix(vec3(2.6,1.75,.95),vec3(.55,.26,.09),smoothstep(.0,.62,d+(n-.5)*.25)); gl_FragColor=vec4(c,1.);${END}}` }));
  m.position.set(x, y, z); world.add(m);
}
function makeBoo() {
  const N = 56, M = 44, P = [], Q = [], I = [];
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { P.push(i / N * Math.PI * 2, j / M, 0); Q.push(i / N, j / M); }
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; I.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(Q), 2)); g.setIndex(I); g.boundingSphere = new Sphere(new Vector3(), 3);
  const vs = `varying vec3 vN,vP,vL; varying float vV; uniform float time;
    vec3 body(float a,float v){ float t=time; float hd=.135*sqrt(max(1.-pow(1.-min(v/.26,1.),2.),0.)); float r=v<.26?hd:.135+.03*smoothstep(.26,.45,v)+.085*pow((v-.26)/.74,1.4);
      float fold=smoothstep(.28,1.,v); r*=1.+fold*(.13*sin(a*7.+t*1.1+v*3.)+.07*sin(a*11.-t*.8)); float y=.50-v*.92+fold*.045*sin(a*5.+t*1.7);
      vec3 p=vec3(sin(a)*r,y,cos(a)*r*.86); p.x+=fold*fold*.07*sin(t*1.3+v*4.); p.z-=fold*fold*(.13+.05*sin(t*.9)); 
      float arm=exp(-pow((v-.44)/.055,2.))*pow(abs(sin(a)),10.); p.x+=sign(sin(a))*arm*.13; p.y+=arm*(.04+.03*sin(t*2.+sign(sin(a)))); p.z+=arm*.06; return p; }
    void main(){ float a=position.x,v=position.y; vec3 p=body(a,v), d1=body(a+.03,v)-p, d2=body(a,min(v+.015,1.))-body(a,max(v-.015,.0))*1.; vL=p; vV=v; vN=normalize(mat3(modelMatrix)*cross(d1,d2)+vec3(0.,1e-5,0.)); vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
  const fs = NOISE + `varying vec3 vN,vP,vL; varying float vV; uniform float time,happy; void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N; float f=1.-max(dot(N,V),0.);
      float front=step(0.,vL.z); vec2 q=vec2(abs(vL.x)-.050,vL.y-.375); float bl=mix(1.,.12,step(.965,fract(time*.23))); float eye=smoothstep(1.,.72,length(q/vec2(.020,.030*bl)))*front;
      float cat=smoothstep(1.,.5,length((q-vec2(-.005,.011))/vec2(.0065,.0075)))*front; vec2 mq=vec2(vL.x,vL.y-.305+happy*vL.x*vL.x*-6.); float mo=smoothstep(1.,.7,length(mq/vec2(mix(.014,.030,happy),mix(.018,.014,happy))))*front;
      float wis=fbm(vL.xy*9.+vec2(0.,time*.25)); float lit=.55+.45*dot(N,normalize(vec3(-.4,.6,.5)));
      vec3 c=vec3(.50,.68,1.)*(.12+.30*lit)*(.75+.5*wis)+vec3(.55,.80,1.)*pow(f,2.2)*.95; c*=mix(1.,.05,max(eye,mo)); c+=cat*.9; float a=(.50+.42*pow(f,1.5))*smoothstep(1.,.62,vV+wis*.16); a=max(a,max(eye,mo)*.88); gl_FragColor=vec4(c,a);${END}}`;
  const m = new Mesh(g, new ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { time: U.time, happy: { value: 0 } }, transparent: true, depthWrite: true }));
  m.renderOrder = 9; m.position.set(...ROOM.boo); m.userData = { to: m.position.clone(), joy: 0 };
  const h = new Mesh(new PlaneGeometry(1.9, 1.9), fx(PLAIN, `varying vec2 vUv; void main(){ float d=length(vUv-.5)*2.; gl_FragColor=vec4(vec3(.30,.5,1.)*pow(max(1.-d,0.),2.4)*.20,1.);${END}}`)); h.renderOrder = 8; m.add(h); m.userData.halo = h; world.add(m); return m;
}

function makeBrazier() {
  fireMesh = new Group(); fireMesh.position.copy(Y(...S.fire)); fireMesh.userData.face = true;
  const mat = seed => fx(PLAIN, `varying vec2 vUv; uniform float time, seed; void main(){ vec2 u=vUv; float t=time*1.2+seed; float n=fbm(vec2(u.x*3.4+seed,u.y*2.6-t*1.9)), n2=fbm(vec2(u.x*8.+seed*3.,u.y*5.-t*3.1)); float x=abs(u.x-.5)*2.;
    float h=(1.-x*x)*(.66+.34*vn(vec2(u.x*4.+seed,t*.9))); float b=h*1.2-u.y*1.15+(n-.5)*.85+(n2-.5)*.4*u.y; b*=smoothstep(.0,.22,u.y)*smoothstep(1.,.7,x); b=smoothstep(.12,.95,b);
    vec3 c=mix(vec3(.9,.10,.01),vec3(1.,.38,.05),smoothstep(.0,.45,b)); c=mix(c,vec3(1.,.78,.36),smoothstep(.45,.95,b)); gl_FragColor=vec4(c*b*1.5,1.);${END}}`, { seed: { value: seed } });
  for (let i = 0; i < 3; i++) { const m = new Mesh(new PlaneGeometry(.62 - i * .1, .80 - i * .12), mat(i * 4.7)); m.position.set((i - 1) * .05, .30 - i * .04, (i - 1) * .07); m.renderOrder = 4; fireMesh.add(m); }
  const halo = new Mesh(new PlaneGeometry(2.4, 2.4), fx(PLAIN, `varying vec2 vUv; uniform float time; void main(){ float d=length((vUv-.5)*2.); float f=.8+.2*vn(vec2(time*4.,1.)); gl_FragColor=vec4(vec3(1.,.36,.09)*pow(max(1.-d,0.),2.6)*.30*f,1.);${END}}`)); halo.position.set(0, .25, .35); halo.renderOrder = 6; fireMesh.add(halo); world.add(fireMesh);
}
function makeEyes() {        // two cold lights that wake up in the skull when you come close
  eyes = new Group(); eyes.userData.k = { value: 0 };
  for (const p of [[2.097, .856, -3.688], [2.150, .838, -3.676]]) { const m = new Mesh(new PlaneGeometry(.075, .075), fx(PLAIN, `varying vec2 vUv; uniform float time,k; void main(){ float d=length(vUv-.5)*2.; float f=.8+.2*vn(vec2(time*3.,2.)); gl_FragColor=vec4((vec3(.25,.9,1.)*pow(max(1.-d,0.),2.)*1.3+vec3(1.)*smoothstep(.24,.08,d)*1.6)*k*f,1.);${END}}`, { k: eyes.userData.k })); m.position.set(...p); m.renderOrder = 6; eyes.add(m); }
  world.add(eyes);
}
const DOTS = (n, vs, u) => { const p = new Float32Array(n * 3); for (let i = 0; i < p.length; i++) p[i] = Math.random(); const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); const m = new Points(g, fx(vs, `varying float vA; varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vC*(pow(max(1.-d,0.),2.5)+smoothstep(.3,.0,d))*vA,1.);${END}}`, { px: { value: innerHeight * quality }, ...u })); m.frustumCulled = false; m.renderOrder = 8; world.add(m); return m; };
function makeMotes() {       // violet sparks rising from the spellbook
  motes = DOTS(70, `varying float vA; varying vec3 vC; uniform float time, px, k; uniform vec3 at; void main(){ vec3 r=position; float l=fract(r.x+time*(.10+.10*r.y)); float a=r.z*6.283+l*3.+time*.3; float q=(.06+.20*r.y)*(.5+l);
    vec3 p=at+vec3(cos(a)*q,l*(.55+.5*r.z)*(1.+k),sin(a)*q); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=min(px*.022*(.4+r.y)/-v.z,px*.03); vA=sin(l*3.1416)*(.45+k); vC=mix(vec3(.45,.22,1.),vec3(.85,.65,1.),r.y); }`, { at: { value: Y(...S.book) }, k: { value: 0 } });
}
let twinkles = [];
function makeTwinkles() {    // a small star in front of everything that hides a puzzle
  twinkles = Object.keys(ROOM.views).map((k, i) => {
    const P = ROOM.views[k], m = new Mesh(new PlaneGeometry(.34, .34), fx(PLAIN, `varying vec2 vUv; uniform float time, k; void main(){ vec2 q=abs(vUv-.5)*2.; float d=length(q); float s=.012/(q.x*q.y*9.+.012)*pow(max(1.-d,0.),2.)+pow(max(1.-d,0.),7.)*1.2; gl_FragColor=vec4(vec3(1.,.86,.55)*s*k*1.5,1.);${END}}`, { k: { value: 0 } }));
    m.position.set(...P.at).addScaledVector(new Vector3(...P.from).normalize(), P.star ?? .42); m.renderOrder = 9; m.userData = { k, i }; m.visible = false; world.add(m); return m;
  });
}
let sparks = null;
const burst3 = (at, col) => { if (!sparks) sparks = DOTS(90, `varying float vA; varying vec3 vC; uniform float px, age; uniform vec3 at, col; void main(){ vec3 r=position; float a=r.x*6.283, l=age/(.9+r.y); vec3 d=vec3(cos(a)*sqrt(1.-r.z*r.z*.8),r.z*1.5,sin(a)); vec3 p=at+d*(.15+.62*r.y)*(1.-exp(-age*2.6))+vec3(0.,-.32*age*age,0.);
    vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=min(px*.03*(.4+r.y)/max(-v.z,.1),px*.04); vA=max(1.-l,0.)*(.6+.4*sin(age*30.+r.x*40.))*step(age,3.); vC=mix(col,vec3(1.,.95,.8),r.z*.6); }`, { at: { value: new Vector3() }, col: { value: new Color() }, age: { value: 9 } }); const u = sparks.material.uniforms; u.at.value.set(...at); u.col.value.set(...col); u.age.value = 0; };
function makeStorm() {       // the sky all round the tower: storm clouds, rain and lightning, then sunrise beyond the door
  storm = { flash: { value: 0 }, dawn: { value: 0 }, bolt: { value: 1 }, next: 5, kick: 0 };
  const u = { time: U.time, flash: storm.flash, dawn: storm.dawn, bolt: storm.bolt };
  const sky = new Mesh(new CylinderGeometry(30, 30, 60, 48, 1, true), new ShaderMaterial({ side: BackSide, uniforms: u, vertexShader: PLAIN, fragmentShader: NOISE + `varying vec3 vP; uniform float time,flash,dawn,bolt; void main(){
    float a=atan(vP.x,-vP.z), h=(vP.y-1.6)/30.; float n=fbm(vec2(a*2.6+time*.03,h*5.-time*.012)), n2=fbm(vec2(a*7.-time*.02,h*13.+4.)); float cl=smoothstep(.25,.75,n*.75+n2*.25);
    vec3 night=mix(vec3(.012,.018,.040),vec3(.050,.065,.115),cl); float near=exp(-pow((a-bolt)*1.3,2.)); night+=vec3(.55,.62,1.)*flash*(.10+.55*near)*(.25+cl);
    float bx=a-bolt-.05*(vn(vec2(h*14.,bolt*9.))-.5)-.022*(vn(vec2(h*60.,bolt*5.))-.5); float bl=smoothstep(.0045,.0,abs(bx))*step(.03,h)+smoothstep(.03,.0,abs(bx))*.22; night+=vec3(.85,.9,1.)*bl*smoothstep(.35,1.,flash)*4.*step(h,.75);
    float sun=length(vec2(a,(h-.07)*1.1)); vec3 day=mix(vec3(1.25,.62,.26),vec3(.30,.34,.55),smoothstep(-.02,.5,h)); day=mix(day,vec3(.42,.30,.42),smoothstep(.5,2.2,abs(a))*.8); day+=vec3(1.4,.85,.4)*exp(-sun*4.5)*.9; day+=vec3(6.,4.4,2.6)*smoothstep(.062,.052,sun); float band=smoothstep(.45,.8,fbm(vec2(a*3.+time*.01,h*15.))); day=mix(day,vec3(1.1,.48,.30)*(1.2-h),band*.55*smoothstep(.0,.1,h));
    day=day*.34+vec3(.02,.01,.02); vec3 c=mix(night,day,dawn); float hill=.01+.09*fbm(vec2(a*3.+9.,1.))+.012*fbm(vec2(a*30.,3.)); float hill2=-.07+.15*fbm(vec2(a*2.+3.,7.))+.01*fbm(vec2(a*50.,9.));
    c=mix(c,mix(vec3(.010,.014,.026)+flash*.03,vec3(.115,.062,.075),dawn),smoothstep(hill+.003,hill-.003,h)); c=mix(c,mix(vec3(.004,.006,.012),vec3(.022,.014,.022),dawn),smoothstep(hill2+.003,hill2-.003,h)); gl_FragColor=vec4(c,1.);${END}}` }));
  sky.position.y = 1.6; world.add(sky);
  const rain = new Mesh(new CylinderGeometry(4.7, 4.7, 7, 48, 1, true), fx(PLAIN, `varying vec3 vP; uniform float time,flash,dawn; void main(){ if(vP.z>3.6&&abs(vP.x)<1.2) discard; float a=atan(vP.x,-vP.z); float g=0.; for(int i=0;i<3;i++){ float k=float(i), w=70.+k*34.; vec2 q=vec2(a*w+vP.y*(.9+k*.2)+k*7.,vP.y*(1.3-k*.2)+time*(11.-k*2.)); vec2 c=floor(q); float r=h1(c+k*31.); float y=fract(q.y+r); q.x+=0.; g+=step(.80,r)*smoothstep(.22,.0,abs(fract(q.x)-.5))*smoothstep(0.,.5,y)*smoothstep(1.,.55,y)*(1.-k*.25); }
    gl_FragColor=vec4(vec3(.55,.68,1.)*g*(.055+.30*flash)*(1.-dawn),1.);${END}}`, { flash: storm.flash, dawn: storm.dawn }, { side: BackSide })); rain.position.y = 2.6; rain.renderOrder = 2; world.add(rain);
  const dark = new ShaderMaterial({ side: DoubleSide, vertexShader: PLAIN, fragmentShader: `varying vec3 vP; void main(){ gl_FragColor=vec4(vec3(.0035,.0035,.006),1.); }` });      // the stairwell, and the outside of the roof
  const well = new Mesh(new PlaneGeometry(2.4, 3.4), dark), roof = new Mesh(new CylinderGeometry(.05, 4.4, 3.5, 24, 1, true), dark); well.position.set(0, 1.6, 4.9); roof.position.y = 5.35; world.add(well, roof);
}
function strike(strong = 1) { if (!storm || storm.dawn.value > .05) return; storm.kick = strong; storm.bolt.value = (Math.random() < .5 ? -1 : 1) * (.85 + Math.random() * .4); storm.age = 0; snd.thunder(.35 + Math.random() * 1.1, strong); }

// ---------------------------------------------------------------- sound, all synthesised here
const snd = { on: true };
snd.init = () => {
  if (snd.c || TEST) return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = snd.c = new C(), out = snd.out = c.createGain(); out.gain.value = snd.on ? .8 : 0; out.connect(c.destination);
  const b = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } snd.noise = b;
  const loop = (freq, q, gain, type) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(f).connect(g).connect(out); s.start(0, Math.random() * 3); return [f, g]; };
  const [wf, wg] = loop(420, 5, .16, 'bandpass'); const lfo = (hz, amt, p) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = hz; g.gain.value = amt; o.connect(g).connect(p); o.start(); }; lfo(.07, 170, wf.frequency); lfo(.11, .07, wg.gain);
  [, snd.fire] = loop(260, .5, .10, 'lowpass'); [, snd.rain] = loop(3200, .4, 0, 'bandpass');
};
snd.burst = (dur, freq, gain, q = 1, to = freq) => { const c = snd.c; if (!c) return; const s = c.createBufferSource(); s.buffer = snd.noise; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q; const g = c.createGain(), t = c.currentTime; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f).connect(g).connect(snd.out); s.start(t, Math.random() * 3, dur); };
snd.tone = (f, at, dur, gain, type = 'sine') => { const c = snd.c; if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g).connect(snd.out); o.start(t); o.stop(t + dur + .05); };
snd.room = () => { if (!snd.c) return; snd.fire.gain.value = S.fire ? .10 : .03; snd.rain.gain.value = storm ? .16 : 0; };
snd.at = (s, f) => { if (snd.c) setTimeout(() => snd.c && f(), s * 1000); };
snd.thunder = (wait, k) => snd.at(wait, () => { snd.burst(.35, 900, .5 * k, .6, 160); snd.burst(3.2, 95, 2.6 * k, .5, 45); snd.burst(1.8, 210, 1.0 * k, .6, 60); });
snd.caw = () => { for (const t of [0, .32]) snd.at(t, () => { snd.burst(.22, 1250, 1.1, 2.5, 760); snd.burst(.2, 640, .7, 3, 420); }); };
snd.rattle = (n = 7) => { for (let i = 0; i < n; i++) snd.at(i * .07 + Math.random() * .05, () => { snd.burst(.06, 2400 + Math.random() * 1800, .4, 6); }); };
snd.drip = () => { const f = 700 + Math.random() * 500; snd.tone(f, 0, .10, .05); snd.tone(f * 1.6, .05, .16, .035); };
snd.win = () => [523, 659, 784, 1047].forEach((f, i) => { snd.tone(f, i * .11, 1.4, .12); snd.tone(f * 2.01, i * .11, .9, .035); });
snd.bad = () => { snd.tone(150, 0, .35, .16, 'triangle'); snd.tone(112, .12, .5, .16, 'triangle'); };
snd.step = () => { snd.burst(.12, 180, .8, 1, 90); snd.burst(.05, 1500, .08); };
snd.creak = () => { const c = snd.c; if (!c) return; const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; o.type = 'sawtooth'; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 6; for (let i = 0; i < 26; i++) o.frequency.setValueAtTime(46 + Math.random() * 30 + i * 1.2, t + i * .1); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.22, t + .3); g.gain.linearRampToValueAtTime(.12, t + 2); g.gain.linearRampToValueAtTime(.0001, t + 2.8); o.connect(f).connect(g).connect(snd.out); o.start(t); o.stop(t + 3); snd.burst(.5, 90, 2.4, 1, 50); };

// ---------------------------------------------------------------- game
const TIME = 600, PENALTY = 30;
// A night is one trip through the castle. Every night has more puzzles, harder ones, and its own light.
const NIGHTS = [
  { name: 'The First Night', n: 4, hints: 3, slip: 0, R: 1, G: 1, tint: [1, 1, 1], sky: [1, 1, 1], text: 'Solve the puzzles, collect the numbers and open the door.' },
  { name: 'The Cold Night', n: 5, hints: 3, slip: 10, R: .70, G: 1.7, tint: [.80, 1.0, 1.05], sky: [.8, 1.1, 1.25], text: 'The candles burn low and the puzzles are harder. A wrong answer costs 10 seconds.' },
  { name: 'The Red Moon', n: 6, hints: 2, slip: 20, R: .72, G: 1.7, tint: [2.3, .30, .16], sky: [1.7, .42, .26], text: 'Six hard puzzles in every room. A wrong answer costs 20 seconds. The sparkles only show when you are close.' },
  { name: 'The Green Fog', n: 6, hints: 2, slip: 20, R: .62, G: 1.7, tint: [.65, 1.35, .42], sky: [.6, 1.5, .55], text: 'The hardest puzzles so far, and only a little light.' },
  { name: 'The Violet Hour', n: 7, hints: 2, slip: 30, R: .58, G: 1.7, tint: [1.6, .50, 1.15], sky: [1.35, .6, 1.4], text: 'Seven puzzles in every room. A wrong answer costs 30 seconds.' },
  { name: 'The Last Night', n: 7, hints: 1, slip: 30, R: .40, G: 2.0, tint: [.75, .95, 1.1], sky: [.7, .9, 1.3], text: 'Seven puzzles, one hint, and almost no candles. Good luck.' },
];
const FREE = 3, SIGNS = ['Moon', 'Key', 'Star', 'Crown', 'Bell', 'Rose', 'Skull'];
const store = { get() { try { return { open: 1, best: [], seen: [], ...JSON.parse(localStorage.getItem('playai_castle_3d') || '{}') }; } catch { return { open: 1, best: [], seen: [] }; } }, set(v) { try { localStorage.setItem('playai_castle_3d', JSON.stringify({ ...store.get(), ...v })); } catch {} } };
const nights = () => tower?.nights ? NIGHTS.length : FREE;
const G = { on: false, room: 0, solved: new Set(), focus: null, puzzles: {}, night: 1, found: [], order: [], hintsLeft: 3, hints: 0, score: 0, roomScore: 0, left: TIME, used: 0, over: false, open: 0, typed: '' };
const eye = new Vector3(.35, 1.62, 3.75), look = { yaw: 0.05, pitch: -.02 }, cam = { p: eye.clone(), yaw: .05, pitch: -.02, shift: 0, shiftX: 0 };
let walkTo = null, fly = null;
const pick = a => a[Math.floor(Math.random() * a.length)];
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const PRAISE = ['Boo-rilliant!', 'Spook-tacular!', 'Fang-tastic!', 'Creepy clever!'];
const COLOUR = { hall: [1, .6, .2], dungeon: [1, .7, .25], tower: [.6, .35, 1] };
let sayTimer = 0;
const say = (t, happy) => { $('say').textContent = t.replace('{n}', ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][G.order.length]); $('say').classList.remove('pop', 'gone'); void $('say').offsetWidth; $('say').classList.add('pop'); clearTimeout(sayTimer); sayTimer = setTimeout(() => $('say').classList.add('gone'), 9000); if (boo && happy) boo.userData.joy = 1; };
const hud = () => { $('room').textContent = ROOM.name; $('count').textContent = `Night ${G.night} · ${G.found.length} of ${G.order.length} numbers`; $('found').textContent = G.found.map(f => `${f.sign} ${f.digit}`).join('   '); $('found').hidden = !G.found.length; $('score').textContent = `${G.score} points`; $('clock').textContent = mmss(Math.ceil(G.left)); $('clock').classList.toggle('low', G.left <= 60); $('hint').textContent = G.hintsLeft ? `Hint (${G.hintsLeft} left)` : 'No hints left'; };
const inside = (x, z) => ROOM.radius ? Math.hypot(x, z) < ROOM.radius : Math.abs(x) < ROOM.bounds[0] && z < ROOM.bounds[1];
const free = (x, z) => { if (z < ROOM.doorZ) return G.open > .9 && Math.abs(x) < ROOM.halfDoor && z > ROOM.depth; if (!inside(x, z) && !(z < 0 && Math.abs(x) < ROOM.halfDoor)) return false; const r = .27; return !ROOM.solid.some(([a, b, c, d]) => x > a - r && x < c + r && z > b - r && z < d + r); };
function settle(x, z) { for (let r = 0; r < 4; r += .12) for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, X = x + Math.sin(a) * r, Z = z + Math.cos(a) * r; if (Z > ROOM.doorZ && free(X, Z)) return eye.set(X, 1.62, Z); } return eye.set(ROOM.start[0], 1.62, ROOM.start[1]); }

function viewFor(object) {
  const P = ROOM.views[object], tv = Math.tan(MathUtils.degToRad(camera.fov / 2)), port = camera.aspect < 1, usable = port ? .52 : .86, side = port ? 1 : 1 - Math.min(400, innerWidth * .46) / innerWidth;
  const d = Math.max(P.w / 2 / (tv * camera.aspect * side), P.h / 2 / (tv * usable)) + .12, n = new Vector3(...P.from).normalize(), at = new Vector3(...P.at), pos = at.clone().addScaledVector(n, d);
  if (P.maxX) pos.x = Math.min(pos.x, P.maxX); if (P.minY) pos.y = Math.max(P.minY, pos.y);
  if (ROOM.radius) { const r = Math.hypot(pos.x, pos.z), m = ROOM.radius + .2; if (r > m) { pos.x *= m / r; pos.z *= m / r; } } else { pos.x = clamp(pos.x, -ROOM.bounds[0] - .1, ROOM.bounds[0] + .1); pos.z = Math.min(pos.z, ROOM.bounds[1]); }
  const v = at.sub(pos); return { p: pos, yaw: Math.atan2(-v.x, -v.z), pitch: Math.atan2(v.y, Math.hypot(v.x, v.z)), shift: port ? (1 - usable) / 2 : 0, shiftX: (1 - side) / 2 };   // shift: leave room for the panel
}
function flyTo(v, dur = 1.3, then) { const dy = Math.atan2(Math.sin(v.yaw - cam.yaw), Math.cos(v.yaw - cam.yaw)); fly = { t: 0, dur, a: { p: cam.p.clone(), yaw: cam.yaw, pitch: cam.pitch, shift: cam.shift, shiftX: cam.shiftX }, b: { p: v.p.clone(), yaw: cam.yaw + dy, pitch: v.pitch, shift: v.shift || 0, shiftX: v.shiftX || 0 }, then }; }

// ---- the puzzle panel: a number pad for numbers, letter tiles for words, or tapping the thing itself
const clean = t => String(t).trim().toLowerCase().replace(/[^a-z0-9]/g, '');
let entry = null;
function button(parent, text, fn, cls = '') { const e = document.createElement('button'); e.textContent = text; e.className = cls; e.onclick = fn; parent.appendChild(e); return e; }
function makeEntry(P) {
  const b = $('pbody'), digits = /^\d+$/.test(P.answer); b.innerHTML = ''; b.className = digits ? 'pad' : 'tiles'; entry = null;
  if (P.tap) { b.className = 'none'; return; }
  if (P.kind === 'lights') { b.className = 'pad three'; ['Left', 'Middle', 'Right'].forEach((t, i) => button(b, t, () => tapLight(i))); const row = document.createElement('div'); row.className = 'send'; b.appendChild(row); button(row, 'Watch again', () => showLights(P)); entry = { key: k => '123'.includes(k) && k.length === 1 ? (tapLight(+k - 1), true) : false }; return showLights(P, 1.5); }
  const out = document.createElement('output'); b.appendChild(out);
  const max = digits ? 7 : 12, used = []; let typed = '', tiles = [];
  const show = () => { out.textContent = typed ? (digits ? typed : typed.toUpperCase()) : digits ? 'Your number' : 'Your word'; out.classList.toggle('empty', !typed); tiles.forEach((t, i) => t.disabled = used.includes(i)); };
  const add = (c, i = -1) => { if (typed.length >= max) return; typed += c; used.push(i); snd.tone(300 + 26 * (c.charCodeAt(0) % 24), 0, .15, .06); $('pmsg').textContent = ''; show(); };
  const del = () => { typed = typed.slice(0, -1); used.pop(); show(); };
  const reset = () => { typed = ''; used.length = 0; show(); };
  const ok = () => { if (!typed) return; const a = clean(typed); if ([P.answer, ...(P.also || [])].map(clean).includes(a)) solve(P.object); else { slip(pick(['Not quite. Try again!', 'That is not it. Look at the clue again.', 'Hmm, no. Take your time.'])); reset(); } };
  if (digits) for (const k of '1234567890') button(b, k, () => add(k));
  else {
    const letters = [...clean(P.answer)]; if (!P.exact && P.id !== 'mirror') while (letters.length < Math.min(12, Math.max(G.night > 1 ? 12 : 8, letters.length + 2))) letters.push(pick([...'aeiorstnlmcdhpu']));
    do { for (let i = letters.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [letters[i], letters[j]] = [letters[j], letters[i]]; } } while (letters.join('') === clean(P.answer));
    tiles = letters.map((c, i) => button(b, c.toUpperCase(), () => add(c, i)));
  }
  const row = document.createElement('div'); row.className = 'send'; b.appendChild(row); if (P.kind === 'blinks') button(row, 'Watch again', () => { snd.rattle(3); G.blink = { t: -.5, P }; }); button(row, 'Delete', del); button(row, 'OK', ok, 'main'); show(); if (P.kind === 'blinks') G.blink = { t: -1.8, P };
  entry = { key(k) { if (k === 'enter') ok(); else if (k === 'backspace') del(); else if (digits ? /^\d$/.test(k) : /^[a-z]$/.test(k)) { const i = tiles.findIndex((t, j) => !used.includes(j) && t.textContent.toLowerCase() === k); add(k, i); } else return false; return true; } };
}
// ---- the two puzzles you watch: flames that light up in a row, and a skull that blinks numbers
function showLights(P, wait = .3) { G.lights = { P, t: -wait, i: -1, at: 0, on: true }; $('pmsg').textContent = 'Watch the candles…'; }
function flame(i) { G.flash = { i, t: 0 }; snd.tone([392, 494, 587][i], 0, .5, .14); snd.tone([784, 988, 1174][i], 0, .3, .03); }
function tapLight(i) {
  const L = G.lights; if (!L || L.on || L.done) return; flame(i);
  if (L.P.list[L.at] !== i) { slip('That was a different candle. Watch again.'); return showLights(L.P, 1.4); }
  L.at++; $('pmsg').textContent = `${L.at} of ${L.P.n}`; if (L.at === L.P.n) { L.done = true; solve('candles'); }
}
function watchers(dt) {
  const a = flames?.geometry.attributes.is, L = G.lights;
  if (L && G.focus === 'candles' && L.on) { L.t += dt; const i = Math.floor(L.t / .72); if (i !== L.i && i >= 0) { L.i = i; if (i < L.P.n) flame(L.P.list[i]); else { L.on = false; L.at = 0; $('pmsg').textContent = 'Your turn. Tap the candles.'; } } }
  if (G.flash && a) { const f = G.flash; f.t += dt; const k = G.solved.has('candles') ? 1 : 0; for (const i of [0, 1, 2]) a.setY(FL[i], Math.max(k, i === f.i ? clamp(1.6 - f.t * 3.4, 0, 1) : 0)); a.needsUpdate = true; if (f.t > .6) G.flash = null; }
  const B = G.blink; G.lid = null;
  if (B && G.focus === 'skeleton') { B.t += dt; let t = B.t; G.lid = 0; if (t >= 0) { let over = true; for (const c of B.P.answer) { const len = +c * .55 + 1.25; if (t < len) { const q = t / .55, n = Math.floor(q); if (n < +c) { G.lid = q - n < .55 ? 1 : 0; if (n !== B.n) { B.n = n; snd.burst(.05, 2600, .35, 6); } } else B.n = -1; over = false; break; } t -= len; } if (over) { G.blink = null; $('pmsg').textContent = 'That was the whole code.'; } } }
}
let pushed = {}, FL = [0, 1, 2];                  // the three candles from left to right
function slip(t) { const s = NIGHTS[G.night - 1].slip; if (s) { G.left = Math.max(1, G.left - s); t += ` −${s} seconds.`; hud(); } wrong(t); }
const puzzle = o => o === 'door' ? G.lock : G.puzzles[o];
function focus(object) {
  if (G.solved.has(object)) return say('You already solved that one. Well done!');
  const P = puzzle(object); G.focus = object; walkTo = null; flyTo(viewFor(object)); boo.userData.to.set(...ROOM.views[object].boo); G.lights = G.blink = null; G.step = 0; pushed = {};
  $('ptitle').textContent = P.name.replace(/^[^A-Za-z]+/, ''); $('pask').textContent = P.ask || P.desc; $('pshow').textContent = P.show || ''; $('pshow').classList.toggle('small', object === 'door'); $('pmsg').textContent = ''; $('hint').disabled = !G.hintsLeft; P.h ||= 0; makeEntry(P); $('panel').scrollTop = 0; hud();
  if (object === 'raven') snd.caw(); if (object === 'skeleton') snd.rattle(5); if (object === 'chains' || object === 'cage') snd.rattle(8); if (object === 'door') snd.burst(.25, 120, 1.6, 1, 70);
  document.body.classList.add('focus');
}
function leave(back = true) {
  if (!G.focus) return; G.focus = null; entry = null; G.lights = G.blink = null; document.body.classList.remove('focus'); document.activeElement?.blur?.();
  settle(cam.p.x, cam.p.z); if (back) flyTo({ p: eye, yaw: cam.yaw, pitch: clamp(cam.pitch, -.12, .12) }, .9);
}
function wrong(t) { snd.bad(); $('pmsg').textContent = t; $('panel').classList.remove('shake'); void $('panel').offsetWidth; $('panel').classList.add('shake'); }
function solve(object) {
  if (G.solved.has(object)) return; const P = puzzle(object), at = [...ROOM.views[object].at], lock = object === 'door', round = G.round; G.solved.add(object); G.score += P.points; snd.win(); entry = null;
  const f = lock ? null : G.order[G.found.length]; if (f) G.found.push(f); hud(); G.anim = { p: object, t: 0, tap: P.tap };
  $('pmsg').textContent = lock ? `The lock clicks open! +${P.points} points` : `Correct! +${P.points} points. You found a number: ${f.sign} ${f.digit}`; $('hint').disabled = true; $('pbody').querySelectorAll('button').forEach(b => b.disabled = true); boo.userData.joy = 1; burst3(at, COLOUR[ROOM.id]);
  if (object === 'chains') snd.rattle(16); if (object === 'raven') snd.caw(); if (object === 'telescope') strike(1);
  const left = G.order.length - G.found.length;
  setTimeout(() => {
    if (G.round !== round) return; leave(!lock && !!left); if (lock) { say(ROOM.last, true); return openDoor(); }
    if (left) return say(`${pick(PRAISE)} ${left === 1 ? 'One number is' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six'][left]} numbers are`} still missing.`, true);
    say(`That’s every number! Now for the lock on the ${gate ? 'gate' : 'door'}.`, true); setTimeout(() => G.round === round && !G.focus && !G.over && focus('door'), TEST ? 0 : 1500);
  }, TEST ? 0 : 2100);
}
function openDoor() {
  const round = G.round; settle(0, ROOM.doorZ + 4.2);
  flyTo({ p: eye, yaw: 0, pitch: -.02 }, 1.8, () => { if (G.round !== round) return; G.opening = true; if (gate) { snd.rattle(30); snd.burst(2.6, 140, 1.6, 1, 90); } else snd.creak(); boo.userData.to.set(...ROOM.booDoor); say(ROOM.unlocked, true); });
}
function escape() {
  if (G.over) return; G.over = true; walkTo = null; const s = TIME - G.left, bonus = Math.max(0, Math.round(G.left)) * 2, round = G.round; G.used += s; document.body.classList.add('leaving');
  const path = ROOM.walkOut, go = i => { const [x, y, z, pitch, dur] = path[i], lastOne = G.room === last(); if (i === path.length - 1 && !lastOne) setTimeout(() => G.round === round && next(s, bonus), dur * 1000 - 900); flyTo({ p: new Vector3(x, y, z), yaw: 0, pitch }, dur, () => { if (G.round !== round) return; if (path[i + 1]) go(i + 1); else if (lastOne) finish(bonus); }); };
  go(0);
}
let tower = null;                    // the Pro room's puzzles, once the account service has sent them
const last = () => tower ? 2 : 1;
function next(s, bonus) { G.score += bonus; enter(G.room + 1, `${ROOM.name}: out in ${mmss(s)}. Time bonus +${bonus} points.`); }
function finish(bonus) {
  G.score += bonus; hud(); const n = G.night, more = n < nights(), s = store.get(), best = [...s.best], old = best[n] || 0; best[n] = Math.max(old, G.score); store.set({ best, open: Math.max(s.open, Math.min(n + 1, nights())) }); paintNights();
  $('etitle').textContent = more ? `You escaped night ${n}!` : 'You escaped the castle!'; $('time').textContent = mmss(G.used); $('total').textContent = G.score; $('used').textContent = G.hints; $('rec').textContent = old && G.score > old ? ' That is your new best score!' : '';
  $('more').textContent = more ? `But the castle isn’t finished with you. Night ${n + 1}: ${NIGHTS[n].name}. ${NIGHTS[n].text}` : tower ? 'You made it through every night. Boo is speechless!' : 'You made it through all three nights. Boo is speechless! The Dark Tower and three even harder nights will come later, with PlayAI Pro.';
  $('nextn').hidden = !more; $('nextn').textContent = `Start night ${n + 1}`; $('again').textContent = more ? `Play night ${n} again` : 'Play this night again'; $('again').classList.toggle('main', !more); document.body.classList.add('won'); snd.win();
}
function hint() {
  const P = puzzle(G.focus); if (!P || !G.hintsLeft) return; const n = P.hints.length; $('pmsg').textContent = 'Boo: ' + P.hints[Math.min(P.h, n - 1)]; P.h++; G.hintsLeft--; G.hints++; G.score = Math.max(0, G.score - PENALTY); hud(); $('hint').disabled = !G.hintsLeft || P.h >= n;
}

// ---- moving between rooms
function reset(room) {
  G.round = (G.round || 0) + 1; G.solved.clear(); G.focus = null; G.anim = G.nudge = null; G.open = 0; G.opening = false; G.over = false; const N = NIGHTS[G.night - 1]; G.hintsLeft = N.hints; G.flash = G.blink = G.lights = null; pushed = {}; G.roomHints = G.hints; G.roomUsed = G.used; G.left = TIME; G.roomScore = G.score; walkTo = fly = null; entry = null; keys.clear();
  choose(room, N.n); makeLock();
  const [x, z, yaw] = room.start; eye.set(x, 1.62, z); cam.p.set(x, 1.62, z + .5); cam.yaw = look.yaw = yaw; cam.pitch = look.pitch = -.02; cam.shift = cam.shiftX = 0; document.body.classList.remove('focus', 'leaving', 'late', 'won');
}
// picks which things hide a puzzle tonight, and a puzzle for each that this player has not had lately
function choose(room, n) {
  const level = Math.min(G.night, 4), seen = store.get().seen, own = PUZZLES[room.id] || {}, extra = tower?.nights?.[room.id] || [];
  const all = [...(room.pool || []), ...(room.pro ? tower?.puzzlePool || [] : [])].map(p => ({ level: 1, ...p })).concat(extra), key = p => `${room.id}/${p.object}/${p.name}`;
  const ready = o => { for (let l = level; l > 0; l--) { const c = [...(own[o]?.[l - 1] || []).map(f => ({ object: o, level: l, ...f() })), ...all.filter(p => p.object === o && p.level === l)]; if (c.length) { const fresh = c.filter(p => !seen.includes(key(p))); return pick(fresh.length ? fresh : c); } } };
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, things = Object.keys(room.views).filter(o => o !== 'door'), list = [...things.slice(0, 3), ...mix(things.slice(3))].slice(0, n);
  G.puzzles = {}; for (const o of list) { const p = ready(o); if (!p) continue; const P = G.puzzles[o] = { ...p, points: p.points ? p.points : 150 + 50 * p.level, h: 0 }; seen.push(key(P));
    if (P.kind === 'lights') P.list = Array.from({ length: P.n }, () => Math.floor(Math.random() * 3)); if (P.kind === 'blinks') P.answer = Array.from({ length: P.n }, () => 1 + Math.floor(Math.random() * 5)).join(''); }
  store.set({ seen: seen.slice(-90) });
  const digits = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]), signs = mix([...SIGNS]); G.order = Object.keys(G.puzzles).map((_, i) => ({ sign: signs[i], digit: digits[i] })); G.found = [];
}
// the lock on the door: all the numbers you found, in an order that gets harder to work out every night
function makeLock() {
  const o = G.order, d = o.map(f => f.digit).sort((a, b) => a - b), odd = d.filter(x => x % 2), even = d.filter(x => !(x % 2)), L = { name: gate ? 'The lock on the gate' : 'The lock on the door', object: 'door', points: 150 + 100 * G.night, h: 0 };
  L.show = o.map(f => `${f.sign} ${f.digit}`).join('   ');
  if (G.night === 1) { const q = [...o]; do q.sort(() => Math.random() - .5); while (q.every((f, i) => f === o[i])); L.ask = `A sign on the lock says: ${q.map(f => f.sign.toLowerCase()).join(', ')}. Enter your numbers in that order.`; L.answer = q.map(f => f.digit).join(''); L.hints = [`Start with the ${q[0].sign.toLowerCase()}. Its number is ${q[0].digit}.`, `Then comes the ${q[1].sign.toLowerCase()}, number ${q[1].digit}.`, `The code is ${L.answer}.`]; }
  else if (G.night === 2) { const up = Math.random() < .5; L.ask = up ? 'A sign on the lock says: “Climb the stairs, from the lowest number to the highest.”' : 'A sign on the lock says: “Go down to the cellar, from the highest number to the lowest.”'; L.answer = (up ? d : [...d].reverse()).join(''); L.hints = ['Forget the pictures. Only the numbers matter.', `The first number is ${L.answer[0]}.`, `The code is ${L.answer}.`]; }
  else if (G.night === 3) { const f = Math.random() < .5; L.ask = `A sign on the lock says: “${f ? 'Odd' : 'Even'} numbers first, going up. Then the ${f ? 'even' : 'odd'} numbers, going down.”`; L.answer = (f ? [...odd, ...even.reverse()] : [...even, ...odd.reverse()]).join(''); L.hints = ['Odd numbers are 1, 3, 5, 7 and 9. Even numbers are 2, 4, 6 and 8.', `The first number is ${L.answer[0]} and the last one is ${L.answer.at(-1)}.`, `The code is ${L.answer}.`]; }
  else { const k = G.night === 4 ? 1 : G.night === 5 ? 2 : 3, up = G.night !== 5, m = d.map(x => (x + k) % 10), a = m.filter(x => x % 2).sort((x, y) => x - y), b = m.filter(x => !(x % 2)).sort((x, y) => x - y); L.ask = `A sign on the lock says: “Add ${k} to every number and keep only the last digit. Then the ${up ? 'odd' : 'even'} ones going up, and the ${up ? 'even' : 'odd'} ones going down.”`; L.answer = (up ? [...a, ...b.reverse()] : [...b, ...a.reverse()]).join(''); L.hints = [`Add ${k} first: ${o.map(f => `${f.digit} becomes ${(f.digit + k) % 10}`).join(', ')}.`, `The first number is ${L.answer[0]} and the last one is ${L.answer.at(-1)}.`, `The code is ${L.answer}.`]; }
  G.lock = L; if (ROOM?.id === 'hall' && S) FL = [0, 1, 2].sort((a, b) => S.flames[a][0] - S.flames[b][0]);
}
async function enter(i, news = '') {
  const room = ROOMS[i]; G.on = false; $('fnews').textContent = news; $('fname').textContent = room.name; $('fintro').textContent = i === 0 && G.night > 1 ? NIGHTS[G.night - 1].text : room.intro; if (i === 0 && !news) $('fnews').textContent = `Night ${G.night}: ${NIGHTS[G.night - 1].name}`; $('fgo').hidden = true; document.body.classList.add('swap'); const wait = ms => TEST ? 0 : new Promise(r => setTimeout(r, ms));
  try {
    const [data] = await Promise.all([load(room), wait(news || G.night > 1 ? 4200 : 1900)]);
    G.room = i; build(room, data); reset(room); resize(); renderer.compile(scene, camera); update(0); renderer.render(scene, camera); hud(); snd.room(); G.on = true; document.body.classList.remove('swap'); flyTo({ p: eye, yaw: room.start[2], pitch: 0 }, 1.8); say(G.night > 2 ? '{n} things in here hide a number. Tonight they only sparkle when you walk up close.' : room.hello, true);
    if (i < last()) setTimeout(() => load(ROOMS[i + 1]).catch(() => {}), TEST ? 1e8 : 6000);          // have the next room ready
  } catch (e) { console.error(e); $('fintro').textContent = 'The room could not load. Check your connection.'; $('fgo').hidden = false; $('fgo').onclick = () => enter(i, news); }
}
function late() { if (G.over) return; G.over = true; G.round++; leave(false); document.body.classList.add('late'); snd.bad(); }
$('retry').onclick = () => { G.score = G.roomScore; G.hints = G.roomHints; G.used = G.roomUsed; enter(G.room); };

const ray = new Raycaster(), hit3 = new Vector3();
function tapAt(cx, cy) {
  if (!G.on || G.over || fly) return; const r = $('view').getBoundingClientRect(); ray.setFromCamera(new Vector2((cx - r.left) / r.width * 2 - 1, 1 - (cy - r.top) / r.height * 2), camera);
  if (G.focus === 'candles' && G.lights && !G.solved.has('candles')) { let b = [70]; FL.forEach((f, i) => { const v = Y(...S.flames[f]).add(new Vector3(0, -.08, 0)).project(camera), d = Math.hypot((v.x + 1) / 2 * r.width + r.left - cx, (1 - v.y) / 2 * r.height + r.top - cy); if (d < b[0]) b = [d, i]; }); if (b.length > 1) tapLight(b[1]); return; }
  if (G.focus && puzzle(G.focus).tap && !G.solved.has(G.focus)) { let best = null; for (const k in books) { const [x, y, z] = S.books[k], c = Y(x, y, z), b = new Box3(new Vector3(c.x - .055, c.y - .2, c.z - .25), new Vector3(c.x + .055, c.y + .2, c.z + .03)); if (ray.ray.intersectBox(b, hit3)) { const d = hit3.distanceTo(cam.p); if (!best || d < best.d) best = { k, d }; } }
    if (best) {
      const want = [].concat(puzzle(G.focus).tap), n = G.step || 0; if (want.slice(0, n).includes(best.k)) return;
      if (best.k === want[n]) { G.step = n + 1; pushed[best.k] = 1; snd.burst(.18, 260, 1.1, 1.5, 120); if (G.step === want.length) solve(G.focus); else $('pmsg').textContent = `${best.k[0].toUpperCase() + best.k.slice(1)}. ${G.step} of ${want.length}`; }
      else { G.nudge = { k: best.k, t: 0 }; if (want.length > 1) { pushed = {}; G.step = 0; } slip(want.length > 1 ? `Not the ${best.k} one. The books slide back.` : `The ${best.k} book won’t move. Say the rainbow colours in order.`); }
    } return; }
  if (G.focus) return;
  let near = null; for (const [k, a, c] of ROOM.hot) if (ray.ray.intersectBox(new Box3(new Vector3(...a), new Vector3(...c)), hit3)) { const d = hit3.distanceTo(cam.p); if (!near || d < near.d) near = { k, d }; }
  const o = ray.ray.origin, d = ray.ray.direction, t = d.y < -.02 ? -o.y / d.y : 1e9;
  if (near && near.d < t + .05) { const k = near.k, n = G.order.length - G.found.length; if (k === 'door') { if (G.opening) escape(); else if (!n) focus('door'); else { if (gate) snd.rattle(6); else snd.burst(.25, 120, 1.6, 1, 70); say(`${ROOM.locked} You need ${n} more number${n === 1 ? '' : 's'} for the lock.`); } } else if (G.puzzles[k]) focus(k); else say(ROOM.flavour[k]); }
  else if (t < 14) { walkTo = new Vector3(o.x + d.x * t, 1.62, o.z + d.z * t); if (ROOM.radius) { const q = Math.hypot(walkTo.x, walkTo.z), m = ROOM.radius - .05; if (q > m) { walkTo.x *= m / q; walkTo.z *= m / q; } } else { walkTo.x = clamp(walkTo.x, .05 - ROOM.bounds[0], ROOM.bounds[0] - .05); walkTo.z = clamp(walkTo.z, ROOM.doorZ + .15, ROOM.bounds[1] - .15); } mark.position.set(walkTo.x, .035, walkTo.z); mark.material.uniforms.k.value = 1; }
}
const mark = new Mesh(new PlaneGeometry(.5, .5), fx(PLAIN, `varying vec2 vUv; uniform float k; void main(){ float d=length(vUv-.5)*2.; float r=smoothstep(.12,.0,abs(d-.55-.3*(1.-k))); gl_FragColor=vec4(vec3(.6,.75,1.)*r*k*.7,1.);${END}}`, { k: { value: 0 } })); mark.rotation.x = -Math.PI / 2; mark.renderOrder = 3; scene.add(mark);

// input
const keys = new Set(); let drag = null;
const v = $('view');
v.addEventListener('pointerdown', e => { if (drag) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, m: 0 }; v.setPointerCapture(e.pointerId); });
v.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.m += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY; if (drag.m > 8 && G.on && !fly && !G.focus) { const k = MathUtils.degToRad(camera.fov) / innerHeight * 1.25; look.yaw += dx * k; look.pitch = clamp(look.pitch + dy * k, -1.1, 1.1); } });
v.addEventListener('pointerup', e => { if (drag && e.pointerId === drag.id) { if (drag.m <= 8) tapAt(e.clientX, e.clientY); drag = null; } }); v.addEventListener('pointercancel', () => drag = null);
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if (k === 'escape') return leave(); if (G.focus) { if (entry && !(k === 'enter' && document.activeElement?.tagName === 'BUTTON') && entry.key(k)) e.preventDefault(); return; } if (/^(arrow.*|[wasd])$/.test(k) && G.on) { keys.add(k); walkTo = null; e.preventDefault(); } });
addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => keys.clear());
$('back').onclick = () => leave(); $('hint').onclick = hint; $('mute').onclick = () => { snd.on = !snd.on; if (snd.out) snd.out.gain.value = snd.on ? .8 : 0; $('mute').textContent = snd.on ? 'Sound on' : 'Sound off'; };
document.addEventListener('visibilitychange', () => { if (snd.c) document.hidden ? snd.c.suspend() : snd.c.resume(); });
const play = n => { G.night = n; G.score = G.hints = G.used = 0; enter(0); };
$('again').onclick = () => play(G.night); $('nextn').onclick = () => play(G.night + 1); $('mback').onclick = () => { document.body.classList.remove('playing', 'won', 'late'); G.on = false; G.round++; paintNights(); };
let chosen = 1;
function paintNights() {
  const s = store.get(), top = Math.min(s.open, nights()); if (chosen > top) chosen = top; const box = $('nights'); box.innerHTML = '';
  for (let n = 1; n <= nights(); n++) { const b = document.createElement('button'), t = document.createElement('b'), m = document.createElement('small'); t.textContent = `Night ${n}`; m.textContent = n > top ? 'Locked' : s.best[n] ? `Best ${s.best[n]}` : NIGHTS[n - 1].name.replace('The ', ''); b.append(t, m); b.disabled = n > top; b.className = n === chosen ? 'on' : ''; b.setAttribute('aria-pressed', n === chosen); b.onclick = () => { chosen = n; paintNights(); }; box.appendChild(b); }
}
const begin = i => { snd.init(); const n = chosen; document.body.classList.add('playing'); if (i || n > 1 || ROOM.id !== 'hall') { G.night = n; G.score = G.hints = G.used = 0; return enter(i); } G.night = n; G.score = G.hints = G.used = 0; reset(ROOM); hud(); snd.room(); G.on = true; flyTo({ p: eye, yaw: .04, pitch: 0 }, 2.2); say(ROOM.hello, true); setTimeout(() => load(ROOMS[1]).catch(() => {}), TEST ? 1e8 : 6000); };
$('share').onclick = async () => {
  const text = `👻 I escaped night ${G.night} in the Haunted Castle in 3D with ${G.score} points in ${mmss(G.used)}! Can you beat me? 🏰`, url = 'https://www.playai.live/games/haunted-castle-3d.html';
  try { if (navigator.share) await navigator.share({ title: 'Haunted Castle in 3D', text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); $('share').textContent = 'Copied!'; setTimeout(() => $('share').textContent = 'Share my score', 2000); } } catch {}
};
document.body.classList.toggle('allrooms', location.search.includes('rooms'));      // ?rooms shows a button for every room, for testing
$('go').onclick = () => begin(0); document.querySelectorAll('[data-room]').forEach(b => b.onclick = () => begin(+b.dataset.room));

function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(quality); renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 74 : 60; camera.updateProjectionMatrix(); for (const p of [dust, motes, sparks]) if (p) p.material.uniforms.px.value = h * quality; if (G.focus && !fly) { const f = viewFor(G.focus); cam.p.copy(f.p); cam.yaw = f.yaw; cam.pitch = f.pitch; cam.shift = f.shift; cam.shiftX = f.shiftX; } }
addEventListener('resize', resize);

// ---------------------------------------------------------------- frame
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let stepAcc = 0, bob = 0, frames = 0, slow = 0; const n1 = (t, s) => { const i = Math.floor(t), f = ease(t - i), h = k => { const x = Math.sin((k + s) * 127.1) * 43758.5453; return x - Math.floor(x); }; return lerp(h(i), h(i + 1), f); };
const near1 = (a, b, k) => a + (b - a) * k;
function update(dt, real = dt) {
  const t = U.time.value += dt, C = ROOM.colours, set = (u, c, k) => u.value.setRGB(c[0], c[1], c[2]).multiplyScalar(c[3] * k);
  let boltK = 1, bookK = 1;
  if (storm) {
    storm.next -= dt; if (storm.next < 0 && G.on) { strike(.5 + Math.random() * .5); storm.next = 7 + Math.random() * 9; }
    if (storm.age !== undefined) { storm.age += dt; const a = storm.age; storm.flash.value = storm.kick * (calm ? .3 * Math.exp(-a * 2) : Math.exp(-a * 9) * .7 + (a > .16 ? Math.exp(-(a - .16) * 4.2) : 0)); }
    if (G.opening) storm.dawn.value = Math.min(1, storm.dawn.value + dt / 6); boltK = (.8 + 2.4 * storm.flash.value) * lerp(1, .55, storm.dawn.value); if (snd.rain) snd.rain.gain.value = .16 * (1 - storm.dawn.value);
    bookK = .75 + .25 * n1(t * 1.1, 8) + .15 * n1(t * 3, 6); if (G.solved.has('spellbook')) bookK *= 1.7; motes.material.uniforms.k.value = near1(motes.material.uniforms.k.value, G.solved.has('spellbook') ? 1 : G.focus === 'spellbook' ? .35 : 0, .03);
  }
  const Nt = NIGHTS[G.night - 1], mood = (c, k, m = [1, 1, 1]) => [c[0] * m[0], c[1] * m[1], c[2] * m[2], c[3] * k]; U.night.value.setRGB(...Nt.sky); watchers(dt);
  const fl = .90 + .16 * n1(t * 7, 1) + .06 * n1(t * 17, 2), ff = .74 + .30 * n1(t * 5, 3) + .16 * n1(t * 13, 4);
  set(U.cR, mood(C.R, Nt.R), fl); set(U.cB, mood(C.B, lerp(1, Nt.R, .6)), storm ? bookK : ff); set(U.cG, mood(C.G, Nt.G, Nt.tint), storm ? boltK : .95 + .1 * n1(t * .2, 5));
  if (snd.c && G.on) { if (S.fire && Math.random() < dt * 5) snd.burst(.02 + Math.random() * .04, 1200 + Math.random() * 2600, .25 * Math.random(), 2); if (gate && Math.random() < dt * .35) snd.drip(); }
  mark.material.uniforms.k.value *= Math.exp(-dt * 3); if (sparks) sparks.material.uniforms.age.value += dt;
  if (G.on && !G.over && !G.opening) { const a = Math.ceil(G.left); G.left -= real; if (Math.ceil(G.left) !== a) { hud(); if (G.left <= 0) late(); else if (G.left < 11) snd.tone(880, 0, .08, .05); } }
  if (fly) { fly.t += dt / fly.dur; const k = ease(Math.min(fly.t, 1)); cam.p.lerpVectors(fly.a.p, fly.b.p, k); cam.yaw = lerp(fly.a.yaw, fly.b.yaw, k); cam.pitch = lerp(fly.a.pitch, fly.b.pitch, k); cam.shift = lerp(fly.a.shift, fly.b.shift, k); cam.shiftX = lerp(fly.a.shiftX, fly.b.shiftX, k); if (fly.t >= 1) { const f = fly; fly = null; look.yaw = cam.yaw; look.pitch = cam.pitch; f.then && f.then(); } }
  else if (G.on && !G.focus && !G.over) {
    let mx = 0, mz = 0; if (keys.size) { const f = (keys.has('w') || keys.has('arrowup')) - (keys.has('s') || keys.has('arrowdown')), s = keys.has('d') - keys.has('a'); look.yaw += (keys.has('arrowleft') - keys.has('arrowright')) * dt * 1.7; mx = -Math.sin(look.yaw) * f + Math.cos(look.yaw) * s; mz = -Math.cos(look.yaw) * f - Math.sin(look.yaw) * s; }
    else if (walkTo) { mx = walkTo.x - eye.x; mz = walkTo.z - eye.z; if (Math.hypot(mx, mz) < .06) { walkTo = null; mx = mz = 0; } }
    const l = Math.hypot(mx, mz); if (l > 1e-3) { const s = Math.min(1.9 * dt, walkTo ? l : 9) / l, ox = eye.x, oz = eye.z; if (free(eye.x + mx * s, eye.z)) eye.x += mx * s; if (free(eye.x, eye.z + mz * s)) eye.z += mz * s; const m = Math.hypot(eye.x - ox, eye.z - oz); if (walkTo && m < .15 * dt) walkTo = null; stepAcc += m; bob += m; if (stepAcc > .72) { stepAcc = 0; snd.step(); } }
    if (eye.z < ROOM.out) escape();
    cam.p.x = eye.x; cam.p.z = eye.z; cam.p.y = lerp(cam.p.y, eye.y + Math.sin(bob * 8.7) * .016, Math.min(1, dt * 14)); const a = 1 - Math.exp(-dt * 18); cam.yaw += (look.yaw - cam.yaw) * a; cam.pitch += (look.pitch - cam.pitch) * a;
  }
  G.lamp = lerp(G.lamp ?? .12, ROOM.views[G.focus]?.lamp ?? .14, 1 - Math.exp(-dt * 2.5)); U.lamp.value.set(cam.p.x + Math.cos(cam.yaw) * .35, cam.p.y + .3, cam.p.z - Math.sin(cam.yaw) * .35, G.lamp * (.92 + .1 * n1(t * 6, 9)));
  const idle = G.on ? .004 : .03; camera.position.copy(cam.p); camera.rotation.set(cam.pitch + Math.sin(t * .5) * idle * .4, cam.yaw + Math.sin(t * .31) * idle, 0, 'YXZ');
  if (cam.shift + cam.shiftX > .001) camera.setViewOffset(innerWidth, innerHeight, cam.shiftX * innerWidth, cam.shift * innerHeight, innerWidth, innerHeight); else if (camera.view) camera.clearViewOffset();
  if (fireMesh?.userData.face) fireMesh.rotation.y = Math.atan2(cam.p.x - fireMesh.position.x, cam.p.z - fireMesh.position.z);
  if (G.opening && G.open < 1) { G.open = Math.min(1, G.open + dt / 2.8); const k = ease(G.open); if (gate) gate.position.y = 2.1 * k; else { doors.L.rotation.y = 1.75 * k; doors.R.rotation.y = -1.75 * k; } spill.material.uniforms.k.value = k * (gate ? .35 : storm ? .30 : 1); }
  for (const m of twinkles) { const { k, i } = m.userData, w = G.on && !G.over && !G.focus && !G.solved.has(k) && (k === 'door' ? G.order.length > 0 && G.found.length === G.order.length : !!G.puzzles[k]), d = m.position.distanceTo(cam.p), far = G.night > 2 && k !== 'door' ? clamp(3.1 - d, 0, 1) : 1; const v = m.material.uniforms.k; v.value = near1(v.value, w ? far * (.35 + .65 * Math.pow(.5 + .5 * Math.sin(t * 1.9 + i * 1.7), 3)) : 0, 1 - Math.exp(-dt * 5)); m.visible = v.value > .01; m.quaternion.copy(camera.quaternion); m.rotateZ(Math.sin(t * .5 + i) * .3); m.scale.setScalar(clamp(d * .32, .55, 1.4)); }
  if (eyes) { const d = Math.hypot(cam.p.x - 2.1, cam.p.z + 3.7), k = eyes.userData.k; k.value = G.lid !== null && G.lid !== undefined ? near1(k.value, G.lid * 2.6, .5) : near1(k.value, G.solved.has('skeleton') ? 1 : G.focus === 'skeleton' ? .8 : clamp(1.9 - d * .7, 0, .35), 1 - Math.exp(-dt * 2)); eyes.children.forEach(m => m.quaternion.copy(camera.quaternion)); }
  if (head) {                                    // the raven watches you, in quick bird-like turns
    const h = head.userData; h.wait = (h.wait ?? 0) - dt; if (h.wait < 0) { h.wait = .7 + Math.random() * 2.2; const to = Math.atan2(cam.p.x - head.position.x, cam.p.z - head.position.z) + 1.012; h.yaw = clamp(Math.atan2(Math.sin(to), Math.cos(to)) + (Math.random() - .5) * .9, -1.2, 1.2); h.roll = (Math.random() - .5) * .5; }
    const k = 1 - Math.exp(-dt * 16); head.rotation.y = near1(head.rotation.y, h.yaw, k); head.rotation.z = near1(head.rotation.z, h.roll, k);
  }
  if (G.anim) {
    const A = G.anim; A.t += dt; const k = ease(clamp(A.t / 1.0, 0, 1)), pulse = Math.sin(Math.min(A.t / 1.6, 1) * Math.PI), glow = (m, r, g, b) => m && m.material.uniforms.glow.value.setRGB(r, g, b);
    if (A.tap) for (const c of [].concat(A.tap)) books[c].children.forEach(m => glow(m, .9 * k, .6 * k, .1 * k));
    if (A.p === 'candles') { const a = flames.geometry.attributes.is; for (let i = 0; i < 3; i++) a.setY(i, Math.max(k, a.getY(i))); a.needsUpdate = true; }
    if (A.p === 'portrait') glow(parts.canvas, 1.1 * k, .5 * k, .3 * k); if (A.p === 'chest') glow(parts.brass, .30 * pulse, .20 * pulse, .06 * pulse); if (A.p === 'spellbook') glow(parts.page, .5 * k, .3 * k, .9 * k);
    if (A.t > 1.7) G.anim = null;
  }
  for (const c in books) { const b = books[c], to = pushed[c] ? .11 : 0; if (Math.abs(b.position.z - to) > 1e-4) b.position.z = near1(b.position.z, to, 1 - Math.exp(-dt * 9)); }
  if (G.nudge) { const q = G.nudge; q.t += dt; books[q.k].position.x = Math.sin(q.t * 45) * .006 * Math.exp(-q.t * 7); if (q.t > .7) { books[q.k].position.x = 0; G.nudge = null; } }
  const b = boo, u = b.userData; u.at ||= u.to.clone(); u.at.lerp(u.to, 1 - Math.exp(-dt * 1.6)); u.joy = Math.max(0, u.joy - dt * .45); b.position.copy(u.at); b.position.y += Math.sin(t * 1.5) * .06 + Math.sin(u.joy * 9) * .12 * u.joy; b.rotation.y = Math.atan2(camera.position.x - b.position.x, camera.position.z - b.position.z) + Math.sin(t * .6) * .16 + ease(u.joy) * Math.PI * 2; b.material.uniforms.happy.value = lerp(b.material.uniforms.happy.value, u.joy > .05 ? 1 : .35, .08); u.halo.quaternion.copy(b.quaternion).invert().multiply(camera.quaternion);
}
let past = 0;
function frame(now) {
  requestAnimationFrame(frame); const raw = (now - past) / 1000; past = now; if (raw > .5 || document.body.classList.contains('swap')) return; const dt = Math.min(raw, .05);
  update(dt, raw); renderer.render(scene, camera);
  if (++frames > 40) { slow = lerp(slow, raw, .05); if (frames % 45 === 0 && slow > .0235 && quality > .8) { quality = Math.max(.8, quality * .82); slow = .016; resize(); } }   // keep it smooth on weaker phones
}
(async () => {
  try {
    const pro = Promise.resolve(window.PlayAI?.item(ROOMS[2].pro)).catch(() => null).then(t => { tower = t || null; document.body.classList.toggle('pro', !!t); chosen = Math.min(store.get().open, nights()); paintNights(); });
    build(ROOMS[0], await load(ROOMS[0])); await pro; reset(ROOMS[0]); resize(); renderer.compile(scene, camera);
    document.body.classList.add('ready'); hud();
    if (TEST || LIVE) window.hall = { G, U, cam, eye, look, camera, renderer, get scene() { return scene; }, ROOMS, get ROOM() { return ROOM; }, get books() { return books; }, get parts() { return parts; }, get headG() { return head; }, get storm() { return storm; }, get fly() { return fly; }, update, focus, solve, leave, viewFor, tapAt, free, candle: i => Y(...S.flames[FL[i]]).toArray(), enter, begin, strike, finish, draw() { renderer.render(scene, camera); }, set(p, yaw, pitch) { cam.p.set(...p); cam.yaw = look.yaw = yaw; cam.pitch = look.pitch = pitch; cam.shift = cam.shiftX = 0; eye.copy(cam.p); fly = null; update(0); } };
    if (!TEST) requestAnimationFrame(t => { past = t; requestAnimationFrame(frame); });
  } catch (e) { console.error(e); $('load').textContent = 'The castle could not load. Check your connection and reload the page.'; }
})();
