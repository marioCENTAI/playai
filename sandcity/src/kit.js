// Shapes: every building, treasure and plant is modelled here in code and merged into one mesh each.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const C = { stone: '#e3c08e', stone2: '#d3a670', stone3: '#f0d9ae', clay: '#bf6238', cobalt: '#1d4fb0', teal: '#15a39a', white: '#f6ecd6', wood: '#7b4a28', dark: '#2a1d1a', gold: '#f2b632', red: '#c8402f', leaf: '#4c9a3c', leaf2: '#7dbb48', pink: '#ea6f8e', iron: '#4b5563', rope: '#cda86a', bronze: '#a9743a', jade: '#3fa57a' };
const col = new T.Color(), M = new T.Matrix4(), Qn = new T.Quaternion(), E = new T.Euler();
let seed = 7; export const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed - 1) / 2147483646; };
export const reseed = n => { seed = n; };

export class Kit {
  constructor() { this.parts = []; }
  // o: x y z, rx ry rz, s (number or [x,y,z]), glow 0..1
  add(g, color, o = {}) {
    g = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    const s = o.s ?? 1; E.set(o.rx || 0, o.ry || 0, o.rz || 0); Qn.setFromEuler(E);
    M.compose(new T.Vector3(o.x || 0, o.y || 0, o.z || 0), Qn, Array.isArray(s) ? new T.Vector3(...s) : new T.Vector3(s, s, s)); g.applyMatrix4(M);
    const n = g.attributes.position.count, c = new Float32Array(n * 3), gl = new Float32Array(n).fill(o.glow || 0), P = g.attributes.position, N = g.attributes.normal; col.set(color); const v = rnd(.94, 1.05);
    for (let i = 0; i < n; i++) { const ao = o.glow ? 1 : (.72 + .28 * Math.min(1, Math.max(0, P.getY(i)) / 1.4)) * (N.getY(i) < -.5 ? .6 : 1) * v; c[i * 3] = col.r * ao; c[i * 3 + 1] = col.g * ao; c[i * 3 + 2] = col.b * ao; }
    g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setAttribute('glow', new T.BufferAttribute(gl, 1)); this.parts.push(g); return this;
  }
  box(w, h, d, c, o = {}) { const r = Math.min(.07, w * .2, h * .2, d * .2); return this.add(new RoundedBoxGeometry(w, h, d, 1, o.r ?? r), c, { ...o, y: (o.y || 0) + (o.mid ? 0 : h / 2) }); }
  cyl(r1, r2, h, c, o = {}) { return this.add(new T.CylinderGeometry(r1, r2, h, o.seg || 14, 1), c, { ...o, y: (o.y || 0) + (o.mid ? 0 : h / 2) }); }
  lathe(pts, c, o = {}) { return this.add(new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), o.seg || 18), c, o); }
  ball(r, c, o = {}) { return this.add(new T.SphereGeometry(r, o.seg || 14, 10), c, o); }
  ring(R, r, c, o = {}) { return this.add(new T.TorusGeometry(R, r, 8, o.seg || 22, o.arc || Math.PI * 2), c, o); }
  shape(pts, depth, c, o = {}) { const s = new T.Shape(pts.map(p => new T.Vector2(...p))); return this.add(new T.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 8 }), c, o); }
  // an onion dome with a gold tip and a tiled ring
  dome(r, c, o = {}) {
    const y = o.y || 0, x = o.x || 0, z = o.z || 0, p = []; for (let i = 0; i <= 12; i++) { const t = i / 12; p.push([r * Math.cos(t * Math.PI / 2) * (1 + .18 * Math.sin(t * Math.PI)) + .001, r * 1.12 * Math.pow(t, .92)]); }
    this.lathe(p, c, { x, y, z, seg: 20 }).ring(r * 1.03, .09, C.gold, { x, y: y + .03, z, rx: Math.PI / 2 });
    return this.cyl(.03, .05, .5, C.gold, { x, y: y + r * 1.08, z, seg: 6 }).ball(.11, C.gold, { x, y: y + r * 1.08 + .3, z, seg: 8 });
  }
  // pointed arch standing on the ground, used for doors and windows
  arch(w, h, c, o = {}) { const p = [[-w / 2, 0], [w / 2, 0], [w / 2, h * .6]]; for (let i = 1; i < 8; i++) { const t = i / 8; p.push([w / 2 * Math.cos(t * Math.PI), h * .6 + h * .4 * Math.pow(Math.sin(t * Math.PI), .8)]); } p.push([-w / 2, h * .6]); return this.shape(p, o.depth || .08, c, o); }
  door(w, h, x, z, c = C.cobalt, y = 0) { return this.arch(w + .3, h + .24, C.white, { x, y, z }).arch(w, h, C.dark, { x, y, z: z + .06 }).arch(w * .86, h * .94, c, { x, y, z: z + .09 }).ball(.05, C.gold, { x: x + w * .25, y: y + h * .42, z: z + .2, seg: 6 }); }
  win(x, y, z, ry = 0, w = .55, h = .95) { const q = d => ({ x: x + Math.sin(ry) * d, y, z: z + Math.cos(ry) * d, ry }); return this.arch(w + .2, h + .16, C.white, q(0)).arch(w, h, '#ffb648', { ...q(.05), glow: .8 }).box(.05, h * .95, .05, C.wood, { ...q(.15) }); }
  tiles(w, y, z, x = 0, ry = 0, a = C.cobalt, b = C.white) { const n = Math.max(3, Math.round(w / .34)), s = w / n; for (let i = 0; i < n; i++) { const k = (i - (n - 1) / 2) * s; this.box(s * .94, .26, .06, i % 2 ? a : b, { x: x + Math.cos(ry) * k, y, z: z - Math.sin(ry) * k, ry, r: .01 }); } return this; }
  awning(w, x, y, z, a, b = C.white, out = 1.1) { const n = Math.round(w / .36), s = w / n; for (let i = 0; i < n; i++) this.box(s, .05, out, i % 2 ? a : b, { x: x + (i - (n - 1) / 2) * s, y, z: z + out / 2, rx: .36, r: .01 }); return this.cyl(.04, .04, y - .15, C.wood, { x: x - w / 2 + .1, z: z + out - .1, seg: 6 }).cyl(.04, .04, y - .15, C.wood, { x: x + w / 2 - .1, z: z + out - .1, seg: 6 }); }
  cren(w, d, y, c, x = 0, z = 0) { const s = .55; for (let i = -w / 2 + .2; i <= w / 2 - .1; i += s) for (const q of [-1, 1]) this.box(.3, .34, .2, c, { x: x + i, y, z: z + q * (d / 2 - .1), r: .03 }); for (let i = -d / 2 + .7; i < d / 2 - .5; i += s) for (const q of [-1, 1]) this.box(.2, .34, .3, c, { x: x + q * (w / 2 - .1), y, z: z + i, r: .03 }); return this; }
  done() { const g = mergeGeometries(this.parts); g.computeBoundingSphere(); this.parts.forEach(p => p.dispose()); this.parts = []; return g; }
}

