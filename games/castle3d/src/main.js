import {
  WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, Group, TextureLoader,
  RepeatWrapping, ClampToEdgeWrapping, SRGBColorSpace, RedFormat, LinearMipmapLinearFilter, LinearFilter, Vector2, Vector3, Vector4, Color,
  ACESFilmicToneMapping, AdditiveBlending, NormalBlending, PlaneGeometry, InstancedBufferGeometry, InstancedBufferAttribute, Points,
  DoubleSide, FrontSide, Raycaster, Box3, CanvasTexture, Sphere, MathUtils,
} from 'three';

const BASE = new URL('castle3d/', document.baseURI).href;
const $ = id => document.getElementById(id);
const TEST = location.hash === '#test', LIVE = location.hash === '#test-live';      // both only expose the internals to the test scripts
const ease = t => t * t * (3 - 2 * t);
const clamp = MathUtils.clamp, lerp = MathUtils.lerp;

// ---------------------------------------------------------------- renderer
let renderer;
try { renderer = new WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('start').classList.add('nogl'); throw e; }
const gl = renderer.getContext();
renderer.toneMapping = ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.3;
const scene = new Scene();
const camera = new PerspectiveCamera(62, 1, 0.05, 60);
const phone = matchMedia('(pointer: coarse)').matches;
let quality = Math.min(devicePixelRatio || 1, phone ? 1.75 : 2);

// ---------------------------------------------------------------- textures
let total = 1, done = 0;
const tick = () => { done++; $('bar').style.width = Math.round(done / total * 100) + '%'; };
const loader = new TextureLoader();
const aniso = Math.min(phone ? 4 : 8, renderer.capabilities.getMaxAnisotropy());
function tex(name, { srgb = false, red = false, repeat = true } = {}) {
  total++;
  return new Promise((ok, no) => loader.load(BASE + name + '.webp', t => {
    if (srgb) t.colorSpace = SRGBColorSpace;
    if (red) t.format = RedFormat;
    t.wrapS = t.wrapT = repeat ? RepeatWrapping : ClampToEdgeWrapping;
    t.anisotropy = red ? 1 : aniso;
    t.minFilter = red ? LinearFilter : LinearMipmapLinearFilter;
    t.generateMipmaps = !red;
    tick(); ok(t);
  }, undefined, no));
}
async function hallData() {
  total++;
  const r = await fetch(BASE + 'hall.dat');
  if (!r.ok) throw new Error('hall.dat ' + r.status);
  const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  tick(); return b;
}

