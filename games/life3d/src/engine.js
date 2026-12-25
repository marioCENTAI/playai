import {
  WebGLRenderer, Scene, PerspectiveCamera, OrthographicCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, Group, TextureLoader, WebGLRenderTarget,
  RepeatWrapping, ClampToEdgeWrapping, SRGBColorSpace, NoColorSpace, LinearSRGBColorSpace, LinearMipmapLinearFilter, LinearFilter, HalfFloatType, NoToneMapping, Vector2, Vector3, Vector4, WebGLCubeRenderTarget, CubeCamera, EqualStencilFunc, IncrementStencilOp, Color, PlaneGeometry, DoubleSide, FrontSide, MathUtils,
} from 'three';

export const BASE = new URL('life3d/', document.baseURI).href;
export const $ = id => document.getElementById(id);
export const TEST = location.hash.startsWith('#test');
export const { clamp, lerp } = MathUtils;
export const phone = matchMedia('(pointer: coarse)').matches;

// ---------------------------------------------------------------- renderer
export let renderer;
try { renderer = new WebGLRenderer({ canvas: $('view'), antialias: false, powerPreference: 'high-performance', alpha: false }); }
catch (e) { document.body.classList.add('nogl'); throw e; }
renderer.toneMapping = NoToneMapping; renderer.outputColorSpace = LinearSRGBColorSpace; renderer.autoClear = true;
export const scene = new Scene(), root = new Group(); scene.add(root); scene.background = new Color(0, 0, 0);
export const camera = new PerspectiveCamera(50, 1, .08, 420);

// ---------------------------------------------------------------- files
let total = 0, done = 0;
export const progress = { reset() { total = done = 0; $('bar').style.width = '0'; } };
const track = p => { total++; return p.then(v => { done++; $('bar').style.width = Math.round(done / total * 100) + '%'; return v; }); };
const loader = new TextureLoader(), aniso = Math.min(phone ? 4 : 8, renderer.capabilities.getMaxAnisotropy()), cache = {};
export const T = {};
export const tex = name => cache[name] ||= track(new Promise((ok, no) => loader.load(BASE + name + '.webp', t => {
  const flat = /_(lm|env)$/.test(name);
  t.colorSpace = /_c$/.test(name) ? SRGBColorSpace : NoColorSpace; t.wrapS = t.wrapT = flat || /^(furn|print)/.test(name) ? ClampToEdgeWrapping : RepeatWrapping;
  if (/_env$/.test(name)) t.wrapS = RepeatWrapping;
  t.anisotropy = flat ? 1 : aniso; t.generateMipmaps = !/_lm$/.test(name); t.minFilter = t.generateMipmaps ? LinearMipmapLinearFilter : LinearFilter; ok(T[name] = t);
}, undefined, no))).catch(e => { delete cache[name]; throw e; });
tex.drop = n => { delete cache[n]; delete T[n]; };
const data = {};
export const file = name => data[name] ||= track((async () => {
  const r = await fetch(BASE + name + '.dat'); if (!r.ok) throw new Error(name + ' ' + r.status);
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
})()).catch(e => { delete data[name]; throw e; });
file.drop = n => { delete data[n]; };
function open(buf) { const n = new DataView(buf).getUint32(0, true); return [JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), 4 + n]; }
const planar = (buf, A, off, n, c, norm) => {
  const s = new A(buf, off, n * c), w = A.BYTES_PER_ELEMENT * c % 4 ? c + 1 : c, d = new A(n * w);
  for (let k = 0; k < c; k++) for (let i = 0; i < n; i++) d[i * w + k] = s[k * n + i];
  return new BufferAttribute(d, w, norm);
};

// ---------------------------------------------------------------- shared uniforms and shader pieces
export const U = {
  time: { value: 0 }, cube: { value: null }, sunC: { value: new Color() }, skyC: { value: new Color() }, lampC: { value: new Color() }, zen: { value: new Color() }, hor: { value: new Color() },
  sunV: { value: new Vector3(0, 1, 0) }, winV: { value: new Vector3(-1, .3, 0) }, fogC: { value: new Color(0, 0, 0) }, fogD: { value: 0 }, lampOn: { value: 0 }, night: { value: 0 },
};
export const NOISE = `float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08; }`;

