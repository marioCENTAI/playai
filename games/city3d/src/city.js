// builds the streets out of the three Coin Dash street models, plus crossings, the yard, the sky and the rain
import { Mesh, Group, InstancedMesh, InstancedBufferGeometry, InstancedBufferAttribute, BufferGeometry, BufferAttribute, PlaneGeometry, CylinderGeometry, ShaderMaterial, DataTexture, FloatType, RGBAFormat, NearestFilter, Vector3, Matrix4, Sphere, AdditiveBlending, BackSide, DoubleSide, DynamicDrawUsage, CanvasTexture, SRGBColorSpace } from 'three';
import { U, T, NOISE, phone, root, surface, sceneryParts, wetMeshes, dryOnly, clamp } from './engine.js';
import { X, Z, HN, ROAD, WALL, YARD, BACK, CH, nodes, segs, pieces, closers, hangs, masts, lamps, lampGrid, widen, inYard } from './map.js';
export const LOOK = {
  road: { c: 'road_c', n: 'road_n', m: 'road_m', wet: 1, b: .8, mend: 1 }, pave: { c: 'pave_c', n: 'pave_n', m: 'road_m', wet: .8 }, paint: { wet: .8, m: 'road_m', up: 1 },
  brick: { c: 'brick_c', n: 'brick_n', b: 1.2 }, brickw: { c: 'brickw_c', n: 'brickw_n', b: 1.1 }, conc: { c: 'conc_c', n: 'conc_n' }, plast: { c: 'plast_c', n: 'plast_n', b: 1.4 }, metal: { r: .32, g: 1.2 }, fab: { r: .8, two: 1, g: 1.15 }, leaf: { r: .5, two: 1, g: 1.6 },
  glow: { em: 1, g: 5, two: 1 }, win: { c: 'win_c', em: 1, g: .95 }, shop: { c: 'shop_c', em: 1, g: 1.35 }, sign: { c: 'sign_c', em: 1, g: 2.6 },
};
const add = (o, order = 0, to = root) => { o.renderOrder = order; to.add(o); return o; };
export const VSP = `varying vec2 vUv; varying vec3 vP; uniform float mir; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vP.y *= mir; gl_Position = projectionMatrix*viewMatrix*w; }`;
export const glass = (vs, fs, o = {}) => new ShaderMaterial({ vertexShader: vs, fragmentShader: NOISE + fs, transparent: true, depthWrite: false, blending: AdditiveBlending, ...o, uniforms: { ...U, ...(o.uniforms || {}) } });

// ---- a small helper that collects flat polygons and boxes, lit by the street lamps while the game runs
class Soup {
  constructor(tile) { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; this.tile = tile; }
  poly(P, n, c = [1, 1, 1], uv) { const b = this.p.length / 3; for (const q of P) { this.p.push(...q); this.n.push(...n); this.c.push(...c.map(v => v / 1.6)); const t = this.tile; this.u.push(...(uv ? uv(q) : Math.abs(n[1]) > .5 ? [q[0] / t, q[2] / t] : [(q[0] * Math.abs(n[2]) + q[2] * Math.abs(n[0])) / t, q[1] / t])); }
    const a = P[0], d = P[1], e = P[2], cr = [(d[1] - a[1]) * (e[2] - a[2]) - (d[2] - a[2]) * (e[1] - a[1]), (d[2] - a[2]) * (e[0] - a[0]) - (d[0] - a[0]) * (e[2] - a[2]), (d[0] - a[0]) * (e[1] - a[1]) - (d[1] - a[1]) * (e[0] - a[0])], ok = cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] > 0;
    for (let k = 1; k + 1 < P.length; k++) ok ? this.i.push(b, b + k, b + k + 1) : this.i.push(b, b + k + 1, b + k); }
  flat(x0, x1, z0, z1, y, c) { this.poly([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], [0, 1, 0], c); }
  box(x0, x1, y0, y1, z0, z1, c) { this.poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], c); this.poly([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1], c); this.poly([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], c); this.poly([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], [1, 0, 0], c); this.flat(x0, x1, z0, z1, y1, c); }
  mesh(look) { const g = new BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new BufferAttribute(new Float32Array(a), k)); f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.u, 2); f('uvl', new Array(this.p.length / 3 * 2).fill(0), 2); f('tint', this.c, 3); g.setIndex(this.i); g.computeBoundingSphere(); const m = new Mesh(g, surface({ lo: [0, 0], sz: [1, 1] }, { ...LOOK[look], lit: 1 }, null)); if (LOOK[look].wet) wetMeshes.add(m); return m; }
}
const YEL = [1.15, .72, .10], WHI = [1.05, 1.03, .98];

