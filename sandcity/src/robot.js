// The little robot, with a glass sand tank on its back and a vacuum in its hands.
import * as T from 'three';
import D from './robotdata.js';
import { Kit, C } from './kit.js';
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), S = Math.sin, K = Math.cos;
function geo(n) {
  const m = D[n], g = new T.BufferGeometry(), p = new Int16Array(bytes(m.p).buffer), f = Float32Array.from(p, v => v / 32767 * m.k), c = bytes(m.c), k = bytes(m.m), N = f.length / 3, col = new Float32Array(N * 3), gl = new Float32Array(N);
  for (let i = 0; i < N; i++) { for (let j = 0; j < 3; j++) { const v = c[i * 4 + j] / 255; col[i * 3 + j] = v * v * (.45 + .55 * c[i * 4 + 3] / 255); } gl[i] = k[i * 4 + 2] / 255 * 4; }
  g.setAttribute('position', new T.BufferAttribute(f, 3)); g.setAttribute('normal', new T.BufferAttribute(Float32Array.from(new Int8Array(bytes(m.n).buffer), v => v / 127), 3)); g.setAttribute('uv', new T.BufferAttribute(Float32Array.from(new Uint16Array(bytes(m.u).buffer), v => v / 65535), 2)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setAttribute('glow', new T.BufferAttribute(gl, 1)); g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(m.i).buffer), 1)); return g;
}
function faceTex(mode) { const c = document.createElement('canvas'); c.width = 256; c.height = 192; const g = c.getContext('2d'); g.fillStyle = '#04100f'; g.fillRect(0, 0, 256, 192); g.fillStyle = g.strokeStyle = '#36ffd8'; g.lineWidth = 9; g.lineCap = 'round'; const X = q => 128 + q * 98, Y = q => 96 - q * 97; for (const s of [-1, 1]) { g.beginPath(); if (mode === 1) { g.moveTo(X(s * .4) - 15, Y(.12)); g.lineTo(X(s * .4) + 15, Y(.12)); g.stroke(); } else { g.ellipse(X(s * .4), Y(.12), 16, 22, 0, 0, 7); g.fill(); } } g.beginPath(); if (mode === 2) { g.arc(128, Y(-.2), 17, 0, Math.PI); g.fill(); } else { g.arc(128, Y(-.16), 15, .5, Math.PI - .5); g.stroke(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }
export function makeRobot(mat) {
  const faces = [0, 1, 2].map(faceTex), fm = new T.MeshStandardMaterial({ color: '#000', roughness: .25, emissive: '#fff', emissiveMap: faces[0], emissiveIntensity: 1.3 });
  const m = n => { const o = new T.Mesh(geo(n), n === 'face' ? fm : mat); o.castShadow = true; return o; }, at = (p, x, y, z, ...k) => { const g = new T.Group(); g.position.set(x, y, z); if (k.length) g.add(...k); p.add(g); return g; };
  const R = new T.Group(), turn = at(R, 0, 0, 0), hip = at(turn, 0, .53, 0), chest = at(hip, 0, 0, 0, m('torso')), head = at(chest, 0, .5, 0, m('head'), m('face'));
  const arm = s => { const u = at(chest, s * .235, .37, 0, m('uarm')); return [u, at(u, 0, -.17, 0, m('farm'))]; }, leg = s => { const u = at(hip, s * .105, .02, 0, m('thigh')); return [u, at(u, 0, -.2, 0, m('shin'))]; }, [aL, fL] = arm(-1), [aR, fR] = arm(1), [tL, sL] = leg(-1), [tR, sR] = leg(1);
  // everything below faces +z, turned to the robot's own front by "back"
  turn.rotation.y = Math.PI; const gear = new T.Group(); R.add(gear); const k = new Kit(); k.cyl(.2, .2, .07, C.bronze, { y: .48, z: -.32 }).cyl(.2, .2, .07, C.bronze, { y: 1.02, z: -.32 }).ring(.19, .03, C.gold, { y: .78, z: -.32, rx: Math.PI / 2 }); const pts = [[.16, .95, -.3], [.34, .85, -.1], [.33, .55, .2], [.16, .34, .55], [0, .2, .85]].map(p => new T.Vector3(...p)); k.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 18, .055, 8), '#33476b').add(new T.CylinderGeometry(.09, .34, .3, 16), C.cobalt, { y: .15, z: .98, rx: -.5 }).ring(.32, .035, C.gold, { y: .06, z: 1.05, rx: Math.PI / 2 - .5 }); const gm = new T.Mesh(k.done(), mat); gm.castShadow = true; gear.add(gm);
  const glass = new T.Mesh(new T.CylinderGeometry(.19, .19, .48, 16), new T.MeshStandardMaterial({ color: '#bfeaf5', transparent: true, opacity: .28, roughness: .05, metalness: .2 })); glass.position.set(0, .785, -.32); const sand = new T.Mesh(new T.CylinderGeometry(.165, .165, .46, 14).translate(0, .23, 0), new T.MeshStandardMaterial({ color: '#f0a63c', roughness: .9 })); sand.position.set(0, .555, -.32); gear.add(sand, glass);
  let ph = 0, run = 0, blink = 2, joy = 0; return { R, hip, gear, joy(t = 1) { joy = t; }, update(sp, load, d, t) {
    run += (Math.min(1, sp / 3) - run) * (1 - Math.exp(-10 * d)); ph += d * (4 + sp * 1.5) * (run > .02 ? 1 : 0); joy = Math.max(0, joy - d); const a = ph, r = run, j = Math.min(1, joy * 3); sand.scale.y = Math.max(.001, load); sand.visible = load > .01;
    hip.position.y = .53 + Math.abs(S(a)) * .05 * r + S(t * 2.4) * .012 + Math.abs(S(t * 9)) * .2 * j; hip.rotation.set(-.12 * r, S(a) * .07 * r, 0); head.rotation.set(.1 * r, S(t * .7) * .12 * (1 - r), 0);
    const th = (u, f, p) => { u.rotation.x = r * (S(p) * .8 + .1); f.rotation.x = -r * Math.max(.1, .6 - K(p) * .7); }; th(tL, sL, a); th(tR, sR, a + Math.PI); for (const [u, f, s] of [[aL, fL, -1], [aR, fR, 1]]) { u.rotation.set(.75 * (1 - j) + 2.6 * j, 0, s * (.18 + .4 * j)); f.rotation.x = .5 * (1 - j); }
    gear.position.y = Math.abs(S(a)) * .02 * r; blink -= d; if (blink < -.12) blink = 1.5 + Math.random() * 3; fm.emissiveMap = faces[j > .2 ? 2 : blink < 0 ? 1 : 0];
  } };
}
