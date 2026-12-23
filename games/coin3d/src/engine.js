import {
  WebGLRenderer, Scene, PerspectiveCamera, OrthographicCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, Group, TextureLoader, WebGLRenderTarget,
  RepeatWrapping, ClampToEdgeWrapping, SRGBColorSpace, NoColorSpace, LinearSRGBColorSpace, LinearMipmapLinearFilter, LinearFilter, HalfFloatType, NoToneMapping, Vector2, Vector3, Vector4, EqualStencilFunc, IncrementStencilOp, Color, PlaneGeometry, DoubleSide, FrontSide, MathUtils,
} from 'three';

export const BASE = new URL('coin3d/', document.baseURI).href;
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
  const flat = /_(lm|env)$/.test(name);
  t.colorSpace = /_c$/.test(name) ? SRGBColorSpace : NoColorSpace; t.wrapS = t.wrapT = flat ? ClampToEdgeWrapping : RepeatWrapping;
  if (/_env$/.test(name)) t.wrapS = RepeatWrapping;
  t.anisotropy = flat ? 1 : aniso; t.generateMipmaps = !/_lm$/.test(name); t.minFilter = t.generateMipmaps ? LinearMipmapLinearFilter : LinearFilter; ok(T[name] = t);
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
  time: { value: 0 }, mir: { value: 1 }, env: { value: null }, refl: { value: null }, res: { value: new Vector2(1, 1) },
  sunC: { value: new Color() }, skyC: { value: new Color() }, fireC: { value: new Color() }, zen: { value: new Color() }, hor: { value: new Color() }, sunV: { value: new Vector3(0, 1, 0) },
  fogC: { value: new Color(.018, .016, .040) }, fogD: { value: .0105 }, flick: { value: 1 },
};
export const NOISE = `float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08; }`;
const LIGHT = `
uniform sampler2D env; uniform float time; uniform vec3 fogC; uniform float fogD;
${NOISE}
#ifdef LAND
uniform vec3 sunC, skyC, fireC, zen, hor, sunV;
vec3 around(vec3 d, float lod){ float r = clamp(lod*.13,0.,1.); vec3 up = mix(hor, zen, pow(clamp(d.y,0.,1.),.55))+sunC*(.5*pow(max(dot(d,sunV),0.),mix(40.,3.,r))*(1.-r)+.05); vec3 dn = (sunC*.16+skyC*.2+fireC*.10); float k = mix(.05,.7,r); return mix(dn,up,smoothstep(-k,k,d.y+.02)); }
#elif defined(SEA)
vec3 around(vec3 d, float lod){ float k = clamp(lod*.16,0.,1.), y = d.y; float w = pow(vn(d.xz/(abs(y)+.25)*3.+time*.5),3.)*step(0.,y)*(1.-k); vec3 up = mix(vec3(.05,.28,.40),vec3(.75,1.25,1.25),smoothstep(.0,1.,y))+vec3(2.2,2.4,2.1)*w*y; vec3 dn = mix(vec3(.05,.28,.38),vec3(.62,.60,.46),smoothstep(0.,.6,-y)); return mix(y>0.?up:dn, vec3(.32,.55,.56), k*.7); }
#else
vec3 around(vec3 d, float lod){ vec3 e = textureLod(env, vec2(.5+atan(d.x,-d.z)/6.28318, .5+asin(clamp(d.y,-1.,1.))/3.14159), lod).rgb; return e*e*12.; }
#endif
float ggx(vec3 N, vec3 V, vec3 L, float r){
  vec3 H = normalize(V+L); float a = r*r, nh = max(dot(N,H),0.), d = nh*nh*(a*a-1.)+1., k = (r+1.)*(r+1.)/8., nv = max(dot(N,V),.02), nl = max(dot(N,L),0.);
  return a*a/(d*d) / (4.*(nv*(1.-k)+k)*(nl*(1.-k)+k)) * nl;
}
#ifdef LAND
vec3 lights(vec3 P, vec3 N, vec3 V, float r, vec3 F0, out vec3 sp){ sp = sunC*min(ggx(N,V,sunV,max(r,.16)),6.); float sd = clamp(abs(P.x)*.25,0.,1.); return sunC*max((dot(N,sunV)+.15)/1.15,0.)+fireC*.30*(.55+.45*abs(N.x)-.25*N.y); }
vec3 haze(vec3 c, vec3 P){ float d = length(cameraPosition-P); return mix(c, fogC, 1.-exp(-pow(d*fogD,1.35))); }
#elif defined(SEA)
const vec3 SUN = vec3(.22,.93,.29); const vec3 sunC = vec3(1.,.96,.80)*1.75; const vec3 skyC = vec3(.16,.52,.74);
float caustic(vec3 p){ vec2 q = (p.xz-SUN.xz/SUN.y*p.y)*.92; float t = time*.6;
  float a = 0.; vec2 w = q; for(int n=0;n<3;n++){ w = w*1.35+vec2(t*.31,-t*.23)*float(n+1)*.6+vec2(sin(w.y*2.1+t),cos(w.x*1.9-t*1.1))*.42; a += abs(sin(w.x*1.7)*.5+sin(w.y*1.9+.7)*.5+sin((w.x+w.y)*1.2+t)*.5); }
  return .46+1.45*pow(clamp(1.-a*.40,0.,1.),2.6)*2.; }
vec3 lights(vec3 P, vec3 N, vec3 V, float r, vec3 F0, out vec3 sp){ vec3 c = sunC*caustic(P); sp = c*ggx(N,V,SUN,max(r,.2)); return c*max(dot(N,SUN)*.85+.15,0.)*.6; }
vec3 haze(vec3 c, vec3 P){ float d = length(cameraPosition-P); c *= exp(-d*vec3(.030,.007,.004)); float up = clamp(P.y*.045,0.,1.);
  return mix(c, mix(vec3(.012,.115,.20),vec3(.05,.30,.42),up), 1.-exp(-d*.021)); }
#else
vec3 lights(vec3 P, vec3 N, vec3 V, float r, vec3 F0, out vec3 sp){            // the street lamps stand every 16 m
  vec3 dif = vec3(0.); sp = vec3(0.); float k = floor(-P.z/16.), z1 = -(k*16.+8.), z2 = z1+(P.z>z1?16.:-16.);
  for(int i=0;i<4;i++){ vec3 d = vec3(i<2?-3.4:3.4, 5.7, (i==0||i==2)?z1:z2)-P; float q = dot(d,d); vec3 l = d*inversesqrt(q); float e = 24.*max(l.y,0.)/(q+.3); vec3 c = vec3(1.,.70,.42)*e; dif += c*max(dot(N,l),0.); sp += c*ggx(N,V,l,max(r,.12)); }
  return dif;
}
vec3 haze(vec3 c, vec3 P){ float d = length(cameraPosition-P); return mix(c, fogC*(1.+1.6*exp(-max(P.y,0.)*.10)), 1.-exp(-pow(d*fogD,1.35))); }
#endif`;
const PLACE = `
  vec4 lp = vec4(position,1.); vec3 ln = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix*lp; ln = mat3(instanceMatrix)*ln;
#endif`;
const OUTPOS = `
  vec4 w = modelMatrix*lp; vP = w.xyz; vN = mat3(modelMatrix)*ln; vP.y *= mir; vN.y *= mir; gl_Position = projectionMatrix*viewMatrix*w;`;

