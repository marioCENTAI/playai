// The city: layout, the moving sand, ground, sky, walls and materials.
import * as T from 'three';
import { BUILD, treasure, well, furnace, palm, bush, person, wallPiece, gate, gateDoor, rnd, reseed, C } from './kit.js';

export const NX = 128, NZ = 480, CELL = .3, HALF = 19.2, LEN = 36, AREAS = 4;
export const AREA = [
  { name: 'Well Square', base: 1.55, hard: 1, val: 1, b: [['bakery', -11, -14, 'Old Bakery'], ['tea', 11, -13, 'Tea House'], ['potter', 11.5, -26, "Potter's Shop"], ['clock', -10.5, -27, 'Clock Tower']], t: [['amphora', 4, -8, 'Singing Jar'], ['teapot', -4.5, -23, 'Golden Teapot'], ['cat', 3.5, -29, 'Midnight Cat'], ['coins', -16.3, -20, "Baker's Savings"], ['sundial', 16, -20, 'Slow Sundial']] },
  { name: 'Market Street', base: 2.7, hard: 3.2, val: 2.1, b: [['market', 1, -13, 'Fruit Stalls'], ['spice', -13, -15, 'Spice House'], ['library', 11.5, -20, 'Great Library'], ['bath', -10, -27, 'Blue Baths'], ['toys', 8, -30, 'Toy Maker']], t: [['lamp', 8, -6, 'Wishing Lamp'], ['carpet', -4, -19, 'Sleepy Carpet'], ['chess', 2.5, -25, 'Lost Queen'], ['book', 16.5, -27, 'Unfinished Book'], ['whistle', -16.5, -21, 'Bird Whistle']] },
  { name: 'Palace Gardens', base: 4, hard: 11, val: 4.4, b: [['pavilion', 0, -11, 'Jade Pavilion'], ['observatory', -12.5, -12, 'Star Observatory'], ['music', 12.5, -12, 'Music Hall'], ['palace', 0, -26, 'Cobalt Palace']], t: [['crown', 0, -18.5, 'Left-behind Crown'], ['harp', 15.5, -19, 'Wind Harp'], ['globe', -16, -19, 'Wrong Globe'], ['mirror', 12, -30, 'Honest Mirror'], ['peacock', -12, -30, 'Brass Peacock']] },
  { name: 'Old Harbour', base: 5.2, hard: 42, val: 9.5, b: [['fish', -11.5, -13, 'Fish Market'], ['captain', 12.5, -12, "Captain's House"], ['ship', 5, -23, 'The Patient Ship'], ['lighthouse', -12, -28, 'The Lighthouse']], t: [['anchor', 1, -14, 'Heavy Anchor'], ['wheel', 13, -29, "Ship's Wheel"], ['fossil', -3.5, -29, 'Sea Spiral'], ['compass', 16, -19, 'Stubborn Compass'], ['pearl', -16, -19, 'First Pearl']] },
];
export const FURN = [-7.5, -5.5], areaZ = i => -i * LEN, areaOf = z => Math.max(0, Math.min(3, Math.floor(-z / LEN)));

const h1 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (h1(i, j) * (1 - f) + h1(i + 1, j) * f) * (1 - g) + (h1(i, j + 1) * (1 - f) + h1(i + 1, j + 1) * f) * g; };
const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

