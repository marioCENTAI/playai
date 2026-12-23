import { BackSide, Mesh, ShaderMaterial, SphereGeometry } from 'three';
import { T, U, NOISE, file, tex, sceneryParts, scene, root, reflectRoom } from './engine.js';

const pair = (n, o) => ({ c: n + '_c', n: n + '_n', ...o });
export const LOOK = {
  oak: pair('oak', { r: 1 }), herr: pair('herr', { r: 3.6 }), walnut: pair('walnut', { r: .8 }), veneer: pair('veneer', { r: .75 }), plaster: pair('plaster', { b: .7 }), brickw: pair('brickw', { b: 1.3 }), brick: pair('brick', { b: 1.3 }), carpet: pair('carpet', { r: 1.4, two: 1 }), linen: pair('linen', { r: 1.3, two: 1 }), velvet: pair('velvet', { r: .95 }), leather: pair('leather', { r: .75 }),
  terrazzo: pair('terrazzo', { r: .75 }), concrete: pair('concrete', {}), stone: pair('stone', { r: .9 }), tile: pair('tile', { r: .5 }), grass: pair('grass', {}), bark: pair('bark', {}), slab: pair('slab', {}), furn: pair('furn', { r: 1, two: 1 }), print: { c: 'print_c', r: .6 }, screen: { c: 'print_c', screen: 1, g: 1.1 },
  paint: { r: .5 }, matte: { r: .9, two: 1 }, metal: { r: .32, mt: .9 }, gold: { r: .3, mt: 1 }, gloss: { r: .16 }, glow: { glow: 1, g: 5, two: 1 }, leaf: { vl: 1, sway: 1, two: 1, g: 1.15 }, plantl: { c: 'furn_c', vl: 1, two: 1, g: .8 }, water: { water: 1.1 }, asph: { r: .8 },
};
// times of day: colour of the sun, the sky and the lamps
const TIMES = {
  morning: { sun: [4.6, 3.6, 2.6], sky: [.62, .74, .95], lamp: [.10, .06, .03], zen: [.20, .46, 1.05], hor: [1.05, .98, .92], on: .15, night: 0 },
  golden: { sun: [5.2, 2.9, 1.25], sky: [.52, .54, .70], lamp: [.35, .22, .12], zen: [.13, .30, .78], hor: [1.35, .78, .42], on: .5, night: .12 },
  dusk: { sun: [1.5, .52, .22], sky: [.26, .27, .46], lamp: [1.15, .74, .42], zen: [.05, .07, .24], hor: [.90, .36, .22], on: 1, night: .62 },
  night: { sun: [.0, .0, .0], sky: [.11, .15, .32], lamp: [2.0, 1.25, .68], zen: [.006, .010, .034], hor: [.055, .060, .125], on: 1, night: 1 },
};
// what each place needs: sun direction, exposure, what is outside, how strong its lamps are
export const PLACES = {
  bedroom: { deep: 3.6, sun: [-.80, .50, .12], win: [-.8, .35, -.2], expo: 1.5, lamp: 1, view: 0, eye: [-.2, 1.3, .6] },
  flat: { deep: 4.0, sun: [-.80, .48, .18], win: [-.9, .35, 0], expo: 1.95, lamp: 1, view: 0, eye: [-.3, 1.3, .6] },
  office: { deep: 4.2, sun: [-.72, .52, -.42], win: [-.5, .35, -.7], expo: 1.15, lamp: .5, view: 0, eye: [-.4, 1.3, .8], cool: 1 },
  cafe: { deep: 4.2, sun: [-.80, .46, .20], win: [-.95, .3, 0], expo: 1.7, lamp: 1, view: 0, eye: [-.6, 1.3, 1] },
  airport: { deep: 5.0, sun: [-.55, .52, -.62], win: [-.2, .4, -.9], expo: .60, lamp: .5, view: 2, eye: [0, 1.4, 1], cool: 1 },
  park: { sun: [-.62, .62, .45], win: [-.5, .6, .5], expo: .80, lamp: 1, view: 1, eye: [0, 1.3, 1], out: 1 },
  homeA: { shot: [-.6, 1.55, 6.2, -.55, 1.75], sun: [-.70, .45, .50], win: [-.6, .5, .6], expo: 1.0, lamp: 1, view: 0, eye: [-.5, 1.3, 1.6], out: 1 },
  homeB: { shot: [-.3, 1.75, 6.3, -.2, 1.75], sun: [-.70, .44, .52], win: [-.6, .5, .6], expo: .78, lamp: 1, view: 1, eye: [-.5, 1.3, 1.6], out: 1 },
  homeC: { shot: [.2, 1.6, 7.0, -.1, 2.05], sun: [-.70, .42, .55], win: [-.6, .5, .6], expo: .85, lamp: 1, view: 1, eye: [.5, 1.3, 1.8], out: 1 },
};
const sky = new Mesh(new SphereGeometry(200, 40, 24), new ShaderMaterial({ side: BackSide, depthWrite: false, uniforms: { ...U, view: { value: 0 } },
  vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position.z = gl_Position.w*.99999; }',
  fragmentShader: NOISE + `varying vec3 vD; uniform float time, night, view; uniform vec3 sunC, skyC, zen, hor, sunV;
    void main(){ vec3 d = normalize(vD); float y = max(d.y,0.), a = atan(d.x,-d.z), s = max(dot(d,sunV),0.); vec3 c = mix(hor,zen,pow(y,.48))+sunC*(pow(s,10.)*.07+pow(s,900.)*4.);
      vec2 p = d.xz/(d.y+.12); float cl = smoothstep(.46,.80,fbm(p*vec2(.8,1.3)+time*.006)); c = mix(c,(hor*1.0+sunC*.13)*(.85+.3*fbm(p*2.+4.)),cl*.75*smoothstep(.02,.22,d.y)*(1.-night*.6));
      if(night>.3){ vec2 q = vec2(a*90.,d.y*110.); vec2 f = fract(q)-.5; float h = h1(floor(q)); c += step(.985,h)*smoothstep(.22,.0,length(f))*(night-.3)*1.2*smoothstep(.05,.3,d.y); }
      vec3 lit = sunC*.10+skyC*.75+zen*.10;
      if(view<.5){ for(int i=0;i<3;i++){ float f = float(i), n = 17.-f*2.5, x = a*n+f*3.7, id = floor(x), h = h1(vec2(id,f*7.+1.)); float w = .5-.10*h1(vec2(id,f+31.)), top = -.02+(.10+.20*h*h+(h>.8?.10:0.))*(1.-f*.10)-f*.07; vec2 b = vec2(fract(x)-.5,d.y);
          float in_ = step(abs(b.x),w)*step(b.y,top); if(in_>.5){ float side = step(b.x,-w+.24*w*2.); vec3 wall = mix(vec3(.62,.58,.54),vec3(.42,.46,.54),h1(vec2(id,f+9.))); vec3 bc = lit*wall*mix(.62,1.25,side); vec2 g = vec2(b.x*(9.+4.*h),d.y*(62.+f*10.)); vec2 gi = floor(g), gf = fract(g); float wn = step(.22,gf.x)*step(gf.x,.80)*step(.25,gf.y)*step(gf.y,.78); float on = step(mix(.93,.70,night),h1(gi+id*13.+f*5.));
            bc = mix(bc, mix(lit*vec3(.35,.45,.58)*1.1, vec3(1.,.68,.34)*(.25+1.1*night), on), wn*.85); c = mix(bc, hor*.8+lit*.15, (.55-.24*f)*(1.-night*.45)); } }
        c = mix(c, lit*vec3(.30,.32,.30), smoothstep(-.10,-.16,d.y)); }
      else if(view<1.5){ for(int i=0;i<2;i++){ float f = float(i), h = .035+.05*vn(vec2(a*(3.+f*2.)+f*9.,f))+.012*fbm(vec2(a*60.,f))-f*.018; float in_ = smoothstep(.003,-.003,d.y-h); c = mix(c, mix(lit*vec3(.22,.34,.13),hor*.8,.55-.32*f), in_); } c = mix(c, lit*vec3(.22,.34,.12), smoothstep(-.01,-.06,d.y)); }
      else { float h = .012+.022*vn(vec2(a*5.,3.))+.004*vn(vec2(a*60.,1.)); c = mix(c, mix(lit*vec3(.30,.34,.32),hor,.6), smoothstep(.003,-.003,d.y-h)); }
      gl_FragColor = vec4(c,1.); }` }));