const LIGHT = `
uniform samplerCube cube; uniform float time, fogD, lampOn; uniform vec3 fogC, sunC, skyC, lampC, sunV, winV;
${NOISE}
vec3 around(vec3 d, float r){ return min(textureLod(cube, d, r*5.5).rgb, vec3(12.)); }
vec3 haze(vec3 c, vec3 P){ float d = length(cameraPosition-P); return mix(c, fogC, 1.-exp(-pow(d*fogD,1.4))); }`;
const PLACE = `
  vec4 lp = vec4(position,1.); vec3 ln = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix*lp; ln = mat3(instanceMatrix)*ln;
#endif`;
const OUTPOS = `
 vec4 w = modelMatrix*lp; vP = w.xyz; vN = mat3(modelMatrix)*ln; gl_Position = projectionMatrix*viewMatrix*w;`;

// ---------------------------------------------------------------- the rooms: light worked out in advance, kept as sun, sky and lamps so that one room can be morning, evening or night
const VS = `attribute vec2 uvl; attribute vec3 tint; varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform vec4 uvx; uniform float time;
void main(){ vUv = uv*uvx.zw+uvx.xy; vL = uvl; vC = tint*1.6; ${PLACE}
#ifdef SWAY
  float sw = clamp(position.y-1.,0.,1.); lp.x += sin(time*1.3+position.z*.9+position.x*.7)*.02*sw; lp.z += cos(time*1.1+position.x*1.3)*.015*sw;
#endif
${OUTPOS} }`;
const FS = `varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform sampler2D map, nmap, lm; uniform float rough, metal, bump, gain, range;
${LIGHT}
vec3 bumped(vec3 N, vec3 t){ t.xy *= bump; vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy,N), b = cross(N,dx), A = a*ux.x+b*uy.x, B = a*ux.y+b*uy.y; float m = max(dot(A,A),dot(B,B)); if(m<=0.) return N; return normalize(mat3(A,B,N/inversesqrt(m))*t); }
void main(){
  vec3 G = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) G = -G; vec3 alb = vC; float r = rough;
#ifdef MAP
  alb *= texture2D(map, vUv).rgb;
#endif
#ifdef GLOWS
  gl_FragColor = vec4(haze(alb*mix(.55,gain,lampOn), vP), 1.); return;
#endif
#ifdef SCREEN
  gl_FragColor = vec4(haze(alb*gain, vP), 1.); return;
#endif
#ifdef VLIT
  vec3 E = vec3(vL, LAMPV);
#else
  vec3 E = texture2D(lm, vL).rgb;
#endif
  E *= E*range; vec3 N = G;
#ifdef NMAP
  vec3 nt = texture2D(nmap, vUv).xyz; vec3 q = vec3(nt.xy*2.-1.,0.); q.z = sqrt(max(1.-dot(q.xy,q.xy),.05)); N = bumped(G, q); r = clamp(nt.z*rough,.06,1.);
#endif
#ifdef WATER
  { vec2 p = vP.xz*WATER; vec2 g = vec2(vn(p*2.1+time*.35)-vn(p*2.1+vec2(.35,0.)+time*.35), vn(p*2.3-time*.3+5.)-vn(p*2.3+vec2(0.,.35)-time*.3+5.)); N = normalize(vec3(g.x*.35,1.,g.y*.35)); vec3 D = sunC*E.r+skyC*E.g+lampC*E.b; float f = .03+.97*pow(1.-max(dot(N,V),0.),5.); vec3 c = alb*(D*.8+lampC*.25*WLAMP)*(.8+.5*vn(p*1.7+g*3.)); c += around(reflect(-V,N),.05)*f; gl_FragColor = vec4(haze(c,vP),1.); return; }
#endif
  float kw = clamp((dot(N,winV)+.45)/(max(dot(G,winV),0.)+.45),.3,1.7), kl = clamp((N.y*.6+dot(N,V)*.4+.7)/(G.y*.6+dot(G,V)*.4+.7),.4,1.6);
  vec3 dif = sunC*E.r*mix(1.,clamp((dot(N,sunV)+.1)/(max(dot(G,sunV),0.)+.1),0.,2.),smoothstep(.02,.15,E.r)*step(.05,dot(G,sunV)))+skyC*E.g*kw+lampC*E.b*kl;
#ifdef VLIT
  N = G; dif *= .8+.6*pow(max(dot(-V,sunV),0.),2.);
#endif
  vec3 F0 = mix(vec3(.04),alb,metal), F = F0+(max(vec3(1.-r),F0)-F0)*pow(1.-max(dot(N,V),0.),5.); float occ = clamp(dot(dif,vec3(.5))*1.5+.12,0.,1.);
  vec3 c = alb*dif*gain*(1.-metal*.75)+around(reflect(-V,N),r)*F*occ*(1.-r*.45);
  gl_FragColor = vec4(haze(c, vP), 1.);
}`;
export function surface(m, o, lm, range) {
  const d = {}; if (o.c) d.MAP = 1; if (o.n) d.NMAP = 1; if (o.glow) d.GLOWS = 1; if (o.screen) d.SCREEN = 1; if (o.sway) d.SWAY = 1; if (o.vl) { d.VLIT = 1; d.LAMPV = o.sway ? 'vUv.x' : 'vL.y*.55'; } if (o.water) { d.WATER = o.water.toFixed(2); d.WLAMP = (o.wl || 0).toFixed(2); }
  return new ShaderMaterial({ vertexShader: VS, fragmentShader: FS, defines: d, side: o.two ? DoubleSide : FrontSide, uniforms: { ...U, lm: { value: lm }, range: { value: range }, map: { value: T[o.c] || null }, nmap: { value: T[o.n] || null }, uvx: { value: new Vector4(...m.lo, ...m.sz) }, rough: { value: o.r ?? .85 }, metal: { value: o.mt ?? 0 }, bump: { value: o.b ?? 1 }, gain: { value: o.g ?? 1 } } });
}
export function sceneryParts(buf, lm, look, range = 2) {
  const [h, o] = open(buf); sceneryParts.info = h.s;
  return h.m.map(m => {
    const g = new BufferGeometry(), p = planar(buf, Int16Array, o + m.p, m.v, 3), f = new Float32Array(m.v * 3); for (let i = 0; i < m.v; i++) for (let k = 0; k < 3; k++) f[i * 3 + k] = p.array[i * 4 + k] / h.s.k;
    const fix = (off, n) => { const a = planar(buf, Int16Array, off, n, 2), b = new Uint16Array(n * 2); for (let i = 0; i < b.length; i++) b[i] = a.array[i] + 32768; return new BufferAttribute(b, 2, true); };
    g.setAttribute('position', new BufferAttribute(f, 3)); g.setAttribute('normal', planar(buf, Int8Array, o + m.nr, m.v, 3, true)); g.setAttribute('uv', fix(o + m.a, m.v)); g.setAttribute('uvl', fix(o + m.b, m.v)); g.setAttribute('tint', planar(buf, Uint8Array, o + m.c, m.v, 3, true));
    g.setIndex(new BufferAttribute(m.big ? new Uint32Array(buf.slice(o + m.x, o + m.x + m.i * 4)) : new Uint16Array(buf.slice(o + m.x, o + m.x + m.i * 2)), 1)); g.computeBoundingSphere();
    return { name: m.n, geo: g, mat: surface(m, look[m.n.split('.')[0]] || {}, lm, range) };
  });
}