// ---------------------------------------------------------------- buildings: {g, w, d, h}; the door looks towards the player (+z)
function house({ w = 5, d = 4, h = 3.6, c = C.stone, roof = 'flat', rc = C.cobalt, aw, up, door = C.cobalt, dx = 0 }) {
  const k = new Kit(); k.box(w + .3, .3, d + .3, C.stone2).box(w, h, d, c); const f = d / 2;
  k.door(1.05, 1.95, dx, f - .02, door, .1); k.tiles(w - .2, h - .55, f + .02, 0, 0, rc);
  for (const s of [-1, 1]) { if (Math.abs(s * w * .32 - dx) > .9) k.win(s * w * .32, 1.15, f - .02); k.win(s * (w / 2 - .02), 1.3, 0, s * Math.PI / 2); k.tiles(d - .2, h - .55, 0, s * (w / 2 + .02), Math.PI / 2, rc); }
  if (aw) k.awning(w * .8, 0, 2.45, f, aw);
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.cyl(.07, .07, .5, C.wood, { x: (i - 1.5) * w * .22, y: h - .95, z: s * (f + .12), rx: Math.PI / 2, mid: 1, seg: 6 });
  let y = h; if (up) { k.cren(w, d, h, c); k.box(w * .6, up, d * .7, c, { y: h, x: -w * .1 }); k.win(-w * .1, h + .5, d * .35); k.tiles(w * .56, h + up - .4, d * .35 + .02, -w * .1, 0, rc); y = h + up; }
  const tx = up ? -w * .1 : 0, tw = up ? w * .6 : w, td = up ? d * .7 : d;
  if (roof === 'dome') k.cyl(Math.min(tw, td) * .42, Math.min(tw, td) * .44, .5, C.white, { x: tx, y, seg: 20 }).dome(Math.min(tw, td) * .42, rc, { x: tx, y: y + .5 });
  else if (roof === 'domes') for (const s of [-1, 0, 1]) k.dome(tw * .15, rc, { x: tx + s * tw * .32, y });
  else if (roof === 'barrel') k.add(new T.CylinderGeometry(td / 2, td / 2, tw, 16, 1, false, 0, Math.PI), rc, { x: tx, y, rz: Math.PI / 2 });
  else if (roof === 'tent') k.add(new T.ConeGeometry(Math.max(tw, td) * .72, 1.7, 4), rc, { x: tx, y: y + .85, ry: Math.PI / 4 }).ball(.14, C.gold, { x: tx, y: y + 1.75 });
  else { k.cren(tw, td, y, c, tx); k.box(.9, .06, 1.4, rc, { x: tx + tw * .2, y: y + .02 }).cyl(.16, .22, .5, C.clay, { x: tx - tw * .25, y }); }
  return { g: k.done(), w: w + .3, d: d + .3, h };
}
function tower({ w = 2.6, h = 8, c = C.stone3, rc = C.teal, clock }) {
  const k = new Kit(); k.box(w + .5, .5, w + .5, C.stone2).box(w, h, w, c).box(w + .36, .3, w + .36, C.white, { y: h * .45 }).box(w + .4, .3, w + .4, C.white, { y: h - .2 }); k.door(.95, 1.8, 0, w / 2 - .02, C.clay, .2);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, s = Math.sin(a), q = Math.cos(a); k.win(s * (w / 2 - .02), h * .52, q * (w / 2 - .02), a); k.tiles(w - .1, h * .8, q * (w / 2 + .02), s * (w / 2 + .02), a, rc); }
  if (clock) k.cyl(.72, .72, .1, C.white, { x: 0, y: h * .68, z: w / 2 + .04, rx: Math.PI / 2, mid: 1, seg: 24 }).ring(.74, .07, C.gold, { y: h * .68, z: w / 2 + .1 }).box(.07, .5, .04, C.dark, { y: h * .68, z: w / 2 + .12 }).box(.36, .07, .04, C.dark, { x: .16, y: h * .68 - .03, z: w / 2 + .12 });
  for (const x of [-1, 1]) for (const z of [-1, 1]) k.cyl(.12, .12, 1.2, C.white, { x: x * w * .38, y: h + .1, z: z * w * .38, seg: 8 }); k.box(w + .1, .18, w + .1, C.white, { y: h + 1.25 }).dome(w * .44, rc, { y: h + 1.4 }).ball(.34, C.gold, { y: h + .8 });
  return { g: k.done(), w: w + .5, d: w + .5, h };
}
function stall() {
  const k = new Kit(), cs = [C.red, C.teal, C.gold]; for (let i = 0; i < 3; i++) { const x = (i - 1) * 2.5; k.box(2.1, .85, 1, C.wood, { x }).box(2.2, .08, 1.1, C.rope, { x, y: .85 }); for (let j = 0; j < 5; j++) for (let q = 0; q < 2; q++) k.ball(.17, [C.gold, C.red, C.leaf2, C.clay, C.pink][(j + i) % 5], { x: x - .8 + j * .4, y: 1.02, z: -.2 + q * .36, seg: 8 }); for (const s of [-1, 1]) for (const z of [-.8, .8]) k.cyl(.05, .05, 2.5, C.wood, { x: x + s * 1.05, z, seg: 6 }); for (let j = 0; j < 6; j++) k.box(.38, .05, 2.1, j % 2 ? cs[i] : C.white, { x: x - .95 + j * .38, y: 2.45 + .1 * Math.sin(j), r: .01 }); }
  return { g: k.done(), w: 7.6, d: 2.2, h: 2.5 };
}
function palace() {
  const k = new Kit(), w = 12, d = 6, h = 5; k.box(w + 1, .5, d + 1, C.white).box(w, h, d, C.stone3).cren(w, d, h, C.stone3); k.door(1.9, 3.2, 0, d / 2, C.cobalt, .3).tiles(w - .3, h - .7, d / 2 + .02, 0, 0, C.cobalt, C.gold).tiles(w - .3, .7, d / 2 + .02);
  for (const s of [-1, 1]) { for (const q of [.2, .33]) k.win(s * w * q, 1.5, d / 2 - .02, 0, .9, 1.8); k.cyl(1.15, 1.25, 7.5, C.white, { x: s * w / 2, z: d / 2 - .3, seg: 16 }).ring(1.2, .12, C.gold, { x: s * w / 2, y: 6.8, z: d / 2 - .3, rx: Math.PI / 2 }).dome(1.15, C.teal, { x: s * w / 2, y: 7.5, z: d / 2 - .3 }); k.dome(1.1, C.teal, { x: s * 3.3, y: h }); }
  k.cyl(2.2, 2.3, 1.3, C.white, { y: h, seg: 24 }); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; k.win(Math.sin(a) * 2.2, h + .25, Math.cos(a) * 2.2, a, .35, .7); } k.dome(2.2, C.cobalt, { y: h + 1.3 });
  for (let i = 0; i < 3; i++) k.box(3.4 - i * .4, .16, 1.5 - i * .4, C.white, { y: i * .16, z: d / 2 + .8 });
  return { g: k.done(), w: w + 2, d: d + 1, h };
}
function observatory() {
  const k = new Kit(); k.cyl(2.7, 2.9, 3.8, C.stone3, { seg: 24 }).ring(2.78, .14, C.gold, { y: 3.7, rx: Math.PI / 2, seg: 32 }); for (let i = 1; i < 8; i++) { const a = i / 8 * 6.283; k.win(Math.sin(a) * 2.72, 1.5, Math.cos(a) * 2.72, a); } k.door(1.05, 1.95, 0, 2.72, C.clay);
  k.add(new T.SphereGeometry(2.6, 24, 12, 0, 6.283, 0, Math.PI / 2), C.cobalt, { y: 3.8 }); for (let i = 0; i < 6; i++) k.ball(.1, C.gold, { x: Math.sin(i * 1.9) * 2, y: 5.4, z: Math.cos(i * 1.9) * 1.55, seg: 6 });
  k.cyl(.42, .55, 3.6, C.bronze, { y: 6, z: 1.3, rx: .75, mid: 1 }).ring(.46, .08, C.gold, { y: 7.3, z: 2.5, rx: .75 + Math.PI / 2 }); return { g: k.done(), w: 5.4, d: 5.4, h: 3.8 };
}
function lighthouse() {
  const k = new Kit(); k.cyl(2.6, 2.9, 1.1, C.stone2, { seg: 20 }); for (let i = 0; i < 6; i++) k.cyl(2 - (i + 1) * .16, 2 - i * .16, 2, i % 2 ? C.red : C.white, { y: 1 + i * 2, seg: 22 }); k.door(.9, 1.7, 0, 2.02, C.cobalt, 1.05); for (let i = 1; i < 5; i++) k.win(0, 1.6 + i * 2, 1.94 - i * .16, 0, .4, .7);
  k.cyl(1.7, 1.5, .3, C.iron, { y: 13, seg: 20 }); for (let i = 0; i < 14; i++) k.cyl(.03, .03, .6, C.iron, { x: Math.sin(i * .449) * 1.6, y: 13.3, z: Math.cos(i * .449) * 1.6, seg: 5 }); k.ring(1.6, .04, C.iron, { y: 13.9, rx: Math.PI / 2 }).cyl(.85, .85, 1.5, '#ffd36b', { y: 13.3, glow: 1, seg: 12 }); for (let i = 0; i < 6; i++) k.cyl(.05, .05, 1.5, C.iron, { x: Math.sin(i * 1.047) * .9, y: 13.3, z: Math.cos(i * 1.047) * .9, seg: 5 }); k.dome(1.05, C.red, { y: 14.8 });
  return { g: k.done(), w: 5, d: 5, h: 13 };
}
function ship() {
  const k = new Kit(), L = 11, hull = (y, wd, ln) => { const p = []; for (let i = 0; i <= 10; i++) { const t = i / 10; p.push([-ln / 2 + ln * t, wd * Math.pow(Math.sin(Math.min(1, .16 + t * .84) * Math.PI), .6)]); } for (let i = 10; i >= 0; i--) p.push([p[i][0], -p[i][1]]); return p; };
  for (let i = 0; i < 6; i++) k.shape(hull(0, 1.05 + i * .15, L * (.8 + i * .045)), .36, i === 4 ? C.gold : i % 2 ? '#8a5630' : C.wood, { y: .3 + i * .33, rx: -Math.PI / 2 }); k.shape(hull(0, 1.5, L * .9), .05, C.rope, { y: 2.32, rx: -Math.PI / 2 });
  k.box(2.4, 1.3, 2.1, '#8a5630', { x: -3.4, y: 2.3 }).box(2.6, .14, 2.3, C.gold, { x: -3.4, y: 3.55 }).win(-3.4, 2.6, 1.05, 0, .5, .8);
  for (const [x, h] of [[-.8, 7.2], [2.6, 6]]) { k.cyl(.09, .15, h, C.wood, { x, y: 2.2, seg: 8 }); k.cyl(.06, .06, h * .62, C.wood, { x, y: 2.2 + h * .86, rz: Math.PI / 2, mid: 1, seg: 6 }); for (let i = 0; i < 6; i++) k.box(h * .095, h * .55, .06, i % 2 ? C.white : C.red, { x: x + (i - 2.5) * h * .095, y: 2.2 + h * .28, z: .22 + .1 * Math.sin(i * .6 + .5), r: .01 }); k.shape([[0, 0], [.9, .22], [0, .44]], .04, C.cobalt, { x, y: 2.2 + h - .5 }); }
  k.cyl(.05, .09, 2.6, C.wood, { x: L / 2 + .3, y: 2.8, rz: -1.2, mid: 1, seg: 6 }); return { g: k.done(), w: 11, d: 3.2, h: 2.4 };
}
export const BUILD = {
  bakery: () => house({ w: 5, d: 4, h: 3.5, roof: 'dome', rc: C.clay, aw: C.red, door: C.wood }), tea: () => house({ w: 5.4, d: 4, h: 3.3, up: 2.1, roof: 'tent', rc: C.teal, aw: C.teal }), potter: () => house({ w: 4.6, d: 4, h: 3.2, rc: C.clay, door: C.teal, dx: -.9 }), clock: () => tower({ clock: 1, h: 7.4, rc: C.cobalt }),
  market: stall, spice: () => house({ w: 5, d: 4.4, h: 3.9, c: '#dd9a62', roof: 'domes', rc: C.gold, aw: C.gold }), library: () => house({ w: 7, d: 4.6, h: 4.3, c: C.stone3, roof: 'barrel', rc: C.cobalt, door: C.clay }), bath: () => house({ w: 6, d: 5, h: 3.7, c: C.white, roof: 'dome', rc: C.teal, door: C.teal }), toys: () => house({ w: 4.6, d: 4, h: 3.4, c: '#e7a79a', up: 2, rc: C.pink, aw: C.pink, roof: 'dome' }),
  palace, observatory, music: () => house({ w: 6, d: 5, h: 4.4, c: C.stone3, roof: 'domes', rc: C.red, door: C.red }), pavilion: () => { const k = new Kit(); k.cyl(2.5, 2.7, .4, C.white, { seg: 8 }); for (let i = 0; i < 8; i++) k.cyl(.13, .16, 2.8, C.white, { x: Math.sin(i * .785) * 2.1, y: .4, z: Math.cos(i * .785) * 2.1, seg: 8 }); k.cyl(2.5, 2.5, .3, C.gold, { y: 3.2, seg: 8 }).dome(2.2, C.jade, { y: 3.5 }).box(1.4, .5, .6, C.cobalt, { y: .4 }); return { g: k.done(), w: 4.8, d: 4.8, h: 3.2 }; },
  lighthouse, ship, fish: () => house({ w: 5.4, d: 4, h: 3.3, c: C.white, roof: 'barrel', rc: C.teal, aw: C.cobalt }), captain: () => house({ w: 5, d: 4.4, h: 3.8, c: '#dd9a62', up: 2.2, roof: 'tent', rc: C.cobalt, door: C.gold }),
};

