import {
  WebGLRenderer, Scene, PerspectiveCamera, OrthographicCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, Group, TextureLoader, WebGLRenderTarget,
  RepeatWrapping, ClampToEdgeWrapping, SRGBColorSpace, NoColorSpace, LinearSRGBColorSpace, LinearMipmapLinearFilter, LinearFilter, HalfFloatType, NoToneMapping, Vector2, Vector4, Color, PlaneGeometry, DoubleSide, FrontSide, MathUtils, EqualStencilFunc, IncrementStencilOp,
} from 'three';

export const BASE = new URL('snake3d/', document.baseURI).href;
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
export const camera = new PerspectiveCamera(62, 1, .1, 420);

// ---------------------------------------------------------------- files
let total = 0, done = 0;
export const progress = { reset() { total = done = 0; $('bar').style.width = '0'; } };
const track = p => { total++; return p.then(v => { done++; $('bar').style.width = Math.round(done / total * 100) + '%'; return v; }); };
const loader = new TextureLoader(), aniso = Math.min(phone ? 4 : 8, renderer.capabilities.getMaxAnisotropy()), cache = {};
export const T = {};
export const tex = name => cache[name] ||= track(new Promise((ok, no) => loader.load(BASE + name + '.webp', t => {
  const flat = /_(lm|gl)$/.test(name);
  t.colorSpace = /_c$/.test(name) ? SRGBColorSpace : NoColorSpace; t.wrapS = t.wrapT = flat ? ClampToEdgeWrapping : RepeatWrapping;
  t.anisotropy = flat ? 1 : aniso; t.generateMipmaps = !/_(lm|gl)$/.test(name); t.minFilter = t.generateMipmaps ? LinearMipmapLinearFilter : LinearFilter; ok(T[name] = t);
}, undefined, no))).catch(e => { delete cache[name]; throw e; });
const data = {};
export const file = name => data[name] ||= track((async () => {
  const r = await fetch(BASE + name + '.dat'); if (!r.ok) throw new Error(name + ' ' + r.status);
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
})()).catch(e => { delete data[name]; throw e; });
function open(buf) { const n = new DataView(buf).getUint32(0, true); return [JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), 4 + n]; }
const planar = (buf, A, off, n, c, norm) => {
  const s = new A(buf, off, n * c), w = A.BYTES_PER_ELEMENT * c % 4 ? c + 1 : c, d = new A(n * w);
  for (let k = 0; k < c; k++) for (let i = 0; i < n; i++) d[i * w + k] = s[k * n + i];
  return new BufferAttribute(d, w, norm);
};

// ---------------------------------------------------------------- shared uniforms and shader pieces
export const U = {
  time: { value: 0 }, gl: { value: null }, sunC: { value: new Color() }, skyC: { value: new Color() }, fireC: { value: new Color() }, zen: { value: new Color() }, hor: { value: new Color() }, night: { value: 0 },
};
export const SUNV = [-0.6143, 0.6935, 0.3765];
export const NOISE = `float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08; }`;
export const LIGHT = `
uniform sampler2D gl; uniform float time, night; uniform vec3 sunC, skyC, fireC, zen, hor;
${NOISE}
const vec3 SUN = vec3(-0.6143,0.6935,0.3765);
vec3 around(vec3 d, float r){                                    // what a shiny thing mirrors: sky, sun and the sunlit stones
  vec3 up = mix(hor, zen, pow(clamp(d.y,0.,1.),.55)); up += sunC*(.5*pow(max(dot(d,SUN),0.),mix(40.,3.,r))*(1.-r)+.06);
  vec3 dn = (sunC*.17+skyC*.16+fireC*.03)*vec3(1.,.93,.80); float k = mix(.06,.7,r); vec3 c = mix(dn, up, smoothstep(-k,k,d.y+.02)); float tr = smoothstep(.10,.30,d.y+vn(vec2(atan(d.x,d.z)*6.,1.))*.22); return mix(mix(c*vec3(.30,.38,.22),c,tr),c,max(r,step(d.y,-.02))); }
float ggx(vec3 N, vec3 V, vec3 L, float r){
  vec3 H = normalize(V+L); float a = r*r, nh = max(dot(N,H),0.), d = nh*nh*(a*a-1.)+1., k = (r+1.)*(r+1.)/8., nv = max(dot(N,V),.02), nl = max(dot(N,L),0.);
  return a*a/(d*d) / (4.*(nv*(1.-k)+k)*(nl*(1.-k)+k)) * nl;
}
vec3 floorLight(vec2 p){ vec3 g = texture2D(gl, vec2(p.x+11.5, 11.5-p.y)/23.).rgb; return g*g*2.; }
vec3 haze(vec3 c, vec3 P){ float d = length(cameraPosition-P); return mix(c, mix(hor*.8, sunC*.3+hor*.5, .25), (1.-exp(-max(d-26.,0.)*.008))); }`;
const PLACE = `
  vec4 lp = vec4(position,1.); vec3 ln = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix*lp; ln = mat3(instanceMatrix)*ln;
#endif`;
const OUTPOS = `
  vec4 w = modelMatrix*lp; vP = w.xyz; vN = mat3(modelMatrix)*ln; gl_Position = projectionMatrix*viewMatrix*w;`;

