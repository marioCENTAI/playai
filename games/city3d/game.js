var qd=0,bh=1,Yd=2;var fa=1,Zd=2,hr=3,Xn=0,rn=1,an=2,_s=0,ur=1,pa=2,wh=3,Th=4,$d=5;var vs=100,Jd=101,Kd=102,jd=103,Qd=104,tf=200,ef=201,nf=202,sf=203,Ah=204,Eh=205,rf=206,af=207,of=208,lf=209,cf=210,hf=211,uf=212,df=213,ff=214,Fo=0,Oo=1,Bo=2,$s=3,zo=4,ko=5,Go=6,Vo=7,Rh=0,pf=1,mf=2,Un=0,Ch=1,Ph=2,Ih=3,Lh=4,Dh=5,Nh=6,Uh=7;var Fh=300,Ri=301,Vi=302,ma=303,ga=304,hs=1e3,In=1001,Ho=1002,Ie=1003,xl=1004;var Oh=1005;var sn=1006,gf=1007;var ui=1008;var Tn=1009,Bh=1010,zh=1011,dr=1012,_l=1013,qn=1014,_n=1015,An=1016,vl=1017,yl=1018,ys=1020,kh=35902,Gh=35899,Vh=1021,Hh=1022,En=1023,ai=1026,di=1027,Ml=1028,Sl=1029,Hi=1030,bl=1031;var wl=1033,xa=33776,_a=33777,va=33778,ya=33779,Tl=35840,Al=35841,El=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Ll=37488,Dl=37489,Ma=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Gl=37814,Vl=37815,Hl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,$l=36492,Jl=36494,Kl=36495,jl=36283,Ql=36284,Sa=36285,tc=36286;var Vr=2300,Wo=2301,Do=2302,fh=2303,ph=2400,mh=2401,gh=2402;var xf=3200;var Wh=0,_f=1,Yn="",en="srgb",us="srgb-linear",Hr="linear",ge="srgb";var No=7680;var vf=519,yf=512,Mf=513,Sf=514,Xh=515,bf=516,wf=517,qh=518,Yh=519,Tf=35044,ba=35048;var Zh="300 es",Ln=2e3,Wr=2001;function Lm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Dm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dm.Float16Array=Float16Array);function Nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Af(){let n=Js("canvas");return n.style.display="block",n}var dd={},Ks=null;function $h(...n){let t="THREE."+n.shift();Ks?Ks("log",t,...n):console.log(t,...n)}function Ef(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=Ef(n);let t="THREE."+n.shift();if(Ks)Ks("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Gt(...n){n=Ef(n);let t="THREE."+n.shift();if(Ks)Ks("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ri(...n){let t=n.join(" ");t in dd||(dd[t]=!0,Vt(...n))}function Rf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cf={[Fo]:Fo,[Bo]:Go,[zo]:zo,[$s]:ko,[Oo]:Oo,[Go]:Bo,[Vo]:Vo,[ko]:$s},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,Br=Math.PI/180,js=180/Math.PI;function Ms(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Jh(n,t){return(n%t+t)%t}function Um(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Fm(n,t,e){return n!==t?(e-n)/(t-n):0}function zr(n,t,e){return(1-e)*n+e*t}function Om(n,t,e,i){return zr(n,t,1-Math.exp(-e*i))}function Bm(n,t=1){return t-Math.abs(Jh(n,t*2)-t)}function zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function km(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Gm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Vm(n,t){return n+Math.random()*(t-n)}function Hm(n){return n*(.5-Math.random())}function Wm(n){n!==void 0&&(fd=n);let t=fd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xm(n){return n*Br}function qm(n){return n*js}function Ym(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Zm(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function wa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function $m(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*x,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*x,o*l);break;case"ZYZ":n.set(c*x,c*f,o*h,o*l);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function If(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var jh={DEG2RAD:Br,RAD2DEG:js,generateUUID:Ms,clamp:ne,euclideanModulo:Jh,mapLinear:Um,inverseLerp:Fm,lerp:zr,damp:Om,pingpong:Bm,smoothstep:zm,smootherstep:km,randInt:Gm,randFloat:Vm,randFloatSpread:Hm,seededRandom:Wm,degToRad:Xm,radToDeg:qm,isPowerOfTwo:Ym,ceilPowerOfTwo:Zm,floorPowerOfTwo:wa,setQuaternionFromProperEuler:$m,normalize:If,denormalize:Pf},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],x=r[a+2],y=r[a+3];if(u!==y||c!==d||l!==f||h!==x){let m=c*d+l*f+h*x+u*y;m<0&&(d=-d,f=-f,x=-x,y=-y,m=-m);let g=1-o;if(m<.9995){let w=Math.acos(m),T=Math.sin(w);g=Math.sin(g*w)/T,o=Math.sin(o*w)/T,c=c*g+d*o,l=l*g+f*o,h=h*g+x*o,u=u*g+y*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+x*o,u=u*g+y*o;let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+c*f-l*d,t[e+1]=c*x+h*d+l*u-o*f,t[e+2]=l*x+h*f+o*d-c*u,t[e+3]=h*x-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new O,pd=new Dn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],y=s[0],m=s[3],g=s[6],w=s[1],T=s[4],_=s[7],A=s[2],S=s[5],p=s[8];return r[0]=a*y+o*w+c*A,r[3]=a*m+o*T+c*S,r[6]=a*g+o*_+c*p,r[1]=l*y+h*w+u*A,r[4]=l*m+h*T+u*S,r[7]=l*g+h*_+u*p,r[2]=d*y+f*w+x*A,r[5]=d*m+f*T+x*S,r[8]=d*g+f*_+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,x=e*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*l-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*c-l*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new Zt,md=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jm(){let n={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[us]:{primaries:t,whitePoint:i,transfer:Hr,toXYZ:md,fromXYZ:gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:md,fromXYZ:gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}var ce=Jm();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ds===void 0&&(Ds=Js("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Km=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xc(s[a].image)):r.push(Xc(s[a]))}else r=Xc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var jm=0,qc=new O,un=class n extends oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=In,s=In,r=sn,a=ui,o=En,c=Tn,l=n.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Ms(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Fh;un.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,_=(f+1)/2,A=(g+1)/2,S=(h+d)/4,p=(u+y)/4,b=(x+m)/4;return T>_&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=p/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=p/r,s=b/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-x)*(m-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(u-y)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends qo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xr=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,u,d,f,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,f,x,y,m)}set(t,e,i,s,r,a,o,c,l,h,u,d,f,x,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,y=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+x*l,e[5]=d-y*l,e[9]=-o*c,e[2]=y-d*l,e[6]=x+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,x=l*h,y=l*u;e[0]=d+y*o,e[4]=x*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=y+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,x=l*h,y=l*u;e[0]=d-y*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,y=o*u;e[0]=c*h,e[4]=x*l-f,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=f*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,x=o*c,y=o*l;e[0]=c*h,e[4]=y-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+x,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*c,f=a*l,x=o*c,y=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qm,t,tg)}lookAt(t,e,i){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ni.crossVectors(i,Mn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ni.crossVectors(i,Mn)),Ni.normalize(),so.crossVectors(Mn,Ni),s[0]=Ni.x,s[4]=so.x,s[8]=Mn.x,s[1]=Ni.y,s[5]=so.y,s[9]=Mn.y,s[2]=Ni.z,s[6]=so.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],y=i[6],m=i[10],g=i[14],w=i[3],T=i[7],_=i[11],A=i[15],S=s[0],p=s[4],b=s[8],L=s[12],R=s[1],P=s[5],D=s[9],I=s[13],B=s[2],z=s[6],q=s[10],V=s[14],j=s[3],Y=s[7],tt=s[11],lt=s[15];return r[0]=a*S+o*R+c*B+l*j,r[4]=a*p+o*P+c*z+l*Y,r[8]=a*b+o*D+c*q+l*tt,r[12]=a*L+o*I+c*V+l*lt,r[1]=h*S+u*R+d*B+f*j,r[5]=h*p+u*P+d*z+f*Y,r[9]=h*b+u*D+d*q+f*tt,r[13]=h*L+u*I+d*V+f*lt,r[2]=x*S+y*R+m*B+g*j,r[6]=x*p+y*P+m*z+g*Y,r[10]=x*b+y*D+m*q+g*tt,r[14]=x*L+y*I+m*V+g*lt,r[3]=w*S+T*R+_*B+A*j,r[7]=w*p+T*P+_*z+A*Y,r[11]=w*b+T*D+_*q+A*tt,r[15]=w*L+T*I+_*V+A*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],y=t[7],m=t[11],g=t[15],w=c*f-l*d,T=o*f-l*u,_=o*d-c*u,A=a*f-l*h,S=a*d-c*h,p=a*u-o*h;return e*(y*w-m*T+g*_)-i*(x*w-m*A+g*S)+s*(x*T-y*A+g*p)-r*(x*_-y*S+m*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],y=t[13],m=t[14],g=t[15],w=e*o-i*a,T=e*c-s*a,_=e*l-r*a,A=i*c-s*o,S=i*l-r*o,p=s*l-r*c,b=h*y-u*x,L=h*m-d*x,R=h*g-f*x,P=u*m-d*y,D=u*g-f*y,I=d*g-f*m,B=w*I-T*D+_*P+A*R-S*L+p*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*I-c*D+l*P)*z,t[1]=(s*D-i*I-r*P)*z,t[2]=(y*p-m*S+g*A)*z,t[3]=(d*S-u*p-f*A)*z,t[4]=(c*R-a*I-l*L)*z,t[5]=(e*I-s*R+r*L)*z,t[6]=(m*_-x*p-g*T)*z,t[7]=(h*p-d*_+f*T)*z,t[8]=(a*D-o*R+l*b)*z,t[9]=(i*R-e*D-r*b)*z,t[10]=(x*S-y*_+g*w)*z,t[11]=(u*_-h*S-f*w)*z,t[12]=(o*L-a*P-c*b)*z,t[13]=(e*P-i*L+s*b)*z,t[14]=(y*T-x*A-m*w)*z,t[15]=(h*A-u*T+d*w)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,x=r*u,y=a*h,m=a*u,g=o*u,w=c*l,T=c*h,_=c*u,A=i.x,S=i.y,p=i.z;return s[0]=(1-(y+g))*A,s[1]=(f+_)*A,s[2]=(x-T)*A,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+g))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(x+T)*p,s[9]=(m-w)*p,s[10]=(1-(d+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),c=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let l=1/a,h=1/o,u=1/c;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Ln,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),x,y;if(c)x=r/(a-r),y=a*r/(a-r);else if(o===Ln)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Wr)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ln,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),x,y;if(c)x=1/(a-r),y=a/(a-r);else if(o===Ln)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Wr)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ns=new O,kn=new xe,Qm=new O(0,0,0),tg=new O(1,1,1),Ni=new O,so=new O,Mn=new O,xd=new xe,_d=new Dn,Bi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eg=0,vd=new O,Us=new Dn,Mi=new xe,ro=new O,Ir=new O,ng=new O,ig=new Dn,yd=new O(1,0,0),Md=new O(0,1,0),Sd=new O(0,0,1),bd={type:"added"},sg={type:"removed"},Fs={type:"childadded",child:null},Yc={type:"childremoved",child:null},Zc=!0,$c=!0,li=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Bi,i=new Dn,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Zt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Zc,this.matrixWorldAutoUpdate=$c,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(Md,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(Md,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ro.copy(t):ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Ir,ro,this.up):Mi.lookAt(ro,Ir,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Mi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bd),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sg),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bd),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c=t}};li.DEFAULT_UP=new O(0,1,0);var De=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Jc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Jh(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Jc(a,r,t+1/3),this.g=Jc(a,r,t),this.b=Jc(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=Lf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ce.workingToColorSpace(hn.copy(this),t),Math.round(ne(hn.r*255,0,255))*65536+Math.round(ne(hn.g*255,0,255))*256+Math.round(ne(hn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=en){ce.workingToColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(ss),Gn.s===0&&(Gn.h=ss.h),ss.s===0&&(ss.h=Gn.h);let i=zr(Gn.h,ss.h,e),s=zr(Gn.s,ss.s,e),r=zr(Gn.l,ss.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Jt;Jt.NAMES=Lf;var er=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new O,Si=new O,Kc=new O,bi=new O,Os=new O,Bs=new O,wd=new O,jc=new O,Qc=new O,th=new O,eh=new we,nh=new we,ih=new we,Yr=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),Si.subVectors(i,e),Kc.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(Si),c=Vn.dot(Kc),l=Si.dot(Si),h=Si.dot(Kc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(a,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return eh.setScalar(0),nh.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(t,e),nh.fromBufferAttribute(t,i),ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(eh,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),Si.subVectors(t,e),Vn.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Vn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,i),Bs.subVectors(r,i),jc.subVectors(t,i);let c=Os.dot(jc),l=Bs.dot(jc);if(c<=0&&l<=0)return e.copy(i);Qc.subVectors(t,s);let h=Os.dot(Qc),u=Bs.dot(Qc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Os,a);th.subVectors(t,r);let f=Os.dot(th),x=Bs.dot(th);if(x>=0&&f<=x)return e.copy(r);let y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(Bs,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return wd.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(wd,o);let g=1/(m+y+d);return a=y*g,o=d*g,e.copy(i).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),oo.subVectors(this.max,Lr),zs.subVectors(t.a,Lr),ks.subVectors(t.b,Lr),Gs.subVectors(t.c,Lr),!sh(ag,zs,ks,Gs,oo)))return!1;Ui.subVectors(ks,zs),Fi.subVectors(Gs,ks),rs.subVectors(zs,Gs);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-rs.z,rs.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,rs.z,0,-rs.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-rs.y,rs.x,0];return sh(e,zs,ks,Gs,oo)?(lo.crossVectors(Ui,Fi),e=[lo.x,lo.y,lo.z],sh(e,zs,ks,Gs,oo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new O,new O,new O,new O,new O,new O,new O,new O],Hn=new O,ao=new ci,zs=new O,ks=new O,Gs=new O,Ui=new O,Fi=new O,rs=new O,Lr=new O,oo=new O,lo=new O,as=new O,ag=[1,0,0,0,1,0,0,0,1];function sh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){as.fromArray(n,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=t.dot(as),l=e.dot(as),h=i.dot(as);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qe=new O,co=new pt,og=0,Ne=class extends oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tf,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Kh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.array)}};var Zr=class extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var nn=class extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},lg=new ci,Dr=new O,rh=new O,hi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):lg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(rh)),this.expandByPoint(Dr.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cg=0,Pn=new xe,ah=new li,Vs=new O,Sn=new ci,Nr=new ci,ii=new O,ho=new O,uo=new O,Ye=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lm(t)?$r:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,Sn.min),uo.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(ho.addVectors(Sn.min,Nr.min),uo.addVectors(Sn.max,Nr.max),Sn.expandByPoint(ho),Sn.expandByPoint(uo)):(Sn.expandByPoint(Nr.min),Sn.expandByPoint(Nr.max))}Sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ii.fromBufferAttribute(o,l),c&&(Vs.fromBufferAttribute(t,l),ii.add(Vs)),s=Math.max(s,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new O,c[L]=new O;let h=new O,u=new O,d=new O,f=new pt,x=new pt,y=new pt,m=new O,g=new O;function w(L,R,P){l[L]=l[R]=l[P]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,P),f.fromBufferAttribute(r,L),x.fromBufferAttribute(r,R),y.fromBufferAttribute(r,P),u.sub(h),d.sub(h),x.sub(f),y.sub(f);let D=1/(x.x*y.y-y.x*x.y);isFinite(D)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-x.y).multiplyScalar(D),g.copy(d).multiplyScalar(x.x).addScaledVector(u,-y.x).multiplyScalar(D),o[L].add(m),o[R].add(m),o[P].add(m),c[L].add(g),c[R].add(g),c[P].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,R=T.length;L<R;++L){let P=T[L],D=P.start,I=P.count;for(let B=D,z=Math.min(t.count,D+I);B<z;B+=3)w(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new O,A=new O,S=new O,p=new O;function b(L){S.fromBufferAttribute(s,L),p.copy(S);let R=o[L];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),A.crossVectors(p,R);let D=A.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,D)}for(let L=0,R=i.count;L<R;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let g=0;g<h;g++)d[x++]=l[f++]}return new Ne(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new O,hg=new O,ug=new Zt,Wn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=oh.subVectors(i,e).cross(hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ug.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dg=0,ds=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=ur,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Eh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new O,lh=new O,fo=new O,po=new O,Zo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lh.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),po.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),c=-po.dot(fo),l=po.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*c-o,d=a*o-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lh).addScaledVector(fo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=i.x-a.x,w=i.y-a.y,T=i.z-a.z,_=Math.abs(c),A=Math.abs(l),S=Math.abs(h),p,b,L,R,P,D,I,B,z,q,V,j;if(_>=A&&_>=S?(L=c,D=u,z=x,j=g,c>=0?(p=l,b=h,R=d,P=f,I=y,B=m,q=w,V=T):(p=h,b=l,R=f,P=d,I=m,B=y,q=T,V=w)):A>=S?(L=l,D=d,z=y,j=w,l>=0?(p=h,b=c,R=f,P=u,I=m,B=x,q=T,V=g):(p=c,b=h,R=u,P=f,I=x,B=m,q=g,V=T)):(L=h,D=f,z=m,j=T,h>=0?(p=c,b=l,R=u,P=d,I=x,B=y,q=g,V=w):(p=l,b=c,R=d,P=u,I=y,B=x,q=w,V=g)),L===0)return null;let Y=p/L,tt=b/L,lt=1/L,bt=R-Y*D,Ht=P-tt*D,Z=I-Y*z,ct=B-tt*z,At=q-Y*j,Ut=V-tt*j,mt=At*ct-Ut*Z,Bt=bt*Ut-Ht*At,Re=Z*Ht-ct*bt;if(s){if(mt<0||Bt<0||Re<0)return null}else if((mt<0||Bt<0||Re<0)&&(mt>0||Bt>0||Re>0))return null;let zt=mt+Bt+Re;if(zt===0)return null;let ee=lt*(mt*D+Bt*z+Re*j);return(zt>0?ee<0:ee>0)?null:this.at(ee/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$o=class extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Td=new xe,os=new Zo,mo=new hi,Ad=new O,go=new O,xo=new O,_o=new O,Ed=new O,Rd=new O,Cd=new O,vo=new pt,yo=new pt,Mo=new pt,ch=new we,So=new we,Pd=new O,bo=new O,Qt=class extends li{constructor(t=new Ye,e=new $o){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){So.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(ch.fromBufferAttribute(a[l],e),o?So.addScaledVector(ch,u):So.addScaledVector(ch.sub(i),u))}i.add(So)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(mo.containsPoint(os.origin)===!1&&(os.intersectSphere(mo,Ad)===null||os.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Td.copy(r).invert(),os.copy(t.ray).applyMatrix4(Td),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let m=d[x],g=a[m.materialIndex],w=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,A=T;_<A;_+=3){let S=o.getX(_),p=o.getX(_+1),b=o.getX(_+2);s=wo(this,g,t,i,l,h,u,S,p,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=x,g=y;m<g;m+=3){let w=o.getX(m),T=o.getX(m+1),_=o.getX(m+2);s=wo(this,a,t,i,l,h,u,w,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let m=d[x],g=a[m.materialIndex],w=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,A=T;_<A;_+=3){let S=_,p=_+1,b=_+2;s=wo(this,g,t,i,l,h,u,S,p,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=x,g=y;m<g;m+=3){let w=m,T=m+1,_=m+2;s=wo(this,a,t,i,l,h,u,w,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function fg(n,t,e,i,s,r,a,o){let c;if(t.side===rn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Xn,o),c===null)return null;bo.copy(o),bo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(bo);return l<e.near||l>e.far?null:{distance:l,point:bo.clone(),object:n}}function wo(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,go),n.getVertexAttribute("position",c,xo),n.getVertexAttribute("position",l,_o);let h=fg(n,t,e,i,go,xo,_o,Pd);if(h){let u=new O;Yr.getBarycoord(Pd,go,xo,_o,u),s&&(n.getVertexAttribute("uv",o,vo),n.getVertexAttribute("uv",c,yo),n.getVertexAttribute("uv",l,Mo),h.uv=new pt().addScaledVector(vo,u.x).addScaledVector(yo,u.y).addScaledVector(Mo,u.z)),r&&(n.getVertexAttribute("uv1",o,vo),n.getVertexAttribute("uv1",c,yo),n.getVertexAttribute("uv1",l,Mo),h.uv1=new pt().addScaledVector(vo,u.x).addScaledVector(yo,u.y).addScaledVector(Mo,u.z)),a&&(n.getVertexAttribute("normal",o,Ed),n.getVertexAttribute("normal",c,Rd),n.getVertexAttribute("normal",l,Cd),h.normal=new O().addScaledVector(Ed,u.x).addScaledVector(Rd,u.y).addScaledVector(Cd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};Yr.getNormal(go,xo,_o,d.normal),h.face=d,h.barycoord=u}return h}var fs=class extends un{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ie,h=Ie,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class extends Ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new xe,Id=new xe,To=[],Ld=new ci,pg=new xe,Ur=new Qt,Fr=new hi,ms=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),Ld.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),Fr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),Id.multiplyMatrices(i,Hs),Ur.matrixWorld=Id,Ur.raycast(t,To);for(let a=0,o=To.length;a<o;a++){let c=To[a];c.instanceId=r,c.object=this,e.push(c)}To.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,Ml,_n));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new hi,mg=new pt(.5,.5),Ao=new O,gs=class{constructor(t=new Wn,e=new Wn,i=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ln,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],y=r[9],m=r[10],g=r[11],w=r[12],T=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,g-x,A-w).normalize(),s[1].setComponents(l+a,f+h,g+x,A+w).normalize(),s[2].setComponents(l+o,f+u,g+y,A+T).normalize(),s[3].setComponents(l-o,f-u,g-y,A-T).normalize(),i)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,g-m,A-_).normalize();else if(s[4].setComponents(l-c,f-d,g-m,A-_).normalize(),e===Ln)s[5].setComponents(l+c,f+d,g+m,A+_).normalize();else if(e===Wr)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=mg.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dd=new xe,Jo=class n{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gs),i[s].setFromProjectionMatrix(Dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Jr=class extends un{constructor(t=[],e=Ri,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kr=class extends un{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends un{constructor(t,e,i=qn,s,r,a,o=Ie,c=Ie,l,h=ai,u=1){if(h!==ai&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends Ei{constructor(t,e=qn,i=Ri,s,r,a=Ie,o=Ie,c,l=ai){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nr=class n extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(u,2));function x(y,m,g,w,T,_,A,S,p,b,L){let R=_/p,P=A/b,D=_/2,I=A/2,B=S/2,z=p+1,q=b+1,V=0,j=0,Y=new O;for(let tt=0;tt<q;tt++){let lt=tt*P-I;for(let bt=0;bt<z;bt++){let Ht=bt*R-D;Y[y]=Ht*w,Y[m]=lt*T,Y[g]=B,l.push(Y.x,Y.y,Y.z),Y[y]=0,Y[m]=0,Y[g]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(bt/p),u.push(1-tt/b),V+=1}}for(let tt=0;tt<b;tt++)for(let lt=0;lt<p;lt++){let bt=d+lt+z*tt,Ht=d+lt+z*(tt+1),Z=d+(lt+1)+z*(tt+1),ct=d+(lt+1)+z*tt;c.push(bt,Ht,ct),c.push(Ht,Z,ct),j+=6}o.addGroup(f,j,L),f+=j,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ir=class n extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,y=[],m=i/2,g=0;w(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new nn(u,3)),this.setAttribute("normal",new nn(d,3)),this.setAttribute("uv",new nn(f,2));function w(){let _=new O,A=new O,S=0,p=(e-t)/i;for(let b=0;b<=r;b++){let L=[],R=b/r,P=R*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,B=I*c+o,z=Math.sin(B),q=Math.cos(B);A.x=P*z,A.y=-R*i+m,A.z=P*q,u.push(A.x,A.y,A.z),_.set(z,p,q).normalize(),d.push(_.x,_.y,_.z),f.push(I,1-R),L.push(x++)}y.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let R=y[L][b],P=y[L+1][b],D=y[L+1][b+1],I=y[L][b+1];(t>0||L!==0)&&(h.push(R,P,I),S+=3),(e>0||L!==r-1)&&(h.push(P,D,I),S+=3)}l.addGroup(g,S,0),g+=S}function T(_){let A=x,S=new pt,p=new O,b=0,L=_===!0?t:e,R=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),x++;let P=x;for(let D=0;D<=s;D++){let B=D/s*c+o,z=Math.cos(B),q=Math.sin(B);p.x=L*q,p.y=m*R,p.z=L*z,u.push(p.x,p.y,p.z),d.push(0,R,0),S.x=z*.5+.5,S.y=q*.5*R+.5,f.push(S.x,S.y),x++}for(let D=0;D<s;D++){let I=A+D,B=P+D;_===!0?h.push(B,B+1,I):h.push(B+1,B,I),b+=3}l.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new pt:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],a=[],o=new O,c=new xe;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends bn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ko=class extends sr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Nd=new O,Ud=new O,hh=new Qh,uh=new Qh,dh=new Qh,jo=class extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ud.subVectors(s[0],s[1]).add(s[0]),l=Ud);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),hh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,y,m),uh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,y,m),dh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,y,m)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),uh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),dh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(hh.calc(c),uh.calc(c),dh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function gg(n,t){let e=1-n;return e*e*t}function xg(n,t){return 2*(1-n)*n*t}function _g(n,t){return n*n*t}function kr(n,t,e,i){return gg(n,t)+xg(n,e)+_g(n,i)}function vg(n,t){let e=1-n;return e*e*e*t}function yg(n,t){let e=1-n;return 3*e*e*n*t}function Mg(n,t){return 3*(1-n)*n*n*t}function Sg(n,t){return n*n*n*t}function Gr(n,t,e,i,s){return vg(n,t)+yg(n,e)+Mg(n,i)+Sg(n,s)}var ta=class extends bn{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends bn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y),Gr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends bn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends bn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends bn{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends bn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y),kr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Fd(o,c.x,l.x,h.x,u.x),Fd(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},xh=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:jo,CubicBezierCurve:ta,CubicBezierCurve3:Qo,EllipseCurve:sr,LineCurve:ea,LineCurve3:tl,QuadraticBezierCurve:na,QuadraticBezierCurve3:el,SplineCurve:ia}),nl=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new xh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},sa=class extends nl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ea(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new na(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ta(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ia(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new sr(t,e,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rr=class extends sa{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new sa().fromJSON(s))}return this}};function bg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Df(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Rg(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let h=o,u=c;for(let d=e;d<s;d+=e){let f=n[d],x=n[d+1];f<o&&(o=f),x<c&&(c=x),f>h&&(h=f),x>u&&(u=x)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ra(r,a,e,o,c,l,0),a}function Df(n,t,e,i,s){let r;if(s===zg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Od(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Od(a/i|0,n[a],n[a+1],r);return r&&ar(r,r.next)&&(oa(r),r=r.next),r}function xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ar(e,e.next)||Ue(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ra(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Dg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Tg(n,i,s,r):wg(n)){t.push(c.i,n.i,l.i),oa(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Ag(xs(n),t),ra(n,t,e,i,s,r,2)):a===2&&Eg(n,t,e,i,s,r):ra(xs(n),t,e,i,s,r,1);break}}}function wg(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Or(s,o,r,c,a,l,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Tg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),x=Math.min(h,u,d),y=Math.max(o,c,l),m=Math.max(h,u,d),g=_h(f,x,t,e,i),w=_h(y,m,t,e,i),T=n.prevZ,_=n.nextZ;for(;T&&T.z>=g&&_&&_.z<=w;){if(T.x>=f&&T.x<=y&&T.y>=x&&T.y<=m&&T!==s&&T!==a&&Or(o,h,c,u,l,d,T.x,T.y)&&Ue(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=f&&_.x<=y&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&Or(o,h,c,u,l,d,_.x,_.y)&&Ue(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=y&&T.y>=x&&T.y<=m&&T!==s&&T!==a&&Or(o,h,c,u,l,d,T.x,T.y)&&Ue(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=y&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&Or(o,h,c,u,l,d,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ag(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ar(i,s)&&Uf(i,e,e.next,s)&&aa(i,s)&&aa(s,i)&&(t.push(i.i,e.i,s.i),oa(e),oa(e.next),e=n=s),e=e.next}while(e!==n);return xs(e)}function Eg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Fg(a,o)){let c=Ff(a,o);a=xs(a,a.next),c=xs(c,c.next),ra(a,t,e,i,s,r,0),ra(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Rg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Df(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Ug(l))}s.sort(Cg);for(let r=0;r<s.length;r++)e=Pg(s[r],e);return e}function Cg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Pg(n,t){let e=Ig(n,t);if(!e)return t;let i=Ff(e,n);return xs(i,i.next),xs(e,e.next)}function Ig(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ar(n,e))return e;do{if(ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Nf(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);aa(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Lg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Lg(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function Dg(n,t,e,i){let s=n;do s.z===0&&(s.z=_h(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ng(s)}function Ng(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function _h(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ug(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Nf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Or(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Nf(n,t,e,i,s,r,a,o)}function Fg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Og(n,t)&&(aa(n,t)&&aa(t,n)&&Bg(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||ar(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ar(n,t){return n.x===t.x&&n.y===t.y}function Uf(n,t,e,i){let s=Ro(Ue(n,t,e)),r=Ro(Ue(n,t,i)),a=Ro(Ue(e,i,n)),o=Ro(Ue(e,i,t));return!!(s!==r&&a!==o||s===0&&Eo(n,e,t)||r===0&&Eo(n,i,t)||a===0&&Eo(e,n,i)||o===0&&Eo(e,t,i))}function Eo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ro(n){return n>0?1:n<0?-1:0}function Og(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Uf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function aa(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function Bg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ff(n,t){let e=vh(n.i,n.x,n.y),i=vh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Od(n,t,e,i){let s=vh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var yh=class{static triangulate(t,e,i=2){return bg(t,e,i)}},cs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Bd(t),zd(i,t);let a=t.length;e.forEach(Bd);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,zd(i,e[c]);let o=yh.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Bd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function zd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var la=class n extends Ye{constructor(t=new rr([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new nn(s,3)),this.setAttribute("uv",new nn(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:kg,T,_=!1,A,S,p,b;if(g){T=g.getSpacedPoints(h),_=!0,d=!1;let et=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,et),S=new O,p=new O,b=new O}d||(m=0,f=0,x=0,y=0);let L=o.extractPoints(l),R=L.shape,P=L.holes;!cs.isClockWise(R)&&(R=R.reverse());for(let et=0,dt=P.length;et<dt;et++){let ot=P[et];cs.isClockWise(ot)&&(P[et]=ot.reverse())}function I(et){let ot=10000000000000001e-36,Et=et[0];for(let vt=1;vt<=et.length;vt++){let $t=vt%et.length,Ft=et[$t],se=Ft.x-Et.x,oe=Ft.y-Et.y,fe=se*se+oe*oe,U=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Et.x),Math.abs(Et.y)),We=ot*U*U;if(fe<=We){et.splice($t,1),vt--;continue}Et=Ft}}I(R),P.forEach(I);let B=P.length,z=R;for(let et=0;et<B;et++){let dt=P[et];R=R.concat(dt)}function q(et,dt,ot){return dt||Gt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,ot)}let V=R.length;function j(et,dt,ot){let Et,vt,$t,Ft=et.x-dt.x,se=et.y-dt.y,oe=ot.x-et.x,fe=ot.y-et.y,U=Ft*Ft+se*se,We=Ft*fe-se*oe;if(Math.abs(We)>Number.EPSILON){let re=Math.sqrt(U),Se=Math.sqrt(oe*oe+fe*fe),ht=dt.x-se/re,Oe=dt.y+Ft/re,kt=ot.x-fe/Se,qt=ot.y+oe/Se,E=((kt-ht)*fe-(qt-Oe)*oe)/(Ft*fe-se*oe);Et=ht+Ft*E-et.x,vt=Oe+se*E-et.y;let v=Et*Et+vt*vt;if(v<=2)return new pt(Et,vt);$t=Math.sqrt(v/2)}else{let re=!1;Ft>Number.EPSILON?oe>Number.EPSILON&&(re=!0):Ft<-Number.EPSILON?oe<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(fe)&&(re=!0),re?(Et=-se,vt=Ft,$t=Math.sqrt(U)):(Et=Ft,vt=se,$t=Math.sqrt(U/2))}return new pt(Et/$t,vt/$t)}let Y=[];for(let et=0,dt=z.length,ot=dt-1,Et=et+1;et<dt;et++,ot++,Et++)ot===dt&&(ot=0),Et===dt&&(Et=0),Y[et]=j(z[et],z[ot],z[Et]);let tt=[],lt,bt=Y.concat();for(let et=0,dt=B;et<dt;et++){let ot=P[et];lt=[];for(let Et=0,vt=ot.length,$t=vt-1,Ft=Et+1;Et<vt;Et++,$t++,Ft++)$t===vt&&($t=0),Ft===vt&&(Ft=0),lt[Et]=j(ot[Et],ot[$t],ot[Ft]);tt.push(lt),bt=bt.concat(lt)}let Ht;if(m===0)Ht=cs.triangulateShape(z,P);else{let et=[],dt=[];for(let ot=0;ot<m;ot++){let Et=ot/m,vt=f*Math.cos(Et*Math.PI/2),$t=x*Math.sin(Et*Math.PI/2)+y;for(let Ft=0,se=z.length;Ft<se;Ft++){let oe=q(z[Ft],Y[Ft],$t);Bt(oe.x,oe.y,-vt),Et===0&&et.push(oe)}for(let Ft=0,se=B;Ft<se;Ft++){let oe=P[Ft];lt=tt[Ft];let fe=[];for(let U=0,We=oe.length;U<We;U++){let re=q(oe[U],lt[U],$t);Bt(re.x,re.y,-vt),Et===0&&fe.push(re)}Et===0&&dt.push(fe)}}Ht=cs.triangulateShape(et,dt)}let Z=Ht.length,ct=x+y;for(let et=0;et<V;et++){let dt=d?q(R[et],bt[et],ct):R[et];_?(p.copy(A.normals[0]).multiplyScalar(dt.x),S.copy(A.binormals[0]).multiplyScalar(dt.y),b.copy(T[0]).add(p).add(S),Bt(b.x,b.y,b.z)):Bt(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<V;dt++){let ot=d?q(R[dt],bt[dt],ct):R[dt];_?(p.copy(A.normals[et]).multiplyScalar(ot.x),S.copy(A.binormals[et]).multiplyScalar(ot.y),b.copy(T[et]).add(p).add(S),Bt(b.x,b.y,b.z)):Bt(ot.x,ot.y,u/h*et)}for(let et=m-1;et>=0;et--){let dt=et/m,ot=f*Math.cos(dt*Math.PI/2),Et=x*Math.sin(dt*Math.PI/2)+y;for(let vt=0,$t=z.length;vt<$t;vt++){let Ft=q(z[vt],Y[vt],Et);Bt(Ft.x,Ft.y,u+ot)}for(let vt=0,$t=P.length;vt<$t;vt++){let Ft=P[vt];lt=tt[vt];for(let se=0,oe=Ft.length;se<oe;se++){let fe=q(Ft[se],lt[se],Et);_?Bt(fe.x,fe.y+T[h-1].y,T[h-1].x+ot):Bt(fe.x,fe.y,u+ot)}}}At(),Ut();function At(){let et=s.length/3;if(d){let dt=0,ot=V*dt;for(let Et=0;Et<Z;Et++){let vt=Ht[Et];Re(vt[2]+ot,vt[1]+ot,vt[0]+ot)}dt=h+m*2,ot=V*dt;for(let Et=0;Et<Z;Et++){let vt=Ht[Et];Re(vt[0]+ot,vt[1]+ot,vt[2]+ot)}}else{for(let dt=0;dt<Z;dt++){let ot=Ht[dt];Re(ot[2],ot[1],ot[0])}for(let dt=0;dt<Z;dt++){let ot=Ht[dt];Re(ot[0]+V*h,ot[1]+V*h,ot[2]+V*h)}}i.addGroup(et,s.length/3-et,0)}function Ut(){let et=s.length/3,dt=0;mt(z,dt),dt+=z.length;for(let ot=0,Et=P.length;ot<Et;ot++){let vt=P[ot];mt(vt,dt),dt+=vt.length}i.addGroup(et,s.length/3-et,1)}function mt(et,dt){let ot=et.length;for(;--ot>=0;){let Et=ot,vt=ot-1;vt<0&&(vt=et.length-1);for(let $t=0,Ft=h+m*2;$t<Ft;$t++){let se=V*$t,oe=V*($t+1),fe=dt+Et+se,U=dt+vt+se,We=dt+vt+oe,re=dt+Et+oe;zt(fe,U,We,re)}}}function Bt(et,dt,ot){c.push(et),c.push(dt),c.push(ot)}function Re(et,dt,ot){ee(et),ee(dt),ee(ot);let Et=s.length/3,vt=w.generateTopUV(i,s,Et-3,Et-2,Et-1);he(vt[0]),he(vt[1]),he(vt[2])}function zt(et,dt,ot,Et){ee(et),ee(dt),ee(Et),ee(dt),ee(ot),ee(Et);let vt=s.length/3,$t=w.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);he($t[0]),he($t[1]),he($t[3]),he($t[1]),he($t[2]),he($t[3])}function ee(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function he(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Gg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xh[s.type]().fromJSON(s)),new n(i,t.options)}},kg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,c),new pt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new pt(a,1-c),new pt(l,1-u),new pt(d,1-x),new pt(y,1-g)]:[new pt(o,1-c),new pt(h,1-u),new pt(f,1-x),new pt(m,1-g)]}};function Gg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nn=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],x=[],y=[],m=[];for(let g=0;g<h;g++){let w=g*d-a;for(let T=0;T<l;T++){let _=T*u-r;x.push(_,-w,0),y.push(0,0,1),m.push(T/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let w=0;w<o;w++){let T=w+l*g,_=w+l*(g+1),A=w+1+l*(g+1),S=w+1+l*g;f.push(T,_,S),f.push(_,A,S)}this.setIndex(f),this.setAttribute("position",new nn(x,3)),this.setAttribute("normal",new nn(y,3)),this.setAttribute("uv",new nn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(kd(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(kd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=Ss(n[e]);for(let s in i)t[s]=i[s]}return t}function kd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Of={clone:Ss,merge:dn},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sl=class extends ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ws(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Co(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends zi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=t,o=2*e-i;break;case gh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:a=t,c=2*i-e;break;case gh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),y=x*x,m=y*x,g=-d*m+2*d*y-d*x,w=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,T=(-1-f)*m+(1.5+f)*y+.5*x,_=f*m-f*y;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+w*a[l+A]+T*a[c+A]+_*a[u+A];return r}},ol=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ll=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends zi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(i-e)/(s-e),y=1-x;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let y=a[l+x],m=a[c+x],g=f*d+x*2,w=u[g],T=u[g+1],_=t*d+x*2,A=h[_],S=h[_+1],p=qg(i,e,w,A,s);r[x]=Bf(p,y,T,S,m)}return r}};function Bf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Xg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function qg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Bf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Xg(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Co(t.settings)&&(i.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Co(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Co(this.settings)&&(Vd(this.settings.inTangents,t),Vd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Gt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Nm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Do,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let y=e[u+x];if(y!==e[d+x]||y!==e[f+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Vd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Wo;var ki=class extends wn{constructor(t,e,i){super(t,e,i)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Vr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends wn{constructor(t,e,i,s){super(t,e,i,s)}};hl.prototype.ValueTypeName="color";var ul=class extends wn{constructor(t,e,i,s){super(t,e,i,s)}};ul.prototype.ValueTypeName="number";var dl=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ca=class extends wn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends wn{constructor(t,e,i){super(t,e,i)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Vr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends wn{constructor(t,e,i,s){super(t,e,i,s)}};fl.prototype.ValueTypeName="vector";var Uo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Hd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Hd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Hd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var pl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new pl,or=class{constructor(t){this.manager=t!==void 0?t:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=new WeakMap,ml=class extends or{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Uo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Xs.get(a);u===void 0&&(u=[],Xs.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Js("img");function c(){h(),e&&e(this);let u=Xs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Xs.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Uo.remove(`image:${t}`);let d=Xs.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}Xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Uo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ha=class extends or{constructor(t){super(t)}load(t,e,i,s){let r=new un,a=new ml(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Po=new O,Io=new Dn,si=new O,ua=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Po,Io,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Po,Io,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Oi=new O,Wd=new pt,Xd=new pt,gn=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Wd,Xd),e.subVectors(Xd,Wd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Br*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lr=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var da=class extends Ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qs=-90,Ys=1,cr=class extends li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new gn(qs,Ys,t,e);r.layers=this.layers,this.add(r);let a=new gn(qs,Ys,t,e);a.layers=this.layers,this.add(a);let o=new gn(qs,Ys,t,e);o.layers=this.layers,this.add(o);let c=new gn(qs,Ys,t,e);c.layers=this.layers,this.add(c);let l=new gn(qs,Ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},gl=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",Yg=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",Zg="[^"+eu.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",nu),Jg=/(WCOD+)?/.source.replace("WCOD",Zg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),Qg=new RegExp("^"+$g+Jg+Kg+jg+"$"),t0=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],Mh=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(t){let e=Qg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);t0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(i)||Lo.includes(e.objectIndex)||Lo.includes(s)||Lo.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Mh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UM=new Float32Array(1);var Sh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function iu(n,t,e,i){let s=e0(i);switch(e){case Vh:return n*t;case Ml:return n*t/s.components*s.byteLength;case Sl:return n*t/s.components*s.byteLength;case Hi:return n*t*2/s.components*s.byteLength;case bl:return n*t*2/s.components*s.byteLength;case Hh:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case wl:return n*t*4/s.components*s.byteLength;case xa:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case va:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:case Rl:return Math.max(n,16)*Math.max(t,8)/4;case Tl:case El:return Math.max(n,8)*Math.max(t,8)/2;case Cl:case Pl:case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Il:case Ma:case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $l:case Jl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sa:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e0(n){switch(n){case Tn:case Bh:return{byteLength:1,components:1};case dr:case zh:case An:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case qn:case _l:case _n:return{byteLength:4,components:1};case kh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function op(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function i0(n){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,u),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){let u=l.array,d=l.updateRanges;if(n.bindBuffer(h,c),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let y=d[f],m=d[x];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let x=0,y=d.length;x<y;x++){let m=d[x];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,x0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,R0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ex=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,nx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Vx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,h_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,u_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,d_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,__=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,S_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,R_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,L_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,F_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:a0,alphamap_pars_fragment:o0,alphatest_fragment:l0,alphatest_pars_fragment:c0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:d0,batching_vertex:f0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:x0,bumpmap_pars_fragment:_0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:S0,color_fragment:b0,color_pars_fragment:w0,color_pars_vertex:T0,color_vertex:A0,common:E0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:P0,emissivemap_fragment:I0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:N0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:O0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:$0,envmap_vertex:z0,fog_vertex:k0,fog_pars_vertex:G0,fog_fragment:V0,fog_pars_fragment:H0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:Z0,lights_toon_fragment:J0,lights_toon_pars_fragment:K0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:tx,lights_physical_pars_fragment:ex,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,lightprobes_pars_fragment:rx,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:ox,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:cx,map_fragment:hx,map_pars_fragment:ux,map_particle_fragment:dx,map_particle_pars_fragment:fx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:xx,morphnormal_vertex:_x,morphtarget_pars_vertex:vx,morphtarget_vertex:yx,normal_fragment_begin:Mx,normal_fragment_maps:Sx,normal_pars_fragment:bx,normal_pars_vertex:wx,normal_vertex:Tx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Ex,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Px,opaque_fragment:Ix,packing:Lx,premultiplied_alpha_fragment:Dx,project_vertex:Nx,dithering_fragment:Ux,dithering_pars_fragment:Fx,roughnessmap_fragment:Ox,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:zx,shadowmap_pars_vertex:kx,shadowmap_vertex:Gx,shadowmask_pars_fragment:Vx,skinbase_vertex:Hx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:qx,specularmap_fragment:Yx,specularmap_pars_fragment:Zx,tonemapping_fragment:$x,tonemapping_pars_fragment:Jx,transmission_fragment:Kx,transmission_pars_fragment:jx,uv_pars_fragment:Qx,uv_pars_vertex:t_,uv_vertex:e_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:a_,cube_vert:o_,cube_frag:l_,depth_vert:c_,depth_frag:h_,distance_vert:u_,distance_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:x_,meshbasic_frag:__,meshlambert_vert:v_,meshlambert_frag:y_,meshmatcap_vert:M_,meshmatcap_frag:S_,meshnormal_vert:b_,meshnormal_frag:w_,meshphong_vert:T_,meshphong_frag:A_,meshphysical_vert:E_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:P_,points_vert:I_,points_frag:L_,shadow_vert:D_,shadow_frag:N_,sprite_vert:U_,sprite_frag:F_},Ea=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new nr(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:_s});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=sn),new cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new Qt(new nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ri||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(n,t,e){return new Ea(n,{minFilter:ui,generateMipmaps:t,type:An,colorSpace:us,depthBuffer:e})}function pr(n,t,e){return new Ge({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:rn,blending:_s,depthTest:!1,depthWrite:!1})}function kf(n){return pr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gf(n){return pr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O_=256,Vf=256,B_=512,au=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wa(6/r),16),O_),o=Math.min(2*a,Vf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=sc(a,!1,!1),i.texture.minFilter=sn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=z_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ri||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wa(s),Vf),B_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function z_(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var wt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},pi={basic:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:dn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:dn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:dn([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:dn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:dn([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:dn([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:dn([wt.common,wt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:dn([wt.lights,wt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};pi.physical={uniforms:dn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ec={r:0,b:0,g:0},k_=new xe,lp=new Zt;lp.set(-1,0,0,0,1,0,0,0,1);function G_(n,t,e,i,s,r){let a=new Jt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,x=null;function y(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Ri||p===Vi||p===ma||p===ga)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let b=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new au(n)),p.renderTarget=x.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(A){let S=!1,p=y(A);p===null?T(a,o):p&&p.isColor&&(T(p,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(A,S){let p=y(S);p&&p.isCubeTexture?(l===void 0&&(l=new Qt(new nr(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Ss(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lp),l.material.toneMapped=ce.getTransfer(p.colorSpace)!==ge,(h!==p||u!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Qt(new Nn(2,2),new Ge({name:"BackgroundMaterial",uniforms:Ss(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ce.getTransfer(p.colorSpace)!==ge,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,S){A.getRGB(ec,tu(n)),e.buffers.color.setClear(ec.r,ec.g,ec.b,S,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:g,addToRenderList:w,dispose:_}}function V_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,D,I,B,z){let q=!1,V=u(P,B,I,D);r!==V&&(r=V,l(r.object)),q=f(P,B,I,z),q&&x(P,B,I,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(P,D,I,B),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,D,I,B){let z=B.wireframe===!0,q=i[D.id];q===void 0&&(q={},i[D.id]=q);let V=P.isInstancedMesh===!0?P.id:0,j=q[V];j===void 0&&(j={},q[V]=j);let Y=j[I.id];Y===void 0&&(Y={},j[I.id]=Y);let tt=Y[z];return tt===void 0&&(tt=d(c()),Y[z]=tt),tt}function d(P){let D=[],I=[],B=[];for(let z=0;z<e;z++)D[z]=0,I[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:B,object:P,attributes:{},index:null}}function f(P,D,I,B){let z=r.attributes,q=D.attributes,V=0,j=I.getAttributes();for(let Y in j)if(j[Y].location>=0){let lt=z[Y],bt=q[Y];if(bt===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(bt=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(bt=P.instanceColor)),lt===void 0||lt.attribute!==bt||bt&&lt.data!==bt.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function x(P,D,I,B){let z={},q=D.attributes,V=0,j=I.getAttributes();for(let Y in j)if(j[Y].location>=0){let lt=q[Y];lt===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(lt=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(lt=P.instanceColor));let bt={};bt.attribute=lt,lt&&lt.data&&(bt.data=lt.data),z[Y]=bt,V++}r.attributes=z,r.attributesNum=V,r.index=B}function y(){let P=r.newAttributes;for(let D=0,I=P.length;D<I;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let I=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;I[P]=1,B[P]===0&&(n.enableVertexAttribArray(P),B[P]=1),z[P]!==D&&(n.vertexAttribDivisor(P,D),z[P]=D)}function w(){let P=r.newAttributes,D=r.enabledAttributes;for(let I=0,B=D.length;I<B;I++)D[I]!==P[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function T(P,D,I,B,z,q,V){V===!0?n.vertexAttribIPointer(P,D,I,z,q):n.vertexAttribPointer(P,D,I,B,z,q)}function _(P,D,I,B){y();let z=B.attributes,q=I.getAttributes(),V=D.defaultAttributeValues;for(let j in q){let Y=q[j];if(Y.location>=0){let tt=z[j];if(tt===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let lt=tt.normalized,bt=tt.itemSize,Ht=t.get(tt);if(Ht===void 0)continue;let Z=Ht.buffer,ct=Ht.type,At=Ht.bytesPerElement,Ut=ct===n.INT||ct===n.UNSIGNED_INT||tt.gpuType===_l;if(tt.isInterleavedBufferAttribute){let mt=tt.data,Bt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Re=tt.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let zt=0;zt<Y.locationSize;zt++)g(Y.location+zt,mt.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let zt=0;zt<Y.locationSize;zt++)m(Y.location+zt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let zt=0;zt<Y.locationSize;zt++)T(Y.location+zt,bt/Y.locationSize,ct,lt,Bt*At,(Re+bt/Y.locationSize*zt)*At,Ut)}else{if(tt.isInstancedBufferAttribute){for(let mt=0;mt<Y.locationSize;mt++)g(Y.location+mt,tt.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let mt=0;mt<Y.locationSize;mt++)m(Y.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let mt=0;mt<Y.locationSize;mt++)T(Y.location+mt,bt/Y.locationSize,ct,lt,bt*At,bt/Y.locationSize*mt*At,Ut)}}else if(V!==void 0){let lt=V[j];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(Y.location,lt);break;case 3:n.vertexAttrib3fv(Y.location,lt);break;case 4:n.vertexAttrib4fv(Y.location,lt);break;default:n.vertexAttrib1fv(Y.location,lt)}}}}w()}function A(){L();for(let P in i){let D=i[P];for(let I in D){let B=D[I];for(let z in B){let q=B[z];for(let V in q)h(q[V].object),delete q[V];delete B[z]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let I in D){let B=D[I];for(let z in B){let q=B[z];for(let V in q)h(q[V].object),delete q[V];delete B[z]}}delete i[P.id]}function p(P){for(let D in i){let I=i[D];for(let B in I){let z=I[B];if(z[P.id]===void 0)continue;let q=z[P.id];for(let V in q)h(q[V].object),delete q[V];delete z[P.id]}}}function b(P){for(let D in i){let I=i[D],B=P.isInstancedMesh===!0?P.id:0,z=I[B];if(z!==void 0){for(let q in z){let V=z[q];for(let j in V)h(V[j].object),delete V[j];delete z[q]}delete I[B],Object.keys(I).length===0&&delete i[D]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function H_(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==En&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Tn&&p!==_n&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:_,maxSamples:A,samples:S}}function X_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Wn,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let w=r?0:i,T=w*4,_=g.clippingState||null;c.value=_,_=h(x,d,T,f);for(let A=0;A!==T;++A)_[A]=e[A];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,x){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let g=f+y*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,_=f;T!==y;++T,_+=4)a.copy(u[T]).applyMatrix4(w,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Hf=256,q_=3,Y_=20,cp=256,hp=16,Z_=3,$_=new O,J_=new Jt,rc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=$_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(J_));let m=new cr(i,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hf,wa(t))}_fromTexture(t,e){t.mapping===Ri||t.mapping===Vi?this._setSize(t.image.length===0?Hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),i=Math.log2(t)-q_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=K_(),this._integrationMaterial=j_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Z_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function K_(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function j_(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Q_(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function tv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ma||f===ga)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new Ea(x.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",l),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===ma||f===ga,y=f===Ri||f===Vi;if(x||y){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new rc(n)),m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let w=d.image;return x&&w&&w.height>0||y&&w&&c(w)?(i===null&&(i=new rc(n)),m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ma?d.mapping=Ri:f===ga&&(d.mapping=Vi),d}function c(d){let f=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&f++;return f===x}function l(d){let f=d.target;f.removeEventListener("dispose",l);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ev(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ri("WebGLRenderer: "+i+" extension not supported."),s}}}function nv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(x){let y=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let w=y!==null?y.count:m.count-1,T=m.count>=65535?$r:Zr,_=new T(Math.ceil(w/3)*6,1),A=_.array;if(y!==null){let p=y.array;g=y.version;for(let b=0,L=0;b<w;b+=3){let R=p[b+0],P=p[b+1],D=p[b+2];A[L++]=R,A[L++]=P,A[L++]=P,A[L++]=D,A[L++]=D,A[L++]=R}}else{g=m.version;for(let p=0,b=0;p<w;p+=3){let L=p+0,R=p+1,P=p+2;A[b++]=L,A[b++]=R,A[b++]=R,A[b++]=P,A[b++]=P,A[b++]=L}}_.version=g;let S=r.get(x);S&&t.remove(S),r.set(x,_)}function d(x){let y=r.get(x);if(y){let m=x.index;m!==null&&y.version<m.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function iv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function sv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function rv(n,t,e){let i=new WeakMap,s=new we;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let _=o.attributes.position.count*T,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*A*4*u),p=new Xr(S,_,A,u);p.type=_n,p.needsUpdate=!0;let b=T*4;for(let R=0;R<u;R++){let P=m[R],D=g[R],I=w[R],B=_*A*4*R;for(let z=0;z<P.count;z++){let q=z*b;f===!0&&(s.fromBufferAttribute(P,z),S[B+q+0]=s.x,S[B+q+1]=s.y,S[B+q+2]=s.z,S[B+q+3]=0),x===!0&&(s.fromBufferAttribute(D,z),S[B+q+4]=s.x,S[B+q+5]=s.y,S[B+q+6]=s.z,S[B+q+7]=0),y===!0&&(s.fromBufferAttribute(I,z),S[B+q+8]=s.x,S[B+q+9]=s.y,S[B+q+10]=s.z,S[B+q+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new pt(_,A)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let x=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function av(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ov={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function lv(n,t,e,i,s,r){let a=new xn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ye;h.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nn([0,2,0,0,2,0],2));let u=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Qt(h,u),f=new lr(-1,1,1,-1,0,1),x=null,y=null,m=!1,g,w=null,T=[],_=!1,A=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),c!==null&&c.setSize(S,p);for(let b=0;b<T.length;b++){let L=T[b];L.setSize&&L.setSize(S,p)}},this.setEffects=function(S){T=S,_=T.length>0&&T[0].isRenderPass===!0;let p=a.width,b=a.height;T.length>0&&o===null&&(o=new xn(p,b,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new xn(p,b,{type:An,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&T.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Ei(p,b),r===!0&&(l.format=di,l.type=ys)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<T.length;R++){let P=T[R];P.setSize&&P.setSize(p,b),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(S,p){if(m||S.toneMapping===Un&&T.length===0)return!1;if(w=p,p!==null){let b=p.width,L=p.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return _===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Un,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=g,m=!0;let p=performance.now(),b=(p-A)/1e3;A=p;let L=a,R=o;for(let P=0;P<T.length;P++){let D=T[P];D.enabled!==!1&&(D.render(S,R,L,b),D.needsSwap!==!1&&(L=R,R=R===o?c:o))}if(x!==S.outputColorSpace||y!==S.toneMapping){x=S.outputColorSpace,y=S.toneMapping,u.defines={},ce.getTransfer(x)===ge&&(u.defines.SRGB_TRANSFER="");let P=ov[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(w),S.render(d,f),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var up=new un,dp=new Ei(1,1),fp=new jr(1),pp=new Xr,mp=new Yo,gp=new Jr,Wf=[],Xf=[],qf=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4);function mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function oc(n,t){let e=Xf[t];e===void 0&&(e=new Int32Array(t),Xf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function fv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if($e(e,i))return;Zf.set(i),n.uniformMatrix2fv(this.addr,!1,Zf),Je(e,i)}}function pv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if($e(e,i))return;Yf.set(i),n.uniformMatrix3fv(this.addr,!1,Yf),Je(e,i)}}function mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if($e(e,i))return;qf.set(i),n.uniformMatrix4fv(this.addr,!1,qf),Je(e,i)}}function gv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function lc(n){return n.version===0&&(n.compareFunction=Yh,n.needsUpdate=!0),n}function wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=lc(dp):r=up,e.setTexture2D(t||r,s)}function Tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mp,s)}function Av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=lc(fp):r=gp,e.setTextureCube(t||r,s)}function Ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pp,s)}function Rv(n){switch(n){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return yv;case 36294:return Mv;case 36295:return Sv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Ev}}function Cv(n,t){n.uniform1fv(this.addr,t)}function Pv(n,t){let e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function Iv(n,t){let e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function Lv(n,t){let e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function Dv(n,t){let e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Nv(n,t){let e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Uv(n,t){let e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fv(n,t){n.uniform1iv(this.addr,t)}function Ov(n,t){n.uniform2iv(this.addr,t)}function Bv(n,t){n.uniform3iv(this.addr,t)}function zv(n,t){n.uniform4iv(this.addr,t)}function kv(n,t){n.uniform1uiv(this.addr,t)}function Gv(n,t){n.uniform2uiv(this.addr,t)}function Vv(n,t){n.uniform3uiv(this.addr,t)}function Hv(n,t){n.uniform4uiv(this.addr,t)}function Wv(n,t,e){let i=this.cache,s=t.length,r=oc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=lc(dp):a=up;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Xv(n,t,e){let i=this.cache,s=t.length,r=oc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mp,r[a])}function qv(n,t,e){let i=this.cache,s=t.length,r=oc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lc(fp):a=gp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Yv(n,t,e){let i=this.cache,s=t.length,r=oc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pp,r[a])}function Zv(n){switch(n){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return kv;case 36294:return Gv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}var ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Rv(e.type)}},lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zv(e.type)}},cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},su=/(\w+)(\])?(\[|\.)?/g;function $f(n,t){n.seq.push(t),n.map[t.id]=t}function $v(n,t,e){let i=n.name,s=i.length;for(su.lastIndex=0;;){let r=su.exec(i),a=su.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){$f(e,l===void 0?new ou(o,n,t):new lu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new cu(o),$f(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);$v(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Jf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Jv=37297,Kv=0;function jv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Kf=new Zt;function Qv(n){ce._getMatrix(Kf,ce.workingColorSpace,n);let t=`mat3( ${Kf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Hr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function jf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jv(n.getShaderSource(t),o)}else return r}function ty(n,t){let e=Qv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ey={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[Lh]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Dh]:"Custom"};function ny(n,t){let e=ey[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new O;function iy(){ce.getLuminanceCoefficients(nc);let n=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function ry(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ay(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Aa(n){return n!==""}function Qf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(oy,ly)}function ly(n,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hu(e)}var cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(cy,hy)}function hy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var uy={[fa]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function dy(n){return uy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fy={[Vi]:"ENVMAP_MODE_REFRACTION"};function py(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var my={[Rh]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function gy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":my[n.combine]||"ENVMAP_BLENDING_NONE"}function xy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=dy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=py(e),u=gy(e),d=sy(e),f=ry(r),x=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Aa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Aa).join(`
`),m.length>0&&(m+=`
`)):(y=[np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),m=[np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?te.tonemapping_pars_fragment:"",e.toneMapping!==Un?ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,ty("linearToOutputTexel",e.outputColorSpace),iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=hu(a),a=Qf(a,e),a=tp(a,e),o=hu(o),o=Qf(o,e),o=tp(o,e),a=ep(a),o=ep(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+y+a,T=g+m+o,_=Jf(s,s.VERTEX_SHADER,w),A=Jf(s,s.FRAGMENT_SHADER,T);s.attachShader(x,_),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(A)||"",B=P.trim(),z=D.trim(),q=I.trim(),V=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,A);else{let Y=jf(s,_,"vertex"),tt=jf(s,A,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Y+`
`+tt)}else B!==""?Vt("WebGLProgram: Program Info Log:",B):(z===""||q==="")&&(j=!1);j&&(R.diagnostics={runnable:V,programLog:B,vertexShader:{log:z,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(_),s.deleteShader(A),p=new fr(s,x),b=ay(s,x)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,Jv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=A,this}var _y=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new du(t),e.set(t,i)),i}},du=class{constructor(t){this.id=_y++,this.code=t,this.usedTimes=0}};function vy(n){return n===Hi||n===Ma||n===Sa}function yy(n,t,e,i,s,r){let a=new qr,o=new uu,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,b,L,R,P,D){let I=R.fog,B=P.geometry,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=t.get(p.envMap||z,q),j=d[p.type],Y=i.precision;p.precision!==null&&(Y=i.getMaxPrecision(p.precision),Y!==p.precision&&Vt("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,lt=tt!==void 0?tt.length:0,bt=0;B.morphAttributes.position!==void 0&&(bt=1),B.morphAttributes.normal!==void 0&&(bt=2),B.morphAttributes.color!==void 0&&(bt=3);let Ht,Z,ct,At;if(j){let St=pi[j];Ht=St.vertexShader,Z=St.fragmentShader}else{Ht=p.vertexShader,Z=p.fragmentShader;let St=o.getVertexShaderStage(p),jt=o.getFragmentShaderStage(p);o.update(p,St,jt),ct=St.id,At=jt.id}let Ut=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Bt=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,zt=!!p.map,ee=!!p.matcap,he=!!V,et=he&&V.isPMREMTexture===!0,dt=!!p.aoMap,ot=!!p.lightMap,Et=!!p.bumpMap&&p.wireframe===!1,vt=!!p.normalMap,$t=!!p.displacementMap,Ft=!!p.emissiveMap,se=!!p.metalnessMap,oe=!!p.roughnessMap,fe=p.anisotropy>0,U=p.clearcoat>0,We=p.diffuseRoughness>0,re=p.dispersion>0,Se=p.retroreflectivity>0,ht=p.iridescence>0,Oe=p.sheen>0,kt=p.transmission>0,qt=fe&&!!p.anisotropyMap,E=U&&!!p.clearcoatMap,v=U&&!!p.clearcoatNormalMap,k=U&&!!p.clearcoatRoughnessMap,it=We&&!!p.diffuseRoughnessMap,Q=ht&&!!p.iridescenceMap,ut=ht&&!!p.iridescenceThicknessMap,gt=Oe&&!!p.sheenColorMap,J=Oe&&!!p.sheenRoughnessMap,K=!!p.specularMap,ft=!!p.specularColorMap,Rt=!!p.specularIntensityMap,C=kt&&!!p.transmissionMap,$=kt&&!!p.thicknessMap,st=!!p.gradientMap,at=!!p.alphaMap,yt=p.alphaTest>0,Mt=!!p.alphaHash,Wt=!!p.extensions,rt=Un;p.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Kt=et?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Dt={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:Ht,fragmentShader:Z,defines:p.defines,customVertexShaderID:ct,customFragmentShaderID:At,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&P.instanceColor!==null,instancingMorph:Bt&&P.morphTexture!==null,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:zt,matcap:ee,envMap:he,envMapMode:he&&V.mapping,envMapPMREM:et,envMapMaxLod:et?Kt.length-1:null,envMapSize:et?Kt[0].width:null,aoMap:dt,lightMap:ot,bumpMap:Et,normalMap:vt,displacementMap:$t,emissiveMap:Ft,normalMapObjectSpace:vt&&p.normalMapType===_f,normalMapTangentSpace:vt&&p.normalMapType===Wh,packedNormalMap:vt&&p.normalMapType===Wh&&vy(p.normalMap.format),metalnessMap:se,roughnessMap:oe,anisotropy:fe,anisotropyMap:qt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:We,diffuseRoughnessMap:it,dispersion:re,retroreflection:Se,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:ut,sheen:Oe,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:K,specularColorMap:ft,specularIntensityMap:Rt,transmission:kt,transmissionMap:C,thicknessMap:$,gradientMap:st,opaque:p.transparent===!1&&p.blending===ur&&p.alphaToCoverage===!1,alphaMap:at,alphaTest:yt,alphaHash:Mt,combine:p.combine,mapUv:zt&&f(p.map.channel),aoMapUv:dt&&f(p.aoMap.channel),lightMapUv:ot&&f(p.lightMap.channel),bumpMapUv:Et&&f(p.bumpMap.channel),normalMapUv:vt&&f(p.normalMap.channel),displacementMapUv:$t&&f(p.displacementMap.channel),emissiveMapUv:Ft&&f(p.emissiveMap.channel),metalnessMapUv:se&&f(p.metalnessMap.channel),roughnessMapUv:oe&&f(p.roughnessMap.channel),anisotropyMapUv:qt&&f(p.anisotropyMap.channel),clearcoatMapUv:E&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(p.sheenRoughnessMap.channel),specularMapUv:K&&f(p.specularMap.channel),specularColorMapUv:ft&&f(p.specularColorMap.channel),specularIntensityMapUv:Rt&&f(p.specularIntensityMap.channel),transmissionMapUv:C&&f(p.transmissionMap.channel),thicknessMapUv:$&&f(p.thicknessMap.channel),alphaMapUv:at&&f(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(vt||fe),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(zt||at),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&vt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:zt&&p.map.isVideoTexture===!0&&ce.getTransfer(p.map.colorSpace)===ge,decodeVideoTextureEmissive:Ft&&p.emissiveMap.isVideoTexture===!0&&ce.getTransfer(p.emissiveMap.colorSpace)===ge,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===an,flipSided:p.side===rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Wt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&p.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function y(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)b.push(L),b.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(m(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function m(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function w(p){let b=d[p.type],L;if(b){let R=pi[b];L=Of.clone(R.uniforms)}else L=p.uniforms;return L}function T(p,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new xy(n,b,p,s),l.push(L),h.set(b,L)),L}function _(p){if(--p.usedTimes===0){let b=l.indexOf(p);l[b]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:w,acquireProgram:T,releaseProgram:_,releaseShaderCache:A,programs:l,dispose:S}}function My(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Sy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ip(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,y,m,g){let w=n[t];return w===void 0?(w={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},n[t]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=x,w.materialVariant=a(d),w.groupOrder=y,w.renderOrder=d.renderOrder,w.z=m,w.group=g),t++,w}function c(d,f,x,y,m,g,w){w.reversedDepth===!0&&(m=-m);let T=o(d,f,x,y,m,g);x.transmission>0?i.push(T):x.transparent===!0?s.push(T):e.push(T)}function l(d,f,x,y,m,g){let w=o(d,f,x,y,m,g);x.transmission>0?i.unshift(w):x.transparent===!0?s.unshift(w):e.unshift(w)}function h(d,f){e.length>1&&e.sort(d||Sy),i.length>1&&i.sort(f||ip),s.length>1&&s.sort(f||ip)}function u(){for(let d=t,f=n.length;d<f;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function by(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new sp,n.set(i,[a])):s>=r.length?(a=new sp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function wy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Jt};break;case"SpotLight":e={position:new O,direction:new O,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Ty(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ay=0;function Ey(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ry(n){let t=new wy,e=Ty(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new xe,a=new xe;function o(l){let h=0,u=0,d=0,f=0,x=0,y=0,m=0,g=0,w=0,T=0,_=0,A=0,S=0,p=0,b=0,L=0;l.sort(Ey);for(let P=0,D=l.length;P<D;P++){let I=l[P],B=I.color,z=I.intensity,q=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Hi?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,tt=e.get(I);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[x]=tt,i.sunShadowMap[x]=V;let lt=Y.getViewportCount();for(let bt=0;bt<lt;bt++)i.sunShadowMatrix[y+bt]=Y.getMatrix(bt),i.sunShadowCascade[y+bt]=Y._cascadeData[bt];y+=lt,x++}i.sun[f]=j,f++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,tt=e.get(I);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=I.shadow.matrix,A++}i.directional[m]=j,m++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(B).multiplyScalar(z),j.distance=q,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[w]=j;let Y=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,Y.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[w]=Y.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,i.spotShadow[w]=tt,i.spotShadowMap[w]=V,p++}w++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(B).multiplyScalar(z),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=j,T++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let Y=I.shadow,tt=e.get(I);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,tt.shadowCameraNear=Y.camera.near,tt.shadowCameraFar=Y.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=j,g++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(z),j.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[_]=j,_++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==w||R.rectAreaLength!==T||R.hemiLength!==_||R.numSunShadows!==x||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=w,i.rectArea.length=T,i.point.length=g,i.hemi.length=_,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=w,R.rectAreaLength=T,R.hemiLength=_,R.numSunShadows=x,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=b,i.version=Ay++)}function c(l,h){let u=0,d=0,f=0,x=0,y=0,m=0,g=h.matrixWorldInverse;for(let w=0,T=l.length;w<T;w++){let _=l[w];if(_.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(_.isSpotLight){let A=i.spot[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),x++}else if(_.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function rp(n){let t=new Ry(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Cy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rp(n),t.set(s,[o])):r>=a.length?(o=new rp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ly=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Dy=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ap=new xe,Ta=new O,ru=new O;function Ny(n,t,e){let i=new gs,s=new pt,r=new pt,a=new we,o=new sl,c=new rl,l={},h=e.maxTextureSize,u={[Xn]:rn,[rn]:Xn,[an]:an},d=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Py,fragmentShader:Iy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ye;x.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let g=this.type;this.render=function(S,p,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Zd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(_s),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=S.length;B<z;B++){let q=S[B],V=q.shadow;if(V===void 0){Vt("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===hr){if(q.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new xn(s.x,s.y,{format:Hi,type:An,minFilter:sn,magFilter:sn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Ei(s.x,s.y,_n),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=ai,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ie,V.map.depthTexture.magFilter=Ie}else q.isPointLight?(V.map=new Ea(s.x),V.map.depthTexture=new jr(s.x,qn)):(V.map=new xn(s.x,s.y),V.map.depthTexture=new Ei(s.x,s.y,qn)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=ai,this.type===fa?(V.map.depthTexture.compareFunction=Y?qh:Xh,V.map.depthTexture.minFilter=sn,V.map.depthTexture.magFilter=sn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ie,V.map.depthTexture.magFilter=Ie);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,b);let lt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let bt=0;bt<tt;bt++){let Ht=V.getCamera(bt);if(q.isPointLight){let Z=V.camera,ct=V.matrix,At=q.distance||Z.far;At!==Z.far&&(Z.far=At,Z.updateProjectionMatrix()),Ta.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Ta),ru.copy(Z.position),ru.add(Ly[bt]),Z.up.copy(Dy[bt]),Z.lookAt(ru),Z.updateMatrixWorld(),ct.makeTranslation(-Ta.x,-Ta.y,-Ta.z),ap.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ap,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(V.map),n.clear());let Z=V.getViewport(bt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}i=V.getFrustum(bt),_(p,b,Ht,q,lt,this.type)}V.isPointLightShadow!==!0&&this.type===hr&&w(V,b),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,R,P)};function w(S,p){let b=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new xn(s.x,s.y,{format:Hi,type:An}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,b,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,b,f,y,null)}function T(S,p,b,L){let R=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?c:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=R.uuid,I=p.uuid,B=l[D];B===void 0&&(B={},l[D]=B);let z=B[I];z===void 0&&(z=R.clone(),B[I]=z,p.addEventListener("dispose",A)),R=z}if(R.visible=p.visible,R.wireframe=p.wireframe,L===hr?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=b}return R}function _(S,p,b,L,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===hr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let B=t.update(S),z=S.material;if(Array.isArray(z)){let q=B.groups;for(let V=0,j=q.length;V<j;V++){let Y=q[V],tt=z[Y.materialIndex];if(tt&&tt.visible){let lt=T(S,tt,L,P);S.onBeforeShadow(n,S,p,b,B,lt,Y),n.renderBufferDirect(b,null,B,lt,S,Y),S.onAfterShadow(n,S,p,b,B,lt,Y)}}}else if(z.visible){let q=T(S,z,L,P);S.onBeforeShadow(n,S,p,b,B,q,null),n.renderBufferDirect(b,null,B,q,S,null),S.onAfterShadow(n,S,p,b,B,q,null)}}let I=S.children;for(let B=0,z=I.length;B<z;B++)_(I[B],p,b,L,R,P)}function A(S){S.target.removeEventListener("dispose",A);for(let b in l){let L=l[b],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Uy(n,t){function e(){let C=!1,$=new we,st=null,at=new we(0,0,0,0);return{setMask:function(yt){st!==yt&&!C&&(n.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){C=yt},setClear:function(yt,Mt,Wt,rt,Kt){Kt===!0&&(yt*=rt,Mt*=rt,Wt*=rt),$.set(yt,Mt,Wt,rt),at.equals($)===!1&&(n.clearColor(yt,Mt,Wt,rt),at.copy($))},reset:function(){C=!1,st=null,at.set(-1,0,0,0)}}}function i(){let C=!1,$=!1,st=null,at=null,yt=null;return{setReversed:function(Mt){if($!==Mt){let Wt=t.get("EXT_clip_control");Mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),$=Mt;let rt=yt;yt=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(Mt){Mt?mt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(Mt){st!==Mt&&!C&&(n.depthMask(Mt),st=Mt)},setFunc:function(Mt){if($&&(Mt=Cf[Mt]),at!==Mt){switch(Mt){case Fo:n.depthFunc(n.NEVER);break;case Oo:n.depthFunc(n.ALWAYS);break;case Bo:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case zo:n.depthFunc(n.EQUAL);break;case ko:n.depthFunc(n.GEQUAL);break;case Go:n.depthFunc(n.GREATER);break;case Vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=Mt}},setLocked:function(Mt){C=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,$&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){C=!1,st=null,at=null,yt=null,$=!1}}}function s(){let C=!1,$=null,st=null,at=null,yt=null,Mt=null,Wt=null,rt=null,Kt=null;return{setTest:function(Dt){C||(Dt?mt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(Dt){$!==Dt&&!C&&(n.stencilMask(Dt),$=Dt)},setFunc:function(Dt,St,jt){(st!==Dt||at!==St||yt!==jt)&&(n.stencilFunc(Dt,St,jt),st=Dt,at=St,yt=jt)},setOp:function(Dt,St,jt){(Mt!==Dt||Wt!==St||rt!==jt)&&(n.stencilOp(Dt,St,jt),Mt=Dt,Wt=St,rt=jt)},setLocked:function(Dt){C=Dt},setClear:function(Dt){Kt!==Dt&&(n.clearStencil(Dt),Kt=Dt)},reset:function(){C=!1,$=null,st=null,at=null,yt=null,Mt=null,Wt=null,rt=null,Kt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],y=null,m=!1,g=null,w=null,T=null,_=null,A=null,S=null,p=null,b=new Jt(0,0,0),L=0,R=!1,P=null,D=null,I=null,B=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=j>=2);let tt=null,lt={},bt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),Z=new we().fromArray(bt),ct=new we().fromArray(Ht);function At(C,$,st,at){let yt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(C,Mt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<st;Wt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D($+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return Mt}let Ut={};Ut[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc($s),vt(!1),$t(bh),mt(n.CULL_FACE),ot(_s);function mt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Bt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Re(C,$){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[C]===$?!1:(n.bindFramebuffer(C,$),d[C]=$,!0)}function zt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function ee(C,$){let st=x,at=!1;if(C){st=f.get($),st===void 0&&(st=[],f.set($,st));let yt=C.textures;if(st.length!==yt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Wt=yt.length;Mt<Wt;Mt++)st[Mt]=n.COLOR_ATTACHMENT0+Mt;st.length=yt.length,at=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,at=!0);at&&n.drawBuffers(st)}function he(C){return y!==C?(n.useProgram(C),y=C,!0):!1}let et={[vs]:n.FUNC_ADD,[Jd]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};et[jd]=n.MIN,et[Qd]=n.MAX;let dt={[tf]:n.ZERO,[ef]:n.ONE,[nf]:n.SRC_COLOR,[Ah]:n.SRC_ALPHA,[cf]:n.SRC_ALPHA_SATURATE,[of]:n.DST_COLOR,[rf]:n.DST_ALPHA,[sf]:n.ONE_MINUS_SRC_COLOR,[Eh]:n.ONE_MINUS_SRC_ALPHA,[lf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[hf]:n.CONSTANT_COLOR,[uf]:n.ONE_MINUS_CONSTANT_COLOR,[df]:n.CONSTANT_ALPHA,[ff]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(C,$,st,at,yt,Mt,Wt,rt,Kt,Dt){if(C===_s){m===!0&&(Bt(n.BLEND),m=!1);return}if(m===!1&&(mt(n.BLEND),m=!0),C!==$d){if(C!==g||Dt!==R){if((w!==vs||A!==vs)&&(n.blendEquation(n.FUNC_ADD),w=vs,A=vs),Dt)switch(C){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",C);break}else switch(C){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",C);break}T=null,_=null,S=null,p=null,b.set(0,0,0),L=0,g=C,R=Dt}return}yt=yt||$,Mt=Mt||st,Wt=Wt||at,($!==w||yt!==A)&&(n.blendEquationSeparate(et[$],et[yt]),w=$,A=yt),(st!==T||at!==_||Mt!==S||Wt!==p)&&(n.blendFuncSeparate(dt[st],dt[at],dt[Mt],dt[Wt]),T=st,_=at,S=Mt,p=Wt),(rt.equals(b)===!1||Kt!==L)&&(n.blendColor(rt.r,rt.g,rt.b,Kt),b.copy(rt),L=Kt),g=C,R=!1}function Et(C,$){C.side===an?Bt(n.CULL_FACE):mt(n.CULL_FACE);let st=C.side===rn;$&&(st=!st),vt(st),C.blending===ur&&C.transparent===!1?ot(_s):ot(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let at=C.stencilWrite;o.setTest(at),at&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),se(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(C){P!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),P=C)}function $t(C){C!==qd?(mt(n.CULL_FACE),C!==D&&(C===bh?n.cullFace(n.BACK):C===Yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),D=C}function Ft(C){C!==I&&(V&&n.lineWidth(C),I=C)}function se(C,$,st){C?(mt(n.POLYGON_OFFSET_FILL),(B!==$||z!==st)&&(B=$,z=st,a.getReversed()&&($=-$,st=-st),n.polygonOffset($,st))):Bt(n.POLYGON_OFFSET_FILL)}function oe(C){C?mt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function fe(C){C===void 0&&(C=n.TEXTURE0+q-1),tt!==C&&(n.activeTexture(C),tt=C)}function U(C,$,st){st===void 0&&(tt===null?st=n.TEXTURE0+q-1:st=tt);let at=lt[st];at===void 0&&(at={type:void 0,texture:void 0},lt[st]=at),(at.type!==C||at.texture!==$)&&(tt!==st&&(n.activeTexture(st),tt=st),n.bindTexture(C,$||Ut[C]),at.type=C,at.texture=$)}function We(){let C=lt[tt];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function ht(){try{n.texSubImage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function Oe(){try{n.texSubImage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function E(){try{n.texStorage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function v(){try{n.texStorage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function k(){try{n.texImage2D(...arguments)}catch(C){Gt("WebGLState:",C)}}function it(){try{n.texImage3D(...arguments)}catch(C){Gt("WebGLState:",C)}}function Q(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function ut(C,$){u[C]!==$&&(n.pixelStorei(C,$),u[C]=$)}function gt(C){Z.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function J(C){ct.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ct.copy(C))}function K(C,$){let st=l.get($);st===void 0&&(st=new WeakMap,l.set($,st));let at=st.get(C);at===void 0&&(at=n.getUniformBlockIndex($,C.name),n.uniformBlockBinding($,at,at),st.set(C,at))}function ft(C,$,st){let yt=l.get($).get(C);c[yt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,st),c[yt]=st)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,lt={},d={},c={},f=new WeakMap,x=[],y=null,m=!1,g=null,w=null,T=null,_=null,A=null,S=null,p=null,b=new Jt(0,0,0),L=0,R=!1,P=null,D=null,I=null,B=null,z=null,Z.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Bt,bindFramebuffer:Re,getBoundFramebuffer:zt,drawBuffers:ee,useProgram:he,setBlending:ot,setMaterial:Et,setFlipSided:vt,setCullFace:$t,setLineWidth:Ft,setPolygonOffset:se,setScissorTest:oe,activeTexture:fe,bindTexture:U,unbindTexture:We,compressedTexImage2D:re,compressedTexImage3D:Se,texImage2D:k,texImage3D:it,pixelStorei:ut,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:ft,texStorage2D:E,texStorage3D:v,texSubImage2D:ht,texSubImage3D:Oe,compressedTexSubImage2D:kt,compressedTexSubImage3D:qt,scissor:gt,viewport:J,reset:Rt}}function Fy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,y=new FinalizationRegistry(E=>x.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):Js("canvas")}function w(E,v,k){let it=1,Q=qt(E);if((Q.width>k||Q.height>k)&&(it=k/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ut=Math.floor(it*Q.width),gt=Math.floor(it*Q.height);d===void 0&&(d=g(ut,gt));let J=v?g(ut,gt):d;return J.width=ut,J.height=gt,J.getContext("2d").drawImage(E,0,0,ut,gt),Vt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ut+"x"+gt+")."),J}else return"data"in E&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function T(E){return E.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function _(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,v,k,it,Q,ut=!1){if(E!==null){if(n[E]!==void 0)return n[E];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let gt;it&&(gt=t.get("EXT_texture_norm16"),gt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8),k===n.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),k===n.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),v===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8),k===n.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),k===n.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),k===n.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),v===n.RGBA){let K=ut?Hr:ce.getTransfer(Q);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=K===ge?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),k===n.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(E,v){let k;return E?v===null||v===qn||v===ys?k=n.DEPTH24_STENCIL8:v===_n?k=n.DEPTH32F_STENCIL8:v===dr&&(k=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===qn||v===ys?k=n.DEPTH_COMPONENT24:v===_n?k=n.DEPTH_COMPONENT32F:v===dr&&(k=n.DEPTH_COMPONENT16),k}function b(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ie&&E.minFilter!==sn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function L(E){let v=new WeakRef(E);i.get(E).__ref=v,x.add(v),y.register(E,v,v)}function R(E){let v=i.get(E).__ref;v!==void 0&&(x.delete(v),y.unregister(v))}function P(E){I(E.target)}function D(E){B(E.target)}function I(E){E.removeEventListener("dispose",P),R(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function B(E){E.removeEventListener("dispose",D),R(E),j(E)}function z(){for(let E of x){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):I(v))}x.clear(),u.clear()}function q(E){let v=i.get(E);if(v.__webglInit===void 0)return;let k=E.source,it=f.get(k);if(it){let Q=it[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(E),Object.keys(it).length===0&&f.delete(k)}i.remove(E)}function V(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let k=E.source,it=f.get(k);delete it[v.__cacheKey],a.memory.textures--}function j(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&I(k),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let ut=0;ut<v.__webglFramebuffer[Q].length;ut++)n.deleteFramebuffer(v.__webglFramebuffer[Q][ut]);else n.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)n.deleteFramebuffer(v.__webglFramebuffer[Q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let it=E.textures;for(let Q=0,ut=it.length;Q<ut;Q++){let gt=i.get(it[Q]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(E)}let Y=0;function tt(){Y=0}function lt(){return Y}function bt(E){Y=E}function Ht(){let E=Y;return E>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function Z(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ct(E,v){let k=i.get(E);if(E.isVideoTexture&&Oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let it=E.image;if(it===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(k,E,v);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function At(E,v){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ot(k,E,v);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function Ut(E,v){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ot(k,E,v);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function mt(E,v){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Et(k,E,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}let Bt={[hs]:n.REPEAT,[In]:n.CLAMP_TO_EDGE,[Ho]:n.MIRRORED_REPEAT},Re={[Ie]:n.NEAREST,[xl]:n.NEAREST_MIPMAP_NEAREST,[Oh]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[gf]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},zt={[yf]:n.NEVER,[Yh]:n.ALWAYS,[Mf]:n.LESS,[Xh]:n.LEQUAL,[Sf]:n.EQUAL,[qh]:n.GEQUAL,[bf]:n.GREATER,[wf]:n.NOTEQUAL};function ee(E,v){let k=v.magFilter,it=v.minFilter;if(v.type===_n&&v.format!==ai&&v.format!==di&&t.has("OES_texture_float_linear")===!1&&((k!==Ie||it!==Ie&&it!==xl)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ie,it=it!==Ie&&it!==sn&&v.mipmaps.length>0?xl:Ie),n.texParameteri(E,n.TEXTURE_WRAP_S,Bt[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Bt[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Bt[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Re[k]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Re[it]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,zt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ie||v.minFilter!==Oh&&v.minFilter!==ui||v.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function he(E,v){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",P),L(v));let it=v.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let ut=Z(v);if(ut!==E.__cacheKey){Q[ut]===void 0&&(Q[ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ut].usedTimes++;let gt=Q[E.__cacheKey];gt!==void 0&&(Q[E.__cacheKey].usedTimes--,gt.usedTimes===0&&V(v)),E.__cacheKey=ut,E.__webglTexture=Q[ut].texture}return k}function et(E,v,k){return Math.floor(Math.floor(E/k)/v)}function dt(E,v,k,it){let ut=E.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,it,v.data);else{ut.sort((Rt,C)=>Rt.start-C.start);let gt=0;for(let Rt=1;Rt<ut.length;Rt++){let C=ut[gt],$=ut[Rt],st=C.start+C.count,at=et($.start,v.width,4),yt=et(C.start,v.width,4);$.start<=st+1&&at===yt&&et($.start+$.count-1,v.width,4)===at?C.count=Math.max(C.count,$.start+$.count-C.start):(++gt,ut[gt]=$)}ut.length=gt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Rt=0,C=ut.length;Rt<C;Rt++){let $=ut[Rt],st=Math.floor($.start/4),at=Math.ceil($.count/4),yt=st%v.width,Mt=Math.floor(st/v.width),Wt=at,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,yt,Mt,Wt,rt,k,it,v.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function ot(E,v,k){let it=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(it=n.TEXTURE_3D);let Q=he(E,v),ut=v.source;e.bindTexture(it,E.__webglTexture,n.TEXTURE0+k);let gt=i.get(ut);if(ut.version!==gt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let rt=ce.getPrimaries(ce.workingColorSpace),Kt=v.colorSpace===Yn?null:ce.getPrimaries(v.colorSpace),Dt=v.colorSpace===Yn||rt===Kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let K=w(v.image,!1,s.maxTextureSize);K=kt(v,K);let ft=r.convert(v.format,v.colorSpace),Rt=r.convert(v.type),C=S(v.internalFormat,ft,Rt,v.normalized,v.colorSpace,v.isVideoTexture);ee(it,v);let $,st=v.mipmaps,at=v.isVideoTexture!==!0,yt=gt.__version===void 0||Q===!0,Mt=ut.dataReady,Wt=b(v,K);if(v.isDepthTexture)C=p(v.format===di,v.type),yt&&(at?e.texStorage2D(n.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,ft,Rt,null));else if(v.isDataTexture)if(st.length>0){at&&yt&&e.texStorage2D(n.TEXTURE_2D,Wt,C,st[0].width,st[0].height);for(let rt=0,Kt=st.length;rt<Kt;rt++)$=st[rt],at?Mt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,$.width,$.height,ft,Rt,$.data):e.texImage2D(n.TEXTURE_2D,rt,C,$.width,$.height,0,ft,Rt,$.data);v.generateMipmaps=!1}else at?(yt&&e.texStorage2D(n.TEXTURE_2D,Wt,C,K.width,K.height),Mt&&dt(v,K,ft,Rt)):e.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,ft,Rt,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){at&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,C,st[0].width,st[0].height,K.depth);for(let rt=0,Kt=st.length;rt<Kt;rt++)if($=st[rt],v.format!==En)if(ft!==null)if(at){if(Mt)if(v.layerUpdates.size>0){let Dt=iu($.width,$.height,v.format,v.type);for(let St of v.layerUpdates){let jt=$.data.subarray(St*Dt/$.data.BYTES_PER_ELEMENT,(St+1)*Dt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,St,$.width,$.height,1,ft,jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,K.depth,ft,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,C,$.width,$.height,K.depth,0,$.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,K.depth,ft,Rt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,C,$.width,$.height,K.depth,0,ft,Rt,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{at&&yt&&e.texStorage2D(n.TEXTURE_2D,Wt,C,st[0].width,st[0].height);for(let rt=0,Kt=st.length;rt<Kt;rt++)$=st[rt],v.format!==En?ft!==null?at?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,$.width,$.height,ft,$.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,C,$.width,$.height,0,$.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Mt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,$.width,$.height,ft,Rt,$.data):e.texImage2D(n.TEXTURE_2D,rt,C,$.width,$.height,0,ft,Rt,$.data)}else if(v.isDataArrayTexture)if(at){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,C,K.width,K.height,K.depth),Mt)if(v.layerUpdates.size>0){let rt=iu(K.width,K.height,v.format,v.type);for(let Kt of v.layerUpdates){let Dt=K.data.subarray(Kt*rt/K.data.BYTES_PER_ELEMENT,(Kt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Kt,K.width,K.height,1,ft,Rt,Dt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,Rt,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,ft,Rt,K.data);else if(v.isData3DTexture)at?(yt&&e.texStorage3D(n.TEXTURE_3D,Wt,C,K.width,K.height,K.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,Rt,K.data)):e.texImage3D(n.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,ft,Rt,K.data);else if(v.isFramebufferTexture){if(yt)if(at)e.texStorage2D(n.TEXTURE_2D,Wt,C,K.width,K.height);else{let rt=K.width,Kt=K.height;for(let Dt=0;Dt<Wt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,C,rt,Kt,0,ft,Rt,null),rt>>=1,Kt>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),u.add(v),rt.onpaint=jt=>{let Xe=jt.changedElements;for(let Bn of u)Xe.includes(Bn.image)&&(Bn.needsUpdate=!0)},rt.requestPaint();return}let Kt;try{Kt=rt.getElementImageDefaultSize(K)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;rt.requestPaint();return}let Dt=Math.ceil(Kt.width),St=Math.ceil(Kt.height);if(Dt===0||St===0)return;(yt||E.__width!==Dt||E.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Dt,St,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Dt,E.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Dt,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(at&&yt){let rt=qt(st[0]);e.texStorage2D(n.TEXTURE_2D,Wt,C,rt.width,rt.height)}for(let rt=0,Kt=st.length;rt<Kt;rt++)$=st[rt],at?Mt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ft,Rt,$):e.texImage2D(n.TEXTURE_2D,rt,C,ft,Rt,$);v.generateMipmaps=!1}else if(at){if(yt){let rt=qt(K);e.texStorage2D(n.TEXTURE_2D,Wt,C,rt.width,rt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Rt,K)}else e.texImage2D(n.TEXTURE_2D,0,C,ft,Rt,K);T(v)&&v.mipmapsAutoUpdate===!0&&_(it),gt.__version=ut.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Et(E,v,k){if(v.image.length!==6)return;let it=he(E,v),Q=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let ut=i.get(Q);if(Q.version!==ut.__version||it===!0){e.activeTexture(n.TEXTURE0+k);let gt=ce.getPrimaries(ce.workingColorSpace),J=v.colorSpace===Yn?null:ce.getPrimaries(v.colorSpace),K=v.colorSpace===Yn||gt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=v.isCompressedTexture||v.image[0].isCompressedTexture,Rt=v.image[0]&&v.image[0].isDataTexture,C=[];for(let St=0;St<6;St++)!ft&&!Rt?C[St]=w(v.image[St],!0,s.maxCubemapSize):C[St]=Rt?v.image[St].image:v.image[St],C[St]=kt(v,C[St]);let $=C[0],st=r.convert(v.format,v.colorSpace),at=r.convert(v.type),yt=S(v.internalFormat,st,at,v.normalized,v.colorSpace),Mt=v.isVideoTexture!==!0,Wt=ut.__version===void 0||it===!0,rt=Q.dataReady,Kt=b(v,$);ee(n.TEXTURE_CUBE_MAP,v);let Dt;if(v.isDepthTexture){if(yt=p(v.format===di,v.type),Wt)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,$.width,$.height,0,st,at,null)}else if(ft){Mt&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,yt,$.width,$.height);for(let St=0;St<6;St++){Dt=C[St].mipmaps;for(let jt=0;jt<Dt.length;jt++){let Xe=Dt[jt];v.format!==En?st!==null?Mt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,Xe.width,Xe.height,st,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,yt,Xe.width,Xe.height,0,Xe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,Xe.width,Xe.height,st,at,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,yt,Xe.width,Xe.height,0,st,at,Xe.data)}}}else{if(Dt=v.mipmaps,Mt&&Wt){Dt.length>0&&Kt++;let St=qt(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Rt){Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,C[St].width,C[St].height,st,at,C[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,C[St].width,C[St].height,0,st,at,C[St].data);for(let jt=0;jt<Dt.length;jt++){let Bn=Dt[jt].image[St].image;Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,Bn.width,Bn.height,st,at,Bn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,yt,Bn.width,Bn.height,0,st,at,Bn.data)}}else{Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,st,at,C[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,st,at,C[St]);for(let jt=0;jt<Dt.length;jt++){let Xe=Dt[jt];Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,st,at,Xe.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,yt,st,at,Xe.image[St])}}}T(v)&&v.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ut.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function vt(E,v,k,it,Q,ut){let gt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),K=S(k.internalFormat,gt,J,k.normalized,k.colorSpace),ft=i.get(v),Rt=i.get(k);if(Rt.__renderTarget=v,!ft.__hasExternalTextures){let C=Math.max(1,v.width>>ut),$=Math.max(1,v.height>>ut);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ut,K,C,$,v.depth,0,gt,J,null):e.texImage2D(Q,ut,K,C,$,0,gt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),ht(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,Q,Rt.__webglTexture,0,Se(v)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,Q,Rt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(E,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let it=v.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ut=p(v.stencilBuffer,Q),gt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(v),ut,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(v),ut,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ut,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,E)}else{let it=v.textures;for(let Q=0;Q<it.length;Q++){let ut=it[Q],gt=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),K=S(ut.internalFormat,gt,J,ut.normalized,ut.colorSpace);ht(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(v),K,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(v),K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(E,v,k){let it=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(v.depthTexture);Q.__renderTarget=v;let ut=it?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||ut.width!==v.width||ut.height!==v.height)&&(ut.width=v.width,ut.height=v.height,v.depthTexture.needsUpdate=!0),it?mt(v.depthTexture,0):ct(v.depthTexture,0);let gt=Q.__webglTexture,J=Se(v),K=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ft=v.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ai)ht(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,K,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ft,K,gt,0);else if(v.depthTexture.format===di)ht(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,K,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ft,K,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(E){let v=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),it){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=it}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Ft(v.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?Ft(v.__webglFramebuffer[0],E,0):Ft(v.__webglFramebuffer,E,0);else if(k){v.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[it]),v.__webglDepthbuffer[it]===void 0)v.__webglDepthbuffer[it]=n.createRenderbuffer(),$t(v.__webglDepthbuffer[it],E,!1);else{let Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=v.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ut)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),$t(v.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(E,v,k){let it=i.get(E);v!==void 0&&vt(it.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&se(E)}function fe(E){let v=E.texture,k=i.get(E),it=i.get(v);E.addEventListener("dispose",D),L(E);let Q=E.textures,ut=E.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=v.version,a.memory.textures++),ut){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let K=0;K<v.mipmaps.length;K++)k.__webglFramebuffer[J][K]=n.createFramebuffer()}else k.__webglFramebuffer[J]=n.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)k.__webglFramebuffer[J]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(gt)for(let J=0,K=Q.length;J<K;J++){let ft=i.get(Q[J]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ht(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];k.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ft=r.convert(K.format,K.colorSpace),Rt=r.convert(K.type),C=S(K.internalFormat,ft,Rt,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),$=Se(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,C,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,k.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),ee(n.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)vt(k.__webglFramebuffer[J][K],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else vt(k.__webglFramebuffer[J],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(v)?_(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let J=0,K=Q.length;J<K;J++){let ft=Q[J],Rt=i.get(ft),C=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,Rt.__webglTexture),ee(C,ft),vt(k.__webglFramebuffer,E,ft,n.COLOR_ATTACHMENT0+J,C,0),T(ft)&&_(C)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),ee(J,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)vt(k.__webglFramebuffer[K],E,v,n.COLOR_ATTACHMENT0,J,K);else vt(k.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,J,0);T(v)?_(J):v.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&se(E)}function U(E){let v=E.textures;for(let k=0,it=v.length;k<it;k++){let Q=v[k];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let ut=A(E),gt=i.get(Q).__webglTexture;e.bindTexture(ut,gt),_(ut),e.unbindTexture()}}}let We=[];function re(E){if(E.samples>0){if(ht(E)===!1){let v=E.textures,k=E.width,it=E.height,Q=n.COLOR_BUFFER_BIT,ut=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(E),J=v.length>1;if(J)for(let ft=0;ft<v.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ft=0;ft<v.length;ft++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let Rt=i.get(v[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,k,it,0,0,k,it,Q,n.NEAREST),c===!0&&(We.length=0,We.push(n.COLOR_ATTACHMENT0+ft),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&We.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ft=0;ft<v.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let Rt=i.get(v[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Se(E){return Math.min(s.maxSamples,E.samples)}function ht(E){let v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Oe(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function kt(E,v){let k=E.colorSpace,it=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==us&&k!==Yn&&(ce.getTransfer(k)===ge?(it!==En||Q!==Tn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",k)),v}function qt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Ht,this.resetTextureUnits=tt,this.getTextureUnits=lt,this.setTextureUnits=bt,this.setTexture2D=ct,this.setTexture2DArray=At,this.setTexture3D=Ut,this.setTextureCube=mt,this.rebindTextures=oe,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ht,this.dispose=z}function Oy(n,t){function e(i,s=Yn){let r,a=ce.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bh)return n.BYTE;if(i===zh)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===_l)return n.INT;if(i===qn)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===An)return n.HALF_FLOAT;if(i===Vh)return n.ALPHA;if(i===Hh)return n.RGB;if(i===En)return n.RGBA;if(i===ai)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===Ml)return n.RED;if(i===Sl)return n.RED_INTEGER;if(i===Hi)return n.RG;if(i===bl)return n.RG_INTEGER;if(i===wl)return n.RGBA_INTEGER;if(i===xa||i===_a||i===va||i===ya)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===Al||i===El||i===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Ma||i===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cl||i===Pl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ll)return r.COMPRESSED_R11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Gl||i===Vl||i===Hl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$l||i===Jl||i===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$l)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jl||i===Ql||i===Sa||i===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ge({vertexShader:By,fragmentShader:zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends oi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,y=typeof XRWebGLBinding<"u",m=new fu,g={},w=e.getContextAttributes(),T=null,_=null,A=[],S=[],p=new pt,b=null,L=null,R=new gn;R.viewport=new we;let P=new gn;P.viewport=new we;let D=[R,P],I=new gl,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=A[Z];return ct===void 0&&(ct=new tr,A[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=A[Z];return ct===void 0&&(ct=new tr,A[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=A[Z];return ct===void 0&&(ct=new tr,A[Z]=ct),ct.getHandSpace()};function q(Z){let ct=S.indexOf(Z.inputSource);if(ct===-1)return;let At=A[ct];At!==void 0&&(At.update(Z.inputSource,Z.frame,l||a),At.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<A.length;Z++){let ct=S[Z];ct!==null&&(S[Z]=null,A[Z].disconnect(ct))}B=null,z=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,_=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ut=null,mt=null;w.depth&&(mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=w.stencil?di:ai,Ut=w.stencil?ys:qn);let Bt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new xn(d.textureWidth,d.textureHeight,{format:En,type:Tn,depthTexture:new Ei(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new xn(f.framebufferWidth,f.framebufferHeight,{format:En,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let ct=0;ct<Z.removed.length;ct++){let At=Z.removed[ct],Ut=S.indexOf(At);Ut>=0&&(S[Ut]=null,A[Ut].disconnect(At))}for(let ct=0;ct<Z.added.length;ct++){let At=Z.added[ct],Ut=S.indexOf(At);if(Ut===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=S.length){S.push(At),Ut=Bt;break}else if(S[Bt]===null){S[Bt]=At,Ut=Bt;break}if(Ut===-1)break}let mt=A[Ut];mt&&mt.connect(At)}}function Y(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ct=Z.near,At=Z.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(At=m.depthFar)),I.near=P.near=R.near=ct,I.far=P.far=R.far=At,(B!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,z=I.far),I.layers.mask=Z.layers.mask|6,R.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Ut=Z.parent,mt=I.cameras;Y(I,Ut);for(let Bt=0;Bt<mt.length;Bt++)Y(mt[Bt],Ut);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,I,Ut)};function tt(Z,ct,At){At===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(At.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=js*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let lt=null;function bt(Z,ct){if(h=ct.getViewerPose(l||a),x=ct,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ut=!1;At.length!==I.cameras.length&&(I.cameras.length=0,Ut=!0);for(let zt=0;zt<At.length;zt++){let ee=At[zt],he=null;if(f!==null)he=f.getViewport(ee);else{let dt=u.getViewSubImage(d,ee);he=dt.viewport,zt===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let et=D[zt];et===void 0&&(et=new gn,et.layers.enable(zt),et.viewport=new we,D[zt]=et),et.matrix.fromArray(ee.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ee.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(he.x,he.y,he.width,he.height),zt===0&&(I.matrix.copy(et.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ut===!0&&I.cameras.push(et)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let zt=u.getDepthInformation(At[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let zt=0;zt<At.length;zt++){let ee=At[zt].camera;if(ee){let he=g[ee];he||(he=new Qr,g[ee]=he);let et=u.getCameraImage(ee);he.sourceTexture=et}}}}for(let At=0;At<A.length;At++){let Ut=S[At],mt=A[At];Ut!==null&&mt!==void 0&&mt.update(Ut,ct,l||a)}lt&&lt(Z,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),x=null}let Ht=new op;Ht.setAnimationLoop(bt),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}},ky=new xe,xp=new Zt;xp.set(-1,0,0,0,1,0,0,0,1);function Gy(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,tu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,T,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,w,T):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),T=w.envMap,_=w.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(ky.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,w,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vy(n,t,e,i){let s={},r={};function a(w,T){let _=T.program;i.uniformBlockBinding(w,_,s[w.id])}function o(w,T){let _=s[w.id];_===void 0&&(x(w),_=c(w),s[w.id]=_,w.addEventListener("dispose",m));let A=T.program;i.updateUBOMapping(w,A);let S=t.render.frame;r[w.id]!==S&&(l(w),r[w.id]=S)}function c(w){let T=n.createBuffer(),_=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,_,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(w){let T=s[w.id],_=w.uniforms,A=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let S=0,p=_.length;S<p;S++){let b=_[S];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)h(b[L],S,L,A);else h(b,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(w,T,_,A){if(d(w,T,_,A)===!0){let S=w.__offset,p=w.value;if(Array.isArray(p)){let b=0;for(let L=0;L<p.length;L++){let R=p[L],P=y(R,!0);u(R,w.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,w.__data)}}function u(w,T,_){typeof w=="number"||typeof w=="boolean"?T[_]=w:w.isMatrix3?(T[_]=w.elements[0],T[_+1]=w.elements[1],T[_+2]=w.elements[2],T[_+3]=0,T[_+4]=w.elements[3],T[_+5]=w.elements[4],T[_+6]=w.elements[5],T[_+7]=0,T[_+8]=w.elements[6],T[_+9]=w.elements[7],T[_+10]=w.elements[8],T[_+11]=0):ArrayBuffer.isView(w)?T.set(w.subarray(0,T.length-_),_):w.toArray(T,_)}function d(w,T,_,A){let S=w.value,p=T+"_"+_;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);let b=A[p],L=!1;for(let R=0;R<S.length;R++)f(S[R],b,R)===!0&&(L=!0);return L}return f(S,A,p)}function f(w,T,_){if(T[_]===void 0)return typeof w=="number"||typeof w=="boolean"?T[_]=w:ArrayBuffer.isView(w)?T[_]=w.slice():T[_]=w.clone(),!0;{let A=T[_];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[_]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(A.equals(w)===!1)return A.copy(w),!0}}return!1}function x(w){let T=w.uniforms,_=0,A=16;for(let p=0,b=T.length;p<b;p++){let L=Array.isArray(T[p])?T[p]:[T[p]];for(let R=0,P=L.length;R<P;R++){let D=L[R],I=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(T[p])||Array.isArray(D.value),z=_;for(let V=0,j=I.length;V<j;V++){let Y=I[V],tt=y(Y,B),lt=_%A,bt=lt%tt.boundary,Ht=lt+bt;_+=bt,Ht!==0&&A-Ht<tt.storage&&(_+=A-Ht),V===0&&(z=_),_+=tt.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((_-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let S=_%A;return S>0&&(_+=A-S),w.__size=_,w.__cache={},this}function y(w,T){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=16,_.storage=48):w.isMatrix4?(_.boundary=16,_.storage=64):w.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(_.boundary=16,_.storage=w.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",w),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(w){let T=w.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:g}}var Hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function Wy(){return fi===null&&(fi=new fs(Hy,16,16,Hi,An),fi.name="DFG_LUT",fi.minFilter=sn,fi.magFilter=sn,fi.wrapS=In,fi.wrapT=In,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var ac=class{constructor(t={}){let{canvas:e=Af(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let y=f,m=new Set([wl,bl,Sl]),g=new Set([Tn,qn,dr,ys,vl,yl]),w=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,p=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,D=null,I=null,B=null,z=null;this._outputColorSpace=en;let q=0,V=0,j=null,Y=-1,tt=null,lt=new we,bt=new we,Ht=null,Z=new Jt(0),ct=0,At=e.width,Ut=e.height,mt=1,Bt=null,Re=null,zt=new we(0,0,At,Ut),ee=new we(0,0,At,Ut),he=!1,et=new gs,dt=new Jo,ot=!1,Et=!1,vt=new xe,$t=new O,Ft=new we,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function fe(){return j===null?mt:1}let U=i;function We(M,N){return e.getContext(M,N)}let re,Se,ht,Oe,kt,qt,E,v,k,it,Q,ut,gt,J,K,ft,Rt,C,$,st,at,yt,Mt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let N="webgl2";if(U=We(N,M),U===null)throw We(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(M){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Gt("WebGLRenderer: "+M.message),M}function Wt(){re=new ev(U),re.init(),at=new Oy(U,re),Se=new W_(U,re,t,at),ht=new Uy(U,re),Se.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),I=U.createFramebuffer(),B=U.createFramebuffer(),z=U.createFramebuffer(),Oe=new sv(U),kt=new My,qt=new Fy(U,re,ht,kt,Se,at,Oe),E=new tv(R),v=new i0(U),yt=new V_(U,v),k=new nv(U,v,Oe,yt),it=new av(U,k,v,yt,Oe),C=new rv(U,Se,qt),K=new X_(kt),Q=new yy(R,E,re,Se,yt,K),ut=new Gy(R,kt),gt=new by,J=new Cy(re),Rt=new G_(R,E,ht,it,x,c),ft=new Ny(R,it,Se),Mt=new Vy(U,Oe,Se,ht),$=new H_(U,re,Oe),st=new iv(U,re,Oe),Oe.programs=Q.programs,R.capabilities=Se,R.extensions=re,R.properties=kt,R.renderLists=gt,R.shadowMap=ft,R.state=ht,R.info=Oe}y!==Tn&&(L=new lv(y,e.width,e.height,o,s,r));let rt=new pu(R,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(M){M===void 0||M===mt||(mt=M,this.setSize(At,Ut,!1))},this.getSize=function(M){return M.set(At,Ut)},this.setSize=function(M,N,X=!0){if(rt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=M,Ut=N,e.width=Math.floor(M*mt),e.height=Math.floor(N*mt),X===!0&&(e.style.width=M+"px",e.style.height=N+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(At*mt,Ut*mt).floor()},this.setDrawingBufferSize=function(M,N,X){At=M,Ut=N,mt=X,e.width=Math.floor(M*X),e.height=Math.floor(N*X),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(y===Tn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(lt)},this.getViewport=function(M){return M.copy(zt)},this.setViewport=function(M,N,X,G){M.isVector4?zt.set(M.x,M.y,M.z,M.w):zt.set(M,N,X,G),ht.viewport(lt.copy(zt).multiplyScalar(fe()).round())},this.getScissor=function(M){return M.copy(ee)},this.setScissor=function(M,N,X,G){M.isVector4?ee.set(M.x,M.y,M.z,M.w):ee.set(M,N,X,G),ht.scissor(bt.copy(ee).multiplyScalar(fe()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(M){ht.setScissorTest(he=M)},this.setOpaqueSort=function(M){Bt=M},this.setTransparentSort=function(M){Re=M},this.getClearColor=function(M){return M.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,X=!0){let G=0;if(M){let H=!1;if(j!==null){let xt=j.texture.format;H=m.has(xt)}if(H){let xt=j.texture.type,Ct=g.has(xt),_t=Rt.getClearColor(),Tt=Rt.getClearAlpha(),Ot=_t.r,Xt=_t.g,le=_t.b;Ct?(w[0]=Ot,w[1]=Xt,w[2]=le,w[3]=Tt,U.clearBufferuiv(U.COLOR,0,w)):(T[0]=Ot,T[1]=Xt,T[2]=le,T[3]=Tt,U.clearBufferiv(U.COLOR,0,T))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),D=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L!==null&&L.dispose(),Rt.dispose(),gt.dispose(),J.dispose(),qt.dispose(),kt.dispose(),E.dispose(),it.dispose(),k.dispose(),yt.dispose(),Mt.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",nd),rt.removeEventListener("sessionend",id),es.stop()};function Kt(M){M.preventDefault(),$h("WebGLRenderer: Context Lost."),P=!0}function Dt(){$h("WebGLRenderer: Context Restored."),P=!1;let M=Oe.autoReset,N=ft.enabled,X=ft.autoUpdate,G=ft.needsUpdate,H=ft.type;Wt(),Oe.autoReset=M,ft.enabled=N,ft.autoUpdate=X,ft.needsUpdate=G,ft.type=H}function St(M){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function jt(M){let N=M.target;N.removeEventListener("dispose",jt),Xe(N)}function Xe(M){Bn(M),kt.remove(M)}function Bn(M){let N=kt.get(M).programs;N!==void 0&&(N.forEach(function(X){Q.releaseProgram(X)}),(M.isShaderMaterial||M.isNodeMaterial)&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,X,G,H,xt){N===null&&(N=se);let Ct=H.isMesh&&H.matrixWorld.determinantAffine()<0,_t=Cm(M,N,X,G,H);ht.setMaterial(G,Ct);let Tt=X.index,Ot=1;if(G.wireframe===!0){if(Tt=k.getWireframeAttribute(X),Tt===void 0)return;Ot=2}let Xt=X.drawRange,le=X.attributes.position,Lt=Xt.start*Ot,ae=(Xt.start+Xt.count)*Ot;xt!==null&&(Lt=Math.max(Lt,xt.start*Ot),ae=Math.min(ae,(xt.start+xt.count)*Ot)),Tt!==null?(Lt=Math.max(Lt,0),ae=Math.min(ae,Tt.count)):le!=null&&(Lt=Math.max(Lt,0),ae=Math.min(ae,le.count));let Be=ae-Lt;if(Be<0||Be===1/0)return;yt.setup(H,G,_t,X,Tt);let Ae,be=$;if(Tt!==null&&(Ae=v.get(Tt),be=st,be.setIndex(Ae)),H.isMesh)G.wireframe===!0?(ht.setLineWidth(G.wireframeLinewidth*fe()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(H.isLine){let on=G.linewidth;on===void 0&&(on=1),ht.setLineWidth(on*fe()),H.isLineSegments?be.setMode(U.LINES):H.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else H.isPoints?be.setMode(U.POINTS):H.isSprite&&be.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(re.get("WEBGL_multi_draw"))be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let on=H._multiDrawStarts,Pt=H._multiDrawCounts,mn=H._multiDrawCount,pe=Tt?v.get(Tt).bytesPerElement:1,ns=kt.get(G).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)ns.setValue(U,"_gl_DrawID",ln),be.render(on[ln]/pe,Pt[ln])}else if(H.isInstancedMesh)be.renderInstances(Lt,Be,H.count);else if(X.isInstancedBufferGeometry){let on=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pt=Math.min(X.instanceCount,on);be.renderInstances(Lt,Be,Pt)}else be.render(Lt,Be)};function ed(M,N,X,G){D!==null&&M.isNodeMaterial&&D.setObject(G,M),ot===!0&&K.setState(M,X,!1),M.transparent===!0&&M.side===an&&M.forceSinglePass===!1?(M.side=rn,M.needsUpdate=!0,Pr(M,N,G),M.side=Xn,M.needsUpdate=!0,Pr(M,N,G),M.side=an):Pr(M,N,G)}this.compile=function(M,N,X=null){X===null&&(X=M),D!==null&&D.renderStart(M,N,X),S=J.get(X),S.init(N),b.push(S),X.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),M!==X&&M.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,ot=K.init(this.clippingPlanes,Et),ot===!0&&K.setGlobalState(this.clippingPlanes,N),D!==null&&ft.render(S.state.shadowsArray,X,N);let G=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xt=H.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let _t=xt[Ct];ed(_t,X,N,H),G.add(_t)}else ed(xt,X,N,H),G.add(xt)}),S=b.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(M,N,X=null){let G=this.compile(M,N,X);return new Promise(H=>{function xt(){if(G.forEach(function(Ct){let Tt=kt.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&G.delete(Ct)}),G.size===0){H(M);return}setTimeout(xt,10)}re.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Gc=null;function Em(M){Gc&&Gc(M)}function nd(){es.stop()}function id(){es.start()}let es=new op;es.setAnimationLoop(Em),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(M){Gc=M,rt.setAnimationLoop(M),M===null?es.stop():es.start()},rt.addEventListener("sessionstart",nd),rt.addEventListener("sessionend",id),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(M,N);let X=rt.enabled===!0&&rt.isPresenting===!0,G=L!==null&&(j===null||X)&&L.begin(R,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,N,j),S=J.get(M,b.length),S.init(N),S.state.textureUnits=qt.getTextureUnits(),b.push(S),vt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):et.setFromProjectionMatrix(vt,Ln,N.reversedDepth),Et=this.localClippingEnabled,ot=K.init(this.clippingPlanes,Et),A=gt.get(M,p.length),A.init(),p.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&Vc(Ct,N,-1/0,R.sortObjects)}Vc(M,N,0,R.sortObjects),A.finish(),D!==null&&D.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Bt,Re),oe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,oe&&Rt.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),ot===!0&&K.beginShadows();let H=S.state.shadowsArray;if(ft.render(H,M,N),ot===!0&&K.endShadows(),(G&&L.hasRenderPass())===!1){let Ct=A.opaque,_t=A.transmissive;if(S.setupLights(),N.isArrayCamera){let Tt=N.cameras;if(_t.length>0)for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){let le=Tt[Ot];rd(Ct,_t,M,le)}oe&&Rt.render(M);for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){let le=Tt[Ot];sd(A,M,le,le.viewport)}}else _t.length>0&&rd(Ct,_t,M,N),oe&&Rt.render(M),sd(A,M,N)}j!==null&&V===0&&(qt.updateMultisampleRenderTarget(j),qt.updateRenderTargetMipmap(j)),G&&L.end(R),M.isScene===!0&&M.onAfterRender(R,M,N),yt.resetDefaultState(),Y=-1,tt=null,b.pop(),b.length>0?(S=b[b.length-1],qt.setTextureUnits(S.state.textureUnits),ot===!0&&K.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,D!==null&&D.renderEnd()};function Vc(M,N,X,G){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Ct=N.isArrayCamera?dt:et;if(!M.frustumCulled||M.intersectsFrustum(Ct)){G&&Ft.setFromMatrixPosition(M.matrixWorld).applyMatrix4(vt);let _t=it.update(M),Tt=M.material;Tt.visible&&A.push(M,_t,Tt,X,Ft.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Ct=N.isArrayCamera?dt:et;if(!M.frustumCulled||M.intersectsFrustum(Ct)){let _t=it.update(M),Tt=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ft.copy(M.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ft.copy(_t.boundingSphere.center)),Ft.applyMatrix4(M.matrixWorld).applyMatrix4(vt)),Array.isArray(Tt)){let Ot=_t.groups;for(let Xt=0,le=Ot.length;Xt<le;Xt++){let Lt=Ot[Xt],ae=Tt[Lt.materialIndex];ae&&ae.visible&&A.push(M,_t,ae,X,Ft.z,Lt,N)}}else Tt.visible&&A.push(M,_t,Tt,X,Ft.z,null,N)}}}let xt=M.children;for(let Ct=0,_t=xt.length;Ct<_t;Ct++)Vc(xt[Ct],N,X,G)}function sd(M,N,X,G){let{opaque:H,transmissive:xt,transparent:Ct}=M;S.setupLightsView(X),ot===!0&&K.setGlobalState(R.clippingPlanes,X),G&&ht.viewport(lt.copy(G)),H.length>0&&no(H,N,X),xt.length>0&&no(xt,N,X),Ct.length>0&&no(Ct,N,X),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function rd(M,N,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Lt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new xn(1,1,{generateMipmaps:!0,type:Lt?An:Tn,minFilter:ui,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let xt=S.state.transmissionRenderTarget[G.id],Ct=G.viewport||lt;xt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Ot=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Z),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),oe&&Rt.render(X);let Xt=R.toneMapping;R.toneMapping=Un;let le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),ot===!0&&K.setGlobalState(R.clippingPlanes,G),no(M,X,G),qt.updateMultisampleRenderTarget(xt),qt.updateRenderTargetMipmap(xt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ae=0,Be=N.length;ae<Be;ae++){let Ae=N[ae],{object:be,geometry:on,material:Pt,group:mn}=Ae;if(Pt.side===an&&be.layers.test(G.layers)){let pe=Pt.side;Pt.side=rn,Pt.needsUpdate=!0,ad(be,X,G,on,Pt,mn),Pt.side=pe,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(qt.updateMultisampleRenderTarget(xt),qt.updateRenderTargetMipmap(xt))}R.setRenderTarget(_t,Tt,Ot),R.setClearColor(Z,ct),le!==void 0&&(G.viewport=le),R.toneMapping=Xt}function no(M,N,X){let G=N.isScene===!0?N.overrideMaterial:null;for(let H=0,xt=M.length;H<xt;H++){let Ct=M[H],{object:_t,geometry:Tt,group:Ot}=Ct,Xt=Ct.material;Xt.allowOverride===!0&&G!==null&&(Xt=G),_t.layers.test(X.layers)&&ad(_t,N,X,Tt,Xt,Ot)}}function ad(M,N,X,G,H,xt){D!==null&&H.isNodeMaterial&&D.setObject(M,H),M.onBeforeRender(R,N,X,G,H,xt),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(R,N,X,G,M,xt),H.transparent===!0&&H.side===an&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,R.renderBufferDirect(X,N,G,H,M,xt),H.side=Xn,H.needsUpdate=!0,R.renderBufferDirect(X,N,G,H,M,xt),H.side=an):R.renderBufferDirect(X,N,G,H,M,xt),M.onAfterRender(R,N,X,G,H,xt)}function od(M){let N=0;for(let X of M)X.texture!==null&&N++;return N}function Pr(M,N,X){N.isScene!==!0&&(N=se);let G=kt.get(M),H=S.state.lights,xt=S.state.shadowsArray,Ct=H.state.version,_t=Q.getParameters(M,H.state,xt,N,X,S.state.lightProbeGridArray),Tt=Q.getProgramCacheKey(_t),Ot=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Xt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=E.get(M.envMap||G.environment,Xt),G.envMapRotation=G.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ot===void 0&&(M.addEventListener("dispose",jt),Ot=new Map,G.programs=Ot,G.programVariants=new Map);let le=Ot.get(Tt);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===Ct)return cd(M,_t),le}else _t.uniforms=Q.getUniforms(M),D!==null&&M.isNodeMaterial&&D.build(M,X,_t),M.onBeforeCompile(_t,R),le=Q.acquireProgram(_t,Tt),Ot.set(Tt,le),G.uniforms=_t.uniforms;let Lt=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Lt.clippingPlanes=K.uniform),cd(M,_t),G.needsLights=Im(M),G.lightsStateVersion=Ct,G.needsLights&&(Lt.ambientLightColor.value=H.state.ambient,Lt.sunLights.value=H.state.sun,Lt.sunLightShadows.value=H.state.sunShadow,Lt.directionalLights.value=H.state.directional,Lt.directionalLightShadows.value=H.state.directionalShadow,Lt.spotLights.value=H.state.spot,Lt.spotLightShadows.value=H.state.spotShadow,Lt.rectAreaLights.value=H.state.rectArea,Lt.ltc_1.value=H.state.rectAreaLTC1,Lt.ltc_2.value=H.state.rectAreaLTC2,Lt.pointLights.value=H.state.point,Lt.pointLightShadows.value=H.state.pointShadow,Lt.hemisphereLights.value=H.state.hemi,Lt.sunShadowMatrix.value=H.state.sunShadowMatrix,Lt.sunShadowCascade.value=H.state.sunShadowCascade,Lt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Lt.spotLightMatrix.value=H.state.spotLightMatrix,Lt.spotLightMap.value=H.state.spotLightMap,Lt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=od(S.state.lightProbeGridArray),G.currentProgram=le,G.uniformsList=null,le}function Rm(M,N,X,G,H){let xt=kt.get(M),Ct=xt.currentProgram.id+","+G+","+H,_t=xt.programVariants.get(Ct);return _t===void 0?(_t=Pr(M,N,X),xt.programVariants.set(Ct,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=G,xt.toneMapping=H),_t}function ld(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=fr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function cd(M,N){let X=kt.get(M);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Cm(M,N,X,G,H){N.isScene!==!0&&(N=se),qt.resetTextureUnits();let xt=N.fog,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,_t=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ce.workingColorSpace,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ot=E.get(G.envMap||Ct,Tt),Xt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,le=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Lt=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,Be=!!X.morphAttributes.color,Ae=Un;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ae=R.toneMapping);let be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,on=be!==void 0?be.length:0,Pt=kt.get(G),mn=S.state.lights;if(ot===!0&&(Et===!0||M!==tt)){let Ce=M===tt&&G.id===Y;K.setState(G,M,Ce)}let pe=!1,ns=!1;G.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==mn.state.version||H.isBatchedMesh&&Pt.batching===!1||!H.isBatchedMesh&&Pt.batching===!0||H.isBatchedMesh&&Pt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Pt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Pt.instancing===!1||!H.isInstancedMesh&&Pt.instancing===!0||H.isSkinnedMesh&&Pt.skinning===!1||!H.isSkinnedMesh&&Pt.skinning===!0||H.isInstancedMesh&&Pt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pt.instancingMorph===!1&&H.morphTexture!==null||Pt.envMap!==Ot||G.fog===!0&&Pt.fog!==xt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==le||Pt.morphTargets!==Lt||Pt.morphNormals!==ae||Pt.morphColors!==Be||Pt.morphTargetsCount!==on||Pt.numLightProbeGrids!==od(S.state.lightProbeGridArray)?pe=!0:(Pt.outputColorSpace!==_t||Pt.toneMapping!==Ae)&&(ns=!0):(pe=!0,Pt.__version=G.version);let ln=Pt.currentProgram;(pe===!0||ns===!0)&&(ln=ns===!0?Rm(G,N,H,_t,Ae):Pr(G,N,H),D&&G.isNodeMaterial&&D.onUpdateProgram(G,ln,Pt));let io=!1,Di=!1,is=!1,ue=ln.getUniforms(),Qe=Pt.uniforms;if(ht.useProgram(ln.program)&&(io=!0,Di=!0,is=!0),G.id!==Y&&(Y=G.id,Di=!0),io||tt!==M){ht.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ue.setValue(U,"projectionMatrix",M.projectionMatrix),ue.setValue(U,"viewMatrix",M.matrixWorldInverse);let Ze=ue.map.cameraPosition;Ze!==void 0&&Ze.setValue(U,$t.setFromMatrixPosition(M.matrixWorld)),Se.logarithmicDepthBuffer&&ue.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ue.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,Di=!0,is=!0)}if(Pt.needsLights&&(mn.state.sunShadowMap.length>0&&ue.setValue(U,"sunShadowMap",mn.state.sunShadowMap,qt),mn.state.directionalShadowMap.length>0&&ue.setValue(U,"directionalShadowMap",mn.state.directionalShadowMap,qt),mn.state.spotShadowMap.length>0&&ue.setValue(U,"spotShadowMap",mn.state.spotShadowMap,qt),mn.state.pointShadowMap.length>0&&ue.setValue(U,"pointShadowMap",mn.state.pointShadowMap,qt)),H.isSkinnedMesh){ue.setOptional(U,H,"bindMatrix"),ue.setOptional(U,H,"bindMatrixInverse");let Ce=H.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ue.setValue(U,"boneTexture",Ce.boneTexture,qt))}H.isBatchedMesh&&(ue.setOptional(U,H,"batchingTexture"),ue.setValue(U,"batchingTexture",H._matricesTexture,qt),ue.setOptional(U,H,"batchingIdTexture"),ue.setValue(U,"batchingIdTexture",H._indirectTexture,qt),ue.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&ue.setValue(U,"batchingColorTexture",H._colorsTexture,qt));let zn=X.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&C.update(H,X,ln),(Di||Pt.receiveShadow!==H.receiveShadow)&&(Pt.receiveShadow=H.receiveShadow,ue.setValue(U,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Qe.envMapIntensity.value=N.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Wy()),Di){if(ue.setValue(U,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&Pm(Qe,is),xt&&G.fog===!0&&ut.refreshFogUniforms(Qe,xt),ut.refreshMaterialUniforms(Qe,G,mt,Ut,S.state.transmissionRenderTarget[M.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ce=_,Ze=0;for(let ni of S.state.lightProbeGridArray)ni.texture!==null&&(Ce.textures[Ze]=ni.texture,Ce.min[Ze]=ni.boundingBox.min,Ce.max[Ze]=ni.boundingBox.max,Ce.resolution[Ze]=ni.resolution,Ce.intensity[Ze]=ni.intensity,Ze++);for(let ni in Ce)Ce[ni].length=Ze;Qe.probesSH.value=Ce.textures,Qe.probesMin.value=Ce.min,Qe.probesMax.value=Ce.max,Qe.probesResolution.value=Ce.resolution,Qe.probesIntensity.value=Ce.intensity}fr.upload(U,ld(Pt),Qe,qt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(fr.upload(U,ld(Pt),Qe,qt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ue.setValue(U,"center",H.center),ue.setValue(U,"modelViewMatrix",H.modelViewMatrix),ue.setValue(U,"normalMatrix",H.normalMatrix),ue.setValue(U,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Ce=G.uniformsGroups;for(let Ze=0,ni=Ce.length;Ze<ni;Ze++){let ud=Ce[Ze];Mt.update(ud,ln),Mt.bind(ud,ln)}}return ln}function Pm(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Im(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,N,X){let G=kt.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),kt.get(M.texture).__webglTexture=N,kt.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let X=kt.get(M);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,X=0){j=M,q=N,V=X;let G=null,H=!1,xt=!1;if(M){let _t=kt.get(M);if(_t.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(U.FRAMEBUFFER,_t.__webglFramebuffer),lt.copy(M.viewport),bt.copy(M.scissor),Ht=M.scissorTest,ht.viewport(lt),ht.scissor(bt),ht.setScissorTest(Ht),Y=-1;return}else if(_t.__webglFramebuffer===void 0)qt.setupRenderTarget(M);else if(_t.__hasExternalTextures)qt.rebindTextures(M,kt.get(M.texture).__webglTexture,kt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xt=M.depthTexture;if(_t.__boundDepthTexture!==Xt){if(Xt!==null&&kt.has(Xt)&&(M.width!==Xt.image.width||M.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(M)}}let Tt=M.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);let Ot=kt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ot[N])?G=Ot[N][X]:G=Ot[N],H=!0):M.samples>0&&qt.useMultisampledRTT(M)===!1?G=kt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ot)?G=Ot[X]:G=Ot,lt.copy(M.viewport),bt.copy(M.scissor),Ht=M.scissorTest}else lt.copy(zt).multiplyScalar(mt).round(),bt.copy(ee).multiplyScalar(mt).round(),Ht=he;if(X!==0&&(G=I),ht.bindFramebuffer(U.FRAMEBUFFER,G)&&ht.drawBuffers(M,G),ht.viewport(lt),ht.scissor(bt),ht.setScissorTest(Ht),H){let _t=kt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,X)}else if(xt){let _t=N;for(let Tt=0;Tt<M.textures.length;Tt++){let Ot=kt.get(M.textures[Tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Tt,Ot.__webglTexture,X,_t)}}else if(M!==null&&X!==0){let _t=kt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,X)}Y=-1};function hd(M){let N=kt.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Se.textureFormatReadable(M.format),N.__typeReadable=Se.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,X,G,H,xt,Ct,_t=0){if(!(M&&M.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ot=ht.getBoundFramebuffer(U.READ_FRAMEBUFFER);ht.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);try{let Xt=M.textures[_t],le=Xt.format,Lt=Xt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let ae=hd(Xt);if(ae.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-G&&X>=0&&X<=M.height-H&&U.readPixels(N,X,G,H,at.convert(le),at.convert(Lt),xt)}finally{ht.bindFramebuffer(U.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(M,N,X,G,H,xt,Ct,_t=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(N>=0&&N<=M.width-G&&X>=0&&X<=M.height-H){let Ot=ht.getBoundFramebuffer(U.READ_FRAMEBUFFER);ht.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);let Xt=M.textures[_t],le=Xt.format,Lt=Xt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let ae=hd(Xt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(N,X,G,H,at.convert(le),at.convert(Lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(U.READ_FRAMEBUFFER,Ot);let Ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Rf(U,Ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Be),U.deleteSync(Ae),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,X=0){let G=Math.pow(2,-X),H=Math.floor(M.image.width*G),xt=Math.floor(M.image.height*G),Ct=N!==null?N.x:0,_t=N!==null?N.y:0;qt.setTexture2D(M,0),ht.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Ct,_t,H,xt),ht.unbindTexture()},this.copyTextureToTexture=function(M,N,X=null,G=null,H=0,xt=0){let Ct,_t,Tt,Ot,Xt,le,Lt,ae,Be,Ae=M.isCompressedTexture?M.mipmaps[xt]:M.image;if(X!==null)Ct=X.max.x-X.min.x,_t=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,Xt=X.min.y,le=X.isBox3?X.min.z:0;else{let ue=Math.pow(2,-H);Ct=Math.floor(M.width*ue),_t=Math.floor(M.height*ue),M.isDataArrayTexture?Tt=Ae.depth:M.isData3DTexture?Tt=Math.floor(Ae.depth*ue):Tt=1,Ot=0,Xt=0,le=0}G!==null?(Lt=G.x,ae=G.y,Be=G.z):(Lt=0,ae=0,Be=0);let be=at.convert(N.format),on=at.convert(N.type),Pt;N.isData3DTexture?(qt.setTexture3D(N,0),Pt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),Pt=U.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),Pt=U.TEXTURE_2D),ht.activeTexture(U.TEXTURE0),ht.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let mn=ht.getParameter(U.UNPACK_ROW_LENGTH),pe=ht.getParameter(U.UNPACK_IMAGE_HEIGHT),ns=ht.getParameter(U.UNPACK_SKIP_PIXELS),ln=ht.getParameter(U.UNPACK_SKIP_ROWS),io=ht.getParameter(U.UNPACK_SKIP_IMAGES);ht.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),ht.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),ht.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),ht.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),ht.pixelStorei(U.UNPACK_SKIP_IMAGES,le);let Di=M.isDataArrayTexture||M.isData3DTexture,is=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let ue=kt.get(M),Qe=kt.get(N),zn=kt.get(ue.__renderTarget),Ce=kt.get(Qe.__renderTarget);ht.bindFramebuffer(U.READ_FRAMEBUFFER,zn.__webglFramebuffer),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ze=0;Ze<Tt;Ze++)Di&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(M).__webglTexture,H,le+Ze),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,xt,Be+Ze)),U.blitFramebuffer(Ot,Xt,Ot+Ct,Xt+_t,Lt,ae,Lt+Ct,ae+_t,U.DEPTH_BUFFER_BIT,U.NEAREST);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||kt.has(M)){let ue=kt.get(M),Qe=kt.get(N);ht.bindFramebuffer(U.READ_FRAMEBUFFER,B),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let zn=0;zn<Tt;zn++)Di?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.__webglTexture,H,le+zn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,H),is?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.__webglTexture,xt,Be+zn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qe.__webglTexture,xt),H!==0?U.blitFramebuffer(Ot,Xt,Ot+Ct,Xt+_t,Lt,ae,Lt+Ct,ae+_t,U.COLOR_BUFFER_BIT,U.NEAREST):is?U.copyTexSubImage3D(Pt,xt,Lt,ae,Be+zn,Ot,Xt,Ct,_t):U.copyTexSubImage2D(Pt,xt,Lt,ae,Ot,Xt,Ct,_t);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else is?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Pt,xt,Lt,ae,Be,Ct,_t,Tt,be,on,Ae.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,xt,Lt,ae,Be,Ae.width,Ae.height,Tt,be,Ae.data):U.texSubImage3D(Pt,xt,Lt,ae,Be,Ct,_t,Tt,be,on,Ae):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xt,Lt,ae,Ct,_t,be,on,Ae.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xt,Lt,ae,Ae.width,Ae.height,be,Ae.data):U.texSubImage2D(U.TEXTURE_2D,xt,Lt,ae,Ct,_t,be,on,Ae);ht.pixelStorei(U.UNPACK_ROW_LENGTH,mn),ht.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe),ht.pixelStorei(U.UNPACK_SKIP_PIXELS,ns),ht.pixelStorei(U.UNPACK_SKIP_ROWS,ln),ht.pixelStorei(U.UNPACK_SKIP_IMAGES,io),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Pt),ht.unbindTexture()},this.initRenderTarget=function(M){kt.get(M).__webglFramebuffer===void 0&&qt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qt.setTextureCube(M,0):M.isData3DTexture?qt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qt.setTexture2DArray(M,0):qt.setTexture2D(M,0),ht.unbindTexture()},this.resetState=function(){q=0,V=0,j=null,ht.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Sp=new URL("city3d/",document.baseURI).href,It=n=>document.getElementById(n),bp=location.hash.startsWith("#test"),{clamp:ve,lerp:pn}=jh,Pi=matchMedia("(pointer: coarse)").matches,vn;try{vn=new ac({canvas:It("view"),antialias:!1,powerPreference:"high-performance",alpha:!1})}catch(n){throw document.body.classList.add("nogl"),n}vn.toneMapping=Un;vn.outputColorSpace=us;vn.autoClear=!0;var dc=new er,Xi=new De;dc.add(Xi);dc.background=new Jt(0,0,0);var ze=new gn(62,1,.15,420),_p=0,vp=0;var wp=n=>(_p++,n.then(t=>(vp++,It("bar").style.width=Math.round(vp/_p*100)+"%",t))),Xy=new ha,qy=Math.min(Pi?4:8,vn.capabilities.getMaxAnisotropy()),yp={},mi={},gu=n=>yp[n]||=wp(new Promise((t,e)=>Xy.load(Sp+n+".webp",i=>{let s=/_(lm|env)$/.test(n);i.colorSpace=/_c$/.test(n)?en:Yn,i.wrapS=i.wrapT=s?In:hs,/_env$/.test(n)&&(i.wrapS=hs),i.anisotropy=s?1:qy,i.generateMipmaps=!/_lm$/.test(n),i.minFilter=i.generateMipmaps?ui:sn,t(mi[n]=i)},void 0,e))).catch(t=>{throw delete yp[n],t}),Mp={},xu=n=>Mp[n]||=wp((async()=>{let t=await fetch(Sp+n+".dat");if(!t.ok)throw new Error(n+" "+t.status);return new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})()).catch(t=>{throw delete Mp[n],t});function Tp(n){let t=new DataView(n).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,t))),4+t]}var Ci=(n,t,e,i,s,r)=>{let a=new t(n,e,i*s),o=t.BYTES_PER_ELEMENT*s%4?s+1:s,c=new t(i*o);for(let l=0;l<s;l++)for(let h=0;h<i;h++)c[h*o+l]=a[l*i+h];return new Ne(c,o,r)},_e={time:{value:0},mir:{value:1},env:{value:null},refl:{value:null},res:{value:new pt(1,1)},lampT:{value:null},lampO:{value:new pt},headP:{value:new O},headD:{value:new O(0,0,-1)},headK:{value:0},copP:{value:new O(0,-99,0)},copC:{value:new Jt(0,0,0)},fogC:{value:new Jt(.018,.016,.04)},fogD:{value:.0105},flick:{value:1}},pc=`float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08; }`,Ap=`
uniform sampler2D env; uniform highp sampler2D lampT; uniform vec2 lampO; uniform vec3 headP, headD, copP, copC; uniform float headK; uniform float time; uniform vec3 fogC; uniform float fogD;
${pc}
vec3 around(vec3 d, float lod){ vec3 e = textureLod(env, vec2(.5+atan(d.x,-d.z)/6.28318, .5+asin(clamp(d.y,-1.,1.))/3.14159), lod).rgb; return e*e*12.; }
float ggx(vec3 N, vec3 V, vec3 L, float r){
  vec3 H = normalize(V+L); float a = r*r, nh = max(dot(N,H),0.), d = nh*nh*(a*a-1.)+1., k = (r+1.)*(r+1.)/8., nv = max(dot(N,V),.02), nl = max(dot(N,L),0.);
  return a*a/(d*d) / (4.*(nv*(1.-k)+k)*(nl*(1.-k)+k)) * nl;
}
vec3 lamp(vec3 P, int i){ ivec2 c = clamp(ivec2((P.xz-lampO)/4.), ivec2(0), textureSize(lampT,0)/ivec2(4,1)-1); return texelFetch(lampT, ivec2(c.x*4+i,c.y), 0).xyz; }
vec3 lights(vec3 P, vec3 N, vec3 V, float r, vec3 F0, out vec3 sp){            // the four nearest street lamps, the car's headlights and the collectors' beacon
  vec3 dif = vec3(0.); sp = vec3(0.);
  for(int i=0;i<4;i++){ vec3 d = lamp(P,i)-P; float q = dot(d,d); vec3 l = d*inversesqrt(q); float e = 24.*max(l.y,0.)/(q+.3); vec3 c = vec3(1.,.70,.42)*e; dif += c*max(dot(N,l),0.); sp += c*ggx(N,V,l,max(r,.12)); }
  return dif;
}
vec3 beams(vec3 P, vec3 N){ vec3 v = P-headP; float d = length(v); v /= d; float k = smoothstep(.80,.985,dot(v,headD))*smoothstep(0.,3.,d); vec3 c = vec3(1.,.90,.72)*headK*k*26./(d*d*.35+14.)*(.35+.65*max(dot(N,-v),0.)); vec3 b = copP-P; d = length(b); c += copC*9./(d*d+5.)*(.4+.6*max(dot(N,b/d),0.)); return c; }
vec3 haze(vec3 c, vec3 P){ float d = length(cameraPosition-P); return mix(c, fogC*(1.+1.6*exp(-max(P.y,0.)*.10)), 1.-exp(-pow(d*fogD,1.35))); }`,Ep=`
  vec4 lp = vec4(position,1.); vec3 ln = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix*lp; ln = mat3(instanceMatrix)*ln;
#endif`,Rp=`
  vec4 w = modelMatrix*lp; vP = w.xyz; vN = mat3(modelMatrix)*ln; vP.y *= mir; vN.y *= mir; gl_Position = projectionMatrix*viewMatrix*w;`,Yy=`attribute vec2 uvl; attribute vec3 tint; varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform vec4 uvx; uniform float mir, time;
void main(){ vUv = uv*uvx.zw+uvx.xy; vL = uvl; vC = tint*1.6; ${Ep}
${Rp} }`,Zy=`varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform sampler2D map, nmap, mmap, lm, refl; uniform vec2 res; uniform float rough, metal, bump, gain, wetK, range, flick;
${Ap}
vec3 bumped(vec3 N, vec3 t){ t.xy *= bump; vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy,N), b = cross(N,dx), A = a*ux.x+b*uy.x, B = a*ux.y+b*uy.y; float m = max(dot(A,A),dot(B,B)); if(m<=0.) return N; return normalize(mat3(A,B,N/inversesqrt(m))*t); }
vec2 drops(vec2 p, float t){ vec2 o = vec2(0.); for(int i=0;i<2;i++){ vec2 q = p*(i==0?1.7:2.6)+float(i)*7.3; vec2 c = floor(q), f = fract(q)-.5; float h = h1(c+float(i)*17.), k = fract(t*.9+h*7.), r = h1(c+floor(t*.9+h*7.)*3.1); vec2 d = f-(vec2(r,fract(r*17.))-.5)*.5; float l = length(d), w = sin((l-k*.46)*62.)*smoothstep(.09,.0,abs(l-k*.46))*(1.-k); o += d/(l+.001)*w; } return o; }
void main(){
  vec3 G = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) G = -G; vec3 alb = vC; float r = rough, wet = 0.;
#ifdef MAP
  alb *= texture2D(map, vUv).rgb;
#endif
#ifdef EMIT
  gl_FragColor = vec4(haze(alb*gain*flick, vP), 1.); return;
#endif
  
  vec3 E; vec3 lspec; vec3 L;
#ifdef GLIT
  E = lights(vP, G, V, .5, vec3(.04), lspec)*.92+vec3(.050,.042,.085)*(1.6+G.y); L = normalize(lamp(vP,0)-vP);
#else
  E = texture2D(lm, vL).rgb;
#ifdef MEND
  { vec2 px = dFdx(vP.xz), py = dFdy(vP.xz), ux = dFdx(vL), uy = dFdy(vL); float dt = px.x*py.y-px.y*py.x; dt = abs(dt)<1e-9 ? 1e-9 : dt; vec2 a = (ux*py.y-uy*px.y)/dt*.45, b = (uy*px.x-ux*py.x)/dt*.45; if(max(length(a),length(b))<.02) E = max(E, max(max(textureLod(lm,vL+a,0.).rgb,textureLod(lm,vL-a,0.).rgb), max(textureLod(lm,vL+b,0.).rgb,textureLod(lm,vL-b,0.).rgb))); }      // the old lane lines left a shadow in the baked light
#endif
  E *= E*range; L = normalize(vec3(G.x*1.2+.02,1.6,G.z*1.2+.5));
#endif
  vec3 N = G;
#ifdef NMAP
  N = bumped(G, texture2D(nmap, vUv).xyz*2.-1.);
#endif
  float rel = dot(E,vec3(.34)); vec3 dif = E*mix(1.,clamp(.25+.75*(dot(N,L)+.2)/(max(dot(G,L),0.)+.2),0.,2.),.8);
  vec3 c = alb*dif*gain;
#ifdef WET
  vec3 m = texture2D(mmap, vP.xz*.105+vec2(.13,.4)).rgb; float pd = smoothstep(.10,.62,m.r)*wetK; wet = .35+.65*pd; r = mix(.42, .045, pd); c *= mix(.72,.40,pd);
  float dist = length(cameraPosition-vP); vec2 dr = drops(vP.xz, time)*pd*smoothstep(38.,6.,dist); vec3 Nw = normalize(mix(N, G, .55+.42*pd)+vec3(dr.x,0.,dr.y)*.55);
  float fr = .03+.97*pow(1.-clamp(dot(Nw,V),0.,1.),4.2); vec2 s = gl_FragCoord.xy/res; vec3 rt = vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]); vec2 off = vec2(dot(Nw,rt),dot(Nw,vec3(-rt.z,0.,rt.x)))*vec2(.10,.16)*mix(1.6,.8,pd); vec3 rf = vec3(0.); float sm = mix(.075,.010,pd), ld = mix(3.4,.6,pd);
  for(int i=0;i<5;i++){ float k = (float(i)-2.)*.5; rf += min(textureLod(refl, vec2(s.x,s.y)+off+vec2(k*sm*.12,k*sm), ld).rgb, vec3(9.))*(1.-abs(k)*.45); } rf /= 3.65;
  c += rf*fr*mix(.75,1.15,pd);
  vec3 sp; lights(vP, Nw, V, max(r,.16), vec3(.04), sp); c += sp*(.02+fr*.35)*.5*min(rel*1.4,1.);
#else
  vec3 R = reflect(-V,N); float fr = pow(1.-max(dot(N,V),0.),5.); vec3 F0 = mix(vec3(.04),alb,metal), F = F0+(max(vec3(1.-r),F0)-F0)*fr; c *= 1.-metal*.7;
  c += around(R, r*8.)*F*min(rel*1.6+.12,1.1)*(1.-r*.55);
#endif
  c += alb*beams(vP, N)*mix(1.,.55,wet);
  gl_FragColor = vec4(haze(c, vP), 1.);
}`;function _u(n,t,e,i=12){let s={};return t.c&&(s.MAP=1),t.n&&(s.NMAP=1),t.wet&&(s.WET=1),t.em&&(s.EMIT=1),t.lit?s.GLIT=1:t.mend&&(s.MEND=1),new Ge({vertexShader:Yy,fragmentShader:Zy,defines:s,side:t.two?an:Xn,polygonOffset:!!t.up,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{..._e,lm:{value:e},range:{value:i},map:{value:mi[t.c]||null},nmap:{value:mi[t.n]||null},mmap:{value:mi[t.m]||null},uvx:{value:new we(...n.lo,...n.sz)},rough:{value:t.r??.85},metal:{value:t.mt??0},bump:{value:t.b??1},gain:{value:t.g??1},wetK:{value:t.wet??0}}})}function Cp(n,t,e,i=12){let[s,r]=Tp(n);return s.m.map(a=>{let o=new Ye,c=Ci(n,Int16Array,r+a.p,a.v,3),l=new Float32Array(a.v*3);for(let u=0;u<a.v;u++)for(let d=0;d<3;d++)l[u*3+d]=c.array[u*4+d]/s.s.k;let h=(u,d)=>{let f=Ci(n,Int16Array,u,d,2),x=new Uint16Array(d*2);for(let y=0;y<x.length;y++)x[y]=f.array[y]+32768;return new Ne(x,2,!0)};return o.setAttribute("position",new Ne(l,3)),o.setAttribute("normal",Ci(n,Int8Array,r+a.nr,a.v,3,!0)),o.setAttribute("uv",h(r+a.a,a.v)),o.setAttribute("uvl",h(r+a.b,a.v)),o.setAttribute("tint",Ci(n,Uint8Array,r+a.c,a.v,3,!0)),o.setIndex(new Ne(a.big?new Uint32Array(n.slice(r+a.x,r+a.x+a.i*4)):new Uint16Array(n.slice(r+a.x,r+a.x+a.i*2)),1)),o.computeBoundingSphere(),{name:a.n,geo:o,mat:_u(a,e[a.n]||{},t,i),wet:!!e[a.n]?.wet}})}var $y=`attribute vec4 tint, kind; varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform float mir, time;
void main(){ vUv = uv; vC = vec4(tint.rgb*tint.rgb,tint.a); vK = kind; ${Ep}
${Rp} }`,Jy=`varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform sampler2D map; uniform float glow, fade; uniform vec3 mood;
${Ap}
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) N = -N; vec3 alb = vC.rgb; float r = clamp(vK.x,.05,1.), mt = vK.y, ao = vC.a; vec3 em = vec3(0.);
  if(vK.w>.5){ vec3 s = texture2D(map,vUv).rgb; alb = s*.5; em = s*vK.z*4.6; } else em = alb*vK.z*12.; em *= glow;
#ifdef FACE
  vec2 q = (vUv-.5)*vec2(2.62,1.98); float bl = FACEV; vec3 teal = vec3(.20,.92,.80);
#endif
  vec3 sp, dif = lights(vP, N, V, r, vec3(.04), sp)+beams(vP, N)*SELF; float nv = max(dot(N,V),0.); vec3 F0 = mix(vec3(.045),alb,mt), F = F0+(max(vec3(1.-r),F0)-F0)*pow(1.-nv,5.);
  vec3 amb = around(N, 7.)*1.15;
  vec3 c = alb*(1.-mt)*(dif*mix(1.,ao,.6)+amb*ao) + around(reflect(-V,N), r*7.5)*F*mix(ao,1.,.25)*REFK + sp*F*mix(ao,1.,.5) + em + mood*alb;
  gl_FragColor = vec4(haze(c, vP), fade);
}`;function ws(n={}){let t={REFK:n.refk??"1.",SELF:n.self??"1."};return new Ge({vertexShader:$y,fragmentShader:Jy,defines:t,side:n.two?an:Xn,transparent:!!n.clear,depthWrite:!n.clear,uniforms:{..._e,map:{value:mi.sign_c||null},glow:{value:1},fade:{value:n.clear??1},mood:{value:new Jt(0,0,0)}}})}function Pp(n){let[t,e]=Tp(n),i={};for(let s in t){let r=t[s],a=new Ye,o=Ci(n,Int16Array,e+r.p,r.v,3),c=new Float32Array(r.v*3);for(let l=0;l<r.v;l++)for(let h=0;h<3;h++)c[l*3+h]=o.array[l*4+h]/32767*r.k;a.setAttribute("position",new Ne(c,3)),a.setAttribute("normal",Ci(n,Int8Array,e+r.n,r.v,3,!0)),a.setAttribute("uv",Ci(n,Uint16Array,e+r.u,r.v,2,!0)),a.setAttribute("tint",Ci(n,Uint8Array,e+r.c,r.v,4,!0)),a.setAttribute("kind",Ci(n,Uint8Array,e+r.m,r.v,4,!0)),a.setIndex(new Ne(r.big?new Uint32Array(n.slice(e+r.x,e+r.x+r.i*4)):new Uint16Array(n.slice(e+r.x,e+r.x+r.i*2)),1)),a.computeBoundingSphere(),a.computeBoundingBox(),i[s]=a}return i}var cc=(n,t,e={})=>new xn(Math.max(2,n|0),Math.max(2,t|0),{type:An,depthBuffer:!1,...e}),vu=new Qt(new Nn(2,2)),Ip=new er,Ky=new lr(-1,1,1,-1,0,1);vu.frustumCulled=!1;Ip.add(vu);var jy="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }",yu=(n,t)=>new Ge({vertexShader:jy,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1}),hc=yu(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = min(texture2D(t,vUv+o*px).rgb,vec3(40.)); if(first>.5){ float l = max(c.r,max(c.g,c.b)); c *= smoothstep(.55,2.2,l)/(1.+l*.06); } return c; }
void main(){ gl_FragColor = vec4(s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.); }`,{t:{value:null},px:{value:new pt},first:{value:0}}),uc=yu(`varying vec2 vUv; uniform sampler2D t, b; uniform vec2 px; uniform float k; vec3 s(vec2 o){ return texture2D(t,vUv+o*px).rgb; }
void main(){ vec3 c = s(vec2(0.))*4.+(s(vec2(1.,0.))+s(vec2(-1.,0.))+s(vec2(0.,1.))+s(vec2(0.,-1.)))*2.+s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)); gl_FragColor = vec4(texture2D(b,vUv).rgb+c/16.*k,1.); }`,{t:{value:null},b:{value:null},px:{value:new pt},k:{value:.9}}),Zn=yu(`varying vec2 vUv; uniform sampler2D t, b; uniform float expo, glow, time, vig, rush, hurt; uniform vec3 lift, tone; uniform vec2 px;
vec3 aces(vec3 v){ v = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a = v*(v+.0245786)-.000090537, q = v*(.983729*v+.4329510)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/q),0.,1.); }
void main(){ vec2 d = vUv-.5; float e = dot(d,d); vec3 c = texture2D(t,vUv).rgb;
  if(rush>.01){ vec2 s = d*e*rush*.05; c = (c+texture2D(t,vUv-s).rgb+texture2D(t,vUv-s*2.).rgb+texture2D(t,vUv-s*3.).rgb)*.25; }
  c += texture2D(b,vUv).rgb*glow; c = c*tone+lift*.02; c *= expo*(1.-vig*smoothstep(.12,.62,e)); c = mix(c, vec3(dot(c,vec3(.4)))*vec3(1.5,.45,.4), hurt*(.25+e)); c = aces(c); c = mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-.055, step(.0031308,c));
  float g = fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor = vec4(c+g*.018,1.); }`,{t:{value:null},b:{value:null},expo:{value:1},glow:{value:.5},time:_e.time,vig:{value:.8},rush:{value:0},hurt:{value:0},lift:{value:new Jt(0,0,0)},tone:{value:new Jt(1,1,1)},px:{value:new pt}}),Pa,fc,Wi=[],Ia=[],Ra=1,Ca=1,fn={ratio:Math.min(devicePixelRatio||1,Pi?1.6:1.75),max:Math.min(devicePixelRatio||1,Pi?1.6:1.75),wet:!0};function gr(){let n=innerWidth,t=innerHeight;vn.setPixelRatio(fn.ratio),vn.setSize(n,t,!1),Ra=Math.round(n*fn.ratio),Ca=Math.round(t*fn.ratio),[Pa,fc,...Wi,...Ia].forEach(i=>i?.dispose()),Pa=cc(Ra,Ca,{depthBuffer:!0,stencilBuffer:!0,samples:4});let e=Pi?.38:.5;fc=cc(Ra*e,Ca*e,{depthBuffer:!0,generateMipmaps:!0,minFilter:ui}),Wi=[],Ia=[];for(let i=0,s=Ra/2,r=Ca/2;i<6&&Math.min(s,r)>6;i++,s/=2,r/=2)Wi.push(cc(s,r)),Ia.push(cc(s,r));_e.res.value.set(Ra,Ca),ze.aspect=n/t,ze.updateProjectionMatrix()}var mu=(n,t)=>{vu.material=n,vn.setRenderTarget(t),vn.render(Ip,Ky)},bs=new Set,qi=new Set;function mc(){if(bs.size&&!fn.wet)_e.refl.value=null;else if(bs.size){Xi.scale.y=-1,_e.mir.value=-1,_e.refl.value=null;let e=[...bs,...qi].filter(i=>i.visible);e.forEach(i=>i.visible=!1),vn.setRenderTarget(fc),vn.render(dc,ze),e.forEach(i=>i.visible=!0),Xi.scale.y=1,_e.mir.value=1,_e.refl.value=fc.texture}vn.setRenderTarget(Pa),vn.render(dc,ze);let n=Pa;Wi.forEach((e,i)=>{hc.uniforms.t.value=n.texture,hc.uniforms.px.value.set(1/n.width,1/n.height),hc.uniforms.first.value=i?0:1,mu(hc,e),n=e});let t=Wi[Wi.length-1];for(let e=Wi.length-2;e>=0;e--)uc.uniforms.t.value=t.texture,uc.uniforms.b.value=Wi[e].texture,uc.uniforms.px.value.set(1/t.width,1/t.height),mu(uc,Ia[e]),t=Ia[e];Zn.uniforms.t.value=Pa.texture,Zn.uniforms.b.value=t.texture,mu(Zn,null)}var Fe=[0,69,186,255],Le=[0,117,186],Zi=48,Ee=10.5,xr=6.8,Yi=10,Lp=2.6,Yt={x0:Fe[1],x1:Fe[2],z0:Le[1],z1:Le[2]},gi=(n,t,e=0)=>n>Yt.x0+e&&n<Yt.x1-e&&t>Yt.z0+e&&t<Yt.z1-e,ke=[],vc=(n,t)=>n*Le.length+t,Te=[];for(let n=0;n<Fe.length;n++)for(let t=0;t<Le.length;t++)Te.push({x:Fe[n],z:Le[t],i:n,j:t,out:[]});for(let n=0;n<Le.length;n++)for(let t=0;t+1<Fe.length;t++)ke.push({ax:"x",c:Le[n],a0:Fe[t],a1:Fe[t+1],n0:vc(t,n),n1:vc(t+1,n),i:t,j:n});for(let n=0;n<Fe.length;n++)for(let t=0;t+1<Le.length;t++)ke.push({ax:"z",c:Fe[n],a0:Le[t],a1:Le[t+1],n0:vc(n,t),n1:vc(n,t+1),i:n,j:t});ke.forEach((n,t)=>{n.k=t,n.len=n.a1-n.a0,Te[n.n0].out.push({to:n.n1,seg:n,dir:1}),Te[n.n1].out.push({to:n.n0,seg:n,dir:-1})});var Qy=n=>n.ax==="x"?n.a0===Yt.x0&&(n.c===Yt.z0?1:n.c===Yt.z1?-1:0)||0:n.a0===Yt.z0&&(n.c===Yt.x0?1:n.c===Yt.x1?-1:0)||0,Fn=(n,t,e=0)=>n.ax==="x"?{x:t,z:n.c+e}:{x:n.c+e,z:t},Da=[],tM=0;for(let n of ke){let t=Math.round((n.len-2*Ee)/Zi),e=Qy(n);for(let i=0;i<t;i++){let s=n.a0+Ee+i*Zi;Da.push({seg:n,kind:(tM++*2+n.i+n.j)%3,open:e,...n.ax==="x"?{x:s,z:n.c,r:-Math.PI/2}:{x:n.c,z:s+Zi,r:0}})}}var La=3,_r=[];Te.forEach((n,t)=>{let e=[];n.j===0&&e.push(["x",-1]),n.j===Le.length-1&&e.push(["x",1]),n.i===0&&e.push(["z",-1]),n.i===Fe.length-1&&e.push(["z",1]);for(let[i,s]of e)_r.push({node:t,ax:i,side:s,kind:(t+(i==="x"?1:0))%3,...i==="x"?{x:n.x-Zi/2,z:n.z+s*La,r:-Math.PI/2}:{x:n.x+s*La,z:n.z+Zi/2,r:0}})});var Mu=(n,t,e)=>n.r?{x:n.x-e,z:n.z+t}:{x:n.x+t,z:n.z+e},Su=n=>Math.abs(n)<3.3?n*(3.3+Lp)/3.3:n+Math.sign(n)*Lp,Ts=[];for(let n of Da)for(let t of[-8,-24,-40])for(let e of[-1,1])Ts.push({...Mu(n,e*6,t),y:5.7});for(let n of _r)Ts.push({...Mu(n,n.side*6,-24),y:5.7});var bu=Te.map(n=>({x:n.x,z:n.z,y:7.1}));for(let n of bu)Ts.push({...n},{x:n.x+.5,z:n.z+.5,y:7.1,twin:1});var Na=[];for(let n of[.26,.5,.74])for(let t of[Yt.z0+22,Yt.z1-22])Na.push({x:Yt.x0+(Yt.x1-Yt.x0)*n,z:t});for(let n of Na)for(let t of[-1,1])Ts.push({x:n.x+t*1.1,z:n.z,y:7.3});function Up(){let n=Fe[0]-32,t=Le[0]-32,e=Math.ceil((Fe.at(-1)+32-n)/4),i=Math.ceil((Le.at(-1)+32-t)/4),s=new Float32Array(e*4*i*4);for(let r=0;r<i;r++)for(let a=0;a<e;a++){let o=n+a*4+2,c=t+r*4+2;Ts.map(l=>[(l.x-o)**2+(l.z-c)**2,l]).sort((l,h)=>l[0]-h[0]).slice(0,4).forEach(([,l],h)=>s.set([l.x,l.y,l.z,1],(r*e*4+a*4+h)*4))}return{d:s,w:e*4,h:i,ox:n,oz:t}}var gc=5,eM=3.2,Dp=1.15,xc=(Yt.x0+Yt.x1)/2,_c=(Yt.z0+Yt.z1)/2,Ua=[{x:xc-12,z:_c,r:-Math.PI/2},{x:xc+14,z:_c,r:Math.PI/2},{x:xc-30,z:_c+4,r:0},{x:xc+31,z:_c-3,r:Math.PI}];Ua.forEach(n=>{n.fx=-Math.sin(n.r),n.fz=-Math.cos(n.r)});function Mc(n,t){if(gi(n,t,8))for(let s of Ua){let r=n-s.x,a=t-s.z,o=r*s.fx+a*s.fz,c=r*-s.fz+a*s.fx;if(Math.abs(o)<=gc/2&&Math.abs(c)<=eM/2+.25){let l=(o+gc/2)/gc;return{y:Dp*l**1.35+.03,ramp:s,slope:Dp*1.35*l**.35/gc}}}let e=(s,r)=>Math.min(...r.map(a=>Math.abs(s-a)));return{y:e(n,Fe)<xr||e(t,Le)<xr?0:.15,ramp:null,slope:0}}var $i=[],yc=[];function Fp(n){for(let e=0;e+1<Fe.length;e++)for(let i=0;i+1<Le.length;i++)(Fe[e]!==Yt.x0||Le[i]!==Yt.z0)&&$i.push([Fe[e]+Yi,Fe[e+1]-Yi,Le[i]+Yi,Le[i+1]-Yi]);for(let e of ke){let i=e.ax==="x"?e.c===Le[0]?-1:e.c===Le.at(-1)?1:0:e.c===Fe[0]?-1:e.c===Fe.at(-1)?1:0;if(!i)continue;let s=e.c+i*Yi,r=e.c+i*24,a=[Math.min(s,r),Math.max(s,r)],o=[e.a0+Ee,e.a1-Ee];$i.push(e.ax==="x"?[...o,...a]:[...a,...o])}for(let e of _r){let i=Te[e.node],s=e.ax==="x"?i.z:i.x,r=s+e.side*(Yi+La),a=s+e.side*26,o=[Math.min(r,a),Math.max(r,a)],c=e.ax==="x"?i.x:i.z,l=[c-14,c+14];$i.push(e.ax==="x"?[...l,...o]:[...o,...l])}let t=(e,i,s)=>{for(let[r,a,o,c]of i){if(!s(r,a))continue;let l=Mu(e,Su(r),a),h=e.r?[c,o]:[o,c];yc.push([l.x-h[0],l.x+h[0],l.z-h[1],l.z+h[1]])}};for(let e of Da)t(e,n["street"+e.kind],i=>!e.open||Math.sign(i)!==e.open||Math.abs(i)<5.5);for(let e of _r)t(e,n["street"+e.kind],(i,s)=>Math.sign(i)===e.side&&Math.abs(s+24)<10);for(let e of Na)yc.push([e.x-.22,e.x+.22,e.z-.22,e.z+.22])}function Np(n,t){let e=null,i=1e9;for(let s of ke){let r=s.ax==="x"?n:t,a=s.ax==="x"?t:n,o=Math.hypot(a-s.c,Math.max(0,s.a0-r,r-s.a1));o<i&&(i=o,e=s)}return e}function vr(n,t){let e=Np(n.x,n.z),i=Np(t.x,t.z);if(e===i||gi(n.x,n.z,8)&&gi(t.x,t.z,-8))return[];let s=Te.map(()=>1e9),r=[],a=[0,1].map(h=>h?e.n1:e.n0);for(let h of a)s[h]=Math.hypot(Te[h].x-n.x,Te[h].z-n.z);let o=new Set(Te.keys());for(;o.size;){let h=-1;for(let u of o)(h<0||s[u]<s[h])&&(h=u);o.delete(h);for(let u of Te[h].out){let d=s[h]+u.seg.len;d<s[u.to]&&(s[u.to]=d,r[u.to]=h)}}let c=[i.n0,i.n1].sort((h,u)=>s[h]+Math.hypot(Te[h].x-t.x,Te[h].z-t.z)-s[u]-Math.hypot(Te[u].x-t.x,Te[u].z-t.z))[0],l=[];for(let h=c;h!==void 0;h=r[h])l.unshift(Te[h]);return l.length>0&&Math.hypot(l[0].x-n.x,l[0].z-n.z)<9&&l.shift(),l}var wu={road:{c:"road_c",n:"road_n",m:"road_m",wet:1,b:.8,mend:1},pave:{c:"pave_c",n:"pave_n",m:"road_m",wet:.8},paint:{wet:.8,m:"road_m",up:1},brick:{c:"brick_c",n:"brick_n",b:1.2},brickw:{c:"brickw_c",n:"brickw_n",b:1.1},conc:{c:"conc_c",n:"conc_n"},plast:{c:"plast_c",n:"plast_n",b:1.4},metal:{r:.32,g:1.2},fab:{r:.8,two:1,g:1.15},leaf:{r:.5,two:1,g:1.6},glow:{em:1,g:5,two:1},win:{c:"win_c",em:1,g:.95},shop:{c:"shop_c",em:1,g:1.35},sign:{c:"sign_c",em:1,g:2.6}},$n=(n,t=0,e=Xi)=>(n.renderOrder=t,e.add(n),n),Tu="varying vec2 vUv; varying vec3 vP; uniform float mir; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vP.y *= mir; gl_Position = projectionMatrix*viewMatrix*w; }",Ji=(n,t,e={})=>new Ge({vertexShader:n,fragmentShader:pc+t,transparent:!0,depthWrite:!1,blending:pa,...e,uniforms:{..._e,...e.uniforms||{}}}),Rn=class{constructor(t){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.tile=t}poly(t,e,i=[1,1,1],s){let r=this.p.length/3;for(let u of t){this.p.push(...u),this.n.push(...e),this.c.push(...i.map(f=>f/1.6));let d=this.tile;this.u.push(...s?s(u):Math.abs(e[1])>.5?[u[0]/d,u[2]/d]:[(u[0]*Math.abs(e[2])+u[2]*Math.abs(e[0]))/d,u[1]/d])}let a=t[0],o=t[1],c=t[2],l=[(o[1]-a[1])*(c[2]-a[2])-(o[2]-a[2])*(c[1]-a[1]),(o[2]-a[2])*(c[0]-a[0])-(o[0]-a[0])*(c[2]-a[2]),(o[0]-a[0])*(c[1]-a[1])-(o[1]-a[1])*(c[0]-a[0])],h=l[0]*e[0]+l[1]*e[1]+l[2]*e[2]>0;for(let u=1;u+1<t.length;u++)h?this.i.push(r,r+u,r+u+1):this.i.push(r,r+u+1,r+u)}flat(t,e,i,s,r,a){this.poly([[t,r,i],[e,r,i],[e,r,s],[t,r,s]],[0,1,0],a)}box(t,e,i,s,r,a,o){this.poly([[t,i,a],[e,i,a],[e,s,a],[t,s,a]],[0,0,1],o),this.poly([[t,i,r],[e,i,r],[e,s,r],[t,s,r]],[0,0,-1],o),this.poly([[t,i,r],[t,i,a],[t,s,a],[t,s,r]],[-1,0,0],o),this.poly([[e,i,r],[e,i,a],[e,s,a],[e,s,r]],[1,0,0],o),this.flat(t,e,r,a,s,o)}mesh(t){let e=new Ye,i=(r,a,o)=>e.setAttribute(r,new Ne(new Float32Array(a),o));i("position",this.p,3),i("normal",this.n,3),i("uv",this.u,2),i("uvl",new Array(this.p.length/3*2).fill(0),2),i("tint",this.c,3),e.setIndex(this.i),e.computeBoundingSphere();let s=new Qt(e,_u({lo:[0,0],sz:[1,1]},{...wu[t],lit:1},null));return wu[t].wet&&bs.add(s),s}},Op=[1.15,.72,.1],Fa=[1.05,1.03,.98],Oa=[];function zp(n){let t=Up(),e=new fs(t.d,t.w,t.h,En,_n);e.minFilter=e.magFilter=Ie,e.needsUpdate=!0,_e.lampT.value=e,_e.lampO.value.set(t.ox,t.oz);let i=["street0","street1","street2"].map((l,h)=>Cp(n[h],mi[l+"_lm"],wu,12).map(u=>{let d=u.geo.attributes.position.array,f=Float32Array.from(d),x=u.geo.index.array;for(let T=0;T<d.length;T+=3)d[T]=Su(d[T]);u.geo.computeBoundingSphere();let y={},m=(T,_)=>y[T]||=(()=>{let A=[];for(let p=0;p<x.length;p+=3){let b=[x[p],x[p+1],x[p+2]];_(b.map(L=>f[L*3]),b.map(L=>f[L*3+1]),b.map(L=>f[L*3+2]))&&A.push(...b)}if(!A.length)return null;let S=new Ye;for(let p in u.geo.attributes)S.setAttribute(p,u.geo.attributes[p]);return S.setIndex(new Ne(new Uint32Array(A),1)),S.boundingSphere=u.geo.boundingSphere,S})();if(u.name==="road"){let T=u.mat.uniforms.uvx.value;T.x=-xr/6,T.z=xr/3}let g=["road","pave"].includes(u.name),w=T=>u.name!=="paint"||Math.max(...T.map(Math.abs))>3.5&&Math.min(...T.map(Math.abs))>3.4;return u.get={whole:()=>u.name==="paint"?m("whole",w):u.geo,open:T=>m("open"+T,(_,A)=>{if(!w(_))return!1;if(g)return!0;let S=Math.max(..._.map(p=>p*T));return S<=0?!0:Math.min(..._.map(p=>p*T))<0&&Math.max(...A)>3?!1:u.name!=="leaf"&&u.name!=="glow"?S<5.4||S<7.15&&Math.max(...A)<.3:S<5.6}),close:T=>m("close"+T,(_,A,S)=>{if(u.name==="road"||u.name==="paint")return!1;let p=Math.min(..._.map(L=>L*T)),b=Math.max(..._.map(L=>L*T));return b<4.1&&!(b>3&&Math.max(...A)>5.2&&Math.max(...A)<5.95)||p<2.9?!1:u.name==="pave"?!0:p>=7.15||Math.min(...S)>-34.4&&Math.max(...S)<-13.6})},u})),s=(l,h,u,d)=>{let f=new De;f.position.set(l.x,0,l.z),f.rotation.y=l.r;for(let x of i[l.kind]){let y=x.get[h](u);if(!y)continue;let m=new Qt(y,x.mat);f.add(m),x.wet&&bs.add(m)}$n(f),Oa.push({g:f,...d})};for(let l of Da)s(l,l.open?"open":"whole",l.open,{seg:l.seg,a:l.seg.ax==="x"?l.x+Zi/2:l.z-Zi/2});for(let l of _r)s(l,"close",l.side,{node:l.node});let r={road:new Rn(6),pave:new Rn(12),conc:new Rn(4),paint:new Rn(1)},a=xr,o=Ee,c=Te.map(()=>null);Te.forEach((l,h)=>{let u={road:new Rn(6),pave:new Rn(12),conc:new Rn(4),paint:new Rn(1)},{x:d,z:f}=l,x={e:l.i<Fe.length-1,w:l.i>0,s:l.j<Le.length-1,n:l.j>0};u.road.flat(d-o,d+o,f-o,f+o,0,[1,1,1]);for(let m of[-1,1])for(let g of[-1,1]){let w=o-a-.1,T=a+w,_=[[o,a],[T,a]],A=[];for(let P=0;P<=8;P++){let D=Math.PI/2*P/8;A.push([T-Math.sin(D)*w,T-Math.cos(D)*w])}_.push(...A.slice(1),[a,o],[o,o]);let S=([P,D],I)=>[d+P*m,I,f+D*g];for(let P=1;P+1<_.length;P++)u.pave.poly([S([o,o],.15),S(_[P-1+0],.15),S(_[P],.15)],[0,1,0]);u.pave.poly([S([o,o],.15),S(_.at(-3),.15),S(_.at(-2),.15)],[0,1,0]);let p=_.slice(0,-1);for(let P=0;P+1<p.length;P++){let D=p[P],I=p[P+1],B=I[0]-D[0],z=I[1]-D[1],q=Math.hypot(B,z)||1,V=z/q,j=-B/q;u.conc.poly([S(D,0),S(I,0),S(I,.16),S(D,.16)],[V*m*(V*-1+j*-1>0?1:-1),0,j*g*(V*-1+j*-1>0?1:-1)]);let Y=.28,tt=[D[0]+Math.max(0,(o-D[0])/(o-a))*Y,D[1]+Math.max(0,(o-D[1])/(o-a))*Y],lt=[I[0]+Math.max(0,(o-I[0])/(o-a))*Y,I[1]+Math.max(0,(o-I[1])/(o-a))*Y];u.conc.poly([S(D,.162),S(I,.162),S(lt,.162),S(tt,.162)],[0,1,0])}let b=d+m*10.3,L=f+g*10.3,R=19+((h*7+m+g*2)%3+3)%3*1.4;if(!gi(b,L)){u.conc.box(b-.42,b+.42,0,R,L-.42,L+.42,[.62,.58,.6]);for(let P of[3.5,4.6,8.6,12.6,R])u.conc.box(b-.52,b+.52,P-.12,P+.12,L-.52,L+.52,[.7,.66,.66]);u.conc.box(b-.55,b+.55,0,.9,L-.55,L+.55,[.45,.43,.46])}}for(let[m,g,w]of[["e",1,0],["w",-1,0],["s",0,1],["n",0,-1]]){if(!x[m]){let T=a,_=Yi+La-.2,A=g?[d+(g>0?T:-_),d+(g>0?_:-T),f-a-.2,f+a+.2]:[d-a-.2,d+a+.2,f+(w>0?T:-_),f+(w>0?_:-T)];u.pave.flat(...A,.149);let S=g?d+g*a:f+w*a;g?u.conc.box(Math.min(S,S+g*.28),Math.max(S,S+g*.28),0,.16,f-o,f+o):u.conc.box(d-o,d+o,0,.16,Math.min(S,S+w*.28),Math.max(S,S+w*.28));continue}for(let T=-5;T<=5;T++){let _=T*1.16,A=7.5,S=9.9;g?u.paint.flat(Math.min(d+g*A,d+g*S),Math.max(d+g*A,d+g*S),f+_-.3,f+_+.3,.012,Fa):u.paint.flat(d+_-.3,d+_+.3,Math.min(f+w*A,f+w*S),Math.max(f+w*A,f+w*S),.012,Fa)}}let y=new De;for(let m in u)u[m].i.length&&y.add(u[m].mesh(m));$n(y),c[h]=y,Oa.push({g:y,node:h})});for(let l of ke){let h=new Rn(1),u=l.a0+Ee+.6,d=l.a1-Ee-.6,f=(y,m,g,w,T)=>l.ax==="x"?h.flat(y,m,l.c+g-w,l.c+g+w,.012,T):h.flat(l.c+g-w,l.c+g+w,y,m,.012,T);for(let y of[-.16,.16])f(u,d,y,.065,Op);for(let y of[-1,1]){let m=y>0?d-.45:u;l.ax==="x"?h.flat(m,m+.45,l.c-y*6.4,l.c-y*.5,.012,Fa):h.flat(l.c+y*.5,l.c+y*6.4,m,m+.45,.012,Fa)}let x=h.mesh("paint");$n(x),Oa.push({g:x,seg:l,a:(l.a0+l.a1)/2,line:1})}{let l=new De,h=new Rn(5),u=new Rn(1),d=Yt,f=10.2,x=12,y=6;for(let _=0;_<x;_++)for(let A=0;A<y;A++){let S=d.x0+f+(d.x1-d.x0-2*f)*_/x,p=d.x0+f+(d.x1-d.x0-2*f)*(_+1)/x,b=d.z0+f+(d.z1-d.z0-2*f)*A/y,L=d.z0+f+(d.z1-d.z0-2*f)*(A+1)/y,R=.55+(_*37+A*91)%17/17*.18;h.flat(S+.03,p-.03,b+.03,L-.03,.15,[R,R,R*1.03])}h.flat(d.x0+f,d.x1-f,d.z0+f,d.z1-f,.142,[.12,.12,.13]);let m=(d.x0+d.x1)/2,g=(d.z0+d.z1)/2,w=(_,A,S,p)=>{for(let L=0;L<56;L++)if(L%2===0){let R=(I,B)=>[m+Math.cos(I)*(_+B),.165,g+Math.sin(I)*(A+B)],P=L/56*6.2832,D=(L+1)/56*6.2832;u.poly([R(P,-S),R(D,-S),R(D,S),R(P,S)],[0,1,0],p)}};w(41,18,.12,Fa),w(30,9.5,.12,Op);let T=h.mesh("conc");T.material.defines.WET=1,T.material.uniforms.mmap.value=mi.road_m,T.material.uniforms.wetK.value=.75,bs.add(T),l.add(T,u.mesh("paint")),$n(l),Oa.push({g:l,yard:1})}nM(),iM(),sM()}function kp(n,t,e=200){let i=new Set,s=new Set,r=gi(n,t,-8.5);for(let o of ke)Math.abs((o.ax==="x"?t:n)-o.c)<10.7&&i.add(o);let a=[...i];for(let o of a)for(let c of[o.n0,o.n1])s.add(c);if(r)for(let o of ke){let c=Yt;(o.ax==="x"?o.a0===c.x0&&(o.c===c.z0||o.c===c.z1):o.a0===c.z0&&(o.c===c.x0||o.c===c.x1))&&(i.add(o),s.add(o.n0),s.add(o.n1))}for(let o of s)for(let c of Te[o].out)i.add(c.seg);for(let o of Oa){let c=!0;if(o.yard)c=[...i].some(l=>l.ax==="x"?l.a0===Yt.x0&&l.c>=Yt.z0:l.a0===Yt.z0&&(l.c===Yt.x0||l.c===Yt.x1));else if(o.seg){if(c=i.has(o.seg),c&&!a.includes(o.seg)&&!r){let l=o.seg.ax==="x"?{x:o.a,z:o.seg.c}:{x:o.seg.c,z:o.a};c=Math.hypot(l.x-n,l.z-t)<130}}else{let l=Te[o.node];c=s.has(o.node)||Math.abs(l.x-n)<11||Math.abs(l.z-t)<11,c&&=Math.hypot(l.x-n,l.z-t)<e}o.g.visible=c}}var yr,Ba,Bp;function nM(){yr=$n(new Qt(new ir(260,260,170,64,1,!0),new Ge({side:rn,uniforms:_e,depthWrite:!1,vertexShader:Tu,fragmentShader:pc+`varying vec2 vUv; varying vec3 vP; uniform float time; uniform vec3 fogC;
    float tower(vec2 p, float w, float s, out vec2 cell){ float i = floor(p.x/w), h = h1(vec2(i,s)), g = step(.12,h1(vec2(i,s+3.))); cell = vec2(p.x-i*w,p.y); float hh = (18.+h*h*62.)*g; float st = step(.55,h1(vec2(i,s+9.))); hh -= st*step(w*.28,abs(cell.x-w*.5))*hh*.22; return hh; }
    void main(){ vec2 p = vec2(vUv.x*1540.,vP.y); vec3 c = mix(fogC*2.6,vec3(.010,.011,.030),smoothstep(0.,95.,p.y)); float cl = fbm(p*vec2(.018,.035)+vec2(time*.006,0.)); c += vec3(.075,.030,.085)*smoothstep(.35,.8,cl)*smoothstep(110.,12.,p.y);
      for(int k=0;k<3;k++){ float f = float(k), w = 17.-f*3.; vec2 q; float hh = tower(p+vec2(f*37.,0.),w,f*5.+1.,q)*(1.25-f*.22); float in_ = step(p.y,hh)*step(.6,q.x)*step(q.x,w-.6); vec3 b = mix(vec3(.030,.026,.062),vec3(.010,.010,.022),f*.5);
        vec2 g = vec2(1.5,2.2), id = floor(p/g)+f*31., u = fract(p/g); float on = step(.62,h1(id))*step(.22,u.x)*step(u.x,.80)*step(.25,u.y)*step(u.y,.75)*step(p.y,hh-2.5); vec3 wc = mix(vec3(1.,.66,.34),vec3(.55,.72,1.),step(.72,h1(id+5.))); b += wc*on*(.10+.42*h1(id+2.))*(.45+f*.35);
        c = mix(c,b,in_); float rd = length(vec2(q.x-w*.5,p.y-hh-1.2)); c += vec3(1.,.08,.06)*smoothstep(.9,.1,rd)*step(24.,hh)*(.6+.6*sin(time*2.+h1(vec2(floor((p.x+f*37.)/w),f))*20.)); }
      gl_FragColor = vec4(c,1.); }`})),-10),yr.position.y=60,yr.frustumCulled=!1}var Sc=(n,t)=>{let e=new da,i=new Nn(1,1);e.index=i.index,e.setAttribute("position",i.attributes.position),e.setAttribute("uv",i.attributes.uv);for(let[s,r]of t)e.setAttribute(s,new ps(new Float32Array(n*r),r).setUsage(ba));return e.instanceCount=n,e.boundingSphere=new hi(new O,1e5),e};function iM(){let n=Pi?900:1700,t=Sc(n,[["seed",4]]),e=t.attributes.seed.array;for(let i=0;i<e.length;i++)e[i]=Math.random();Ba=$n(new Qt(t,Ji(`attribute vec4 seed; varying vec2 vUv; varying float vA; uniform float time, mir; uniform vec3 drift; void main(){ vUv = uv; vec3 b = vec3(26.,12.,26.); vec3 o = vec3(seed.x*b.x, fract(seed.y-time*(1.15+seed.w*.35)), seed.z*b.z); vec3 c = cameraPosition;
      vec3 p = vec3(c.x-13.+mod(o.x-c.x,b.x), o.y*b.y, c.z-13.+mod(o.z-c.z,b.z)); vec3 dir = normalize(vec3(.05,1.,0.)-drift*.022); float L = .34+seed.w*.38; vec3 side = normalize(cross(dir,cameraPosition-p)); p += dir*position.y*L+side*position.x*.011; vA = smoothstep(1.2,3.5,distance(cameraPosition,p))*(.5+.5*seed.w); p.y *= mir; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,"varying vec2 vUv; varying float vA; void main(){ float a = smoothstep(.5,0.,abs(vUv.x-.5))*smoothstep(0.,.3,vUv.y)*smoothstep(1.,.6,vUv.y); gl_FragColor = vec4(vec3(.62,.66,.86)*a*vA*.24,1.); }",{uniforms:{drift:{value:new O}}})),6),Ba.frustumCulled=!1,qi.add(Ba)}var Gp="attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*modelMatrix*vec4(at.xyz,1.); v.z += .3; v.xy += position.xy*at.w; gl_Position = projectionMatrix*v; }",Vp="varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); gl_FragColor = vec4(vC.rgb*vC.a*(pow(max(1.-d,0.),3.)*.5+pow(max(1.-d,0.),14.)*1.4),1.); }";function sM(){let n=Ts.filter(e=>!e.twin),t=Sc(n.length,[["at",4],["co",4]]);n.forEach((e,i)=>{t.attributes.at.array.set([e.x,e.y+.02,e.z,2.5],i*4),t.attributes.co.array.set([1,.68,.38,1],i*4)}),Bp=$n(new Qt(t,Ji(Gp,Vp)),5),Bp.frustumCulled=!1}function Hp(n){let t=Sc(n,[["at",4],["co",4]]),e=$n(new Qt(t,Ji(Gp,Vp)),6);e.frustumCulled=!1;let i=0;return{begin(){i=0},put(s,r,a,o,c,l,h,u=1){i<n&&(t.attributes.at.array.set([s,r,a,o],i*4),t.attributes.co.array.set([c,l,h,u],i++*4))},end(){t.instanceCount=i,t.attributes.at.needsUpdate=t.attributes.co.needsUpdate=!0}}}function Wp(n=420){let t=Sc(n,[["at",4],["co",4]]),e=t.attributes.at.array,i=t.attributes.co.array,s=$n(new Qt(t,Ji("attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*modelMatrix*vec4(at.xyz,1.); v.xy += position.xy*at.w*smoothstep(-1.2,-2.6,v.z); gl_Position = projectionMatrix*v; }","varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); float s = vC.a>1.5 ? smoothstep(1.,.8,max(abs(vUv.x),abs(vUv.y)*1.6))*(vC.a-2.) : (pow(max(1.-d,0.),2.)+pow(max(1.-abs(vUv.x)*7.,0.),2.)*max(1.-abs(vUv.y),0.)*.6+pow(max(1.-abs(vUv.y)*7.,0.),2.)*max(1.-abs(vUv.x),0.)*.6)*vC.a; gl_FragColor = vec4(vC.rgb*s,1.); }")),7);s.frustumCulled=!1;let r=Array.from({length:n},()=>({t:0})),a=0;return{spark(o,c,l,h,u,d,f,x,y,m={}){let g=r[a=(a+1)%n];Object.assign(g,{x:o,y:c,z:l,vx:h,vy:u,vz:d,size:f,life:x,t:x,c:y,g:m.g??6,sq:m.sq||0,drag:m.drag||0})},step(o){for(let c=0;c<n;c++){let l=r[c];if(l.t<=0){e[c*4+3]=0;continue}l.t-=o,l.vy-=l.g*o;let h=Math.exp(-l.drag*o);l.vx*=h,l.vy*=h,l.vz*=h,l.x+=l.vx*o,l.y=Math.max(.03,l.y+l.vy*o),l.z+=l.vz*o;let u=Math.max(0,l.t/l.life);e.set([l.x,l.y,l.z,l.size*(l.sq?1:.4+.6*u)],c*4),i.set([...l.c,l.sq?2+Math.min(1,u*3):u],c*4)}t.attributes.at.needsUpdate=t.attributes.co.needsUpdate=!0}}}function Xp(n=90){let t=new ms(new Nn(1,1).rotateX(-Math.PI/2),new Ge({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"varying vec2 vUv; varying float vA; void main(){ vUv = uv*2.-1.; vA = instanceMatrix[1][1]; vec4 p = instanceMatrix*vec4(position,1.); gl_Position = projectionMatrix*viewMatrix*modelMatrix*p; }",fragmentShader:"varying vec2 vUv; varying float vA; void main(){ vec2 q = abs(vUv); float d = length(max(q-.45,0.))/.55; gl_FragColor = vec4(0.,0.,0.,vA*pow(max(1.-d,0.),1.6)); }"}),n);t.frustumCulled=!1,$n(t,1),qi.add(t);let e=0,i=new xe;return{begin(){e=0},put(s,r,a,o,c,l,h=0){if(e>=n)return;let u=Math.cos(h),d=Math.sin(h);i.set(u*o,0,d*c,s,0,l,0,r,-d*o,0,u*c,a,0,0,0,1),t.setMatrixAt(e++,i)},end(){t.count=e,t.instanceMatrix.needsUpdate=!0}}}var rM=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle="rgba(12,8,30,.92)",i.beginPath(),i.roundRect(20,20,216,216,52),i.fill(),i.lineWidth=12,i.strokeStyle=t,i.shadowColor=t,i.shadowBlur=16,i.stroke(),i.shadowBlur=0,i.save(),n(i,t),i.restore();let s=new Kr(e);return s.colorSpace=en,s.anisotropy=4,s},aM={pizza:n=>{n.translate(128,132),n.rotate(.35),n.fillStyle="#e9a13a",n.beginPath(),n.moveTo(0,72),n.lineTo(-62,-46),n.quadraticCurveTo(0,-84,62,-46),n.fill(),n.fillStyle="#ffd873",n.beginPath(),n.moveTo(0,60),n.lineTo(-48,-34),n.quadraticCurveTo(0,-58,48,-34),n.fill(),n.fillStyle="#d8301f";for(let[t,e,i]of[[-18,-22,13],[20,-14,12],[0,18,11]])n.beginPath(),n.arc(t,e,i,0,7),n.fill()},taxi:n=>{n.fillStyle="#ffd23c",n.beginPath(),n.roundRect(56,118,144,50,14),n.fill(),n.beginPath(),n.moveTo(80,120),n.lineTo(98,82),n.lineTo(158,82),n.lineTo(178,120),n.fill(),n.fillStyle="#171230",n.fillRect(101,91,24,27),n.fillRect(131,91,24,27);for(let t of[90,166])n.beginPath(),n.arc(t,170,17,0,7),n.fill();n.fillStyle="#fff",n.fillRect(110,66,36,14);for(let t=0;t<9;t++)t%2&&(n.fillStyle="#171230",n.fillRect(56+t*16,134,16,10))},race:n=>{n.fillStyle="#fff",n.fillRect(72,62,10,136);for(let t=0;t<5;t++)for(let e=0;e<4;e++)n.fillStyle=(t+e)%2?"#171230":"#fff",n.fillRect(82+t*21,66+e*21,21,21)},bank:n=>{n.fillStyle="#eafff4",n.beginPath(),n.moveTo(128,58),n.lineTo(200,100),n.lineTo(56,100),n.fill();for(let t of[70,102,134,166])n.fillRect(t,108,20,58);n.fillRect(56,172,144,18)},garage:n=>{n.translate(128,128),n.rotate(-.75),n.fillStyle="#efe6ff",n.beginPath(),n.roundRect(-12,-30,24,104,12),n.fill(),n.beginPath(),n.arc(0,-44,34,0,7),n.fill(),n.fillStyle="#171230",n.fillRect(-13,-86,26,44)},drop:n=>{n.fillStyle="#fff",n.beginPath(),n.moveTo(128,66),n.lineTo(196,126),n.lineTo(60,126),n.fill(),n.fillRect(78,124,100,62),n.fillStyle="#d8301f",n.fillRect(114,142,28,44)}};function Ki(n,t,e,i=4){let s=new De,r={value:new O(...t)},a={value:1},o={side:an,uniforms:{col:r,pulse:a}},c=new Qt(new ir(i*.8,i*.8,1,36,1,!0),Ji(Tu,"varying vec2 vUv; varying vec3 vP; uniform vec3 col; uniform float pulse, time; void main(){ float y = vUv.y, s = .6+.4*sin(vUv.x*75.4+time*1.3); gl_FragColor = vec4(col*pow(1.-y,2.2)*(.30+.22*s)*pulse,1.); }",o));c.scale.y=7,c.position.y=3.55;let l=new Qt(new Nn(i*2.3,i*2.3).rotateX(-Math.PI/2),Ji(Tu,"varying vec2 vUv; varying vec3 vP; uniform vec3 col; uniform float pulse, time; void main(){ vec2 q = (vUv-.5)*2.3; float d = length(q), a = atan(q.y,q.x); float e = smoothstep(.10,.0,abs(d-.90))*(.65+.35*step(0.,sin(a*8.+time*1.6))); float w = fract(d-time*.45); gl_FragColor = vec4(col*(e*1.3+smoothstep(.8,1.,w)*.35*step(d,.86)+.14*step(d,.9))*pulse,1.); }",o));l.position.y=.19;let h=new Qt(new Nn(2.1,2.1),new Ge({transparent:!0,uniforms:{..._e,map:{value:rM(aM[n],e)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; vec4 v = viewMatrix*modelMatrix*vec4(0.,0.,0.,1.); float s = clamp(-v.z*.045,1.,2.6); v.xy += position.xy*s*vec2(1.,1.); gl_Position = projectionMatrix*v; }",fragmentShader:"varying vec2 vUv; uniform sampler2D map; void main(){ vec4 t = texture2D(map,vUv); gl_FragColor = vec4(t.rgb*1.5,t.a); }"}));return h.position.y=5.2,s.add(l,c,h),h.renderOrder=8,c.renderOrder=l.renderOrder=4,qi.add(l),qi.add(h),s.traverse(u=>u.frustumCulled=!1),$n(s),s.userData.pulse=a,s.userData.face=h,s.visible=!1,s}var As=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function Eu(n={}){return{x:0,z:0,y:0,h:0,vx:0,vz:0,vy:0,vf:0,vl:0,steer:0,air:!1,airT:0,pitch:0,roll:0,spin:0,bob:0,top:17,acc:13,grip:7.5,r:.92,hl:1.02,...n}}var Au=[],qp=1e9,Yp=1e9;function Ru(n,t,e,i){let s=-Math.sin(n.h),r=-Math.cos(n.h),a=Math.cos(n.h),o=-Math.sin(n.h),c=n.vx*s+n.vz*r,l=n.vx*a+n.vz*o;n.steer=pn(n.steer,t.steer,1-Math.exp(-(Math.abs(t.steer)>Math.abs(n.steer)?9:13)*e));let h=n.top+(t.boost?8.5:0),u=Math.abs(c);if(n.drift=t.drift&&u>5&&!n.air,n.air)n.h+=n.steer*.6*e;else{t.gas&&(c+=(t.boost?26:n.acc)*Math.max(-1,1-c/h)*e*(c<0?2.2:1)),t.brake&&(c=c>.3?Math.max(0,c-27*e):Math.max(-6.5,c-9*e)),!t.gas&&!t.brake&&(c*=Math.exp(-.75*e)),c>h&&(c=pn(c,h,1-Math.exp(-2.5*e))),n.drift&&(c*=Math.exp(-.42*e));let _=3.1*Math.min(u/5.5,1)/(1+u*.05)*Math.sign(c||1)*(n.drift?1.42:1);n.h+=n.steer*_*e,n.yaw=n.steer*_;let A=n.drift?1.9:n.grip,S=l;l*=Math.exp(-A*e),c+=Math.sign(c)*(Math.abs(S)-Math.abs(l))*.35}let d=-Math.sin(n.h),f=-Math.cos(n.h),x=Math.cos(n.h),y=-Math.sin(n.h);if(!n.air){let _=n.vx,A=n.vz}n.vf=c,n.vl=l,n.vx=s*c+a*l,n.vz=r*c+o*l;let m=n.x,g=n.z;if(n.x+=n.vx*e,n.z+=n.vz*e,n.main&&Math.hypot(n.x-qp,n.z-Yp)>5){qp=n.x,Yp=n.z,Au.length=0;for(let _ of[$i,yc])for(let A of _)n.x>A[0]-9&&n.x<A[1]+9&&n.z>A[2]-9&&n.z<A[3]+9&&Au.push(A)}for(let _ of n.main?Au:$i)for(let A of[1,-1]){let S=n.x+d*n.hl*A,p=n.z+f*n.hl*A,b=ve(S,_[0],_[1]),L=ve(p,_[2],_[3]),R=S-b,P=p-L,D=Math.hypot(R,P);if(!(D>=n.r)){if(D<1e-4){let I=[S-_[0],_[1]-S,p-_[2],_[3]-p],B=I.indexOf(Math.min(...I));R=B===0?-1:B===1?1:0,P=B===2?-1:B===3?1:0,D=-I[B]}else R/=D,P/=D;n.y>1&&_[1]-_[0]<3&&_[3]-_[2]<4||Zp(n,R,P,n.r-D,A,.28,i)}}let w=Mc(n.x,n.z);if(!n.air){let _=w.y-n.y;if(w.ramp&&_>.5)n.x=m,n.z=g,Zp(n,-w.ramp.fx*-1,-w.ramp.fz*-1,0,1,.4,i);else if(w.ramp){let A=w.slope*(d*w.ramp.fx+f*w.ramp.fz);n.vy=Math.max(0,A*n.vf),n.y=Math.max(w.y,n.y-9*e),n.on=A}else _<-.25?(n.air=!0,n.airT=0,n.on=0):(n.y=pn(n.y,w.y,1-Math.exp(-18*e)),Math.abs(_)>.08&&(n.bob=Math.min(1,Math.abs(n.vf)/14)),n.vy=0,n.on=0)}n.landed=0,n.air&&(n.airT+=e,n.vy-=17*e,n.y+=n.vy*e,n.y<=w.y&&n.vy<0&&(w.y-n.y>.7&&w.ramp?(n.x=m,n.z=g,n.vx*=.3,n.vz*=.3):(n.y=w.y,n.air=!1,n.landed=n.airT,n.bob=1.6,n.vy=0))),n.bob*=Math.exp(-6*e);let T=n.air?ve(n.vy*.035,-.18,.3):n.on?Math.atan(n.on):ve((t.gas?1-c/h:0)*.045-(t.brake&&c>2?.055:0),-.07,.07);n.pitch=pn(n.pitch,T,1-Math.exp(-(n.on?16:7)*e)),n.roll=pn(n.roll,ve(n.steer*u*-.0052-l*.006,-.13,.13),1-Math.exp(-8*e)),n.spin-=c*e/.33}function Zp(n,t,e,i,s,r,a){n.x+=t*i,n.z+=e*i;let o=n.vx*t+n.vz*e;if(o<0){n.vx-=t*o*(1+r),n.vz-=e*o*(1+r);let c=-e,l=t,h=n.vx*c+n.vz*l;n.vx-=c*h*.1*Math.min(1,-o/6),n.vz-=l*h*.1*Math.min(1,-o/6);let u=(Math.cos(n.h)*t-Math.sin(n.h)*e)*s;n.h+=-u*Math.min(-o,8)*.012,a?.(-o,t,e)}}var oM=3.9,lM={taxi:{l:2.25,w:.95,v:8.2},van:{l:2.5,w:1.02,v:7.4},bus:{l:4.7,w:1.12,v:6.4}},bc=(n,t,e)=>Fn(n,e,(n.ax==="x"?1:-1)*t*oM),$p=(n,t)=>t>0?[n.a0+Ee,n.a1-Ee]:[n.a1-Ee,n.a0+Ee];function Kp(n,t){let e=[];return n.map(i=>{let s,r,a,o,c=0;do s=ke[Math.floor(t()*ke.length)],r=t()<.5?1:-1,a=s.a0+Ee+4+t()*(s.len-2*Ee-8),o=bc(s,r,a);while(c++<60&&e.some(u=>Math.hypot(u.x-o.x,u.z-o.z)<20));e.push(o);let l=lM[i],h={kind:i,...l,seg:s,dir:r,a,turn:null,x:o.x,z:o.z,h:0,sp:l.v*.7,ox:0,oz:0,ux:0,uz:0,tilt:0,wait:0,stun:0,near:9};return h.h=s.ax==="x"?r>0?-Math.PI/2:Math.PI/2:r>0?Math.PI:0,h})}var Jp=(n,t)=>{let e=1-t,{p:i,m:s,q:r}=n;return{x:e*e*i.x+2*t*e*s.x+t*t*r.x,z:e*e*i.z+2*t*e*s.z+t*t*r.z}};function Cu(n,t,e,i){for(let s of n){let r=-Math.sin(s.h),a=-Math.cos(s.h),o=s.v*(s.turn?.72:1),c=!1;for(let f of[...n,t]){if(f===s)continue;let x=f.x-s.x,y=f.z-s.z;if(Math.abs(x)>22||Math.abs(y)>22)continue;let m=x*r+y*a,g=Math.abs(x*a-y*r),w=m-s.l-(f.l||1.9);if(m>0&&g<1.9&&w<6){if(!(Math.cos((f.h||0)-s.h)>-.4||f===t)&&g>1.6)continue;o=Math.min(o,Math.max(0,w-1.6)*1.7),w<2.4&&(c=f)}}c?(s.wait+=e,c===t&&s.wait>1.4&&!s.honk&&(s.honk=1,s.toot=1),s.wait>3.4&&c!==t&&(o=s.v*.55)):(s.wait=Math.max(0,s.wait-e*2),s.wait===0&&(s.honk=0)),s.stun>0&&(s.stun-=e,o=0),s.brake=o<s.sp-.6,s.sp+=ve(o-s.sp,-16*e,5*e);let l=s.sp*e,h,u,d;if(s.turn){let f=s.turn;f.u=Math.min(1,f.u+l/f.len);let x=Jp(f,f.u),y=Jp(f,Math.min(1.02,f.u+.02));h=x.x,u=x.z,d=Math.atan2(-(y.x-x.x),-(y.z-x.z)),f.u>=1&&(s.seg=f.o.seg,s.dir=f.o.dir,s.a=f.b,s.turn=null)}else{s.a+=l*s.dir;let f=$p(s.seg,s.dir)[1];if((f-s.a)*s.dir<=0){let y=s.dir>0?s.seg.n1:s.seg.n0,m=Te[y].out.filter(S=>S.seg!==s.seg),g=m[Math.floor(i()*m.length)],w=bc(s.seg,s.dir,f),T=$p(g.seg,g.dir)[0],_=bc(g.seg,g.dir,T),A=s.seg.ax===g.seg.ax?{x:(w.x+_.x)/2,z:(w.z+_.z)/2}:s.seg.ax==="x"?{x:_.x,z:w.z}:{x:w.x,z:_.z};s.turn={p:w,q:_,m:A,o:g,b:T,u:0,len:Math.hypot(w.x-A.x,w.z-A.z)*.8+Math.hypot(_.x-A.x,_.z-A.z)*.8+1}}let x=bc(s.seg,s.dir,s.a);h=x.x,u=x.z,d=s.seg.ax==="x"?s.dir>0?-Math.PI/2:Math.PI/2:s.dir>0?Math.PI:0}s.h+=As(d-s.h)*(1-Math.exp(-14*e)),s.ux*=Math.exp(-4*e),s.uz*=Math.exp(-4*e),s.ox+=s.ux*e,s.oz+=s.uz*e,s.stun<=0&&(s.ox*=Math.exp(-1.5*e),s.oz*=Math.exp(-1.5*e)),s.x=h+s.ox,s.z=u+s.oz,s.tilt*=Math.exp(-4*e)}}function wc(n,t,e,i){let s=n.r+t.w;if(Math.abs(t.x-n.x)>9||Math.abs(t.z-n.z)>9||n.y>1.5)return;let r=-Math.sin(t.h),a=-Math.cos(t.h),o=t.l>3?4:3,c=-Math.sin(n.h)*n.hl,l=-Math.cos(n.h)*n.hl,h=99;for(let u=0;u<o;u++){let d=(u/(o-1)*2-1)*(t.l-t.w*.9),f=t.x+r*d,x=t.z+a*d;for(let y of[1,-1]){let m=n.x+c*y-f,g=n.z+l*y-x,w=Math.hypot(m,g)||.01;if(h=Math.min(h,w-s),w>=s)continue;let T=m/w,_=g/w,A=n.vx-(t.vx??r*t.sp),S=n.vz-(t.vz??a*t.sp),p=A*T+S*_;if(n.x+=T*(s-w),n.z+=_*(s-w),p<0){let b=t.kind==="bus"?.15:.42;n.vx-=T*p*(1.25-b*.3),n.vz-=_*p*(1.25-b*.3),t.vx!==void 0?(t.vx+=T*p*b*1.5,t.vz+=_*p*b*1.5):(t.ux+=T*p*b,t.uz+=_*p*b,p<-2.5&&(t.stun=1.2,t.toot=1)),t.tilt=ve(p*.02,-.12,0)*Math.sign(T*a-_*r||1);let L=(Math.cos(n.h)*T-Math.sin(n.h)*_)*y;n.h-=L*Math.min(-p,8)*.015,i?.(-p,T,_,t)}}}return h}function jp(n,t,e,i,s){n.think=(n.think||0)-e,n.think<=0&&(n.think=.35,n.path=vr(n,t));let r=Math.hypot(t.x-n.x,t.z-n.z),a=n.path?.[0];a&&Math.hypot(a.x-n.x,a.z-n.z)<9&&(n.path.shift(),a=n.path[0]);let o=a||{x:t.x+t.vx*.25,z:t.z+t.vz*.25},c=o.x-n.x,l=o.z-n.z;if(a){let d=Math.hypot(c,l)||1;c+=-l/d*2.6,l+=(o.x-n.x)/d*2.6}let h=As(Math.atan2(-c,-l)-n.h),u=Math.abs(h)>.7&&n.vf>8;return n.back=Math.max(0,(n.back||0)-e),Math.abs(n.vf)<.8&&r>5?n.stuck=(n.stuck||0)+e:n.stuck=0,n.stuck>.8&&(n.back=.9,n.stuck=0),n.top=i+(r>45?2:r<12?-2.2:0),Ru(n,n.back?{gas:0,brake:1,steer:ve(-h*2,-1,1)}:{gas:r>4.2&&!u,brake:u,steer:ve(h*2.2,-1,1),drift:Math.abs(h)>.6},e,s),r}var Ve=Math.sin,cM=Math.cos;function Qp(n){let t=ws(),e=ws({refk:".55"});e.defines.FACE=1,e.defines.FACEV="0.",e.uniforms.blink={value:0},e.uniforms.mouth={value:1},e.uniforms.look={value:0},e.fragmentShader=e.fragmentShader.replace("uniform vec3 mood;","uniform vec3 mood; uniform float blink, mouth, look;").replace("float bl = FACEV;","").replace("vec3 teal = vec3(.20,.92,.80);",`
    vec3 teal = vec3(.10,.90,.74); q.x -= look*.12; vec2 e = vec2(abs(q.x)-.40, q.y-.12); float open = mix(1.,.10,blink); if(mouth<-.5){ vec2 k = abs(vec2(e.x+e.y,e.x-e.y))*.707; em += teal*4.*(smoothstep(.045,.02,min(k.x,k.y))*smoothstep(.20,.17,length(e))); }
    else { float eye = smoothstep(1.06,.94,length(e/vec2(.155,.215*open))); float hi = smoothstep(1.15,.85,length((vec2(q.x-sign(q.x)*.40-.05,e.y-.09))/vec2(.055,.055)))*step(blink,.5); em += teal*eye*3.2+vec3(1.)*hi*3.; }
    vec2 mq = vec2(q.x,q.y+.24); float mo = mouth>0. ? step(mq.y,.02+mq.x*mq.x*.25)*smoothstep(1.06,.94,length(vec2(mq.x/.20,(mq.y-.02)/(.10+.13*mouth)))) : smoothstep(.035,.015,abs(length(mq+vec2(0.,.16))-.16))*step(-.09,mq.y); em += teal*mo*3.; em = mix(em, vec3(1.,.22,.35)*2.2, (mouth>0.?1.:0.)*smoothstep(1.1,.9,length((mq+vec2(0.,.17*mouth+.02))/vec2(.10,.055)))*mo);
    em += vec3(1.,.16,.30)*.55*smoothstep(1.08,.92,length(vec2(abs(q.x)-.70,q.y+.17)/vec2(.17,.105)));`);let i=R=>new Qt(n[R],R==="face"?e:t),s=(R,P,D,I,...B)=>{let z=new De;return z.position.set(P,D,I),z.add(...B),R.add(z),z},r=new De,a=new De,o=new De;r.add(a),a.position.y=.7,a.add(o),o.position.y=-.17;let c=s(o,0,0,0,i("torso")),l=s(c,0,.5,0,i("head"),i("face")),h=R=>{let P=s(c,R*.235,.37,0,i("uarm")),D=s(P,0,-.17,0,i("farm"));return[P,D]},u=R=>{let P=s(o,R*.105,.02,0,i("thigh")),D=s(P,0,-.2,0,i("shin"));return[P,D]},[d,f]=h(-1),[x,y]=h(1),[m,g]=u(-1),[w,T]=u(1),_={run:0,air:0,slide:0,hover:0,wave:0,cheer:0,fall:0,idle:1},A={},S=2,p=0,b=0,L=(R,P,D,I=14)=>_[R]=pn(_[R],P,1-Math.exp(-I*D));return{R:r,spin:a,mats:[t,e],hot:[c,l],footfall:0,update(R,P,D){let I=R.mode;L("run",I==="run"?1:0,P),L("air",I==="jump"||I==="hover"?1:0,P,18),L("hover",I==="hover"?1:0,P,12),L("slide",I==="slide"?1:0,P,20),L("wave",I==="wave"?1:0,P,8),L("cheer",I==="cheer"?1:0,P,7),L("fall",I==="fall"?1:0,P,11),L("idle",["idle","wave"].includes(I)?1:0,P,8);let B=Math.floor(p/Math.PI);p+=P*(R.speed*.62+3.2)*(_.run>.02?1:0),this.footfall=I==="run"&&Math.floor(p/Math.PI)!==B?1:0;let z=p,q=_.run,V=Math.abs(Ve(z))*.085*q,j=Ve(D*2.4)*.012*_.idle,Y=Math.abs(Ve(D*7))*.2*_.cheer;b=pn(b,ve(R.dx,-1,1),1-Math.exp(-12*P)),o.position.y=-.17+V+j+Y-_.slide*.3-_.fall*.34+Ve(D*9)*.02*_.hover,o.rotation.set(-.2*q-.1*_.air-.28*_.hover+1.02*_.slide+1.25*_.fall,Ve(z)*.1*q-b*.35,-b*.2+Ve(z)*.035*q),c.rotation.set(0,-Ve(z)*.22*q+Ve(D*3.5)*.1*_.cheer,Ve(D*3.5)*.06*_.cheer),l.rotation.set(.16*q+.14*_.hover-.75*_.slide-.5*_.fall+Ve(z*2)*.035*q+Ve(D*1.3)*.03*_.idle,Ve(z)*.1*q+Ve(D*.7)*.12*_.idle,-b*.16+Ve(D*3.5)*.1*_.cheer+.1*_.wave*Ve(D*2));let tt=(Ht,Z,ct)=>{let At=Ve(ct),Ut=cM(ct);Ht.rotation.set(q*(At*.95+.18)+_.air*(ct===z?.95:-.35)*(1-_.hover*.55)+_.slide*(ct===z?.52:.25)+.2*_.fall,0,0),Z.rotation.x=-q*Math.max(.12,.75-Ut*.85)-_.air*(ct===z?1.25:.75)*(1-_.hover*.5)-_.slide*(ct===z?.15:.75)-.7*_.fall};tt(m,g,z),tt(w,T,z+Math.PI);let lt=(Ht,Z,ct,At)=>{let Ut=Ve(ct+Math.PI),mt=At>0?_.wave:0;Ht.rotation.set(q*Ut*1*(1-mt)+_.air*.5-_.slide*.9+_.fall*2.4+_.cheer*.25,0,At*(.16+q*.1+_.idle*.06+_.air*1.05+_.hover*.3*Ve(D*16)+_.slide*.5+_.cheer*(2.45+.3*Ve(D*7))+mt*2.15)),Z.rotation.set(q*(1.45+Ut*.25)+.35*_.idle*(1-mt)+_.air*.5+_.slide*.6,0,mt*(.75+.55*Ve(D*9))*At+_.cheer*.2*At)};lt(d,f,z,-1),lt(x,y,z+Math.PI,1),S-=P,S<-.14&&(S=1.6+Math.random()*2.6);let bt=e.uniforms;bt.blink.value=S<0?1:0,bt.mouth.value=I==="fall"?-1:pn(bt.mouth.value<0?0:bt.mouth.value,_.cheer>.5||_.wave>.5?1:I==="hover"||I==="jump"?.85:.45,.2),bt.look.value=Ve(D*.8)*.6*_.idle}}}var yn,Nt,Tc,On,jn,ka,Ii=!0,Ke=null,tn=0,Ac=0,hM,uM=n=>440*2**((n-69)/12),ie={get on(){return Ii},start(){if(Nt){Nt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Nt=new n,Tc=Nt.createDynamicsCompressor();let t=Nt.createGain();t.gain.value=.8,Tc.connect(t).connect(Nt.destination),On=Nt.createGain(),On.gain.value=Ii?.34:0,jn=Nt.createGain(),jn.gain.value=Ii?.7:0,On.connect(Tc),jn.connect(Tc),ka=Nt.createBuffer(1,Nt.sampleRate*2,Nt.sampleRate);let e=ka.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;hM=setInterval(mM,60)},toggle(){return Ii=!Ii,Nt&&(On.gain.setTargetAtTime(Ii?.34:0,Nt.currentTime,.05),jn.gain.setTargetAtTime(Ii?.7:0,Nt.currentTime,.05)),Ii},sleep(n){Nt&&(n?Nt.suspend():Nt.resume())},play(n){Ke=pM[n],Ac=0,Nt&&(tn=Nt.currentTime+.1),dM(n)},stop(){Ke=null},duck(n){Nt&&Ii&&On.gain.setTargetAtTime(n?.12:.34,Nt.currentTime,.15)},coin(n){let t=79+[0,2,4,7,9,12,14,16][Math.min(n,7)];Jn(t,.09,"square",.1),Jn(t+5,.22,"triangle",.22,.055)},jump(){Es(260,620,.2,"triangle",.28),Kn(.12,1800,.07)},hover(){Kn(.32,900,.22),Es(180,330,.3,"sawtooth",.05)},slide(){Kn(.45,1300,.24,400)},land(){Es(130,60,.12,"sine",.5)},lane(){Kn(.1,2400,.09)},step(n){Es(n?150:170,80,.05,"sine",.11),Kn(.035,3800,.035)},bump(n){Es(150,45,.22,"sine",.3+n*.5),Kn(.16+n*.2,900,.2+n*.5,220)},beep(n){Jn(n?84:72,n?.5:.16,"square",.12)},bad(){[64,60,55].forEach((n,t)=>Jn(n,.3,"sawtooth",.1,t*.14))},cash(){[76,81,88].forEach((n,t)=>Jn(n,.28,"triangle",.26,t*.07)),Kn(.18,6e3,.12)},motor(n,t,e,i){if(!Nt)return;let s=Nt.currentTime;if(!yn){yn={};let o=yn.g=Nt.createGain(),c=yn.f=Nt.createBiquadFilter();c.type="lowpass",c.Q.value=2,o.gain.value=0,yn.o=[1,1.005,.5].map((y,m)=>{let g=Nt.createOscillator();return g.type=m===2?"square":"sawtooth",g.connect(c),g.start(),[g,y]}),c.connect(o).connect(jn);let l=Nt.createBufferSource(),h=Nt.createBiquadFilter(),u=yn.h=Nt.createGain();l.buffer=ka,l.loop=!0,h.type="bandpass",h.frequency.value=1500,h.Q.value=3,u.gain.value=0,l.connect(h).connect(u).connect(jn),l.start();let d=yn.s=Nt.createOscillator(),f=yn.sg=Nt.createGain(),x=Nt.createBiquadFilter();d.type="square",x.type="lowpass",x.frequency.value=1400,f.gain.value=0,d.connect(x).connect(f).connect(jn),d.start()}let r=n<1?0:n%6.5/6.5,a=46+Math.min(n,30)*1.5+r*34;for(let[o,c]of yn.o)o.frequency.setTargetAtTime(a*c,s,.05);yn.f.frequency.setTargetAtTime(260+Math.max(0,t)*520+n*22,s,.08),yn.g.gain.setTargetAtTime(t<0?0:.055+t*.045,s,.08),yn.h.gain.setTargetAtTime(e*.3,s,.05),yn.s.frequency.setTargetAtTime(Math.floor(s*2.2)%2?620:830,s,.02),yn.sg.gain.setTargetAtTime(i*.055,s,.1)},crash(){Es(190,38,.55,"sawtooth",.3),Kn(.6,700,.75,160),Es(90,30,.7,"sine",.8)},save(){[67,71,74,79].forEach((n,t)=>Jn(n,.25,"triangle",.24,t*.05)),Kn(.25,1e3,.3)},power(){[72,76,79,84,88].forEach((n,t)=>Jn(n,.22,"square",.09,t*.055))},win(){[[0,72],[.12,76],[.24,79],[.36,84],[.6,79],[.72,84],[.84,88]].forEach(([n,t])=>{Jn(t,.5,"triangle",.3,n),Jn(t-12,.5,"sawtooth",.05,n)})},horn(){[55,59].forEach(n=>Jn(n,.35,"sawtooth",.09))},click(){Jn(84,.06,"triangle",.15)}};function Ec(n,t,e,i,s){n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(8e-4,t+e+s)}function Jn(n,t,e,i,s=0,r=jn,a){if(!Nt)return;let o=Nt.currentTime+s;za(n,o,t,e,i,r,a)}function za(n,t,e,i,s,r,a){let o=Nt.createOscillator(),c=Nt.createGain();o.type=i,o.frequency.value=uM(n),Ec(c,t,.006,s,e);let l=c;if(a){let h=Nt.createBiquadFilter();h.type="lowpass",h.Q.value=4,h.frequency.setValueAtTime(a*2.4,t),h.frequency.exponentialRampToValueAtTime(a,t+e),c.connect(h),l=h}o.connect(c),l.connect(r),o.start(t),o.stop(t+e+.1)}function Es(n,t,e,i,s){if(!Nt)return;let r=Nt.currentTime,a=Nt.createOscillator(),o=Nt.createGain();a.type=i,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(t,r+e),Ec(o,r,.006,s,e),a.connect(o).connect(jn),a.start(r),a.stop(r+e+.1)}function Kn(n,t,e,i,s=Nt?.currentTime,r=jn,a="bandpass"){if(!Nt)return;let o=Nt.createBufferSource(),c=Nt.createBiquadFilter(),l=Nt.createGain();o.buffer=ka,o.loop=!0,c.type=a,c.frequency.setValueAtTime(t,s),i&&c.frequency.exponentialRampToValueAtTime(i,s+n),Ec(l,s,.008,e,n),o.connect(c).connect(l).connect(r),o.start(s,Math.random()),o.stop(s+n+.1)}var tm;function dM(n){if(!Nt)return;tm?.stop();let t=tm=Nt.createBufferSource(),e=Nt.createBiquadFilter(),i=Nt.createGain();t.buffer=ka,t.loop=!0,e.type="lowpass",e.frequency.value=5200,i.gain.value=.035,t.connect(e).connect(i).connect(jn),t.start()}var Pu=[0,7,12,15,19,15,12,7],fM=[0,7,12,16,19,16,12,7],pM={city:{bpm:116,roots:[45,41,48,43],arp:Pu,arp2:fM,min:[0],drums:!0,lead:"sawtooth",cut:1500},chase:{bpm:138,roots:[45,44,41,40],arp:Pu,arp2:Pu,min:[0,1,2,3],drums:!0,lead:"sawtooth",cut:1900}};function mM(){if(!Ke||!Nt||Nt.state!=="running"){Nt&&(tn=Math.max(tn,Nt.currentTime+.05));return}let n=60/Ke.bpm/4;for(tn<Nt.currentTime&&(tn=Nt.currentTime+.02);tn<Nt.currentTime+.2;){let t=Ac>>4,e=Ac&15,i=Ke.roots[(t>>1)%4],s=Ke.min.includes((t>>1)%4),r=s?Ke.arp:Ke.arp2;if((e%2===0||e%8===3)&&za(i-12+(e===14?12:0),tn,n*1.7,"sawtooth",Ke.soft?.16:.26,On,Ke.soft?260:340),(t>1||Ke.soft)&&za(i+12+r[e%8],tn,n*2.2,Ke.lead,Ke.soft?.13:.06,On,Ke.cut),e===0&&[0,r[3],7,12].forEach(a=>za(i+12+a,tn,n*15,"triangle",.055,On,1200)),t>3&&[0,3,6,10,12].includes(e)&&za(i+24+[12,10,7,12,14][[0,3,6,10,12].indexOf(e)]-(t>>2&1?5:0),tn,n*3,"square",Ke.soft?.02:.035,On,1900),Ke.drums&&t>0){if(e%8===0||e===10&&!Ke.soft){let a=Nt.createOscillator(),o=Nt.createGain();a.frequency.setValueAtTime(140,tn),a.frequency.exponentialRampToValueAtTime(44,tn+.12),Ec(o,tn,.003,Ke.soft?.4:.75,.2),a.connect(o).connect(On),a.start(tn),a.stop(tn+.3)}(e===4||e===12)&&Kn(.13,1700,Ke.soft?.1:.3,900,tn,On),e%2===0&&Kn(.03,8e3,e%4===2?.12:.05,0,tn,On,"highpass")}tn+=n,Ac++}}var em={street0:[[4.83,-4.21,.36,.76],[4.83,-19.5,.32,.75],[-4.82,-27.01,.36,.76],[-4.8,-44,.33,.75],[-4.75,-8,.1,.1],[-4.75,-24,.1,.1],[-4.75,-40,.1,.1],[4.75,-8,.1,.1],[4.75,-24,.1,.1],[4.75,-40,.1,.1],[-4.8,-10.4,.31,.31],[4.7,-13.4,.15,.18],[-6.35,-3.3,.33,1.67],[-4.78,-34.5,.25,.25],[6.65,-28.74,.25,.09],[6.65,-30.26,.25,.09],[-4.6,-29.6,.07,.07],[4.6,-29.6,.07,.07],[4.6,-34.4,.07,.07]],street1:[[-4.81,-13.99,.32,.76],[4.81,-34,.32,.75],[4.83,-29.51,.35,.76],[-4.83,-43.49,.34,.76],[-4.75,-8,.1,.1],[-4.75,-24,.1,.1],[-4.75,-40,.1,.1],[4.75,-8,.1,.1],[4.75,-24,.1,.1],[4.75,-40,.1,.1],[-6.21,-32.2,.01,.05],[-5.19,-32.2,.01,.05],[-6.05,-29.01,.2,.01],[-6.05,-31.59,.2,.01],[6.35,-9.05,.33,.72],[6.35,-10.95,.33,.72],[4.8,-21.6,.31,.31],[-6.65,-4.24,.25,.09],[-6.65,-5.76,.25,.09],[-4.7,-20.5,.15,.18],[4.81,-43.5,.26,.25]],street2:[[-4.83,-4,.32,.75],[4.82,-11.5,.3,.75],[-4.8,-35.5,.31,.75],[4.81,-45,.35,.75],[-4.82,-15.71,.31,.02],[-4.82,-16.29,.31,.02],[4.53,-15.71,.01,.02],[4.53,-16.29,.01,.02],[5.11,-15.71,.01,.02],[5.11,-16.29,.01,.02],[-4.82,-19.71,.31,.02],[-4.82,-20.29,.31,.02],[4.53,-19.71,.01,.02],[4.53,-20.29,.01,.02],[5.11,-19.71,.01,.02],[5.11,-20.29,.01,.02],[-4.75,-8,.1,.1],[-4.75,-24,.1,.1],[-4.75,-40,.1,.1],[4.75,-8,.1,.1],[4.75,-24,.1,.1],[4.75,-40,.1,.1],[-6.35,-27.6,.33,1.67],[6.65,-4.74,.25,.09],[6.65,-6.26,.25,.09],[4.81,-31,.26,.25],[-4.8,-42.6,.31,.31],[-4.7,-12.4,.15,.18]]};var Li=document.body,Rc=matchMedia("(prefers-reduced-motion: reduce)").matches,hm="debt_city_test_1",me=Math.random,Ar=n=>n[Math.floor(me()*n.length)],Me=n=>"\u20AC"+Math.round(n).toLocaleString("en"),um=1e3,Cr=100,Cs=180,dm=()=>({debt:um,cash:0,engine:0,tyres:0,tank:0,paint:0,own:[0],jobs:0,kinds:{},race:0,time:0,earned:0,won:0,due:Cs+45,seen:{}}),nt=dm();try{nt={...nt,...JSON.parse(localStorage.getItem(hm)||"{}")}}catch{}var ei=()=>{try{localStorage.setItem(hm,JSON.stringify(nt))}catch{}},fm=[["Mint",.03,.62,.6],["Cherry",.72,.02,.04],["Sunny",.95,.5,.02],["Violet",.32,.12,.85],["Pink",.95,.16,.42],["Night",.03,.035,.06],["Snow",.85,.86,.9],["Lime",.32,.78,.04]],nm={engine:["Engine","Higher top speed",[80,150,250]],tyres:["Tyres","More grip in corners",[60,120]],tank:["Boost tank","Boost lasts longer",[60,120]]},He,je,br,de,pm,im,Cc,ts=[],mm=[],Bc=[],Ls=[],wr,Pc,Ps,vi,Nu={},ji,xi,W=Eu({main:!0,l:1.95,w:.9}),xM=new xe,Uu=new O,_M=new Dn,vM=new O(1,1,1),yM=new O(0,1,0),Qn=(n,t=0)=>(n.renderOrder=t,Xi.add(n),n),Dc=(n,t,e)=>{let i=new Ye;for(let c in n.attributes)i.setAttribute(c,n.attributes[c]);i.setIndex(n.index),i.boundingSphere=n.boundingSphere;let s=n.attributes.tint,r=new Ne(s.array.slice(),s.itemSize,!0),a=t.map(c=>Math.sqrt(c)*255),o=e.map(c=>Math.sqrt(c)*255);for(let c=0;c<s.count;c++){let l=c*s.itemSize;if(Math.abs(s.array[l]-a[0])+Math.abs(s.array[l+1]-a[1])+Math.abs(s.array[l+2]-a[2])<12)for(let h=0;h<3;h++)r.array[l+h]=o[h]}return i.setAttribute("tint",r),i},Fu=[.03,.62,.6],MM=[.4,.24,.98],Iu=n=>{let t={...He};if(n)for(let i of["torso","head","uarm","farm","thigh","shin"])t[i]=Dc(He[i],MM,n);let e=Qp(t);return Qn(e.R),e};function Nc(){je.body.geometry=nt.paint?Dc(He.car,Fu,fm[nt.paint].slice(1)):He.car,W.top=16.5+nt.engine*1.9,W.acc=12.5+nt.engine*1.6,W.grip=7.5+nt.tyres*2.4,W.tank=1+nt.tank*.55}function SM(n,t){He=Object.assign({},...t.map(Pp)),_e.env.value=mi.city_env,Object.assign(Zn.uniforms.expo,{value:1.75}),Zn.uniforms.glow.value=.6,Zn.uniforms.vig.value=.66,Zn.uniforms.tone.value.setRGB(1.02,.98,1.05),_e.fogC.value.setRGB(.021,.018,.046),_e.fogD.value=.0092,Fp(em),zp(n),xi=ws(),xi.uniforms.mood.value.setRGB(.1,.09,.13);let e=ws({self:".0"});e.uniforms.mood.value.setRGB(.16,.15,.19),je={g:Qn(new De),lean:new De,body:new Qt(He.car,e)},je.g.add(je.lean),je.lean.add(je.body),pm=[[-.8,-1.22,1],[.8,-1.22,1],[-.8,1.18,0],[.8,1.18,0]].map(([l,h,u])=>{let d=new De,f=new De,x=new Qt(He.wheel,e);return d.position.set(l,.33,h),l<0&&(x.rotation.y=Math.PI),f.add(x),d.add(f),je.g.add(d),{p:d,s:f,f:u}}),im=new Qt(He.screen,Ji("varying vec3 vN, vP; uniform float mir; void main(){ vec4 w = modelMatrix*vec4(position,1.); vN = mat3(modelMatrix)*normal; vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }","varying vec3 vN, vP; void main(){ float f = pow(1.-abs(dot(normalize(vN),normalize(cameraPosition-vP))),2.); gl_FragColor = vec4(vec3(.45,.60,.80)*(.035+f*.22),1.); }",{side:an})),je.lean.add(im),Cc=new Qt(He.bag,e),Cc.position.set(0,.8,1.34),je.lean.add(Cc),br=Iu(),je.lean.add(br.R),de=Iu([1,.3,.03]),Nc();let i=[[.7,.03,.03],[.06,.16,.7],[.75,.75,.8],[.05,.06,.09],[.55,.2,.75]],s={taxi:He.taxi,bus:He.bus};ts=Kp(["taxi","bus","taxi","van","taxi","taxi","van","taxi","taxi","bus","taxi","van"],me),mm=ts.map((l,h)=>{let u=l.kind==="bus"?He.bus:l.kind==="van"?Dc(He.lorry,Fu,i[(h+2)%5]):h%4===0?He.taxi:Dc(He.sedan,Fu,i[h%5]);return Qn(new Qt(u,xi))}),Ls=[0,1].map(()=>{let l=Eu({top:16,acc:14,grip:9,r:1.02,hl:1.45,l:2.5,w:1.02,on:0,live:!1});return l.m=Qn(new Qt(He.van,xi)),l.m.visible=!1,l}),Bc=[[1,.3,.03],[.03,.62,.25],[.95,.12,.35],[.08,.35,.95],[.85,.55,.03]].map((l,h)=>{let u=Iu(l),d=ke[(h*5+3)%ke.length],f=h%2?1:-1;return{r:u,s:d,side:f,a:d.a0+Ee+5+me()*(d.len-2*Ee-10),dir:h%3?1:-1,hop:0,y:0,vy:0,off:8.6,cheer:0}});for(let l of Ua){let h=Qn(new Qt(He.ramp,xi));h.position.set(l.x,.15,l.z),h.rotation.y=l.r}for(let l of bu)Qn(new Qt(He.hang,xi)).position.set(l.x,l.y+.06,l.z),Mr(l.x-10,11,l.z-10,l.x,l.y+.34,l.z),Mr(l.x+10,11,l.z+10,l.x,l.y+.34,l.z),Mr(l.x-10,11,l.z+10,l.x,l.y+.34,l.z),Mr(l.x+10,11,l.z-10,l.x,l.y+.34,l.z);for(let l of Na){Mr(l.x,.1,l.z,l.x,7.8,l.z,.1),Mr(l.x-1.2,7.7,l.z,l.x+1.2,7.7,l.z,.05);for(let h of[-1,1])Qn(new Qt(He.hang,xi)).position.set(l.x+h*1.1,7.36,l.z)}bM();for(let[l,h]of[[-6,-3.4],[-6,3.4],[6,-3.4],[6,3.4],[-20,-9],[20,9],[-22,10],[23,-10],[0,-6],[0,6]]){let u=Qn(new Qt(He.cone,xi));u.position.set((Yt.x0+Yt.x1)/2+l,.15,(Yt.z0+Yt.z1)/2+h),Xu.push({m:u,x:u.position.x,z:u.position.z,vx:0,vy:0,vz:0,y:.15,t:0})}let a=xi.clone();a.uniforms={...xi.uniforms,glow:{value:1},mood:{value:new Jt(.26,.2,.05)}},wr=Qn(new ms(He.coin,a,80)),wr.frustumCulled=!1,wr.instanceMatrix.setUsage(ba),vi=Xp(90),Pc=Hp(90),Ps=Wp(420),Nu={pizza:Ki("pizza",[1.5,.42,.12],"#ff7a3c"),taxi:Ki("taxi",[1.5,1,.12],"#ffd23c"),race:Ki("race",[.2,1.3,1.2],"#3cf0dc"),bank:Ki("bank",[.2,1.3,.45],"#4dffa0"),garage:Ki("garage",[.75,.35,1.6],"#b48bff"),drop:Ki("drop",[1.5,.42,.12],"#ff7a3c"),next:Ki("race",[.1,.5,.5],"#3cf0dc")};let o=new rr;[[0,.62],[.52,-.02],[.2,-.02],[.2,-.56],[-.2,-.56],[-.2,-.02],[-.52,-.02]].forEach((l,h)=>h?o.lineTo(...l):o.moveTo(...l));let c=new la(o,{depth:.1,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2});c.rotateX(-Math.PI/2+.85),c.scale(.85,.85,.85),ji=Qn(new Qt(c,new Ge({uniforms:{..._e,col:{value:new O(1.5,1,.1)}},vertexShader:"varying vec3 vN; void main(){ vN = mat3(modelMatrix)*normal; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vN; uniform vec3 col; void main(){ gl_FragColor = vec4(col*(.55+.6*max(normalize(vN).y,0.)),1.); }"})),9),qi.add(ji),_m()}var Xu=[],gm=[],Mr=(...n)=>gm.push(n);function bM(){let n=[],t=[],e=[],i=[],s=[],r=[];for(let[l,h,u,d,f,x,y=.022]of gm){let m=new O(l,h,u),g=new O(d,f,x),w=g.clone().sub(m).normalize(),T=new O(0,1,0).cross(w);T.length()<.1&&T.set(1,0,0),T.normalize();let _=w.clone().cross(T),A=n.length/3;for(let S of[m,g])for(let p=0;p<6;p++){let b=T.clone().multiplyScalar(Math.cos(p*1.0472)).addScaledVector(_,Math.sin(p*1.0472));n.push(S.x+b.x*y,S.y+b.y*y,S.z+b.z*y),t.push(b.x,b.y,b.z),e.push(.2,.2,.22,1),i.push(.5,.3,0,0),s.push(0,0)}for(let S=0;S<6;S++){let p=(S+1)%6;r.push(A+S,A+p,A+6+S,A+p,A+6+p,A+6+S)}}let a=new Ye,o=(l,h,u)=>a.setAttribute(l,new Ne(new Float32Array(h),u));o("position",n,3),o("normal",t,3),o("tint",e,4),o("kind",i,4),o("uv",s,2),a.setIndex(r);let c=ws({two:1});Qn(new Qt(a,c))}var Is=[],xm=(n=0)=>{for(let t=0;t<40;t++){let e=Ar(ke),i=e.a0+Ee+4+me()*(e.len-2*Ee-18),s=Ar([-3.9,-1.6,1.6,3.9]),r=Fn(e,i,s);if(!(Math.hypot(r.x-W.x,r.z-W.z)<n||Is.some(a=>a.on&&Math.hypot(a.c[0].x-r.x,a.c[0].z-r.z)<16)))return{on:1,c:Array.from({length:5},(a,o)=>({...Fn(e,i+o*2.1,s),y:.85,on:1}))}}return null};function _m(){Is.length=0;for(let n=0;n<20;n++){let t=xm(18);t&&Is.push(t)}for(let n of Ua)Is.push({on:1,yard:1,c:Array.from({length:5},(t,e)=>{let i=3.2+e*1.9;return{x:n.x+n.fx*i,z:n.z+n.fz*i,y:1.9+1.25*(1-((e-1.6)/2.6)**2),on:1}})})}var F={mode:"menu",t:0,job:null,boost:1,coins:0,chain:0,chainT:0,zoneOut:null,chase:0,caught:0,hitT:0,near:new Map},Ic=(n,t,e)=>({...Fn(ke[n],t,e*4.5),s:ke[n],a:t,side:e}),ye={pizza:Ic(1,104,1),bank:Ic(11,62,-1),garage:Ic(13,74,1),race:{x:(Yt.x0+Yt.x1)/2,z:Yt.z0+15},taxi:null},Xa=(n,t,e)=>{let i=null;for(let s=0;s<200;s++){let r=Ar(ke),a=r.a0+Ee+6+me()*(r.len-2*Ee-12),o=Ar([-1,1]),c={...Fn(r,a,o*4.5),s:r,a,side:o},l=Math.hypot(c.x-n.x,c.z-n.z);if(!(l<t||l>e||Object.values(ye).some(h=>h&&Math.hypot(h.x-c.x,h.z-c.z)<12))){i=c;break}}return i||Ic(4,100,1)},sm=(n,t)=>{let e=n,i=0;for(let s of vr(n,t))i+=Math.abs(s.x-e.x)+Math.abs(s.z-e.z),e=s;return i+Math.abs(t.x-e.x)+Math.abs(t.z-e.z)},vm=[[2,1],[2,0],[1,0],[0,0],[0,1],[1,1],[1,2],[2,2]].map(([n,t])=>({x:Fe[n],z:Le[t]})).concat([{x:(Yt.x0+Yt.x1)/2,z:(Yt.z0+Yt.z1)/2}]),wM=[[54,90,"Gold"],[64,60,"Silver"],[80,35,"Bronze"]],Lc=n=>{nt.cash+=n,nt.earned+=Math.max(0,n),ei()},rm,yi=(n,t=3200)=>{let e=It("say");e.textContent=n,e.classList.add("on"),clearTimeout(rm),rm=setTimeout(()=>e.classList.remove("on"),t)},$a=(n,t=1)=>{let e=document.createElement("div");for(e.className="pop"+(t?"":" bad"),e.textContent=n,It("pops").append(e),setTimeout(()=>e.remove(),1500);It("pops").children.length>4;)It("pops").firstChild.remove()},Tr=(n,t,e)=>{nt.seen[n]||(nt.seen[n]=1,yi(t,e||5200),ei())},ym=n=>{n?(je.lean.add(de.R),de.R.position.set(.31,.1,.52),de.R.rotation.set(0,0,0),de.R.scale.setScalar(.84)):(Xi.add(de.R),de.R.scale.setScalar(1),de.R.rotation.set(0,0,0)),de.in=n};function zc(){ye.taxi=null,ye.taxi=Xa(W,45,190),ym(!1);let n=Fn(ye.taxi.s,ye.taxi.a,ye.taxi.side*7.9);de.R.position.set(n.x,.15,n.z),de.wait=1,de.R.rotation.y=Math.atan2(-(ye.taxi.x-n.x),-(ye.taxi.z-n.z))}var TM=()=>Math.max(.72,1-(nt.jobs||0)*.025);function Ou(n){if(F.zoneOut=n,ie.power(),nt.seen.first=1,n==="pizza"){let t=Xa(W,50,150),e=Xa(t,60,170),i=Xa(e,60,190),s=[t,e,i];F.job={kind:n,L:s,i:0,got:0,left:0,full:0},Bu(F.job,W,t),yi("Three hot pizzas. Drive through each light before they get cold!")}if(n==="taxi"){let t=Xa(W,95,260);F.job={kind:n,L:[t],i:0,calm:100,left:0,full:0},Bu(F.job,W,t),ym(!0),de.hopIn=.5,yi('"Please drive nicely, I just had soup!" No crashes means a bigger tip.')}n==="race"&&(F.job={kind:n,L:vm,i:0,t:-3,left:0},W.vx=W.vz=0,W.x=ye.race.x,W.z=ye.race.z,W.h=0,F.camSnap=1)}function Bu(n,t,e){n.left=n.full=Math.round((sm(t,e)/9.5+9)*TM()),n.from=sm(t,e)}function Za(n,t,e){let i=F.job;F.job=null,i.kind==="taxi"&&zc(),n?(nt.jobs++,nt.kinds[i.kind]=(nt.kinds[i.kind]||0)+1,Lc(t),$a("+"+Me(t)),ie.win(),Uc(W.x,2,W.z,60),yi(e,4200)):(ie.bad(),yi(e,4200)),ei(),n&&setTimeout(()=>{nt.jobs===1?Tr("bank","Nice work! Take your money to the green BANK light and start paying off the debt."):nt.jobs===2&&Tr("gar","The purple light is the garage. A faster car earns more, but the debt waits for nobody.")},4300)}function Lu(){let n=F.job,t=n.L[n.i];if(n.kind==="pizza"){let e=ve(n.left/n.full,0,1),i=14+Math.round(12*Math.min(1,e*1.6));n.got+=i,n.i++,ie.cash(),Uc(t.x,1.6,t.z,26),$a(e>.3?"Still hot! "+Me(i):"Warm\u2026 "+Me(i)),n.i===n.L.length?Za(1,n.got,"All pizzas delivered. You earned "+Me(n.got)+"."):Bu(n,W,n.L[n.i])}if(n.kind==="taxi"){let e=Math.round(32*n.calm/100*(n.left>0?1:.3)),i=30+Math.round(n.from*.1);Za(1,i+e,`Fare ${Me(i)} plus a ${Me(e)} tip. ${n.calm>95?"A perfect ride!":n.calm>50?"A bit bumpy, but thanks.":"My soup! My poor soup!"}`)}if(n.kind==="race"&&(n.i++,ie.coin(n.i%8),Uc(t.x,2,t.z,24,[.3,1.2,1.1]),n.i===n.L.length)){let e=wM.find(s=>n.t<=s[0]),i=!nt.race||n.t<nt.race;i&&(nt.race=Math.round(n.t*10)/10),Za(1,e?e[1]:15,`${e?e[2]+"!":"Finished."} ${n.t.toFixed(1)} seconds.${i?" Your best time so far.":" Your best is "+nt.race.toFixed(1)+"."}`)}}var Uc=(n,t,e,i,s)=>{for(let r=0;r<i;r++)Ps.spark(n+(me()-.5)*2,t+me()*1.5,e+(me()-.5)*2,(me()-.5)*8+W.vx*.7,me()*6,(me()-.5)*8+W.vz*.7,.17,1.2+me()*.7,s||[[1.2,.3,.6],[.3,1.1,1],[1.2,.8,.2],[.7,.4,1.4]][r%4],{g:5,sq:1,drag:1.1})},Cn={},ti={l:0,r:0,brake:0,boost:0},Ja=Pi,zu={arrowup:"gas",w:"gas",arrowdown:"brake",s:"brake",arrowleft:"left",a:"left",arrowright:"right",d:"right"," ":"drift",shift:"boost"};addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;let t=n.key.toLowerCase();if(t==="escape"||t==="p"){F.mode==="play"?$u(!0):Li.dataset.screen!=="menu"&&eo();return}F.mode==="play"&&zu[t]&&(Cn[zu[t]]=1,n.preventDefault(),Ja&&(Ja=!1,Li.classList.remove("touch")))});addEventListener("keyup",n=>{let t=zu[n.key.toLowerCase()];t&&(Cn[t]=0)});addEventListener("blur",()=>{for(let n in Cn)Cn[n]=0;for(let n in ti)ti[n]=0});for(let n of document.querySelectorAll("[data-t]")){let t=n.dataset.t,e=i=>s=>{if(s.preventDefault(),ti[t]=i,n.classList.toggle("down",!!i),i)try{n.setPointerCapture(s.pointerId)}catch{}};n.addEventListener("pointerdown",e(1));for(let i of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(i,e(0));n.addEventListener("contextmenu",i=>i.preventDefault())}addEventListener("pointerdown",n=>{n.pointerType==="touch"&&!Ja&&(Ja=!0,Li.classList.add("touch"))},!0);document.addEventListener("touchmove",n=>{F.mode==="play"&&n.preventDefault()},{passive:!1});var AM=()=>{let n=Ja,t=Cn.brake||ti.brake,e=ve((Cn.left||ti.l?1:0)-(Cn.right||ti.r?1:0),-1,1),i=Cn.boost||ti.boost;i||(F.dry=0);let s=i&&F.boost>.02&&!F.dry&&!t;return i&&F.boost<=.02&&(F.dry=1),{gas:!t&&(Cn.gas||n||s)?1:0,brake:t,steer:e,drift:Cn.drift||n&&ti.brake&&e&&W.vf>7,boost:s}},Er=0,ku=0,qa=0,Gu=(n,t,e,i)=>{if(n<1.6)return;let s=ve(n/14,0,1);Er=Math.max(Er,s*.8),ie.bump(s);for(let r=0;r<5+s*20;r++)Ps.spark(W.x-t*1.1,W.y+.5,W.z-e*1.1,t*4+(me()-.5)*6,1+me()*4,e*4+(me()-.5)*6,.09,.5,[1.6,.9,.35],{g:10});if(n>3.2&&F.t-F.hitT>.7&&(F.hitT=F.t,F.chain=0,F.job?.kind==="taxi")){let r=Math.round(8+s*26);F.job.calm=Math.max(0,F.job.calm-r),de.oops=.8,$a("Ouch! Tip \u2212"+r+"%",0)}};function Mm(n){if(F.t+=n,F.mode!=="play"){Cu(ts,W,n,me);return}nt.time+=n;let t=F.job,e=t?.kind==="race"&&t.t<0,i=e?{gas:0,brake:0,steer:0}:AM();if(Ru(W,i,n,Gu),F.k=i,e&&(W.vx=W.vz=W.vf=0),i.boost){F.boost=Math.max(0,F.boost-n*.36);let r=Math.sin(W.h),a=Math.cos(W.h),o=Math.cos(W.h),c=-Math.sin(W.h);for(let l of[-1,1])Ps.spark(W.x+r*1.95+o*l*.5,W.y+.28,W.z+a*1.95+c*l*.5,W.vx*.55+r*4,.3,W.vz*.55+a*4,.22,.16,[.35,.8,1.6],{g:0});F.whoosh||(F.whoosh=1,ie.hover())}else F.whoosh=0,F.boost=Math.min(W.tank,F.boost+n*.025);let s=!W.air&&Math.abs(W.vl)>2.6;if(qa=pn(qa,s?ve((Math.abs(W.vl)-2)/6,0,1):0,.2),s&&(F.boost=Math.min(W.tank,F.boost+n*.13)),!W.air&&Math.abs(W.vf)>7){for(let r of[-1,1])if(me()<.35+qa){let a=Math.sin(W.h)*1.4+Math.cos(W.h)*r*.8,o=Math.cos(W.h)*1.4-Math.sin(W.h)*r*.8;Ps.spark(W.x+a,W.y+.08,W.z+o,W.vx*.35+(me()-.5)*2,1.2+me()*1.8,W.vz*.35+(me()-.5)*2,.1+qa*.12,.45,[.16,.18,.28],{g:6})}}if(W.landed&&(ie.land(),Er=Math.max(Er,.25),W.landed>.45)){let r=Math.round(W.landed*6);Lc(r),$a("Jump! +"+Me(r)),F.boost=Math.min(W.tank,F.boost+.3),Tr("jump","Jumps earn money too. Longer flight, more euros.",3600)}Cu(ts,W,n,me);for(let r of ts){let a=wc(W,r,n,Gu);if(r.toot&&(r.toot=0,Math.hypot(r.x-W.x,r.z-W.z)<40&&ie.horn()),a===void 0){F.near.delete(r);continue}a<.85&&a>0&&Math.abs(W.vf)>11&&!F.near.has(r)&&F.t-F.hitT>.8?F.near.set(r,F.t):a>1.5&&F.near.get(r)&&(F.hitT<F.near.get(r)?(F.near.set(r,0),F.chain=Math.min(5,F.chain+1),F.chainT=6,Lc(F.chain),$a(`Close one! +${Me(F.chain)}`),ie.coin(F.chain),F.boost=Math.min(W.tank,F.boost+.14)):F.near.set(r,0))}F.chainT>0&&(F.chainT-=n)<=0&&(F.chain=0),CM(n),PM(n);for(let r of Is){let a=0;for(let o of r.c)if(o.on&&(a++,Math.abs(o.x-W.x)<1.7&&Math.abs(o.z-W.z)<1.7&&Math.abs(o.y-W.y-.6)<1.3)){o.on=0,a--,F.coins++,Lc(1),F.boost=Math.min(W.tank,F.boost+.035),F.cc=F.t-(F.ct||0)<.7?Math.min(7,(F.cc||0)+1):0,F.ct=F.t,ie.coin(F.cc);for(let c=0;c<6;c++)Ps.spark(o.x,o.y,o.z,W.vx*.8+(me()-.5)*4,1+me()*3,W.vz*.8+(me()-.5)*4,.15,.42,[1.7,1.05,.28],{g:5})}if(!a&&(r.on=0,r.back=(r.back||14)-n,r.back<=0))if(r.yard)gi(W.x,W.z)||(r.c.forEach(o=>o.on=1),r.on=1,r.back=0);else{let o=xm(50);o&&(r.c=o.c,r.on=1,r.back=0)}}EM(n,t),Sm(n),de.hopIn>0&&(de.hopIn-=n),de.oops>0&&(de.oops-=n)}var Ga=(n,t)=>n&&Math.hypot(n.x-W.x,n.z-W.z)<t&&!W.air;function EM(n,t){if(F.zoneOut){let e=ye[F.zoneOut];(!e||Math.hypot(e.x-W.x,e.z-W.z)>8)&&(F.zoneOut=null)}if((F.chase||t&&!nt.won&&nt.due<60)&&Ga(ye.bank,4.6)&&F.zoneOut!=="bank"&&Math.abs(W.vf)<9)return Vu();if(t){if(t.kind==="race"){let e=Math.ceil(-t.t);if(t.t+=n,t.t<0){Math.ceil(-t.t)!==t.beep&&(t.beep=Math.ceil(-t.t),Ka(t.beep||"Go!"),ie.beep());return}t.go||(t.go=1,Ka("Go!"),ie.beep(1)),Ga(t.L[t.i],8.5)&&Lu();return}if(t.left-=n,t.left<=0&&t.kind==="pizza"&&t.left<-20)return Za(t.got>0,t.got,t.got?"The last pizzas went cold, but you keep "+Me(t.got)+".":"The pizzas went cold. Try again, and use boost!");Ga(t.L[t.i],4.4)&&(t.kind==="pizza"||Math.abs(W.vf)<2.5?Lu():Tr("stop","Brake and stop inside the light to let your passenger out."));return}if(!F.chase){for(let e of["pizza","race","bank","garage"])if(e!==F.zoneOut&&Ga(ye[e],4.2)){if(e==="bank"||e==="garage"){if(Math.abs(W.vf)>9){Tr("slow","Slow down inside the light to go in.");continue}e==="bank"?Vu():wm();return}Ou(e);return}F.zoneOut!=="taxi"&&Ga(ye.taxi,4.6)&&(Math.abs(W.vf)<2.5?Ou("taxi"):Tr("stop2","Stop inside the yellow light to pick up a passenger."))}}var Ka=n=>{let t=It("big");t.textContent=n,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")};function Sm(n){if(nt.won)return;if(F.chase)return RM(n);if(!nt.jobs&&!F.job)return;let t=nt.due;nt.due-=n,t>30&&nt.due<=30&&(yi(`Your ${Me(Cr)} payment is due in 30 seconds. The bank is the green light.`),ie.beep()),nt.due<=0&&(F.chase=1,F.chaseT=0,F.caught=0,ie.play("chase"),ie.bad(),Ka("Payment missed!"),yi("The debt collectors are after you. Get to the bank, or lose them!",4500),Ls.slice(0,nt.missed?2:1).forEach((e,i)=>{let s=Te.filter(r=>{let a=Math.hypot(r.x-W.x,r.z-W.z);return a>60&&a<170}).sort(()=>me()-.5)[i]||Te[i];Object.assign(e,{x:s.x,z:s.z,y:0,h:Math.atan2(-(W.x-s.x),-(W.z-s.z)),vx:0,vz:0,live:!0,think:0,path:null}),e.m.visible=!0}),nt.missed=(nt.missed||0)+1)}function ja(n){F.chase=0,F.caught=0;for(let t of Ls)t.live=!1,t.m.visible=!1;nt.due=n,ie.play("city"),ei()}function RM(n){F.chaseT+=n;let t=1e9;for(let e of Ls)if(e.live){let i=jp(e,W,n,14.6+nt.engine*1.5);t=Math.min(t,i),wc(W,e,n,Gu);for(let s of ts)wc(e,s,n)}if(F.near_=t,F.caught=ve(F.caught+(t<4.6&&Math.abs(W.vf)<6?n/2.2:-n*.5),0,1),F.caught>=1){let e=Math.min(nt.cash,150),i=40;nt.cash-=e,nt.debt+=i-e,nt.debt<=0&&(nt.debt=0),ja(Cs),ku=1,ie.crash(),Ka("Caught!"),yi(`They took ${Me(e)} for the debt and added a ${Me(i)} collection fee.`,5e3),nt.debt||Ku()}else(F.chaseT>55||t>120&&F.chaseT>14)&&(nt.debt+=25,ja(75),Ka("You lost them!"),yi("They will be back. The missed payment added a \u20AC25 late fee to your debt.",5e3))}function CM(n){for(let t of Bc){let e=t.w||(t.w={x:0,z:0}),i=t.s,s=Fn(i,t.a,t.side*t.off);e.x=s.x,e.z=s.z;let r=Math.hypot(e.x-W.x,e.z-W.z);if(r>90){if(t.r.R.visible=!1,r>130||me()<.004)for(let u=0;u<12;u++){let d=Ar(ke),f=d.a0+Ee+4+me()*(d.len-2*Ee-8),x=Ar([-1,1]),y=Fn(d,f,x*8.6),m=Math.hypot(y.x-W.x,y.z-W.z);if(m>45&&m<85&&!gi(y.x,y.z)){t.s=d,t.a=f,t.side=x;break}}continue}let a=i.a0+Ee+1,o=i.a1-Ee-1;t.cheer>0?t.cheer-=n:t.y<=.16&&(t.a+=t.dir*1.25*n,(t.a<a||t.a>o)&&(t.dir*=-1,t.a=ve(t.a,a,o)));let c=Math.hypot(e.x-W.x-W.vx*.45,e.z-W.z-W.vz*.45),l=Math.abs((i.ax==="x"?W.z:W.x)-i.c);(c<2.8||r<2.4)&&l>5.6&&t.y<=.16&&Math.abs(W.vf)>1&&(t.vy=7.5,t.y=.2,ie.jump(),t.a+=Math.sign((i.ax==="x"?e.x-W.x:e.z-W.z)||1)*.2),t.y>.15?(t.vy-=13*n,t.y+=t.vy*n,t.a+=Math.sign((i.ax==="x"?e.x-W.x:e.z-W.z)||1)*2.4*n,t.y<=.15&&(t.y=.15,r<14&&(t.cheer=1.4))):t.y=.15,r<9&&Math.abs(W.vf)>15&&t.cheer<=0&&me()<.02&&(t.cheer=1.2),t.r.R.visible=r<75,t.r.R.position.set(e.x,t.y,e.z);let h=t.cheer>0?Math.atan2(-(W.x-e.x),-(W.z-e.z)):i.ax==="x"?t.dir>0?-Math.PI/2:Math.PI/2:t.dir>0?Math.PI:0;t.r.R.rotation.y+=As(h-t.r.R.rotation.y)*(1-Math.exp(-8*n)),t.r.R.visible&&t.r.update({mode:t.y>.2?"jump":t.cheer>0?"cheer":"run",speed:-2.6,dx:0},n,F.t+t.a)}}function PM(n){for(let t of Xu)if(!t.t&&Math.hypot(t.m.position.x-W.x,t.m.position.z-W.z)<1.5&&W.y<.8&&(t.t=8,t.vx=W.vx*1.1+(me()-.5)*4,t.vz=W.vz*1.1+(me()-.5)*4,t.vy=4+me()*3,ie.land()),t.t>0){t.t-=n;let e=t.m.position;t.vy-=16*n,e.x+=t.vx*n,e.y+=t.vy*n,e.z+=t.vz*n,e.y<.2&&(e.y=.2,t.vy=Math.abs(t.vy)*.35,t.vx*=.7,t.vz*=.7),t.m.rotation.x+=t.vz*n*1.2,t.m.rotation.z-=t.vx*n*1.2,t.t<=0&&(Math.hypot(t.x-W.x,t.z-W.z)<20?t.t=2:(t.t=0,e.set(t.x,.15,t.z),t.m.rotation.set(0,0,0)))}}var Qi=0,Rr=0,Rs=new O,Du=new O;function am(n,t,e){n.update({mode:"idle",speed:0,dx:0},t,F.t+e*3);let i=n.R.children[0].children[0],[s,r,a]=[i.children[0],i.children[1],i.children[2]],[o,c,l]=[s.children[1],s.children[2],s.children[3]];for(let d of[r,a])d.rotation.set(1.45,0,0),d.children[1].rotation.x=-1.15;i.rotation.set(.1,0,0),o.rotation.y=e?o.rotation.y:W.steer*.45,o.rotation.z=W.roll*-1.6;let h=e?0:W.steer,u=e&&(de.oops>0||W.air);c.rotation.set(u?2.7:e?.5:1+h*.28,0,u?-.4:.1),l.rotation.set(u?2.7:e?.5:1-h*.28,0,u?.4:-.1),c.children[1].rotation.set(u?.2:.55,0,0),l.children[1].rotation.set(u?.2:.55,0,0)}function qu(n){let t=F.t,e=W;je.g.position.set(e.x,e.y,e.z),je.g.rotation.set(0,e.h,0,"YXZ");let i=Math.sin(t*31)*.0035*(F.k?.gas?1:.5);je.lean.position.y=-Math.sin(e.bob*3)*.045*e.bob+i,je.lean.rotation.set(e.pitch,0,e.roll,"YXZ"),je.g.children.forEach((u,d)=>{d&&(u.position.y=.33)}),(e.air||e.on)&&(je.g.rotation.x=e.pitch,je.lean.rotation.x=0);for(let u of pm)u.p.rotation.y=u.f?e.steer*.48:0,u.s.rotation.x=e.spin;if(br.R.position.set(-.31,.1,.52),br.R.scale.setScalar(.84),am(br,n,0),F.mode==="menu"){let u=br.R.children[0].children[0].children[0];u.children[3].rotation.set(.2,0,2.35+.25*Math.sin(t*6)),u.children[1].rotation.y=-.35+Math.sin(t*.8)*.2}if(de.in)am(de,n,1),de.R.position.y=.1+Math.max(0,Math.sin(ve(de.hopIn/.5,0,1)*Math.PI))*.8,de.R.visible=!0;else{let u=Math.hypot(de.R.position.x-e.x,de.R.position.z-e.z);de.R.visible=u<80,de.R.visible&&de.update({mode:"wave",speed:0,dx:0},n,t)}Cc.visible=F.job?.kind==="pizza",vi.begin(),Pc.begin(),vi.put(e.x,Mc(e.x,e.z).y+.02,e.z,2.5,4.7,.85/(1+(e.y>.3?e.y:0)),e.h);let s=(u,d,f,x,...y)=>{let m=Math.sin(u.h),g=Math.cos(u.h);Pc.put(u.x+m*d+g*f,(u.y||0)+x,u.z+g*d-m*f,...y)};for(let u of[-.6,.6])s(e,-1.95,u,.57,.8,1,.9,.7,.8);let r=F.k?.brake||!F.k?.gas&&F.mode==="play";for(let u of[-.53,.53])s(e,1.98,u,.6,r?1.1:.55,1.4,.05,.04,r?1.1:.55);_e.headP.value.set(e.x-Math.sin(e.h)*1.6,e.y+.75,e.z-Math.cos(e.h)*1.6),_e.headD.value.set(-Math.sin(e.h),-.1+e.pitch,-Math.cos(e.h)).normalize(),_e.headK.value=1,ts.forEach((u,d)=>{let f=mm[d],x=Math.hypot(u.x-e.x,u.z-e.z);if(f.visible=x<150,!!f.visible&&(f.position.set(u.x,0,u.z),f.rotation.set(0,u.h,u.tilt,"YXZ"),vi.put(u.x,.02,u.z,u.w*2.5,u.l*2.35,.85,u.h),x<100)){let y=u.kind==="bus"?.82:u.kind==="van"?.86:.6,m=u.w*.72;for(let g of[-m,m])s(u,-u.l+.02,g,y,.8,1,.9,.72,.8),s(u,u.l+.02,g,u.kind==="bus"?.95:u.kind==="van"?1:.68,u.brake?1:.5,1.4,.05,.04,u.brake?1:.5)}});let a=0;for(let u of Ls)if(u.live){u.m.position.set(u.x,u.y,u.z),u.m.rotation.set(u.pitch*.6,u.h,u.roll,"YXZ"),vi.put(u.x,.02,u.z,2.5,5.8,.85,u.h);let d=Math.floor(t*5)%2;s(u,-2.2,d?.7:-.7,2.6,3.4,1.8,.16,.06,1.2);for(let f of[-.76,.76])s(u,-2.52,f,.86,1,1,.9,.72,.9);a||(a=1,_e.copP.value.set(u.x,2.7,u.z),_e.copC.value.setRGB(d?3.4:1.2,.1,d?.1:.5))}a||_e.copC.value.setRGB(0,0,0);for(let u of Bc)u.r.R.visible&&u.w&&vi.put(u.w.x,.17,u.w.z,.9,.9,.6/(1+u.y));!de.in&&de.R.visible&&vi.put(de.R.position.x,.17,de.R.position.z,.9,.9,.6);for(let u of Xu)u.m.position.y<.5&&vi.put(u.m.position.x,.17,u.m.position.z,.7,.7,.6);let o=0,c=t*3.4;for(let u of Is)if(u.on)for(let d of u.c)d.on&&o<80&&Math.hypot(d.x-e.x,d.z-e.z)<75&&(wr.setMatrixAt(o++,xM.compose(Uu.set(d.x,d.y+Math.sin(t*3+d.x+d.z)*.05,d.z),_M.setFromAxisAngle(yM,c+(d.x+d.z)*.22),vM)),d.y<1.2&&vi.put(d.x,.021,d.z,.8,.5,.42));wr.count=o,wr.instanceMatrix.needsUpdate=!0;let l=F.job,h={};if(l)h[l.kind==="race"?"race":l.kind==="taxi"?"taxi":"drop"]=l.L[l.i],l.kind==="race"&&l.L[l.i+1]&&(h.next=l.L[l.i+1]),(F.chase||!nt.won&&nt.due<60)&&(h.bank=ye.bank);else if(F.chase)h.bank=ye.bank;else for(let u in ye)h[u]=ye[u];if(F.mode==="menu")for(let u in h)delete h[u];for(let u in Nu){let d=h[u],f=Nu[u];f.visible=!!d,d&&(f.position.set(d.x,gi(d.x,d.z,8)?.15:0,d.z),f.userData.pulse.value=(u===F.zoneOut?.35:1)*ve(Math.hypot(d.x-ze.position.x,d.z-ze.position.z)/14,.25,1),f.userData.face.position.y=5.2+Math.sin(t*2.2)*.18)}if(F.goal=F.chase?ye.bank:l?l.L[l.i]:nt.seen.first?nt.won?null:nt.due<45&&nt.cash>=Cr||nt.cash>=200?ye.bank:null:ye.pizza,ji.visible=!!F.goal&&F.mode==="play"&&Math.hypot(F.goal.x-e.x,F.goal.z-e.z)>7,ji.visible){F.wayT=(F.wayT||0)-n,(F.wayT<=0||F.wayG!==F.goal)&&(F.wayT=.4,F.wayG=F.goal,F.way=vr(e,F.goal));let u=F.way[0]||F.goal,d=Math.atan2(-(u.x-e.x),-(u.z-e.z));ji.rotation.y+=As(d-ji.rotation.y)*(1-Math.exp(-10*n)),ji.position.set(e.x,e.y+2.75+Math.sin(t*4)*.06,e.z),ji.material.uniforms.col.value.set(...F.chase?[.2,1.5,.5]:l?.kind==="race"?[.2,1.4,1.3]:l?.kind==="taxi"?[1.6,1.05,.1]:F.goal===ye.bank?[.2,1.5,.5]:[1.7,.5,.12])}else F.way=null;vi.end(),Pc.end(),Ps.step(n),yr.position.x=ze.position.x,yr.position.z=ze.position.z,Ba.material.uniforms.drift.value.set(W.vx,0,W.vz)}function Yu(n){_e.time.value=F.t+20,Er*=Math.exp(-5*n),ku*=Math.exp(-1.6*n);let t=W,e=ze.aspect<.8,i=ve((Math.abs(t.vf)-8)/18,0,1),s=Math.abs(t.vf)>3&&!t.air?Math.atan2(-t.vx,-t.vz):t.h,a=t.vf<-1.5?t.h:t.h+As(s-t.h)*.35;Qi+=As(a-Qi)*(1-Math.exp(-(F.camSnap?1e3:4.6)*n)),F.camSnap=0;let o=(e?7.8:6.9)+i*.8,c=(e?3.9:3)+i*.15,l=Math.sin(Qi),h=Math.cos(Qi),u=o;for(let x=1.5;x<=o;x+=.35){let y=t.x+l*x,m=t.z+h*x;if($i.some(g=>y>g[0]-.35&&y<g[1]+.35&&m>g[2]-.35&&m<g[3]+.35)){u=Math.max(2.2,x-.3);break}}F.r=u<(F.r||u)?u:pn(F.r||u,u,1-Math.exp(-3*n)),u=F.r,Rs.set(t.x+l*u,t.y*.8+c+(o-u)*.25,t.z+h*u),Du.set(t.x-l*5.5,t.y*.8+(e?.7:1),t.z-h*5.5);let d=(e?70:ze.aspect>1.5?54:60)+i*11+(F.k?.boost?5:0);if(F.mode==="menu"||Rr<1){let x=1-Rr,y=x*x*(3-2*x),m=t.h+Math.PI+.62+Math.sin(F.t*.18)*.16,g=e?6.6:5,w=t.x+Math.sin(m)*g,T=t.z+Math.cos(m)*g,_=e?0:Math.cos(m)*-1.5,A=e?0:-Math.sin(m)*-1.5;Rs.lerp(Uu.set(w,1.45,T),y),Rs.x+=Math.sin(y*Math.PI)*Math.cos(t.h)*3,Rs.z-=Math.sin(y*Math.PI)*Math.sin(t.h)*3,Du.lerp(Uu.set(t.x+_,e?-.35:.95,t.z+A),y),d=pn(d,e?56:46,y)}let f=Rc?0:Er;ze.position.copy(Rs),ze.position.y+=Math.sin(F.t*47)*f*.22,ze.position.x+=Math.sin(F.t*61)*f*.16,ze.up.set(0,1,0),ze.lookAt(Du),ze.rotateZ(Rc?0:t.steer*i*-.018),d=pn(ze.fov,d,F.mode==="menu"?1:1-Math.exp(-6*n)),Math.abs(ze.fov-d)>.01&&(ze.fov=d,ze.updateProjectionMatrix()),Zn.uniforms.rush.value=Rc?0:ve((Math.abs(t.vf)-13)/11,0,1),Zn.uniforms.hurt.value=Math.max(ku*.8,F.chase?F.caught*.7:0),kp(Rs.x,Rs.z)}var IM=It("map").getContext("2d"),Ya=150;It("map").width=It("map").height=Ya*2;var Fc={},_i=(n,t)=>{Fc[n]!==t&&(Fc[n]=t,It(n).textContent=t)},Va=(n,t,e)=>{let i=n+t;Fc[i]!==!!e&&(Fc[i]=!!e,It(n).classList.toggle(t,!!e))},Zu=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0");function bm(){_i("cash",Me(nt.cash)),_i("debt",nt.won?"Debt free":Me(nt.debt)),_i("due",nt.won?"":F.chase?"Collectors are after you!":!nt.jobs&&!F.job?"Do a job to earn money":`${Me(Cr)} due in ${Zu(Math.max(0,nt.due))}`),Va("due","hot",F.chase||nt.due<30),It("paid").style.width=ve(1-nt.debt/um,0,1)*100+"%",It("fuel").style.width=ve(F.boost/W.tank,0,1)*100+"%",_i("kmh",String(Math.round(Math.abs(W.vf)*4.6)));let n=F.job;if(Va("job","on",n||F.chase),F.chase?(_i("jt","Lose the collectors"),_i("jv",F.near_<1e6?Math.round(F.near_)+" m away":""),It("jb").style.width=F.caught*100+"%",Va("job","red",1)):n&&(Va("job","red",n.kind!=="race"&&n.left<6),n.kind==="race"?(_i("jt",`Race: gate ${Math.min(n.i+1,n.L.length)} of ${n.L.length}`),_i("jv",Math.max(0,n.t).toFixed(1)+" s"),It("jb").style.width=n.i/n.L.length*100+"%"):(_i("jt",n.kind==="pizza"?`Pizza ${n.i+1} of 3`:`Passenger: tip ${n.calm}%`),_i("jv",n.left>0?Math.ceil(n.left)+" s":n.kind==="pizza"?"Getting cold!":"Late"),It("jb").style.width=ve(n.left/n.full,0,1)*100+"%")),Va("quitjob","on",n),om++,om%2)return LM()}var om=0,Sr={pizza:"#ff7a3c",taxi:"#ffd23c",race:"#3cf0dc",bank:"#4dffa0",garage:"#b48bff"};function LM(){let n=IM,t=1.9;n.setTransform(2,0,0,2,0,0),n.clearRect(0,0,Ya,Ya),n.save(),n.beginPath(),n.arc(75,75,73,0,7),n.clip(),n.fillStyle="rgba(14,10,34,.82)",n.fillRect(0,0,Ya,Ya),n.translate(75,86),n.rotate(Qi),n.scale(t/2.4,t/2.4),n.translate(-W.x,-W.z),n.lineCap="square",n.fillStyle="rgba(120,110,170,.30)",n.fillRect(Yt.x0,Yt.z0,Yt.x1-Yt.x0,Yt.z1-Yt.z0),n.strokeStyle="#6d63a6",n.lineWidth=13,n.beginPath();for(let i of ke){let s=Fn(i,i.a0),r=Fn(i,i.a1);n.moveTo(s.x,s.z),n.lineTo(r.x,r.z)}if(n.stroke(),F.way){n.strokeStyle=F.chase?"#4dffa0":"#fff",n.lineWidth=5,n.lineJoin="round",n.beginPath(),n.moveTo(W.x,W.z);for(let i of F.way)n.lineTo(i.x,i.z);n.lineTo(F.goal.x,F.goal.z),n.stroke()}let e=(i,s,r,a)=>{let o=i.x-W.x,c=i.z-W.z,l=Math.hypot(o,c),h=82;l>h&&(o*=h/l,c*=h/l),n.fillStyle=s,n.beginPath(),n.arc(W.x+o,W.z+c,r,0,7),n.fill(),a&&(n.strokeStyle="#120c26",n.lineWidth=2.5,n.stroke())};for(let i of Ls)i.live&&e(i,Math.floor(F.t*5)%2?"#ff3b3b":"#fff",7,1);if(F.job&&F.chase&&e(ye.bank,Sr.bank,9,1),F.job)e(F.job.L[F.job.i],F.job.kind==="race"?Sr.race:F.job.kind==="taxi"?Sr.taxi:Sr.pizza,9,1);else if(F.chase)e(ye.bank,Sr.bank,9,1);else for(let i in ye)ye[i]&&e(ye[i],Sr[i],8,1);n.restore(),n.save(),n.translate(75,86),n.rotate(Qi-W.h),n.fillStyle="#fff",n.beginPath(),n.moveTo(0,-9),n.lineTo(6.5,7),n.lineTo(0,3.5),n.lineTo(-6.5,7),n.fill(),n.restore(),n.strokeStyle="rgba(200,185,255,.55)",n.lineWidth=2,n.beginPath(),n.arc(75,75,73,0,7),n.stroke()}var Qa=n=>{Li.dataset.screen=n},to=n=>{F.mode="stop";for(let t in Cn)Cn[t]=0;for(let t in ti)ti[t]=0;Qa(n),ie.duck(!0),ie.motor(0,-1,0,0)};function eo(){Li.classList.contains("ready")&&(Qa("play"),F.mode="play",ie.duck(!1),Oc=performance.now(),ei())}function $u(n){n?(to("pause"),It("resume").focus({preventScroll:!0})):eo()}var lm=["Debt grows while you wait. Paying more than the minimum clears it sooner and costs you less.","Interest is the price of borrowing. The smaller the debt, the less interest you pay.","Late fees make a debt bigger. Paying on time is the cheapest way.","Spending on something that helps you earn more can pay for itself. Spending on paint is just fun.","Keep a little cash back for surprises, so that a surprise does not become a new debt."];function Vu(){F.zoneOut="bank",W.vx*=.2,W.vz*=.2,to("bank"),ie.cash(),Hu(),It("btip").textContent=lm[(nt.jobs+(nt.missed||0))%lm.length],(It("payall").disabled?It("leave"):It("payall")).focus({preventScroll:!0})}function Hu(){It("bd").textContent=Me(nt.debt),It("bc").textContent=Me(nt.cash);let n=Math.min(Cr,nt.debt),t=Math.min(nt.cash,nt.debt);It("paymin").textContent="Pay "+Me(n),It("paymin").disabled=nt.cash<n||!nt.debt,It("payall").textContent=t>0?"Pay "+Me(t):"No cash yet",It("payall").disabled=t<=0,It("paymin").hidden=t===n,It("bn").textContent=nt.won?"You owe nothing. Well done.":`At least ${Me(n)} is due every ${Cs/60} minutes. If you pay less, the clock keeps running.`}function Ju(n){if(n=Math.min(n,nt.cash,nt.debt),n<=0)return;nt.cash-=n,nt.debt-=n,ie.win();let t=n>=Math.min(Cr,nt.debt+n)||F.chase&&!nt.cash;if(nt.debt<=0)return nt.debt=0,F.chase&&ja(Cs),Ku();if(t){let e=Math.round(nt.debt*.02);nt.debt+=e,F.chase&&ja(Cs),nt.due=Cs,It("bn").textContent=`Thank you. Interest of ${Me(e)} (2%) was added to what is left. Next payment in ${Zu(Cs)}.`;let i=It("bn").textContent;Hu(),It("bn").textContent=i}else Hu();ei()}function Ku(){nt.won=1,ei(),to("win"),ie.win(),It("wt").textContent=Zu(nt.time),It("we").textContent=Me(nt.earned),It("wj").textContent=nt.jobs,Uc(W.x,3,W.z,160),It("wgo").focus({preventScroll:!0})}function wm(){F.zoneOut="garage",W.vx*=.2,W.vz*=.2,to("garage"),ie.click(),Wu(),It("leave2").focus({preventScroll:!0})}function Wu(){It("gc").textContent=Me(nt.cash);let n=It("ups");n.textContent="";for(let e in nm){let[i,s,r]=nm[e],a=nt[e],o=document.createElement("button"),c=a>=r.length;o.innerHTML=`<b>${i}</b><small>${s}</small><i>${r.map((l,h)=>`<u class="${h<a?"f":""}"></u>`).join("")}</i><em>${c?"Best":Me(r[a])}</em>`,o.disabled=c||nt.cash<r[a],o.onclick=()=>{nt.cash-=r[a],nt[e]++,Nc(),ie.power(),ei(),Wu()},n.append(o)}let t=It("paints");t.textContent="",fm.forEach(([e,...i],s)=>{let r=document.createElement("button"),a=nt.own.includes(s);r.style.setProperty("--c",`rgb(${i.map(o=>Math.round(Math.sqrt(o)*255))})`),r.setAttribute("aria-label",e+(a?"":", \u20AC20")),r.title=e,r.className=s===nt.paint?"sel":"",r.innerHTML=a?"":"<span>\u20AC20</span>",r.disabled=!a&&nt.cash<20,r.onclick=()=>{a||(nt.cash-=20,nt.own.push(s)),nt.paint=s,Nc(),ie.click(),ei(),Wu(),mc()},t.append(r)})}function ju(){Object.assign(W,{x:22,z:Le[1]+3.9,y:0,h:-Math.PI/2,vx:0,vz:0,vf:0,vl:0,steer:0,air:!1}),Qi=W.h,F.job=null,F.boost=1,F.chase=0}function Qu(){let n=nt.jobs>0||nt.earned>0;It("go").textContent=n?"Keep driving":"Drive",It("new").hidden=!n,It("status").textContent=n?nt.won?`Debt free, with ${Me(nt.cash)} in your pocket.`:`You still owe ${Me(nt.debt)} and have ${Me(nt.cash)}.`:""}var kc=0;function td(){!Li.classList.contains("ready")||F.mode==="play"||(ie.start(),ie.click(),Qa("play"),F.mode="play",kc=1,ie.play("city"),nt.seen.first||yi(`You owe ${Me(nt.debt)}. Follow the arrow to your first job.`,6e3),Oc=performance.now())}It("go").onclick=td;It("new").onclick=()=>{nt=dm(),ei(),Nc(),zc(),_m(),Qu(),td()};It("pause").onclick=()=>F.mode==="play"&&$u(!0);It("resume").onclick=It("leave").onclick=It("leave2").onclick=It("wgo").onclick=eo;It("paymin").onclick=()=>Ju(Cr);It("payall").onclick=()=>Ju(1e9);It("quit").onclick=()=>{F.job&&F.job.kind==="taxi"&&zc(),F.chase&&ja(60),ie.stop(),ie.duck(!1),ju(),Rr=0,kc=0,F.mode="menu",Qu(),Qa("menu"),ei()};It("reload").onclick=()=>location.reload();It("quitjob").onclick=()=>{F.job&&Za(0,0,"Job dropped. Pick another one whenever you like.")};It("unstick").onclick=()=>{let n=Te.slice().sort((t,e)=>Math.hypot(t.x-W.x,t.z-W.z)-Math.hypot(e.x-W.x,e.z-W.z))[0];Object.assign(W,{x:n.x,z:n.z,y:0,vx:0,vz:0,air:!1}),eo()};for(let n of document.querySelectorAll(".mute"))n.onclick=()=>{let t=ie.toggle();document.querySelectorAll(".mute").forEach(e=>{e.setAttribute("aria-pressed",!t),e.textContent=t?"Sound on":"Sound off"})};document.addEventListener("visibilitychange",()=>{document.hidden?(F.mode==="play"&&$u(!0),ie.sleep(!0)):ie.sleep(!1)});addEventListener("resize",()=>{je&&gr()});var Oc=0,Ha=0,Wa=0;function Tm(n){if(F.mode==="stop")return;kc&&(Rr=Rc?1:Math.min(1,Rr+n/1.3));let t=Math.max(1,Math.ceil(n/.02));for(let e=0;e<t&&(F.mode==="play"||F.mode==="menu");e++)Mm(n/t);Yu(n),qu(n),F.mode==="play"&&(bm(),ie.motor(Math.abs(W.vf),F.k?.gas?1:0,W.air?0:qa,F.chase?ve(1.2-F.near_/90,.15,1):0))}function Am(n){if(requestAnimationFrame(Am),!Li.classList.contains("ready"))return;let t=n-Oc;Oc=n;let e=ve(t/1e3,.001,.05);F.mode!=="stop"&&(Tm(e),mc(),t<200&&(Ha=pn(Ha||t,t,.04),++Wa>70&&(Ha>24&&fn.ratio>.62?(fn.ratio=Math.max(.6,fn.ratio*.86),gr(),Wa=0):Ha>27&&fn.wet?(fn.wet=!1,Wa=0):Ha<13&&fn.ratio<fn.max&&Wa>400&&(fn.ratio=Math.min(fn.max,fn.ratio*1.1),gr(),Wa=0))))}var DM=["road_c","road_n","road_m","pave_c","pave_n","brick_c","brick_n","brickw_c","brickw_n","conc_c","conc_n","plast_c","plast_n","win_c","shop_c","sign_c","city_env"],cm=["street0","street1","street2"];async function NM(){try{let[n,t]=await Promise.all([Promise.all(cm.map(xu)),Promise.all(["props","props_city","props_drive"].map(xu)),...DM.map(gu),...cm.map(e=>gu(e+"_lm"))]);SM(n,t),ju(),zc(),gr(),Qu(),F.k=null,Yu(.016),qu(.016),Li.classList.add("ready"),It("load").hidden=!0}catch(n){console.error(n),It("loadt").textContent="The game did not finish loading. Check your connection and try again.",It("reload").hidden=!1}}Pi&&Li.classList.add("touch");bp&&(window.game={S:F,me:W,get G$(){return nt},step:Mm,advance:Tm,view:Yu,place:qu,draw:mc,camera:ze,Q:fn,resize:gr,go:td,start:Ou,SPOT:ye,get traffic(){return ts},get vans(){return Ls},K:Cn,touchK:ti,spawn:ju,bank:Vu,garage:wm,pay:Ju,win:Ku,closeAll:eo,money:Sm,route:vr,renderer:vn,GATES:vm,rows:Is,hud:bm,set intro(n){Rr=n,kc=1},set cam(n){Qi=n},stop:to,peds:Bc,U:_e,film:Zn});Qa("menu");NM().then(()=>{location.hash!=="#test"&&requestAnimationFrame(Am)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
