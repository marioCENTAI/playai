// how the cars move: the player's car, the traffic and the collectors
import { clamp, lerp } from './engine.js';
import { nodes, segs, at, HN, walls, things, ground, YARD, inYard, route, nearest } from './map.js';
export const wrap = a => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;

export function makeCar(o = {}) { return { x: 0, z: 0, y: 0, h: 0, vx: 0, vz: 0, vy: 0, vf: 0, vl: 0, steer: 0, air: false, airT: 0, pitch: 0, roll: 0, spin: 0, bob: 0, top: 17, acc: 13, grip: 7.5, r: .92, hl: 1.02, ...o }; }
// solid boxes close to somebody, looked up again every few metres
export function close(c, extra) { if (c.room !== extra || Math.hypot(c.x - (c.lx ?? 1e9), c.z - (c.lz ?? 1e9)) > 5) { c.room = extra; c.lx = c.x; c.lz = c.z; c.list = []; for (const L of extra ? [extra] : [walls, things]) for (const b of L) if (c.x > b[0] - 9 && c.x < b[1] + 9 && c.z > b[2] - 9 && c.z < b[3] + 9) c.list.push(b); } return c.list; }
// c: { gas, brake, steer -1..1 (left is +1), drift, boost }
export function drive(c, k, d, hit) {
  const fx = -Math.sin(c.h), fz = -Math.cos(c.h), rx = Math.cos(c.h), rz = -Math.sin(c.h); let vf = c.vx * fx + c.vz * fz, vl = c.vx * rx + c.vz * rz;
  c.steer = lerp(c.steer, k.steer, 1 - Math.exp(-(Math.abs(k.steer) > Math.abs(c.steer) ? 9 : 13) * d)); const top = c.top + (k.boost ? c.bike ? 4.6 : 8.5 : 0), sp = Math.abs(vf); c.drift = k.drift && sp > 5 && !c.air;
  if (!c.air) {
    if (k.gas) vf += (k.boost ? c.bike ? 13 : 26 : c.acc) * Math.max(-1, 1 - vf / top) * d * (vf < 0 ? 2.2 : 1); if (k.brake) vf = vf > .3 ? Math.max(0, vf - 27 * d) : Math.max(-6.5, vf - 9 * d); if (!k.gas && !k.brake) vf *= Math.exp(-.75 * d); if (vf > top) vf = lerp(vf, top, 1 - Math.exp(-2.5 * d)); if (c.drift) vf *= Math.exp(-.42 * d);
    const yaw = 3.1 * Math.min(sp / 5.5, 1) / (1 + sp * .050) * Math.sign(vf || 1) * (c.drift ? 1.42 : 1); c.h += c.steer * yaw * d; c.yaw = c.steer * yaw;
    const g = c.drift ? 1.9 : c.grip, was = vl; vl *= Math.exp(-g * d); vf += Math.sign(vf) * (Math.abs(was) - Math.abs(vl)) * .35;
  } else c.h += c.steer * .6 * d;
  const fx2 = -Math.sin(c.h), fz2 = -Math.cos(c.h), rx2 = Math.cos(c.h), rz2 = -Math.sin(c.h); if (!c.air) { const sx = c.vx, sz = c.vz; void sx; void sz; } c.vf = vf; c.vl = vl;
  c.vx = fx * vf + rx * vl; c.vz = fz * vf + rz * vl;
  const px = c.x, pz = c.z; c.x += c.vx * d; c.z += c.vz * d;
  // walls and things: the car is two circles, one at each end
  for (const b of c.main ? close(c) : walls) for (const s of [1, -1]) {
    const cx = c.x + fx2 * c.hl * s, cz = c.z + fz2 * c.hl * s, qx = clamp(cx, b[0], b[1]), qz = clamp(cz, b[2], b[3]); let dx = cx - qx, dz = cz - qz, q = Math.hypot(dx, dz); if (q >= c.r) continue;
    if (q < 1e-4) { const e = [cx - b[0], b[1] - cx, cz - b[2], b[3] - cz], m = e.indexOf(Math.min(...e)); dx = m === 0 ? -1 : m === 1 ? 1 : 0; dz = m === 2 ? -1 : m === 3 ? 1 : 0; q = -e[m]; } else { dx /= q; dz /= q; }
    if (c.y > 1 && b[1] - b[0] < 3 && b[3] - b[2] < 4) continue; push(c, dx, dz, c.r - q, s, .28, hit);
  }
  // height
  const g = ground(c.x, c.z); if (!c.air) {
    const rise = g.y - c.y; if (g.ramp && rise > .5) { c.x = px; c.z = pz; push(c, -g.ramp.fx * -1, -g.ramp.fz * -1, 0, 1, .4, hit); }
    else if (g.ramp) { const sl = g.slope * (fx2 * g.ramp.fx + fz2 * g.ramp.fz); c.vy = Math.max(0, sl * c.vf); c.y = Math.max(g.y, c.y - 9 * d); c.on = sl; }
    else if (rise < -.25) { c.air = true; c.airT = 0; c.on = 0; } else { c.y = lerp(c.y, g.y, 1 - Math.exp(-18 * d)); if (Math.abs(rise) > .08) c.bob = Math.min(1, Math.abs(c.vf) / 14); c.vy = 0; c.on = 0; }
  }
  c.landed = 0; if (c.air) { c.airT += d; c.vy -= 17 * d; c.y += c.vy * d; if (c.y <= g.y && c.vy < 0) { if (g.y - c.y > .7 && g.ramp) { c.x = px; c.z = pz; c.vx *= .3; c.vz *= .3; } else { c.y = g.y; c.air = false; c.landed = c.airT; c.bob = 1.6; c.vy = 0; } } }
  // body lean, only for the eye
  c.bob *= Math.exp(-6 * d); const aim = c.air ? clamp(c.vy * .035, -.18, .3) : c.on ? Math.atan(c.on) : clamp((k.gas ? 1 - vf / top : 0) * .045 - (k.brake && vf > 2 ? .055 : 0), -.07, .07); c.pitch = lerp(c.pitch, aim, 1 - Math.exp(-(c.on ? 16 : 7) * d)); c.roll = lerp(c.roll, c.bike ? clamp(c.steer * sp * .058, -.5, .5) : clamp(c.steer * sp * -.0052 - vl * .006, -.13, .13), 1 - Math.exp(-8 * d)); c.spin -= vf * d / .33;
}
export function push(c, nx, nz, deep, end, bounce, hit) {
  c.x += nx * deep; c.z += nz * deep; const vn = c.vx * nx + c.vz * nz; if (vn < 0) { c.vx -= nx * vn * (1 + bounce); c.vz -= nz * vn * (1 + bounce); const tx = -nz, tz = nx, vt = c.vx * tx + c.vz * tz; c.vx -= tx * vt * .10 * Math.min(1, -vn / 6); c.vz -= tz * vt * .10 * Math.min(1, -vn / 6);
    const side = (Math.cos(c.h) * nx - Math.sin(c.h) * nz) * end; c.h += -side * Math.min(-vn, 8) * .012; hit?.(-vn, nx, nz); }
}

