// the city plan: which streets there are, where the lamps stand, what you can bump into and how to get from A to B
export const X = [0, 69, 186, 255], Z = [0, 117, 186];              // street centre lines, in metres
export const CH = 48, HN = 10.5, ROAD = 6.8, WALL = 10, WIDE = 2.6; // piece of street, half a crossing, half the road, where the houses start, how much wider than Coin Dash
export const YARD = { x0: X[1], x1: X[2], z0: Z[1], z1: Z[2] };     // the open block
export const inYard = (x, z, m = 0) => x > YARD.x0 + m && x < YARD.x1 - m && z > YARD.z0 + m && z < YARD.z1 - m;

// every street between two crossings: ax 'x' runs along x (c is its z), ax 'z' runs along z (c is its x)
export const segs = [];
const node = (i, j) => i * Z.length + j;
export const nodes = []; for (let i = 0; i < X.length; i++) for (let j = 0; j < Z.length; j++) nodes.push({ x: X[i], z: Z[j], i, j, out: [] });
for (let j = 0; j < Z.length; j++) for (let i = 0; i + 1 < X.length; i++) segs.push({ ax: 'x', c: Z[j], a0: X[i], a1: X[i + 1], n0: node(i, j), n1: node(i + 1, j), i, j });
for (let i = 0; i < X.length; i++) for (let j = 0; j + 1 < Z.length; j++) segs.push({ ax: 'z', c: X[i], a0: Z[j], a1: Z[j + 1], n0: node(i, j), n1: node(i, j + 1), i, j });
segs.forEach((s, k) => { s.k = k; s.len = s.a1 - s.a0; nodes[s.n0].out.push({ to: s.n1, seg: s, dir: 1 }); nodes[s.n1].out.push({ to: s.n0, seg: s, dir: -1 }); });
// which side of a street is open to the yard: +1, -1 or 0
export const open = s => s.ax === 'x' ? (s.a0 === YARD.x0 && (s.c === YARD.z0 ? 1 : s.c === YARD.z1 ? -1 : 0)) || 0 : (s.a0 === YARD.z0 && (s.c === YARD.x0 ? 1 : s.c === YARD.x1 ? -1 : 0)) || 0;
export const at = (s, along, side = 0) => s.ax === 'x' ? { x: along, z: s.c + side } : { x: s.c + side, z: along };

// pieces of street: position and turn of each 48 m model. Local -z runs along the street, local +x is the "side"
export const pieces = []; let kk = 0;
for (const s of segs) { const n = Math.round((s.len - 2 * HN) / CH), o = open(s); for (let k = 0; k < n; k++) { const a = s.a0 + HN + k * CH; pieces.push({ seg: s, kind: (kk++ * 2 + s.i + s.j) % 3, open: o, ...(s.ax === 'x' ? { x: a, z: s.c, r: -Math.PI / 2 } : { x: s.c, z: a + CH, r: 0 }) }); } }
// at the edge of town the missing arm of a crossing is closed by houses set back 3 m
export const BACK = 3, closers = [];
nodes.forEach((n, k) => { const e = []; if (n.j === 0) e.push(['x', -1]); if (n.j === Z.length - 1) e.push(['x', 1]); if (n.i === 0) e.push(['z', -1]); if (n.i === X.length - 1) e.push(['z', 1]);
  for (const [ax, side] of e) closers.push({ node: k, ax, side, kind: (k + (ax === 'x' ? 1 : 0)) % 3, ...(ax === 'x' ? { x: n.x - CH / 2, z: n.z + side * BACK, r: -Math.PI / 2 } : { x: n.x + side * BACK, z: n.z + CH / 2, r: 0 }) }); });
export const toWorld = (p, x, z) => p.r ? { x: p.x - z, z: p.z + x } : { x: p.x + x, z: p.z + z };
export const widen = x => Math.abs(x) < 3.3 ? x * (3.3 + WIDE) / 3.3 : x + Math.sign(x) * WIDE;