// ---------------------------------------------------------------- treasures
const amph = (c, b) => k => k.lathe([[.01, 0], [.18, .02], [.2, .08], [.42, .5], [.4, .8], [.16, 1.05], [.15, 1.2], [.24, 1.28], [.2, 1.3]], c).ring(.41, .035, b, { y: .6, rx: Math.PI / 2 }).ring(.17, .035, c, { x: .28, y: 1.02, arc: 3.6, rz: -1.9 }).ring(.17, .035, c, { x: -.28, y: 1.02, arc: 3.6, rz: 1.5 });
export const TREASURE = {
  amphora: amph(C.clay, C.dark), teapot: k => k.ball(.42, C.gold, { y: .45, s: [1, .85, 1] }).cyl(.05, .1, .55, C.gold, { x: .5, y: .55, rz: -.8, mid: 1 }).ring(.24, .05, C.gold, { x: -.46, y: .5 }).ball(.1, C.red, { y: .88 }).cyl(.25, .3, .08, C.gold),
  cat: k => k.lathe([[.01, 0], [.34, 0], [.36, .2], [.24, .6], [.15, .85], [.01, .9]], C.dark).ball(.22, C.dark, { y: 1 }).add(new T.ConeGeometry(.08, .2, 6), C.dark, { x: -.12, y: 1.22 }).add(new T.ConeGeometry(.08, .2, 6), C.dark, { x: .12, y: 1.22 }).ball(.045, C.gold, { x: -.08, y: 1.03, z: .19 }).ball(.045, C.gold, { x: .08, y: 1.03, z: .19 }).ring(.16, .04, C.gold, { y: .8, rx: Math.PI / 2 }),
  coins: k => { k.box(.95, .5, .6, C.wood).box(1, .08, .65, C.gold, { y: .46 }); for (let i = 0; i < 16; i++) k.cyl(.1, .1, .04, C.gold, { x: Math.sin(i * 2.4) * .33, y: .52 + (i % 4) * .04, z: Math.cos(i * 1.7) * .18, rx: i * .4, seg: 10 }); return k.box(.97, .12, .5, C.wood, { y: .7, z: -.35, rx: -1 }); }, sundial: k => k.cyl(.5, .55, .2, C.white).cyl(.44, .44, .05, C.gold, { y: .2 }).shape([[0, 0], [.4, 0], [0, .5]], .04, C.bronze, { y: .24 }),
  lamp: k => k.ball(.34, C.gold, { y: .4, s: [1.25, .6, .9] }).cyl(.05, .14, .5, C.gold, { x: .5, y: .5, rz: -1, mid: 1 }).ring(.17, .04, C.gold, { x: -.45, y: .45 }).cyl(.16, .26, .2, C.gold).ball(.09, '#59e0ff', { x: .74, y: .72, glow: 1 }), carpet: k => { for (let i = 0; i < 9; i++) k.box(.18, .06, 1, [C.red, C.gold, C.cobalt][i % 3], { x: (i - 4) * .18, y: .18 + Math.sin(i * .9) * .07 }); return k; },
  chess: k => k.box(.9, .12, .9, C.wood).lathe([[.01, 0], [.22, 0], [.2, .1], [.1, .2], [.09, .55], [.2, .62], [.01, .9]], C.white, { y: .12 }).ball(.07, C.gold, { y: 1.05 }), book: k => k.box(.9, .24, .68, C.cobalt, { rz: .05 }).box(.84, .18, .7, C.white, { x: .04, y: .03, rz: .05 }).ball(.1, C.gold, { y: .25 }), whistle: k => k.ball(.26, C.teal, { y: .32, s: [1.3, .9, .9] }).cyl(.03, .12, .4, C.teal, { x: -.38, y: .5, rz: .8, mid: 1 }).ball(.1, C.teal, { x: .35, y: .55 }).add(new T.ConeGeometry(.05, .16, 6), C.gold, { x: .48, y: .55, rz: -1.57 }),
  crown: k => { k.cyl(.44, .4, .3, C.gold, { seg: 20 }); for (let i = 0; i < 7; i++) k.add(new T.ConeGeometry(.12, .4, 5), C.gold, { x: Math.sin(i * .898) * .4, y: .45, z: Math.cos(i * .898) * .4 }).ball(.07, [C.red, C.teal][i % 2], { x: Math.sin(i * .898) * .43, y: .17, z: Math.cos(i * .898) * .43, seg: 8 }); return k; }, harp: k => k.ring(.55, .07, C.gold, { y: .6, arc: 3.6, rz: -1.2 }).box(.09, 1.2, .09, C.gold, { x: -.3 }).box(.8, .1, .25, C.wood).cyl(.01, .01, .9, C.white, { y: .1, seg: 4 }).cyl(.01, .01, .8, C.white, { x: .15, y: .1, seg: 4 }).cyl(.01, .01, .9, C.white, { x: -.15, y: .1, seg: 4 }),
  globe: k => k.cyl(.3, .36, .1, C.wood).cyl(.05, .05, .3, C.gold).ball(.36, C.teal, { y: .65 }).ring(.43, .035, C.gold, { y: .65, rz: .4 }).ring(.43, .035, C.gold, { y: .65, ry: 1.57 }), mirror: k => k.cyl(.4, .4, .05, '#bfe9f2', { y: .85, rx: Math.PI / 2, mid: 1, glow: .25 }).ring(.42, .07, C.gold, { y: .85 }).cyl(.05, .09, .5, C.gold), peacock: k => { k.ball(.22, C.cobalt, { y: .4, s: [.8, 1, 1.2] }).cyl(.05, .08, .4, C.cobalt, { y: .5, z: .15 }).ball(.1, C.cobalt, { y: .95, z: .17 }); for (let i = 0; i < 9; i++) { const a = (i - 4) * .32; k.box(.1, .75, .03, C.jade, { x: Math.sin(a) * .5, y: .15 + Math.cos(a) * .5, z: -.15, rz: -a }).ball(.08, C.gold, { x: Math.sin(a) * .9, y: .5 + Math.cos(a) * .85, z: -.13, seg: 8 }); } return k; },
  anchor: k => k.box(.13, 1.1, .13, C.iron, { y: .15 }).ring(.13, .04, C.iron, { y: 1.35 }).box(.7, .1, .1, C.iron, { y: 1 }).ring(.45, .07, C.iron, { y: .55, arc: Math.PI, rz: Math.PI }), wheel: k => { k.ring(.45, .06, C.wood, { y: .7 }).ball(.12, C.gold, { y: .7 }); for (let i = 0; i < 4; i++) k.box(.06, 1.35, .06, C.wood, { y: .7, rz: i * .785, mid: 1 }); return k; }, fossil: k => { for (let i = 0; i < 20; i++) { const a = i * .5, r = .05 + i * .024; k.ball(.05 + i * .009, i % 2 ? C.stone3 : C.stone2, { x: Math.cos(a) * r, y: .6 + Math.sin(a) * r, seg: 8 }); } return k.box(.7, .1, .4, C.wood); },
  compass: k => k.cyl(.45, .45, .16, C.gold, { y: .3, rx: 1, mid: 1, seg: 24 }).cyl(.38, .38, .17, C.white, { y: .31, rx: 1, mid: 1, seg: 24 }).box(.08, .03, .6, C.red, { y: .42, z: .05, rx: 1, ry: 0 }), pearl: k => k.ball(.42, C.white, { y: .2, s: [1, .4, .9] }).ball(.42, C.pink, { y: .55, z: -.3, s: [1, .28, .9], rx: -.9 }).ball(.17, '#ffffff', { y: .42, glow: .35 }),
};
export const treasure = id => { const k = new Kit(); TREASURE[id](k); return k.done(); };