const blocks = [];                                                   // everything that can be switched off when it is round the corner
export function buildCity(files) {
  const lg = lampGrid(), lt = new DataTexture(lg.d, lg.w, lg.h, RGBAFormat, FloatType); lt.minFilter = lt.magFilter = NearestFilter; lt.needsUpdate = true; U.lampT.value = lt; U.lampO.value.set(lg.ox, lg.oz);
  // the three street models, made wider, and cut into "whole", "one side is open" and "closes a crossing"
  const sets = ['street0', 'street1', 'street2'].map((n, k) => sceneryParts(files[k], T[n + '_lm'], LOOK, 12).map(s => {
    const p = s.geo.attributes.position.array, was = Float32Array.from(p), ix = s.geo.index.array; for (let i = 0; i < p.length; i += 3) p[i] = widen(p[i]); s.geo.computeBoundingSphere(); const cuts = {};
    const cut = (name, keep) => cuts[name] ||= (() => { const out = []; for (let i = 0; i < ix.length; i += 3) { const v = [ix[i], ix[i + 1], ix[i + 2]]; if (keep(v.map(a => was[a * 3]), v.map(a => was[a * 3 + 1]), v.map(a => was[a * 3 + 2]))) out.push(...v); } if (!out.length) return null; const g = new BufferGeometry(); for (const a in s.geo.attributes) g.setAttribute(a, s.geo.attributes[a]); g.setIndex(new BufferAttribute(new Uint32Array(out), 1)); g.boundingSphere = s.geo.boundingSphere; return g; })();
    if (s.name === 'road') { const u = s.mat.uniforms.uvx.value; u.x = -ROAD / 6; u.z = ROAD / 3; }
    const ground = ['road', 'pave'].includes(s.name), lines = (x) => s.name !== 'paint' || Math.max(...x.map(Math.abs)) > 3.5 && Math.min(...x.map(Math.abs)) > 3.4;
    s.get = { whole: () => s.name === 'paint' ? cut('whole', lines) : s.geo,
      open: d => cut('open' + d, (x, y) => { if (!lines(x)) return false; if (ground) return true; const m = Math.max(...x.map(v => v * d)); if (m <= 0) return true; if (Math.min(...x.map(v => v * d)) < 0 && Math.max(...y) > 3) return false; return s.name !== 'leaf' && s.name !== 'glow' ? m < 5.4 || m < 7.15 && Math.max(...y) < .3 : m < 5.6; }),
      close: d => cut('close' + d, (x, y, z) => { if (s.name === 'road' || s.name === 'paint') return false; const lo = Math.min(...x.map(v => v * d)), hi = Math.max(...x.map(v => v * d)); if (hi < 4.1 && !(hi > 3 && Math.max(...y) > 5.2 && Math.max(...y) < 5.95) || lo < 2.9) return false; if (s.name === 'pave') return true; return lo >= 7.15 || Math.min(...z) > -34.4 && Math.max(...z) < -13.6; }) };
    return s; }));
  const place = (p, how, dir, info) => { const g = new Group(); g.position.set(p.x, 0, p.z); g.rotation.y = p.r; for (const s of sets[p.kind]) { const geo = s.get[how](dir); if (!geo) continue; const m = new Mesh(geo, s.mat); g.add(m); if (s.wet) wetMeshes.add(m); } add(g); blocks.push({ g, ...info }); };
  for (const p of pieces) place(p, p.open ? 'open' : 'whole', p.open, { seg: p.seg, a: p.seg.ax === 'x' ? p.x + CH / 2 : p.z - CH / 2 });
  for (const c of closers) place(c, 'close', c.side, { node: c.node });

  // crossings, corners, road markings
  const S = { road: new Soup(6), pave: new Soup(12), conc: new Soup(4), paint: new Soup(1) }, R = ROAD, H = HN;
  const byNode = nodes.map(() => null);
  nodes.forEach((n, k) => {
    const o = { road: new Soup(6), pave: new Soup(12), conc: new Soup(4), paint: new Soup(1) }, { x, z } = n, arm = { e: n.i < X.length - 1, w: n.i > 0, s: n.j < Z.length - 1, n: n.j > 0 };
    o.road.flat(x - H, x + H, z - H, z + H, 0, [1, 1, 1]);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {            // rounded pavement corners
      const r = H - R - .1, cx = R + r, P = [[H, R], [cx, R]], arc = []; for (let q = 0; q <= 8; q++) { const a = Math.PI / 2 * q / 8; arc.push([cx - Math.sin(a) * r, cx - Math.cos(a) * r]); } P.push(...arc.slice(1), [R, H], [H, H]);
      const w = ([a, b], y) => [x + a * sx, y, z + b * sz]; for (let q = 1; q + 1 < P.length; q++) o.pave.poly([w([H, H], .15), w(P[q - 1 + 0], .15), w(P[q], .15)], [0, 1, 0]); o.pave.poly([w([H, H], .15), w(P.at(-3), .15), w(P.at(-2), .15)], [0, 1, 0]);
      const E = P.slice(0, -1); for (let q = 0; q + 1 < E.length; q++) { const a = E[q], b = E[q + 1], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = dz / l, nz = -dx / l; o.conc.poly([w(a, 0), w(b, 0), w(b, .16), w(a, .16)], [nx * sx * (nx * -1 + nz * -1 > 0 ? 1 : -1), 0, nz * sz * (nx * -1 + nz * -1 > 0 ? 1 : -1)]); const i = .28, a2 = [a[0] + Math.max(0, (H - a[0]) / (H - R)) * i, a[1] + Math.max(0, (H - a[1]) / (H - R)) * i], b2 = [b[0] + Math.max(0, (H - b[0]) / (H - R)) * i, b[1] + Math.max(0, (H - b[1]) / (H - R)) * i]; o.conc.poly([w(a, .162), w(b, .162), w(b2, .162), w(a2, .162)], [0, 1, 0]); }
      const px = x + sx * 10.3, pz = z + sz * 10.3, h = 19 + ((k * 7 + sx + sz * 2) % 3 + 3) % 3 * 1.4; if (!inYard(px, pz)) { o.conc.box(px - .42, px + .42, 0, h, pz - .42, pz + .42, [.62, .58, .60]); for (const y of [3.5, 4.6, 8.6, 12.6, h]) o.conc.box(px - .52, px + .52, y - .12, y + .12, pz - .52, pz + .52, [.7, .66, .66]); o.conc.box(px - .55, px + .55, 0, .9, pz - .55, pz + .55, [.45, .43, .46]); }
    }
    for (const [d, dx, dz] of [['e', 1, 0], ['w', -1, 0], ['s', 0, 1], ['n', 0, -1]]) {
      if (!arm[d]) { const a = R, b = WALL + BACK - .2; const q = dx ? [x + (dx > 0 ? a : -b), x + (dx > 0 ? b : -a), z - R - .2, z + R + .2] : [x - R - .2, x + R + .2, z + (dz > 0 ? a : -b), z + (dz > 0 ? b : -a)]; o.pave.flat(...q, .149); const e = dx ? x + dx * R : z + dz * R; if (dx) { o.conc.box(Math.min(e, e + dx * .28), Math.max(e, e + dx * .28), 0, .16, z - H, z + H); } else o.conc.box(x - H, x + H, 0, .16, Math.min(e, e + dz * .28), Math.max(e, e + dz * .28)); continue; }
      for (let q = -5; q <= 5; q++) { const c = q * 1.16, a = 7.5, b = 9.9; dx ? o.paint.flat(Math.min(x + dx * a, x + dx * b), Math.max(x + dx * a, x + dx * b), z + c - .3, z + c + .3, .012, WHI) : o.paint.flat(x + c - .3, x + c + .3, Math.min(z + dz * a, z + dz * b), Math.max(z + dz * a, z + dz * b), .012, WHI); }
    }
    const g = new Group(); for (const s in o) if (o[s].i.length) g.add(o[s].mesh(s)); add(g); byNode[k] = g; blocks.push({ g, node: k });
  });
  for (const s of segs) { const o = new Soup(1), a0 = s.a0 + HN + .6, a1 = s.a1 - HN - .6, bar = (a, b, c, w, col) => s.ax === 'x' ? o.flat(a, b, s.c + c - w, s.c + c + w, .012, col) : o.flat(s.c + c - w, s.c + c + w, a, b, .012, col); for (const c of [-.16, .16]) bar(a0, a1, c, .065, YEL); for (const q of [-1, 1]) { const e = q > 0 ? a1 - .45 : a0; s.ax === 'x' ? o.flat(e, e + .45, s.c - q * 6.4, s.c - q * .5, .012, WHI) : o.flat(s.c + q * .5, s.c + q * 6.4, e, e + .45, .012, WHI); } const m = o.mesh('paint'); add(m); blocks.push({ g: m, seg: s, a: (s.a0 + s.a1) / 2, line: 1 }); }
  // the yard: concrete slabs with a wide painted track
  { const g = new Group(), c = new Soup(5), p = new Soup(1), y = YARD, e = 10.2; const nx = 12, nz = 6; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x0 = y.x0 + e + (y.x1 - y.x0 - 2 * e) * i / nx, x1 = y.x0 + e + (y.x1 - y.x0 - 2 * e) * (i + 1) / nx, z0 = y.z0 + e + (y.z1 - y.z0 - 2 * e) * j / nz, z1 = y.z0 + e + (y.z1 - y.z0 - 2 * e) * (j + 1) / nz, k = .55 + ((i * 37 + j * 91) % 17) / 17 * .18; c.flat(x0 + .03, x1 - .03, z0 + .03, z1 - .03, .15, [k, k, k * 1.03]); } c.flat(y.x0 + e, y.x1 - e, y.z0 + e, y.z1 - e, .142, [.12, .12, .13]);
    const mx = (y.x0 + y.x1) / 2, mz = (y.z0 + y.z1) / 2, ring = (rx, rz, w, col) => { const n = 56; for (let k = 0; k < n; k++) if (k % 2 === 0) { const f = (a, r) => [mx + Math.cos(a) * (rx + r), .165, mz + Math.sin(a) * (rz + r)], a = k / n * 6.2832, b = (k + 1) / n * 6.2832; p.poly([f(a, -w), f(b, -w), f(b, w), f(a, w)], [0, 1, 0], col); } }; ring(41, 18, .12, WHI); ring(30, 9.5, .12, YEL);
    const m = c.mesh('conc'); m.material.defines.WET = 1; m.material.uniforms.mmap.value = T.road_m; m.material.uniforms.wetK.value = .75; wetMeshes.add(m); g.add(m, p.mesh('paint')); add(g); blocks.push({ g, yard: 1 }); }
  sky(); rain(); lampGlow();
}
// ---- what can be seen from here: this street, the streets that cross it, and across the yard
export function cull(x, z, far = 200) {
  if (x < 400) for (const s of segs) { const o = s.ax === "x" ? z : x, a = s.ax === "x" ? x : z; if (a > s.a0 - 8 && a < s.a1 + 8 && Math.abs(o - s.c) > 10.6 && Math.abs(o - s.c) < 13) { if (s.ax === "x") z = s.c + Math.sign(o - s.c) * 10.6; else x = s.c + Math.sign(o - s.c) * 10.6; break; } }      // the camera may look over the edge of a wall
  const on = new Set(), nd = new Set(), yard = inYard(x, z, -8.5);
  for (const s of segs) if (Math.abs((s.ax === 'x' ? z : x) - s.c) < 10.7) on.add(s);
  const near = [...on]; for (const s of near) for (const k of [s.n0, s.n1]) nd.add(k);
  if (yard) for (const s of segs) { const y = YARD; if (s.ax === 'x' ? s.a0 === y.x0 && (s.c === y.z0 || s.c === y.z1) : s.a0 === y.z0 && (s.c === y.x0 || s.c === y.x1)) { on.add(s); nd.add(s.n0); nd.add(s.n1); } }
  for (const k of nd) for (const o of nodes[k].out) on.add(o.seg);
  for (const b of blocks) {
    let v = true; if (b.yard) v = [...on].some(s => s.ax === 'x' ? s.a0 === YARD.x0 && s.c >= YARD.z0 : s.a0 === YARD.z0 && (s.c === YARD.x0 || s.c === YARD.x1));
    else if (b.seg) { v = on.has(b.seg); if (v && !near.includes(b.seg) && !yard) { const p = b.seg.ax === 'x' ? { x: b.a, z: b.seg.c } : { x: b.seg.c, z: b.a }; v = Math.hypot(p.x - x, p.z - z) < 130; } }
    else { const n = nodes[b.node]; v = nd.has(b.node) || Math.abs(n.x - x) < 11 || Math.abs(n.z - z) < 11; v &&= Math.hypot(n.x - x, n.z - z) < far; }
    b.g.visible = v;
  }
}
export let back, drops, halos;
function sky() {
  back = add(new Mesh(new CylinderGeometry(260, 260, 170, 64, 1, true), new ShaderMaterial({ side: BackSide, uniforms: U, depthWrite: false, vertexShader: VSP, fragmentShader: NOISE + `varying vec2 vUv; varying vec3 vP; uniform float time; uniform vec3 fogC;
    float tower(vec2 p, float w, float s, out vec2 cell){ float i = floor(p.x/w), h = h1(vec2(i,s)), g = step(.12,h1(vec2(i,s+3.))); cell = vec2(p.x-i*w,p.y); float hh = (18.+h*h*62.)*g; float st = step(.55,h1(vec2(i,s+9.))); hh -= st*step(w*.28,abs(cell.x-w*.5))*hh*.22; return hh; }
    void main(){ vec2 p = vec2(vUv.x*1540.,vP.y); vec3 c = mix(fogC*2.6,vec3(.010,.011,.030),smoothstep(0.,95.,p.y)); float cl = fbm(p*vec2(.018,.035)+vec2(time*.006,0.)); c += vec3(.075,.030,.085)*smoothstep(.35,.8,cl)*smoothstep(110.,12.,p.y);
      for(int k=0;k<3;k++){ float f = float(k), w = 17.-f*3.; vec2 q; float hh = tower(p+vec2(f*37.,0.),w,f*5.+1.,q)*(1.25-f*.22); float in_ = step(p.y,hh)*step(.6,q.x)*step(q.x,w-.6); vec3 b = mix(vec3(.030,.026,.062),vec3(.010,.010,.022),f*.5);
        vec2 g = vec2(1.5,2.2), id = floor(p/g)+f*31., u = fract(p/g); float on = step(.62,h1(id))*step(.22,u.x)*step(u.x,.80)*step(.25,u.y)*step(u.y,.75)*step(p.y,hh-2.5); vec3 wc = mix(vec3(1.,.66,.34),vec3(.55,.72,1.),step(.72,h1(id+5.))); b += wc*on*(.10+.42*h1(id+2.))*(.45+f*.35);
        c = mix(c,b,in_); float rd = length(vec2(q.x-w*.5,p.y-hh-1.2)); c += vec3(1.,.08,.06)*smoothstep(.9,.1,rd)*step(24.,hh)*(.6+.6*sin(time*2.+h1(vec2(floor((p.x+f*37.)/w),f))*20.)); }
      gl_FragColor = vec4(c,1.); }` })), -10); back.position.y = 60; back.frustumCulled = false;
}
const quads = (n, extra) => { const g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); for (const [k, w] of extra) g.setAttribute(k, new InstancedBufferAttribute(new Float32Array(n * w), w).setUsage(DynamicDrawUsage)); g.instanceCount = n; g.boundingSphere = new Sphere(new Vector3(), 1e5); return g; };
function rain() {
  const n = phone ? 900 : 1700, g = quads(n, [['seed', 4]]), a = g.attributes.seed.array; for (let i = 0; i < a.length; i++) a[i] = Math.random();
  drops = add(new Mesh(g, glass(`attribute vec4 seed; varying vec2 vUv; varying float vA; uniform float time, mir; uniform vec3 drift; void main(){ vUv = uv; vec3 b = vec3(26.,12.,26.); vec3 o = vec3(seed.x*b.x, fract(seed.y-time*(1.15+seed.w*.35)), seed.z*b.z); vec3 c = cameraPosition;
      vec3 p = vec3(c.x-13.+mod(o.x-c.x,b.x), o.y*b.y, c.z-13.+mod(o.z-c.z,b.z)); vec3 dir = normalize(vec3(.05,1.,0.)-drift*.022); float L = .34+seed.w*.38; vec3 side = normalize(cross(dir,cameraPosition-p)); p += dir*position.y*L+side*position.x*.011; vA = smoothstep(1.2,3.5,distance(cameraPosition,p))*(.5+.5*seed.w); p.y *= mir; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,
    `varying vec2 vUv; varying float vA; void main(){ float a = smoothstep(.5,0.,abs(vUv.x-.5))*smoothstep(0.,.3,vUv.y)*smoothstep(1.,.6,vUv.y); gl_FragColor = vec4(vec3(.62,.66,.86)*a*vA*.24,1.); }`, { uniforms: { drift: { value: new Vector3() } } })), 6); drops.frustumCulled = false; dryOnly.add(drops);
}
const HV = `attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*modelMatrix*vec4(at.xyz,1.); v.z += .3; v.xy += position.xy*at.w; gl_Position = projectionMatrix*v; }`;
const HF = `varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); gl_FragColor = vec4(vC.rgb*vC.a*(pow(max(1.-d,0.),3.)*.5+pow(max(1.-d,0.),14.)*1.4),1.); }`;
function lampGlow() { const L = lamps.filter(l => !l.twin), g = quads(L.length, [['at', 4], ['co', 4]]); L.forEach((l, i) => { g.attributes.at.array.set([l.x, l.y + .02, l.z, 2.5], i * 4); g.attributes.co.array.set([1, .68, .38, 1], i * 4); }); halos = add(new Mesh(g, glass(HV, HF)), 5); halos.frustumCulled = false; }
export function flares(n) { const g = quads(n, [['at', 4], ['co', 4]]), m = add(new Mesh(g, glass(HV, HF)), 6); m.frustumCulled = false; let k = 0; return { begin() { k = 0; }, put(x, y, z, size, r, gr, b, a = 1) { if (k < n) { g.attributes.at.array.set([x, y, z, size], k * 4); g.attributes.co.array.set([r, gr, b, a], k++ * 4); } }, end() { g.instanceCount = k; g.attributes.at.needsUpdate = g.attributes.co.needsUpdate = true; } }; }
export function makeSparks(n = 420) {                                // one pool of little bright bits: coin sparkle, spray, confetti
  const g = quads(n, [['at', 4], ['co', 4]]), A = g.attributes.at.array, B = g.attributes.co.array;
  const m = add(new Mesh(g, glass(`attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*modelMatrix*vec4(at.xyz,1.); v.xy += position.xy*at.w*smoothstep(-1.2,-2.6,v.z); gl_Position = projectionMatrix*v; }`, `varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); float s = vC.a>1.5 ? smoothstep(1.,.8,max(abs(vUv.x),abs(vUv.y)*1.6))*(vC.a-2.) : (pow(max(1.-d,0.),2.)+pow(max(1.-abs(vUv.x)*7.,0.),2.)*max(1.-abs(vUv.y),0.)*.6+pow(max(1.-abs(vUv.y)*7.,0.),2.)*max(1.-abs(vUv.x),0.)*.6)*vC.a; gl_FragColor = vec4(vC.rgb*s,1.); }`)), 7); m.frustumCulled = false;
  const L = Array.from({ length: n }, () => ({ t: 0 })); let k = 0;
  return { spark(x, y, z, vx, vy, vz, size, life, c, o = {}) { const s = L[k = (k + 1) % n]; Object.assign(s, { x, y, z, vx, vy, vz, size, life, t: life, c, g: o.g ?? 6, sq: o.sq || 0, drag: o.drag || 0 }); },
    step(d) { for (let i = 0; i < n; i++) { const s = L[i]; if (s.t <= 0) { A[i * 4 + 3] = 0; continue; } s.t -= d; s.vy -= s.g * d; const q = Math.exp(-s.drag * d); s.vx *= q; s.vy *= q; s.vz *= q; s.x += s.vx * d; s.y = Math.max(.03, s.y + s.vy * d); s.z += s.vz * d; const u = Math.max(0, s.t / s.life); A.set([s.x, s.y, s.z, s.size * (s.sq ? 1 : .4 + .6 * u)], i * 4); B.set([...s.c, s.sq ? 2 + Math.min(1, u * 3) : u], i * 4); } g.attributes.at.needsUpdate = g.attributes.co.needsUpdate = true; } };
}
export function makeShades(n = 90) {                                 // soft dark patches under everything that moves
  const im = new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    vertexShader: `varying vec2 vUv; varying float vA; void main(){ vUv = uv*2.-1.; vA = instanceMatrix[1][1]; vec4 p = instanceMatrix*vec4(position,1.); gl_Position = projectionMatrix*viewMatrix*modelMatrix*p; }`,
    fragmentShader: `varying vec2 vUv; varying float vA; void main(){ vec2 q = abs(vUv); float d = length(max(q-.45,0.))/.55; gl_FragColor = vec4(0.,0.,0.,vA*pow(max(1.-d,0.),1.6)); }` }), n); im.frustumCulled = false; add(im, 1); dryOnly.add(im); let k = 0; const M = new Matrix4();
  return { begin() { k = 0; }, put(x, y, z, w, l, a, r = 0) { if (k >= n) return; const c = Math.cos(r), s = Math.sin(r); M.set(c * w, 0, s * l, x, 0, a, 0, y, -s * w, 0, c * l, z, 0, 0, 0, 1); im.setMatrixAt(k++, M); }, end() { im.count = k; im.instanceMatrix.needsUpdate = true; } };
}
// ---- markers you drive into: a ring on the ground, a column of light and a picture on top
const icon = (draw, col) => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = 'rgba(12,8,30,.92)'; g.beginPath(); g.roundRect(20, 20, 216, 216, 52); g.fill(); g.lineWidth = 12; g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 16; g.stroke(); g.shadowBlur = 0; g.save(); draw(g, col); g.restore(); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };
export const ICONS = {
  pizza: g => { g.translate(128, 132); g.rotate(.35); g.fillStyle = '#e9a13a'; g.beginPath(); g.moveTo(0, 72); g.lineTo(-62, -46); g.quadraticCurveTo(0, -84, 62, -46); g.fill(); g.fillStyle = '#ffd873'; g.beginPath(); g.moveTo(0, 60); g.lineTo(-48, -34); g.quadraticCurveTo(0, -58, 48, -34); g.fill(); g.fillStyle = '#d8301f'; for (const [x, y, r] of [[-18, -22, 13], [20, -14, 12], [0, 18, 11]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } },
  taxi: g => { g.fillStyle = '#ffd23c'; g.beginPath(); g.roundRect(56, 118, 144, 50, 14); g.fill(); g.beginPath(); g.moveTo(80, 120); g.lineTo(98, 82); g.lineTo(158, 82); g.lineTo(178, 120); g.fill(); g.fillStyle = '#171230'; g.fillRect(101, 91, 24, 27); g.fillRect(131, 91, 24, 27); for (const x of [90, 166]) { g.beginPath(); g.arc(x, 170, 17, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.fillRect(110, 66, 36, 14); for (let i = 0; i < 9; i++) if (i % 2) { g.fillStyle = '#171230'; g.fillRect(56 + i * 16, 134, 16, 10); } },
  race: g => { g.fillStyle = '#fff'; g.fillRect(72, 62, 10, 136); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#171230' : '#fff'; g.fillRect(82 + i * 21, 66 + j * 21, 21, 21); } },
  bank: g => { g.fillStyle = '#eafff4'; g.beginPath(); g.moveTo(128, 58); g.lineTo(200, 100); g.lineTo(56, 100); g.fill(); for (const x of [70, 102, 134, 166]) g.fillRect(x, 108, 20, 58); g.fillRect(56, 172, 144, 18); },
  garage: g => { g.translate(128, 128); g.rotate(-.75); g.fillStyle = '#efe6ff'; g.beginPath(); g.roundRect(-12, -30, 24, 104, 12); g.fill(); g.beginPath(); g.arc(0, -44, 34, 0, 7); g.fill(); g.fillStyle = '#171230'; g.fillRect(-13, -86, 26, 44); },
  mail: g => { g.fillStyle = '#eaf4ff'; g.beginPath(); g.roundRect(56, 78, 144, 100, 12); g.fill(); g.strokeStyle = '#2f86ff'; g.lineWidth = 10; g.lineJoin = 'round'; g.beginPath(); g.moveTo(62, 86); g.lineTo(128, 138); g.lineTo(194, 86); g.stroke(); },
  pup: g => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(128, 154, 40, 32, 0, 0, 7); g.fill(); for (const [x, y, r] of [[78, 118, 17], [108, 88, 19], [148, 88, 19], [178, 118, 17]]) { g.beginPath(); g.ellipse(x, y, r, r * 1.25, (x - 128) * .006, 0, 7); g.fill(); } },
  cafe: g => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(66, 104, 98, 78, [6, 6, 34, 34]); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 12; g.beginPath(); g.arc(166, 132, 21, -1.4, 1.5); g.stroke(); g.lineWidth = 8; g.lineCap = 'round'; for (const x of [92, 116, 140]) { g.beginPath(); g.moveTo(x, 92); g.quadraticCurveTo(x - 11, 80, x, 70); g.quadraticCurveTo(x + 9, 62, x, 54); g.stroke(); } },
  books: g => { for (const [x, y, w, c] of [[62, 156, 128, '#ff8a7a'], [72, 124, 116, '#ffe08a'], [58, 92, 126, '#9ad8ff']]) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, 28, 6); g.fill(); g.fillStyle = 'rgba(20,12,40,.55)'; g.fillRect(x + 16, y, 9, 28); } },
  market: g => { g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 11; g.lineJoin = g.lineCap = 'round'; g.beginPath(); g.moveTo(52, 76); g.lineTo(76, 76); g.lineTo(96, 152); g.lineTo(178, 152); g.stroke(); g.beginPath(); g.moveTo(84, 92); g.lineTo(200, 92); g.lineTo(184, 138); g.lineTo(96, 138); g.fill(); for (const x of [108, 168]) { g.beginPath(); g.arc(x, 180, 13, 0, 7); g.fill(); } },
  arcade: g => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(48, 92, 160, 86, 42); g.fill(); g.fillStyle = '#7a35e8'; g.fillRect(78, 128, 42, 14); g.fillRect(92, 114, 14, 42); for (const [x, y] of [[152, 146], [176, 122]]) { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); } },
  clothes: g => { g.fillStyle = '#fff'; g.beginPath(); for (const [i, [x, y]] of [[98, 66], [48, 96], [66, 132], [86, 122], [86, 190], [170, 190], [170, 122], [190, 132], [208, 96], [158, 66]].entries()) i ? g.lineTo(x, y) : g.moveTo(x, y); g.quadraticCurveTo(128, 96, 98, 66); g.fill(); },
  bakery: g => { g.fillStyle = '#ffc577'; g.beginPath(); g.moveTo(54, 164); g.quadraticCurveTo(62, 76, 128, 72); g.quadraticCurveTo(194, 76, 202, 164); g.quadraticCurveTo(172, 170, 160, 138); g.quadraticCurveTo(128, 118, 96, 138); g.quadraticCurveTo(84, 170, 54, 164); g.fill(); g.strokeStyle = '#a45a18'; g.lineWidth = 7; for (const [a, b, c, d] of [[108, 78, 100, 128], [148, 78, 156, 128], [78, 104, 80, 142], [178, 104, 176, 142]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } },
  phones: g => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(88, 50, 80, 156, 16); g.fill(); g.fillStyle = '#1f7bd8'; g.fillRect(97, 68, 62, 108); g.fillStyle = '#171230'; g.beginPath(); g.arc(128, 191, 7, 0, 7); g.fill(); },
  exit: g => { g.fillStyle = '#fff'; g.fillRect(62, 56, 70, 144); g.fillStyle = '#171230'; g.beginPath(); g.arc(118, 130, 7, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(142, 118, 34, 20); g.beginPath(); g.moveTo(172, 96); g.lineTo(208, 128); g.lineTo(172, 160); g.fill(); },
  talk: g => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(52, 66, 152, 96, 30); g.fill(); g.beginPath(); g.moveTo(92, 156); g.lineTo(88, 198); g.lineTo(134, 156); g.fill(); g.fillStyle = '#171230'; for (const x of [96, 128, 160]) { g.beginPath(); g.arc(x, 114, 10, 0, 7); g.fill(); } },
  drop: g => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(128, 66); g.lineTo(196, 126); g.lineTo(60, 126); g.fill(); g.fillRect(78, 124, 100, 62); g.fillStyle = '#d8301f'; g.fillRect(114, 142, 28, 44); },
};
export function marker(name, rgb, hex, r = 4, y = 5.2, big = 1) {
  const g = new Group(), col = { value: new Vector3(...rgb) }, pulse = { value: 1 }, op = { side: DoubleSide, uniforms: { col, pulse } };
  const beam = new Mesh(new CylinderGeometry(r * .8, r * .8, 1, 36, 1, true), glass(VSP, `varying vec2 vUv; varying vec3 vP; uniform vec3 col; uniform float pulse, time; void main(){ float y = vUv.y, s = .6+.4*sin(vUv.x*75.4+time*1.3); gl_FragColor = vec4(col*pow(1.-y,2.2)*(.30+.22*s)*pulse,1.); }`, op)); beam.scale.y = 7 * Math.min(1, r / 2.6); beam.position.y = beam.scale.y / 2 + .05;
  const ring = new Mesh(new PlaneGeometry(r * 2.3, r * 2.3).rotateX(-Math.PI / 2), glass(VSP, `varying vec2 vUv; varying vec3 vP; uniform vec3 col; uniform float pulse, time; void main(){ vec2 q = (vUv-.5)*2.3; float d = length(q), a = atan(q.y,q.x); float e = smoothstep(.10,.0,abs(d-.90))*(.65+.35*step(0.,sin(a*8.+time*1.6))); float w = fract(d-time*.45); gl_FragColor = vec4(col*(e*1.3+smoothstep(.8,1.,w)*.35*step(d,.86)+.14*step(d,.9))*pulse,1.); }`, op)); ring.position.y = .19;
  const face = new Mesh(new PlaneGeometry(2.1 * big, 2.1 * big), new ShaderMaterial({ transparent: true, uniforms: { ...U, map: { value: icon(ICONS[name], hex) } }, vertexShader: `varying vec2 vUv; void main(){ vUv = uv; vec4 v = viewMatrix*modelMatrix*vec4(0.,0.,0.,1.); float s = clamp(-v.z*.045,1.,2.6); v.xy += position.xy*s*vec2(1.,1.); gl_Position = projectionMatrix*v; }`, fragmentShader: `varying vec2 vUv; uniform sampler2D map; void main(){ vec4 t = texture2D(map,vUv); gl_FragColor = vec4(t.rgb*1.5,t.a); }` })); face.position.y = y;
  g.add(ring, beam, face); face.renderOrder = 8; beam.renderOrder = ring.renderOrder = 4; dryOnly.add(ring); dryOnly.add(face); g.traverse(m => m.frustumCulled = false); add(g); g.userData.pulse = pulse; g.userData.face = face; g.userData.y = y; g.visible = false; return g;
}

export function outdoors(on) { back.visible = drops.visible = halos.visible = on; }