// ---------------------------------------------------------------- sand
export const H = new Float32Array(NX * NZ), solid = new Uint8Array(NX * NZ), full = [0, 0, 0, 0];
export const cx = x => Math.round((x + HALF) / CELL - .5), cz = z => Math.round(-z / CELL - .5), wx = i => (i + .5) * CELL - HALF, wz = j => -(j + .5) * CELL;
export const sandAt = (x, z) => { const i = cx(x), j = cz(z); return i < 0 || j < 0 || i >= NX || j >= NZ ? 0 : H[j * NX + i]; };
export function smoothSand(x, z) { const a = (x + HALF) / CELL - .5, b = -z / CELL - .5, i = Math.max(0, Math.min(NX - 2, Math.floor(a))), j = Math.max(0, Math.min(NZ - 2, Math.floor(b))), f = Math.max(0, Math.min(1, a - i)), g = Math.max(0, Math.min(1, b - j)), k = j * NX + i; return (H[k] * (1 - f) + H[k + 1] * f) * (1 - g) + (H[k + NX] * (1 - f) + H[k + NX + 1] * f) * g; }
export const blocks = [];       // things the robot cannot walk through: {x,z,w,d,h}
export function markSolids() {
  solid.fill(0); blocks.length = 0;
  for (let a = 0; a < AREAS; a++) {
    for (const b of built.filter(b => b.a === a)) { blocks.push(b); for (let j = cz(b.z + b.d / 2); j <= cz(b.z - b.d / 2); j++) for (let i = cx(b.x - b.w / 2); i <= cx(b.x + b.w / 2); i++) if (i >= 0 && i < NX && j >= 0 && j < NZ) solid[j * NX + i] = 1; }
    const fx = FURN[0], fz = areaZ(a) + FURN[1]; blocks.push({ x: fx, z: fz, w: 2.6, d: 2.4, h: 9 });
    if (a < 3) for (let j = cz(areaZ(a + 1) + .6); j <= cz(areaZ(a + 1) - .6); j++) for (let i = 0; i < NX; i++) if (Math.abs(wx(i)) > 2.4) solid[j * NX + i] = 2;
    if (a < 3) for (const s of [-1, 1]) blocks.push({ x: s * (HALF / 2 + 1.2), z: areaZ(a + 1), w: HALF - 2.4, d: 1.5, h: 99 });
  }
}
export function pour(deep = 1) {
  full.fill(0);
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const k = j * NX + i, x = wx(i), z = wz(j), a = areaOf(z), A = AREA[a], zl = z - areaZ(a); if (solid[k] === 2) { H[k] = 0; continue; }
    let h = A.base * deep * (.45 + 1.15 * noise(x * .13 + 9, z * .13) + .12 * noise(x * .5, z * .5)); h *= 1 + .35 * ss(13, 19, Math.abs(x));
    const clear = Math.hypot(x - FURN[0] - .8, zl - FURN[1]), path = a ? Math.hypot(x, Math.max(0, -zl - 2.5)) : Math.hypot(x * .6, zl + 3); h *= ss(2.6, 5.5, clear) * ss(1.6, 4.4, path); H[k] = h < .05 ? 0 : h; if (!solid[k]) full[a] += H[k];
  }
}
export function left(a) { let s = 0; const e = Math.round((a + 1) * LEN / CELL) * NX; for (let k = Math.round(a * LEN / CELL) * NX; k < e; k++) if (!solid[k]) s += H[k]; return s; }
const tex = new T.DataTexture(H, NX, NZ, T.RedFormat, T.FloatType); tex.needsUpdate = true; export const dirty = () => { tex.needsUpdate = true; };
// loose sand slides down when a slope gets too steep
export function settle(x, z, r, n = 1) {
  const i0 = Math.max(1, cx(x - r)), i1 = Math.min(NX - 2, cx(x + r)), j0 = Math.max(1, cz(z + r)), j1 = Math.min(NZ - 2, cz(z - r)), lim = CELL * .95;
  while (n--) for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const k = j * NX + i, h = H[k]; if (h < lim || solid[k] === 2) continue;
    for (const q of [k - 1, k + 1, k - NX, k + NX]) { if (solid[q] === 2) continue; const d = H[k] - H[q] - lim; if (d > 0) { const m = d * .22; H[k] -= m; H[q] += m; } }
  }
}
// takes sand in a circle; returns the volume taken
export function suck(x, z, r, rate, dt, out) {
  const i0 = Math.max(0, cx(x - r)), i1 = Math.min(NX - 1, cx(x + r)), j0 = Math.max(0, cz(z + r)), j1 = Math.min(NZ - 1, cz(z - r)); let v = 0, n = 0;
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * NX + i; if (!H[k]) continue; const d = Math.hypot(wx(i) - x, wz(j) - z) / r; if (d > 1) continue; let m = Math.min(H[k], rate * dt * (1.25 - .6 * d * d)); if (H[k] - m < .05) m = H[k]; H[k] -= m; v += m; if (out && Math.random() < .05) out(wx(i), H[k] + .1, wz(j)); n++; }
  return v * CELL * CELL;
}