// ---------------------------------------------------------------- everything that moves takes its light from the place where it stands
const DVS = `attribute vec4 tint, kind; varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform float time;
void main(){ vUv = uv; vC = vec4(tint.rgb*tint.rgb,tint.a); vK = kind; ${PLACE} ${OUTPOS} }`;
const DFS = `varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform sampler2D map; uniform float glow, fade, lift; uniform vec3 mood, suit; uniform vec3 probe[4];
${LIGHT}
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) N = -N; vec3 alb = vC.rgb; float r = clamp(vK.x,.05,1.), mt = vK.y, ao = vC.a; vec3 em = vec3(0.);
#ifdef SUIT
  if(alb.b>.3 && alb.b>alb.r*1.7) alb = suit*(alb.b/.96);
#endif
  if(vK.w>.5){ alb = texture2D(map,vUv).rgb; if(vK.z>.2) em = alb*.35; } else em = alb*vK.z*7.; em *= glow;
#ifdef FACE
  vec2 q = (vUv-.5)*vec2(2.62,1.98); float bl = FACEV; vec3 teal = vec3(.20,.92,.80);
#endif
  float nv = max(dot(N,V),0.); vec3 F0 = mix(vec3(.045),alb,mt), F = F0+(max(vec3(1.-r),F0)-F0)*pow(1.-nv,5.);
  vec3 e = max(probe[0]+probe[1]*N.x+probe[2]*N.y+probe[3]*N.z, probe[0]*.18); vec3 D = sunC*e.r+skyC*e.g+lampC*e.b; D /= 1.+max(max(D.r,max(D.g,D.b))-.55,0.)*.75; D += lift*(.75+.35*dot(N,V));
  vec3 R = reflect(-V,N); vec3 c = alb*(1.-mt)*D*mix(1.,ao,.85) + (around(R, r)+vec3(lift*2.2*mt*(.25+.9*smoothstep(-.3,.7,R.y+R.z*.5))))*F*mix(ao,1.,.3)*REFK + em + mood*alb;
  c += (sunC*max(probe[0].r+dot(probe[1],vec3(sunV.x,0.,0.)),0.)*.0+lift)*F*pow(max(dot(R,normalize(V+vec3(.3,.8,.2))),0.),mix(60.,6.,r))*(1.-r)*.8;
  gl_FragColor = vec4(haze(c, vP), fade);
}`;
export function dynamic(o = {}) {
  const d = { REFK: o.refk ?? '1.' }; if (o.suit) d.SUIT = 1;
  return new ShaderMaterial({ vertexShader: DVS, fragmentShader: DFS, defines: d, side: o.two ? DoubleSide : FrontSide, uniforms: { ...U, map: { value: T.print_c || null }, glow: { value: 1 }, fade: { value: 1 }, lift: { value: 0 }, mood: { value: new Color(0, 0, 0) }, suit: { value: new Color(...(o.suit || [1, 1, 1])) }, probe: o.probe || { value: [0, 1, 2, 3].map(() => new Vector3(.3, .3, .3)) } } });
}
export const shadowMat = new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, stencilWrite: true, stencilFunc: EqualStencilFunc, stencilRef: 0, stencilZPass: IncrementStencilOp, uniforms: { sunV: U.sunV, dark: { value: .5 } },
  vertexShader: `uniform vec3 sunV; void main(){ vec4 w = modelMatrix*vec4(position,1.); w.xz -= sunV.xz/sunV.y*max(w.y,0.); w.y = .045; gl_Position = projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `uniform float dark; void main(){ gl_FragColor = vec4(0.,0.,0.,dark); }` });
// what shiny things reflect: the room itself, filmed once in all directions
const cubeT = new WebGLCubeRenderTarget(128, { type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter }), cubeC = new CubeCamera(.1, 300, cubeT); scene.add(cubeC);
export function reflectRoom(x, y, z) { U.cube.value = blank.texture; cubeC.position.set(x, y, z); cubeC.update(renderer, scene); renderer.setRenderTarget(null); U.cube.value = cubeT.texture; }
const blank = new WebGLCubeRenderTarget(2, { type: HalfFloatType }); { const s = new Scene(); s.background = new Color(.06, .06, .06); new CubeCamera(.1, 10, blank).update(renderer, s); renderer.setRenderTarget(null); }
export function propGeometry(buf) {
  const [h, o] = open(buf), G = {};
  for (const n in h) {
    const m = h[n], g = new BufferGeometry(), p = planar(buf, Int16Array, o + m.p, m.v, 3), f = new Float32Array(m.v * 3); for (let i = 0; i < m.v; i++) for (let k = 0; k < 3; k++) f[i * 3 + k] = p.array[i * 4 + k] / 32767 * m.k;
    g.setAttribute('position', new BufferAttribute(f, 3)); g.setAttribute('normal', planar(buf, Int8Array, o + m.n, m.v, 3, true)); g.setAttribute('uv', planar(buf, Uint16Array, o + m.u, m.v, 2, true));
    g.setAttribute('tint', planar(buf, Uint8Array, o + m.c, m.v, 4, true)); g.setAttribute('kind', planar(buf, Uint8Array, o + m.m, m.v, 4, true));
    g.setIndex(new BufferAttribute(m.big ? new Uint32Array(buf.slice(o + m.x, o + m.x + m.i * 4)) : new Uint16Array(buf.slice(o + m.x, o + m.x + m.i * 2)), 1)); g.computeBoundingSphere(); g.computeBoundingBox(); G[n] = g;
  }
  return G;
}

// ---------------------------------------------------------------- picture: mirror pass, scene, glow, film look
const rt = (w, h, o = {}) => new WebGLRenderTarget(Math.max(2, w | 0), Math.max(2, h | 0), { type: HalfFloatType, depthBuffer: false, ...o });
const quad = new Mesh(new PlaneGeometry(2, 2)), qs = new Scene(), qc = new OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; qs.add(quad);
const FULL = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }`;
const pass = (fs, u) => new ShaderMaterial({ vertexShader: FULL, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
const down = pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = min(texture2D(t,vUv+o*px).rgb,vec3(40.)); if(first>.5){ float l = max(c.r,max(c.g,c.b)); c *= smoothstep(.55,2.2,l)/(1.+l*.06); } return c; }
void main(){ gl_FragColor = vec4(s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.); }`, { t: { value: null }, px: { value: new Vector2() }, first: { value: 0 } });
const up = pass(`varying vec2 vUv; uniform sampler2D t, b; uniform vec2 px; uniform float k; vec3 s(vec2 o){ return texture2D(t,vUv+o*px).rgb; }
void main(){ vec3 c = s(vec2(0.))*4.+(s(vec2(1.,0.))+s(vec2(-1.,0.))+s(vec2(0.,1.))+s(vec2(0.,-1.)))*2.+s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)); gl_FragColor = vec4(texture2D(b,vUv).rgb+c/16.*k,1.); }`, { t: { value: null }, b: { value: null }, px: { value: new Vector2() }, k: { value: .9 } });
export const film = pass(`varying vec2 vUv; uniform sampler2D t, b; uniform float expo, glow, time, vig, rush, hurt; uniform vec3 lift, tone; uniform vec2 px;
vec3 aces(vec3 v){ v = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a = v*(v+.0245786)-.000090537, q = v*(.983729*v+.4329510)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/q),0.,1.); }
void main(){ vec2 d = vUv-.5; float e = dot(d,d); vec3 c = texture2D(t,vUv).rgb;
  if(rush>.01){ vec2 s = d*e*rush*.05; c = (c+texture2D(t,vUv-s).rgb+texture2D(t,vUv-s*2.).rgb+texture2D(t,vUv-s*3.).rgb)*.25; }
  c += texture2D(b,vUv).rgb*glow; c = c*tone+lift*.02; c *= expo*(1.-vig*smoothstep(.12,.62,e)); c = mix(c, vec3(dot(c,vec3(.4)))*vec3(1.5,.45,.4), hurt*(.25+e)); c = aces(c); c = mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-.055, step(.0031308,c));
  float g = fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor = vec4(c+g*.018,1.); }`,
  { t: { value: null }, b: { value: null }, expo: { value: 1 }, glow: { value: .5 }, time: U.time, vig: { value: .8 }, rush: { value: 0 }, hurt: { value: 0 }, lift: { value: new Color(0, 0, 0) }, tone: { value: new Color(1, 1, 1) }, px: { value: new Vector2() } });
let main, chain = [], ups = [], W = 1, H = 1;
export const Q = { ratio: Math.min(devicePixelRatio || 1, phone ? 1.6 : 1.75), max: Math.min(devicePixelRatio || 1, phone ? 1.6 : 1.75), wet: true };
let onsize = () => camera.updateProjectionMatrix(); export const sized = f => onsize = f;
export function resize() {
  const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Q.ratio); renderer.setSize(w, h, false); W = Math.round(w * Q.ratio); H = Math.round(h * Q.ratio);
  [main, ...chain, ...ups].forEach(t => t?.dispose()); main = rt(W, H, { depthBuffer: true, stencilBuffer: true, samples: 4 }); 
  chain = []; ups = []; for (let i = 0, a = W / 2, b = H / 2; i < 6 && Math.min(a, b) > 6; i++, a /= 2, b /= 2) { chain.push(rt(a, b)); ups.push(rt(a, b)); }
  camera.aspect = w / h; onsize();
}
const blit = (m, target) => { quad.material = m; renderer.setRenderTarget(target); renderer.render(qs, qc); };
export function draw() {
  renderer.setRenderTarget(main); renderer.render(scene, camera);
  let src = main; chain.forEach((c, i) => { down.uniforms.t.value = src.texture; down.uniforms.px.value.set(1 / src.width, 1 / src.height); down.uniforms.first.value = i ? 0 : 1; blit(down, c); src = c; });
  let acc = chain[chain.length - 1]; for (let i = chain.length - 2; i >= 0; i--) { up.uniforms.t.value = acc.texture; up.uniforms.b.value = chain[i].texture; up.uniforms.px.value.set(1 / acc.width, 1 / acc.height); blit(up, ups[i]); acc = ups[i]; }
  film.uniforms.t.value = main.texture; film.uniforms.b.value = acc.texture; blit(film, null);
}