sky.frustumCulled = false; sky.renderOrder = -1; scene.add(sky);
const kept = {}; let shown;
export async function loadPlace(n) {
  if (kept[n]) return kept[n];
  const p = kept[n] = (async () => {
    const [buf, lm] = await Promise.all([file(n), tex(n + '_lm')]), names = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, new DataView(buf).getUint32(0, true)))).m.map(m => m.n.split('.')[0]);
    await Promise.all(names.flatMap(k => [LOOK[k]?.c, LOOK[k]?.n]).filter(Boolean).map(tex));
    const look = { ...LOOK }; if (n.startsWith('home')) look.glow = { ...LOOK.glow, g: 1.5 }; if (n === 'homeC') look.water = { water: 2.2, wl: 1 };
    const parts = sceneryParts(buf, lm, look), info = sceneryParts.info; if (n === 'homeC' || n === 'park') for (const q of parts) if (q.name === 'water') { const t = q.geo.attributes.tint; for (let i = 0; i < t.count; i++) n === 'homeC' ? t.setXYZ(i, 12, 110, 128) : t.setXYZ(i, 14, 34, 34); }
    return { name: n, info, meshes: parts.map(q => { const m = new Mesh(q.geo, q.mat); m.matrixAutoUpdate = false; return m; }) };
  })(); p.catch(() => delete kept[n]);
  return p;
}
export function forget(keep) { for (const n in kept) if (!keep.includes(n)) { const p = kept[n]; delete kept[n]; p.then(r => { if (r !== shown) { r.meshes.forEach(m => { m.geometry.dispose(); m.material.dispose(); }); T[n + '_lm']?.dispose(); tex.drop(n + '_lm'); file.drop(n); } }); } }
export function showPlace(r, time, film, hide = []) {
  if (shown !== r) { shown?.meshes.forEach(m => root.remove(m)); r.meshes.forEach(m => root.add(m)); shown = r; }
  const p = PLACES[r.name], t = TIMES[time], k = p.lamp; U.sunV.value.set(...p.sun).normalize(); U.winV.value.set(...p.win).normalize();
  U.sunC.value.setRGB(...t.sun); U.skyC.value.setRGB(...t.sky); U.lampC.value.setRGB(...(p.cool ? [t.lamp[0] * k + .30, t.lamp[0] * k * .92 + .29, t.lamp[0] * k * .80 + .27] : t.lamp.map(v => v * k))); U.zen.value.setRGB(...t.zen); U.hor.value.setRGB(...t.hor); U.lampOn.value = p.cool ? 1 : t.on; U.night.value = t.night; sky.material.uniforms.view.value = p.view;
  const E = p.expo * (time === 'night' ? 1.15 : time === 'dusk' ? 1.1 : time === 'golden' ? 1.05 : p.out || p.cool ? 1 : 1.45), dim = p.expo < 1.1 && !p.lit ? E / 1.3 : 1; for (const c of [U.sunC, U.skyC, U.lampC, U.zen, U.hor]) c.value.multiplyScalar(dim);
  U.fogC.value.setRGB(...t.hor.map((v, i) => (v * .6 + t.zen[i] * .2) * dim)); U.fogD.value = p.out ? .0045 : 0; film.uniforms.expo.value = E / dim; return p;
}
export const reflect = p => reflectRoom(...p.eye);