// lamps
export const lamps = [];
for (const p of pieces) for (const z of [-8, -24, -40]) for (const s of [-1, 1]) lamps.push({ ...toWorld(p, s * 6, z), y: 5.7 });
for (const c of closers) lamps.push({ ...toWorld(c, c.side * 6, -24), y: 5.7 });
export const hangs = nodes.map(n => ({ x: n.x, z: n.z, y: 7.1 })); for (const h of hangs) lamps.push({ ...h }, { x: h.x + .5, z: h.z + .5, y: 7.1, twin: 1 });
export const masts = []; for (const fx of [.26, .5, .74]) for (const z of [YARD.z0 + 22, YARD.z1 - 22]) masts.push({ x: YARD.x0 + (YARD.x1 - YARD.x0) * fx, z });
for (const m of masts) for (const s of [-1, 1]) lamps.push({ x: m.x + s * 1.1, z: m.z, y: 7.3 });
export function lampGrid() {                                         // for every 4 m square, its four nearest lamps
  const ox = X[0] - 32, oz = Z[0] - 32, w = Math.ceil((X.at(-1) + 32 - ox) / 4), h = Math.ceil((Z.at(-1) + 32 - oz) / 4), d = new Float32Array(w * 4 * h * 4);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = ox + i * 4 + 2, z = oz + j * 4 + 2; lamps.map(l => [(l.x - x) ** 2 + (l.z - z) ** 2, l]).sort((a, b) => a[0] - b[0]).slice(0, 4).forEach(([, l], k) => d.set([l.x, l.y, l.z, 1], (j * w * 4 + i * 4 + k) * 4)); }
  return { d, w: w * 4, h, ox, oz };
}

// ramps in the yard: x, z, turn (the way you drive up), 3.2 m wide, 5 m long
export const RL = 5, RW = 3.2, RH = 1.15;
const cx = (YARD.x0 + YARD.x1) / 2, cz = (YARD.z0 + YARD.z1) / 2;
export const ramps = [{ x: cx - 12, z: cz, r: -Math.PI / 2 }, { x: cx + 14, z: cz, r: Math.PI / 2 }, { x: cx - 30, z: cz + 4, r: 0 }, { x: cx + 31, z: cz - 3, r: Math.PI }];
ramps.forEach(r => { r.fx = -Math.sin(r.r); r.fz = -Math.cos(r.r); });
export function ground(x, z) {                                       // height, and the slope along the ramp if there is one
  if (inYard(x, z, 8)) for (const r of ramps) { const dx = x - r.x, dz = z - r.z, a = dx * r.fx + dz * r.fz, b = dx * -r.fz + dz * r.fx; if (Math.abs(a) <= RL / 2 && Math.abs(b) <= RW / 2 + .25) { const t = (a + RL / 2) / RL; return { y: RH * t ** 1.35 + .03, ramp: r, slope: RH * 1.35 * t ** .35 / RL }; } }
  const near = (v, L) => Math.min(...L.map(c => Math.abs(v - c))), road = near(x, X) < ROAD || near(z, Z) < ROAD; return { y: road ? 0 : .15, ramp: null, slope: 0 };
}

// solid things, all as boxes: [x0, x1, z0, z1]
export const walls = [], things = [];
export function solids(colliders) {
  for (let i = 0; i + 1 < X.length; i++) for (let j = 0; j + 1 < Z.length; j++) if (X[i] !== YARD.x0 || Z[j] !== YARD.z0) walls.push([X[i] + WALL, X[i + 1] - WALL, Z[j] + WALL, Z[j + 1] - WALL]);
  for (const s of segs) { const o = s.ax === 'x' ? (s.c === Z[0] ? -1 : s.c === Z.at(-1) ? 1 : 0) : (s.c === X[0] ? -1 : s.c === X.at(-1) ? 1 : 0); if (!o) continue; const a = s.c + o * WALL, b = s.c + o * 24, r = [Math.min(a, b), Math.max(a, b)], l = [s.a0 + HN, s.a1 - HN]; walls.push(s.ax === 'x' ? [...l, ...r] : [...r, ...l]); }
  for (const c of closers) { const n = nodes[c.node], q = (c.ax === 'x' ? n.z : n.x), a = q + c.side * (WALL + BACK), b = q + c.side * 26, r = [Math.min(a, b), Math.max(a, b)], m = c.ax === 'x' ? n.x : n.z, l = [m - 14, m + 14]; walls.push(c.ax === 'x' ? [...l, ...r] : [...r, ...l]); }
  const put = (p, c, f) => { for (const [x, z, hx, hz] of c) { if (!f(x, z)) continue; const w = toWorld(p, widen(x), z), a = p.r ? [hz, hx] : [hx, hz]; things.push([w.x - a[0], w.x + a[0], w.z - a[1], w.z + a[1]]); } };
  for (const p of pieces) put(p, colliders['street' + p.kind], x => !p.open || Math.sign(x) !== p.open || Math.abs(x) < 5.5);
  for (const c of closers) put(c, colliders['street' + c.kind], (x, z) => Math.sign(x) === c.side && Math.abs(z + 24) < 10);
  for (const m of masts) things.push([m.x - .22, m.x + .22, m.z - .22, m.z + .22]);
}