// ---------------------------------------------------------------- the stone hall's own material:
// three pre-computed light layers (candles, moon, fire) that flicker separately,
// re-shaped per pixel by the surface bumps, with highlights from the real flame positions.
const U = {
  time: { value: 0 },
  lmR: { value: null }, lmG: { value: null }, lmB: { value: null },
  cR: { value: new Color(1.0, 0.60, 0.29) }, cG: { value: new Color(0.40, 0.60, 1.0) }, cB: { value: new Color(1.0, 0.43, 0.14) },
  src: { value: [] },
  fire: { value: new Vector3() },
  moon: { value: new Vector3(1, 0.64, -0.24).normalize() },
};
const NSRC = 6; U.lamp = { value: new Vector4(0, 0, 0, 0) };
const VS = `
attribute vec2 uvl; attribute vec3 tint;
varying vec2 vUv; varying vec2 vL; varying vec3 vP; varying vec3 vN; varying vec3 vC;
uniform vec4 uvx;
void main(){
  vUv = uv*uvx.zw+uvx.xy; vL = uvl; vC = tint*1.6;
  vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vN = mat3(modelMatrix)*normal;
  gl_Position = projectionMatrix*viewMatrix*w;
}`;
const FS = `
varying vec2 vUv; varying vec2 vL; varying vec3 vP; varying vec3 vN; varying vec3 vC;
uniform sampler2D map, nmap, mmap, lmR, lmG, lmB;
uniform vec3 cR, cG, cB, fire, moon, glow; uniform vec4 src[${NSRC}];
uniform float rough, metal, bump, gain; uniform float lift; uniform vec4 lamp;
vec3 bumped(vec3 N){
#ifdef NMAP
  vec3 t = texture2D(nmap, vUv).xyz*2.-1.; t.xy *= bump;
  vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv);
  vec3 a = cross(dy,N), b = cross(N,dx);
  vec3 T = a*ux.x+b*uy.x, B = a*ux.y+b*uy.y;
  float m = max(dot(T,T),dot(B,B)); if(m<=0.) return N;
  return normalize(mat3(T,B,N/inversesqrt(m))*t);
#else
  return N;
#endif
}
float ggx(vec3 N, vec3 V, vec3 L, float r){
  vec3 H = normalize(V+L); float a = r*r, nh = max(dot(N,H),0.), d = nh*nh*(a*a-1.)+1.;
  float k = (r+1.)*(r+1.)/8., nv = max(dot(N,V),.02), nl = max(dot(N,L),0.);
  return a*a/(3.1416*d*d) / (4.*(nv*(1.-k)+k)*(nl*(1.-k)+k)) * nl;
}
// how much more (or less) light this bump catches than the flat surface did when the light was calculated
float relief(vec3 N, vec3 G, vec3 L){ return mix(1., clamp((dot(N,L)+.12)/(max(dot(G,L),0.)+.22)*1.12, 0., 2.6), .85); }
void main(){
  vec3 G = normalize(vN); vec3 V = normalize(cameraPosition-vP); if(!gl_FrontFacing) G = -G;
  vec3 N = bumped(G);
  vec3 alb = vC; float r = rough, ao = 1., mt = metal;
#ifdef MAP
  alb *= texture2D(map, vUv).rgb;
#endif
#ifdef MMAP
  vec3 m = texture2D(mmap, vUv).rgb; ao = m.r; r = clamp(m.g*rough, .08, 1.); mt = max(metal, m.b);
#endif
  float eR = texture2D(lmR, vL).r, eG = texture2D(lmG, vL).r, eB = texture2D(lmB, vL).r;
  eR *= eR*8.; eG *= eG*10.; eB *= eB*10.;
  vec3 Lc = vec3(0.); float best = 0.; vec3 Ls = G;
  for(int i=0;i<${NSRC};i++){ vec3 d = src[i].xyz-vP; float q = dot(d,d)+.02; float w = src[i].w/q; vec3 l = d*inversesqrt(q); w *= max(dot(G,l),.0)+.02; Lc += l*w; if(w>best){best=w;Ls=l;} }
  Lc = normalize(Lc); vec3 Lf = normalize(fire-vP);
  vec3 Lw = normalize(vec3(5.,2.6,clamp(vP.z,-2.,1.7))-vP); vec3 Lm = normalize(mix(Lw, moon, smoothstep(.5,1.6,eG)));
  vec3 iR = cR*eR, iG = cG*eG, iB = cB*eB;
  vec3 dif = iR*relief(N,G,Lc)+iG*relief(N,G,Lm)+iB*relief(N,G,Lf);
  vec3 Lh = lamp.xyz-vP; float hd = dot(Lh,Lh); Lh *= inversesqrt(hd); float eH = lamp.w/(hd+.35); dif += vec3(1.,.74,.48)*eH*max(dot(N,Lh),0.);
  vec3 F0 = mix(vec3(.04), alb, mt);
  float fr = pow(1.-max(dot(N,V),0.),5.);
  vec3 F = F0+(max(vec3(1.-r),F0)-F0)*fr;
  vec3 sp = iR/max(dot(G,Ls),.18)*ggx(N,V,Ls,r)*.8 + iG/max(dot(G,Lm),.18)*ggx(N,V,Lm,r) + iB/max(dot(G,Lf),.18)*ggx(N,V,Lf,r);
  sp += vec3(1.,.74,.48)*eH*ggx(N,V,Lh,max(r,.3))*.5;
  vec3 R = reflect(-V,N); float up = .35+.65*smoothstep(-.6,.7,R.y);
  vec3 amb = (iR+iG+iB)*up*mix(.55,1.3,1.-r);
  vec3 c = alb*(1.-mt)*dif*mix(1.,ao,.55) + (min(sp,vec3(24.))*F*1.6 + amb*F)*mix(ao,1.,.3);
  c = c*gain + alb*lift + glow*alb;
  float fog = 1.-exp(-length(cameraPosition-vP)*.014); c = mix(c, vec3(.020,.022,.034), fog);
  gl_FragColor = vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function surface(m, o, T) {
  const d = {}; if (o.c) d.MAP = 1; if (o.n) d.NMAP = 1; if (o.m) d.MMAP = 1;
  return new ShaderMaterial({
    vertexShader: VS, fragmentShader: FS, defines: d, side: o.two ? DoubleSide : FrontSide,
    uniforms: {
      lmR: U.lmR, lmG: U.lmG, lmB: U.lmB, cR: U.cR, cG: U.cG, cB: U.cB, src: U.src, fire: U.fire, moon: U.moon, lamp: U.lamp,
      map: { value: T[o.c] || null }, nmap: { value: T[o.n] || null }, mmap: { value: T[o.m] || null },
      uvx: { value: new Vector4(...m.lo, ...m.sz) }, rough: { value: o.r ?? 1 }, metal: { value: o.mt ?? 0 }, bump: { value: o.b ?? 1 },
      gain: { value: o.g ?? 1 }, lift: { value: o.l ?? .0025 }, glow: { value: new Color(0, 0, 0) },
    },
  });
}
const LOOK = {
  floor: { c: 'floor_c', n: 'floor_n', m: 'floor_m', r: .92, b: 1.15 }, wall: { c: 'wall_c', n: 'wall_n', m: 'wall_m', b: 1.25 },
  trim: { c: 'trim_c', n: 'trim_n', r: .82, b: 1.1 }, oak: { c: 'oak_c', n: 'oak_n', m: 'oak_m', r: .8 },
  iron: { r: .46, mt: .85, g: 1.5 }, soot: { r: 1 }, brass: { r: .30, mt: 1, g: 1.5 }, canvas: { c: 'portrait', r: .75, g: 1.75, l: .015 },
  leather: { c: 'leather_c', n: 'leather_n', r: .55 }, plain: { r: .9 }, wax: { r: .42, g: 1, l: .10 },
  rug: { c: 'rug_c', n: 'rug_n', r: .95, two: 1, g: 1.35 }, cloth: { c: 'leather_c', n: 'leather_n', r: .8, two: 1, b: .5, g: 1.25 },
  chair: { c: 'chair_c', n: 'chair_n', m: 'chair_m' }, table: { c: 'table_c', n: 'table_n', m: 'table_m' }, vase: { c: 'vase_c', n: 'vase_n', m: 'vase_m', g: 1.4 },
};
const lookOf = n => LOOK[n] || (n.startsWith('door') ? LOOK.oak : n.startsWith('iron') ? LOOK.iron : n.endsWith('_g') ? LOOK.brass : { ...LOOK.leather, g: 1.5 });

// ---------------------------------------------------------------- build
const Y = (x, y, z) => new Vector3(x, z, -y);          // from the modelling axes (z up) to three's (y up)
let S, parts = {}, doors = {}, books = {}, flames, glows, fireMesh, spill, boo, dust, shafts;
function build(buf, T) {
  const hl = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), o0 = 4 + hl;
  S = head.s;
  const attr = (A, off, n, c, norm) => {               // planar -> interleaved
    const s = new A(buf, o0 + off, n * c), stride = c === 3 && A.BYTES_PER_ELEMENT < 4 ? 4 : c, d = new A(n * stride);
    for (let k = 0; k < c; k++) for (let i = 0; i < n; i++) d[i * stride + k] = s[k * n + i];
    return new BufferAttribute(d, stride, norm);
  };
  for (const s of ['L', 'R']) { const g = new Group(); g.position.set((s === 'L' ? -1 : 1) * S.dw, 0, -S.YD); scene.add(g); doors[s] = g; }
  for (const m of head.m) {
    const g = new BufferGeometry();
    const p = attr(Int16Array, m.p, m.v, 3), f = new Float32Array(m.v * 3);
    for (let i = 0; i < m.v; i++) for (let k = 0; k < 3; k++) f[i * 3 + k] = p.array[i * 4 + k] / 2500;
    g.setAttribute('position', new BufferAttribute(f, 3));
    g.setAttribute('normal', attr(Int8Array, m.nr, m.v, 3, true));
    const uv = attr(Int16Array, m.a, m.v, 2), u0 = new Float32Array(m.v * 2); for (let i = 0; i < u0.length; i++) u0[i] = (uv.array[i] + 32768) / 65535;
    const ul = attr(Int16Array, m.b, m.v, 2), u1 = new Uint16Array(m.v * 2); for (let i = 0; i < u1.length; i++) u1[i] = ul.array[i] + 32768;
    g.setAttribute('uv', new BufferAttribute(u0, 2)); g.setAttribute('uvl', new BufferAttribute(u1, 2, true));
    const tint = attr(Uint8Array, m.c, m.v, 3, true); if (m.n === 'canvas') tint.array.fill(159); if (m.n === 'bk_orange') for (let i = 0; i < m.v; i++) tint.array.set([255, 118, 6], i * 4); if (m.n === 'bk_red') for (let i = 0; i < m.v; i++) tint.array.set([128, 7, 9], i * 4); g.setAttribute('tint', tint);
    g.setIndex(new BufferAttribute(m.big ? new Uint32Array(buf.slice(o0 + m.x, o0 + m.x + m.i * 4)) : new Uint16Array(buf.slice(o0 + m.x, o0 + m.x + m.i * 2)), 1));
    const mesh = new Mesh(g, surface(m, lookOf(m.n), T)); parts[m.n] = mesh; mesh.matrixAutoUpdate = false;
    const leaf = /^(door|iron)([LR])$/.exec(m.n);
    if (leaf) { const h = doors[leaf[2]]; mesh.position.copy(h.position).negate(); mesh.updateMatrix(); h.add(mesh); }
    else if (m.n.startsWith('bk_')) { const k = m.n.split('_')[1]; (books[k] ||= new Group()).add(mesh); scene.add(books[k]); }
    else scene.add(mesh);
  }
  // light sources for highlights
  const F = S.flames.map(f => ({ p: Y(...f), s: f[3] }));
  const mean = a => { const v = new Vector3(); let w = 0; a.forEach(f => { v.addScaledVector(f.p, f.s); w += f.s; }); return new Vector4(v.x / w, v.y / w, v.z / w, w); };
  const table = F.slice(0, 3), door = F.filter(f => f.s > 3.1), back = F.filter(f => f.s === 3), ring = F.filter(f => f.s === 1), side = F.filter(f => f.s === 1.1);
  U.src.value = [mean(table), mean([door[0]]), mean([door[1]]), mean(ring), mean(side), mean(back)];
  U.fire.value.copy(Y(S.fire[0] + .1, S.fire[1], S.fire[2] + .2));
  flames = makeFlames(F); makeFire(); makeSky(); makeShafts(); makeDust(); makeWebs(); makeSpill(); makeWayOut(); boo = makeBoo();
}

const NOISE = `float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08; }`;
const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;
const fx = (vs, fs, u = {}, o = {}) => new ShaderMaterial({ vertexShader: vs, fragmentShader: NOISE + fs, uniforms: { time: U.time, ...u }, transparent: true, depthWrite: false, blending: AdditiveBlending, ...o });
const PLAIN = `varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;