// ---------------------------------------------------------------- small things
export function well() { const k = new Kit(); k.cyl(2.7, 2.9, .5, C.white, { seg: 8 }).cyl(2.35, 2.35, .05, C.cobalt, { y: .48, seg: 8 }).cyl(.35, .6, 1.5, C.white, { y: .4, seg: 10 }).lathe([[.01, 0], [.3, .02], [1, .35], [1.05, .45], [.01, .3]], C.white, { y: 1.7 }).ball(.22, C.gold, { y: 2.2 }); for (let i = 0; i < 8; i++) k.ball(.17, C.gold, { x: Math.sin(i * .785 + .39) * 2.55, y: .56, z: Math.cos(i * .785 + .39) * 2.55, seg: 8 }); return { g: k.done(), w: 5, d: 5, h: 1.6 }; }
export function furnace() {
  const k = new Kit(); k.cyl(1.5, 1.7, .35, C.stone2, { seg: 20 }).lathe([[1.35, 0], [1.4, .8], [1.1, 1.7], [.55, 2.3], [.42, 2.5], [.42, 3.4], [.55, 3.45], [.55, 3.6], [.3, 3.6]], C.clay, { y: .3 }).ring(1.38, .1, C.cobalt, { y: 1, rx: Math.PI / 2 }).ring(.48, .07, C.gold, { y: 2.9, rx: Math.PI / 2 }).arch(1, 1.05, C.dark, { y: .4, z: 1.3 }).arch(.76, .85, '#ff7a1c', { y: .42, z: 1.34, glow: 1.6 });
  k.box(1.9, .1, .8, C.wood, { x: 2.3, y: .8 }); for (const s of [-.8, .8]) k.box(.12, .8, .6, C.wood, { x: 2.3 + s }); ['#59e0ff', '#7ee08a', '#ff8fb0', '#ffd36b'].forEach((c, i) => k.lathe([[.01, 0], [.14, 0], [.17, .2], [.06, .36], [.06, .5], [.09, .52]], c, { x: 1.65 + i * .43, y: .9, glow: .3, seg: 10 })); return k.done();
}
// one palm leaf: a folded strip that arches over and ends in a point
function frond(L) { const p = [], ix = [], n = 7; for (let i = 0; i <= n; i++) { const t = i / n, w = .34 * Math.sin(Math.PI * Math.min(1, .12 + t * .88)) * (i % 2 ? 1 : .72), y = .75 * Math.sin(t * 2.1) - 1.15 * t * t, z = L * t * (1 - .15 * t * t); p.push(-w, y - w * .45, z, 0, y, z, w, y - w * .45, z); if (i < n) for (const q of [0, 1]) { const a = i * 3 + q; ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a, a + 1, a + 3, a + 1, a + 4, a + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); const f = g.toNonIndexed(); f.computeVertexNormals(); const N = f.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, N.getX(i) * .5, Math.abs(N.getY(i)) + .35, N.getZ(i) * .5); return f; }
export function palm(h = 4) { const k = new Kit(); let x = 0, y = 0; for (let i = 0; i < 7; i++) { const b = .05 + i * .03; k.cyl(.13 - i * .008, .17 - i * .008, h / 7 + .05, i % 2 ? '#8a6238' : '#9c7244', { x, y, rz: -b, seg: 8 }); x += Math.sin(b) * h / 7; y += Math.cos(b) * h / 7; } for (let i = 0; i < 10; i++) k.add(frond(1.9 + .3 * (i % 3)), i % 2 ? C.leaf : C.leaf2, { x, y: y + .1, z: 0, ry: i / 10 * 6.283 + .2, rx: (i % 3) * .1 }); for (let i = 0; i < 4; i++) k.ball(.13, '#8a4a20', { x: x + Math.sin(i * 1.57) * .2, y: y - .08, z: Math.cos(i * 1.57) * .2, seg: 8 }); return k.done(); }
export function bush(c) { const k = new Kit(); for (let i = 0; i < 6; i++) k.ball(rnd(.24, .42), i % 2 ? C.leaf : C.leaf2, { x: Math.sin(i * 1.05) * .38, y: .28 + .1 * (i % 3), z: Math.cos(i * 1.05) * .38, seg: 8 }); for (let i = 0; i < 9; i++) k.ball(.08, c, { x: Math.sin(i * 2.1) * .55, y: .42 + .22 * Math.cos(i * 3.3), z: Math.cos(i * 2.1) * .55, seg: 6 }); return k.done(); }
export function person(i) { const k = new Kit(), c = [C.cobalt, C.red, C.teal, C.pink, C.gold, C.jade, C.clay][i % 7], s = ['#c98d5e', '#8d5a3a', '#e3b085', '#6b432c'][i % 4]; k.lathe([[.01, 0], [.34, 0], [.3, .35], [.2, .85], [.1, 1], [.01, 1]], c, { seg: 12 }).ring(.25, .035, C.white, { y: .55, rx: Math.PI / 2 }).ball(.21, s, { y: 1.18 }); for (const q of [-1, 1]) k.ball(.03, C.dark, { x: q * .08, y: 1.21, z: .19, seg: 6 }).cyl(.05, .07, .5, c, { x: q * .25, y: .72, rz: q * .5, mid: 1, seg: 6 }).ball(.06, s, { x: q * .37, y: .5, seg: 6 }); if (i % 3 === 0) k.cyl(.17, .2, .2, C.red, { y: 1.32 }); else if (i % 3 === 1) k.ring(.17, .08, C.white, { y: 1.33, rx: Math.PI / 2 }).ball(.15, C.white, { y: 1.35 }); else k.ball(.23, C.dark, { y: 1.22, z: -.05, s: [1, 1, .95] }); return k.done(); }
export function scarab() { const k = new Kit(); k.ball(.42, C.gold, { y: .34, s: [.85, .6, 1.05] }).box(.03, .3, .7, C.bronze, { y: .36 }).ball(.22, C.teal, { y: .32, z: .42 }); for (const s of [-1, 1]) { k.ball(.06, '#eaffff', { x: s * .1, y: .42, z: .58, glow: .8 }); for (let i = 0; i < 3; i++) k.cyl(.03, .03, .4, C.bronze, { x: s * .42, y: .2, z: -.25 + i * .25, rz: s * .8, mid: 1, seg: 5 }); } return k.done(); }
export function wallPiece(w, h = 3) { const k = new Kit(); k.box(w, h, 1.2, C.stone2).box(w + .1, .25, 1.4, C.stone3, { y: h - .1 }); for (let i = -w / 2 + .5; i < w / 2; i += 1.1) k.box(h < 2 ? .3 : .55, h < 2 ? .22 : .5, h < 2 ? .5 : 1.25, C.stone2, { x: i, y: h + .1 }); return k.done(); }
export function gate() { const k = new Kit(); for (const s of [-1, 1]) k.box(1.6, 5, 1.8, C.stone3, { x: s * 3.1 }).tiles(1.5, 4, .92, s * 3.1).dome(.8, C.teal, { x: s * 3.1, y: 5 }); k.box(5, .9, 1.4, C.stone3, { y: 4 }).tiles(4.6, 4.3, .72); return k.done(); }
export function gateDoor() { const k = new Kit(); for (let i = 0; i < 9; i++) k.box(.52, 4, .3, i % 2 ? C.wood : '#8a5630', { x: (i - 4) * .52 }); for (const y of [.7, 2, 3.3]) k.box(4.7, .24, .4, C.iron, { y }); k.ring(.4, .09, C.gold, { y: 1.9, z: .26 }); return k.done(); }
export function mosaicTile() { const k = new Kit(); k.box(1, .16, 1, C.cobalt); for (let i = 0; i < 9; i++) k.box(.26, .08, .26, ['#59e0ff', C.white, C.gold][i % 3], { x: (i % 3 - 1) * .29, y: .13, z: ((i / 3 | 0) - 1) * .29, glow: .4 }); return k.done(); }