// shortest way through the streets, as a list of crossings
export function nearest(x, z) { let b = null, bd = 1e9; for (const s of segs) { const a = s.ax === 'x' ? x : z, o = s.ax === 'x' ? z : x, d = Math.hypot(o - s.c, Math.max(0, s.a0 - a, a - s.a1)); if (d < bd) { bd = d; b = s; } } return b; }
export function route(from, to) {
  const s = nearest(from.x, from.z), t = nearest(to.x, to.z); if (s === t || inYard(from.x, from.z, 8) && inYard(to.x, to.z, -8)) return [];
  const D = nodes.map(() => 1e9), P = [], open = [0, 1].map(k => k ? s.n1 : s.n0); for (const n of open) D[n] = Math.hypot(nodes[n].x - from.x, nodes[n].z - from.z);
  const todo = new Set(nodes.keys()); while (todo.size) { let u = -1; for (const n of todo) if (u < 0 || D[n] < D[u]) u = n; todo.delete(u); for (const o of nodes[u].out) { const d = D[u] + o.seg.len; if (d < D[o.to]) { D[o.to] = d; P[o.to] = u; } } }
  const e = [t.n0, t.n1].sort((a, b) => D[a] + Math.hypot(nodes[a].x - to.x, nodes[a].z - to.z) - D[b] - Math.hypot(nodes[b].x - to.x, nodes[b].z - to.z))[0], L = []; for (let n = e; n !== undefined; n = P[n]) L.unshift(nodes[n]);
  if (L.length > 0 && Math.hypot(L[0].x - from.x, L[0].z - from.z) < 9) L.shift(); return L;
}

// every shop front you can walk into: which side of the street model, how far along, which shop
const FRONT = [[[-1, -3.25, 'cafe'], [-1, -9.75, 'books'], [-1, -18, 'bank'], [-1, -26.25, 'market'], [-1, -32.75, 'phones'], [-1, -42, 'arcade'], [1, -2.75, 'bakery'], [1, -8.25, 'clothes'], [1, -39, 'books']],
  [[-1, -5.5, 'clothes'], [-1, -20.75, 'bakery'], [-1, -27, 'phones'], [-1, -33, 'books'], [1, -3.25, 'market'], [1, -9.75, 'cafe'], [1, -18.5, 'arcade'], [1, -27.5, 'bakery'], [1, -34.5, 'clothes'], [1, -43, 'bank']],
  [[-1, -10.5, 'clothes'], [-1, -19, 'market'], [-1, -27.25, 'cafe'], [-1, -33.75, 'books'], [-1, -42.5, 'arcade'], [1, -6, 'bank'], [1, -15, 'bakery'], [1, -39, 'books'], [1, -45, 'market']]];
export const doors = pieces.flatMap(p => FRONT[p.kind].filter(f => f[0] !== p.open).map(([s, z, kind]) => { const a = toWorld(p, s * 9.15, z), b = toWorld(p, s * 6, z); return { ...a, kind, h: Math.atan2(-(b.x - a.x), -(b.z - a.z)) }; }));
// a free place on the pavement, as close as possible to the one asked for
export const free = (s, a, side, half, w = .5) => { for (let i = 0; i < 40; i++) { const t = a + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .8, p = at(s, t, side), hx = s.ax === 'x' ? half : w, hz = s.ax === 'x' ? w : half; if (t < s.a0 + HN + half || t > s.a1 - HN - half) continue; if (!things.some(b => p.x + hx > b[0] && p.x - hx < b[1] && p.z + hz > b[2] && p.z - hz < b[3]) && !doors.some(d => Math.hypot(d.x - p.x, d.z - p.z) < half + .8)) return { ...p, a: t }; } return { ...at(s, a, side), a }; };