// ---------------------------------------------------------------- the scenery: sun, sky and torch light calculated in advance, mixed live
const VS = `attribute vec2 uvl; attribute vec3 tint; varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform vec4 uvx; uniform float time;
void main(){ vUv = uv*uvx.zw+uvx.xy; vL = uvl; vC = tint*1.6; ${PLACE}
#ifdef SWAY
  float sw = clamp(position.y-.05,0.,2.2); lp.x += sin(time*1.3+position.z*.8+position.x*.5)*SWAY*sw+sin(time*3.1+position.x*3.+position.z*2.3)*SWAY*.35*sw; lp.z += cos(time*1.1+position.x*.9+position.y*.4)*SWAY*.6*sw;
#endif
${OUTPOS} }`;
const FS = `varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform sampler2D map, nmap, lm; uniform float rough, metal, bump, gain;
${LIGHT}
vec3 bumped(vec3 N, vec3 t){ t.xy *= bump; vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy,N), b = cross(N,dx), A = a*ux.x+b*uy.x, B = a*ux.y+b*uy.y; float m = max(dot(A,A),dot(B,B)); if(m<=0.) return N; return normalize(mat3(A,B,N/inversesqrt(m))*t); }
void main(){
  vec3 G = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) G = -G; vec3 alb = vC; float r = rough; vec3 N = G;
#ifdef MAP
  alb *= texture2D(map, vUv).rgb;
#endif
#ifdef EMIT
  gl_FragColor = vec4(haze(alb*gain*(.35+night)*(1.+.12*sin(time*9.)*sin(time*5.3)), vP), 1.); return;
#endif
#ifdef VLIT
  vec3 E = vec3(vL, vUv.x);
#else
  vec3 E = texture2D(lm, vL).rgb;
#endif
  E *= E*2.;
#ifdef NMAP
  N = bumped(G, texture2D(nmap, vUv).xyz*2.-1.);
#endif
#ifdef WATER
  vec2 q = vP.xz*1.3; float t = time*.5; vec2 g = vec2(vn(q+vec2(t,0.))-vn(q+vec2(t+.2,0.)), vn(q+vec2(0.,t))-vn(q+vec2(0.,t+.2)))+.5*vec2(vn(q*3.1-t)-vn(q*3.1-t+.2),vn(q*2.7+t*1.4)-vn(q*2.7+t*1.4+.2)); N = normalize(vec3(g.x*.5,1.,g.y*.5));
  float fr = .03+.97*pow(1.-max(dot(N,V),0.),5.); vec3 w = vec3(.03,.10,.075)*(sunC*E.r+skyC*.8)+around(reflect(-V,N),.02)*fr+sunC*E.r*ggx(N,V,SUN,.09); gl_FragColor = vec4(haze(w,vP),1.); return;
#endif
#ifdef PAVED
  if(vP.y<.12 && max(abs(vP.x),abs(vP.z))<11.05){ vec2 f = abs(fract(vP.xz)-.5)*2.; float j = max(f.x,f.y), n = vn(vP.xz*2.6)*.6+vn(vP.xz*9.)*.4, e = max(abs(vP.x),abs(vP.z))/11.; float ms = smoothstep(.52,.72,n*.62+j*j*j*.30+e*e*e*.22-.06); alb = mix(alb, vec3(.10,.155,.035)*(.55+n), ms*.88); alb *= .90+.2*vn(vP.xz*.55); r = mix(r,1.,ms); }
#endif
  float ns = dot(N,SUN), gs = max(dot(G,SUN),.0);
#ifdef LEAF
  vec3 dif = sunC*E.r*(1.+.55*pow(max(dot(-V,SUN),0.),2.))+skyC*E.g+fireC*E.b; vec3 c = alb*dif*gain; r = .5; vec3 F0 = vec3(.04); c += sunC*E.r*ggx(G,V,SUN,.45)*.05;
#else
  vec3 dif = sunC*E.r*clamp((ns+.12)/(gs+.12),0.,2.2)+skyC*E.g*mix(1.,.6+.5*N.y/max(G.y,.45),.6)+fireC*E.b*mix(1.,clamp(1.+(N.x-G.x+N.z-G.z)*.8,.4,1.6),.8);
  vec3 F0 = mix(vec3(.04),alb,metal), c = alb*dif*gain*(1.-metal*.7); float fs = pow(1.-max(dot(N,V),0.),5.); c += sunC*E.r/(gs+.2)*ggx(N,V,SUN,r)*F0*1.6+around(reflect(-V,N),r)*(F0+(max(vec3(1.-r),F0)-F0)*fs)*min(E.g*1.3+.05,1.)*(1.-r*.5);
#endif
  gl_FragColor = vec4(haze(c, vP), 1.);
}`;
export function surface(m, o, lm) {
  const d = {}; if (o.c) d.MAP = 1; if (o.n) d.NMAP = 1; if (o.em) d.EMIT = 1; if (o.sway) d.SWAY = o.sway.toFixed(3); if (o.vl) { d.VLIT = 1; d.LEAF = 1; } if (o.water) d.WATER = 1; if (o.paved) d.PAVED = 1;
  return new ShaderMaterial({ vertexShader: VS, fragmentShader: FS, defines: d, side: o.two ? DoubleSide : FrontSide, uniforms: {
    ...U, lm: { value: lm }, map: { value: T[o.c] || null }, nmap: { value: T[o.n] || null }, uvx: { value: new Vector4(...m.lo, ...m.sz) }, rough: { value: o.r ?? .85 }, metal: { value: o.mt ?? 0 }, bump: { value: o.b ?? 1 }, gain: { value: o.g ?? 1 } } });
}
export function sceneryParts(buf, lm, look) {
  const [h, o] = open(buf);
  return h.m.map(m => {
    const g = new BufferGeometry(), p = planar(buf, Int16Array, o + m.p, m.v, 3), f = new Float32Array(m.v * 3); for (let i = 0; i < m.v; i++) for (let k = 0; k < 3; k++) f[i * 3 + k] = p.array[i * 4 + k] / h.s.k;
    const fix = (off, n) => { const a = planar(buf, Int16Array, off, n, 2), b = new Uint16Array(n * 2); for (let i = 0; i < b.length; i++) b[i] = a.array[i] + 32768; return new BufferAttribute(b, 2, true); };
    g.setAttribute('position', new BufferAttribute(f, 3)); g.setAttribute('normal', planar(buf, Int8Array, o + m.nr, m.v, 3, true)); g.setAttribute('uv', fix(o + m.a, m.v)); g.setAttribute('uvl', fix(o + m.b, m.v)); g.setAttribute('tint', planar(buf, Uint8Array, o + m.c, m.v, 3, true));
    g.setIndex(new BufferAttribute(m.big ? new Uint32Array(buf.slice(o + m.x, o + m.x + m.i * 4)) : new Uint16Array(buf.slice(o + m.x, o + m.x + m.i * 2)), 1)); g.computeBoundingSphere();
    return { name: m.n, geo: g, mat: surface(m, look[m.n] || {}, lm), info: h.s };
  });
}

