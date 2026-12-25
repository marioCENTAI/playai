// Rico the snake: a path of floor cells, a skin pulled along that path, and a head that looks, opens its mouth and flicks its tongue
import { Mesh, Group, BufferGeometry, BufferAttribute, DynamicDrawUsage, Vector3, Matrix4 } from 'three';
import { dynamic, shadowMat, clamp, lerp } from './engine.js';
export const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const RINGS = 340, SEG = 16, NECK = .36, sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export class Rico {
  constructor(G, root) {
    const g = this.geo = new BufferGeometry(), n = (RINGS + 1) * (SEG + 1); this.P = new Float32Array(n * 3); this.N = new Float32Array(n * 3); this.V = new Float32Array(n * 2);
    for (const [k, a, c] of [['position', this.P, 3], ['normal', this.N, 3], ['uv', this.V, 2]]) g.setAttribute(k, new BufferAttribute(a, c).setUsage(DynamicDrawUsage)); g.setAttribute('tint', new BufferAttribute(new Float32Array(n * 4).fill(1), 4)); g.setAttribute('kind', new BufferAttribute(new Float32Array(n * 4), 4));
    const ix = []; for (let i = 0; i < RINGS; i++) for (let j = 0; j < SEG; j++) { const a = i * (SEG + 1) + j, b = a + SEG + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); } g.setIndex(ix);
    this.skin = dynamic({ body: 1 }); this.mat = dynamic({}); this.body = new Mesh(g, this.skin); this.body.frustumCulled = false;
    this.H = new Group(); this.jaw = new Mesh(G.jaw, this.mat); this.skull = new Mesh(G.skull, this.mat); this.tongue = new Mesh(G.tongue, this.mat); this.H.add(this.skull, this.jaw, this.tongue); root.add(this.body, this.H);
    this.sh = [new Mesh(g, shadowMat), new Mesh(G.skull, shadowMat), new Mesh(G.jaw, shadowMat)]; this.sh.forEach((m, i) => { m.frustumCulled = false; m.renderOrder = 2; if (i) m.matrixAutoUpdate = false; root.add(m); });
    this.head = { x: 0, y: .3, z: 0, dx: 0, dz: 1 }; this.open = 0; this.flick = 2; this.bul = []; this.L = 4; this.yaw = 0;
  }
  reset(C) { this.c = C.map(([x, z, out], i) => ({ x, z, out, in: i ? C[i - 1][2] : out })); this.k0 = 0; this.L = 4; this.bul = []; this.open = 0; }
  top() { return this.k0 + this.c.length - 1; } cell() { return this.c[this.c.length - 1]; }
  push(x, z, d) { const c = { x, z, in: d, out: d }; this.c.push(c); if (this.c.length > 420) { this.c.splice(0, 60); this.k0 += 60; } return c; }
  on(x, z, len) { for (let i = this.c.length - 1; i >= 0 && i >= this.c.length - len; i--) if (this.c[i].x === x && this.c[i].z === z) return true; return false; }
  hits(len) { const h = this.cell(), n = this.c.length; for (let i = n - 2; i >= 0 && i > n - len; i--) if (this.c[i].x === h.x && this.c[i].z === h.z) return true; return false; }
  swallow() { this.bul.push(0); }
  at(q, o) {                                                     // the point on the path at q cells, and the way it points
    let k = Math.floor(q) - this.k0, f; const n = this.c.length; if (k < 0) { f = q - this.k0; k = 0; } else if (k >= n) { f = q - this.k0 - n + 1; k = n - 1; } else f = q - this.k0 - k; const c = this.c[k], a = DIRS[c.in], b = DIRS[c.out], x = c.x + .5, z = c.z + .5;
    if (c.in === c.out || f < 0) { o.x = x + a[0] * (f - .5); o.z = z + a[1] * (f - .5); o.dx = a[0]; o.dz = a[1]; }
    else if (f > 1) { o.x = x + b[0] * (f - .5); o.z = z + b[1] * (f - .5); o.dx = b[0]; o.dz = b[1]; }
    else { const t = f * Math.PI / 2, s = Math.sin(t), u = Math.cos(t); o.x = x + (b[0] - a[0]) / 2 - b[0] / 2 * u + a[0] / 2 * s; o.z = z + (b[1] - a[1]) / 2 - b[1] / 2 * u + a[1] / 2 * s; o.dx = a[0] * u + b[0] * s; o.dz = a[1] * u + b[1] * s; }
    const w = Math.sin(q * 2.05) * .075 * this.wave; o.x += -o.dz * w; o.z += o.dx * w; return o;
  }
  update({ q, len, near, lift, stun, blink, t }, d) {
    this.wave = 1; this.L = lerp(this.L, len, 1 - Math.exp(-(len < this.L ? 5 : 7) * d)); this.q = q; const L = this.L, o = {}, h = {}, qn = q - NECK, n = Math.min(RINGS, Math.ceil(L / .085)), P = this.P, N = this.N, V = this.V;
    for (let i = this.bul.length - 1; i >= 0; i--) { this.bul[i] += d * 7; if (this.bul[i] > L) this.bul.splice(i, 1); }
    const up = s => .255 + lift * .66 * sm(1.15, .1, s) + .07 * sm(.9, 0, s), back = s => lift * .34 * Math.sin(clamp(1 - s / 1.2, 0, 1) * Math.PI) ;
    this.at(qn, h); const tw = lift * Math.sin(t * .9) * .10 + (stun ? Math.sin(t * 17) * .10 : 0); let py = 0, pr = 0, v = 0; const pts = this.pts = [];
    for (let i = 0; i <= RINGS; i++) {
      const u = Math.min(i, n) / n, s = u * L; this.at(qn - s, o); let r = .285 - .03 * sm(.5, .05, s) - .02 * sm(0, .2, .3 - s); r *= Math.pow(clamp((L - s) / Math.min(2.4, L * .62), 0, 1), .72); r = Math.max(r, .012); for (const b of this.bul) r += .085 * Math.exp(-(((s - b) / .24) ** 2)) * sm(L, L - 1, s);
      let y = r * .93 + (up(s) - .255) * sm(.05, .2, r); const bx = back(s), x = o.x - o.dx * bx * -.0 + h.dz * tw * sm(1, 0, s), z = o.z - h.dx * tw * sm(1, 0, s);
      const ds = L / n, sl = i ? (py - y) / ds : 0; const m = Math.hypot(1, sl), tx = o.dx / m, ty = sl / m, tz = o.dz / m, ux = -o.dx * ty, uy = 1 / m, uz = -o.dz * ty, lx = o.dz, lz = -o.dx, dr = clamp((pr - r) / ds, -1, 1) * (i ? 1 : 0);
      py = y; pr = r; for (let j = 0; j <= SEG; j++) { const a = j / SEG * 2 * Math.PI - Math.PI, sa = Math.sin(a), ca = Math.cos(a), nx = lx * sa + ux * ca, ny = uy * ca, nz = lz * sa + uz * ca, fl = ca < 0 ? .93 : 1; P[v * 3] = x + nx * r; P[v * 3 + 1] = Math.max(.012, y + ny * r * fl); P[v * 3 + 2] = z + nz * r; const e = Math.hypot(1, dr); N[v * 3] = (nx - tx * dr) / e; N[v * 3 + 1] = (ny - ty * dr) / e; N[v * 3 + 2] = (nz - tz * dr) / e; V[v * 2] = s; V[v * 2 + 1] = j / SEG; v++; }
      if (i <= n) pts.push(x, z, r, y - r);
    }
    for (const k of ['position', 'normal', 'uv']) this.geo.attributes[k].needsUpdate = true; this.geo.setDrawRange(0, n * SEG * 6);
    const y = up(0) + .05 + (lift ? Math.sin(t * 1.7) * .02 * lift : 0); const hx = P[SEG / 2 * 3], H = this.H; h.x += h.dz * tw; h.z -= h.dx * tw; this.head.x = h.x; this.head.y = y; this.head.z = h.z; this.head.dx = h.dx; this.head.dz = h.dz;
    H.position.set(h.x + h.dx * .16, y, h.z + h.dz * .16); const yaw = Math.atan2(-h.dx, -h.dz); this.at(q + .05, o); let ah = Math.atan2(-o.dx, -o.dz) - yaw; ah = Math.atan2(Math.sin(ah), Math.cos(ah)); H.rotation.set(lift * -.02 + (stun ? .10 : 0), yaw + ah * .7 - tw * .8 + (stun ? Math.sin(t * 13) * .25 : 0) + lift * (.22 + Math.sin(t * .6) * .16), lift * Math.sin(t * .8) * .10 + (stun ? Math.sin(t * 9) * .15 : 0), 'YXZ'); H.scale.setScalar(1.04);
    const want = stun ? .16 : near < 1.9 ? 1 - near / 2.6 : 0; this.open = lerp(this.open, want, 1 - Math.exp(-16 * d)); this.jaw.rotation.x = -this.open * .62; this.jaw.position.set(0, -.012, 0); this.skull.rotation.x = this.open * .20;
    this.flick -= d; if (this.flick < -.75) this.flick = 1.2 + Math.random() * 2.6; const f = stun ? .8 : this.flick < 0 && this.open < .15 ? Math.sin(-this.flick / .75 * Math.PI) : 0; this.tongue.position.set(0, -.045 + this.open * .02, -.16 - f * .40); this.tongue.rotation.x = Math.sin(t * 34) * .16 * f - .08; this.tongue.visible = f > .02 || this.open > .1;
    const vis = !(blink && Math.floor(t * 11) % 2); this.body.visible = H.visible = vis; H.updateMatrixWorld(true); this.sh[1].matrix.copy(this.skull.matrixWorld); this.sh[2].matrix.copy(this.jaw.matrixWorld);
  }
  each(gap, f) { const p = this.pts, k = Math.max(1, Math.round(gap / (this.L / (p.length / 4)))); for (let i = 0; i < p.length / 4; i += k) f(p[i * 4], p[i * 4 + 1], Math.max(.1, p[i * 4 + 2]), p[i * 4 + 3]); }
}