// ---------------------------------------------------------------- traffic follows the streets, right-hand side, and turns where it likes
const LANE = 3.9; export const KINDS = { taxi: { l: 2.25, w: .95, v: 8.2 }, van: { l: 2.5, w: 1.02, v: 7.4 }, bus: { l: 4.7, w: 1.12, v: 6.4 } };
const lane = (s, dir, along) => at(s, along, (s.ax === 'x' ? 1 : -1) * dir * LANE);
const ends = (s, dir) => dir > 0 ? [s.a0 + HN, s.a1 - HN] : [s.a1 - HN, s.a0 + HN];
export function makeTraffic(list, rnd) {
  const used = []; return list.map(kind => { let s, dir, a, p, n = 0; do { s = segs[Math.floor(rnd() * segs.length)]; dir = rnd() < .5 ? 1 : -1; a = s.a0 + HN + 4 + rnd() * (s.len - 2 * HN - 8); p = lane(s, dir, a); } while (n++ < 60 && used.some(q => Math.hypot(q.x - p.x, q.z - p.z) < 20)); used.push(p);
    const K = KINDS[kind], t = { kind, ...K, seg: s, dir, a, turn: null, x: p.x, z: p.z, h: 0, sp: K.v * .7, ox: 0, oz: 0, ux: 0, uz: 0, tilt: 0, wait: 0, stun: 0, near: 9 }; t.h = s.ax === 'x' ? (dir > 0 ? -Math.PI / 2 : Math.PI / 2) : (dir > 0 ? Math.PI : 0); return t; });
}
const bez = (t, u) => { const v = 1 - u, { p, m, q } = t; return { x: v * v * p.x + 2 * u * v * m.x + u * u * q.x, z: v * v * p.z + 2 * u * v * m.z + u * u * q.z }; };
export function stepTraffic(L, me, d, rnd) {
  for (const t of L) {
    const fx = -Math.sin(t.h), fz = -Math.cos(t.h); let want = t.v * (t.turn ? .72 : 1), block = false;
    for (const o of [...L, ...me]) { if (o === t || !o) continue; const dx = o.x - t.x, dz = o.z - t.z; if (Math.abs(dx) > 22 || Math.abs(dz) > 22) continue; const f = dx * fx + dz * fz, s = Math.abs(dx * fz - dz * fx), gap = f - t.l - (o.l || 1.9); if (f > 0 && s < (o.idle ? 1.5 : 1.9) && gap < 6) { const same = Math.cos((o.h || 0) - t.h) > -.4 || me.includes(o); if (!same && s > 1.6) continue; want = Math.min(want, Math.max(0, gap - 1.6) * 1.7); if (gap < 2.4) block = o; } }
    if (block) { t.wait += d; if (me[0] === block && t.wait > 1.4 && !t.honk) { t.honk = 1; t.toot = 1; } if (t.wait > 3.4 && block !== me[0]) want = t.v * .55; } else { t.wait = Math.max(0, t.wait - d * 2); if (t.wait === 0) t.honk = 0; }
    if (t.stun > 0) { t.stun -= d; want = 0; } t.brake = want < t.sp - .6; t.sp += clamp(want - t.sp, -16 * d, 5 * d); let move = t.sp * d, bx, bz, h;
    if (!t.turn) {
      t.a += move * t.dir; const e = ends(t.seg, t.dir)[1]; if ((e - t.a) * t.dir <= 0) { const n = t.dir > 0 ? t.seg.n1 : t.seg.n0, opts = nodes[n].out.filter(o => o.seg !== t.seg), o = opts[Math.floor(rnd() * opts.length)], p = lane(t.seg, t.dir, e), b = ends(o.seg, o.dir)[0], q = lane(o.seg, o.dir, b), m = t.seg.ax === o.seg.ax ? { x: (p.x + q.x) / 2, z: (p.z + q.z) / 2 } : t.seg.ax === 'x' ? { x: q.x, z: p.z } : { x: p.x, z: q.z }; t.turn = { p, q, m, o, b, u: 0, len: Math.hypot(p.x - m.x, p.z - m.z) * .8 + Math.hypot(q.x - m.x, q.z - m.z) * .8 + 1 }; }
      const p = lane(t.seg, t.dir, t.a); bx = p.x; bz = p.z; h = t.seg.ax === 'x' ? (t.dir > 0 ? -Math.PI / 2 : Math.PI / 2) : (t.dir > 0 ? Math.PI : 0);
    } else { const T = t.turn; T.u = Math.min(1, T.u + move / T.len); const p = bez(T, T.u), q = bez(T, Math.min(1.02, T.u + .02)); bx = p.x; bz = p.z; h = Math.atan2(-(q.x - p.x), -(q.z - p.z)); if (T.u >= 1) { t.seg = T.o.seg; t.dir = T.o.dir; t.a = T.b; t.turn = null; } }
    t.h += wrap(h - t.h) * (1 - Math.exp(-14 * d)); t.ux *= Math.exp(-4 * d); t.uz *= Math.exp(-4 * d); t.ox += t.ux * d; t.oz += t.uz * d; if (t.stun <= 0) { t.ox *= Math.exp(-1.5 * d); t.oz *= Math.exp(-1.5 * d); } t.x = bx + t.ox; t.z = bz + t.oz; t.tilt *= Math.exp(-4 * d);
  }
}
// car against car: circles along the length of the other one
export function meet(c, o, d, hit) {
  const R = c.r + o.w; if (Math.abs(o.x - c.x) > 9 || Math.abs(o.z - c.z) > 9 || c.y > 1.5) return; const fx = -Math.sin(o.h), fz = -Math.cos(o.h), n = o.l > 3 ? 4 : 3, cx = -Math.sin(c.h) * c.hl, cz = -Math.cos(c.h) * c.hl; let min = 99;
  for (let i = 0; i < n; i++) { const a = (i / (n - 1) * 2 - 1) * (o.l - o.w * .9), ox = o.x + fx * a, oz = o.z + fz * a; for (const s of [1, -1]) { const dx = c.x + cx * s - ox, dz = c.z + cz * s - oz, q = Math.hypot(dx, dz) || .01; min = Math.min(min, q - R); if (q >= R) continue; const nx = dx / q, nz = dz / q, rvx = c.vx - (o.vx ?? fx * o.sp), rvz = c.vz - (o.vz ?? fz * o.sp), vn = rvx * nx + rvz * nz; c.x += nx * (R - q); c.z += nz * (R - q);
      if (vn < 0) { const w = o.kind === 'bus' ? .15 : .42; c.vx -= nx * vn * (1.25 - w * .3); c.vz -= nz * vn * (1.25 - w * .3); if (o.vx !== undefined) { o.vx += nx * vn * w * 1.5; o.vz += nz * vn * w * 1.5; } else { o.ux += nx * vn * w; o.uz += nz * vn * w; if (vn < -2.5) { o.stun = 1.2; o.toot = 1; } } o.tilt = clamp(vn * .02, -.12, 0) * Math.sign(nx * fz - nz * fx || 1); const side = (Math.cos(c.h) * nx - Math.sin(c.h) * nz) * s; c.h -= side * Math.min(-vn, 8) * .015; hit?.(-vn, nx, nz, o); } } }
  return min;
}
// the collectors steer for you when they can see you, and otherwise take the shortest way through the streets
export function chase(c, me, d, rival, hit) {
  c.think = (c.think || 0) - d; if (c.think <= 0) { c.think = .35; c.path = route(c, me); } const dist = Math.hypot(me.x - c.x, me.z - c.z); let g = c.path?.[0]; if (g && Math.hypot(g.x - c.x, g.z - c.z) < 9) { c.path.shift(); g = c.path[0]; } const aim = g || { x: me.x + me.vx * .25, z: me.z + me.vz * .25 };
  let dx = aim.x - c.x, dz = aim.z - c.z; if (g) { const L = Math.hypot(dx, dz) || 1; dx += -dz / L * 2.6; dz += (aim.x - c.x) / L * 2.6; }      // keep to the right on the way to a crossing
  const want = wrap(Math.atan2(-dx, -dz) - c.h), slow = Math.abs(want) > .7 && c.vf > 8; c.back = Math.max(0, (c.back || 0) - d); if (Math.abs(c.vf) < .8 && dist > 5) c.stuck = (c.stuck || 0) + d; else c.stuck = 0; if (c.stuck > .8) { c.back = .9; c.stuck = 0; }
  c.top = rival + (dist > 45 ? 2 : dist < 12 ? -2.2 : 0); drive(c, c.back ? { gas: 0, brake: 1, steer: clamp(-want * 2, -1, 1) } : { gas: dist > 4.2 && !slow, brake: slow, steer: clamp(want * 2.2, -1, 1), drift: Math.abs(want) > .6 }, d, hit); return dist;
}

