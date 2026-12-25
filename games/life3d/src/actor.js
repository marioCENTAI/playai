import { Group, Mesh, Vector3 } from 'three';
import { dynamic, clamp, lerp } from './engine.js';
const S = Math.sin, C = Math.cos;
// the PlayAI robot: ten solid parts, moved by code
export function makeRobot(G, suit) {
  const probe = { value: [0, 1, 2, 3].map(() => new Vector3()) }, mat = dynamic({ suit, probe }), face = dynamic({ refk: '.5', suit, probe }), wear = dynamic({ probe, two: 1 }); face.defines.FACE = 1; face.defines.FACEV = '0.';
  face.uniforms.blink = { value: 0 }; face.uniforms.mouth = { value: 1 }; face.uniforms.look = { value: 0 };
  face.fragmentShader = face.fragmentShader.replace('uniform vec3 mood, suit;', 'uniform vec3 mood, suit; uniform float blink, mouth, look;').replace('float bl = FACEV;', '').replace('vec3 teal = vec3(.20,.92,.80);', `
    { vec3 teal = vec3(.10,.90,.74); q.x -= look*.12; vec2 e = vec2(abs(q.x)-.40, q.y-.12); float open = mix(1.,.10,blink); if(mouth<-.5){ vec2 k = abs(vec2(e.x+e.y,e.x-e.y))*.707; em += teal*4.*(smoothstep(.045,.02,min(k.x,k.y))*smoothstep(.20,.17,length(e))); }
    else { float eye = smoothstep(1.06,.94,length(e/vec2(.155,.215*open))); float hi = smoothstep(1.15,.85,length((vec2(q.x-sign(q.x)*.40-.05,e.y-.09))/vec2(.055,.055)))*step(blink,.5); em += teal*eye*2.6+vec3(1.)*hi*2.5; }
    vec2 mq = vec2(q.x,q.y+.24); float mo = mouth>0. ? step(mq.y,.02+mq.x*mq.x*.25)*smoothstep(1.06,.94,length(vec2(mq.x/.20,(mq.y-.02)/(.10+.13*mouth)))) : smoothstep(.035,.015,abs(length(mq+vec2(0.,.16))-.16))*step(-.09,mq.y); em += teal*mo*3.; em = mix(em, vec3(1.,.22,.35)*2.2, (mouth>0.?1.:0.)*smoothstep(1.1,.9,length((mq+vec2(0.,.17*mouth+.02))/vec2(.10,.055)))*mo);
    em += vec3(1.,.16,.30)*.55*smoothstep(1.08,.92,length(vec2(abs(q.x)-.70,q.y+.17)/vec2(.17,.105))); }`);
  const m = n => new Mesh(G[n], n === 'face' ? face : mat), at = (p, x, y, z, ...k) => { const g = new Group(); g.position.set(x, y, z); g.add(...k); p.add(g); return g; };
  const R = new Group(), spin = new Group(), hip = new Group(); R.add(spin); spin.position.y = .7; spin.add(hip); hip.position.y = -.17;      // spin turns round the middle of the body
  const chest = at(hip, 0, 0, 0, m('torso')), head = at(chest, 0, .50, 0, m('head'), m('face'));
  const arm = s => { const u = at(chest, s * .235, .37, 0, m('uarm')), f = at(u, 0, -.17, 0, m('farm')); return [u, f]; }, leg = s => { const u = at(hip, s * .105, .02, 0, m('thigh')), f = at(u, 0, -.2, 0, m('shin')); return [u, f]; };
  const [aL, fL] = arm(-1), [aR, fR] = arm(1), [tL, sL] = leg(-1), [tR, sR] = leg(1);
  const P = { run: 0, air: 0, slide: 0, hover: 0, wave: 0, cheer: 0, fall: 0, idle: 1, sit: 0, sad: 0, think: 0, phone: 0, talk: 0, hold: 0 }; let gaze = 0, gx = 0; let blinkT = 2, phase = 0, lean = 0;
  const mix = (k, v, d, sp = 14) => P[k] = lerp(P[k], v, 1 - Math.exp(-sp * d));
  return {
    R, spin, mats: [mat, face, wear], probe: probe.value, seat: 0,
    dress(list) { for (const g of [head, chest, fR]) for (const c of [...g.children]) if (c.userData.worn) g.remove(c); for (const n of list || []) { const w = new Mesh(G[n], wear); w.userData.worn = true; if (n[0] === 'h') { fR.add(w); n === 'h_phone' ? (w.position.set(-.03, -.235, -.045), w.rotation.set(Math.PI - .25, 0, 0), w.scale.setScalar(1.35)) : (w.position.set(0, -.27, -.085), w.rotation.set(-1.5, 0, .3), w.scale.setScalar(1.3)); } else (['a_tie', 'a_scarf', 'a_pack', 'a_lei', 'a_apron'].includes(n) ? chest : head).add(w); if (n === 'a_cap') { w.rotation.x = .16; w.position.y = .025; } } },
    look(x) { gx = x; },
    footfall: 0,
    // s: { mode, speed, vy, dx } ; d: seconds
    update(s, d, t) {
      const M = s.mode; mix('run', M === 'run' ? 1 : 0, d); mix('air', M === 'jump' || M === 'hover' ? 1 : 0, d, 18); mix('hover', M === 'hover' ? 1 : 0, d, 12); mix('slide', M === 'slide' ? 1 : 0, d, 20); mix('wave', M === 'wave' ? 1 : 0, d, 8); mix('cheer', M === 'cheer' ? 1 : 0, d, 7); mix('fall', M === 'fall' ? 1 : 0, d, 11); mix('idle', M === 'run' ? 0 : 1, d, 8); for (const k of ['sad', 'think', 'phone', 'talk', 'hold']) mix(k, M === k ? 1 : 0, d, 6); mix('sit', s.sit ? 1 : 0, d, 30); gaze = lerp(gaze, gx, 1 - Math.exp(-5 * d));
      const old = Math.floor(phase / Math.PI); phase += d * (s.speed * .62 + 3.2) * (P.run > .02 ? 1 : 0); this.footfall = M === 'run' && Math.floor(phase / Math.PI) !== old ? 1 : 0;
      const a = phase, r = P.run, bob = Math.abs(S(a)) * .085 * r, br = S(t * 2.4) * .012 * P.idle, hop = Math.abs(S(t * 7)) * .20 * P.cheer; lean = lerp(lean, clamp(s.dx, -1, 1), 1 - Math.exp(-12 * d));
      hip.position.y = (P.sit > .5 ? this.seat - .53 : 0) - .17 + bob + br + hop - P.slide * .30 - P.fall * .34 + S(t * 9) * .02 * P.hover; hip.rotation.set(-.20 * r - .10 * P.air - .28 * P.hover + 1.02 * P.slide + 1.25 * P.fall, S(a) * .10 * r - lean * .35, -lean * .20 + S(a) * .035 * r);
      const nod = P.talk * S(t * 2.6) * .07; hip.position.y -= P.sad * .035 * (1 - P.sit) + P.sit * hop * .7; chest.rotation.set(-.20 * P.sad - .04 * P.think, -S(a) * .22 * r + S(t * 3.5) * .10 * P.cheer + S(t * 1.7) * .08 * P.talk + gaze * .35, S(t * 3.5) * .06 * P.cheer + S(t * .9) * .015 * P.idle); head.rotation.set(.16 * r + .14 * P.hover - .75 * P.slide - .5 * P.fall + S(a * 2) * .035 * r + S(t * 1.3) * .03 * P.idle - .42 * P.sad + .13 * P.think + nod, S(a) * .10 * r + S(t * .7) * .10 * P.idle * (1 - P.phone) + gaze * .65 + .16 * P.think, -lean * .16 + S(t * 3.5) * .10 * P.cheer + .10 * P.wave * S(t * 2) + .12 * P.think - .12 * P.phone + S(t * 2.1) * .04 * P.talk);
      const th = (u, f, p) => { const c = S(p), k = C(p); u.rotation.set(r * (c * .95 + .18) + P.air * (p === a ? .95 : -.35) * (1 - P.hover * .55) + P.slide * (p === a ? .52 : .25) + .2 * P.fall + 1.5 * P.sit, 0, 0); f.rotation.x = -1.42 * P.sit -r * Math.max(.12, .75 - k * .85) - P.air * (p === a ? 1.25 : .75) * (1 - P.hover * .5) - P.slide * (p === a ? .15 : .75) - .7 * P.fall; };
      th(tL, sL, a); th(tR, sR, a + Math.PI);
      const ar = (u, f, p, q) => { const c = S(p + Math.PI), w = q > 0 ? P.wave : 0, th_ = q > 0 ? P.think : 0, ph = q > 0 ? P.phone : 0, tk = P.talk * (.6 + .4 * S(t * 2.9 + q)), hd = q > 0 ? P.hold : 0; u.rotation.set(r * c * 1.0 * (1 - w) + P.air * .5 - P.slide * .9 + P.fall * 2.4 + P.cheer * .25 + th_ * 1.05 + ph * .55 + tk * .55 + hd * .55 + P.sit * .45 * (1 - P.cheer) * (1 - Math.max(th_, ph)) + P.think * .5 * (q < 0 ? 1 : 0) - P.sad * .05, 0, q * (.16 + r * .10 + P.idle * .06 + P.air * 1.05 + P.hover * .30 * S(t * 16) + P.slide * .5 + P.cheer * (2.45 + .3 * S(t * 7)) + w * 2.15 + ph * .55 - th_ * .12)); f.rotation.set(r * (1.45 + c * .25) + .35 * P.idle * (1 - w) + P.air * .5 + P.slide * .6 + th_ * 1.35 + ph * 2.05 + tk * .8 + hd * 1.1 + P.sit * .75 * (1 - P.cheer) * (1 - Math.max(th_, ph)) + P.think * .9 * (q < 0 ? 1 : 0), 0, -q * (th_ * .45 + ph * .35 + P.think * .8 * (q < 0 ? 1 : 0)) + w * (.75 + .55 * S(t * 9)) * q + P.cheer * .2 * q); };
      ar(aL, fL, a, -1); ar(aR, fR, a + Math.PI, 1);
      blinkT -= d; if (blinkT < -.14) blinkT = 1.6 + Math.random() * 2.6; const u = face.uniforms; u.blink.value = blinkT < 0 ? 1 : 0; u.mouth.value = M === 'fall' ? -1 : M === 'sad' ? -.2 : M === 'talk' ? .25 + .55 * Math.abs(S(t * 7.3) * S(t * 2.2)) : lerp(u.mouth.value < 0 ? 0 : u.mouth.value, P.cheer > .5 || P.wave > .5 ? 1 : M === 'hover' || M === 'jump' ? .85 : .45, .2); u.look.value = P.think > .5 ? -.8 : S(t * .8) * .5 * P.idle;
    },
  };
}
