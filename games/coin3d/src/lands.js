// sky, light and weather of the open-air worlds: a volcano, the moon, a desert and the ice
import { Mesh, SphereGeometry, PlaneGeometry, InstancedBufferGeometry, InstancedBufferAttribute, ShaderMaterial, BackSide, AdditiveBlending, NormalBlending, Sphere, Vector3 } from 'three';
import { U, NOISE } from './engine.js';
const KIND = { volcano: 0, space: 1, desert: 2, ice: 3 };
export function landLight(w) { const l = w.land; for (const k of ['sunC', 'skyC', 'fireC', 'zen', 'hor']) U[k].value.setRGB(...l[k]); U.sunV.value.set(...l.sun).normalize(); U.fogD.value = l.fog; }
export function landSky(w) {
  const m = new Mesh(new SphereGeometry(300, 64, 32), new ShaderMaterial({ side: BackSide, depthWrite: false, defines: { KIND: KIND[w.id] }, uniforms: U, vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position = p; }`,
    fragmentShader: NOISE + `varying vec3 vD; uniform float time; uniform vec3 sunC, skyC, fireC, zen, hor, fogC, sunV;
    vec3 ball(vec3 d, vec3 c, float r, out float m, out vec3 n){ vec3 z = normalize(c); float b = dot(d,z), s2 = 1.-b*b, k = r*r-s2; m = b>0. ? smoothstep(0.,r*.012,r-sqrt(max(s2,0.))) : 0.; n = normalize((d-z*b)/r-z*sqrt(max(k,0.))/r); return z; }
    void main(){ vec3 d = normalize(vD); float y = max(d.y,0.), a = atan(d.x,-d.z), s = max(dot(d,sunV),0.); vec3 c = mix(hor,zen,pow(y,.5));
#if KIND==0
      vec2 p = d.xz/(d.y+.22)*1.3; float cl = fbm(p+vec2(time*.012,time*.02)), c2 = fbm(p*2.3-time*.02+cl*2.); c = mix(c, vec3(.022,.012,.014), smoothstep(.28,.62,cl)*.92); c += vec3(1.,.20,.04)*smoothstep(.55,.35,c2)*smoothstep(.55,.0,y)*.22*smoothstep(.3,.6,cl);
      float h = .34-abs(a-.05)*.62+.012*fbm(vec2(a*26.,1.))-.02*smoothstep(.05,.0,abs(a-.05)); float cone = smoothstep(.003,-.003,d.y-h); vec3 mc = mix(vec3(.030,.016,.018),hor*.55,smoothstep(.34,.0,d.y)*.8);
      float gl = exp(-length(vec2(a-.05,(d.y-.33)*1.1))*7.); vec3 sk = vec3(1.,.22,.03)*gl*2.2; float pl = smoothstep(.10+max(d.y-.32,0.)*.55,.0,abs(a-.05-(fbm(vec2(d.y*7.-time*.25,3.))-.5)*.35*max(d.y-.30,0.)*2.))*smoothstep(.31,.36,d.y); c = mix(c+sk, vec3(.05,.03,.03)+vec3(1.,.24,.05)*exp(-(d.y-.33)*9.)*1.3, pl*smoothstep(1.,.45,d.y)*.9);
      float jet = 0.; for(int i=0;i<7;i++){ float f = float(i), t = fract(time*.33+f*.37), v = (h1(vec2(f,2.))-.5)*.34; vec2 q = vec2(a-.05-v*t, d.y-.33-(.42*t-.55*t*t)*(.6+.5*h1(vec2(f,9.)))); jet += exp(-dot(q,q)*22000.)*(1.-t)*6.; } c += vec3(1.,.45,.10)*jet;
      float rv = smoothstep(.012,.0,abs(a-.05-.03*sin(d.y*30.)-(fbm(vec2(d.y*16.,5.))-.5)*.09-(d.y-.33)*.35))*smoothstep(.10,.33,d.y)+smoothstep(.008,.0,abs(a-.05+(fbm(vec2(d.y*14.,8.))-.5)*.10+(d.y-.33)*.55))*smoothstep(.14,.33,d.y); mc += vec3(1.,.22,.025)*rv*2.4; c = mix(c,mc,cone);
      float hh = .075+.05*fbm(vec2(a*5.,2.))+.012*fbm(vec2(a*40.,4.)); c = mix(c,mix(fogC,vec3(.02,.01,.012),.35),smoothstep(.004,-.004,d.y-hh));
#elif KIND==1
      c = vec3(.0025,.003,.008); vec2 uv = vec2(a*1.2,asin(d.y)); float mw = exp(-pow((d.y-.50-.42*sin(a*.9+.4))*3.2,2.)); float nb = fbm(uv*4.+3.), nd = fbm(uv*9.+nb*2.); c += mw*(vec3(.10,.07,.17)*nb+vec3(.16,.08,.07)*pow(nb,3.)*2.)*smoothstep(.75,.3,nd); c += vec3(.02,.07,.10)*smoothstep(.45,.8,fbm(uv*2.+11.));
      vec3 g3 = d*230.; vec2 st = floor(vec2(atan(d.x,-d.z)*150.,d.y*170.)); vec2 fr = fract(vec2(atan(d.x,-d.z)*150.,d.y*170.))-.5; float hs = h1(st), sz = h1(st+3.); c += (.6+.4*sin(time*(1.+sz*3.)+sz*40.))*step(.972-mw*.05,hs)*smoothstep(.30,.0,length(fr-(vec2(sz,h1(st+7.))-.5)*.5))*mix(vec3(1.,.8,.6),vec3(.65,.8,1.),sz)*(.4+2.2*pow(sz,6.));
      float m; vec3 n; ball(d,vec3(.42,.40,-1.),.205,m,n); if(m>0.){ float lat = n.y*.92+n.x*.35, lon = atan(n.x,-n.z)+time*.012; vec2 e = vec2(lon*2.2,lat*2.6); float ld = smoothstep(.50,.54,fbm(e*1.25+2.)), cw = smoothstep(.48,.72,fbm(e*2.6+vec2(time*.01,fbm(e*3.)*1.2))); vec3 ec = mix(vec3(.012,.085,.30),mix(vec3(.05,.17,.045),vec3(.32,.24,.11),smoothstep(.4,.6,fbm(e*4.))),ld); ec = mix(ec,vec3(.82),cw*.85); float l = max(dot(n,sunV)*1.0+.05,0.); c = mix(c, ec*l*2.6+vec3(.12,.35,.9)*pow(1.-max(dot(n,-normalize(vec3(.42,.40,-1.))),0.),3.)*(l*1.6+.05), m); }
      { vec3 z = normalize(vec3(.42,.40,-1.)); float q = acos(clamp(dot(d,z),-1.,1.))-.206; c += vec3(.10,.32,.95)*exp(-max(q,0.)*55.)*step(0.,q)*.5*max(dot(normalize(d-z*dot(d,z)),sunV)+.35,0.); }
      ball(d,vec3(-.78,.34,-1.),.095,m,n); { vec3 z = normalize(vec3(-.78,.34,-1.)), rn = normalize(vec3(.32,.86,.42)); float t = dot(z,rn)/dot(d,rn); vec3 q = d*t-z; float rr = length(q); float rg = step(.0,t)*smoothstep(.125,.13,rr)*smoothstep(.215,.205,rr)*(.55+.45*sin(rr*340.))*(.6+.4*vn(vec2(rr*160.,1.))); vec3 rc = vec3(.85,.70,.50)*rg*.8; if(t>1.||m<.5) c = mix(c,rc,rg*.8); vec3 pc = mix(vec3(.80,.58,.34),vec3(.55,.36,.22),.5+.5*sin(dot(n,rn)*26.+vn(n.xy*4.)*2.)); c = mix(c,pc*max(dot(n,sunV)+.05,0.)*2.2,m); if(t<1.&&t>0.) c = mix(c,rc,rg*.85); }
#elif KIND==2
      c += sunC*(pow(s,8.)*.14+pow(s,900.)*8.); vec2 p = d.xz/(d.y+.14); float cl = fbm(p*vec2(.7,1.6)+time*.004); c = mix(hor,zen,pow(y,.34)*.95)+sunC*(pow(s,8.)*.12+pow(s,900.)*8.); c = mix(c, hor*.95+sunC*.12, smoothstep(.58,.9,cl)*.38*smoothstep(.03,.25,d.y));
      for(int i=0;i<4;i++){ float f = float(i), ca = i==0?.16:i==1?-.20:i==2?.44:-.62, hh = i==0?.20:i==1?.145:i==2?.085:.10, e = hh-abs(a-ca)*.86; float in_ = smoothstep(.0015,-.0015,d.y-e); if(in_>0.){ float side = step(a,ca+(hh-d.y)*.16); vec2 br = vec2(a*170.,d.y*190.); br.x += step(.5,fract(floor(br.y)*.5))*.5; float bk = .90+.14*h1(floor(br))-.18*step(.86,fract(br.y)); vec3 pc = mix(vec3(.30,.20,.13),vec3(1.05,.78,.46),side)*bk; pc = mix(pc,hor,.30+.07*f+smoothstep(.09,.0,d.y)*.35); c = mix(c,pc,in_); } }
      float dn = .035+.03*sin(a*2.6+1.)+.02*sin(a*6.3)+.006*fbm(vec2(a*20.,1.)); c = mix(c,mix(vec3(.85,.58,.32),hor,.45),smoothstep(.003,-.003,d.y-dn));
#else
      vec2 st = floor(vec2(a*150.,d.y*170.)); float hs = h1(st), sz = h1(st+3.); c += step(.975,hs)*smoothstep(.32,.0,length(fract(vec2(a*150.,d.y*170.))-.5))*(.5+.5*sin(time*2.+sz*40.))*vec3(.8,.9,1.)*(.3+1.6*pow(sz,5.))*smoothstep(.05,.3,d.y);
      for(int i=0;i<3;i++){ float f = float(i), b = .26+.13*f+.09*sin(a*2.1+f*2.+time*.07)+.05*sin(a*5.3-time*.11+f); float q = d.y-b, ry = fbm(vec2(a*15.+time*.10+f*7.,f+time*.03)), cu = smoothstep(-.012,.012,q)*exp(-max(q,0.)*(7.-f))*(.25+1.1*ry*ry); c += mix(vec3(.06,.95,.48),vec3(.45,.20,.95),smoothstep(.0,.26,q))*cu*(.85-.2*f); }
      c += vec3(.8,.9,1.)*(smoothstep(.9990,.9993,s)*2.4+pow(s,40.)*.16);
      for(int i=0;i<2;i++){ float f = float(i), rdg = 1.-abs(vn(vec2(a*(3.2+f*1.6)+f*9.,f))*2.-1.), hh = .055+.15*rdg*(1.-f*.35)+.030*(1.-abs(vn(vec2(a*(13.+f*5.),f+4.))*2.-1.))+.006*fbm(vec2(a*70.,f)); float in_ = smoothstep(.002,-.002,d.y-hh); float sl = vn(vec2(a*34.+d.y*46.,f*3.))-vn(vec2(a*34.-d.y*30.+.8,f*3.)); vec3 mc = mix(vec3(.10,.17,.33),vec3(.42,.58,.88),smoothstep(-.15,.30,sl)); mc = mix(mc,hor,.62-.28*f+smoothstep(.10,.0,d.y)*.25); c = mix(c,mc,in_); }
#endif
      gl_FragColor = vec4(c,1.); }` })); m.frustumCulled = false; return m;
}
export function landWeather(w, phone) {
  const k = KIND[w.id], n = [260, 120, 220, 620][k] * (phone ? .7 : 1) | 0, g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1), a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random();
  g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); g.setAttribute('seed', new InstancedBufferAttribute(a, 4)); g.instanceCount = n; g.boundingSphere = new Sphere(new Vector3(), 1e5);
  const m = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: k === 3 ? NormalBlending : AdditiveBlending, defines: { KIND: k }, uniforms: U, vertexShader: `attribute vec4 seed; varying vec2 vUv; varying float vA; uniform float time; void main(){ vUv = uv*2.-1.; vec3 b = vec3(20.,9.,34.), p; float w = seed.w;
#if KIND==0
    p = vec3(seed.x*b.x+sin(time*.9+w*30.)*.8, seed.y*b.y+time*(.6+w*1.1), seed.z*b.z); float sz = .035+.05*w*w;
#elif KIND==1
    p = vec3(seed.x*b.x+time*.05, seed.y*b.y+sin(time*.2+w*9.)*.4, seed.z*b.z); float sz = .025+.02*w;
#elif KIND==2
    p = vec3(seed.x*b.x+time*(1.5+w*2.), seed.y*b.y*.55+sin(time*1.1+w*20.)*.3, seed.z*b.z); float sz = .03+.035*w;
#else
    p = vec3(seed.x*b.x+sin(time*.7+w*30.)*.7-time*.5, seed.y*b.y-time*(.9+w*.8), seed.z*b.z); float sz = .035+.045*w;
#endif
    vec3 o = vec3(cameraPosition.x-b.x*.5,0.,cameraPosition.z-b.z+2.); p.xz = o.xz+mod(p.xz-o.xz,b.xz); p.y = mod(p.y,b.y); vec4 v = viewMatrix*vec4(p,1.); vA = smoothstep(.8,3.,-v.z)*smoothstep(32.,20.,-v.z)*smoothstep(0.,.6,p.y); v.xy += position.xy*sz*2.; gl_Position = projectionMatrix*v; }`,
    fragmentShader: `varying vec2 vUv; varying float vA; void main(){ float a = pow(max(1.-length(vUv),0.),1.4)*vA;
#if KIND==0
    gl_FragColor = vec4(vec3(2.6,.75,.12)*a,1.);
#elif KIND==1
    gl_FragColor = vec4(vec3(.5,.55,.7)*a*.5,1.);
#elif KIND==2
    gl_FragColor = vec4(vec3(.9,.66,.38)*a*.35,1.);
#else
    gl_FragColor = vec4(vec3(.80,.90,1.05),a*.95);
#endif
    }` })); m.frustumCulled = false; return m;
}