// ---------------------------------------------------------------- on foot. v: { x, z } where to go (length 0..1), jump
export function stride(c, v, d, room, floor) {
  const q = Math.min(1, Math.hypot(v.x, v.z)), sp = c.top * q, k = 1 - Math.exp(-(c.air ? 2.5 : 11) * d), tx = q ? v.x / Math.hypot(v.x, v.z) * sp : 0, tz = q ? v.z / Math.hypot(v.x, v.z) * sp : 0; if (!(c.down > 0)) { c.vx = lerp(c.vx, tx, k); c.vz = lerp(c.vz, tz, k); } else { c.down -= d; c.vx *= Math.exp(-3 * d); c.vz *= Math.exp(-3 * d); }
  if (q > .1 && !(c.down > 0)) c.h += wrap(Math.atan2(-v.x, -v.z) - c.h) * (1 - Math.exp(-13 * d)); if (v.jump && !c.air && !(c.down > 0)) { c.air = true; c.airT = 0; c.vy = 7.2; c.hopped = 1; } else c.hopped = 0;
  const px = c.x, pz = c.z; c.x += c.vx * d; c.z += c.vz * d;
  for (const b of close(c, room)) { const x = clamp(c.x, b[0], b[1]), z = clamp(c.z, b[2], b[3]); let dx = c.x - x, dz = c.z - z, m = Math.hypot(dx, dz); if (m >= c.r) continue; if (m < 1e-4) { const e = [c.x - b[0], b[1] - c.x, c.z - b[2], b[3] - c.z], i = e.indexOf(Math.min(...e)); dx = i === 0 ? -1 : i === 1 ? 1 : 0; dz = i === 2 ? -1 : i === 3 ? 1 : 0; m = -e[i]; } else { dx /= m; dz /= m; } c.x += dx * (c.r - m); c.z += dz * (c.r - m); const n = c.vx * dx + c.vz * dz; if (n < 0) { c.vx -= dx * n; c.vz -= dz * n; } }
  let g = room ? { y: floor } : ground(c.x, c.z); if (g.y - c.y > .5) { c.x = px; c.z = pz; c.vx = c.vz = 0; g = ground(c.x, c.z); } c.landed = 0;
  if (!c.air && g.y - c.y < -.3) { c.air = true; c.airT = 0; c.vy = 0; } if (c.air) { c.airT += d; c.vy -= 17 * d; c.y += c.vy * d; if (c.y <= g.y && c.vy < 0) { c.y = g.y; c.air = false; c.landed = c.airT; c.vy = 0; } } else c.y = lerp(c.y, g.y, 1 - Math.exp(-20 * d));
  c.vf = Math.hypot(c.vx, c.vz); c.vl = 0; c.steer = 0;
}