// ---------------------------------------------------------------- materials
export const U = { time: { value: 0 }, spot: { value: new T.Vector4(0, 0, 90, 0) }, bloom: { value: new T.Vector4(0, 0, 0, 0) }, sandT: { value: tex } };
const NOI = `float hh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }`;
const SANDF = `{ vec2 p = vW.xz; float n1 = vn(p*.35), n2 = vn(p*1.3+5.); float ph = p.y*5.2+p.x*1.6+n1*9.+n2*1.6; float am = (.10+.14*n1)*smoothstep(38.,10.,length(vViewPosition)); vec2 g = vec2(1.6,5.2)*cos(ph)*am*.32+(vec2(vn(p*16.),vn(p*16.+9.))-.5)*.20;
  normal = normalize(normal+(viewMatrix*vec4(-g.x,0.,-g.y,0.)).xyz); }`;
export function sandMat(moving) {
  const m = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .95, metalness: 0, envMapIntensity: .5 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform sampler2D sandT; varying vec3 vW; varying float vH; float sh(vec2 o){ return texture2D(sandT, (floor(uv*vec2(${NX}.,${NZ}.))+.5+o)/vec2(${NX}.,${NZ}.)).r; }`)
      .replace('#include <beginnormal_vertex>', moving ? `float hL=sh(vec2(-1.,0.)),hR=sh(vec2(1.,0.)),hD=sh(vec2(0.,-1.)),hU=sh(vec2(0.,1.)); vec3 objectNormal = normalize(vec3(hL-hR, ${(2 * CELL).toFixed(2)}, hU-hD));` : '#include <beginnormal_vertex>')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${moving ? 'vH = sh(vec2(0.)); transformed.y = vH;' : 'vH = 2.;'} vW = (modelMatrix*vec4(transformed,1.)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; varying float vH;\n${NOI}`)
      .replace('#include <color_fragment>', `${moving ? 'if(vH<.035+.05*vn(vW.xz*7.)) discard;' : ''} float ar = clamp(-vW.z/${LEN}.,0.,4.); vec3 sc = mix(vec3(.80,.42,.135),vec3(.74,.32,.10),smoothstep(.8,1.4,ar)); sc = mix(sc,vec3(.68,.25,.105),smoothstep(1.8,2.3,ar)); sc = mix(sc,vec3(.80,.47,.20),smoothstep(2.8,3.3,ar));
        sc *= .86+.22*vn(vW.xz*.22)+.10*vn(vW.xz*9.); sc *= mix(.72,1.,smoothstep(.0,.5,vH)); diffuseColor.rgb = sc;`)
      .replace('#include <normal_fragment_maps>', SANDF)
      .replace('#include <emissivemap_fragment>', `{ vec2 q = floor(vW.xz*26.); float gl = step(.992,hh(q))*pow(.5+.5*sin(hh(q+3.)*60.+dot(vViewPosition,vec3(1.3,2.1,.7))),12.); totalEmissiveRadiance += vec3(1.,.85,.6)*gl*.9*smoothstep(26.,8.,length(vViewPosition)); }`);
  }; m.customProgramCacheKey = () => 'sand' + moving; return m;
}
export function solidMat(o = {}) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: o.rough ?? .78, metalness: o.metal ?? 0, envMapIntensity: .8 }); m.life = { value: o.life ?? 1 }; m.cut = o.cut ? 1 : 0;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, { life: m.life });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float glow; varying float vG; varying vec3 vW; uniform float time;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvG = glow; ${o.sway ? 'transformed.xz += sin(time*1.3+position.y+vec2(0.,1.7)+(modelMatrix[3].x+modelMatrix[3].z))*.018*position.y*position.y*.5;' : ''} vW = (modelMatrix*vec4(transformed,1.)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vG; varying vec3 vW; uniform float life; uniform vec4 spot;\n${NOI}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${o.cut ? 'if(spot.w>0. && vViewPosition.z < spot.w-.9){ float q = length(gl_FragCoord.xy-spot.xy)/spot.z; if(q<1. && hh(floor(gl_FragCoord.xy)) > smoothstep(.45,1.,q)*.95+.10) discard; }' : ''}
        float n = vn(vW.xy*2.3+vW.z*2.3); diffuseColor.rgb *= .92+.14*n; float lum = dot(diffuseColor.rgb,vec3(.35,.5,.15)); diffuseColor.rgb = mix(mix(vec3(lum)*vec3(1.1,.95,.78),vec3(.62,.42,.24),.42+.25*n), diffuseColor.rgb, life);`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb*vG*1.5*life*life;');
  }; m.customProgramCacheKey = () => 'solid' + (o.cut ? 1 : 0) + (o.sway ? 1 : 0); return m;
}
function paving() {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#8d7458'; g.fillRect(0, 0, 1024, 1024); reseed(99);
  const n = 8, s = 128; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const o = j % 2 * s / 2, v = rnd(-16, 16); for (const w of [0, -1024]) { const x = i * s + o + w; g.fillStyle = `rgb(${214 + v},${184 + v},${140 + v * .9})`; g.beginPath(); g[g.roundRect ? 'roundRect' : 'rect'](x + 4, j * s + 4, s - 8, s - 8, 10); g.fill(); g.strokeStyle = 'rgba(255,240,210,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 12, j * s + 7); g.lineTo(x + s - 14, j * s + 7); g.stroke(); } }
  for (let i = 0; i < 5000; i++) { g.fillStyle = rnd() > .5 ? 'rgba(255,245,220,.10)' : 'rgba(80,50,20,.10)'; g.fillRect(rnd(0, 1024), rnd(0, 1024), rnd(1, 5), rnd(1, 5)); }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
function groundMat() {
  const m = new T.MeshStandardMaterial({ map: paving(), roughness: .9 });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform vec4 bloom;\n${NOI}`).replace('#include <map_fragment>', `#include <map_fragment>
      { float a = clamp(floor(-vW.z/${LEN}.),0.,3.); vec2 q = vec2(vW.x, vW.z+a*${LEN}.+17.); float R = a<.5?bloom.x:a<1.5?bloom.y:a<2.5?bloom.z:bloom.w, k = smoothstep(R,R-3.,length(q)+2.*vn(vW.xz*.6)); vec3 c = diffuseColor.rgb; float r = length(q);
        if(a<.5){ float an = atan(q.x,q.y)*16./6.28318; float ring = step(3.1,r)*step(r,5.4); vec2 w = vec2(fract(an*2.),fract(r*1.3)); float st = step(abs(w.x-.5)+abs(w.y-.5),.42); c = mix(c, mix(vec3(.05,.16,.48),vec3(.92,.80,.55),st)*(.85+.3*vn(vW.xz*6.)), ring); }
        float path = smoothstep(2.2,3.4,abs(vW.x))*smoothstep(1.,3.,abs(mod(-vW.z,${LEN}.)-5.)+max(0.,abs(vW.x+5.)-4.)); float gn = vn(vW.xz*.22+4.)*.75+vn(vW.xz*1.6)*.25; float gr = smoothstep(.50,.56,gn)*path*k*(a<.5?smoothstep(5.4,6.2,length(q)):1.); vec3 grass = mix(vec3(.13,.30,.05),vec3(.36,.52,.11),vn(vW.xz*7.)*.6+vn(vW.xz*23.)*.4);
        vec3 dust = mix(c,vec3(.50,.33,.18),.34); c = mix(dust,c,k); c = mix(c,grass,gr); c *= .80; c *= 1.+.9*smoothstep(1.6,0.,abs(length(q)+2.*vn(vW.xz*.6)-R+1.5))*step(.1,R)*step(R,38.); diffuseColor.rgb = c; }`); };
  return m;
}