// ---------------------------------------------------------------- the scenery: light calculated in advance, wet ground reflects
const VS = `attribute vec2 uvl; attribute vec3 tint; varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform vec4 uvx; uniform float mir, time;
void main(){ vUv = uv*uvx.zw+uvx.xy; vL = uvl; vC = tint*1.6; ${PLACE}
#ifdef SWAY
  float sw = max(position.y-.15,0.); lp.x += sin(time*1.1+position.z*.9+position.x*.7+position.y*.9)*.085*sw; lp.z += cos(time*.9+position.x*1.3+position.y*.7)*.06*sw;
#endif
${OUTPOS} }`;
const FS = `varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform sampler2D map, nmap, mmap, lm, refl; uniform vec2 res; uniform float rough, metal, bump, gain, wetK, range, flick;
${LIGHT}
vec3 bumped(vec3 N, vec3 t){ t.xy *= bump; vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy,N), b = cross(N,dx), A = a*ux.x+b*uy.x, B = a*ux.y+b*uy.y; float m = max(dot(A,A),dot(B,B)); if(m<=0.) return N; return normalize(mat3(A,B,N/inversesqrt(m))*t); }
vec2 drops(vec2 p, float t){ vec2 o = vec2(0.); for(int i=0;i<2;i++){ vec2 q = p*(i==0?1.7:2.6)+float(i)*7.3; vec2 c = floor(q), f = fract(q)-.5; float h = h1(c+float(i)*17.), k = fract(t*.9+h*7.), r = h1(c+floor(t*.9+h*7.)*3.1); vec2 d = f-(vec2(r,fract(r*17.))-.5)*.5; float l = length(d), w = sin((l-k*.46)*62.)*smoothstep(.09,.0,abs(l-k*.46))*(1.-k); o += d/(l+.001)*w; } return o; }
void main(){
  vec3 G = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) G = -G; vec3 alb = vC; float r = rough, wet = 0.;
#ifdef MAP
  alb *= texture2D(map, vUv).rgb;
#endif
#ifdef LAVA
  { vec2 q = abs(G.y)>.75 ? vP.xz*vec2(.62,.42) : vec2(vP.z*1.1,vP.y*.55+time*.9); float t = time*.10; float w = fbm(q*1.6+t), n = fbm(q*1.7+vec2(w*1.6-t,w*1.2+t*1.4)); float cr = smoothstep(.44,.60,n), v = abs(vn(q*3.2+w*2.)-.5); vec3 h = mix(vec3(1.,.10,.006)*2.4, vec3(1.,.46,.07)*4.2, smoothstep(.50,.22,n)); h = mix(h, vec3(.055,.018,.012)+vec3(1.,.12,.01)*2.2*smoothstep(.07,.0,v), cr); gl_FragColor = vec4(haze(h,vP),1.); return; }
#endif
#ifdef CRYS
  { float nv = max(dot(G,V),0.); vec3 h = vC*(.25+1.3*pow(1.-nv,1.6)+.35*max(G.y,0.)+.5*fbm(vP.xy*2.+vP.zy))*gain; h += around(reflect(-V,G),1.)*.25; gl_FragColor = vec4(haze(h,vP),1.); return; }
#endif
#ifdef EMIT
  gl_FragColor = vec4(haze(alb*gain*flick, vP), 1.); return;
#endif
  
#ifdef VLIT
  vec3 E = max(vec3(vL,0.),vec3(VMIN,0.));
#else
  vec3 E = texture2D(lm, vL).rgb;
#endif
  E *= E*range; vec3 N = G;
#ifdef NMAP
  N = bumped(G, texture2D(nmap, vUv).xyz*2.-1.);
#endif
#ifdef LAND
  float gs = max(dot(G,sunV),0.);
#ifdef CRACK
  float path = step(-.35,vP.y)*smoothstep(4.4,3.9,abs(vP.x)); vec2 q = vP.xz*.62; float rg = abs(vn(q*1.5+vn(q*3.1)*1.1)-.5), rh = smoothstep(.045,.0,rg)*path*smoothstep(.35,.65,vn(q*.9+4.)+abs(vP.x)*.07); alb *= 1.-.6*smoothstep(.10,.03,rg)*path;
#endif
#ifdef SNOW
  alb = mix(alb*vec3(.80,.90,1.05),alb,clamp(E.r*1.6,0.,1.)); r = .8; N = normalize(mix(G,N,.45));
#endif
#ifdef ICE
  vec2 q = vP.xz+vP.yy*.3; float a1 = abs(vn(q*.85+vn(q*2.1)*.8)-.5), a2 = abs(vn((q-V.xz*.35)*1.4+9.)-.5), wh = smoothstep(.022,.0,a1)*.8+smoothstep(.03,.0,a2)*.35+smoothstep(.55,.85,fbm(q*1.1))*.35; alb = mix(alb*(.55+.5*fbm((q-V.xz*.5)*.7)), vec3(.85,.95,1.), wh*.55); N = normalize(N+vec3(vn(q*5.)-.5,0.,vn(q*5.+9.)-.5)*.10); r = .10+.25*wh;
#endif
  vec3 dif = sunC*E.r*clamp((dot(N,sunV)+.12)/(gs+.12),0.,2.2)+skyC*E.g*mix(1.,.6+.5*N.y/max(G.y,.45),.6)+fireC*E.b*clamp(1.+(N.x-G.x+N.z-G.z)*.7,.4,1.6);
#ifdef VLIT
  dif = sunC*E.r*(1.+.5*pow(max(dot(-V,sunV),0.),2.))+skyC*E.g; N = G; r = .6;
#endif
  vec3 F0 = mix(vec3(.04),alb,metal), c = alb*dif*gain*(1.-metal*.7); float fr = pow(1.-max(dot(N,V),0.),5.); c += (sunC*E.r/(gs+.2)*min(ggx(N,V,sunV,max(r,.12)),8.)*F0*1.6+around(reflect(-V,N),r*7.)*(F0+(max(vec3(1.-r),F0)-F0)*fr)*min(E.g*1.2+.05,1.)*(1.-r*.5));
#ifdef CRACK
  c += vec3(1.,.16,.015)*rh*2.4*(.75+.25*sin(time*1.3+vP.z*.4));
#endif
#ifdef SNOW
  vec2 sp = vP.xz*38.; float glit = step(.985,h1(floor(sp)))*smoothstep(.5,.1,length(fract(sp)-.5))*pow(.5+.5*sin(h1(floor(sp)+7.)*40.+dot(V,vec3(31.,17.,23.))),8.); c += (sunC+skyC)*glit*2.*smoothstep(16.,4.,length(cameraPosition-vP));
#endif
#elif defined(SEA)
  float cs = caustic(vP); vec3 dif = sunC*E.r*cs*mix(1.,clamp(.35+.75*dot(N,SUN)/max(dot(G,SUN),.25),0.,1.8),.9)+skyC*E.g*mix(1.,.65+.45*N.y/max(G.y,.4),.6)+vec3(1.,.55,.8)*E.b;
  vec3 c = alb*dif*gain; c += sunC*E.r*cs*ggx(N,V,SUN,.42)*.10;
#else
  float rel = dot(E,vec3(.34)); vec3 L = normalize(vec3(sign(vP.x)*-1.2,1.6,.5)); vec3 dif = E*mix(1.,clamp(.25+.75*(dot(N,L)+.2)/(max(dot(G,L),0.)+.2),0.,2.),.8);
  vec3 c = alb*dif*gain;
#ifdef WET
  vec3 m = texture2D(mmap, vP.xz*.105+vec2(.13,.4)).rgb; float pd = smoothstep(.10,.62,m.r)*wetK; wet = .35+.65*pd; r = mix(.42, .045, pd); c *= mix(.72,.40,pd);
  float dist = length(cameraPosition-vP); vec2 dr = drops(vP.xz, time)*pd*smoothstep(38.,6.,dist); vec3 Nw = normalize(mix(N, G, .55+.42*pd)+vec3(dr.x,0.,dr.y)*.55);
  float fr = .03+.97*pow(1.-clamp(dot(Nw,V),0.,1.),4.2); vec2 s = gl_FragCoord.xy/res; vec2 off = Nw.xz*vec2(.10,.16)*mix(1.6,.8,pd); vec3 rf = vec3(0.); float sm = mix(.075,.010,pd), ld = mix(3.4,.6,pd);
  for(int i=0;i<5;i++){ float k = (float(i)-2.)*.5; rf += min(textureLod(refl, vec2(s.x,s.y)+off+vec2(k*sm*.12,k*sm), ld).rgb, vec3(9.))*(1.-abs(k)*.45); } rf /= 3.65;
  c += rf*fr*mix(.75,1.15,pd);
  vec3 sp; lights(vP, Nw, V, max(r,.16), vec3(.04), sp); c += sp*(.02+fr*.35)*.5*min(rel*1.4,1.);
#else
  vec3 R = reflect(-V,N); float fr = pow(1.-max(dot(N,V),0.),5.); vec3 F0 = mix(vec3(.04),alb,metal), F = F0+(max(vec3(1.-r),F0)-F0)*fr; c *= 1.-metal*.7;
  c += around(R, r*8.)*F*min(rel*1.6+.12,1.1)*(1.-r*.55);
#endif
#endif
  gl_FragColor = vec4(haze(c, vP), 1.);
}`;
export function surface(m, o, lm, sea, range) {
  const d = {}; if (o.c) d.MAP = 1; if (o.n) d.NMAP = 1; if (o.wet) d.WET = 1; if (o.em) d.EMIT = 1; if (sea === 'land') { d.LAND = 1; for (const k of ['lava', 'crys', 'crack', 'snow', 'ice']) if (o[k]) d[k.toUpperCase()] = 1; } else if (sea) d.SEA = 1; if (o.sway) d.SWAY = 1; if (o.vl) { d.VLIT = 1; d.VMIN = o.sway ? 'vec2(.52,.60)' : 'vec2(.18,.45)'; }
  return new ShaderMaterial({ vertexShader: VS, fragmentShader: FS, defines: d, side: o.two ? DoubleSide : FrontSide, polygonOffset: !!o.up, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: {
    ...U, lm: { value: lm }, range: { value: range }, map: { value: T[o.c] || null }, nmap: { value: T[o.n] || null }, mmap: { value: T[o.m] || null }, uvx: { value: new Vector4(...m.lo, ...m.sz) },
    rough: { value: o.r ?? .85 }, metal: { value: o.mt ?? 0 }, bump: { value: o.b ?? 1 }, gain: { value: o.g ?? 1 }, wetK: { value: o.wet ?? 0 } } });
}
export function sceneryParts(buf, lm, look, sea, range = 12) {
  const [h, o] = open(buf);
  return h.m.map(m => {
    const g = new BufferGeometry(), p = planar(buf, Int16Array, o + m.p, m.v, 3), f = new Float32Array(m.v * 3); for (let i = 0; i < m.v; i++) for (let k = 0; k < 3; k++) f[i * 3 + k] = p.array[i * 4 + k] / h.s.k;
    const fix = (off, n) => { const a = planar(buf, Int16Array, off, n, 2), b = new Uint16Array(n * 2); for (let i = 0; i < b.length; i++) b[i] = a.array[i] + 32768; return new BufferAttribute(b, 2, true); };
    g.setAttribute('position', new BufferAttribute(f, 3)); g.setAttribute('normal', planar(buf, Int8Array, o + m.nr, m.v, 3, true)); g.setAttribute('uv', fix(o + m.a, m.v)); g.setAttribute('uvl', fix(o + m.b, m.v)); g.setAttribute('tint', planar(buf, Uint8Array, o + m.c, m.v, 3, true));
    g.setIndex(new BufferAttribute(m.big ? new Uint32Array(buf.slice(o + m.x, o + m.x + m.i * 4)) : new Uint16Array(buf.slice(o + m.x, o + m.x + m.i * 2)), 1)); g.computeBoundingSphere();
    return { name: m.n, geo: g, mat: surface(m, look[m.n] || {}, lm, sea, range), wet: !!look[m.n]?.wet };
  });
}