// ---------------------------------------------------------------- everything that moves
const SCALES = `
// overlapping scales: height in x, edge line in y
vec2 scales(vec2 p){ vec2 q = vec2(p.x, p.y); float row = floor(q.y); q.x += mod(row,2.)*.5; vec2 f = fract(q)-vec2(.5,0.); float d = length(vec2(f.x*1.15,f.y-.10)); float row2 = row-1.; vec2 q2 = vec2(p.x+mod(row2,2.)*.5,p.y); vec2 g = vec2(fract(q2.x)-.5, fract(q2.y)+1.); float d2 = length(vec2(g.x*1.15,g.y-.10));
  float in2 = step(d2,1.02); float a = in2>.5?d2:d; return vec2(1.-a*.6, smoothstep(.80,1.02,d2)*in2+(1.-in2)*smoothstep(.62,.0,f.y)*.35); }`;
const DVS = `attribute vec4 tint, kind; varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN, vO; uniform float time;
void main(){ vUv = uv; vO = position; vC = vec4(tint.rgb*tint.rgb,tint.a); vK = kind; ${PLACE} ${OUTPOS} }`;
const DFS = `varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN, vO; uniform float glow; uniform vec3 mood;
${LIGHT}
${SCALES}
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) N = -N; vec3 alb = vC.rgb; float r = clamp(vK.x,.05,1.), mt = vK.y, ao = vC.a, sheen = 0.; vec3 em = alb*vK.z*12.*glow;
#ifdef BODY
  float s = vUv.x, a = abs(vUv.y-.5)*2.; vec3 pu = vec3(.150,.030,.62), pd = vec3(.045,.007,.26), cr = vec3(.86,.66,.34), gd = vec3(.95,.52,.06); // a: 0 on the back, 1 under the belly
  float cell = abs(fract(s*1.05+.25)-.5)*2., dia = a*2.5+cell*1.05; alb = mix(pu,pd,smoothstep(1.32,1.0,dia)); alb = mix(alb, gd, smoothstep(.86,.72,dia)); alb = mix(alb, pd, smoothstep(.34,.22,dia)*.85); float sp = length(vec2((abs(fract(s*1.05+.75)-.5))*1.,(a-.50)*1.1)); alb = mix(alb, gd*.9, smoothstep(.11,.08,sp)); alb = mix(alb, cr, smoothstep(.62,.70,a)); r = .34; ao = mix(1.,.35,smoothstep(.55,1.,a)); vec2 sc = vec2(vUv.y*26.,s*15.); float skin = 1.;
#else
  float skin = step(.5,vK.w); vec2 sc = vec2(atan(vO.x,vO.y+.10)*7.5, vO.z*-15.);
#endif
  if(skin>.5){ vec2 k = fwidth(sc); float fade = smoothstep(.42,.16,max(k.x,k.y)); vec2 h = scales(sc); float hh = h.x*.007*fade; vec3 dx = dFdx(vP), dy = dFdy(vP), R1 = cross(dy,N), R2 = cross(N,dx); float det = dot(dx,R1); vec2 dh = clamp(vec2(dFdx(hh),dFdy(hh)),-.35*length(dx),.35*length(dx)); N = normalize(abs(det)*N-sign(det)*(dh.x*R1+dh.y*R2)); r = .42; alb *= mix(1.,mix(1.10,.50,h.y),fade); sheen = 1.; }
  vec3 g = floorLight(vP.xz); float sh = min(g.r/.69,1.); float nl = dot(N,SUN); vec3 F0 = mix(vec3(.045),alb,mt);
  float hgt = clamp(vP.y*2.2,0.,1.); vec3 amb = skyC*max(g.g,.25)*(.55+.45*N.y)+(sunC*sh*.20+skyC*.10)*vec3(1.,.92,.78)*(.5-.5*N.y)+fireC*g.b*(.75+.25*N.y); vec3 dif = sunC*sh*max(mix(nl,(nl+.25)/1.25,sheen*.6),0.)*.98;
  float nv = max(dot(N,V),0.); vec3 F = F0+(max(vec3(1.-r),F0)-F0)*pow(1.-nv,5.);
  vec3 c = alb*(1.-mt)*(dif*mix(1.,ao,.5)+amb*ao*(.5+.5*hgt)) + around(reflect(-V,N), r)*F*mix(ao,1.,.3)*(.45+.55*g.g) + sunC*sh*min(ggx(N,V,SUN,max(r,.16)),6.)*F*1.6 + em + mood*alb;
  c += sheen*alb*pow(1.-nv,3.)*(skyC*.5+sunC*sh*.25);
  gl_FragColor = vec4(haze(c, vP), 1.);
}`;
export function dynamic(o = {}) {
  return new ShaderMaterial({ vertexShader: DVS, fragmentShader: DFS, defines: o.body ? { BODY: 1 } : {}, side: o.two ? DoubleSide : FrontSide, uniforms: { ...U, glow: { value: 1 }, mood: { value: new Color(0, 0, 0) } } });
}
// real shadows: the same shape pressed flat on the stones along the sunlight, counted once per pixel
export const shadowMat = new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, stencilWrite: true, stencilFunc: EqualStencilFunc, stencilRef: 0, stencilZPass: IncrementStencilOp, uniforms: U,
  vertexShader: `varying vec2 vP; void main(){ vec4 lp = vec4(position,1.);
#ifdef USE_INSTANCING
  lp = instanceMatrix*lp;
#endif
  vec4 w = modelMatrix*lp; w.xz += vec2(0.6143,-0.3765)/0.6935*max(w.y-.01,0.); w.y = .022; vP = w.xz; gl_Position = projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `varying vec2 vP; uniform sampler2D gl; uniform vec3 sunC, skyC, fireC; void main(){ if(max(abs(vP.x),abs(vP.y))>11.05) discard; vec3 g = texture2D(gl, vec2(vP.x+11.5, 11.5-vP.y)/23.).rgb; g *= g*2.; vec3 s = sunC*g.r, a = s/(s+skyC*g.g*.85+fireC*g.b+.0001); gl_FragColor = vec4(0.,0.,0.,dot(a,vec3(.4,.4,.2))*.96); }` });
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
export function resize() {
  const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Q.ratio); renderer.setSize(w, h, false); W = Math.round(w * Q.ratio); H = Math.round(h * Q.ratio);
  [main, ...chain, ...ups].forEach(t => t?.dispose()); main = rt(W, H, { depthBuffer: true, stencilBuffer: true, samples: 4 });
  chain = []; ups = []; for (let i = 0, a = W / 2, b = H / 2; i < 6 && Math.min(a, b) > 6; i++, a /= 2, b /= 2) { chain.push(rt(a, b)); ups.push(rt(a, b)); }
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
const blit = (m, target) => { quad.material = m; renderer.setRenderTarget(target); renderer.render(qs, qc); };
export function draw() {
  renderer.setRenderTarget(main); renderer.render(scene, camera);
  let src = main; chain.forEach((c, i) => { down.uniforms.t.value = src.texture; down.uniforms.px.value.set(1 / src.width, 1 / src.height); down.uniforms.first.value = i ? 0 : 1; blit(down, c); src = c; });
  let acc = chain[chain.length - 1]; for (let i = chain.length - 2; i >= 0; i--) { up.uniforms.t.value = acc.texture; up.uniforms.b.value = chain[i].texture; up.uniforms.px.value.set(1 / acc.width, 1 / acc.height); blit(up, ups[i]); acc = ups[i]; }
  film.uniforms.t.value = main.texture; film.uniforms.b.value = acc.texture; blit(film, null);
}