function makeFlames(F) {
  const quad = new PlaneGeometry(1, 1), mk = (mat, order) => {
    const g = new InstancedBufferGeometry(); g.index = quad.index; g.setAttribute('position', quad.attributes.position); g.setAttribute('uv', quad.attributes.uv);
    const a = new Float32Array(F.length * 4), b = new Float32Array(F.length * 2);
    F.forEach((f, i) => { a.set([f.p.x, f.p.y, f.p.z, f.s], i * 4); b.set([i * 7.31, 0], i * 2); });
    g.setAttribute('ip', new InstancedBufferAttribute(a, 4)); g.setAttribute('is', new InstancedBufferAttribute(b, 2)); g.instanceCount = F.length;
    g.boundingSphere = new Sphere(new Vector3(), 50); const m = new Mesh(g, mat); m.renderOrder = order; scene.add(m); return m;
  };
  const head = `attribute vec4 ip; attribute vec2 is; varying vec2 vUv; varying float vS, vE, vB; uniform float time;`;
  const flame = fx(`${head} void main(){ vUv=uv; vS=is.x; vE=is.y; vB=step(2.,ip.w); vec2 z=mix(vec2(.052,.105)*ip.w,vec2(.115,.20)*sqrt(ip.w)*.95,vB);
      vec3 d=cameraPosition-ip.xyz; vec3 r=normalize(vec3(d.z,0.,-d.x)); vec3 p=ip.xyz+r*position.x*z.x+vec3(0.,(position.y+.42)*z.y,0.);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    `varying vec2 vUv; varying float vS,vE,vB; uniform float time; void main(){ vec2 u=vUv; float t=time+vS;
      float sway=(vn(vec2(t*1.7,vS))-.5)*.34+(vn(vec2(t*5.,vS+3.))-.5)*.12; float x=(u.x-.5)*2.-sway*u.y*u.y*1.6;
      x+=vB*(fbm(vec2(u.x*3.,u.y*3.-t*3.2))-.5)*1.3*u.y; float tall=.86+.14*vn(vec2(t*3.,vS)); float y=u.y/tall;
      float w=mix(.40,.62,vB)*pow(max(y,0.),.42)*pow(max(1.-y,0.),mix(.72,.85,vB))*1.75; float b=smoothstep(w,w*.25,abs(x))*step(y,1.);
      vec3 c=mix(vec3(1.,.36,.06),vec3(1.,.80,.42),smoothstep(.1,.75,b)); c=mix(c,vec3(.12,.25,1.),(1.-vB)*smoothstep(.16,.0,y)*.8);
      c=mix(c,vec3(.25,1.,.45)*dot(c,vec3(.6)),vE); gl_FragColor=vec4(c*b*b*5.5,1.);${END}}`);
  const glow = fx(`${head} void main(){ vUv=uv; vS=is.x; vE=is.y; vB=step(2.,ip.w); vec4 v=viewMatrix*vec4(ip.xyz+vec3(0.,.04,0.),1.); v.z+=.12; float k=.42*sqrt(ip.w)*(1.+.35*vE); v.xy+=position.xy*k*2.; gl_Position=projectionMatrix*v; }`,
    `varying vec2 vUv; varying float vS,vE,vB; uniform float time; void main(){ float d=length(vUv-.5)*2.; float f=.85+.15*vn(vec2(time*6.,vS)); float g=pow(max(1.-d,0.),3.2)*.26+pow(max(1.-d,0.),12.)*.5; vec3 c=mix(vec3(1.,.50,.17),vec3(.2,1.,.4),vE); gl_FragColor=vec4(c*g*f,1.);${END}}`);
  glows = mk(glow, 6); const m = mk(flame, 5); glows.geometry.setAttribute('is', m.geometry.attributes.is); return m;
}
function makeFire() {
  fireMesh = new Group(); const [x, y] = S.fire;
  const mat = fx(PLAIN, `varying vec2 vUv; uniform float time, seed; void main(){ vec2 u=vUv; float t=time*1.15+seed;
    float n=fbm(vec2(u.x*4.5+seed,u.y*2.8-t*1.9)), n2=fbm(vec2(u.x*9.+seed*3.,u.y*5.-t*3.1)); float x=abs(u.x-.5)*2.;
    float h=(1.-x*x)*(.62+.38*vn(vec2(u.x*5.+seed,t*.9))); float b=h*1.18-u.y*1.12+(n-.5)*.85+(n2-.5)*.4*u.y; b*=smoothstep(.02,.34,u.y)*smoothstep(1.,.75,x);
    b=smoothstep(.12,.95,b); vec3 c=mix(vec3(.9,.10,.01),vec3(1.,.38,.05),smoothstep(.0,.45,b)); c=mix(c,vec3(1.,.78,.36),smoothstep(.45,.95,b)); gl_FragColor=vec4(c*b*1.5,1.);${END}}`, { seed: { value: 0 } }, { side: DoubleSide });
  for (let i = 0; i < 3; i++) {
    const m = new Mesh(new PlaneGeometry(1.12 - i * .16, .86 - i * .1), mat.clone()); m.material.uniforms.time = U.time; m.material.uniforms.seed.value = i * 4.7;
    m.position.copy(Y(x - .19 + i * .1, y + (i - 1) * .06, .52 - i * .03)); m.rotation.y = Math.PI / 2; m.renderOrder = 4; fireMesh.add(m);
  }
  const ember = new Mesh(new PlaneGeometry(1.0, .42), fx(PLAIN, `varying vec2 vUv; uniform float time; void main(){ vec2 u=vUv; float n=fbm(u*vec2(22.,10.)); float g=smoothstep(.52,.8,n)*(.6+.4*sin(time*1.6+n*30.)); float e=smoothstep(.5,.2,length(u-.5)); gl_FragColor=vec4(vec3(1.,.25,.04)*g*e*3.,1.);${END}}`));
  ember.position.copy(Y(x - .1, y, .1)); ember.rotation.x = -Math.PI / 2; ember.rotation.z = Math.PI / 2; fireMesh.add(ember);
  const halo = new Mesh(new PlaneGeometry(2.6, 2.2), fx(PLAIN, `varying vec2 vUv; uniform float time; void main(){ float d=length((vUv-.5)*2.); float f=.8+.2*vn(vec2(time*4.,1.)); gl_FragColor=vec4(vec3(1.,.36,.09)*pow(max(1.-d,0.),2.6)*.30*f,1.);${END}}`));
  halo.position.copy(Y(x + .34, y, .62)); halo.rotation.y = Math.PI / 2; halo.renderOrder = 6; fireMesh.add(halo); scene.add(fireMesh);
}
function makeSky() {
  const m = new Mesh(new PlaneGeometry(60, 30), new ShaderMaterial({ uniforms: { time: U.time }, vertexShader: PLAIN, fragmentShader: NOISE + `varying vec2 vUv; varying vec3 vP; uniform float time; void main(){
    vec2 p=vec2(vP.z,vP.y); vec3 c=mix(vec3(.030,.055,.12),vec3(.006,.011,.03),smoothstep(0.,14.,p.y));
    vec2 mo=p-vec2(-19.6,7.4); float d=length(mo); float disc=smoothstep(1.02,.97,d); float cr=fbm(mo*1.6+4.)*.6+.55;
    float cl=fbm(p*vec2(.22,.5)+vec2(time*.02,0.)); float cloud=smoothstep(.42,.8,cl);
    c+=vec3(.55,.68,.95)*(exp(-d*.55)*.32+exp(-d*1.6)*.35)*(1.-cloud*.4); c+=vec3(.16,.20,.30)*cloud*exp(-d*.22)*.8;
    float s=step(.9965,h1(floor(p*9.)))*step(3.,d)*smoothstep(.22,.05,length(fract(p*9.)-.5)); c+=vec3(.6,.7,.9)*s*(1.-cloud)*.7; c=mix(c,vec3(1.5,1.5,1.35)*cr*1.35,disc*(1.-cloud*.55));
    float hill=1.3+fbm(vec2(p.x*.35,2.))*2.4+fbm(vec2(p.x*3.,5.))*.55; c=mix(c,vec3(.004,.007,.014),smoothstep(hill+.06,hill-.06,p.y)); gl_FragColor=vec4(c,1.);${END}}` }));
  m.position.set(18, 9, 0); m.rotation.y = -Math.PI / 2; scene.add(m);
}
function makeShafts() {
  shafts = new Group(); const dir = U.moon.value.clone().negate(); const n = 9;
  const mat = fx(`attribute float edge; varying vec3 vP; varying vec2 vUv; varying float vE; void main(){ vUv=uv; vE=edge; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    `varying vec3 vP; varying vec2 vUv; varying float vE; uniform float time; void main(){ float a=smoothstep(0.,.12,vUv.x)*pow(1.-vUv.x,.8)*smoothstep(0.,.16,vUv.y)*smoothstep(1.,.84,vUv.y);
      float n=.55+.9*fbm(vP.xy*1.1+vec2(time*.05,time*.03)+vP.z); vec3 V=normalize(cameraPosition-vP); a*=vE*n*smoothstep(.15,1.,length(cameraPosition-vP)); gl_FragColor=vec4(vec3(.36,.55,1.)*a*.0105,1.);${END}}`, {}, { side: DoubleSide });
  for (const wy of S.win) for (let i = 0; i < n; i++) {
    const u = (i + .5) / n * 2 - 1, z = -(wy + u * .56), top = 2.75 + Math.sqrt(Math.max(0, 1.24 ** 2 - (Math.abs(u * .6) + .62) ** 2)), x0 = S.W + .1;
    const P = [], L = t => dir.clone().multiplyScalar(t);
    const a = new Vector3(x0, top, z), b = new Vector3(x0, 1.3, z); const ta = a.y / -dir.y, tb = b.y / -dir.y;
    [a, b, a.clone().add(L(ta)), b.clone().add(L(tb))].forEach(v => P.push(v.x, v.y, v.z));
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([0, 1, 0, 0, 1, 1, 1, 0]), 2));
    g.setAttribute('edge', new BufferAttribute(new Float32Array(4).fill(.65 + .35 * (1 - u * u)), 1)); g.setIndex([0, 1, 2, 2, 1, 3]);
    const m = new Mesh(g, mat); m.renderOrder = 7; shafts.add(m);
  }
  scene.add(shafts);
}
function makeDust() {
  const n = phone ? 220 : 420, p = new Float32Array(n * 3), s = new Float32Array(n); let q = 5; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { p.set([lerp(-3.8, 3.8, r()), lerp(.1, 3.6, r()), lerp(-4.8, 4.8, r())], i * 3); s[i] = r(); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('s', new BufferAttribute(s, 1));
  dust = new Points(g, fx(`attribute float s; varying float vA; varying float vW; uniform float time, px; void main(){ vec3 p=position; float t=time*.12+s*50.;
      p+=vec3(sin(t+s*9.),sin(t*.7+s*20.)*.6,cos(t*.9+s*5.))*.35; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float d=-v.z; gl_PointSize=min(px*(.5+s)*.010/d,px*.012); vA=smoothstep(.3,1.2,d)*smoothstep(7.,2.,d)*(.35+.65*s); vW=smoothstep(-1.,2.5,p.x); }`,
    `varying float vA, vW; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(mix(vec3(1.,.62,.32),vec3(.55,.72,1.),vW)*pow(max(1.-d,0.),2.)*vA*.38,1.);${END}}`, { px: { value: 800 } }));
  dust.frustumCulled = false; dust.renderOrder = 8; scene.add(dust);
}
function makeWebs() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.strokeStyle = '#fff'; let q = 9; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  const A = []; for (let i = 0; i <= 9; i++) A.push(i / 9 * Math.PI / 2 + (i % 9 ? (r() - .5) * .09 : 0));
  g.lineWidth = 1.4; g.globalAlpha = .55; for (const a of A) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 500 * (.8 + r() * .2), Math.sin(a) * 500 * (.8 + r() * .2)); g.stroke(); }
  for (let k = 1; k < 17; k++) for (let i = 0; i < 9; i++) { if (r() < .1) continue; const R = 24 + k * 24 + r() * 6, m = (A[i] + A[i + 1]) / 2; g.globalAlpha = .28 + r() * .3; g.lineWidth = .8 + r() * .7; g.beginPath(); g.moveTo(Math.cos(A[i]) * R, Math.sin(A[i]) * R); g.quadraticCurveTo(Math.cos(m) * R * .84, Math.sin(m) * R * .84, Math.cos(A[i + 1]) * R, Math.sin(A[i + 1]) * R); g.stroke(); }
  const t = new CanvasTexture(c); t.anisotropy = 4; const mat = new ShaderMaterial({ uniforms: { map: { value: t } }, vertexShader: PLAIN, fragmentShader: `varying vec2 vUv; uniform sampler2D map; void main(){ float a=texture2D(map,vUv).a; gl_FragColor=vec4(vec3(.20,.17,.14),a*.42);${END}}`, transparent: true, depthWrite: false, side: DoubleSide });
  // canvas origin (top-left) is the corner the web hangs from
  const web = (corner, a, b, s) => { const g = new BufferGeometry(), C = new Vector3(...corner), X = new Vector3(...a).multiplyScalar(s), Z = new Vector3(...b).multiplyScalar(s); const P = [C, C.clone().add(X), C.clone().add(Z), C.clone().add(X).add(Z)].flatMap(v => [v.x, v.y, v.z]); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([0, 1, 1, 1, 0, 0, 1, 0]), 2)); g.setIndex([0, 2, 1, 1, 2, 3]); const m = new Mesh(g, mat); m.renderOrder = 3; scene.add(m); };
  web([-3.98, 4.0, -4.62], [.75, 0, -.35], [0, -1, .04], 1.1); web([3.98, 4.02, -4.6], [-.75, 0, -.35], [0, -1, .04], 1.0);
  web([-1.68, 2.74, -4.62], [-.72, -.0, .1], [.0, -.7, .02], .6); web([-3.3, 1.95, -1.52], [.15, 0, .65], [0, -.7, 0], .5); web([3.55, 4.05, 1.0], [-.05, 0, -1], [0, -1, 0], .8);
}
function makeSpill() {
  spill = new Mesh(new PlaneGeometry(3.4, 5), fx(PLAIN, `varying vec2 vUv; uniform float k; void main(){ vec2 u=vUv; float w=.26+.20*(1.-u.y); float a=smoothstep(w,w*.55,abs(u.x-.5))*pow(u.y,1.5)*smoothstep(1.,.93,u.y); gl_FragColor=vec4(vec3(1.,.66,.34)*a*k*.42,1.);${END}}`, { k: { value: 0 } }));
  spill.rotation.x = -Math.PI / 2; spill.position.set(0, .03, -2.62); spill.renderOrder = 2; scene.add(spill);
  const beam = new Mesh(new PlaneGeometry(4.6, 4.6), fx(PLAIN, `varying vec2 vUv; uniform float k; void main(){ float d=length((vUv-.5)*vec2(2.3,2.)); gl_FragColor=vec4(vec3(1.,.72,.42)*pow(max(1.-d,0.),2.)*k*.42,1.);${END}}`, { k: spill.material.uniforms.k })); beam.position.set(0, 1.5, -4.7); beam.renderOrder = 7; scene.add(beam);
}
function makeWayOut() {      // the glow at the far end of the corridor
  const m = new Mesh(new PlaneGeometry(2.6, 3.4), new ShaderMaterial({ uniforms: { time: U.time }, vertexShader: PLAIN, fragmentShader: NOISE + `varying vec2 vUv; uniform float time; void main(){ vec2 u=vUv-vec2(.5,.42); float d=length(u*vec2(1.5,1.)); float n=fbm(vUv*4.+vec2(time*.12,-time*.2)); vec3 c=mix(vec3(2.6,1.75,.95),vec3(.55,.26,.09),smoothstep(.0,.62,d+(n-.5)*.25)); gl_FragColor=vec4(c,1.);${END}}` }));
  m.position.set(0, 1.7, -11.5); scene.add(m);
}
function makeBoo() {
  const N = 56, M = 44, P = [], Q = [], I = [];
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { P.push(i / N * Math.PI * 2, j / M, 0); Q.push(i / N, j / M); }
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; I.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(Q), 2)); g.setIndex(I); g.boundingSphere = new Sphere(new Vector3(), 3);
  const vs = `varying vec3 vN,vP,vL; varying float vV; uniform float time;
    vec3 body(float a,float v){ float t=time; float hd=.135*sqrt(max(1.-pow(1.-min(v/.26,1.),2.),0.)); float r=v<.26?hd:.135+.03*smoothstep(.26,.45,v)+.085*pow((v-.26)/.74,1.4);
      float fold=smoothstep(.28,1.,v); r*=1.+fold*(.13*sin(a*7.+t*1.1+v*3.)+.07*sin(a*11.-t*.8)); float y=.50-v*.92+fold*.045*sin(a*5.+t*1.7);
      vec3 p=vec3(sin(a)*r,y,cos(a)*r*.86); p.x+=fold*fold*.07*sin(t*1.3+v*4.); p.z-=fold*fold*(.13+.05*sin(t*.9)); 
      float arm=exp(-pow((v-.44)/.055,2.))*pow(abs(sin(a)),10.); p.x+=sign(sin(a))*arm*.13; p.y+=arm*(.04+.03*sin(t*2.+sign(sin(a)))); p.z+=arm*.06; return p; }
    void main(){ float a=position.x,v=position.y; vec3 p=body(a,v), d1=body(a+.03,v)-p, d2=body(a,min(v+.015,1.))-body(a,max(v-.015,.0))*1.; vL=p; vV=v; vN=normalize(mat3(modelMatrix)*cross(d1,d2)+vec3(0.,1e-5,0.)); vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
  const fs = NOISE + `varying vec3 vN,vP,vL; varying float vV; uniform float time,happy; void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N; float f=1.-max(dot(N,V),0.);
      float front=step(0.,vL.z); vec2 q=vec2(abs(vL.x)-.050,vL.y-.375); float bl=mix(1.,.12,step(.965,fract(time*.23))); float eye=smoothstep(1.,.72,length(q/vec2(.020,.030*bl)))*front;
      float cat=smoothstep(1.,.5,length((q-vec2(-.005,.011))/vec2(.0065,.0075)))*front; vec2 mq=vec2(vL.x,vL.y-.305+happy*vL.x*vL.x*-6.); float mo=smoothstep(1.,.7,length(mq/vec2(mix(.014,.030,happy),mix(.018,.014,happy))))*front;
      float wis=fbm(vL.xy*9.+vec2(0.,time*.25)); float lit=.55+.45*dot(N,normalize(vec3(-.4,.6,.5)));
      vec3 c=vec3(.50,.68,1.)*(.12+.30*lit)*(.75+.5*wis)+vec3(.55,.80,1.)*pow(f,2.2)*.95; c*=mix(1.,.05,max(eye,mo)); c+=cat*.9; float a=(.50+.42*pow(f,1.5))*smoothstep(1.,.62,vV+wis*.16); a=max(a,max(eye,mo)*.88); gl_FragColor=vec4(c,a);${END}}`;
  const m = new Mesh(g, new ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: { time: U.time, happy: { value: 0 } }, transparent: true, depthWrite: true }));
  m.renderOrder = 9; m.position.set(1.0, 1.55, -1.6); m.userData = { to: m.position.clone(), joy: 0 };
  const h = new Mesh(new PlaneGeometry(1.9, 1.9), fx(PLAIN, `varying vec2 vUv; void main(){ float d=length(vUv-.5)*2.; gl_FragColor=vec4(vec3(.30,.5,1.)*pow(max(1.-d,0.),2.4)*.20,1.);${END}}`)); h.renderOrder = 8; m.add(h); m.userData.halo = h; scene.add(m); return m;
}

// ---------------------------------------------------------------- sound, all synthesised here
const snd = { on: true };
snd.init = () => {
  if (snd.c || TEST) return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = snd.c = new C(), out = snd.out = c.createGain(); out.gain.value = snd.on ? .8 : 0; out.connect(c.destination);
  const b = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } snd.noise = b;
  const loop = (freq, q, gain, type) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = c.createGain(); g.gain.value = gain; s.connect(f).connect(g).connect(out); s.start(0, Math.random() * 3); return [f, g]; };
  const [wf, wg] = loop(420, 5, .16, 'bandpass'); const lfo = (hz, amt, p) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = hz; g.gain.value = amt; o.connect(g).connect(p); o.start(); }; lfo(.07, 170, wf.frequency); lfo(.11, .07, wg.gain);
  [, snd.fire] = loop(260, .5, .10, 'lowpass');
};
snd.burst = (dur, freq, gain, q = 1, to = freq) => { const c = snd.c; if (!c) return; const s = c.createBufferSource(); s.buffer = snd.noise; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q; const g = c.createGain(), t = c.currentTime; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f).connect(g).connect(snd.out); s.start(t, Math.random() * 3, dur); };
snd.tone = (f, at, dur, gain, type = 'sine') => { const c = snd.c; if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g).connect(snd.out); o.start(t); o.stop(t + dur + .05); };
snd.win = () => [523, 659, 784, 1047].forEach((f, i) => { snd.tone(f, i * .11, 1.4, .12); snd.tone(f * 2.01, i * .11, .9, .035); });
snd.bad = () => { snd.tone(150, 0, .35, .16, 'triangle'); snd.tone(112, .12, .5, .16, 'triangle'); };
snd.step = () => { snd.burst(.12, 180, .8, 1, 90); snd.burst(.05, 1500, .08); };
snd.creak = () => { const c = snd.c; if (!c) return; const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; o.type = 'sawtooth'; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 6; for (let i = 0; i < 26; i++) o.frequency.setValueAtTime(46 + Math.random() * 30 + i * 1.2, t + i * .1); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.22, t + .3); g.gain.linearRampToValueAtTime(.12, t + 2); g.gain.linearRampToValueAtTime(.0001, t + 2.8); o.connect(f).connect(g).connect(snd.out); o.start(t); o.stop(t + 3); snd.burst(.5, 90, 2.4, 1, 50); };

// ---------------------------------------------------------------- game
const G = { on: false, solved: new Set(), focus: null, hints: 0, t0: 0, over: false, open: 0, typed: '' };
const eye = new Vector3(.35, 1.62, 3.75), look = { yaw: 0.05, pitch: -.02 }, cam = { p: eye.clone(), yaw: .05, pitch: -.02, shift: 0, shiftX: 0 };
let walkTo = null, fly = null;
const PUZ = {
  candles: { at: [2.45, 1.1, -4.38], w: 1.75, h: .95, from: [0, .16, 1], title: 'The three candles', ask: 'Each candle has a Roman numeral. Add them together to find the secret code.', hint: ['III is 3 and VII is 7.', 'IV means one before five, so it is 4.', '3 + 7 + 4 = ?'], boo: [1.35, 1.62, -3.3] },
  books: { at: [-2.55, 1.86, -4.6], w: 1.35, h: .95, from: [.0, .02, 1], title: 'The rainbow shelf', ask: 'Six coloured books are out of order. Tap the book with the 3rd colour of the rainbow.', hint: ['A rainbow starts with red.', 'Red, orange, and then…', 'Look for the yellow book.'], boo: [-1.4, 1.75, -3.5] },
  portrait: { at: [-3.35, 2.92, -.55], w: 1.4, h: 1.65, from: [1, -.10, 0], title: 'The Count’s riddle', ask: '“I have cities but no houses, mountains but no trees, and water but no fish. What am I?”', hint: ['You can fold it up and put it in a pocket.', 'Travellers use it to find the way.', 'You find lots of them in an atlas.'], boo: [-2.2, 1.95, -1.75] },
};
const NAMES = Object.keys(PUZ);
const say = (t, happy) => { $('say').textContent = t; $('say').classList.remove('pop'); void $('say').offsetWidth; $('say').classList.add('pop'); if (boo && happy) boo.userData.joy = 1; };
const hud = () => { $('count').textContent = `${G.solved.size} of 3 solved`; };
// things you can tap
const V3 = (a, b) => new Box3(new Vector3(...a), new Vector3(...b));
const HOT = [
  ['candles', V3([1.5, .75, -5], [3.4, 1.75, -4])], ['books', V3([-3.5, 0, -5], [-1.6, 2.9, -4.5])], ['portrait', V3([-3.6, 2.15, -1.2], [-3.2, 3.8, .1])],
  ['door', V3([-1.05, 0, -5.3], [1.05, 3.5, -4.75])], ['fire', V3([-4, 0, -1.4], [-3.2, 1.6, .3])], ['chair', V3([-2.5, 0, -2.3], [-1.4, 1.1, -1.2])],
  ['window', V3([3.9, 1.2, -2.7], [4.6, 3.9, -1.3])], ['window', V3([3.9, 1.2, 1.0], [4.6, 3.9, 2.4])], ['rugwall', V3([-1.1, .8, 4.8], [1.1, 3.6, 5])],
];
const SOLID = [[-4, -1.45, -3.0, 1.85 - 1.0], [-2.62, -2.42, -1.3, -1.12], [-3.25, .75, -2.35, 1.45], [1.45, -5, 3.5, -4.0], [-3.6, -5, -1.5, -4.35]];
const free = (x, z) => { const inDoor = G.open > .9 && Math.abs(x) < .62 && z > -10.2; if (z < -4.45) return inDoor; if (Math.abs(x) > 3.35 || z > 4.45) return false; const r = .27; return !SOLID.some(([a, b, c, d]) => x > a - r && x < c + r && z > b - r && z < d + r); };

function viewFor(p) {
  const P = PUZ[p], tv = Math.tan(MathUtils.degToRad(camera.fov / 2)), port = camera.aspect < 1, usable = port ? .56 : .86, side = port ? 1 : 1 - Math.min(400, innerWidth * .46) / innerWidth;
  const d = Math.max(P.w / 2 / (tv * camera.aspect * side), P.h / 2 / (tv * usable)) + .12, n = new Vector3(...P.from).normalize(), at = new Vector3(...P.at), pos = at.clone().addScaledVector(n, d);
  if (p === 'portrait') { pos.x = Math.min(pos.x, 2.9); pos.y = Math.max(1.62, pos.y); }
  pos.z = Math.min(pos.z, 4.4); 
  const v = at.sub(pos); return { p: pos, yaw: Math.atan2(-v.x, -v.z), pitch: Math.atan2(v.y, Math.hypot(v.x, v.z)), shift: port ? (1 - usable) / 2 : 0, shiftX: (1 - side) / 2 };   // shift: leave room for the panel at the bottom
}
function flyTo(v, dur = 1.3, then) { const dy = Math.atan2(Math.sin(v.yaw - cam.yaw), Math.cos(v.yaw - cam.yaw)); fly = { t: 0, dur, a: { p: cam.p.clone(), yaw: cam.yaw, pitch: cam.pitch, shift: cam.shift, shiftX: cam.shiftX }, b: { p: v.p.clone(), yaw: cam.yaw + dy, pitch: v.pitch, shift: v.shift || 0, shiftX: v.shiftX || 0 }, then }; }
function focus(p) {
  if (G.solved.has(p)) return say('You already solved that one. Well done!');
  G.focus = p; walkTo = null; flyTo(viewFor(p)); const P = PUZ[p]; boo.userData.to.set(...P.boo); $('ptitle').textContent = P.title; $('pask').textContent = P.ask; $('pmsg').textContent = ''; G.typed = ''; G.h = 0; $('hint').disabled = false;
  const b = $('pbody'); b.innerHTML = '';
  const btn = (t, fn, c = '') => { const e = document.createElement('button'); e.textContent = t; e.className = c; e.onclick = fn; b.appendChild(e); return e; };
  if (p === 'candles') { b.className = 'pad'; const o = document.createElement('output'); o.id = 'code'; o.textContent = '– –'; b.appendChild(o); const show = () => o.textContent = (G.typed + '––').slice(0, 2).split('').join(' ');
    for (const k of '1234567890') btn(k, () => { if (G.typed.length > 1) G.typed = ''; G.typed += k; snd.tone(300 + 40 * k, 0, .15, .06); show(); if (G.typed.length === 2) { if (G.typed === '14') solve('candles'); else { wrong('That is not the code. Check the numerals again.'); setTimeout(() => { if (G.typed.length === 2 && G.focus === 'candles') { G.typed = ''; show(); } }, 700); } } }); }
  else if (p === 'portrait') { b.className = 'opts'; for (const a of ['A mirror', 'A map', 'A dream', 'A painting']) btn(a, () => a === 'A map' ? solve('portrait') : wrong('The Count shakes his head. Try again.')); }
  else { b.className = 'none'; }
  document.body.classList.add('focus');
}
function leave(back = true) {
  if (!G.focus) return; G.focus = null; document.body.classList.remove('focus'); const v = { p: eye.clone(), yaw: cam.yaw, pitch: clamp(cam.pitch, -.12, .12) }; eye.set(clamp(cam.p.x, -1.9, 2.4), 1.62, clamp(cam.p.z, -2.6, 3.6)); if (!free(eye.x, eye.z)) eye.set(.5, 1.62, 1.2); v.p.copy(eye); if (back) flyTo(v, .9);
}
function wrong(t) { snd.bad(); $('pmsg').textContent = t; $('panel').classList.remove('shake'); void $('panel').offsetWidth; $('panel').classList.add('shake'); }
function solve(p) {
  if (G.solved.has(p)) return; G.solved.add(p); snd.win(); hud(); G.anim = { p, t: 0 }; $('pmsg').textContent = 'Correct!'; $('hint').disabled = true; boo.userData.joy = 1;
  const left = 3 - G.solved.size; const line = left ? `Boo-rilliant! ${left === 1 ? 'One puzzle' : 'Two puzzles'} left.` : 'That was the last one. Listen… the door!';
  setTimeout(() => { leave(!!left); say(line, true); if (!left) openDoor(); }, TEST ? 0 : 1700);
}
function openDoor() { eye.set(0, 1.62, .3); flyTo({ p: eye, yaw: 0, pitch: -.02 }, 1.8, () => { G.opening = true; snd.creak(); boo.userData.to.set(-1.35, 1.75, -3.0); say('The door is open. Tap it to escape!', true); }); }
function escape() {
  if (G.over) return; G.over = true; walkTo = null; const s = Math.round((performance.now() - G.t0) / 1000);
  flyTo({ p: new Vector3(0, 1.62, -7.6), yaw: 0, pitch: 0 }, 4, () => { $('time').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; $('used').textContent = G.hints; document.body.classList.add('won'); snd.win(); });
  document.body.classList.add('leaving');
}
function hint() { const P = PUZ[G.focus]; if (!P) return; $('pmsg').textContent = 'Boo: ' + P.hint[Math.min(G.h, 2)]; if (G.h < 3) { G.h++; G.hints++; } }
const FLAVOUR = { fire: 'Mmm, warm. Ghosts can’t feel it, but I like the crackle.', chair: 'The Count’s favourite chair. He is still upset about the red paint.', window: 'A full moon tonight. Did you hear something howl?', rugwall: 'This carpet used to fly. Now it just hangs around.' };
const ray = new Raycaster(), hit3 = new Vector3();
function tapAt(cx, cy) {
  if (!G.on || G.over || fly) return; const r = $('view').getBoundingClientRect(); ray.setFromCamera(new Vector2((cx - r.left) / r.width * 2 - 1, 1 - (cy - r.top) / r.height * 2), camera);
  if (G.focus === 'books') { let best = null; for (const k in books) { const [x, y, z] = S.books[k], c = Y(x, y, z), b = new Box3(new Vector3(c.x - .055, c.y - .2, c.z - .25), new Vector3(c.x + .055, c.y + .2, c.z + .03)); if (ray.ray.intersectBox(b, hit3)) { const d = hit3.distanceTo(cam.p); if (!best || d < best.d) best = { k, d }; } }
    if (best) { if (best.k === 'yellow') solve('books'); else { G.nudge = { k: best.k, t: 0 }; wrong(`The ${best.k} book won’t move. Say the rainbow colours in order.`); } } return; }
  if (G.focus) return;
  let near = null; for (const [k, b] of HOT) if (ray.ray.intersectBox(b, hit3)) { const d = hit3.distanceTo(cam.p); if (!near || d < near.d) near = { k, d }; }
  const o = ray.ray.origin, d = ray.ray.direction, t = d.y < -.02 ? -o.y / d.y : 1e9;
  if (near && near.d < t + .05) { const k = near.k; if (k === 'door') { if (G.opening) escape(); else { snd.burst(.25, 120, 1.6, 1, 70); say(`Locked! Solve ${3 - G.solved.size} more puzzle${G.solved.size === 2 ? '' : 's'} to open it.`); } } else if (PUZ[k]) focus(k); else say(FLAVOUR[k]); }
  else if (t < 14) { walkTo = new Vector3(clamp(o.x + d.x * t, -3.3, 3.3), 1.62, clamp(o.z + d.z * t, -4.3, 4.3)); mark.position.set(walkTo.x, .035, walkTo.z); mark.material.uniforms.k.value = 1; }
}
const mark = new Mesh(new PlaneGeometry(.5, .5), fx(PLAIN, `varying vec2 vUv; uniform float k; void main(){ float d=length(vUv-.5)*2.; float r=smoothstep(.12,.0,abs(d-.55-.3*(1.-k))); gl_FragColor=vec4(vec3(.6,.75,1.)*r*k*.7,1.);${END}}`, { k: { value: 0 } })); mark.rotation.x = -Math.PI / 2; mark.renderOrder = 3; scene.add(mark);

// input
const keys = new Set(); let drag = null;
const v = $('view');
v.addEventListener('pointerdown', e => { if (drag) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, m: 0 }; v.setPointerCapture(e.pointerId); });
v.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.m += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY; if (drag.m > 8 && G.on && !fly && !G.focus) { const k = MathUtils.degToRad(camera.fov) / innerHeight * 1.25; look.yaw += dx * k; look.pitch = clamp(look.pitch + dy * k, -1.1, 1.1); } });
v.addEventListener('pointerup', e => { if (drag && e.pointerId === drag.id) { if (drag.m <= 8) tapAt(e.clientX, e.clientY); drag = null; } }); v.addEventListener('pointercancel', () => drag = null);
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if (k === 'escape') leave(); if (G.focus === 'candles' && /^\d$/.test(k)) [...$('pbody').querySelectorAll('button')].find(b => b.textContent === k).click(); if (/^(arrow.*|[wasd])$/.test(k) && G.on) { keys.add(k); walkTo = null; e.preventDefault(); } });
addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => keys.clear());
$('back').onclick = () => leave(); $('hint').onclick = hint; $('mute').onclick = () => { snd.on = !snd.on; if (snd.out) snd.out.gain.value = snd.on ? .8 : 0; $('mute').textContent = snd.on ? 'Sound on' : 'Sound off'; };
document.addEventListener('visibilitychange', () => { if (snd.c) document.hidden ? snd.c.suspend() : snd.c.resume(); });
$('again').onclick = () => location.reload();
$('go').onclick = () => { snd.init(); G.on = true; G.t0 = performance.now(); document.body.classList.add('playing'); flyTo({ p: new Vector3(eye.x, 1.62, 3.0), yaw: .04, pitch: 0 }, 2.2, () => eye.z = 3.0); say('Hi, I’m Boo! Solve the candles, the bookshelf and the portrait to open the door.'); };

function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(quality); renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 74 : 60; camera.updateProjectionMatrix(); if (dust) dust.material.uniforms.px.value = h * quality; if (G.focus && !fly) { const f = viewFor(G.focus); cam.p.copy(f.p); cam.yaw = f.yaw; cam.pitch = f.pitch; cam.shift = f.shift; cam.shiftX = f.shiftX; } }
addEventListener('resize', resize);

// ---------------------------------------------------------------- frame
let stepAcc = 0, bob = 0, frames = 0, slow = 0; const n1 = (t, s) => { const i = Math.floor(t), f = ease(t - i), h = k => { const x = Math.sin((k + s) * 127.1) * 43758.5453; return x - Math.floor(x); }; return lerp(h(i), h(i + 1), f); };
function update(dt) {
  const t = U.time.value += dt;
  const fl = .90 + .16 * n1(t * 7, 1) + .06 * n1(t * 17, 2), ff = .74 + .30 * n1(t * 5, 3) + .16 * n1(t * 13, 4);
  U.cR.value.setRGB(1.0, .60, .29).multiplyScalar(1.25 * fl); U.cB.value.setRGB(1, .43, .14).multiplyScalar(1.0 * ff); U.cG.value.setRGB(.40, .60, 1).multiplyScalar(.95 + .1 * n1(t * .2, 5));
  if (snd.c && G.on && Math.random() < dt * 5) snd.burst(.02 + Math.random() * .04, 1200 + Math.random() * 2600, .25 * Math.random(), 2);
  mark.material.uniforms.k.value *= Math.exp(-dt * 3);
  if (fly) { fly.t += dt / fly.dur; const k = ease(Math.min(fly.t, 1)); cam.p.lerpVectors(fly.a.p, fly.b.p, k); cam.yaw = lerp(fly.a.yaw, fly.b.yaw, k); cam.pitch = lerp(fly.a.pitch, fly.b.pitch, k); cam.shift = lerp(fly.a.shift, fly.b.shift, k); cam.shiftX = lerp(fly.a.shiftX, fly.b.shiftX, k); if (fly.t >= 1) { const f = fly; fly = null; look.yaw = cam.yaw; look.pitch = cam.pitch; f.then && f.then(); } }
  else if (G.on && !G.focus && !G.over) {
    let mx = 0, mz = 0; if (keys.size) { const f = (keys.has('w') || keys.has('arrowup')) - (keys.has('s') || keys.has('arrowdown')), s = keys.has('d') - keys.has('a'); look.yaw += (keys.has('arrowleft') - keys.has('arrowright')) * dt * 1.7; mx = -Math.sin(look.yaw) * f + Math.cos(look.yaw) * s; mz = -Math.cos(look.yaw) * f - Math.sin(look.yaw) * s; }
    else if (walkTo) { mx = walkTo.x - eye.x; mz = walkTo.z - eye.z; if (Math.hypot(mx, mz) < .06) { walkTo = null; mx = mz = 0; } }
    const l = Math.hypot(mx, mz); if (l > 1e-3) { const s = Math.min(1.9 * dt, walkTo ? l : 9) / l, ox = eye.x, oz = eye.z; if (free(eye.x + mx * s, eye.z)) eye.x += mx * s; if (free(eye.x, eye.z + mz * s)) eye.z += mz * s; const m = Math.hypot(eye.x - ox, eye.z - oz); if (walkTo && m < .15 * dt) walkTo = null; stepAcc += m; bob += m; if (stepAcc > .72) { stepAcc = 0; snd.step(); } }
    if (eye.z < -5.2) escape();
    cam.p.x = eye.x; cam.p.z = eye.z; cam.p.y = lerp(cam.p.y, eye.y + Math.sin(bob * 8.7) * .016, Math.min(1, dt * 14)); const a = 1 - Math.exp(-dt * 18); cam.yaw += (look.yaw - cam.yaw) * a; cam.pitch += (look.pitch - cam.pitch) * a;
  }
  G.lamp = lerp(G.lamp ?? .12, G.focus === 'books' ? .75 : G.focus === 'portrait' ? .55 : .14, 1 - Math.exp(-dt * 2.5)); U.lamp.value.set(cam.p.x + Math.cos(cam.yaw) * .35, cam.p.y + .3, cam.p.z - Math.sin(cam.yaw) * .35, G.lamp * (.92 + .1 * n1(t * 6, 9)));
  const idle = G.on ? .004 : .03; camera.position.copy(cam.p); camera.rotation.set(cam.pitch + Math.sin(t * .5) * idle * .4, cam.yaw + Math.sin(t * .31) * idle, 0, 'YXZ');
  if (cam.shift + cam.shiftX > .001) camera.setViewOffset(innerWidth, innerHeight, cam.shiftX * innerWidth, cam.shift * innerHeight, innerWidth, innerHeight); else if (camera.view) camera.clearViewOffset();
  if (G.opening && G.open < 1) { G.open = Math.min(1, G.open + dt / 2.8); const k = ease(G.open); doors.L.rotation.y = 1.75 * k; doors.R.rotation.y = -1.75 * k; spill.material.uniforms.k.value = k; }
  if (G.anim) { const A = G.anim; A.t += dt; const k = ease(clamp(A.t / 1.0, 0, 1)); if (A.p === 'books') { books.yellow.position.z = .11 * k; books.yellow.children.forEach(m => { m.updateMatrix(); m.material.uniforms.glow.value.setRGB(.9 * k, .6 * k, .1 * k); }); } if (A.p === 'candles') { const a = flames.geometry.attributes.is; for (let i = 0; i < 3; i++) a.setY(i, k); a.needsUpdate = true; } if (A.p === 'portrait') parts.canvas.material.uniforms.glow.value.setRGB(1.1 * k, .5 * k, .3 * k); if (A.t > 1.2) G.anim = null; }
  if (G.nudge) { const q = G.nudge; q.t += dt; books[q.k].position.x = Math.sin(q.t * 45) * .006 * Math.exp(-q.t * 7); if (q.t > .7) { books[q.k].position.x = 0; G.nudge = null; } }
  const b = boo, u = b.userData; b.position.lerp(u.at || (u.at = u.to.clone()), 1); u.at.lerp(u.to, 1 - Math.exp(-dt * 1.6)); u.joy = Math.max(0, u.joy - dt * .45); b.position.copy(u.at); b.position.y += Math.sin(t * 1.5) * .06 + Math.sin(u.joy * 9) * .12 * u.joy; b.rotation.y = Math.atan2(camera.position.x - b.position.x, camera.position.z - b.position.z) + Math.sin(t * .6) * .16 + ease(u.joy) * Math.PI * 2; b.material.uniforms.happy.value = lerp(b.material.uniforms.happy.value, u.joy > .05 ? 1 : .35, .08); u.halo.quaternion.copy(b.quaternion).invert().multiply(camera.quaternion);
}
let last = 0;
function frame(now) {
  requestAnimationFrame(frame); const raw = (now - last) / 1000; last = now; if (raw > .5) return; const dt = Math.min(raw, .05);
  update(dt); renderer.render(scene, camera);
  if (++frames > 40) { slow = lerp(slow, raw, .05); if (frames % 45 === 0 && slow > .0235 && quality > .8) { quality = Math.max(.8, quality * .82); slow = .016; resize(); } }   // keep it smooth on weaker phones
}
(async () => {
  try {
    const c = { srgb: true }, names = new Set(); for (const k in LOOK) for (const s of ['c', 'n', 'm']) if (LOOK[k][s] && typeof LOOK[k][s] === 'string') names.add(LOOK[k][s]);
    const T = {}, jobs = [...names].map(async n => T[n] = await tex(n, n.endsWith('_c') || n === 'portrait' ? c : {}));
    for (const k of ['R', 'G', 'B']) jobs.push(tex('light_' + k, { red: true, repeat: false }).then(t => U['lm' + k].value = t));
    const [buf] = await Promise.all([hallData(), ...jobs]); build(buf, T); resize(); renderer.compile(scene, camera);
    document.body.classList.add('ready'); hud();
    if (TEST || LIVE) window.hall = { G, U, cam, eye, look, camera, renderer, scene, update, focus, solve, leave, viewFor, PUZ, tapAt, doors, books, parts, boo, draw() { renderer.render(scene, camera); }, set(p, yaw, pitch) { cam.p.set(...p); cam.yaw = look.yaw = yaw; cam.pitch = look.pitch = pitch; eye.copy(cam.p); fly = null; update(0); } };
    if (!TEST) requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); });
  } catch (e) { console.error(e); $('load').textContent = 'The hall could not load. Check your connection and reload the page.'; }
})();