// ---------------------------------------------------------------- everything that moves
const DVS = `attribute vec4 tint, kind; varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform float mir, time;
void main(){ vUv = uv; vC = vec4(tint.rgb*tint.rgb,tint.a); vK = kind; ${PLACE}
#ifdef WAVE
  float wk = time*WAVE; lp.y += 0.; lp.xz += (position.y<0.? vec2(sin(wk+position.y*5.+position.x*3.),cos(wk*.9+position.y*4.+position.z*3.))*.10*min(-position.y,1.4) : vec2(0.)); float pul = 1.+.07*sin(wk*1.4)*step(-.05,position.y); lp.xz = (lp.xz-(modelMatrix*vec4(0.)).xz)*pul;
#endif
${OUTPOS} }`;
const DFS = `varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform sampler2D map; uniform float glow, fade; uniform vec3 mood;
${LIGHT}
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) N = -N; vec3 alb = vC.rgb; float r = clamp(vK.x,.05,1.), mt = vK.y, ao = vC.a; vec3 em = vec3(0.);
  if(vK.w>.5){ vec3 s = texture2D(map,vUv).rgb; alb = s*.5; em = s*vK.z*4.6; } else em = alb*vK.z*12.; em *= glow;
#ifdef FACE
  vec2 q = (vUv-.5)*vec2(2.62,1.98); float bl = FACEV; vec3 teal = vec3(.20,.92,.80);
#endif
  vec3 sp, dif = lights(vP, N, V, r, vec3(.04), sp); float nv = max(dot(N,V),0.); vec3 F0 = mix(vec3(.045),alb,mt), F = F0+(max(vec3(1.-r),F0)-F0)*pow(1.-nv,5.);
  vec3 amb = around(N, 7.)*1.15;
#ifdef LAND
  amb = skyC*(.6+.4*N.y)+(sunC*.17+skyC*.12)*(.5-.5*N.y);
#endif
#ifdef SEA
  amb = mix(vec3(.10,.24,.27),vec3(.24,.62,.80),N.y*.5+.5)*.62;
#endif
  vec3 c = alb*(1.-mt)*(dif*mix(1.,ao,.6)+amb*ao) + around(reflect(-V,N), r*7.5)*F*mix(ao,1.,.25)*REFK + sp*F*mix(ao,1.,.5) + em + mood*alb;
#ifdef JELLY
  c = alb*(amb+dif*.5)*1.2+alb*pow(1.-nv,2.)*1.6+em; 
#endif
  gl_FragColor = vec4(haze(c, vP), fade);
}`;
export function dynamic(sea, o = {}) {
  const d = { REFK: o.refk ?? '1.' }; if (sea === 'land') d.LAND = 1; else if (sea) d.SEA = 1; if (o.wave) d.WAVE = o.wave.toFixed(2); if (o.jelly) d.JELLY = 1;
  return new ShaderMaterial({ vertexShader: DVS, fragmentShader: DFS, defines: d, side: o.two ? DoubleSide : FrontSide, transparent: !!o.clear, depthWrite: !o.clear,
    uniforms: { ...U, map: { value: T.sign_c || null }, glow: { value: 1 }, fade: { value: o.clear ?? 1 }, mood: { value: new Color(0, 0, 0) } } });
}
// real shadows for the sunlit worlds: the same shape pressed flat along the light, counted once per pixel
export const shadowMat = new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, stencilWrite: true, stencilFunc: EqualStencilFunc, stencilRef: 0, stencilZPass: IncrementStencilOp, uniforms: { sunV: U.sunV, dark: { value: .5 } },
  vertexShader: `uniform vec3 sunV; varying float vX; void main(){ vec4 lp = vec4(position,1.);
#ifdef USE_INSTANCING
  lp = instanceMatrix*lp;
#endif
  vec4 w = modelMatrix*lp; w.xz -= sunV.xz/sunV.y*max(w.y,0.); w.y = .03; vX = w.x; gl_Position = projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `varying float vX; uniform float dark; void main(){ if(abs(vX)>3.75) discard; gl_FragColor = vec4(0.,0.,0.,dark); }` });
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
let main, mirror, chain = [], ups = [], W = 1, H = 1;
export const Q = { ratio: Math.min(devicePixelRatio || 1, phone ? 1.6 : 1.75), max: Math.min(devicePixelRatio || 1, phone ? 1.6 : 1.75), wet: true };
export function resize() {
  const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Q.ratio); renderer.setSize(w, h, false); W = Math.round(w * Q.ratio); H = Math.round(h * Q.ratio);
  [main, mirror, ...chain, ...ups].forEach(t => t?.dispose()); main = rt(W, H, { depthBuffer: true, stencilBuffer: true, samples: 4 }); const k = phone ? .38 : .5; mirror = rt(W * k, H * k, { depthBuffer: true, generateMipmaps: true, minFilter: LinearMipmapLinearFilter });
  chain = []; ups = []; for (let i = 0, a = W / 2, b = H / 2; i < 6 && Math.min(a, b) > 6; i++, a /= 2, b /= 2) { chain.push(rt(a, b)); ups.push(rt(a, b)); }
  U.res.value.set(W, H); camera.aspect = w / h; camera.updateProjectionMatrix();
}
const blit = (m, target) => { quad.material = m; renderer.setRenderTarget(target); renderer.render(qs, qc); };
export const wetMeshes = new Set(), dryOnly = new Set();
export function draw() {
  if (wetMeshes.size) {
    root.scale.y = -1; U.mir.value = -1; U.refl.value = null; const off = [...wetMeshes, ...dryOnly].filter(m => m.visible); off.forEach(m => m.visible = false);
    renderer.setRenderTarget(mirror); renderer.render(scene, camera); off.forEach(m => m.visible = true); root.scale.y = 1; U.mir.value = 1; U.refl.value = mirror.texture;
  }
  renderer.setRenderTarget(main); renderer.render(scene, camera);
  let src = main; chain.forEach((c, i) => { down.uniforms.t.value = src.texture; down.uniforms.px.value.set(1 / src.width, 1 / src.height); down.uniforms.first.value = i ? 0 : 1; blit(down, c); src = c; });
  let acc = chain[chain.length - 1]; for (let i = chain.length - 2; i >= 0; i--) { up.uniforms.t.value = acc.texture; up.uniforms.b.value = chain[i].texture; up.uniforms.px.value.set(1 / acc.width, 1 / acc.height); blit(up, ups[i]); acc = ups[i]; }
  film.uniforms.t.value = main.texture; film.uniforms.b.value = acc.texture; blit(film, null);
}