// ---------------------------------------------------------------- scene
export const built = [], finds = [], people = [], plants = [], gates = [], furnaces = [];
export let fountain, sea, northDune, water = [];
export function makeWorld(scene) {
  const mesh = (g, m, x = 0, y = 0, z = 0, sh = 3) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = !!(sh & 1); o.receiveShadow = !!(sh & 2); scene.add(o); return o; };
  const sm = sandMat(true), rows = 60;
  for (let c = 0; c < NZ / rows; c++) {
    const r1 = Math.min(rows, NZ - 1 - c * rows), g = new T.BufferGeometry(), p = [], u = [], ix = []; for (let j = 0; j <= r1; j++) for (let i = 0; i < NX; i++) { p.push(wx(i), 0, wz(c * rows + j)); u.push((i + .5) / NX, (c * rows + j + .5) / NZ); }
    for (let j = 0; j < r1; j++) for (let i = 0; i < NX - 1; i++) { const k = j * NX + i; ix.push(k, k + 1, k + NX, k + 1, k + NX + 1, k + NX); }
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(new Float32Array(p.length).fill(1), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.boundingSphere = new T.Sphere(new T.Vector3(0, 2, wz(c * rows + r1 / 2)), 23); mesh(g, sm, 0, 0, 0, 2);
  }
  const gg = new T.PlaneGeometry(HALF * 2 + 2, LEN * 4 + 3, 1, 1); gg.rotateX(-Math.PI / 2); const gp = gg.attributes.position, gu = gg.attributes.uv; for (let i = 0; i < gp.count; i++) gu.setXY(i, gp.getX(i) / 8, gp.getZ(i) / 8); mesh(gg, groundMat(), 0, 0, -LEN * 2 + .5, 2);
  // dunes all round
  const dune = (x0, x1, z0, z1, n, m, f) => { const g = new T.PlaneGeometry(1, 1, n, m), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = x0 + (p.getX(i) + .5) * (x1 - x0), z = z0 + (p.getY(i) + .5) * (z1 - z0); p.setXYZ(i, x, f(x, z), z); } g.computeVertexNormals(); if (g.attributes.normal.getY(5) < 0) { const q = g.index.array; for (let i = 0; i < q.length; i += 3) { const t = q[i]; q[i] = q[i + 2]; q[i + 2] = t; } g.computeVertexNormals(); } return mesh(g, sandMat(false), 0, 0, 0, 2); };
  const far = (x, z) => 1.5 + 5 * noise(x * .05 + 3, z * .05) + 9 * ss(30, 90, Math.max(Math.abs(x), 0)) * noise(x * .03, z * .03 + 8);
  dune(-120, -HALF - .9, 40, -230, 40, 90, (x, z) => far(x, z) * ss(-HALF - .5, -HALF - 7, x) * .9 + 1.7); dune(HALF + .9, 120, 40, -230, 40, 90, (x, z) => far(x, z) * ss(HALF + .5, HALF + 7, x) * .9 + 1.7); dune(-HALF - 1, HALF + 1, 40, 1.6, 30, 24, (x, z) => .8 + 3 * ss(6, 30, z) * noise(x * .1, z * .1)); northDune = dune(-HALF - 1, HALF + 1, -144.2, -230, 30, 60, (x, z) => z > -144.5 ? 0 : 7 + 5 * noise(x * .07, z * .07));
  const wm = solidMat({ cut: 1, life: .8 }), side = new T.BoxGeometry(1, 1, 1); for (let a = 0; a < 4; a++) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const o = mesh(wallGeo ||= wallPiece(12, 2.6), wm, s * (HALF + .55), 0, areaZ(a) - 6 - i * 12); o.rotation.y = Math.PI / 2; } side.dispose();
  for (const s of [-1, 0, 1]) mesh(wallPiece(13.2, 1.1), wm, s * 13.2, 0, 1.1); const tall = wallPiece(HALF - 3.5, 4), gG = gate(), gD = gateDoor();
  for (let a = 1; a < 4; a++) { const m = solidMat({ cut: 1, life: .35 }); for (const s of [-1, 1]) mesh(tall, m, s * (HALF + 3.5) / 2, 0, areaZ(a)); mesh(gG, m, 0, 0, areaZ(a)); gates[a] = { door: mesh(gD, m, 0, 0, areaZ(a)), m, open: 0 }; }
  for (const s of [-1, 1]) mesh(wallPiece(13, 1.2), wm, s * 13, 0, -LEN * 4 - .6);
  const fg = furnace(); for (let a = 0; a < 4; a++) furnaces[a] = mesh(fg, solidMat({ cut: 1 }), FURN[0], 0, areaZ(a) + FURN[1]);
  const wl = well(); fountain = mesh(wl.g, solidMat({ life: .15 }), 0, 0, -17); built.push({ a: 0, id: 'well', x: 0, z: -17, w: wl.w, d: wl.d, h: wl.h, mesh: fountain, m: fountain.material, fixed: 1, found: 1, name: 'The Old Well' });
  const wat = new T.MeshStandardMaterial({ color: '#26b7c9', roughness: .08, metalness: .25, transparent: true, opacity: .9 }); wat.onBeforeCompile = s => { s.uniforms.time = U.time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix*vec4(transformed,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform float time;\n${NOI}`).replace('#include <normal_fragment_maps>', `{ vec2 p = vW.xz*.55; vec2 g = vec2(vn(p*1.3+time*.5)-vn(p*1.3+vec2(3.,7.)-time*.4), vn(p*1.7+9.+time*.45)-vn(p*1.1+20.-time*.5)); normal = normalize(normal+(viewMatrix*vec4(g.x*.5,0.,g.y*.5,0.)).xyz); float fo = smoothstep(.60,.72,vn(p*2.4+g*1.6+time*.15))*.35+smoothstep(-147.5,-145.4,vW.z+g.x*2.)*step(vW.z,-144.)*.5; diffuseColor.rgb = mix(mix(vec3(.02,.42,.50),vec3(.01,.16,.36),smoothstep(-150.,-190.,vW.z)), vec3(.9,1.,.97), clamp(fo,0.,.8)); }`); };
  const disc = mesh(new T.CircleGeometry(2.3, 24).rotateX(-Math.PI / 2), wat, 0, .2, -17, 2); water.push(disc);
  const ppl = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), pg = Array.from({ length: 12 }, (_, i) => person(i));
  AREA.forEach((A, a) => {
    A.b.forEach(([id, x, zl, name], n) => { const q = BUILD[id](), m = solidMat({ cut: 1, life: .0 }), b = { a, id, name, x, z: areaZ(a) + zl, w: q.w, d: q.d, h: q.h, m, found: 0, rent: [.9, 4, 20, 85][a] * (id === 'palace' || id === 'lighthouse' ? 1.8 : 1) }; b.mesh = mesh(q.g, m, b.x, 0, b.z); built.push(b); for (let i = 0; i < 2; i++) { const o = mesh(pg[(n * 2 + i + a * 5) % 12], ppl, b.x, 0, b.z + b.d / 2 + 1); o.visible = false; people.push({ o, b, hx: b.x + (i ? 1.7 : -1.6), hz: b.z + b.d / 2 + 1.3 + i * .8, t: rnd(0, 9), x: 0, z: 0 }); } });
    A.t.forEach(([id, x, zl, name], n) => { const m = solidMat({ life: .75, rough: .4, metal: .25 }), o = mesh(treasure(id), m, x, 0, areaZ(a) + zl); o.scale.setScalar(1.25); o.rotation.y = rnd(-.5, .5); finds.push({ a, id, name, x, z: areaZ(a) + zl, o, m, found: 0 }); });
  });
  reseed(41); const pmat = solidMat({ sway: 1 }), pgs = [palm(3.6), palm(4.6), palm(5.2)], bgs = [bush(C.pink), bush('#ffffff'), bush(C.gold), bush('#b06be0')];
  markSolids(); for (let a = 0; a < 4; a++) for (let n = 0, tries = 0; n < 26 && tries < 400; tries++) { const x = rnd(-18, 18), zl = rnd(-34, -3), z = areaZ(a) + zl; if (Math.abs(x) < 3.4 || Math.hypot(x - FURN[0], zl - FURN[1]) < 4.5 || blocks.some(b => Math.abs(b.x - x) < b.w / 2 + 1 && z - b.z < b.d / 2 + 3.4 && z - b.z > -b.d / 2 - 1)) continue; const p = n < 9, o = mesh(p ? pgs[n % 3] : bgs[n % 4], pmat, x, 0, z); o.rotation.y = rnd(0, 6); o.visible = false; plants.push({ o, a, d: Math.hypot(x, zl + 17), s: rnd(.85, 1.2), k: 0 }); n++; }
  sea = mesh(new T.PlaneGeometry(240, 90, 1, 1).rotateX(-Math.PI / 2), wat, 0, -.35, -LEN * 4 - 46, 0); sea.visible = false;
  // sky
  const sky = new T.Mesh(new T.SphereGeometry(260, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec3 d; void main(){ float y = max(d.y,0.); vec3 c = mix(vec3(1.,.78,.52),vec3(.36,.66,.86),smoothstep(0.,.42,y)); float s = max(dot(normalize(d),normalize(vec3(-.55,.62,.42))),0.); gl_FragColor = vec4(c+vec3(1.,.8,.5)*(pow(s,400.)*3.+pow(s,6.)*.18),1.); }' })); sky.renderOrder = -1; scene.add(sky); return sky;
}
let wallGeo;
