var ng=Object.defineProperty;var ig=(n,t)=>{for(var e in t)ng(n,e,{get:t[e],enumerable:!0})};var sp=0,Au=1,rp=2;var ja=1,ap=2,qr=3,_i=0,yn=1,Mn=2,Ks=0,Yr=1,Qa=2,Eu=3,Ru=4,op=5;var js=100,lp=101,cp=102,hp=103,up=104,fp=200,dp=201,pp=202,mp=203,Cu=204,Pu=205,gp=206,xp=207,vp=208,_p=209,yp=210,Mp=211,bp=212,Sp=213,wp=214,Pl=0,Il=1,Ll=2,Ir=3,Dl=4,Nl=5,Ul=6,Fl=7,Iu=0,Tp=1,Ap=2,ri=0,Lu=1,Du=2,Nu=3,Uu=4,Fu=5,zu=6,Ou=7;var Bu=300,Qi=301,Ms=302,to=303,eo=304,Hs=1e3,ei=1001,zl=1002,Oe=1003,uc=1004;var ku=1005;var _n=1006,Ep=1007;var Oi=1008;var Zn=1009,Gu=1010,Vu=1011,$r=1012,fc=1013,yi=1014,Un=1015,Jn=1016,dc=1017,pc=1018,Qs=1020,Hu=35902,Wu=35899,Xu=1021,qu=1022,Kn=1023,Di=1026,Bi=1027,mc=1028,gc=1029,bs=1030,xc=1031;var vc=1033,no=33776,io=33777,so=33778,ro=33779,_c=35840,yc=35841,Mc=35842,bc=35843,Sc=36196,wc=37492,Tc=37496,Ac=37488,Ec=37489,ao=37490,Rc=37491,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,Fc=37815,zc=37816,Oc=37817,Bc=37818,kc=37819,Gc=37820,Vc=37821,Hc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,oo=36285,$c=36286;var Ea=2300,Ol=2301,El=2302,gu=2303,xu=2400,vu=2401,_u=2402;var Rp=3200;var Yu=0,Cp=1,Mi="",xn="srgb",Ws="srgb-linear",Ra="linear",Ce="srgb";var Rl=7680;var Pp=519,Ip=512,Lp=513,Dp=514,$u=515,Np=516,Up=517,Zu=518,Ju=519,Fp=35044,lo=35048;var Ku="300 es",ni=2e3,Ca=2001;function sg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var rg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rg.Float16Array=Float16Array);function ag(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zp(){let n=Lr("canvas");return n.style.display="block",n}var wd={},Dr=null;function ju(...n){let t="THREE."+n.shift();Dr?Dr("log",t,...n):console.log(t,...n)}function Op(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=Op(n);let t="THREE."+n.shift();if(Dr)Dr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=Op(n);let t="THREE."+n.shift();if(Dr)Dr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Li(...n){let t=n.join(" ");t in wd||(wd[t]=!0,Yt(...n))}function Bp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var kp={[Pl]:Pl,[Ll]:Ul,[Dl]:Dl,[Ir]:Nl,[Il]:Il,[Ul]:Ll,[Fl]:Fl,[Nl]:Ir},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,Sa=Math.PI/180,Nr=180/Math.PI;function tr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Qu(n,t){return(n%t+t)%t}function og(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function lg(n,t,e){return n!==t?(e-n)/(t-n):0}function wa(n,t,e){return(1-e)*n+e*t}function cg(n,t,e,i){return wa(n,t,1-Math.exp(-e*i))}function hg(n,t=1){return t-Math.abs(Qu(n,t*2)-t)}function ug(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function fg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function dg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function pg(n,t){return n+Math.random()*(t-n)}function mg(n){return n*(.5-Math.random())}function gg(n){n!==void 0&&(Td=n);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xg(n){return n*Sa}function vg(n){return n*Nr}function _g(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function yg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function co(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Mg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*v,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*v,o*c);break;case"ZYZ":n.set(l*v,l*d,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Vp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ef={DEG2RAD:Sa,RAD2DEG:Nr,generateUUID:tr,clamp:ce,euclideanModulo:Qu,mapLinear:og,inverseLerp:lg,lerp:wa,damp:cg,pingpong:hg,smoothstep:ug,smootherstep:fg,randInt:dg,randFloat:pg,randFloatSpread:mg,seededRandom:gg,degToRad:xg,radToDeg:vg,isPowerOfTwo:_g,ceilPowerOfTwo:yg,floorPowerOfTwo:co,setQuaternionFromProperEuler:Mg,normalize:Vp,denormalize:Gp},gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],v=r[a+2],g=r[a+3];if(u!==g||l!==f||c!==d||h!==v){let p=l*f+c*d+h*v+u*g;p<0&&(f=-f,d=-d,v=-v,g=-g,p=-p);let m=1-o;if(p<.9995){let S=Math.acos(p),A=Math.sin(S);m=Math.sin(m*S)/A,o=Math.sin(o*S)/A,l=l*m+f*o,c=c*m+d*o,h=h*m+v*o,u=u*m+g*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+v*o,u=u*m+g*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*d-c*f,t[e+1]=l*v+h*f+c*u-o*d,t[e+2]=c*v+h*d+o*f-l*u,t[e+3]=h*v-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qh.copy(this).projectOnVector(t),this.sub(qh)}reflect(t){return this.sub(qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new B,Ad=new ii,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],v=i[8],g=s[0],p=s[3],m=s[6],S=s[1],A=s[4],M=s[7],E=s[2],_=s[5],x=s[8];return r[0]=a*g+o*S+l*E,r[3]=a*p+o*A+l*_,r[6]=a*m+o*M+l*x,r[1]=c*g+h*S+u*E,r[4]=c*p+h*A+u*_,r[7]=c*m+h*M+u*x,r[2]=f*g+d*S+v*E,r[5]=f*p+d*A+v*_,r[8]=f*m+d*M+v*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,v=e*u+i*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new te,Ed=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bg(){let n={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ws]:{primaries:t,whitePoint:i,transfer:Ra,toXYZ:Ed,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:Ed,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var xe=bg();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{mr===void 0&&(mr=Lr("canvas")),mr.width=t.width,mr.height=t.height;let s=mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sg=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($h(s[a].image)):r.push($h(s[a]))}else r=$h(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var wg=0,Zh=new B,En=class n extends Ni{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ei,s=ei,r=_n,a=Oi,o=Kn,l=Zn,c=n.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=tr(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Bu;En.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(d+1)/2,E=(m+1)/2,_=(h+f)/4,x=(u+g)/4,T=(v+p)/4;return A>M&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=_/i,r=x/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=_/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=T/r),this.set(i,s,r,e),this}let S=Math.sqrt((p-v)*(p-v)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-v)/S,this.y=(u-g)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends kl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pa=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,v,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,v,g,p)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,v,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=v,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,v=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+v*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=v+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,v=c*h,g=c*u;e[0]=f+g*o,e[4]=v*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-v,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,v=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=v+d*o,e[1]=d+v*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,v=o*h,g=o*u;e[0]=l*h,e[4]=v*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=v*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+v,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,d=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-v,e[2]=v*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tg,t,Ag)}lookAt(t,e,i){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ds.crossVectors(i,Xn),ds.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ds.crossVectors(i,Xn)),ds.normalize(),Qo.crossVectors(Xn,ds),s[0]=ds.x,s[4]=Qo.x,s[8]=Xn.x,s[1]=ds.y,s[5]=Qo.y,s[9]=Xn.y,s[2]=ds.z,s[6]=Qo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],v=i[2],g=i[6],p=i[10],m=i[14],S=i[3],A=i[7],M=i[11],E=i[15],_=s[0],x=s[4],T=s[8],D=s[12],P=s[1],N=s[5],U=s[9],I=s[13],F=s[2],G=s[6],Z=s[10],k=s[14],$=s[3],X=s[7],j=s[11],ot=s[15];return r[0]=a*_+o*P+l*F+c*$,r[4]=a*x+o*N+l*G+c*X,r[8]=a*T+o*U+l*Z+c*j,r[12]=a*D+o*I+l*k+c*ot,r[1]=h*_+u*P+f*F+d*$,r[5]=h*x+u*N+f*G+d*X,r[9]=h*T+u*U+f*Z+d*j,r[13]=h*D+u*I+f*k+d*ot,r[2]=v*_+g*P+p*F+m*$,r[6]=v*x+g*N+p*G+m*X,r[10]=v*T+g*U+p*Z+m*j,r[14]=v*D+g*I+p*k+m*ot,r[3]=S*_+A*P+M*F+E*$,r[7]=S*x+A*N+M*G+E*X,r[11]=S*T+A*U+M*Z+E*j,r[15]=S*D+A*I+M*k+E*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],v=t[3],g=t[7],p=t[11],m=t[15],S=l*d-c*f,A=o*d-c*u,M=o*f-l*u,E=a*d-c*h,_=a*f-l*h,x=a*u-o*h;return e*(g*S-p*A+m*M)-i*(v*S-p*E+m*_)+s*(v*A-g*E+m*x)-r*(v*M-g*_+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],v=t[12],g=t[13],p=t[14],m=t[15],S=e*o-i*a,A=e*l-s*a,M=e*c-r*a,E=i*l-s*o,_=i*c-r*o,x=s*c-r*l,T=h*g-u*v,D=h*p-f*v,P=h*m-d*v,N=u*p-f*g,U=u*m-d*g,I=f*m-d*p,F=S*I-A*U+M*N+E*P-_*D+x*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return t[0]=(o*I-l*U+c*N)*G,t[1]=(s*U-i*I-r*N)*G,t[2]=(g*x-p*_+m*E)*G,t[3]=(f*_-u*x-d*E)*G,t[4]=(l*P-a*I-c*D)*G,t[5]=(e*I-s*P+r*D)*G,t[6]=(p*M-v*x-m*A)*G,t[7]=(h*x-f*M+d*A)*G,t[8]=(a*U-o*P+c*T)*G,t[9]=(i*P-e*U-r*T)*G,t[10]=(v*_-g*M+m*S)*G,t[11]=(u*M-h*_-d*S)*G,t[12]=(o*D-a*N-l*T)*G,t[13]=(e*N-i*D+s*T)*G,t[14]=(g*A-v*E-p*S)*G,t[15]=(h*E-u*A+f*S)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,v=r*u,g=a*h,p=a*u,m=o*u,S=l*c,A=l*h,M=l*u,E=i.x,_=i.y,x=i.z;return s[0]=(1-(g+m))*E,s[1]=(d+M)*E,s[2]=(v-A)*E,s[3]=0,s[4]=(d-M)*_,s[5]=(1-(f+m))*_,s[6]=(p+S)*_,s[7]=0,s[8]=(v+A)*x,s[9]=(p-S)*x,s[10]=(1-(f+g))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,u=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,e.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),v,g;if(l)v=r/(a-r),g=a*r/(a-r);else if(o===ni)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ca)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),v,g;if(l)v=1/(a-r),g=a/(a-r);else if(o===ni)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ca)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gr=new B,pi=new Pe,Tg=new B(0,0,0),Ag=new B(1,1,1),ds=new B,Qo=new B,Xn=new B,Cd=new Pe,Pd=new ii,xs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Eg=0,Id=new B,xr=new ii,qi=new Pe,tl=new B,ga=new B,Rg=new B,Cg=new ii,Ld=new B(1,0,0),Dd=new B(0,1,0),Nd=new B(0,0,1),Ud={type:"added"},Pg={type:"removed"},vr={type:"childadded",child:null},Jh={type:"childremoved",child:null},Kh=!0,jh=!0,Ui=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new xs,i=new ii,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new te}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Kh,this.matrixWorldAutoUpdate=jh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?tl.copy(t):tl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ga,tl,this.up):qi.lookAt(tl,ga,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(qi),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ud),vr.child=t,this.dispatchEvent(vr),vr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pg),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ud),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,t,Rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,Cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh=t}};Ui.DEFAULT_UP=new B(0,1,0);var Re=class extends Ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Qh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var se=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=Qu(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Qh(a,r,t+1/3),this.g=Qh(a,r,t),this.b=Qh(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let i=Hp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return xe.workingToColorSpace(An.copy(this),t),Math.round(ce(An.r*255,0,255))*65536+Math.round(ce(An.g*255,0,255))*256+Math.round(ce(An.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(An.copy(this),e);let i=An.r,s=An.g,r=An.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=xn){xe.workingToColorSpace(An.copy(this),t);let e=An.r,i=An.g,s=An.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(zs),mi.s===0&&(mi.h=zs.h),zs.s===0&&(zs.h=mi.h);let i=wa(mi.h,zs.h,e),s=wa(mi.s,zs.s,e),r=wa(mi.l,zs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new se;se.NAMES=Hp;var zr=class extends Ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new B,Yi=new B,tu=new B,$i=new B,_r=new B,yr=new B,Fd=new B,eu=new B,nu=new B,iu=new B,su=new Ie,ru=new Ie,au=new Ie,La=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){gi.subVectors(s,e),Yi.subVectors(i,e),tu.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(Yi),l=gi.dot(tu),c=Yi.dot(Yi),h=Yi.dot(tu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return su.setScalar(0),ru.setScalar(0),au.setScalar(0),su.fromBufferAttribute(t,e),ru.fromBufferAttribute(t,i),au.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(su,r.x),a.addScaledVector(ru,r.y),a.addScaledVector(au,r.z),a}static isFrontFacing(t,e,i,s){return gi.subVectors(i,e),Yi.subVectors(t,e),gi.cross(Yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),gi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;_r.subVectors(s,i),yr.subVectors(r,i),eu.subVectors(t,i);let l=_r.dot(eu),c=yr.dot(eu);if(l<=0&&c<=0)return e.copy(i);nu.subVectors(t,s);let h=_r.dot(nu),u=yr.dot(nu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(_r,a);iu.subVectors(t,r);let d=_r.dot(iu),v=yr.dot(iu);if(v>=0&&d<=v)return e.copy(r);let g=d*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(yr,o);let p=h*v-d*u;if(p<=0&&u-h>=0&&d-v>=0)return Fd.subVectors(r,s),o=(u-h)/(u-h+(d-v)),e.copy(s).addScaledVector(Fd,o);let m=1/(p+g+f);return a=g*m,o=f*m,e.copy(i).addScaledVector(_r,a).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),el.copy(i.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xa),nl.subVectors(this.max,xa),Mr.subVectors(t.a,xa),br.subVectors(t.b,xa),Sr.subVectors(t.c,xa),!ou(Lg,Mr,br,Sr,nl)))return!1;ps.subVectors(br,Mr),ms.subVectors(Sr,br),Os.subVectors(Mr,Sr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Os.z,Os.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Os.z,0,-Os.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Os.y,Os.x,0];return ou(e,Mr,br,Sr,nl)?(il.crossVectors(ps,ms),e=[il.x,il.y,il.z],ou(e,Mr,br,Sr,nl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new B,new B,new B,new B,new B,new B,new B,new B],xi=new B,el=new Fi,Mr=new B,br=new B,Sr=new B,ps=new B,ms=new B,Os=new B,xa=new B,nl=new B,il=new B,Bs=new B,Lg=[1,0,0,0,1,0,0,0,1];function ou(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Bs.fromArray(n,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new B,sl=new gt,Dg=0,ke=class extends Ni{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fp,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?tf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}};var Da=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Na=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var vn=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ng=new Fi,va=new B,lu=new B,zi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ng.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);let e=va.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(va,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(lu)),this.expandByPoint(va.copy(t.center).sub(lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ug=0,ti=new Pe,cu=new Ui,wr=new B,qn=new Fi,_a=new Fi,Pi=new B,rl=new B,al=new B,sn=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sg(t)?Na:Da)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(rl.addVectors(this.boundingBox.min,qn.min),al.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(rl),this.boundingBox.expandByPoint(al)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(rl.addVectors(qn.min,_a.min),al.addVectors(qn.max,_a.max),qn.expandByPoint(rl),qn.expandByPoint(al)):(qn.expandByPoint(_a.min),qn.expandByPoint(_a.max))}qn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Pi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(t,c),Pi.add(wr)),s=Math.max(s,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new B,l[D]=new B;let h=new B,u=new B,f=new B,d=new gt,v=new gt,g=new gt,p=new B,m=new B;function S(D,P,N){c[D]=c[P]=c[N]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,N),d.fromBufferAttribute(r,D),v.fromBufferAttribute(r,P),g.fromBufferAttribute(r,N),u.sub(h),f.sub(h),v.sub(d),g.sub(d);let U=1/(v.x*g.y-g.x*v.y);isFinite(U)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(f,-v.y).multiplyScalar(U),m.copy(f).multiplyScalar(v.x).addScaledVector(u,-g.x).multiplyScalar(U),o[D].add(p),o[P].add(p),o[N].add(p),l[D].add(m),l[P].add(m),l[N].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,P=A.length;D<P;++D){let N=A[D],U=N.start,I=N.count;for(let F=U,G=Math.min(t.count,U+I);F<G;F+=3)S(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new B,E=new B,_=new B,x=new B;function T(D){_.fromBufferAttribute(s,D),x.copy(_);let P=o[D];M.copy(P),M.sub(_.multiplyScalar(_.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,P);let U=E.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,U)}for(let D=0,P=i.count;D<P;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let v=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,v=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let m=0;m<h;m++)f[v++]=c[d++]}return new ke(f,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hu=new B,Fg=new B,zg=new te,vi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hu.subVectors(i,e).cross(Fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zg.getNormalMatrix(t),s=this.coplanarPoint(hu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Og=0,Xs=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Yr,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Pu,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ji=new B,uu=new B,ol=new B,ll=new B,Vl=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uu.copy(t).add(e).multiplyScalar(.5),ol.copy(e).sub(t).normalize(),ll.copy(this.origin).sub(uu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ol),o=ll.dot(this.direction),l=-ll.dot(ol),c=ll.lengthSq(),h=Math.abs(1-a*a),u,f,d,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uu).addScaledVector(ol,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,v=e.x-a.x,g=e.y-a.y,p=e.z-a.z,m=i.x-a.x,S=i.y-a.y,A=i.z-a.z,M=Math.abs(l),E=Math.abs(c),_=Math.abs(h),x,T,D,P,N,U,I,F,G,Z,k,$;if(M>=E&&M>=_?(D=l,U=u,G=v,$=m,l>=0?(x=c,T=h,P=f,N=d,I=g,F=p,Z=S,k=A):(x=h,T=c,P=d,N=f,I=p,F=g,Z=A,k=S)):E>=_?(D=c,U=f,G=g,$=S,c>=0?(x=h,T=l,P=d,N=u,I=p,F=v,Z=A,k=m):(x=l,T=h,P=u,N=d,I=v,F=p,Z=m,k=A)):(D=h,U=d,G=p,$=A,h>=0?(x=l,T=c,P=u,N=f,I=v,F=g,Z=m,k=S):(x=c,T=l,P=f,N=u,I=g,F=v,Z=S,k=m)),D===0)return null;let X=x/D,j=T/D,ot=1/D,Tt=P-X*U,Ht=N-j*U,J=I-X*G,ct=F-j*G,Rt=Z-X*$,It=k-j*$,ut=Rt*ct-It*J,Ot=Tt*It-Ht*Rt,Ee=J*Ht-ct*Tt;if(s){if(ut<0||Ot<0||Ee<0)return null}else if((ut<0||Ot<0||Ee<0)&&(ut>0||Ot>0||Ee>0))return null;let Wt=ut+Ot+Ee;if(Wt===0)return null;let le=ot*(ut*U+Ot*G+Ee*$);return(Wt>0?le<0:le>0)?null:this.at(le/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hl=class extends Xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zd=new Pe,ks=new Vl,cl=new zi,Od=new B,hl=new B,ul=new B,fl=new B,Bd=new B,kd=new B,Gd=new B,dl=new gt,pl=new gt,ml=new gt,fu=new Ie,gl=new Ie,Vd=new B,xl=new B,Gt=class extends Ui{constructor(t=new sn,e=new Hl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){gl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(fu.fromBufferAttribute(a[c],e),o?gl.addScaledVector(fu,u):gl.addScaledVector(fu.sub(i),u))}i.add(gl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(cl.containsPoint(ks.origin)===!1&&(ks.intersectSphere(cl,Od)===null||ks.origin.distanceToSquared(Od)>(t.far-t.near)**2))&&(zd.copy(r).invert(),ks.copy(t.ray).applyMatrix4(zd),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){let p=f[v],m=a[p.materialIndex],S=Math.max(p.start,d.start),A=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,E=A;M<E;M+=3){let _=o.getX(M),x=o.getX(M+1),T=o.getX(M+2);s=vl(this,m,t,i,c,h,u,_,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){let S=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=vl(this,a,t,i,c,h,u,S,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){let p=f[v],m=a[p.materialIndex],S=Math.max(p.start,d.start),A=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,E=A;M<E;M+=3){let _=M,x=M+1,T=M+2;s=vl(this,m,t,i,c,h,u,_,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){let S=p,A=p+1,M=p+2;s=vl(this,a,t,i,c,h,u,S,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Bg(n,t,e,i,s,r,a,o){let l;if(t.side===yn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===_i,o),l===null)return null;xl.copy(o),xl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:n}}function vl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,hl),n.getVertexAttribute("position",l,ul),n.getVertexAttribute("position",c,fl);let h=Bg(n,t,e,i,hl,ul,fl,Vd);if(h){let u=new B;La.getBarycoord(Vd,hl,ul,fl,u),s&&(n.getVertexAttribute("uv",o,dl),n.getVertexAttribute("uv",l,pl),n.getVertexAttribute("uv",c,ml),h.uv=new gt().addScaledVector(dl,u.x).addScaledVector(pl,u.y).addScaledVector(ml,u.z)),r&&(n.getVertexAttribute("uv1",o,dl),n.getVertexAttribute("uv1",l,pl),n.getVertexAttribute("uv1",c,ml),h.uv1=new gt().addScaledVector(dl,u.x).addScaledVector(pl,u.y).addScaledVector(ml,u.z)),a&&(n.getVertexAttribute("normal",o,Bd),n.getVertexAttribute("normal",l,kd),n.getVertexAttribute("normal",c,Gd),h.normal=new B().addScaledVector(Bd,u.x).addScaledVector(kd,u.y).addScaledVector(Gd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};La.getNormal(hl,ul,fl,f.normal),h.face=f,h.barycoord=u}return h}var qs=class extends En{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Oe,h=Oe,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Pe,Hd=new Pe,_l=[],Wd=new Fi,kg=new Pe,ya=new Gt,Ma=new zi,$s=class extends Gt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),Wd.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),Ma.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Hd.multiplyMatrices(i,Tr),ya.matrixWorld=Hd,ya.raycast(t,_l);for(let a=0,o=_l.length;a<o;a++){let l=_l[a];l.instanceId=r,l.object=this,e.push(l)}_l.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,mc,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new zi,Gg=new gt(.5,.5),yl=new B,Zs=class{constructor(t=new vi,e=new vi,i=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],v=r[8],g=r[9],p=r[10],m=r[11],S=r[12],A=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,m-v,E-S).normalize(),s[1].setComponents(c+a,d+h,m+v,E+S).normalize(),s[2].setComponents(c+o,d+u,m+g,E+A).normalize(),s[3].setComponents(c-o,d-u,m-g,E-A).normalize(),i)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,m-p,E-M).normalize();else if(s[4].setComponents(c-l,d-f,m-p,E-M).normalize(),e===ni)s[5].setComponents(c+l,d+f,m+p,E+M).normalize();else if(e===Ca)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=Gg.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(yl.x=s.normal.x>0?t.max.x:t.min.x,yl.y=s.normal.y>0?t.max.y:t.min.y,yl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new Pe,Wl=class n{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ua=class extends En{constructor(t=[],e=Qi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fa=class extends En{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends En{constructor(t,e,i=yi,s,r,a,o=Oe,l=Oe,c,h=Di,u=1){if(h!==Di&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},za=class extends ji{constructor(t,e=yi,i=Qi,s,r,a=Oe,o=Oe,l,c=Di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Or=class n extends sn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vn(c,3)),this.setAttribute("normal",new vn(h,3)),this.setAttribute("uv",new vn(u,2));function v(g,p,m,S,A,M,E,_,x,T,D){let P=M/x,N=E/T,U=M/2,I=E/2,F=_/2,G=x+1,Z=T+1,k=0,$=0,X=new B;for(let j=0;j<Z;j++){let ot=j*N-I;for(let Tt=0;Tt<G;Tt++){let Ht=Tt*P-U;X[g]=Ht*S,X[p]=ot*A,X[m]=F,c.push(X.x,X.y,X.z),X[g]=0,X[p]=0,X[m]=_>0?1:-1,h.push(X.x,X.y,X.z),u.push(Tt/x),u.push(1-j/T),k+=1}}for(let j=0;j<T;j++)for(let ot=0;ot<x;ot++){let Tt=f+ot+G*j,Ht=f+ot+G*(j+1),J=f+(ot+1)+G*(j+1),ct=f+(ot+1)+G*j;l.push(Tt,Ht,ct),l.push(Ht,J,ct),$+=6}o.addGroup(d,$,D),d+=$,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Br=class n extends sn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],v=0,g=[],p=i/2,m=0;S(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new vn(u,3)),this.setAttribute("normal",new vn(f,3)),this.setAttribute("uv",new vn(d,2));function S(){let M=new B,E=new B,_=0,x=(e-t)/i;for(let T=0;T<=r;T++){let D=[],P=T/r,N=P*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,F=I*l+o,G=Math.sin(F),Z=Math.cos(F);E.x=N*G,E.y=-P*i+p,E.z=N*Z,u.push(E.x,E.y,E.z),M.set(G,x,Z).normalize(),f.push(M.x,M.y,M.z),d.push(I,1-P),D.push(v++)}g.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let P=g[D][T],N=g[D+1][T],U=g[D+1][T+1],I=g[D][T+1];(t>0||D!==0)&&(h.push(P,N,I),_+=3),(e>0||D!==r-1)&&(h.push(N,U,I),_+=3)}c.addGroup(m,_,0),m+=_}function A(M){let E=v,_=new gt,x=new B,T=0,D=M===!0?t:e,P=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*P,0),f.push(0,P,0),d.push(.5,.5),v++;let N=v;for(let U=0;U<=s;U++){let F=U/s*l+o,G=Math.cos(F),Z=Math.sin(F);x.x=D*Z,x.y=p*P,x.z=D*G,u.push(x.x,x.y,x.z),f.push(0,P,0),_.x=G*.5+.5,_.y=Z*.5*P+.5,d.push(_.x,_.y),v++}for(let U=0;U<s;U++){let I=E+U,F=N+U;M===!0?h.push(F,F+1,I):h.push(F+1,F,I),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new Pe;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends Yn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xl=class extends kr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var qd=new B,Yd=new B,du=new nf,pu=new nf,mu=new nf,ql=class extends Yn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Yd.subVectors(s[0],s[1]).add(s[0]),c=Yd);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),v<1e-4&&(v=g),p<1e-4&&(p=g),du.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,g,p),pu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,g,p),mu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,g,p)}else this.curveType==="catmullrom"&&(du.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),pu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),mu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(du.calc(l),pu.calc(l),mu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $d(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Vg(n,t){let e=1-n;return e*e*t}function Hg(n,t){return 2*(1-n)*n*t}function Wg(n,t){return n*n*t}function Ta(n,t,e,i){return Vg(n,t)+Hg(n,e)+Wg(n,i)}function Xg(n,t){let e=1-n;return e*e*e*t}function qg(n,t){let e=1-n;return 3*e*e*n*t}function Yg(n,t){return 3*(1-n)*n*n*t}function $g(n,t){return n*n*n*t}function Aa(n,t,e,i,s){return Xg(n,t)+qg(n,e)+Yg(n,i)+$g(n,s)}var Ba=class extends Yn{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Aa(t,s.x,r.x,a.x,o.x),Aa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yl=class extends Yn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Aa(t,s.x,r.x,a.x,o.x),Aa(t,s.y,r.y,a.y,o.y),Aa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Yn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends Yn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Yn{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ta(t,s.x,r.x,a.x),Ta(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends Yn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ta(t,s.x,r.x,a.x),Ta(t,s.y,r.y,a.y),Ta(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set($d(o,l.x,c.x,h.x,u.x),$d(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},yu=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:ql,CubicBezierCurve:Ba,CubicBezierCurve3:Yl,EllipseCurve:kr,LineCurve:ka,LineCurve3:$l,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Zl,SplineCurve:Va}),Jl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new yu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ha=class extends Jl{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ka(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ga(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ba(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Va(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new kr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gr=class extends Ha{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ha().fromJSON(s))}return this}};function Zg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Wp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=tx(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=n[f],v=n[f+1];d<o&&(o=d),v<l&&(l=v),d>h&&(h=d),v>u&&(u=v)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Wa(r,a,e,o,l,c,0),a}function Wp(n,t,e,i,s){let r;if(s===ux(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Zd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Zd(a/i|0,n[a],n[a+1],r);return r&&Vr(r,r.next)&&(qa(r),r=r.next),r}function Js(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Vr(e,e.next)||We(e.prev,e,e.next)===0)){if(qa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Wa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&rx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Kg(n,i,s,r):Jg(n)){t.push(l.i,n.i,c.i),qa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=jg(Js(n),t),Wa(n,t,e,i,s,r,2)):a===2&&Qg(n,t,e,i,s,r):Wa(Js(n),t,e,i,s,r,1);break}}}function Jg(n){let t=n.prev,e=n,i=n.next;if(We(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&ba(s,o,r,l,a,c,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Kg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(We(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),v=Math.min(h,u,f),g=Math.max(o,l,c),p=Math.max(h,u,f),m=Mu(d,v,t,e,i),S=Mu(g,p,t,e,i),A=n.prevZ,M=n.nextZ;for(;A&&A.z>=m&&M&&M.z<=S;){if(A.x>=d&&A.x<=g&&A.y>=v&&A.y<=p&&A!==s&&A!==a&&ba(o,h,l,u,c,f,A.x,A.y)&&We(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=d&&M.x<=g&&M.y>=v&&M.y<=p&&M!==s&&M!==a&&ba(o,h,l,u,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=m;){if(A.x>=d&&A.x<=g&&A.y>=v&&A.y<=p&&A!==s&&A!==a&&ba(o,h,l,u,c,f,A.x,A.y)&&We(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=g&&M.y>=v&&M.y<=p&&M!==s&&M!==a&&ba(o,h,l,u,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function jg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Vr(i,s)&&qp(i,e,e.next,s)&&Xa(i,s)&&Xa(s,i)&&(t.push(i.i,e.i,s.i),qa(e),qa(e.next),e=n=s),e=e.next}while(e!==n);return Js(e)}function Qg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lx(a,o)){let l=Yp(a,o);a=Js(a,a.next),l=Js(l,l.next),Wa(a,t,e,i,s,r,0),Wa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function tx(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Wp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ox(c))}s.sort(ex);for(let r=0;r<s.length;r++)e=nx(s[r],e);return e}function ex(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function nx(n,t){let e=ix(n,t);if(!e)return t;let i=Yp(e,n);return Js(i,i.next),Js(e,e.next)}function ix(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Vr(n,e))return e;do{if(Vr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Xp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Xa(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&sx(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function sx(n,t){return We(n.prev,n,t.prev)<0&&We(t.next,n,n.next)<0}function rx(n,t,e,i){let s=n;do s.z===0&&(s.z=Mu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ax(s)}function ax(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Mu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ox(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Xp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ba(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Xp(n,t,e,i,s,r,a,o)}function lx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!cx(n,t)&&(Xa(n,t)&&Xa(t,n)&&hx(n,t)&&(We(n.prev,n,t.prev)||We(n,t.prev,t))||Vr(n,t)&&We(n.prev,n,n.next)>0&&We(t.prev,t,t.next)>0)}function We(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Vr(n,t){return n.x===t.x&&n.y===t.y}function qp(n,t,e,i){let s=bl(We(n,t,e)),r=bl(We(n,t,i)),a=bl(We(e,i,n)),o=bl(We(e,i,t));return!!(s!==r&&a!==o||s===0&&Ml(n,e,t)||r===0&&Ml(n,i,t)||a===0&&Ml(e,n,i)||o===0&&Ml(e,t,i))}function Ml(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function bl(n){return n>0?1:n<0?-1:0}function cx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xa(n,t){return We(n.prev,n,n.next)<0?We(n,t,n.next)>=0&&We(n,n.prev,t)>=0:We(n,t,n.prev)<0||We(n,n.next,t)<0}function hx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Yp(n,t){let e=bu(n.i,n.x,n.y),i=bu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Zd(n,t,e,i){let s=bu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ux(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Su=class{static triangulate(t,e,i=2){return Zg(t,e,i)}},Vs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Jd(t),Kd(i,t);let a=t.length;e.forEach(Jd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Kd(i,e[l]);let o=Su.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Kd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ya=class n extends sn{constructor(t=new Gr([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new vn(s,3)),this.setAttribute("uv",new vn(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:fx,A,M=!1,E,_,x,T;if(m){A=m.getSpacedPoints(h),M=!0,f=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,nt),_=new B,x=new B,T=new B}f||(p=0,d=0,v=0,g=0);let D=o.extractPoints(c),P=D.shape,N=D.holes;!Vs.isClockWise(P)&&(P=P.reverse());for(let nt=0,pt=N.length;nt<pt;nt++){let ht=N[nt];Vs.isClockWise(ht)&&(N[nt]=ht.reverse())}function I(nt){let ht=10000000000000001e-36,Pt=nt[0];for(let yt=1;yt<=nt.length;yt++){let ne=yt%nt.length,Bt=nt[ne],he=Bt.x-Pt.x,me=Bt.y-Pt.y,we=he*he+me*me,O=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Pt.x),Math.abs(Pt.y)),tn=ht*O*O;if(we<=tn){nt.splice(ne,1),yt--;continue}Pt=Bt}}I(P),N.forEach(I);let F=N.length,G=P;for(let nt=0;nt<F;nt++){let pt=N[nt];P=P.concat(pt)}function Z(nt,pt,ht){return pt||qt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,ht)}let k=P.length;function $(nt,pt,ht){let Pt,yt,ne,Bt=nt.x-pt.x,he=nt.y-pt.y,me=ht.x-nt.x,we=ht.y-nt.y,O=Bt*Bt+he*he,tn=Bt*we-he*me;if(Math.abs(tn)>Number.EPSILON){let ue=Math.sqrt(O),Le=Math.sqrt(me*me+we*we),ft=pt.x-he/ue,Je=pt.y+Bt/ue,Xt=ht.x-we/Le,Kt=ht.y+me/Le,R=((Xt-ft)*we-(Kt-Je)*me)/(Bt*we-he*me);Pt=ft+Bt*R-nt.x,yt=Je+he*R-nt.y;let b=Pt*Pt+yt*yt;if(b<=2)return new gt(Pt,yt);ne=Math.sqrt(b/2)}else{let ue=!1;Bt>Number.EPSILON?me>Number.EPSILON&&(ue=!0):Bt<-Number.EPSILON?me<-Number.EPSILON&&(ue=!0):Math.sign(he)===Math.sign(we)&&(ue=!0),ue?(Pt=-he,yt=Bt,ne=Math.sqrt(O)):(Pt=Bt,yt=he,ne=Math.sqrt(O/2))}return new gt(Pt/ne,yt/ne)}let X=[];for(let nt=0,pt=G.length,ht=pt-1,Pt=nt+1;nt<pt;nt++,ht++,Pt++)ht===pt&&(ht=0),Pt===pt&&(Pt=0),X[nt]=$(G[nt],G[ht],G[Pt]);let j=[],ot,Tt=X.concat();for(let nt=0,pt=F;nt<pt;nt++){let ht=N[nt];ot=[];for(let Pt=0,yt=ht.length,ne=yt-1,Bt=Pt+1;Pt<yt;Pt++,ne++,Bt++)ne===yt&&(ne=0),Bt===yt&&(Bt=0),ot[Pt]=$(ht[Pt],ht[ne],ht[Bt]);j.push(ot),Tt=Tt.concat(ot)}let Ht;if(p===0)Ht=Vs.triangulateShape(G,N);else{let nt=[],pt=[];for(let ht=0;ht<p;ht++){let Pt=ht/p,yt=d*Math.cos(Pt*Math.PI/2),ne=v*Math.sin(Pt*Math.PI/2)+g;for(let Bt=0,he=G.length;Bt<he;Bt++){let me=Z(G[Bt],X[Bt],ne);Ot(me.x,me.y,-yt),Pt===0&&nt.push(me)}for(let Bt=0,he=F;Bt<he;Bt++){let me=N[Bt];ot=j[Bt];let we=[];for(let O=0,tn=me.length;O<tn;O++){let ue=Z(me[O],ot[O],ne);Ot(ue.x,ue.y,-yt),Pt===0&&we.push(ue)}Pt===0&&pt.push(we)}}Ht=Vs.triangulateShape(nt,pt)}let J=Ht.length,ct=v+g;for(let nt=0;nt<k;nt++){let pt=f?Z(P[nt],Tt[nt],ct):P[nt];M?(x.copy(E.normals[0]).multiplyScalar(pt.x),_.copy(E.binormals[0]).multiplyScalar(pt.y),T.copy(A[0]).add(x).add(_),Ot(T.x,T.y,T.z)):Ot(pt.x,pt.y,0)}for(let nt=1;nt<=h;nt++)for(let pt=0;pt<k;pt++){let ht=f?Z(P[pt],Tt[pt],ct):P[pt];M?(x.copy(E.normals[nt]).multiplyScalar(ht.x),_.copy(E.binormals[nt]).multiplyScalar(ht.y),T.copy(A[nt]).add(x).add(_),Ot(T.x,T.y,T.z)):Ot(ht.x,ht.y,u/h*nt)}for(let nt=p-1;nt>=0;nt--){let pt=nt/p,ht=d*Math.cos(pt*Math.PI/2),Pt=v*Math.sin(pt*Math.PI/2)+g;for(let yt=0,ne=G.length;yt<ne;yt++){let Bt=Z(G[yt],X[yt],Pt);Ot(Bt.x,Bt.y,u+ht)}for(let yt=0,ne=N.length;yt<ne;yt++){let Bt=N[yt];ot=j[yt];for(let he=0,me=Bt.length;he<me;he++){let we=Z(Bt[he],ot[he],Pt);M?Ot(we.x,we.y+A[h-1].y,A[h-1].x+ht):Ot(we.x,we.y,u+ht)}}}Rt(),It();function Rt(){let nt=s.length/3;if(f){let pt=0,ht=k*pt;for(let Pt=0;Pt<J;Pt++){let yt=Ht[Pt];Ee(yt[2]+ht,yt[1]+ht,yt[0]+ht)}pt=h+p*2,ht=k*pt;for(let Pt=0;Pt<J;Pt++){let yt=Ht[Pt];Ee(yt[0]+ht,yt[1]+ht,yt[2]+ht)}}else{for(let pt=0;pt<J;pt++){let ht=Ht[pt];Ee(ht[2],ht[1],ht[0])}for(let pt=0;pt<J;pt++){let ht=Ht[pt];Ee(ht[0]+k*h,ht[1]+k*h,ht[2]+k*h)}}i.addGroup(nt,s.length/3-nt,0)}function It(){let nt=s.length/3,pt=0;ut(G,pt),pt+=G.length;for(let ht=0,Pt=N.length;ht<Pt;ht++){let yt=N[ht];ut(yt,pt),pt+=yt.length}i.addGroup(nt,s.length/3-nt,1)}function ut(nt,pt){let ht=nt.length;for(;--ht>=0;){let Pt=ht,yt=ht-1;yt<0&&(yt=nt.length-1);for(let ne=0,Bt=h+p*2;ne<Bt;ne++){let he=k*ne,me=k*(ne+1),we=pt+Pt+he,O=pt+yt+he,tn=pt+yt+me,ue=pt+Pt+me;Wt(we,O,tn,ue)}}}function Ot(nt,pt,ht){l.push(nt),l.push(pt),l.push(ht)}function Ee(nt,pt,ht){le(nt),le(pt),le(ht);let Pt=s.length/3,yt=S.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);_e(yt[0]),_e(yt[1]),_e(yt[2])}function Wt(nt,pt,ht,Pt){le(nt),le(pt),le(Pt),le(pt),le(ht),le(Pt);let yt=s.length/3,ne=S.generateSideWallUV(i,s,yt-6,yt-3,yt-2,yt-1);_e(ne[0]),_e(ne[1]),_e(ne[3]),_e(ne[1]),_e(ne[2]),_e(ne[3])}function le(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function _e(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return dx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yu[s.type]().fromJSON(s)),new n(i,t.options)}},fx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],v=t[s*3+2],g=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-u),new gt(f,1-v),new gt(g,1-m)]:[new gt(o,1-l),new gt(h,1-u),new gt(d,1-v),new gt(p,1-m)]}};function dx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var si=class n extends sn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],v=[],g=[],p=[];for(let m=0;m<h;m++){let S=m*f-a;for(let A=0;A<c;A++){let M=A*u-r;v.push(M,-S,0),g.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let A=S+c*m,M=S+c*(m+1),E=S+1+c*(m+1),_=S+1+c*m;d.push(A,M,_),d.push(M,E,_)}this.setIndex(d),this.setAttribute("position",new vn(v,3)),this.setAttribute("normal",new vn(g,3)),this.setAttribute("uv",new vn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(jd(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(jd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function jd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function px(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function sf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var $p={clone:er,merge:Rn},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends Xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new se().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kl=class extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jl=class extends Xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ql=class extends Xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=t,o=2*e-i;break;case _u:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:a=t,l=2*i-e;break;case _u:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(i-e)/(s-e),g=v*v,p=g*v,m=-f*p+2*f*g-f*v,S=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*v+1,A=(-1-d)*p+(1.5+d)*g+.5*v,M=d*p-d*g;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+S*a[c+E]+A*a[l+E]+M*a[u+E];return r}},ec=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},nc=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ic=class extends vs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(i-e)/(s-e),g=1-v;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*v;return r}let f=o*2,d=t-1;for(let v=0;v!==o;++v){let g=a[c+v],p=a[l+v],m=d*f+v*2,S=u[m],A=u[m+1],M=t*f+v*2,E=h[M],_=h[M+1],x=vx(i,e,S,E,s);r[v]=Zp(x,g,A,_,p)}return r}};function Zp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function xx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function vx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Zp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=xx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sl(t.settings)&&(i.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break;case gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return El;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sl(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sl(this.settings)&&(tp(this.settings.inTangents,t),tp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ag(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===El,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let v=0;v!==i;++v){let g=e[u+v];if(g!==e[f+v]||g!==e[d+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function tp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Ol;var _s=class extends $n{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ea;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};sc.prototype.ValueTypeName="color";var rc=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};rc.prototype.ValueTypeName="number";var ac=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},$a=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends $n{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Ea;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};oc.prototype.ValueTypeName="vector";var Cl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(ep(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!ep(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ep(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var lc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jp=new lc,Hr=class{constructor(t){this.manager=t!==void 0?t:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new WeakMap,cc=class extends Hr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Cl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Er.get(a);u===void 0&&(u=[],Er.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Lr("img");function l(){h(),e&&e(this);let u=Er.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Er.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Cl.remove(`image:${t}`);let f=Er.get(this)||[];for(let d=0;d<f.length;d++){let v=f[d];v.onError&&v.onError(u)}Er.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Cl.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Za=class extends Hr{constructor(t){super(t)}load(t,e,i,s){let r=new En,a=new cc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var wl=new B,Tl=new ii,Ii=new B,Ja=class extends Ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wl,Tl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(wl,Tl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gs=new B,np=new gt,ip=new gt,Dn=class extends Ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,np,ip),e.subVectors(ip,np)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wr=class extends Ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ka=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rr=-90,Cr=1,Xr=class extends Ui{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let o=new Dn(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let l=new Dn(Rr,Cr,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},hc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rf="\\[\\]\\.:\\/",_x=new RegExp("["+rf+"]","g"),af="[^"+rf+"]",yx="[^"+rf.replace("\\.","")+"]",Mx=/((?:WC+[\/:])*)/.source.replace("WC",af),bx=/(WCOD+)?/.source.replace("WCOD",yx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),Tx=new RegExp("^"+Mx+bx+Sx+wx+"$"),Ax=["material","materials","bones","map"],Al=["__proto__","constructor","prototype"],wu=class{constructor(t,e,i){let s=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(t){let e=Tx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ax.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Al.includes(i)||Al.includes(e.objectIndex)||Al.includes(s)||Al.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=wu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tb=new Float32Array(1);var Tu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function of(n,t,e,i){let s=Ex(i);switch(e){case Xu:return n*t;case mc:return n*t/s.components*s.byteLength;case gc:return n*t/s.components*s.byteLength;case bs:return n*t*2/s.components*s.byteLength;case xc:return n*t*2/s.components*s.byteLength;case qu:return n*t*3/s.components*s.byteLength;case Kn:return n*t*4/s.components*s.byteLength;case vc:return n*t*4/s.components*s.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:case bc:return Math.max(n,16)*Math.max(t,8)/4;case _c:case Mc:return Math.max(n,8)*Math.max(t,8)/2;case Sc:case wc:case Ac:case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tc:case ao:case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oo:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ex(n){switch(n){case Zn:case Gu:return{byteLength:1,components:1};case $r:case Vu:case Jn:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case yi:case fc:case Un:return{byteLength:4,components:1};case Hu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Cx(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let v;if(h instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=n.HALF_FLOAT;else if(h instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=n.SHORT;else if(h instanceof Uint32Array)v=n.UNSIGNED_INT;else if(h instanceof Int32Array)v=n.INT;else if(h instanceof Int8Array)v=n.BYTE;else if(h instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let v=1;v<f.length;v++){let g=f[d],p=f[v];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++d,f[d]=p)}f.length=d+1;for(let v=0,g=f.length;v<g;v++){let p=f[v];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Wx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qx=`#define PI 3.141592653589793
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
} // validated`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ov=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gv=`#ifdef USE_GRADIENTMAP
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
}`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mv=`#ifdef USE_ANISOTROPY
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
#endif`,bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Av=`PhysicalMaterial material;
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
#endif`,Ev=`uniform sampler2D dfgLUT;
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
}`,Rv=`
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
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ov=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bv=`#if defined( USE_POINTS_UV )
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
#endif`,kv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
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
#endif`,qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jv=`#ifdef USE_NORMALMAP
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
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform float backgroundBlurriness;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,F_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define NORMAL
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
}`,K_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,ty=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,ay=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Px,alphahash_pars_fragment:Ix,alphamap_fragment:Lx,alphamap_pars_fragment:Dx,alphatest_fragment:Nx,alphatest_pars_fragment:Ux,aomap_fragment:Fx,aomap_pars_fragment:zx,batching_pars_vertex:Ox,batching_vertex:Bx,begin_vertex:kx,beginnormal_vertex:Gx,bsdfs:Vx,iridescence_fragment:Hx,bumpmap_pars_fragment:Wx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:$x,color_fragment:Zx,color_pars_fragment:Jx,color_pars_vertex:Kx,color_vertex:jx,common:Qx,defaultnormal_vertex:tv,displacementmap_pars_vertex:ev,displacementmap_vertex:nv,emissivemap_fragment:iv,emissivemap_pars_fragment:sv,colorspace_fragment:rv,colorspace_pars_fragment:av,envmap_fragment:ov,envmap_common_pars_fragment:lv,envmap_pars_fragment:cv,envmap_pars_vertex:hv,envmap_physical_pars_fragment:Mv,envmap_vertex:uv,fog_vertex:fv,fog_pars_vertex:dv,fog_fragment:pv,fog_pars_fragment:mv,gradientmap_pars_fragment:gv,lightmap_pars_fragment:xv,lights_lambert_fragment:vv,lights_lambert_pars_fragment:_v,lights_pars_begin:yv,lights_toon_fragment:bv,lights_toon_pars_fragment:Sv,lights_phong_fragment:wv,lights_phong_pars_fragment:Tv,lights_physical_fragment:Av,lights_physical_pars_fragment:Ev,lights_fragment_begin:Rv,lights_fragment_maps:Cv,lights_fragment_end:Pv,lightprobes_pars_fragment:Iv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Dv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Uv,map_fragment:Fv,map_pars_fragment:zv,map_particle_fragment:Ov,map_particle_pars_fragment:Bv,metalnessmap_fragment:kv,metalnessmap_pars_fragment:Gv,morphinstance_vertex:Vv,morphcolor_vertex:Hv,morphnormal_vertex:Wv,morphtarget_pars_vertex:Xv,morphtarget_vertex:qv,normal_fragment_begin:Yv,normal_fragment_maps:$v,normal_pars_fragment:Zv,normal_pars_vertex:Jv,normal_vertex:Kv,normalmap_pars_fragment:jv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:e_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:a_,dithering_fragment:o_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:f_,shadowmap_vertex:d_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:x_,skinnormal_vertex:v_,specularmap_fragment:__,specularmap_pars_fragment:y_,tonemapping_fragment:M_,tonemapping_pars_fragment:b_,transmission_fragment:S_,transmission_pars_fragment:w_,uv_pars_fragment:T_,uv_pars_vertex:A_,uv_vertex:E_,worldpos_vertex:R_,background_vert:C_,background_frag:P_,backgroundCube_vert:I_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:N_,depth_vert:U_,depth_frag:F_,distance_vert:z_,distance_frag:O_,equirect_vert:B_,equirect_frag:k_,linedashed_vert:G_,linedashed_frag:V_,meshbasic_vert:H_,meshbasic_frag:W_,meshlambert_vert:X_,meshlambert_frag:q_,meshmatcap_vert:Y_,meshmatcap_frag:$_,meshnormal_vert:Z_,meshnormal_frag:J_,meshphong_vert:K_,meshphong_frag:j_,meshphysical_vert:Q_,meshphysical_frag:ty,meshtoon_vert:ey,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:ay,sprite_vert:oy,sprite_frag:ly},fo=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Ks});r.uniforms.tEquirect.value=e;let a=new Gt(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=_n),new Xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Kc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new Gt(new Or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Qi||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jc(n,t,e){return new fo(n,{minFilter:Oi,generateMipmaps:t,type:Jn,colorSpace:Ws,depthBuffer:e})}function Jr(n,t,e){return new Xe({name:n,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:yn,blending:Ks,depthTest:!1,depthWrite:!1})}function Kp(n){return Jr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jp(n){return Jr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cy=256,Qp=256,hy=512,hf=class{constructor(t){this._cubeMapGenerator=new Kc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(co(6/r),16),cy),o=Math.min(2*a,Qp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=jc(a,!1,!1),i.texture.minFilter=_n);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=uy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qi||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(co(s),Qp),hy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function uy(){return Jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gi={basic:{uniforms:Rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Rn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Rn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new se(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Rn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Rn([At.points,At.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Rn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Rn([At.common,At.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Rn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Rn([At.sprite,At.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Rn([At.common,At.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Rn([At.lights,At.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Gi.physical={uniforms:Rn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Zc={r:0,b:0,g:0},fy=new Pe,_m=new te;_m.set(-1,0,0,0,1,0,0,0,1);function dy(n,t,e,i,s,r){let a=new se(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,v=null;function g(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let x=_.mapping;(x===Qi||x===Ms||x===to||x===eo)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(E):_=t.get(_)}return _}function p(E){let _=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let T=E.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==T){let D=_.image;if(!(D&&(_.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;v===null&&(v=new hf(n)),x.renderTarget=v.fromTexture(_,T,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function m(E){let _=!1,x=g(E);x===null?A(a,o):x&&x.isColor&&(A(x,1),_=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(E,_){let x=g(_);x&&x.isCubeTexture?(c===void 0&&(c=new Gt(new Or(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:er(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fy.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_m),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ce,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Gt(new si(2,2),new Xe({name:"BackgroundMaterial",uniforms:er(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,_){E.getRGB(Zc,sf(n)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),o=_,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:m,addToRenderList:S,dispose:M}}function py(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(N,U,I,F,G){let Z=!1,k=u(N,F,I,U);r!==k&&(r=k,c(r.object)),Z=d(N,F,I,G),Z&&v(N,F,I,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(N,U,I,F),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,U,I,F){let G=F.wireframe===!0,Z=i[U.id];Z===void 0&&(Z={},i[U.id]=Z);let k=N.isInstancedMesh===!0?N.id:0,$=Z[k];$===void 0&&($={},Z[k]=$);let X=$[I.id];X===void 0&&(X={},$[I.id]=X);let j=X[G];return j===void 0&&(j=f(l()),X[G]=j),j}function f(N){let U=[],I=[],F=[];for(let G=0;G<e;G++)U[G]=0,I[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:F,object:N,attributes:{},index:null}}function d(N,U,I,F){let G=r.attributes,Z=U.attributes,k=0,$=I.getAttributes();for(let X in $)if($[X].location>=0){let ot=G[X],Tt=Z[X];if(Tt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Tt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Tt=N.instanceColor)),ot===void 0||ot.attribute!==Tt||Tt&&ot.data!==Tt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function v(N,U,I,F){let G={},Z=U.attributes,k=0,$=I.getAttributes();for(let X in $)if($[X].location>=0){let ot=Z[X];ot===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor));let Tt={};Tt.attribute=ot,ot&&ot.data&&(Tt.data=ot.data),G[X]=Tt,k++}r.attributes=G,r.attributesNum=k,r.index=F}function g(){let N=r.newAttributes;for(let U=0,I=N.length;U<I;U++)N[U]=0}function p(N){m(N,0)}function m(N,U){let I=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;I[N]=1,F[N]===0&&(n.enableVertexAttribArray(N),F[N]=1),G[N]!==U&&(n.vertexAttribDivisor(N,U),G[N]=U)}function S(){let N=r.newAttributes,U=r.enabledAttributes;for(let I=0,F=U.length;I<F;I++)U[I]!==N[I]&&(n.disableVertexAttribArray(I),U[I]=0)}function A(N,U,I,F,G,Z,k){k===!0?n.vertexAttribIPointer(N,U,I,G,Z):n.vertexAttribPointer(N,U,I,F,G,Z)}function M(N,U,I,F){g();let G=F.attributes,Z=I.getAttributes(),k=U.defaultAttributeValues;for(let $ in Z){let X=Z[$];if(X.location>=0){let j=G[$];if(j===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let ot=j.normalized,Tt=j.itemSize,Ht=t.get(j);if(Ht===void 0)continue;let J=Ht.buffer,ct=Ht.type,Rt=Ht.bytesPerElement,It=ct===n.INT||ct===n.UNSIGNED_INT||j.gpuType===fc;if(j.isInterleavedBufferAttribute){let ut=j.data,Ot=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Ee=j.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Wt=0;Wt<X.locationSize;Wt++)m(X.location+Wt,ut.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)p(X.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Wt=0;Wt<X.locationSize;Wt++)A(X.location+Wt,Tt/X.locationSize,ct,ot,Ot*Rt,(Ee+Tt/X.locationSize*Wt)*Rt,It)}else{if(j.isInstancedBufferAttribute){for(let ut=0;ut<X.locationSize;ut++)m(X.location+ut,j.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ut=0;ut<X.locationSize;ut++)p(X.location+ut);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ut=0;ut<X.locationSize;ut++)A(X.location+ut,Tt/X.locationSize,ct,ot,Tt*Rt,Tt/X.locationSize*ut*Rt,It)}}else if(k!==void 0){let ot=k[$];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(X.location,ot);break;case 3:n.vertexAttrib3fv(X.location,ot);break;case 4:n.vertexAttrib4fv(X.location,ot);break;default:n.vertexAttrib1fv(X.location,ot)}}}}S()}function E(){D();for(let N in i){let U=i[N];for(let I in U){let F=U[I];for(let G in F){let Z=F[G];for(let k in Z)h(Z[k].object),delete Z[k];delete F[G]}}delete i[N]}}function _(N){if(i[N.id]===void 0)return;let U=i[N.id];for(let I in U){let F=U[I];for(let G in F){let Z=F[G];for(let k in Z)h(Z[k].object),delete Z[k];delete F[G]}}delete i[N.id]}function x(N){for(let U in i){let I=i[U];for(let F in I){let G=I[F];if(G[N.id]===void 0)continue;let Z=G[N.id];for(let k in Z)h(Z[k].object),delete Z[k];delete G[N.id]}}}function T(N){for(let U in i){let I=i[U],F=N.isInstancedMesh===!0?N.id:0,G=I[F];if(G!==void 0){for(let Z in G){let k=G[Z];for(let $ in k)h(k[$].object),delete k[$];delete G[Z]}delete I[F],Object.keys(I).length===0&&delete i[U]}}}function D(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:S}}function my(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Kn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Zn&&x!==Un&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:M,maxSamples:E,samples:_}}function xy(n){let t=this,e=null,i=0,s=!1,r=!1,a=new vi,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let S=r?0:i,A=S*4,M=m.clippingState||null;l.value=M,M=h(v,f,A,d);for(let E=0;E!==A;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,v){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,v!==!0||p===null){let m=d+g*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=d;A!==g;++A,M+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var tm=256,vy=3,_y=20,ym=256,Mm=16,yy=3,My=new B,by=new se,Qc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=My}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(by));let p=new Xr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=v,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tm,co(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===Ms?this._setSize(t.image.length===0?tm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=jc(t,!1,!1),i=Math.log2(t)-vy;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sy(),this._integrationMaterial=wy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-yy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ym*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ty());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Sy(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ym}u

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
	`)}function wy(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mm}},`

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
	`)}function Ty(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_y}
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
	`)}function Ay(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===to||d===eo)if(t.has(f)){let v=t.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let g=new fo(v.height);return g.fromEquirectangularTexture(n,f),t.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,v=d===to||d===eo,g=d===Qi||d===Ms;if(v||g){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Qc(n)),p=v?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let S=f.image;return v&&S&&S.height>0||g&&S&&l(S)?(i===null&&(i=new Qc(n)),p=v?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===to?f.mapping=Qi:d===eo&&(f.mapping=Ms),f}function l(f){let d=0,v=6;for(let g=0;g<v;g++)f[g]!==void 0&&d++;return d===v}function c(f){let d=f.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ey(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Li("WebGLRenderer: "+i+" extension not supported."),s}}}function Ry(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let g=r.get(v);g&&(t.remove(g),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(v){let g=v.attributes;for(let p in g)t.update(g[p],n.ARRAY_BUFFER)}function u(v){let g=v.index,p=v.attributes.position,m=0;if(p===void 0)return;let S=g!==null?g.count:p.count-1,A=p.count>=65535?Na:Da,M=new A(Math.ceil(S/3)*6,1),E=M.array;if(g!==null){let x=g.array;m=g.version;for(let T=0,D=0;T<S;T+=3){let P=x[T+0],N=x[T+1],U=x[T+2];E[D++]=P,E[D++]=N,E[D++]=N,E[D++]=U,E[D++]=U,E[D++]=P}}else{m=p.version;for(let x=0,T=0;x<S;x+=3){let D=x+0,P=x+1,N=x+2;E[T++]=D,E[T++]=P,E[T++]=P,E[T++]=N,E[T++]=N,E[T++]=D}}M.version=m;let _=r.get(v);_&&t.remove(_),r.set(v,M)}function f(v){let g=r.get(v);if(g){let p=v.index;p!==null&&g.version<p.version&&u(v)}else u(v);return r.get(v)}function d(){for(let v in s){let g=s[v].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Cy(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];e.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Py(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Iy(n,t,e){let i=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let D=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;d===!0&&(A=1),v===!0&&(A=2),g===!0&&(A=3);let M=o.attributes.position.count*A,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*E*4*u),x=new Pa(_,M,E,u);x.type=Un,x.needsUpdate=!0;let T=A*4;for(let P=0;P<u;P++){let N=p[P],U=m[P],I=S[P],F=M*E*4*P;for(let G=0;G<N.count;G++){let Z=G*T;d===!0&&(s.fromBufferAttribute(N,G),_[F+Z+0]=s.x,_[F+Z+1]=s.y,_[F+Z+2]=s.z,_[F+Z+3]=0),v===!0&&(s.fromBufferAttribute(U,G),_[F+Z+4]=s.x,_[F+Z+5]=s.y,_[F+Z+6]=s.z,_[F+Z+7]=0),g===!0&&(s.fromBufferAttribute(I,G),_[F+Z+8]=s.x,_[F+Z+9]=s.y,_[F+Z+10]=s.z,_[F+Z+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new gt(M,E)},i.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ly(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Dy={[Lu]:"LINEAR_TONE_MAPPING",[Du]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[Ou]:"NEUTRAL_TONE_MAPPING",[Fu]:"CUSTOM_TONE_MAPPING"};function Ny(n,t,e,i,s,r){let a=new Nn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new sn;h.setAttribute("position",new vn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vn([0,2,0,0,2,0],2));let u=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Gt(h,u),d=new Wr(-1,1,1,-1,0,1),v=null,g=null,p=!1,m,S=null,A=[],M=!1,E=performance.now();this.setSize=function(_,x){a.setSize(_,x),o!==null&&o.setSize(_,x),l!==null&&l.setSize(_,x);for(let T=0;T<A.length;T++){let D=A[T];D.setSize&&D.setSize(_,x)}},this.setEffects=function(_){A=_,M=A.length>0&&A[0].isRenderPass===!0;let x=a.width,T=a.height;A.length>0&&o===null&&(o=new Nn(x,T,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(x,T,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ji(x,T),r===!0&&(c.format=Bi,c.type=Qs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<A.length;P++){let N=A[P];N.setSize&&N.setSize(x,T),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(_,x){if(p||_.toneMapping===ri&&A.length===0)return!1;if(S=x,x!==null){let T=x.width,D=x.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return M===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=ri,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=m,p=!0;let x=performance.now(),T=(x-E)/1e3;E=x;let D=a,P=o;for(let N=0;N<A.length;N++){let U=A[N];U.enabled!==!1&&(U.render(_,P,D,T),U.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(v!==_.outputColorSpace||g!==_.toneMapping){v=_.outputColorSpace,g=_.toneMapping,u.defines={},xe.getTransfer(v)===Ce&&(u.defines.SRGB_TRANSFER="");let N=Dy[g];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,_.setRenderTarget(S),_.render(f,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var bm=new En,Sm=new ji(1,1),wm=new za(1),Tm=new Pa,Am=new Gl,Em=new Ua,em=[],nm=[],im=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function Kr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=em[s];if(r===void 0&&(r=new Float32Array(s),em[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eh(n,t){let e=nm[t];e===void 0&&(e=new Int32Array(t),nm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Uy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function Oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function By(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;rm.set(i),n.uniformMatrix2fv(this.addr,!1,rm),cn(e,i)}}function ky(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;sm.set(i),n.uniformMatrix3fv(this.addr,!1,sm),cn(e,i)}}function Gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;im.set(i),n.uniformMatrix4fv(this.addr,!1,im),cn(e,i)}}function Vy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function Wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function Xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function qy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function $y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function Zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function nh(n){return n.version===0&&(n.compareFunction=Ju,n.needsUpdate=!0),n}function Jy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(Sm):r=bm,e.setTexture2D(t||r,s)}function Ky(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Am,s)}function jy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(wm):r=Em,e.setTextureCube(t||r,s)}function Qy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tm,s)}function t1(n){switch(n){case 5126:return Uy;case 35664:return Fy;case 35665:return zy;case 35666:return Oy;case 35674:return By;case 35675:return ky;case 35676:return Gy;case 5124:case 35670:return Vy;case 35667:case 35671:return Hy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return qy;case 36294:return Yy;case 36295:return $y;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Qy}}function e1(n,t){n.uniform1fv(this.addr,t)}function n1(n,t){let e=Kr(t,this.size,2);n.uniform2fv(this.addr,e)}function i1(n,t){let e=Kr(t,this.size,3);n.uniform3fv(this.addr,e)}function s1(n,t){let e=Kr(t,this.size,4);n.uniform4fv(this.addr,e)}function r1(n,t){let e=Kr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function a1(n,t){let e=Kr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function o1(n,t){let e=Kr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function l1(n,t){n.uniform1iv(this.addr,t)}function c1(n,t){n.uniform2iv(this.addr,t)}function h1(n,t){n.uniform3iv(this.addr,t)}function u1(n,t){n.uniform4iv(this.addr,t)}function f1(n,t){n.uniform1uiv(this.addr,t)}function d1(n,t){n.uniform2uiv(this.addr,t)}function p1(n,t){n.uniform3uiv(this.addr,t)}function m1(n,t){n.uniform4uiv(this.addr,t)}function g1(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nh(Sm):a=bm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function x1(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Am,r[a])}function v1(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nh(wm):a=Em;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _1(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tm,r[a])}function y1(n){switch(n){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return a1;case 35676:return o1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return _1}}var uf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t1(e.type)}},ff=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y1(e.type)}},df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},lf=/(\w+)(\])?(\[|\.)?/g;function am(n,t){n.seq.push(t),n.map[t.id]=t}function M1(n,t,e){let i=n.name,s=i.length;for(lf.lastIndex=0;;){let r=lf.exec(i),a=lf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){am(e,c===void 0?new uf(o,n,t):new ff(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new df(o),am(e,u)),e=u}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);M1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function om(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var b1=37297,S1=0;function w1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var lm=new te;function T1(n){xe._getMatrix(lm,xe.workingColorSpace,n);let t=`mat3( ${lm.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case Ra:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+w1(n.getShaderSource(t),o)}else return r}function A1(n,t){let e=T1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var E1={[Lu]:"Linear",[Du]:"Reinhard",[Nu]:"Cineon",[Uu]:"ACESFilmic",[zu]:"AgX",[Ou]:"Neutral",[Fu]:"Custom"};function R1(n,t){let e=E1[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new B;function C1(){xe.getLuminanceCoefficients(Jc);let n=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function I1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function uo(n){return n!==""}function hm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function um(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(n){return n.replace(D1,N1)}function N1(n,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pf(e)}var U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(n){return n.replace(U1,F1)}function F1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var z1={[ja]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function O1(n){return z1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B1={[Ms]:"ENVMAP_MODE_REFRACTION"};function k1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":B1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G1={[Iu]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function V1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":G1[n.combine]||"ENVMAP_BLENDING_NONE"}function H1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=O1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=k1(e),u=V1(e),f=P1(e),d=I1(r),v=s.createProgram(),g,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(uo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(g=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?oe.tonemapping_pars_fragment:"",e.toneMapping!==ri?R1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,A1("linearToOutputTexel",e.outputColorSpace),C1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),a=pf(a),a=hm(a,e),a=um(a,e),o=pf(o),o=hm(o,e),o=um(o,e),a=fm(a),o=fm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+g+a,A=m+p+o,M=om(s,s.VERTEX_SHADER,S),E=om(s,s.FRAGMENT_SHADER,A);s.attachShader(v,M),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function _(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(E)||"",F=N.trim(),G=U.trim(),Z=I.trim(),k=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,M,E);else{let X=cm(s,M,"vertex"),j=cm(s,E,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+X+`
`+j)}else F!==""?Yt("WebGLProgram: Program Info Log:",F):(G===""||Z==="")&&($=!1);$&&(P.diagnostics={runnable:k,programLog:F,vertexShader:{log:G,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(M),s.deleteShader(E),x=new Zr(s,v),T=L1(s,v)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let T;this.getAttributes=function(){return T===void 0&&_(this),T};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,b1)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=E,this}var W1=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gf(t),e.set(t,i)),i}},gf=class{constructor(t){this.id=W1++,this.code=t,this.usedTimes=0}};function X1(n){return n===bs||n===ao||n===oo}function q1(n,t,e,i,s,r){let a=new Ia,o=new mf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,D,P,N,U){let I=P.fog,F=N.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||G,Z),$=f[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ot=j!==void 0?j.length:0,Tt=0;F.morphAttributes.position!==void 0&&(Tt=1),F.morphAttributes.normal!==void 0&&(Tt=2),F.morphAttributes.color!==void 0&&(Tt=3);let Ht,J,ct,Rt;if($){let wt=Gi[$];Ht=wt.vertexShader,J=wt.fragmentShader}else{Ht=x.vertexShader,J=x.fragmentShader;let wt=o.getVertexShaderStage(x),ae=o.getFragmentShaderStage(x);o.update(x,wt,ae),ct=wt.id,Rt=ae.id}let It=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,Ee=N.isBatchedMesh===!0,Wt=!!x.map,le=!!x.matcap,_e=!!k,nt=_e&&k.isPMREMTexture===!0,pt=!!x.aoMap,ht=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,ne=!!x.displacementMap,Bt=!!x.emissiveMap,he=!!x.metalnessMap,me=!!x.roughnessMap,we=x.anisotropy>0,O=x.clearcoat>0,tn=x.diffuseRoughness>0,ue=x.dispersion>0,Le=x.retroreflectivity>0,ft=x.iridescence>0,Je=x.sheen>0,Xt=x.transmission>0,Kt=we&&!!x.anisotropyMap,R=O&&!!x.clearcoatMap,b=O&&!!x.clearcoatNormalMap,V=O&&!!x.clearcoatRoughnessMap,it=tn&&!!x.diffuseRoughnessMap,et=ft&&!!x.iridescenceMap,dt=ft&&!!x.iridescenceThicknessMap,xt=Je&&!!x.sheenColorMap,Q=Je&&!!x.sheenRoughnessMap,tt=!!x.specularMap,mt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,L=Xt&&!!x.transmissionMap,K=Xt&&!!x.thicknessMap,st=!!x.gradientMap,lt=!!x.alphaMap,Mt=x.alphaTest>0,St=!!x.alphaHash,$t=!!x.extensions,rt=ri;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(rt=n.toneMapping);let re=nt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ft={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Ht,fragmentShader:J,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:Rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:le,envMap:_e,envMapMode:_e&&k.mapping,envMapPMREM:nt,envMapMaxLod:nt?re.length-1:null,envMapSize:nt?re[0].width:null,aoMap:pt,lightMap:ht,bumpMap:Pt,normalMap:yt,displacementMap:ne,emissiveMap:Bt,normalMapObjectSpace:yt&&x.normalMapType===Cp,normalMapTangentSpace:yt&&x.normalMapType===Yu,packedNormalMap:yt&&x.normalMapType===Yu&&X1(x.normalMap.format),metalnessMap:he,roughnessMap:me,anisotropy:we,anisotropyMap:Kt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:tn,diffuseRoughnessMap:it,dispersion:ue,retroreflection:Le,iridescence:ft,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:Je,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:mt,specularIntensityMap:Lt,transmission:Xt,transmissionMap:L,thicknessMap:K,gradientMap:st,opaque:x.transparent===!1&&x.blending===Yr&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:Mt,alphaHash:St,combine:x.combine,mapUv:Wt&&d(x.map.channel),aoMapUv:pt&&d(x.aoMap.channel),lightMapUv:ht&&d(x.lightMap.channel),bumpMapUv:Pt&&d(x.bumpMap.channel),normalMapUv:yt&&d(x.normalMap.channel),displacementMapUv:ne&&d(x.displacementMap.channel),emissiveMapUv:Bt&&d(x.emissiveMap.channel),metalnessMapUv:he&&d(x.metalnessMap.channel),roughnessMapUv:me&&d(x.roughnessMap.channel),anisotropyMapUv:Kt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:tt&&d(x.specularMap.channel),specularColorMapUv:mt&&d(x.specularColorMap.channel),specularIntensityMapUv:Lt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:lt&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(yt||we),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Wt||lt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Tt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:Bt&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Mn,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function g(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)T.push(D),T.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(T,x),m(T,x)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let T=f[x.type],D;if(T){let P=Gi[T];D=$p.clone(P.uniforms)}else D=x.uniforms;return D}function A(x,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new H1(n,T,x,s),c.push(D),h.set(T,D)),D}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function _(){o.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:S,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:_}}function Y1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function pm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,v,g,p,m){let S=n[t];return S===void 0?(S={id:f.id,object:f,geometry:d,material:v,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},n[t]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=v,S.materialVariant=a(f),S.groupOrder=g,S.renderOrder=f.renderOrder,S.z=p,S.group=m),t++,S}function l(f,d,v,g,p,m,S){S.reversedDepth===!0&&(p=-p);let A=o(f,d,v,g,p,m);v.transmission>0?i.push(A):v.transparent===!0?s.push(A):e.push(A)}function c(f,d,v,g,p,m){let S=o(f,d,v,g,p,m);v.transmission>0?i.unshift(S):v.transparent===!0?s.unshift(S):e.unshift(S)}function h(f,d){e.length>1&&e.sort(f||$1),i.length>1&&i.sort(d||pm),s.length>1&&s.sort(d||pm)}function u(){for(let f=t,d=n.length;f<d;f++){let v=n[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Z1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new mm,n.set(i,[a])):s>=r.length?(a=new mm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function J1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new se};break;case"SpotLight":e={position:new B,direction:new B,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function K1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var j1=0;function Q1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function tM(n){let t=new J1,e=K1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Pe,a=new Pe;function o(c){let h=0,u=0,f=0,d=0,v=0,g=0,p=0,m=0,S=0,A=0,M=0,E=0,_=0,x=0,T=0,D=0;c.sort(Q1);for(let N=0,U=c.length;N<U;N++){let I=c[N],F=I.color,G=I.intensity,Z=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bs?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*G,u+=F.g*G,f+=F.b*G;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[v]=j,i.sunShadowMap[v]=k;let ot=X.getViewportCount();for(let Tt=0;Tt<ot;Tt++)i.sunShadowMatrix[g+Tt]=X.getMatrix(Tt),i.sunShadowCascade[g+Tt]=X._cascadeData[Tt];g+=ot,v++}i.sun[d]=$,d++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=I.shadow.matrix,E++}i.directional[p]=$,p++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(F).multiplyScalar(G),$.distance=Z,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[S]=$;let X=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,X.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[S]=X.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[S]=j,i.spotShadowMap[S]=k,x++}S++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(F).multiplyScalar(G),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=$,A++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=I.shadow.matrix,_++}i.point[m]=$,m++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(G),$.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[M]=$,M++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==S||P.rectAreaLength!==A||P.hemiLength!==M||P.numSunShadows!==v||P.numDirectionalShadows!==E||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=p,i.spot.length=S,i.rectArea.length=A,i.point.length=m,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,P.sunLength=d,P.directionalLength=p,P.pointLength=m,P.spotLength=S,P.rectAreaLength=A,P.hemiLength=M,P.numSunShadows=v,P.numDirectionalShadows=E,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=T,i.version=j1++)}function l(c,h){let u=0,f=0,d=0,v=0,g=0,p=0,m=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let M=c[S];if(M.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),v++}else if(M.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function gm(n){let t=new tM(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gm(n),t.set(s,[o])):r>=a.length?(o=new gm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`,sM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],rM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],xm=new Pe,ho=new B,cf=new B;function aM(n,t,e){let i=new Zs,s=new gt,r=new gt,a=new Ie,o=new jl,l=new Ql,c={},h=e.maxTextureSize,u={[_i]:yn,[yn]:_i,[Mn]:Mn},f=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new sn;v.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Gt(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let m=this.type;this.render=function(_,x,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===ap&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ja);let D=n.getRenderTarget(),P=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ks),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=_.length;F<G;F++){let Z=_[F],k=Z.shadow;if(k===void 0){Yt("WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===qr){if(Z.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Nn(s.x,s.y,{format:bs,type:Jn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),k.map.texture.name=Z.name+".shadowMap",k.map.depthTexture=new ji(s.x,s.y,Un),k.map.depthTexture.name=Z.name+".shadowMapDepth",k.map.depthTexture.format=Di,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Oe,k.map.depthTexture.magFilter=Oe}else Z.isPointLight?(k.map=new fo(s.x),k.map.depthTexture=new za(s.x,yi)):(k.map=new Nn(s.x,s.y),k.map.depthTexture=new ji(s.x,s.y,yi)),k.map.depthTexture.name=Z.name+".shadowMap",k.map.depthTexture.format=Di,this.type===ja?(k.map.depthTexture.compareFunction=X?Zu:$u,k.map.depthTexture.minFilter=_n,k.map.depthTexture.magFilter=_n):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Oe,k.map.depthTexture.magFilter=Oe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Z.isPointLight!==!0&&k.updateMatrices(Z,T);let ot=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let Tt=0;Tt<j;Tt++){let Ht=k.getCamera(Tt);if(Z.isPointLight){let J=k.camera,ct=k.matrix,Rt=Z.distance||J.far;Rt!==J.far&&(J.far=Rt,J.updateProjectionMatrix()),ho.setFromMatrixPosition(Z.matrixWorld),J.position.copy(ho),cf.copy(J.position),cf.add(sM[Tt]),J.up.copy(rM[Tt]),J.lookAt(cf),J.updateMatrixWorld(),ct.makeTranslation(-ho.x,-ho.y,-ho.z),xm.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(xm,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Tt),n.clear();else{Tt===0&&(n.setRenderTarget(k.map),n.clear());let J=k.getViewport(Tt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}i=k.getFrustum(Tt),M(x,T,Ht,Z,ot,this.type)}k.isPointLightShadow!==!0&&this.type===qr&&S(k,T),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(D,P,N)};function S(_,x){let T=t.update(g);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Nn(s.x,s.y,{format:bs,type:Jn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(x,null,T,f,g,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(x,null,T,d,g,null)}function A(_,x,T,D){let P=null,N=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(N!==void 0)P=N;else if(P=T.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=P.uuid,I=x.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let G=F[I];G===void 0&&(G=P.clone(),F[I]=G,x.addEventListener("dispose",E)),P=G}if(P.visible=x.visible,P.wireframe=x.wireframe,D===qr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=n.properties.get(P);U.light=T}return P}function M(_,x,T,D,P,N){if(_.visible===!1)return;if(_.layers.test(P)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&N===qr)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let F=t.update(_),G=_.material;if(Array.isArray(G)){let Z=F.groups;for(let k=0,$=Z.length;k<$;k++){let X=Z[k],j=G[X.materialIndex];if(j&&j.visible){let ot=A(_,j,D,N);_.onBeforeShadow(n,_,x,T,F,ot,X),n.renderBufferDirect(T,null,F,ot,_,X),_.onAfterShadow(n,_,x,T,F,ot,X)}}}else if(G.visible){let Z=A(_,G,D,N);_.onBeforeShadow(n,_,x,T,F,Z,null),n.renderBufferDirect(T,null,F,Z,_,null),_.onAfterShadow(n,_,x,T,F,Z,null)}}let I=_.children;for(let F=0,G=I.length;F<G;F++)M(I[F],x,T,D,P,N)}function E(_){_.target.removeEventListener("dispose",E);for(let T in c){let D=c[T],P=_.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function oM(n,t){function e(){let L=!1,K=new Ie,st=null,lt=new Ie(0,0,0,0);return{setMask:function(Mt){st!==Mt&&!L&&(n.colorMask(Mt,Mt,Mt,Mt),st=Mt)},setLocked:function(Mt){L=Mt},setClear:function(Mt,St,$t,rt,re){re===!0&&(Mt*=rt,St*=rt,$t*=rt),K.set(Mt,St,$t,rt),lt.equals(K)===!1&&(n.clearColor(Mt,St,$t,rt),lt.copy(K))},reset:function(){L=!1,st=null,lt.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,st=null,lt=null,Mt=null;return{setReversed:function(St){if(K!==St){let $t=t.get("EXT_clip_control");St?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),K=St;let rt=Mt;Mt=null,this.setClear(rt)}},getReversed:function(){return K},setTest:function(St){St?ut(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(St){st!==St&&!L&&(n.depthMask(St),st=St)},setFunc:function(St){if(K&&(St=kp[St]),lt!==St){switch(St){case Pl:n.depthFunc(n.NEVER);break;case Il:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case Dl:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case Fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=St}},setLocked:function(St){L=St},setClear:function(St){Mt!==St&&(Mt=St,K&&(St=1-St),n.clearDepth(St))},reset:function(){L=!1,st=null,lt=null,Mt=null,K=!1}}}function s(){let L=!1,K=null,st=null,lt=null,Mt=null,St=null,$t=null,rt=null,re=null;return{setTest:function(Ft){L||(Ft?ut(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(Ft){K!==Ft&&!L&&(n.stencilMask(Ft),K=Ft)},setFunc:function(Ft,wt,ae){(st!==Ft||lt!==wt||Mt!==ae)&&(n.stencilFunc(Ft,wt,ae),st=Ft,lt=wt,Mt=ae)},setOp:function(Ft,wt,ae){(St!==Ft||$t!==wt||rt!==ae)&&(n.stencilOp(Ft,wt,ae),St=Ft,$t=wt,rt=ae)},setLocked:function(Ft){L=Ft},setClear:function(Ft){re!==Ft&&(n.clearStencil(Ft),re=Ft)},reset:function(){L=!1,K=null,st=null,lt=null,Mt=null,St=null,$t=null,rt=null,re=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,v=[],g=null,p=!1,m=null,S=null,A=null,M=null,E=null,_=null,x=null,T=new se(0,0,0),D=0,P=!1,N=null,U=null,I=null,F=null,G=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=$>=2);let j=null,ot={},Tt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),J=new Ie().fromArray(Tt),ct=new Ie().fromArray(Ht);function Rt(L,K,st,lt){let Mt=new Uint8Array(4),St=n.createTexture();n.bindTexture(L,St),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<st;$t++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(K+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return St}let It={};It[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(n.DEPTH_TEST),a.setFunc(Ir),yt(!1),ne(Au),ut(n.CULL_FACE),ht(Ks);function ut(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Ot(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Ee(L,K){return L===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[L]===K?!1:(n.bindFramebuffer(L,K),f[L]=K,!0)}function Wt(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),f[L]||null}function le(L,K){let st=v,lt=!1;if(L){st=d.get(K),st===void 0&&(st=[],d.set(K,st));let Mt=L.textures;if(st.length!==Mt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let St=0,$t=Mt.length;St<$t;St++)st[St]=n.COLOR_ATTACHMENT0+St;st.length=Mt.length,lt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,lt=!0);lt&&n.drawBuffers(st)}function _e(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let nt={[js]:n.FUNC_ADD,[lp]:n.FUNC_SUBTRACT,[cp]:n.FUNC_REVERSE_SUBTRACT};nt[hp]=n.MIN,nt[up]=n.MAX;let pt={[fp]:n.ZERO,[dp]:n.ONE,[pp]:n.SRC_COLOR,[Cu]:n.SRC_ALPHA,[yp]:n.SRC_ALPHA_SATURATE,[vp]:n.DST_COLOR,[gp]:n.DST_ALPHA,[mp]:n.ONE_MINUS_SRC_COLOR,[Pu]:n.ONE_MINUS_SRC_ALPHA,[_p]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[Mp]:n.CONSTANT_COLOR,[bp]:n.ONE_MINUS_CONSTANT_COLOR,[Sp]:n.CONSTANT_ALPHA,[wp]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(L,K,st,lt,Mt,St,$t,rt,re,Ft){if(L===Ks){p===!0&&(Ot(n.BLEND),p=!1);return}if(p===!1&&(ut(n.BLEND),p=!0),L!==op){if(L!==m||Ft!==P){if((S!==js||E!==js)&&(n.blendEquation(n.FUNC_ADD),S=js,E=js),Ft)switch(L){case Yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",L);break}else switch(L){case Yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",L);break}A=null,M=null,_=null,x=null,T.set(0,0,0),D=0,m=L,P=Ft}return}Mt=Mt||K,St=St||st,$t=$t||lt,(K!==S||Mt!==E)&&(n.blendEquationSeparate(nt[K],nt[Mt]),S=K,E=Mt),(st!==A||lt!==M||St!==_||$t!==x)&&(n.blendFuncSeparate(pt[st],pt[lt],pt[St],pt[$t]),A=st,M=lt,_=St,x=$t),(rt.equals(T)===!1||re!==D)&&(n.blendColor(rt.r,rt.g,rt.b,re),T.copy(rt),D=re),m=L,P=!1}function Pt(L,K){L.side===Mn?Ot(n.CULL_FACE):ut(n.CULL_FACE);let st=L.side===yn;K&&(st=!st),yt(st),L.blending===Yr&&L.transparent===!1?ht(Ks):ht(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let lt=L.stencilWrite;o.setTest(lt),lt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),he(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(L){N!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),N=L)}function ne(L){L!==sp?(ut(n.CULL_FACE),L!==U&&(L===Au?n.cullFace(n.BACK):L===rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),U=L}function Bt(L){L!==I&&(k&&n.lineWidth(L),I=L)}function he(L,K,st){L?(ut(n.POLYGON_OFFSET_FILL),(F!==K||G!==st)&&(F=K,G=st,a.getReversed()&&(K=-K,st=-st),n.polygonOffset(K,st))):Ot(n.POLYGON_OFFSET_FILL)}function me(L){L?ut(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function we(L){L===void 0&&(L=n.TEXTURE0+Z-1),j!==L&&(n.activeTexture(L),j=L)}function O(L,K,st){st===void 0&&(j===null?st=n.TEXTURE0+Z-1:st=j);let lt=ot[st];lt===void 0&&(lt={type:void 0,texture:void 0},ot[st]=lt),(lt.type!==L||lt.texture!==K)&&(j!==st&&(n.activeTexture(st),j=st),n.bindTexture(L,K||It[L]),lt.type=L,lt.texture=K)}function tn(){let L=ot[j];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ue(){try{n.compressedTexImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function ft(){try{n.texSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Je(){try{n.texSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function R(){try{n.texStorage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function b(){try{n.texStorage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function V(){try{n.texImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function it(){try{n.texImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function et(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function dt(L,K){u[L]!==K&&(n.pixelStorei(L,K),u[L]=K)}function xt(L){J.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function Q(L){ct.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ct.copy(L))}function tt(L,K){let st=c.get(K);st===void 0&&(st=new WeakMap,c.set(K,st));let lt=st.get(L);lt===void 0&&(lt=n.getUniformBlockIndex(K,L.name),n.uniformBlockBinding(K,lt,lt),st.set(L,lt))}function mt(L,K,st){let Mt=c.get(K).get(L);l[Mt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,st),l[Mt]=st)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ot={},f={},l={},d=new WeakMap,v=[],g=null,p=!1,m=null,S=null,A=null,M=null,E=null,_=null,x=null,T=new se(0,0,0),D=0,P=!1,N=null,U=null,I=null,F=null,G=null,J.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Ot,bindFramebuffer:Ee,getBoundFramebuffer:Wt,drawBuffers:le,useProgram:_e,setBlending:ht,setMaterial:Pt,setFlipSided:yt,setCullFace:ne,setLineWidth:Bt,setPolygonOffset:he,setScissorTest:me,activeTexture:we,bindTexture:O,unbindTexture:tn,compressedTexImage2D:ue,compressedTexImage3D:Le,texImage2D:V,texImage3D:it,pixelStorei:dt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:mt,texStorage2D:R,texStorage3D:b,texSubImage2D:ft,texSubImage3D:Je,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Kt,scissor:xt,viewport:Q,reset:Lt}}function lM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u=new Set,f,d=new WeakMap,v=new Set,g=new FinalizationRegistry(R=>v.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return p?new OffscreenCanvas(R,b):Lr("canvas")}function S(R,b,V){let it=1,et=Kt(R);if((et.width>V||et.height>V)&&(it=V/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(it*et.width),xt=Math.floor(it*et.height);f===void 0&&(f=m(dt,xt));let Q=b?m(dt,xt):f;return Q.width=dt,Q.height=xt,Q.getContext("2d").drawImage(R,0,0,dt,xt),Yt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+xt+")."),Q}else return"data"in R&&Yt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function A(R){return R.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,b,V,it,et,dt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;it&&(xt=t.get("EXT_texture_norm16"),xt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8),V===n.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),V===n.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),b===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8),V===n.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),V===n.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),V===n.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),b===n.RGBA){let tt=dt?Ra:xe.getTransfer(et);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=tt===Ce?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),V===n.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(R,b){let V;return R?b===null||b===yi||b===Qs?V=n.DEPTH24_STENCIL8:b===Un?V=n.DEPTH32F_STENCIL8:b===$r&&(V=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===Qs?V=n.DEPTH_COMPONENT24:b===Un?V=n.DEPTH_COMPONENT32F:b===$r&&(V=n.DEPTH_COMPONENT16),V}function T(R,b){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Oe&&R.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function D(R){let b=new WeakRef(R);i.get(R).__ref=b,v.add(b),g.register(R,b,b)}function P(R){let b=i.get(R).__ref;b!==void 0&&(v.delete(b),g.unregister(b))}function N(R){I(R.target)}function U(R){F(R.target)}function I(R){R.removeEventListener("dispose",N),P(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function F(R){R.removeEventListener("dispose",U),P(R),$(R)}function G(){for(let R of v){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):I(b))}v.clear(),u.clear()}function Z(R){let b=i.get(R);if(b.__webglInit===void 0)return;let V=R.source,it=d.get(V);if(it){let et=it[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(R),Object.keys(it).length===0&&d.delete(V)}i.remove(R)}function k(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let V=R.source,it=d.get(V);delete it[b.__cacheKey],a.memory.textures--}function $(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&I(V),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let dt=0;dt<b.__webglFramebuffer[et].length;dt++)n.deleteFramebuffer(b.__webglFramebuffer[et][dt]);else n.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)n.deleteFramebuffer(b.__webglFramebuffer[et]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=R.textures;for(let et=0,dt=it.length;et<dt;et++){let xt=i.get(it[et]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(it[et])}i.remove(R)}let X=0;function j(){X=0}function ot(){return X}function Tt(R){X=R}function Ht(){let R=X;return R>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function J(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ct(R,b){let V=i.get(R);if(R.isVideoTexture&&Je(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let it=R.image;if(it===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function Rt(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ht(V,R,b);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function It(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ht(V,R,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function ut(R,b){let V=i.get(R);if(R.version>0&&V.__version!==R.version){Pt(V,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let Ot={[Hs]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},Ee={[Oe]:n.NEAREST,[uc]:n.NEAREST_MIPMAP_NEAREST,[ku]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[Ep]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},Wt={[Ip]:n.NEVER,[Ju]:n.ALWAYS,[Lp]:n.LESS,[$u]:n.LEQUAL,[Dp]:n.EQUAL,[Zu]:n.GEQUAL,[Np]:n.GREATER,[Up]:n.NOTEQUAL};function le(R,b){let V=b.magFilter,it=b.minFilter;if(b.type===Un&&b.format!==Di&&b.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((V!==Oe||it!==Oe&&it!==uc)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Oe,it=it!==Oe&&it!==_n&&b.mipmaps.length>0?uc:Oe),n.texParameteri(R,n.TEXTURE_WRAP_S,Ot[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ot[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ot[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ee[V]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ee[it]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Oe||b.minFilter!==ku&&b.minFilter!==Oi||b.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function _e(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N),D(b));let it=b.source,et=d.get(it);et===void 0&&(et={},d.set(it,et));let dt=J(b);if(dt!==R.__cacheKey){et[dt]===void 0&&(et[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[dt].usedTimes++;let xt=et[R.__cacheKey];xt!==void 0&&(et[R.__cacheKey].usedTimes--,xt.usedTimes===0&&k(b)),R.__cacheKey=dt,R.__webglTexture=et[dt].texture}return V}function nt(R,b,V){return Math.floor(Math.floor(R/V)/b)}function pt(R,b,V,it){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,it,b.data);else{dt.sort((Lt,L)=>Lt.start-L.start);let xt=0;for(let Lt=1;Lt<dt.length;Lt++){let L=dt[xt],K=dt[Lt],st=L.start+L.count,lt=nt(K.start,b.width,4),Mt=nt(L.start,b.width,4);K.start<=st+1&&lt===Mt&&nt(K.start+K.count-1,b.width,4)===lt?L.count=Math.max(L.count,K.start+K.count-L.start):(++xt,dt[xt]=K)}dt.length=xt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Lt=0,L=dt.length;Lt<L;Lt++){let K=dt[Lt],st=Math.floor(K.start/4),lt=Math.ceil(K.count/4),Mt=st%b.width,St=Math.floor(st/b.width),$t=lt,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,St),e.texSubImage2D(n.TEXTURE_2D,0,Mt,St,$t,rt,V,it,b.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function ht(R,b,V){let it=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=n.TEXTURE_3D);let et=_e(R,b),dt=b.source;e.bindTexture(it,R.__webglTexture,n.TEXTURE0+V);let xt=i.get(dt);if(dt.version!==xt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let rt=xe.getPrimaries(xe.workingColorSpace),re=b.colorSpace===Mi?null:xe.getPrimaries(b.colorSpace),Ft=b.colorSpace===Mi||rt===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let tt=S(b.image,!1,s.maxTextureSize);tt=Xt(b,tt);let mt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),L=_(b.internalFormat,mt,Lt,b.normalized,b.colorSpace,b.isVideoTexture);le(it,b);let K,st=b.mipmaps,lt=b.isVideoTexture!==!0,Mt=xt.__version===void 0||et===!0,St=dt.dataReady,$t=T(b,tt);if(b.isDepthTexture)L=x(b.format===Bi,b.type),Mt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,L,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,L,tt.width,tt.height,0,mt,Lt,null));else if(b.isDataTexture)if(st.length>0){lt&&Mt&&e.texStorage2D(n.TEXTURE_2D,$t,L,st[0].width,st[0].height);for(let rt=0,re=st.length;rt<re;rt++)K=st[rt],lt?St&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,K.width,K.height,mt,Lt,K.data):e.texImage2D(n.TEXTURE_2D,rt,L,K.width,K.height,0,mt,Lt,K.data);b.generateMipmaps=!1}else lt?(Mt&&e.texStorage2D(n.TEXTURE_2D,$t,L,tt.width,tt.height),St&&pt(b,tt,mt,Lt)):e.texImage2D(n.TEXTURE_2D,0,L,tt.width,tt.height,0,mt,Lt,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,L,st[0].width,st[0].height,tt.depth);for(let rt=0,re=st.length;rt<re;rt++)if(K=st[rt],b.format!==Kn)if(mt!==null)if(lt){if(St)if(b.layerUpdates.size>0){let Ft=of(K.width,K.height,b.format,b.type);for(let wt of b.layerUpdates){let ae=K.data.subarray(wt*Ft/K.data.BYTES_PER_ELEMENT,(wt+1)*Ft/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,wt,K.width,K.height,1,mt,ae)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,tt.depth,mt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,L,K.width,K.height,tt.depth,0,K.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,tt.depth,mt,Lt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,L,K.width,K.height,tt.depth,0,mt,Lt,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&Mt&&e.texStorage2D(n.TEXTURE_2D,$t,L,st[0].width,st[0].height);for(let rt=0,re=st.length;rt<re;rt++)K=st[rt],b.format!==Kn?mt!==null?lt?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,L,K.width,K.height,0,K.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?St&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,K.width,K.height,mt,Lt,K.data):e.texImage2D(n.TEXTURE_2D,rt,L,K.width,K.height,0,mt,Lt,K.data)}else if(b.isDataArrayTexture)if(lt){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,L,tt.width,tt.height,tt.depth),St)if(b.layerUpdates.size>0){let rt=of(tt.width,tt.height,b.format,b.type);for(let re of b.layerUpdates){let Ft=tt.data.subarray(re*rt/tt.data.BYTES_PER_ELEMENT,(re+1)*rt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,tt.width,tt.height,1,mt,Lt,Ft)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Lt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,tt.width,tt.height,tt.depth,0,mt,Lt,tt.data);else if(b.isData3DTexture)lt?(Mt&&e.texStorage3D(n.TEXTURE_3D,$t,L,tt.width,tt.height,tt.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Lt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,L,tt.width,tt.height,tt.depth,0,mt,Lt,tt.data);else if(b.isFramebufferTexture){if(Mt)if(lt)e.texStorage2D(n.TEXTURE_2D,$t,L,tt.width,tt.height);else{let rt=tt.width,re=tt.height;for(let Ft=0;Ft<$t;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,L,rt,re,0,mt,Lt,null),rt>>=1,re>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==rt){rt.appendChild(tt),u.add(b),rt.onpaint=ae=>{let en=ae.changedElements;for(let fi of u)en.includes(fi.image)&&(fi.needsUpdate=!0)},rt.requestPaint();return}let re;try{re=rt.getElementImageDefaultSize(tt)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;rt.requestPaint();return}let Ft=Math.ceil(re.width),wt=Math.ceil(re.height);if(Ft===0||wt===0)return;(Mt||R.__width!==Ft||R.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ft,R.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Ft,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(lt&&Mt){let rt=Kt(st[0]);e.texStorage2D(n.TEXTURE_2D,$t,L,rt.width,rt.height)}for(let rt=0,re=st.length;rt<re;rt++)K=st[rt],lt?St&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,mt,Lt,K):e.texImage2D(n.TEXTURE_2D,rt,L,mt,Lt,K);b.generateMipmaps=!1}else if(lt){if(Mt){let rt=Kt(tt);e.texStorage2D(n.TEXTURE_2D,$t,L,rt.width,rt.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Lt,tt)}else e.texImage2D(n.TEXTURE_2D,0,L,mt,Lt,tt);A(b)&&b.mipmapsAutoUpdate===!0&&M(it),xt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Pt(R,b,V){if(b.image.length!==6)return;let it=_e(R,b),et=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let dt=i.get(et);if(et.version!==dt.__version||it===!0){e.activeTexture(n.TEXTURE0+V);let xt=xe.getPrimaries(xe.workingColorSpace),Q=b.colorSpace===Mi?null:xe.getPrimaries(b.colorSpace),tt=b.colorSpace===Mi||xt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let mt=b.isCompressedTexture||b.image[0].isCompressedTexture,Lt=b.image[0]&&b.image[0].isDataTexture,L=[];for(let wt=0;wt<6;wt++)!mt&&!Lt?L[wt]=S(b.image[wt],!0,s.maxCubemapSize):L[wt]=Lt?b.image[wt].image:b.image[wt],L[wt]=Xt(b,L[wt]);let K=L[0],st=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),Mt=_(b.internalFormat,st,lt,b.normalized,b.colorSpace),St=b.isVideoTexture!==!0,$t=dt.__version===void 0||it===!0,rt=et.dataReady,re=T(b,K);le(n.TEXTURE_CUBE_MAP,b);let Ft;if(b.isDepthTexture){if(Mt=x(b.format===Bi,b.type),$t)if(St)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,K.width,K.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,K.width,K.height,0,st,lt,null)}else if(mt){St&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,re,Mt,K.width,K.height);for(let wt=0;wt<6;wt++){Ft=L[wt].mipmaps;for(let ae=0;ae<Ft.length;ae++){let en=Ft[ae];b.format!==Kn?st!==null?St?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,0,0,en.width,en.height,st,en.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,Mt,en.width,en.height,0,en.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,0,0,en.width,en.height,st,lt,en.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,Mt,en.width,en.height,0,st,lt,en.data)}}}else{if(Ft=b.mipmaps,St&&$t){Ft.length>0&&re++;let wt=Kt(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,re,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Lt){St?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,L[wt].width,L[wt].height,st,lt,L[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,L[wt].width,L[wt].height,0,st,lt,L[wt].data);for(let ae=0;ae<Ft.length;ae++){let fi=Ft[ae].image[wt].image;St?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,0,0,fi.width,fi.height,st,lt,fi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,Mt,fi.width,fi.height,0,st,lt,fi.data)}}else{St?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,st,lt,L[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,st,lt,L[wt]);for(let ae=0;ae<Ft.length;ae++){let en=Ft[ae];St?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,0,0,st,lt,en.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,Mt,st,lt,en.image[wt])}}}A(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),dt.__version=et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function yt(R,b,V,it,et,dt){let xt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),tt=_(V.internalFormat,xt,Q,V.normalized,V.colorSpace),mt=i.get(b),Lt=i.get(V);if(Lt.__renderTarget=b,!mt.__hasExternalTextures){let L=Math.max(1,b.width>>dt),K=Math.max(1,b.height>>dt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,tt,L,K,b.depth,0,xt,Q,null):e.texImage2D(et,dt,tt,L,K,0,xt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ft(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,et,Lt.__webglTexture,0,Le(b)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,et,Lt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(R,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let it=b.depthTexture,et=it&&it.isDepthTexture?it.type:null,dt=x(b.stencilBuffer,et),xt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(b),dt,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(b),dt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,dt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,R)}else{let it=b.textures;for(let et=0;et<it.length;et++){let dt=it[et],xt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),tt=_(dt.internalFormat,xt,Q,dt.normalized,dt.colorSpace);ft(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(b),tt,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(b),tt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,tt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(R,b,V){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(b.depthTexture);et.__renderTarget=b;let dt=it?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),it?ut(b.depthTexture,0):ct(b.depthTexture,0);let xt=et.__webglTexture,Q=Le(b),tt=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,mt=b.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Di)ft(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,tt,xt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,mt,tt,xt,0);else if(b.depthTexture.format===Bi)ft(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,tt,xt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,mt,tt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(R){let b=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=it}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let it=0;it<6;it++)Bt(b.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Bt(b.__webglFramebuffer[0],R,0):Bt(b.__webglFramebuffer,R,0);else if(V){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=n.createRenderbuffer(),ne(b.__webglDepthbuffer[it],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ne(b.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(R,b,V){let it=i.get(R);b!==void 0&&yt(it.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&he(R)}function we(R){let b=R.texture,V=i.get(R),it=i.get(b);R.addEventListener("dispose",U),D(R);let et=R.textures,dt=R.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=b.version,a.memory.textures++),dt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let tt=0;tt<b.mipmaps.length;tt++)V.__webglFramebuffer[Q][tt]=n.createFramebuffer()}else V.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)V.__webglFramebuffer[Q]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(xt)for(let Q=0,tt=et.length;Q<tt;Q++){let mt=i.get(et[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];V.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let mt=r.convert(tt.format,tt.colorSpace),Lt=r.convert(tt.type),L=_(tt.internalFormat,mt,Lt,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),K=Le(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,L,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),le(n.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)yt(V.__webglFramebuffer[Q][tt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else yt(V.__webglFramebuffer[Q],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,tt=et.length;Q<tt;Q++){let mt=et[Q],Lt=i.get(mt),L=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,Lt.__webglTexture),le(L,mt),yt(V.__webglFramebuffer,R,mt,n.COLOR_ATTACHMENT0+Q,L,0),A(mt)&&M(L)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,it.__webglTexture),le(Q,b),b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)yt(V.__webglFramebuffer[tt],R,b,n.COLOR_ATTACHMENT0,Q,tt);else yt(V.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,Q,0);A(b)?M(Q):b.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&he(R)}function O(R){let b=R.textures;for(let V=0,it=b.length;V<it;V++){let et=b[V];if(A(et)&&et.mipmapsAutoUpdate===!0){let dt=E(R),xt=i.get(et).__webglTexture;e.bindTexture(dt,xt),M(dt),e.unbindTexture()}}}let tn=[];function ue(R){if(R.samples>0){if(ft(R)===!1){let b=R.textures,V=R.width,it=R.height,et=n.COLOR_BUFFER_BIT,dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(R),Q=b.length>1;if(Q)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Lt=i.get(b[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,V,it,0,0,V,it,et,n.NEAREST),l===!0&&(tn.length=0,tn.push(n.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&tn.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Lt=i.get(b[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Le(R){return Math.min(s.maxSamples,R.samples)}function ft(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Je(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Xt(R,b){let V=R.colorSpace,it=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ws&&V!==Mi&&(xe.getTransfer(V)===Ce?(it!==Kn||et!==Zn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",V)),b}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=j,this.getTextureUnits=ot,this.setTextureUnits=Tt,this.setTexture2D=ct,this.setTexture2DArray=Rt,this.setTexture3D=It,this.setTextureCube=ut,this.rebindTextures=me,this.setupRenderTarget=we,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ft,this.dispose=G}function cM(n,t){function e(i,s=Mi){let r,a=xe.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===fc)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===Kn)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===mc)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===xc)return n.RG_INTEGER;if(i===vc)return n.RGBA_INTEGER;if(i===no||i===io||i===so||i===ro)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===yc||i===Mc||i===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sc||i===wc||i===Tc||i===Ac||i===Ec||i===ao||i===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sc||i===wc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ac)return r.COMPRESSED_R11_EAC;if(i===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return r.COMPRESSED_RG11_EAC;if(i===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===zc||i===Oc||i===Bc||i===kc||i===Gc||i===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Yc||i===oo||i===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var hM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xe({vertexShader:hM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vf=class extends Ni{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null,g=typeof XRWebGLBinding<"u",p=new xf,m={},S=e.getContextAttributes(),A=null,M=null,E=[],_=[],x=new gt,T=null,D=null,P=new Dn;P.viewport=new Ie;let N=new Dn;N.viewport=new Ie;let U=[P,N],I=new hc,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=E[J];return ct===void 0&&(ct=new Fr,E[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=E[J];return ct===void 0&&(ct=new Fr,E[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=E[J];return ct===void 0&&(ct=new Fr,E[J]=ct),ct.getHandSpace()};function Z(J){let ct=_.indexOf(J.inputSource);if(ct===-1)return;let Rt=E[ct];Rt!==void 0&&(Rt.update(J.inputSource,J.frame,c||a),Rt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let J=0;J<E.length;J++){let ct=_[J];ct!==null&&(_[J]=null,E[J].disconnect(ct))}F=null,G=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(A),d=null,f=null,u=null,s=null,M=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,It=null,ut=null;S.depth&&(ut=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=S.stencil?Bi:Di,It=S.stencil?Qs:yi);let Ot={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Nn(f.textureWidth,f.textureHeight,{format:Kn,type:Zn,depthTexture:new ji(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Nn(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(J){for(let ct=0;ct<J.removed.length;ct++){let Rt=J.removed[ct],It=_.indexOf(Rt);It>=0&&(_[It]=null,E[It].disconnect(Rt))}for(let ct=0;ct<J.added.length;ct++){let Rt=J.added[ct],It=_.indexOf(Rt);if(It===-1){for(let Ot=0;Ot<E.length;Ot++)if(Ot>=_.length){_.push(Rt),It=Ot;break}else if(_[Ot]===null){_[Ot]=Rt,It=Ot;break}if(It===-1)break}let ut=E[It];ut&&ut.connect(Rt)}}function X(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,Rt=J.far;p.texture!==null&&(p.depthNear>0&&(ct=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),I.near=N.near=P.near=ct,I.far=N.far=P.far=Rt,(F!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,G=I.far),I.layers.mask=J.layers.mask|6,P.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let It=J.parent,ut=I.cameras;X(I,It);for(let Ot=0;Ot<ut.length;Ot++)X(ut[Ot],It);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),j(J,I,It)};function j(J,ct,Rt){Rt===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(Rt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Nr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let ot=null;function Tt(J,ct){if(h=ct.getViewerPose(c||a),v=ct,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let It=!1;Rt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let Wt=0;Wt<Rt.length;Wt++){let le=Rt[Wt],_e=null;if(d!==null)_e=d.getViewport(le);else{let pt=u.getViewSubImage(f,le);_e=pt.viewport,Wt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let nt=U[Wt];nt===void 0&&(nt=new Dn,nt.layers.enable(Wt),nt.viewport=new Ie,U[Wt]=nt),nt.matrix.fromArray(le.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(le.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(_e.x,_e.y,_e.width,_e.height),Wt===0&&(I.matrix.copy(nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(nt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let Wt=u.getDepthInformation(Rt[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,s.renderState)}if(ut&&ut.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let Wt=0;Wt<Rt.length;Wt++){let le=Rt[Wt].camera;if(le){let _e=m[le];_e||(_e=new Oa,m[le]=_e);let nt=u.getCameraImage(le);_e.sourceTexture=nt}}}}for(let Rt=0;Rt<E.length;Rt++){let It=_[Rt],ut=E[Rt];It!==null&&ut!==void 0&&ut.update(It,ct,c||a)}ot&&ot(J,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),v=null}let Ht=new vm;Ht.setAnimationLoop(Tt),this.setAnimationLoop=function(J){ot=J},this.dispose=function(){}}},fM=new Pe,Rm=new te;Rm.set(-1,0,0,0,1,0,0,0,1);function dM(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,sf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,S,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===yn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===yn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=t.get(m),A=S.envMap,M=S.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pM(n,t,e,i){let s={},r={};function a(S,A){let M=A.program;i.uniformBlockBinding(S,M,s[S.id])}function o(S,A){let M=s[S.id];M===void 0&&(v(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let E=A.program;i.updateUBOMapping(S,E);let _=t.render.frame;r[S.id]!==_&&(c(S),r[S.id]=_)}function l(S){let A=n.createBuffer(),M=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],M=S.uniforms,E=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let _=0,x=M.length;_<x;_++){let T=M[_];if(Array.isArray(T))for(let D=0,P=T.length;D<P;D++)h(T[D],_,D,E);else h(T,_,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,A,M,E){if(f(S,A,M,E)===!0){let _=S.__offset,x=S.value;if(Array.isArray(x)){let T=0;for(let D=0;D<x.length;D++){let P=x[D],N=g(P,!0);u(P,S.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,S.__data)}}function u(S,A,M){typeof S=="number"||typeof S=="boolean"?A[M]=S:S.isMatrix3?(A[M]=S.elements[0],A[M+1]=S.elements[1],A[M+2]=S.elements[2],A[M+3]=0,A[M+4]=S.elements[3],A[M+5]=S.elements[4],A[M+6]=S.elements[5],A[M+7]=0,A[M+8]=S.elements[6],A[M+9]=S.elements[7],A[M+10]=S.elements[8],A[M+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-M),M):S.toArray(A,M)}function f(S,A,M,E){let _=S.value,x=A+"_"+M;if(Array.isArray(_)){E[x]===void 0&&(E[x]=[]);let T=E[x],D=!1;for(let P=0;P<_.length;P++)d(_[P],T,P)===!0&&(D=!0);return D}return d(_,E,x)}function d(S,A,M){if(A[M]===void 0)return typeof S=="number"||typeof S=="boolean"?A[M]=S:ArrayBuffer.isView(S)?A[M]=S.slice():A[M]=S.clone(),!0;{let E=A[M];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return A[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function v(S){let A=S.uniforms,M=0,E=16;for(let x=0,T=A.length;x<T;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let P=0,N=D.length;P<N;P++){let U=D[P],I=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(A[x])||Array.isArray(U.value),G=M;for(let k=0,$=I.length;k<$;k++){let X=I[k],j=g(X,F),ot=M%E,Tt=ot%j.boundary,Ht=ot+Tt;M+=Tt,Ht!==0&&E-Ht<j.storage&&(M+=E-Ht),k===0&&(G=M),M+=j.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((M-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let _=M%E;return _>0&&(M+=E-_),S.__size=M,S.__cache={},this}function g(S,A){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let A=S.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var mM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function gM(){return ki===null&&(ki=new qs(mM,16,16,bs,Jn),ki.name="DFG_LUT",ki.minFilter=_n,ki.magFilter=_n,ki.wrapS=ei,ki.wrapT=ei,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var th=class{constructor(t={}){let{canvas:e=zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Zn}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let g=d,p=new Set([vc,xc,gc]),m=new Set([Zn,yi,$r,Qs,dc,pc]),S=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,x=[],T=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,U=null,I=null,F=null,G=null;this._outputColorSpace=xn;let Z=0,k=0,$=null,X=-1,j=null,ot=new Ie,Tt=new Ie,Ht=null,J=new se(0),ct=0,Rt=e.width,It=e.height,ut=1,Ot=null,Ee=null,Wt=new Ie(0,0,Rt,It),le=new Ie(0,0,Rt,It),_e=!1,nt=new Zs,pt=new Wl,ht=!1,Pt=!1,yt=new Pe,ne=new B,Bt=new Ie,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function we(){return $===null?ut:1}let O=i;function tn(w,z){return e.getContext(w,z)}let ue,Le,ft,Je,Xt,Kt,R,b,V,it,et,dt,xt,Q,tt,mt,Lt,L,K,st,lt,Mt,St;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",wt,!1),O===null){let z="webgl2";if(O=tn(z,w),O===null)throw tn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(w){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),qt("WebGLRenderer: "+w.message),w}function $t(){ue=new Ey(O),ue.init(),lt=new cM(O,ue),Le=new gy(O,ue,t,lt),ft=new oM(O,ue),Le.reversedDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),I=O.createFramebuffer(),F=O.createFramebuffer(),G=O.createFramebuffer(),Je=new Py(O),Xt=new Y1,Kt=new lM(O,ue,ft,Xt,Le,lt,Je),R=new Ay(P),b=new Cx(O),Mt=new py(O,b),V=new Ry(O,b,Je,Mt),it=new Ly(O,V,b,Mt,Je),L=new Iy(O,Le,Kt),tt=new xy(Xt),et=new q1(P,R,ue,Le,Mt,tt),dt=new dM(P,Xt),xt=new Z1,Q=new eM(ue),Lt=new dy(P,R,ft,it,v,l),mt=new aM(P,it,Le),St=new pM(O,Je,Le,ft),K=new my(O,ue,Je),st=new Cy(O,ue,Je),Je.programs=et.programs,P.capabilities=Le,P.extensions=ue,P.properties=Xt,P.renderLists=xt,P.shadowMap=mt,P.state=ft,P.info=Je}g!==Zn&&(D=new Ny(g,e.width,e.height,o,s,r));let rt=new vf(P,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=ue.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ue.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(w){w===void 0||w===ut||(ut=w,this.setSize(Rt,It,!1))},this.getSize=function(w){return w.set(Rt,It)},this.setSize=function(w,z,q=!0){if(rt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=w,It=z,e.width=Math.floor(w*ut),e.height=Math.floor(z*ut),q===!0&&(e.style.width=w+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(Rt*ut,It*ut).floor()},this.setDrawingBufferSize=function(w,z,q){Rt=w,It=z,ut=q,e.width=Math.floor(w*q),e.height=Math.floor(z*q),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(g===Zn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ot)},this.getViewport=function(w){return w.copy(Wt)},this.setViewport=function(w,z,q,H){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,z,q,H),ft.viewport(ot.copy(Wt).multiplyScalar(we()).round())},this.getScissor=function(w){return w.copy(le)},this.setScissor=function(w,z,q,H){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,z,q,H),ft.scissor(Tt.copy(le).multiplyScalar(we()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(w){ft.setScissorTest(_e=w)},this.setOpaqueSort=function(w){Ot=w},this.setTransparentSort=function(w){Ee=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,q=!0){let H=0;if(w){let W=!1;if($!==null){let vt=$.texture.format;W=p.has(vt)}if(W){let vt=$.texture.type,Dt=m.has(vt),_t=Lt.getClearColor(),Et=Lt.getClearAlpha(),kt=_t.r,Zt=_t.g,ge=_t.b;Dt?(S[0]=kt,S[1]=Zt,S[2]=ge,S[3]=Et,O.clearBufferuiv(O.COLOR,0,S)):(A[0]=kt,A[1]=Zt,A[2]=ge,A[3]=Et,O.clearBufferiv(O.COLOR,0,A))}else H|=O.COLOR_BUFFER_BIT}z&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),D!==null&&D.dispose(),Lt.dispose(),xt.dispose(),Q.dispose(),Kt.dispose(),Xt.dispose(),R.dispose(),it.dispose(),V.dispose(),Mt.dispose(),St.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",pd),rt.removeEventListener("sessionend",md),Ns.stop()};function re(w){w.preventDefault(),ju("WebGLRenderer: Context Lost."),N=!0}function Ft(){ju("WebGLRenderer: Context Restored."),N=!1;let w=Je.autoReset,z=mt.enabled,q=mt.autoUpdate,H=mt.needsUpdate,W=mt.type;$t(),Je.autoReset=w,mt.enabled=z,mt.autoUpdate=q,mt.needsUpdate=H,mt.type=W}function wt(w){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ae(w){let z=w.target;z.removeEventListener("dispose",ae),en(z)}function en(w){fi(w),Xt.remove(w)}function fi(w){let z=Xt.get(w).programs;z!==void 0&&(z.forEach(function(q){et.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,q,H,W,vt){z===null&&(z=he);let Dt=W.isMesh&&W.matrixWorld.determinantAffine()<0,_t=Q0(w,z,q,H,W);ft.setMaterial(H,Dt);let Et=q.index,kt=1;if(H.wireframe===!0){if(Et=V.getWireframeAttribute(q),Et===void 0)return;kt=2}let Zt=q.drawRange,ge=q.attributes.position,Ut=Zt.start*kt,fe=(Zt.start+Zt.count)*kt;vt!==null&&(Ut=Math.max(Ut,vt.start*kt),fe=Math.min(fe,(vt.start+vt.count)*kt)),Et!==null?(Ut=Math.max(Ut,0),fe=Math.min(fe,Et.count)):ge!=null&&(Ut=Math.max(Ut,0),fe=Math.min(fe,ge.count));let Ke=fe-Ut;if(Ke<0||Ke===1/0)return;Mt.setup(W,H,_t,q,Et);let Ue,De=K;if(Et!==null&&(Ue=b.get(Et),De=st,De.setIndex(Ue)),W.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*we()),De.setMode(O.LINES)):De.setMode(O.TRIANGLES);else if(W.isLine){let Sn=H.linewidth;Sn===void 0&&(Sn=1),ft.setLineWidth(Sn*we()),W.isLineSegments?De.setMode(O.LINES):W.isLineLoop?De.setMode(O.LINE_LOOP):De.setMode(O.LINE_STRIP)}else W.isPoints?De.setMode(O.POINTS):W.isSprite&&De.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))De.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Sn=W._multiDrawStarts,Nt=W._multiDrawCounts,Ln=W._multiDrawCount,Ae=Et?b.get(Et).bytesPerElement:1,Us=Xt.get(H).currentProgram.getUniforms();for(let wn=0;wn<Ln;wn++)Us.setValue(O,"_gl_DrawID",wn),De.render(Sn[wn]/Ae,Nt[wn])}else if(W.isInstancedMesh)De.renderInstances(Ut,Ke,W.count);else if(q.isInstancedBufferGeometry){let Sn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,Sn);De.renderInstances(Ut,Ke,Nt)}else De.render(Ut,Ke)};function dd(w,z,q,H){U!==null&&w.isNodeMaterial&&U.setObject(H,w),ht===!0&&tt.setState(w,q,!1),w.transparent===!0&&w.side===Mn&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,ma(w,z,H),w.side=_i,w.needsUpdate=!0,ma(w,z,H),w.side=Mn):ma(w,z,H)}this.compile=function(w,z,q=null){q===null&&(q=w),U!==null&&U.renderStart(w,z,q),_=Q.get(q),_.init(z),T.push(_),q.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),w!==q&&w.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights(),U!==null&&U.updateLights(_.state.lightsArray),Pt=this.localClippingEnabled,ht=tt.init(this.clippingPlanes,Pt),ht===!0&&tt.setGlobalState(this.clippingPlanes,z),U!==null&&mt.render(_.state.shadowsArray,q,z);let H=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let vt=W.material;if(vt)if(Array.isArray(vt))for(let Dt=0;Dt<vt.length;Dt++){let _t=vt[Dt];dd(_t,q,z,W),H.add(_t)}else dd(vt,q,z,W),H.add(vt)}),_=T.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(w,z,q=null){let H=this.compile(w,z,q);return new Promise(W=>{function vt(){if(H.forEach(function(Dt){let Et=Xt.get(Dt).currentProgram;(Et===void 0||Et.isReady())&&H.delete(Dt)}),H.size===0){W(w);return}setTimeout(vt,10)}ue.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Wh=null;function K0(w){Wh&&Wh(w)}function pd(){Ns.stop()}function md(){Ns.start()}let Ns=new vm;Ns.setAnimationLoop(K0),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(w){Wh=w,rt.setAnimationLoop(w),w===null?Ns.stop():Ns.start()},rt.addEventListener("sessionstart",pd),rt.addEventListener("sessionend",md),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(w,z);let q=rt.enabled===!0&&rt.isPresenting===!0,H=D!==null&&($===null||q)&&D.begin(P,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(z),z=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,z,$),_=Q.get(w,T.length),_.init(z),_.state.textureUnits=Kt.getTextureUnits(),T.push(_),yt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?pt.setFromArrayCamera(z):nt.setFromProjectionMatrix(yt,ni,z.reversedDepth),Pt=this.localClippingEnabled,ht=tt.init(this.clippingPlanes,Pt),E=xt.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Dt=P.xr.getDepthSensingMesh();Dt!==null&&Xh(Dt,z,-1/0,P.sortObjects)}Xh(w,z,0,P.sortObjects),E.finish(),U!==null&&U.updateLights(_.state.lightsArray),P.sortObjects===!0&&E.sort(Ot,Ee),me=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,me&&Lt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ht===!0&&tt.beginShadows();let W=_.state.shadowsArray;if(mt.render(W,w,z),ht===!0&&tt.endShadows(),(H&&D.hasRenderPass())===!1){let Dt=E.opaque,_t=E.transmissive;if(_.setupLights(),z.isArrayCamera){let Et=z.cameras;if(_t.length>0)for(let kt=0,Zt=Et.length;kt<Zt;kt++){let ge=Et[kt];xd(Dt,_t,w,ge)}me&&Lt.render(w);for(let kt=0,Zt=Et.length;kt<Zt;kt++){let ge=Et[kt];gd(E,w,ge,ge.viewport)}}else _t.length>0&&xd(Dt,_t,w,z),me&&Lt.render(w),gd(E,w,z)}$!==null&&k===0&&(Kt.updateMultisampleRenderTarget($),Kt.updateRenderTargetMipmap($)),H&&D.end(P),w.isScene===!0&&w.onAfterRender(P,w,z),Mt.resetDefaultState(),X=-1,j=null,T.pop(),T.length>0?(_=T[T.length-1],Kt.setTextureUnits(_.state.textureUnits),ht===!0&&tt.setGlobalState(P.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function Xh(w,z,q,H){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){let Dt=z.isArrayCamera?pt:nt;if(!w.frustumCulled||w.intersectsFrustum(Dt)){H&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);let _t=it.update(w),Et=w.material;Et.visible&&E.push(w,_t,Et,q,Bt.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let Dt=z.isArrayCamera?pt:nt;if(!w.frustumCulled||w.intersectsFrustum(Dt)){let _t=it.update(w),Et=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Bt.copy(_t.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(Et)){let kt=_t.groups;for(let Zt=0,ge=kt.length;Zt<ge;Zt++){let Ut=kt[Zt],fe=Et[Ut.materialIndex];fe&&fe.visible&&E.push(w,_t,fe,q,Bt.z,Ut,z)}}else Et.visible&&E.push(w,_t,Et,q,Bt.z,null,z)}}}let vt=w.children;for(let Dt=0,_t=vt.length;Dt<_t;Dt++)Xh(vt[Dt],z,q,H)}function gd(w,z,q,H){let{opaque:W,transmissive:vt,transparent:Dt}=w;_.setupLightsView(q),ht===!0&&tt.setGlobalState(P.clippingPlanes,q),H&&ft.viewport(ot.copy(H)),W.length>0&&Ko(W,z,q),vt.length>0&&Ko(vt,z,q),Dt.length>0&&Ko(Dt,z,q),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function xd(w,z,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[H.id]===void 0){let Ut=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[H.id]=new Nn(1,1,{generateMipmaps:!0,type:Ut?Jn:Zn,minFilter:Oi,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let vt=_.state.transmissionRenderTarget[H.id],Dt=H.viewport||ot;vt.setSize(Dt.z*P.transmissionResolutionScale,Dt.w*P.transmissionResolutionScale);let _t=P.getRenderTarget(),Et=P.getActiveCubeFace(),kt=P.getActiveMipmapLevel();P.setRenderTarget(vt),P.getClearColor(J),ct=P.getClearAlpha(),ct<1&&P.setClearColor(16777215,.5),P.clear(),me&&Lt.render(q);let Zt=P.toneMapping;P.toneMapping=ri;let ge=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),_.setupLightsView(H),ht===!0&&tt.setGlobalState(P.clippingPlanes,H),Ko(w,q,H),Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let fe=0,Ke=z.length;fe<Ke;fe++){let Ue=z[fe],{object:De,geometry:Sn,material:Nt,group:Ln}=Ue;if(Nt.side===Mn&&De.layers.test(H.layers)){let Ae=Nt.side;Nt.side=yn,Nt.needsUpdate=!0,vd(De,q,H,Sn,Nt,Ln),Nt.side=Ae,Nt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt))}P.setRenderTarget(_t,Et,kt),P.setClearColor(J,ct),ge!==void 0&&(H.viewport=ge),P.toneMapping=Zt}function Ko(w,z,q){let H=z.isScene===!0?z.overrideMaterial:null;for(let W=0,vt=w.length;W<vt;W++){let Dt=w[W],{object:_t,geometry:Et,group:kt}=Dt,Zt=Dt.material;Zt.allowOverride===!0&&H!==null&&(Zt=H),_t.layers.test(q.layers)&&vd(_t,z,q,Et,Zt,kt)}}function vd(w,z,q,H,W,vt){U!==null&&W.isNodeMaterial&&U.setObject(w,W),w.onBeforeRender(P,z,q,H,W,vt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(P,z,q,H,w,vt),W.transparent===!0&&W.side===Mn&&W.forceSinglePass===!1?(W.side=yn,W.needsUpdate=!0,P.renderBufferDirect(q,z,H,W,w,vt),W.side=_i,W.needsUpdate=!0,P.renderBufferDirect(q,z,H,W,w,vt),W.side=Mn):P.renderBufferDirect(q,z,H,W,w,vt),w.onAfterRender(P,z,q,H,W,vt)}function _d(w){let z=0;for(let q of w)q.texture!==null&&z++;return z}function ma(w,z,q){z.isScene!==!0&&(z=he);let H=Xt.get(w),W=_.state.lights,vt=_.state.shadowsArray,Dt=W.state.version,_t=et.getParameters(w,W.state,vt,z,q,_.state.lightProbeGridArray),Et=et.getProgramCacheKey(_t),kt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,H.fog=z.fog;let Zt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=R.get(w.envMap||H.environment,Zt),H.envMapRotation=H.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",ae),kt=new Map,H.programs=kt,H.programVariants=new Map);let ge=kt.get(Et);if(ge!==void 0){if(H.currentProgram===ge&&H.lightsStateVersion===Dt)return Md(w,_t),ge}else _t.uniforms=et.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,q,_t),w.onBeforeCompile(_t,P),ge=et.acquireProgram(_t,Et),kt.set(Et,ge),H.uniforms=_t.uniforms;let Ut=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=tt.uniform),Md(w,_t),H.needsLights=eg(w),H.lightsStateVersion=Dt,H.needsLights&&(Ut.ambientLightColor.value=W.state.ambient,Ut.sunLights.value=W.state.sun,Ut.sunLightShadows.value=W.state.sunShadow,Ut.directionalLights.value=W.state.directional,Ut.directionalLightShadows.value=W.state.directionalShadow,Ut.spotLights.value=W.state.spot,Ut.spotLightShadows.value=W.state.spotShadow,Ut.rectAreaLights.value=W.state.rectArea,Ut.ltc_1.value=W.state.rectAreaLTC1,Ut.ltc_2.value=W.state.rectAreaLTC2,Ut.pointLights.value=W.state.point,Ut.pointLightShadows.value=W.state.pointShadow,Ut.hemisphereLights.value=W.state.hemi,Ut.sunShadowMatrix.value=W.state.sunShadowMatrix,Ut.sunShadowCascade.value=W.state.sunShadowCascade,Ut.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ut.spotLightMatrix.value=W.state.spotLightMatrix,Ut.spotLightMap.value=W.state.spotLightMap,Ut.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=_d(_.state.lightProbeGridArray),H.currentProgram=ge,H.uniformsList=null,ge}function j0(w,z,q,H,W){let vt=Xt.get(w),Dt=vt.currentProgram.id+","+H+","+W,_t=vt.programVariants.get(Dt);return _t===void 0?(_t=ma(w,z,q),vt.programVariants.set(Dt,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=H,vt.toneMapping=W),_t}function yd(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Zr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Md(w,z){let q=Xt.get(w);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Q0(w,z,q,H,W){z.isScene!==!0&&(z=he),Kt.resetTextureUnits();let vt=z.fog,Dt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?z.environment:null,_t=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:xe.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,kt=R.get(H.envMap||Dt,Et),Zt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ge=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ut=!!q.morphAttributes.position,fe=!!q.morphAttributes.normal,Ke=!!q.morphAttributes.color,Ue=ri;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ue=P.toneMapping);let De=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Sn=De!==void 0?De.length:0,Nt=Xt.get(H),Ln=_.state.lights;if(ht===!0&&(Pt===!0||w!==j)){let Fe=w===j&&H.id===X;tt.setState(H,w,Fe)}let Ae=!1,Us=!1;H.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Ln.state.version||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==kt||H.fog===!0&&Nt.fog!==vt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==tt.numPlanes||Nt.numIntersection!==tt.numIntersection)||Nt.vertexAlphas!==Zt||Nt.vertexTangents!==ge||Nt.morphTargets!==Ut||Nt.morphNormals!==fe||Nt.morphColors!==Ke||Nt.morphTargetsCount!==Sn||Nt.numLightProbeGrids!==_d(_.state.lightProbeGridArray)?Ae=!0:(Nt.outputColorSpace!==_t||Nt.toneMapping!==Ue)&&(Us=!0):(Ae=!0,Nt.__version=H.version);let wn=Nt.currentProgram;(Ae===!0||Us===!0)&&(wn=Us===!0?j0(H,z,W,_t,Ue):ma(H,z,W),U&&H.isNodeMaterial&&U.onUpdateProgram(H,wn,Nt));let jo=!1,fs=!1,Fs=!1,Me=wn.getUniforms(),dn=Nt.uniforms;if(ft.useProgram(wn.program)&&(jo=!0,fs=!0,Fs=!0),H.id!==X&&(X=H.id,fs=!0),jo||j!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Me.setValue(O,"projectionMatrix",w.projectionMatrix),Me.setValue(O,"viewMatrix",w.matrixWorldInverse);let on=Me.map.cameraPosition;on!==void 0&&on.setValue(O,ne.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&Me.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Me.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,fs=!0,Fs=!0)}if(Nt.needsLights&&(Ln.state.sunShadowMap.length>0&&Me.setValue(O,"sunShadowMap",Ln.state.sunShadowMap,Kt),Ln.state.directionalShadowMap.length>0&&Me.setValue(O,"directionalShadowMap",Ln.state.directionalShadowMap,Kt),Ln.state.spotShadowMap.length>0&&Me.setValue(O,"spotShadowMap",Ln.state.spotShadowMap,Kt),Ln.state.pointShadowMap.length>0&&Me.setValue(O,"pointShadowMap",Ln.state.pointShadowMap,Kt)),W.isSkinnedMesh){Me.setOptional(O,W,"bindMatrix"),Me.setOptional(O,W,"bindMatrixInverse");let Fe=W.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Me.setValue(O,"boneTexture",Fe.boneTexture,Kt))}W.isBatchedMesh&&(Me.setOptional(O,W,"batchingTexture"),Me.setValue(O,"batchingTexture",W._matricesTexture,Kt),Me.setOptional(O,W,"batchingIdTexture"),Me.setValue(O,"batchingIdTexture",W._indirectTexture,Kt),Me.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Me.setValue(O,"batchingColorTexture",W._colorsTexture,Kt));let di=q.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&L.update(W,q,wn),(fs||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,Me.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&z.environment!==null&&(dn.envMapIntensity.value=z.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=gM()),fs){if(Me.setValue(O,"toneMappingExposure",P.toneMappingExposure),Nt.needsLights&&tg(dn,Fs),vt&&H.fog===!0&&dt.refreshFogUniforms(dn,vt),dt.refreshMaterialUniforms(dn,H,ut,It,_.state.transmissionRenderTarget[w.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Fe=M,on=0;for(let Ci of _.state.lightProbeGridArray)Ci.texture!==null&&(Fe.textures[on]=Ci.texture,Fe.min[on]=Ci.boundingBox.min,Fe.max[on]=Ci.boundingBox.max,Fe.resolution[on]=Ci.resolution,Fe.intensity[on]=Ci.intensity,on++);for(let Ci in Fe)Fe[Ci].length=on;dn.probesSH.value=Fe.textures,dn.probesMin.value=Fe.min,dn.probesMax.value=Fe.max,dn.probesResolution.value=Fe.resolution,dn.probesIntensity.value=Fe.intensity}Zr.upload(O,yd(Nt),dn,Kt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Zr.upload(O,yd(Nt),dn,Kt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Me.setValue(O,"center",W.center),Me.setValue(O,"modelViewMatrix",W.modelViewMatrix),Me.setValue(O,"normalMatrix",W.normalMatrix),Me.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Fe=H.uniformsGroups;for(let on=0,Ci=Fe.length;on<Ci;on++){let Sd=Fe[on];St.update(Sd,wn),St.bind(Sd,wn)}}return wn}function tg(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function eg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,z,q){let H=Xt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Xt.get(w.texture).__webglTexture=z,Xt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let q=Xt.get(w);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,q=0){$=w,Z=z,k=q;let H=null,W=!1,vt=!1;if(w){let _t=Xt.get(w);if(_t.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,_t.__webglFramebuffer),ot.copy(w.viewport),Tt.copy(w.scissor),Ht=w.scissorTest,ft.viewport(ot),ft.scissor(Tt),ft.setScissorTest(Ht),X=-1;return}else if(_t.__webglFramebuffer===void 0)Kt.setupRenderTarget(w);else if(_t.__hasExternalTextures)Kt.rebindTextures(w,Xt.get(w.texture).__webglTexture,Xt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Zt=w.depthTexture;if(_t.__boundDepthTexture!==Zt){if(Zt!==null&&Xt.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(w)}}let Et=w.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let kt=Xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?H=kt[z][q]:H=kt[z],W=!0):w.samples>0&&Kt.useMultisampledRTT(w)===!1?H=Xt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?H=kt[q]:H=kt,ot.copy(w.viewport),Tt.copy(w.scissor),Ht=w.scissorTest}else ot.copy(Wt).multiplyScalar(ut).round(),Tt.copy(le).multiplyScalar(ut).round(),Ht=_e;if(q!==0&&(H=I),ft.bindFramebuffer(O.FRAMEBUFFER,H)&&ft.drawBuffers(w,H),ft.viewport(ot),ft.scissor(Tt),ft.setScissorTest(Ht),W){let _t=Xt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,_t.__webglTexture,q)}else if(vt){let _t=z;for(let Et=0;Et<w.textures.length;Et++){let kt=Xt.get(w.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,kt.__webglTexture,q,_t)}}else if(w!==null&&q!==0){let _t=Xt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,q)}X=-1};function bd(w){let z=Xt.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=Le.textureFormatReadable(w.format),z.__typeReadable=Le.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,q,H,W,vt,Dt,_t=0){if(!(w&&w.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et){let kt=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Et);try{let Zt=w.textures[_t],ge=Zt.format,Ut=Zt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let fe=bd(Zt);if(fe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-H&&q>=0&&q<=w.height-W&&O.readPixels(z,q,H,W,lt.convert(ge),lt.convert(Ut),vt)}finally{ft.bindFramebuffer(O.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,z,q,H,W,vt,Dt,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(z>=0&&z<=w.width-H&&q>=0&&q<=w.height-W){let kt=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Et);let Zt=w.textures[_t],ge=Zt.format,Ut=Zt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let fe=bd(Zt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(z,q,H,W,lt.convert(ge),lt.convert(Ut),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(O.READ_FRAMEBUFFER,kt);let Ue=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Bp(O,Ue,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ke),O.deleteSync(Ue),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,q=0){let H=Math.pow(2,-q),W=Math.floor(w.image.width*H),vt=Math.floor(w.image.height*H),Dt=z!==null?z.x:0,_t=z!==null?z.y:0;Kt.setTexture2D(w,0),ft.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Dt,_t,W,vt),ft.unbindTexture()},this.copyTextureToTexture=function(w,z,q=null,H=null,W=0,vt=0){let Dt,_t,Et,kt,Zt,ge,Ut,fe,Ke,Ue=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(q!==null)Dt=q.max.x-q.min.x,_t=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,kt=q.min.x,Zt=q.min.y,ge=q.isBox3?q.min.z:0;else{let Me=Math.pow(2,-W);Dt=Math.floor(w.width*Me),_t=Math.floor(w.height*Me),w.isDataArrayTexture?Et=Ue.depth:w.isData3DTexture?Et=Math.floor(Ue.depth*Me):Et=1,kt=0,Zt=0,ge=0}H!==null?(Ut=H.x,fe=H.y,Ke=H.z):(Ut=0,fe=0,Ke=0);let De=lt.convert(z.format),Sn=lt.convert(z.type),Nt;z.isData3DTexture?(Kt.setTexture3D(z,0),Nt=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Kt.setTexture2DArray(z,0),Nt=O.TEXTURE_2D_ARRAY):(Kt.setTexture2D(z,0),Nt=O.TEXTURE_2D),ft.activeTexture(O.TEXTURE0),ft.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ft.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ft.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let Ln=ft.getParameter(O.UNPACK_ROW_LENGTH),Ae=ft.getParameter(O.UNPACK_IMAGE_HEIGHT),Us=ft.getParameter(O.UNPACK_SKIP_PIXELS),wn=ft.getParameter(O.UNPACK_SKIP_ROWS),jo=ft.getParameter(O.UNPACK_SKIP_IMAGES);ft.pixelStorei(O.UNPACK_ROW_LENGTH,Ue.width),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ue.height),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,kt),ft.pixelStorei(O.UNPACK_SKIP_ROWS,Zt),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,ge);let fs=w.isDataArrayTexture||w.isData3DTexture,Fs=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let Me=Xt.get(w),dn=Xt.get(z),di=Xt.get(Me.__renderTarget),Fe=Xt.get(dn.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,di.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let on=0;on<Et;on++)fs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.get(w).__webglTexture,W,ge+on),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.get(z).__webglTexture,vt,Ke+on)),O.blitFramebuffer(kt,Zt,kt+Dt,Zt+_t,Ut,fe,Ut+Dt,fe+_t,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Xt.has(w)){let Me=Xt.get(w),dn=Xt.get(z);ft.bindFramebuffer(O.READ_FRAMEBUFFER,F),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let di=0;di<Et;di++)fs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Me.__webglTexture,W,ge+di):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,W),Fs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,vt,Ke+di):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,vt),W!==0?O.blitFramebuffer(kt,Zt,kt+Dt,Zt+_t,Ut,fe,Ut+Dt,fe+_t,O.COLOR_BUFFER_BIT,O.NEAREST):Fs?O.copyTexSubImage3D(Nt,vt,Ut,fe,Ke+di,kt,Zt,Dt,_t):O.copyTexSubImage2D(Nt,vt,Ut,fe,kt,Zt,Dt,_t);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Fs?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Nt,vt,Ut,fe,Ke,Dt,_t,Et,De,Sn,Ue.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,vt,Ut,fe,Ke,Ue.width,Ue.height,Et,De,Ue.data):O.texSubImage3D(Nt,vt,Ut,fe,Ke,Dt,_t,Et,De,Sn,Ue):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,Ut,fe,Dt,_t,De,Sn,Ue.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,Ut,fe,Ue.width,Ue.height,De,Ue.data):O.texSubImage2D(O.TEXTURE_2D,vt,Ut,fe,Dt,_t,De,Sn,Ue);ft.pixelStorei(O.UNPACK_ROW_LENGTH,Ln),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,Us),ft.pixelStorei(O.UNPACK_SKIP_ROWS,wn),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,jo),vt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(Nt),ft.unbindTexture()},this.initRenderTarget=function(w){Xt.get(w).__webglFramebuffer===void 0&&Kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Kt.setTextureCube(w,0):w.isData3DTexture?Kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Kt.setTexture2DArray(w,0):Kt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){Z=0,k=0,$=null,ft.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Dm=new URL("city3d/",document.baseURI).href,at=n=>document.getElementById(n),lh=location.hash.startsWith("#test"),{clamp:jt,lerp:Ve}=ef,es=matchMedia("(pointer: coarse)").matches,Fn;try{Fn=new th({canvas:at("view"),antialias:!1,powerPreference:"high-performance",alpha:!1})}catch(n){throw document.body.classList.add("nogl"),n}Fn.toneMapping=ri;Fn.outputColorSpace=Ws;Fn.autoClear=!0;var ah=new zr,jn=new Re;ah.add(jn);ah.background=new se(0,0,0);var Ge=new Dn(62,1,.15,420),Cm=0,Pm=0;var Nm=n=>(Cm++,n.then(t=>(Pm++,at("bar").style.width=Math.round(Pm/Cm*100)+"%",t))),xM=new Za,vM=Math.min(es?4:8,Fn.capabilities.getMaxAnisotropy()),Im={},ai={},vo=n=>Im[n]||=Nm(new Promise((t,e)=>xM.load(Dm+n+".webp",i=>{let s=/_(lm|env)$/.test(n);i.colorSpace=/_c$/.test(n)?xn:Mi,i.wrapS=i.wrapT=s?ei:Hs,/_env$/.test(n)&&(i.wrapS=Hs),i.anisotropy=s?1:vM,i.generateMipmaps=!/_lm$/.test(n),i.minFilter=i.generateMipmaps?Oi:_n,t(ai[n]=i)},void 0,e))).catch(t=>{throw delete Im[n],t}),Lm={},_o=n=>Lm[n]||=Nm((async()=>{let t=await fetch(Dm+n+".dat");if(!t.ok)throw new Error(n+" "+t.status);return new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})()).catch(t=>{throw delete Lm[n],t});function Um(n){let t=new DataView(n).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,t))),4+t]}var ts=(n,t,e,i,s,r)=>{let a=new t(n,e,i*s),o=t.BYTES_PER_ELEMENT*s%4?s+1:s,l=new t(i*o);for(let c=0;c<s;c++)for(let h=0;h<i;h++)l[h*o+c]=a[c*i+h];return new ke(l,o,r)},ye={time:{value:0},mir:{value:1},env:{value:null},refl:{value:null},res:{value:new gt(1,1)},lampT:{value:null},lampO:{value:new gt},headP:{value:new B},headD:{value:new B(0,0,-1)},headK:{value:0},copP:{value:new B(0,-99,0)},copC:{value:new se(0,0,0)},roomP:{value:new Ie(0,0,0,0)},lampC:{value:new se(1,.7,.42)},fogC:{value:new se(.018,.016,.04)},fogD:{value:.0105},flick:{value:1}},ch=`float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08; }`,Fm=`
uniform sampler2D env; uniform highp sampler2D lampT; uniform vec2 lampO; uniform vec3 headP, headD, copP, copC; uniform float headK; uniform vec4 roomP; uniform vec3 lampC; uniform float time; uniform vec3 fogC; uniform float fogD;
${ch}
vec3 around(vec3 d, float lod){ vec3 e = textureLod(env, vec2(.5+atan(d.x,-d.z)/6.28318, .5+asin(clamp(d.y,-1.,1.))/3.14159), lod).rgb; return e*e*12.; }
float ggx(vec3 N, vec3 V, vec3 L, float r){
  vec3 H = normalize(V+L); float a = r*r, nh = max(dot(N,H),0.), d = nh*nh*(a*a-1.)+1., k = (r+1.)*(r+1.)/8., nv = max(dot(N,V),.02), nl = max(dot(N,L),0.);
  return a*a/(d*d) / (4.*(nv*(1.-k)+k)*(nl*(1.-k)+k)) * nl;
}
vec3 lamp(vec3 P, int i){ if(roomP.w>.5) return roomP.xyz+vec3(i<2?-1.7:1.7, 3.1, i%2==0?1.3:-2.2); ivec2 c = clamp(ivec2((P.xz-lampO)/4.), ivec2(0), textureSize(lampT,0)/ivec2(4,1)-1); return texelFetch(lampT, ivec2(c.x*4+i,c.y), 0).xyz; }
vec3 lights(vec3 P, vec3 N, vec3 V, float r, vec3 F0, out vec3 sp){            // the four nearest street lamps, the car's headlights and the collectors' beacon
  vec3 dif = vec3(0.); sp = vec3(0.);
  for(int i=0;i<4;i++){ vec3 d = lamp(P,i)-P; float q = dot(d,d); vec3 l = d*inversesqrt(q); float e = 24.*max(l.y,0.)/(q+.3); vec3 c = lampC*e; dif += c*max(dot(N,l),0.); sp += c*ggx(N,V,l,max(r,.12)); }
  return dif;
}
vec3 beams(vec3 P, vec3 N){ vec3 v = P-headP; float d = length(v); v /= d; float k = smoothstep(.80,.985,dot(v,headD))*smoothstep(0.,3.,d); vec3 c = vec3(1.,.90,.72)*headK*k*26./(d*d*.35+14.)*(.35+.65*max(dot(N,-v),0.)); vec3 b = copP-P; d = length(b); c += copC*9./(d*d+5.)*(.4+.6*max(dot(N,b/d),0.)); return c; }
vec3 haze(vec3 c, vec3 P){ float d = length(cameraPosition-P); return mix(c, fogC*(1.+1.6*exp(-max(P.y,0.)*.10)), 1.-exp(-pow(d*fogD,1.35))); }`,zm=`
  vec4 lp = vec4(position,1.); vec3 ln = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix*lp; ln = mat3(instanceMatrix)*ln;
#endif`,Om=`
  vec4 w = modelMatrix*lp; vP = w.xyz; vN = mat3(modelMatrix)*ln; vP.y *= mir; vN.y *= mir; gl_Position = projectionMatrix*viewMatrix*w;`,_M=`attribute vec2 uvl; attribute vec3 tint; varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform vec4 uvx; uniform float mir, time;
void main(){ vUv = uv*uvx.zw+uvx.xy; vL = uvl; vC = tint*1.6; ${zm}
${Om} }`,yM=`varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform sampler2D map, nmap, mmap, lm, refl; uniform vec2 res; uniform float rough, metal, bump, gain, wetK, range, flick;
${Fm}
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
}`;function yf(n,t,e,i=12){let s={};return t.c&&(s.MAP=1),t.n&&(s.NMAP=1),t.wet&&(s.WET=1),t.em&&(s.EMIT=1),t.lit?s.GLIT=1:t.mend&&(s.MEND=1),new Xe({vertexShader:_M,fragmentShader:yM,defines:s,side:t.two?Mn:_i,polygonOffset:!!t.up,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{...ye,lm:{value:e},range:{value:i},map:{value:ai[t.c]||null},nmap:{value:ai[t.n]||null},mmap:{value:ai[t.m]||null},uvx:{value:new Ie(...n.lo,...n.sz)},rough:{value:t.r??.85},metal:{value:t.mt??0},bump:{value:t.b??1},gain:{value:t.g??1},wetK:{value:t.wet??0}}})}function hh(n,t,e,i=12){let[s,r]=Um(n),a=s.m.map(o=>{let l=new sn,c=ts(n,Int16Array,r+o.p,o.v,3),h=new Float32Array(o.v*3);for(let f=0;f<o.v;f++)for(let d=0;d<3;d++)h[f*3+d]=c.array[f*4+d]/s.s.k;let u=(f,d)=>{let v=ts(n,Int16Array,f,d,2),g=new Uint16Array(d*2);for(let p=0;p<g.length;p++)g[p]=v.array[p]+32768;return new ke(g,2,!0)};return l.setAttribute("position",new ke(h,3)),l.setAttribute("normal",ts(n,Int8Array,r+o.nr,o.v,3,!0)),l.setAttribute("uv",u(r+o.a,o.v)),l.setAttribute("uvl",u(r+o.b,o.v)),l.setAttribute("tint",ts(n,Uint8Array,r+o.c,o.v,3,!0)),l.setIndex(new ke(o.big?new Uint32Array(n.slice(r+o.x,r+o.x+o.i*4)):new Uint16Array(n.slice(r+o.x,r+o.x+o.i*2)),1)),l.computeBoundingSphere(),{name:o.n,geo:l,mat:yf(o,e[o.n]||{},t,i),wet:!!e[o.n]?.wet}});return a.info=s.s,a}var MM=`attribute vec4 tint, kind; varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform float mir, time;
void main(){ vUv = uv; vC = vec4(tint.rgb*tint.rgb,tint.a); vK = kind; ${zm}
${Om} }`,bM=`varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform sampler2D map; uniform float glow, fade; uniform vec3 mood;
${Fm}
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) N = -N; vec3 alb = vC.rgb; float r = clamp(vK.x,.05,1.), mt = vK.y, ao = vC.a; vec3 em = vec3(0.);
  if(vK.w>.5){ vec3 s = texture2D(map,vUv).rgb; alb = s*.5; em = s*vK.z*4.6; } else em = alb*vK.z*12.; em *= glow;
#ifdef FACE
  vec2 q = (vUv-.5)*vec2(2.62,1.98); float bl = FACEV; vec3 teal = vec3(.20,.92,.80);
#endif
  vec3 sp, dif = lights(vP, N, V, r, vec3(.04), sp)+beams(vP, N)*SELF; float nv = max(dot(N,V),0.); vec3 F0 = mix(vec3(.045),alb,mt), F = F0+(max(vec3(1.-r),F0)-F0)*pow(1.-nv,5.);
  vec3 amb = around(N, 7.)*1.15;
  vec3 c = alb*(1.-mt)*(dif*mix(1.,ao,.6)+amb*ao) + around(reflect(-V,N), r*7.5)*F*mix(ao,1.,.25)*REFK + sp*F*mix(ao,1.,.5) + em + mood*alb;
  gl_FragColor = vec4(haze(c, vP), fade);
}`;function ws(n={}){let t={REFK:n.refk??"1.",SELF:n.self??"1."};return new Xe({vertexShader:MM,fragmentShader:bM,defines:t,side:n.two?Mn:_i,transparent:!!n.clear,depthWrite:!n.clear,uniforms:{...ye,map:{value:ai.sign_c||null},glow:{value:1},fade:{value:n.clear??1},mood:{value:new se(0,0,0)}}})}function Bm(n){let[t,e]=Um(n),i={};for(let s in t){let r=t[s],a=new sn,o=ts(n,Int16Array,e+r.p,r.v,3),l=new Float32Array(r.v*3);for(let c=0;c<r.v;c++)for(let h=0;h<3;h++)l[c*3+h]=o.array[c*4+h]/32767*r.k;a.setAttribute("position",new ke(l,3)),a.setAttribute("normal",ts(n,Int8Array,e+r.n,r.v,3,!0)),a.setAttribute("uv",ts(n,Uint16Array,e+r.u,r.v,2,!0)),a.setAttribute("tint",ts(n,Uint8Array,e+r.c,r.v,4,!0)),a.setAttribute("kind",ts(n,Uint8Array,e+r.m,r.v,4,!0)),a.setIndex(new ke(r.big?new Uint32Array(n.slice(e+r.x,e+r.x+r.i*4)):new Uint16Array(n.slice(e+r.x,e+r.x+r.i*2)),1)),a.computeBoundingSphere(),a.computeBoundingBox(),i[s]=a}return i}var ih=(n,t,e={})=>new Nn(Math.max(2,n|0),Math.max(2,t|0),{type:Jn,depthBuffer:!1,...e}),Mf=new Gt(new si(2,2)),km=new zr,SM=new Wr(-1,1,1,-1,0,1);Mf.frustumCulled=!1;km.add(Mf);var wM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }",bf=(n,t)=>new Xe({vertexShader:wM,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1}),sh=bf(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = min(texture2D(t,vUv+o*px).rgb,vec3(40.)); if(first>.5){ float l = max(c.r,max(c.g,c.b)); c *= smoothstep(.55,2.2,l)/(1.+l*.06); } return c; }
void main(){ gl_FragColor = vec4(s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.); }`,{t:{value:null},px:{value:new gt},first:{value:0}}),rh=bf(`varying vec2 vUv; uniform sampler2D t, b; uniform vec2 px; uniform float k; vec3 s(vec2 o){ return texture2D(t,vUv+o*px).rgb; }
void main(){ vec3 c = s(vec2(0.))*4.+(s(vec2(1.,0.))+s(vec2(-1.,0.))+s(vec2(0.,1.))+s(vec2(0.,-1.)))*2.+s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)); gl_FragColor = vec4(texture2D(b,vUv).rgb+c/16.*k,1.); }`,{t:{value:null},b:{value:null},px:{value:new gt},k:{value:.9}}),Cn=bf(`varying vec2 vUv; uniform sampler2D t, b; uniform float expo, glow, time, vig, rush, hurt; uniform vec3 lift, tone; uniform vec2 px;
vec3 aces(vec3 v){ v = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a = v*(v+.0245786)-.000090537, q = v*(.983729*v+.4329510)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/q),0.,1.); }
void main(){ vec2 d = vUv-.5; float e = dot(d,d); vec3 c = texture2D(t,vUv).rgb;
  if(rush>.01){ vec2 s = d*e*rush*.05; c = (c+texture2D(t,vUv-s).rgb+texture2D(t,vUv-s*2.).rgb+texture2D(t,vUv-s*3.).rgb)*.25; }
  c += texture2D(b,vUv).rgb*glow; c = c*tone+lift*.02; c *= expo*(1.-vig*smoothstep(.12,.62,e)); c = mix(c, vec3(dot(c,vec3(.4)))*vec3(1.5,.45,.4), hurt*(.25+e)); c = aces(c); c = mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-.055, step(.0031308,c));
  float g = fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor = vec4(c+g*.018,1.); }`,{t:{value:null},b:{value:null},expo:{value:1},glow:{value:.5},time:ye.time,vig:{value:.8},rush:{value:0},hurt:{value:0},lift:{value:new se(0,0,0)},tone:{value:new se(1,1,1)},px:{value:new gt}}),go,oh,Ss=[],xo=[],po=1,mo=1,Pn={ratio:Math.min(devicePixelRatio||1,es?1.6:1.75),max:Math.min(devicePixelRatio||1,es?1.6:1.75),wet:!0};function jr(){let n=innerWidth,t=innerHeight;Fn.setPixelRatio(Pn.ratio),Fn.setSize(n,t,!1),po=Math.round(n*Pn.ratio),mo=Math.round(t*Pn.ratio),[go,oh,...Ss,...xo].forEach(i=>i?.dispose()),go=ih(po,mo,{depthBuffer:!0,stencilBuffer:!0,samples:4});let e=es?.38:.5;oh=ih(po*e,mo*e,{depthBuffer:!0,generateMipmaps:!0,minFilter:Oi}),Ss=[],xo=[];for(let i=0,s=po/2,r=mo/2;i<6&&Math.min(s,r)>6;i++,s/=2,r/=2)Ss.push(ih(s,r)),xo.push(ih(s,r));ye.res.value.set(po,mo),Ge.aspect=n/t,Ge.updateProjectionMatrix()}var _f=(n,t)=>{Mf.material=n,Fn.setRenderTarget(t),Fn.render(km,SM)},nr=new Set,Ts=new Set;function uh(){if(nr.size&&(!Pn.wet||ye.roomP.value.w))ye.refl.value=null;else if(nr.size){jn.scale.y=-1,ye.mir.value=-1,ye.refl.value=null;let e=[...nr,...Ts].filter(i=>i.visible);e.forEach(i=>i.visible=!1),Fn.setRenderTarget(oh),Fn.render(ah,Ge),e.forEach(i=>i.visible=!0),jn.scale.y=1,ye.mir.value=1,ye.refl.value=oh.texture}Fn.setRenderTarget(go),Fn.render(ah,Ge);let n=go;Ss.forEach((e,i)=>{sh.uniforms.t.value=n.texture,sh.uniforms.px.value.set(1/n.width,1/n.height),sh.uniforms.first.value=i?0:1,_f(sh,e),n=e});let t=Ss[Ss.length-1];for(let e=Ss.length-2;e>=0;e--)rh.uniforms.t.value=t.texture,rh.uniforms.b.value=Ss[e].texture,rh.uniforms.px.value.set(1/t.width,1/t.height),_f(rh,xo[e]),t=xo[e];Cn.uniforms.t.value=go.texture,Cn.uniforms.b.value=t.texture,_f(Cn,null)}var qe=[0,69,186,255],He=[0,117,186],Es=48,Te=10.5,Qr=6.8,As=10,Gm=2.6,Qt={x0:qe[1],x1:qe[2],z0:He[1],z1:He[2]},Vi=(n,t,e=0)=>n>Qt.x0+e&&n<Qt.x1-e&&t>Qt.z0+e&&t<Qt.z1-e,Be=[],mh=(n,t)=>n*He.length+t,Ne=[];for(let n=0;n<qe.length;n++)for(let t=0;t<He.length;t++)Ne.push({x:qe[n],z:He[t],i:n,j:t,out:[]});for(let n=0;n<He.length;n++)for(let t=0;t+1<qe.length;t++)Be.push({ax:"x",c:He[n],a0:qe[t],a1:qe[t+1],n0:mh(t,n),n1:mh(t+1,n),i:t,j:n});for(let n=0;n<qe.length;n++)for(let t=0;t+1<He.length;t++)Be.push({ax:"z",c:qe[n],a0:He[t],a1:He[t+1],n0:mh(n,t),n1:mh(n,t+1),i:n,j:t});Be.forEach((n,t)=>{n.k=t,n.len=n.a1-n.a0,Ne[n.n0].out.push({to:n.n1,seg:n,dir:1}),Ne[n.n1].out.push({to:n.n0,seg:n,dir:-1})});var TM=n=>n.ax==="x"?n.a0===Qt.x0&&(n.c===Qt.z0?1:n.c===Qt.z1?-1:0)||0:n.a0===Qt.z0&&(n.c===Qt.x0?1:n.c===Qt.x1?-1:0)||0,Qe=(n,t,e=0)=>n.ax==="x"?{x:t,z:n.c+e}:{x:n.c+e,z:t},ea=[],AM=0;for(let n of Be){let t=Math.round((n.len-2*Te)/Es),e=TM(n);for(let i=0;i<t;i++){let s=n.a0+Te+i*Es;ea.push({seg:n,kind:(AM++*2+n.i+n.j)%3,open:e,...n.ax==="x"?{x:s,z:n.c,r:-Math.PI/2}:{x:n.c,z:s+Es,r:0}})}}var yo=3,ta=[];Ne.forEach((n,t)=>{let e=[];n.j===0&&e.push(["x",-1]),n.j===He.length-1&&e.push(["x",1]),n.i===0&&e.push(["z",-1]),n.i===qe.length-1&&e.push(["z",1]);for(let[i,s]of e)ta.push({node:t,ax:i,side:s,kind:(t+(i==="x"?1:0))%3,...i==="x"?{x:n.x-Es/2,z:n.z+s*yo,r:-Math.PI/2}:{x:n.x+s*yo,z:n.z+Es/2,r:0}})});var Mo=(n,t,e)=>n.r?{x:n.x-e,z:n.z+t}:{x:n.x+t,z:n.z+e},Sf=n=>Math.abs(n)<3.3?n*(3.3+Gm)/3.3:n+Math.sign(n)*Gm,ir=[];for(let n of ea)for(let t of[-8,-24,-40])for(let e of[-1,1])ir.push({...Mo(n,e*6,t),y:5.7});for(let n of ta)ir.push({...Mo(n,n.side*6,-24),y:5.7});var wf=Ne.map(n=>({x:n.x,z:n.z,y:7.1}));for(let n of wf)ir.push({...n},{x:n.x+.5,z:n.z+.5,y:7.1,twin:1});var bo=[];for(let n of[.26,.5,.74])for(let t of[Qt.z0+22,Qt.z1-22])bo.push({x:Qt.x0+(Qt.x1-Qt.x0)*n,z:t});for(let n of bo)for(let t of[-1,1])ir.push({x:n.x+t*1.1,z:n.z,y:7.3});function Wm(){let n=qe[0]-32,t=He[0]-32,e=Math.ceil((qe.at(-1)+32-n)/4),i=Math.ceil((He.at(-1)+32-t)/4),s=new Float32Array(e*4*i*4);for(let r=0;r<i;r++)for(let a=0;a<e;a++){let o=n+a*4+2,l=t+r*4+2;ir.map(c=>[(c.x-o)**2+(c.z-l)**2,c]).sort((c,h)=>c[0]-h[0]).slice(0,4).forEach(([,c],h)=>s.set([c.x,c.y,c.z,1],(r*e*4+a*4+h)*4))}return{d:s,w:e*4,h:i,ox:n,oz:t}}var fh=5,EM=3.2,Vm=1.15,dh=(Qt.x0+Qt.x1)/2,ph=(Qt.z0+Qt.z1)/2,So=[{x:dh-12,z:ph,r:-Math.PI/2},{x:dh+14,z:ph,r:Math.PI/2},{x:dh-30,z:ph+4,r:0},{x:dh+31,z:ph-3,r:Math.PI}];So.forEach(n=>{n.fx=-Math.sin(n.r),n.fz=-Math.cos(n.r)});function Hi(n,t){if(Vi(n,t,8))for(let s of So){let r=n-s.x,a=t-s.z,o=r*s.fx+a*s.fz,l=r*-s.fz+a*s.fx;if(Math.abs(o)<=fh/2&&Math.abs(l)<=EM/2+.25){let c=(o+fh/2)/fh;return{y:Vm*c**1.35+.03,ramp:s,slope:Vm*1.35*c**.35/fh}}}let e=(s,r)=>Math.min(...r.map(a=>Math.abs(s-a)));return{y:e(n,qe)<Qr||e(t,He)<Qr?0:.15,ramp:null,slope:0}}var ns=[],is=[];function Xm(n){for(let e=0;e+1<qe.length;e++)for(let i=0;i+1<He.length;i++)(qe[e]!==Qt.x0||He[i]!==Qt.z0)&&ns.push([qe[e]+As,qe[e+1]-As,He[i]+As,He[i+1]-As]);for(let e of Be){let i=e.ax==="x"?e.c===He[0]?-1:e.c===He.at(-1)?1:0:e.c===qe[0]?-1:e.c===qe.at(-1)?1:0;if(!i)continue;let s=e.c+i*As,r=e.c+i*24,a=[Math.min(s,r),Math.max(s,r)],o=[e.a0+Te,e.a1-Te];ns.push(e.ax==="x"?[...o,...a]:[...a,...o])}for(let e of ta){let i=Ne[e.node],s=e.ax==="x"?i.z:i.x,r=s+e.side*(As+yo),a=s+e.side*26,o=[Math.min(r,a),Math.max(r,a)],l=e.ax==="x"?i.x:i.z,c=[l-14,l+14];ns.push(e.ax==="x"?[...c,...o]:[...o,...c])}let t=(e,i,s)=>{for(let[r,a,o,l]of i){if(!s(r,a))continue;let c=Mo(e,Sf(r),a),h=e.r?[l,o]:[o,l];is.push([c.x-h[0],c.x+h[0],c.z-h[1],c.z+h[1]])}};for(let e of ea)t(e,n["street"+e.kind],i=>!e.open||Math.sign(i)!==e.open||Math.abs(i)<5.5);for(let e of ta)t(e,n["street"+e.kind],(i,s)=>Math.sign(i)===e.side&&Math.abs(s+24)<10);for(let e of bo)is.push([e.x-.22,e.x+.22,e.z-.22,e.z+.22])}function Hm(n,t){let e=null,i=1e9;for(let s of Be){let r=s.ax==="x"?n:t,a=s.ax==="x"?t:n,o=Math.hypot(a-s.c,Math.max(0,s.a0-r,r-s.a1));o<i&&(i=o,e=s)}return e}function na(n,t){let e=Hm(n.x,n.z),i=Hm(t.x,t.z);if(e===i||Vi(n.x,n.z,8)&&Vi(t.x,t.z,-8))return[];let s=Ne.map(()=>1e9),r=[],a=[0,1].map(h=>h?e.n1:e.n0);for(let h of a)s[h]=Math.hypot(Ne[h].x-n.x,Ne[h].z-n.z);let o=new Set(Ne.keys());for(;o.size;){let h=-1;for(let u of o)(h<0||s[u]<s[h])&&(h=u);o.delete(h);for(let u of Ne[h].out){let f=s[h]+u.seg.len;f<s[u.to]&&(s[u.to]=f,r[u.to]=h)}}let l=[i.n0,i.n1].sort((h,u)=>s[h]+Math.hypot(Ne[h].x-t.x,Ne[h].z-t.z)-s[u]-Math.hypot(Ne[u].x-t.x,Ne[u].z-t.z))[0],c=[];for(let h=l;h!==void 0;h=r[h])c.unshift(Ne[h]);return c.length>0&&Math.hypot(c[0].x-n.x,c[0].z-n.z)<9&&c.shift(),c}var RM=[[[-1,-3.25,"cafe"],[-1,-9.75,"books"],[-1,-18,"bank"],[-1,-26.25,"market"],[-1,-32.75,"phones"],[-1,-42,"arcade"],[1,-2.75,"bakery"],[1,-8.25,"clothes"],[1,-39,"books"]],[[-1,-5.5,"clothes"],[-1,-20.75,"bakery"],[-1,-27,"phones"],[-1,-33,"books"],[1,-3.25,"market"],[1,-9.75,"cafe"],[1,-18.5,"arcade"],[1,-27.5,"bakery"],[1,-34.5,"clothes"],[1,-43,"bank"]],[[-1,-10.5,"clothes"],[-1,-19,"market"],[-1,-27.25,"cafe"],[-1,-33.75,"books"],[-1,-42.5,"arcade"],[1,-6,"bank"],[1,-15,"bakery"],[1,-39,"books"],[1,-45,"market"]]],gh=ea.flatMap(n=>RM[n.kind].filter(t=>t[0]!==n.open).map(([t,e,i])=>{let s=Mo(n,t*9.15,e),r=Mo(n,t*6,e);return{...s,kind:i,h:Math.atan2(-(r.x-s.x),-(r.z-s.z))}})),xh=(n,t,e,i,s=.5)=>{for(let r=0;r<40;r++){let a=t+(r%2?1:-1)*Math.ceil(r/2)*.8,o=Qe(n,a,e),l=n.ax==="x"?i:s,c=n.ax==="x"?s:i;if(!(a<n.a0+Te+i||a>n.a1-Te-i)&&!is.some(h=>o.x+l>h[0]&&o.x-l<h[1]&&o.z+c>h[2]&&o.z-c<h[3])&&!gh.some(h=>Math.hypot(h.x-o.x,h.z-o.z)<i+.8))return{...o,a}}return{...Qe(n,t,e),a:t}};var Tf={road:{c:"road_c",n:"road_n",m:"road_m",wet:1,b:.8,mend:1},pave:{c:"pave_c",n:"pave_n",m:"road_m",wet:.8},paint:{wet:.8,m:"road_m",up:1},brick:{c:"brick_c",n:"brick_n",b:1.2},brickw:{c:"brickw_c",n:"brickw_n",b:1.1},conc:{c:"conc_c",n:"conc_n"},plast:{c:"plast_c",n:"plast_n",b:1.4},metal:{r:.32,g:1.2},fab:{r:.8,two:1,g:1.15},leaf:{r:.5,two:1,g:1.6},glow:{em:1,g:5,two:1},win:{c:"win_c",em:1,g:.95},shop:{c:"shop_c",em:1,g:1.35},sign:{c:"sign_c",em:1,g:2.6}},bi=(n,t=0,e=jn)=>(n.renderOrder=t,e.add(n),n),Af="varying vec2 vUv; varying vec3 vP; uniform float mir; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vP.y *= mir; gl_Position = projectionMatrix*viewMatrix*w; }",Rs=(n,t,e={})=>new Xe({vertexShader:n,fragmentShader:ch+t,transparent:!0,depthWrite:!1,blending:Qa,...e,uniforms:{...ye,...e.uniforms||{}}}),Qn=class{constructor(t){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.tile=t}poly(t,e,i=[1,1,1],s){let r=this.p.length/3;for(let u of t){this.p.push(...u),this.n.push(...e),this.c.push(...i.map(d=>d/1.6));let f=this.tile;this.u.push(...s?s(u):Math.abs(e[1])>.5?[u[0]/f,u[2]/f]:[(u[0]*Math.abs(e[2])+u[2]*Math.abs(e[0]))/f,u[1]/f])}let a=t[0],o=t[1],l=t[2],c=[(o[1]-a[1])*(l[2]-a[2])-(o[2]-a[2])*(l[1]-a[1]),(o[2]-a[2])*(l[0]-a[0])-(o[0]-a[0])*(l[2]-a[2]),(o[0]-a[0])*(l[1]-a[1])-(o[1]-a[1])*(l[0]-a[0])],h=c[0]*e[0]+c[1]*e[1]+c[2]*e[2]>0;for(let u=1;u+1<t.length;u++)h?this.i.push(r,r+u,r+u+1):this.i.push(r,r+u+1,r+u)}flat(t,e,i,s,r,a){this.poly([[t,r,i],[e,r,i],[e,r,s],[t,r,s]],[0,1,0],a)}box(t,e,i,s,r,a,o){this.poly([[t,i,a],[e,i,a],[e,s,a],[t,s,a]],[0,0,1],o),this.poly([[t,i,r],[e,i,r],[e,s,r],[t,s,r]],[0,0,-1],o),this.poly([[t,i,r],[t,i,a],[t,s,a],[t,s,r]],[-1,0,0],o),this.poly([[e,i,r],[e,i,a],[e,s,a],[e,s,r]],[1,0,0],o),this.flat(t,e,r,a,s,o)}mesh(t){let e=new sn,i=(r,a,o)=>e.setAttribute(r,new ke(new Float32Array(a),o));i("position",this.p,3),i("normal",this.n,3),i("uv",this.u,2),i("uvl",new Array(this.p.length/3*2).fill(0),2),i("tint",this.c,3),e.setIndex(this.i),e.computeBoundingSphere();let s=new Gt(e,yf({lo:[0,0],sz:[1,1]},{...Tf[t],lit:1},null));return Tf[t].wet&&nr.add(s),s}},qm=[1.15,.72,.1],wo=[1.05,1.03,.98],To=[];function Ym(n){let t=Wm(),e=new qs(t.d,t.w,t.h,Kn,Un);e.minFilter=e.magFilter=Oe,e.needsUpdate=!0,ye.lampT.value=e,ye.lampO.value.set(t.ox,t.oz);let i=["street0","street1","street2"].map((c,h)=>hh(n[h],ai[c+"_lm"],Tf,12).map(u=>{let f=u.geo.attributes.position.array,d=Float32Array.from(f),v=u.geo.index.array;for(let A=0;A<f.length;A+=3)f[A]=Sf(f[A]);u.geo.computeBoundingSphere();let g={},p=(A,M)=>g[A]||=(()=>{let E=[];for(let x=0;x<v.length;x+=3){let T=[v[x],v[x+1],v[x+2]];M(T.map(D=>d[D*3]),T.map(D=>d[D*3+1]),T.map(D=>d[D*3+2]))&&E.push(...T)}if(!E.length)return null;let _=new sn;for(let x in u.geo.attributes)_.setAttribute(x,u.geo.attributes[x]);return _.setIndex(new ke(new Uint32Array(E),1)),_.boundingSphere=u.geo.boundingSphere,_})();if(u.name==="road"){let A=u.mat.uniforms.uvx.value;A.x=-Qr/6,A.z=Qr/3}let m=["road","pave"].includes(u.name),S=A=>u.name!=="paint"||Math.max(...A.map(Math.abs))>3.5&&Math.min(...A.map(Math.abs))>3.4;return u.get={whole:()=>u.name==="paint"?p("whole",S):u.geo,open:A=>p("open"+A,(M,E)=>{if(!S(M))return!1;if(m)return!0;let _=Math.max(...M.map(x=>x*A));return _<=0?!0:Math.min(...M.map(x=>x*A))<0&&Math.max(...E)>3?!1:u.name!=="leaf"&&u.name!=="glow"?_<5.4||_<7.15&&Math.max(...E)<.3:_<5.6}),close:A=>p("close"+A,(M,E,_)=>{if(u.name==="road"||u.name==="paint")return!1;let x=Math.min(...M.map(D=>D*A)),T=Math.max(...M.map(D=>D*A));return T<4.1&&!(T>3&&Math.max(...E)>5.2&&Math.max(...E)<5.95)||x<2.9?!1:u.name==="pave"?!0:x>=7.15||Math.min(..._)>-34.4&&Math.max(..._)<-13.6})},u})),s=(c,h,u,f)=>{let d=new Re;d.position.set(c.x,0,c.z),d.rotation.y=c.r;for(let v of i[c.kind]){let g=v.get[h](u);if(!g)continue;let p=new Gt(g,v.mat);d.add(p),v.wet&&nr.add(p)}bi(d),To.push({g:d,...f})};for(let c of ea)s(c,c.open?"open":"whole",c.open,{seg:c.seg,a:c.seg.ax==="x"?c.x+Es/2:c.z-Es/2});for(let c of ta)s(c,"close",c.side,{node:c.node});let r={road:new Qn(6),pave:new Qn(12),conc:new Qn(4),paint:new Qn(1)},a=Qr,o=Te,l=Ne.map(()=>null);Ne.forEach((c,h)=>{let u={road:new Qn(6),pave:new Qn(12),conc:new Qn(4),paint:new Qn(1)},{x:f,z:d}=c,v={e:c.i<qe.length-1,w:c.i>0,s:c.j<He.length-1,n:c.j>0};u.road.flat(f-o,f+o,d-o,d+o,0,[1,1,1]);for(let p of[-1,1])for(let m of[-1,1]){let S=o-a-.1,A=a+S,M=[[o,a],[A,a]],E=[];for(let N=0;N<=8;N++){let U=Math.PI/2*N/8;E.push([A-Math.sin(U)*S,A-Math.cos(U)*S])}M.push(...E.slice(1),[a,o],[o,o]);let _=([N,U],I)=>[f+N*p,I,d+U*m];for(let N=1;N+1<M.length;N++)u.pave.poly([_([o,o],.15),_(M[N-1+0],.15),_(M[N],.15)],[0,1,0]);u.pave.poly([_([o,o],.15),_(M.at(-3),.15),_(M.at(-2),.15)],[0,1,0]);let x=M.slice(0,-1);for(let N=0;N+1<x.length;N++){let U=x[N],I=x[N+1],F=I[0]-U[0],G=I[1]-U[1],Z=Math.hypot(F,G)||1,k=G/Z,$=-F/Z;u.conc.poly([_(U,0),_(I,0),_(I,.16),_(U,.16)],[k*p*(k*-1+$*-1>0?1:-1),0,$*m*(k*-1+$*-1>0?1:-1)]);let X=.28,j=[U[0]+Math.max(0,(o-U[0])/(o-a))*X,U[1]+Math.max(0,(o-U[1])/(o-a))*X],ot=[I[0]+Math.max(0,(o-I[0])/(o-a))*X,I[1]+Math.max(0,(o-I[1])/(o-a))*X];u.conc.poly([_(U,.162),_(I,.162),_(ot,.162),_(j,.162)],[0,1,0])}let T=f+p*10.3,D=d+m*10.3,P=19+((h*7+p+m*2)%3+3)%3*1.4;if(!Vi(T,D)){u.conc.box(T-.42,T+.42,0,P,D-.42,D+.42,[.62,.58,.6]);for(let N of[3.5,4.6,8.6,12.6,P])u.conc.box(T-.52,T+.52,N-.12,N+.12,D-.52,D+.52,[.7,.66,.66]);u.conc.box(T-.55,T+.55,0,.9,D-.55,D+.55,[.45,.43,.46])}}for(let[p,m,S]of[["e",1,0],["w",-1,0],["s",0,1],["n",0,-1]]){if(!v[p]){let A=a,M=As+yo-.2,E=m?[f+(m>0?A:-M),f+(m>0?M:-A),d-a-.2,d+a+.2]:[f-a-.2,f+a+.2,d+(S>0?A:-M),d+(S>0?M:-A)];u.pave.flat(...E,.149);let _=m?f+m*a:d+S*a;m?u.conc.box(Math.min(_,_+m*.28),Math.max(_,_+m*.28),0,.16,d-o,d+o):u.conc.box(f-o,f+o,0,.16,Math.min(_,_+S*.28),Math.max(_,_+S*.28));continue}for(let A=-5;A<=5;A++){let M=A*1.16,E=7.5,_=9.9;m?u.paint.flat(Math.min(f+m*E,f+m*_),Math.max(f+m*E,f+m*_),d+M-.3,d+M+.3,.012,wo):u.paint.flat(f+M-.3,f+M+.3,Math.min(d+S*E,d+S*_),Math.max(d+S*E,d+S*_),.012,wo)}}let g=new Re;for(let p in u)u[p].i.length&&g.add(u[p].mesh(p));bi(g),l[h]=g,To.push({g,node:h})});for(let c of Be){let h=new Qn(1),u=c.a0+Te+.6,f=c.a1-Te-.6,d=(g,p,m,S,A)=>c.ax==="x"?h.flat(g,p,c.c+m-S,c.c+m+S,.012,A):h.flat(c.c+m-S,c.c+m+S,g,p,.012,A);for(let g of[-.16,.16])d(u,f,g,.065,qm);for(let g of[-1,1]){let p=g>0?f-.45:u;c.ax==="x"?h.flat(p,p+.45,c.c-g*6.4,c.c-g*.5,.012,wo):h.flat(c.c+g*.5,c.c+g*6.4,p,p+.45,.012,wo)}let v=h.mesh("paint");bi(v),To.push({g:v,seg:c,a:(c.a0+c.a1)/2,line:1})}{let c=new Re,h=new Qn(5),u=new Qn(1),f=Qt,d=10.2,v=12,g=6;for(let M=0;M<v;M++)for(let E=0;E<g;E++){let _=f.x0+d+(f.x1-f.x0-2*d)*M/v,x=f.x0+d+(f.x1-f.x0-2*d)*(M+1)/v,T=f.z0+d+(f.z1-f.z0-2*d)*E/g,D=f.z0+d+(f.z1-f.z0-2*d)*(E+1)/g,P=.55+(M*37+E*91)%17/17*.18;h.flat(_+.03,x-.03,T+.03,D-.03,.15,[P,P,P*1.03])}h.flat(f.x0+d,f.x1-d,f.z0+d,f.z1-d,.142,[.12,.12,.13]);let p=(f.x0+f.x1)/2,m=(f.z0+f.z1)/2,S=(M,E,_,x)=>{for(let D=0;D<56;D++)if(D%2===0){let P=(I,F)=>[p+Math.cos(I)*(M+F),.165,m+Math.sin(I)*(E+F)],N=D/56*6.2832,U=(D+1)/56*6.2832;u.poly([P(N,-_),P(U,-_),P(U,_),P(N,_)],[0,1,0],x)}};S(41,18,.12,wo),S(30,9.5,.12,qm);let A=h.mesh("conc");A.material.defines.WET=1,A.material.uniforms.mmap.value=ai.road_m,A.material.uniforms.wetK.value=.75,nr.add(A),c.add(A,u.mesh("paint")),bi(c),To.push({g:c,yard:1})}CM(),PM(),IM()}function $m(n,t,e=200){if(n<400)for(let o of Be){let l=o.ax==="x"?t:n,c=o.ax==="x"?n:t;if(c>o.a0-8&&c<o.a1+8&&Math.abs(l-o.c)>10.6&&Math.abs(l-o.c)<13){o.ax==="x"?t=o.c+Math.sign(l-o.c)*10.6:n=o.c+Math.sign(l-o.c)*10.6;break}}let i=new Set,s=new Set,r=Vi(n,t,-8.5);for(let o of Be)Math.abs((o.ax==="x"?t:n)-o.c)<10.7&&i.add(o);let a=[...i];for(let o of a)for(let l of[o.n0,o.n1])s.add(l);if(r)for(let o of Be){let l=Qt;(o.ax==="x"?o.a0===l.x0&&(o.c===l.z0||o.c===l.z1):o.a0===l.z0&&(o.c===l.x0||o.c===l.x1))&&(i.add(o),s.add(o.n0),s.add(o.n1))}for(let o of s)for(let l of Ne[o].out)i.add(l.seg);for(let o of To){let l=!0;if(o.yard)l=[...i].some(c=>c.ax==="x"?c.a0===Qt.x0&&c.c>=Qt.z0:c.a0===Qt.z0&&(c.c===Qt.x0||c.c===Qt.x1));else if(o.seg){if(l=i.has(o.seg),l&&!a.includes(o.seg)&&!r){let c=o.seg.ax==="x"?{x:o.a,z:o.seg.c}:{x:o.seg.c,z:o.a};l=Math.hypot(c.x-n,c.z-t)<130}}else{let c=Ne[o.node];l=s.has(o.node)||Math.abs(c.x-n)<11||Math.abs(c.z-t)<11,l&&=Math.hypot(c.x-n,c.z-t)<e}o.g.visible=l}}var sr,ia,Ef;function CM(){sr=bi(new Gt(new Br(260,260,170,64,1,!0),new Xe({side:yn,uniforms:ye,depthWrite:!1,vertexShader:Af,fragmentShader:ch+`varying vec2 vUv; varying vec3 vP; uniform float time; uniform vec3 fogC;
    float tower(vec2 p, float w, float s, out vec2 cell){ float i = floor(p.x/w), h = h1(vec2(i,s)), g = step(.12,h1(vec2(i,s+3.))); cell = vec2(p.x-i*w,p.y); float hh = (18.+h*h*62.)*g; float st = step(.55,h1(vec2(i,s+9.))); hh -= st*step(w*.28,abs(cell.x-w*.5))*hh*.22; return hh; }
    void main(){ vec2 p = vec2(vUv.x*1540.,vP.y); vec3 c = mix(fogC*2.6,vec3(.010,.011,.030),smoothstep(0.,95.,p.y)); float cl = fbm(p*vec2(.018,.035)+vec2(time*.006,0.)); c += vec3(.075,.030,.085)*smoothstep(.35,.8,cl)*smoothstep(110.,12.,p.y);
      for(int k=0;k<3;k++){ float f = float(k), w = 17.-f*3.; vec2 q; float hh = tower(p+vec2(f*37.,0.),w,f*5.+1.,q)*(1.25-f*.22); float in_ = step(p.y,hh)*step(.6,q.x)*step(q.x,w-.6); vec3 b = mix(vec3(.030,.026,.062),vec3(.010,.010,.022),f*.5);
        vec2 g = vec2(1.5,2.2), id = floor(p/g)+f*31., u = fract(p/g); float on = step(.62,h1(id))*step(.22,u.x)*step(u.x,.80)*step(.25,u.y)*step(u.y,.75)*step(p.y,hh-2.5); vec3 wc = mix(vec3(1.,.66,.34),vec3(.55,.72,1.),step(.72,h1(id+5.))); b += wc*on*(.10+.42*h1(id+2.))*(.45+f*.35);
        c = mix(c,b,in_); float rd = length(vec2(q.x-w*.5,p.y-hh-1.2)); c += vec3(1.,.08,.06)*smoothstep(.9,.1,rd)*step(24.,hh)*(.6+.6*sin(time*2.+h1(vec2(floor((p.x+f*37.)/w),f))*20.)); }
      gl_FragColor = vec4(c,1.); }`})),-10),sr.position.y=60,sr.frustumCulled=!1}var vh=(n,t)=>{let e=new Ka,i=new si(1,1);e.index=i.index,e.setAttribute("position",i.attributes.position),e.setAttribute("uv",i.attributes.uv);for(let[s,r]of t)e.setAttribute(s,new Ys(new Float32Array(n*r),r).setUsage(lo));return e.instanceCount=n,e.boundingSphere=new zi(new B,1e5),e};function PM(){let n=es?900:1700,t=vh(n,[["seed",4]]),e=t.attributes.seed.array;for(let i=0;i<e.length;i++)e[i]=Math.random();ia=bi(new Gt(t,Rs(`attribute vec4 seed; varying vec2 vUv; varying float vA; uniform float time, mir; uniform vec3 drift; void main(){ vUv = uv; vec3 b = vec3(26.,12.,26.); vec3 o = vec3(seed.x*b.x, fract(seed.y-time*(1.15+seed.w*.35)), seed.z*b.z); vec3 c = cameraPosition;
      vec3 p = vec3(c.x-13.+mod(o.x-c.x,b.x), o.y*b.y, c.z-13.+mod(o.z-c.z,b.z)); vec3 dir = normalize(vec3(.05,1.,0.)-drift*.022); float L = .34+seed.w*.38; vec3 side = normalize(cross(dir,cameraPosition-p)); p += dir*position.y*L+side*position.x*.011; vA = smoothstep(1.2,3.5,distance(cameraPosition,p))*(.5+.5*seed.w); p.y *= mir; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,"varying vec2 vUv; varying float vA; void main(){ float a = smoothstep(.5,0.,abs(vUv.x-.5))*smoothstep(0.,.3,vUv.y)*smoothstep(1.,.6,vUv.y); gl_FragColor = vec4(vec3(.62,.66,.86)*a*vA*.24,1.); }",{uniforms:{drift:{value:new B}}})),6),ia.frustumCulled=!1,Ts.add(ia)}var Zm="attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*modelMatrix*vec4(at.xyz,1.); v.z += .3; v.xy += position.xy*at.w; gl_Position = projectionMatrix*v; }",Jm="varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); gl_FragColor = vec4(vC.rgb*vC.a*(pow(max(1.-d,0.),3.)*.5+pow(max(1.-d,0.),14.)*1.4),1.); }";function IM(){let n=ir.filter(e=>!e.twin),t=vh(n.length,[["at",4],["co",4]]);n.forEach((e,i)=>{t.attributes.at.array.set([e.x,e.y+.02,e.z,2.5],i*4),t.attributes.co.array.set([1,.68,.38,1],i*4)}),Ef=bi(new Gt(t,Rs(Zm,Jm)),5),Ef.frustumCulled=!1}function Km(n){let t=vh(n,[["at",4],["co",4]]),e=bi(new Gt(t,Rs(Zm,Jm)),6);e.frustumCulled=!1;let i=0;return{begin(){i=0},put(s,r,a,o,l,c,h,u=1){i<n&&(t.attributes.at.array.set([s,r,a,o],i*4),t.attributes.co.array.set([l,c,h,u],i++*4))},end(){t.instanceCount=i,t.attributes.at.needsUpdate=t.attributes.co.needsUpdate=!0}}}function jm(n=420){let t=vh(n,[["at",4],["co",4]]),e=t.attributes.at.array,i=t.attributes.co.array,s=bi(new Gt(t,Rs("attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*modelMatrix*vec4(at.xyz,1.); v.xy += position.xy*at.w*smoothstep(-1.2,-2.6,v.z); gl_Position = projectionMatrix*v; }","varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); float s = vC.a>1.5 ? smoothstep(1.,.8,max(abs(vUv.x),abs(vUv.y)*1.6))*(vC.a-2.) : (pow(max(1.-d,0.),2.)+pow(max(1.-abs(vUv.x)*7.,0.),2.)*max(1.-abs(vUv.y),0.)*.6+pow(max(1.-abs(vUv.y)*7.,0.),2.)*max(1.-abs(vUv.x),0.)*.6)*vC.a; gl_FragColor = vec4(vC.rgb*s,1.); }")),7);s.frustumCulled=!1;let r=Array.from({length:n},()=>({t:0})),a=0;return{spark(o,l,c,h,u,f,d,v,g,p={}){let m=r[a=(a+1)%n];Object.assign(m,{x:o,y:l,z:c,vx:h,vy:u,vz:f,size:d,life:v,t:v,c:g,g:p.g??6,sq:p.sq||0,drag:p.drag||0})},step(o){for(let l=0;l<n;l++){let c=r[l];if(c.t<=0){e[l*4+3]=0;continue}c.t-=o,c.vy-=c.g*o;let h=Math.exp(-c.drag*o);c.vx*=h,c.vy*=h,c.vz*=h,c.x+=c.vx*o,c.y=Math.max(.03,c.y+c.vy*o),c.z+=c.vz*o;let u=Math.max(0,c.t/c.life);e.set([c.x,c.y,c.z,c.size*(c.sq?1:.4+.6*u)],l*4),i.set([...c.c,c.sq?2+Math.min(1,u*3):u],l*4)}t.attributes.at.needsUpdate=t.attributes.co.needsUpdate=!0}}}function Qm(n=90){let t=new $s(new si(1,1).rotateX(-Math.PI/2),new Xe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"varying vec2 vUv; varying float vA; void main(){ vUv = uv*2.-1.; vA = instanceMatrix[1][1]; vec4 p = instanceMatrix*vec4(position,1.); gl_Position = projectionMatrix*viewMatrix*modelMatrix*p; }",fragmentShader:"varying vec2 vUv; varying float vA; void main(){ vec2 q = abs(vUv); float d = length(max(q-.45,0.))/.55; gl_FragColor = vec4(0.,0.,0.,vA*pow(max(1.-d,0.),1.6)); }"}),n);t.frustumCulled=!1,bi(t,1),Ts.add(t);let e=0,i=new Pe;return{begin(){e=0},put(s,r,a,o,l,c,h=0){if(e>=n)return;let u=Math.cos(h),f=Math.sin(h);i.set(u*o,0,f*l,s,0,c,0,r,-f*o,0,u*l,a,0,0,0,1),t.setMatrixAt(e++,i)},end(){t.count=e,t.instanceMatrix.needsUpdate=!0}}}var LM=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle="rgba(12,8,30,.92)",i.beginPath(),i.roundRect(20,20,216,216,52),i.fill(),i.lineWidth=12,i.strokeStyle=t,i.shadowColor=t,i.shadowBlur=16,i.stroke(),i.shadowBlur=0,i.save(),n(i,t),i.restore();let s=new Fa(e);return s.colorSpace=xn,s.anisotropy=4,s},DM={pizza:n=>{n.translate(128,132),n.rotate(.35),n.fillStyle="#e9a13a",n.beginPath(),n.moveTo(0,72),n.lineTo(-62,-46),n.quadraticCurveTo(0,-84,62,-46),n.fill(),n.fillStyle="#ffd873",n.beginPath(),n.moveTo(0,60),n.lineTo(-48,-34),n.quadraticCurveTo(0,-58,48,-34),n.fill(),n.fillStyle="#d8301f";for(let[t,e,i]of[[-18,-22,13],[20,-14,12],[0,18,11]])n.beginPath(),n.arc(t,e,i,0,7),n.fill()},taxi:n=>{n.fillStyle="#ffd23c",n.beginPath(),n.roundRect(56,118,144,50,14),n.fill(),n.beginPath(),n.moveTo(80,120),n.lineTo(98,82),n.lineTo(158,82),n.lineTo(178,120),n.fill(),n.fillStyle="#171230",n.fillRect(101,91,24,27),n.fillRect(131,91,24,27);for(let t of[90,166])n.beginPath(),n.arc(t,170,17,0,7),n.fill();n.fillStyle="#fff",n.fillRect(110,66,36,14);for(let t=0;t<9;t++)t%2&&(n.fillStyle="#171230",n.fillRect(56+t*16,134,16,10))},race:n=>{n.fillStyle="#fff",n.fillRect(72,62,10,136);for(let t=0;t<5;t++)for(let e=0;e<4;e++)n.fillStyle=(t+e)%2?"#171230":"#fff",n.fillRect(82+t*21,66+e*21,21,21)},bank:n=>{n.fillStyle="#eafff4",n.beginPath(),n.moveTo(128,58),n.lineTo(200,100),n.lineTo(56,100),n.fill();for(let t of[70,102,134,166])n.fillRect(t,108,20,58);n.fillRect(56,172,144,18)},garage:n=>{n.translate(128,128),n.rotate(-.75),n.fillStyle="#efe6ff",n.beginPath(),n.roundRect(-12,-30,24,104,12),n.fill(),n.beginPath(),n.arc(0,-44,34,0,7),n.fill(),n.fillStyle="#171230",n.fillRect(-13,-86,26,44)},mail:n=>{n.fillStyle="#eaf4ff",n.beginPath(),n.roundRect(56,78,144,100,12),n.fill(),n.strokeStyle="#2f86ff",n.lineWidth=10,n.lineJoin="round",n.beginPath(),n.moveTo(62,86),n.lineTo(128,138),n.lineTo(194,86),n.stroke()},pup:n=>{n.fillStyle="#fff",n.beginPath(),n.ellipse(128,154,40,32,0,0,7),n.fill();for(let[t,e,i]of[[78,118,17],[108,88,19],[148,88,19],[178,118,17]])n.beginPath(),n.ellipse(t,e,i,i*1.25,(t-128)*.006,0,7),n.fill()},cafe:n=>{n.fillStyle="#fff",n.beginPath(),n.roundRect(66,104,98,78,[6,6,34,34]),n.fill(),n.strokeStyle="#fff",n.lineWidth=12,n.beginPath(),n.arc(166,132,21,-1.4,1.5),n.stroke(),n.lineWidth=8,n.lineCap="round";for(let t of[92,116,140])n.beginPath(),n.moveTo(t,92),n.quadraticCurveTo(t-11,80,t,70),n.quadraticCurveTo(t+9,62,t,54),n.stroke()},books:n=>{for(let[t,e,i,s]of[[62,156,128,"#ff8a7a"],[72,124,116,"#ffe08a"],[58,92,126,"#9ad8ff"]])n.fillStyle=s,n.beginPath(),n.roundRect(t,e,i,28,6),n.fill(),n.fillStyle="rgba(20,12,40,.55)",n.fillRect(t+16,e,9,28)},market:n=>{n.strokeStyle="#fff",n.fillStyle="#fff",n.lineWidth=11,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(52,76),n.lineTo(76,76),n.lineTo(96,152),n.lineTo(178,152),n.stroke(),n.beginPath(),n.moveTo(84,92),n.lineTo(200,92),n.lineTo(184,138),n.lineTo(96,138),n.fill();for(let t of[108,168])n.beginPath(),n.arc(t,180,13,0,7),n.fill()},arcade:n=>{n.fillStyle="#fff",n.beginPath(),n.roundRect(48,92,160,86,42),n.fill(),n.fillStyle="#7a35e8",n.fillRect(78,128,42,14),n.fillRect(92,114,14,42);for(let[t,e]of[[152,146],[176,122]])n.beginPath(),n.arc(t,e,11,0,7),n.fill()},clothes:n=>{n.fillStyle="#fff",n.beginPath();for(let[t,[e,i]]of[[98,66],[48,96],[66,132],[86,122],[86,190],[170,190],[170,122],[190,132],[208,96],[158,66]].entries())t?n.lineTo(e,i):n.moveTo(e,i);n.quadraticCurveTo(128,96,98,66),n.fill()},bakery:n=>{n.fillStyle="#ffc577",n.beginPath(),n.moveTo(54,164),n.quadraticCurveTo(62,76,128,72),n.quadraticCurveTo(194,76,202,164),n.quadraticCurveTo(172,170,160,138),n.quadraticCurveTo(128,118,96,138),n.quadraticCurveTo(84,170,54,164),n.fill(),n.strokeStyle="#a45a18",n.lineWidth=7;for(let[t,e,i,s]of[[108,78,100,128],[148,78,156,128],[78,104,80,142],[178,104,176,142]])n.beginPath(),n.moveTo(t,e),n.lineTo(i,s),n.stroke()},phones:n=>{n.fillStyle="#fff",n.beginPath(),n.roundRect(88,50,80,156,16),n.fill(),n.fillStyle="#1f7bd8",n.fillRect(97,68,62,108),n.fillStyle="#171230",n.beginPath(),n.arc(128,191,7,0,7),n.fill()},exit:n=>{n.fillStyle="#fff",n.fillRect(62,56,70,144),n.fillStyle="#171230",n.beginPath(),n.arc(118,130,7,0,7),n.fill(),n.fillStyle="#fff",n.fillRect(142,118,34,20),n.beginPath(),n.moveTo(172,96),n.lineTo(208,128),n.lineTo(172,160),n.fill()},talk:n=>{n.fillStyle="#fff",n.beginPath(),n.roundRect(52,66,152,96,30),n.fill(),n.beginPath(),n.moveTo(92,156),n.lineTo(88,198),n.lineTo(134,156),n.fill(),n.fillStyle="#171230";for(let t of[96,128,160])n.beginPath(),n.arc(t,114,10,0,7),n.fill()},drop:n=>{n.fillStyle="#fff",n.beginPath(),n.moveTo(128,66),n.lineTo(196,126),n.lineTo(60,126),n.fill(),n.fillRect(78,124,100,62),n.fillStyle="#d8301f",n.fillRect(114,142,28,44)}};function zn(n,t,e,i=4,s=5.2,r=1){let a=new Re,o={value:new B(...t)},l={value:1},c={side:Mn,uniforms:{col:o,pulse:l}},h=new Gt(new Br(i*.8,i*.8,1,36,1,!0),Rs(Af,"varying vec2 vUv; varying vec3 vP; uniform vec3 col; uniform float pulse, time; void main(){ float y = vUv.y, s = .6+.4*sin(vUv.x*75.4+time*1.3); gl_FragColor = vec4(col*pow(1.-y,2.2)*(.30+.22*s)*pulse,1.); }",c));h.scale.y=7*Math.min(1,i/2.6),h.position.y=h.scale.y/2+.05;let u=new Gt(new si(i*2.3,i*2.3).rotateX(-Math.PI/2),Rs(Af,"varying vec2 vUv; varying vec3 vP; uniform vec3 col; uniform float pulse, time; void main(){ vec2 q = (vUv-.5)*2.3; float d = length(q), a = atan(q.y,q.x); float e = smoothstep(.10,.0,abs(d-.90))*(.65+.35*step(0.,sin(a*8.+time*1.6))); float w = fract(d-time*.45); gl_FragColor = vec4(col*(e*1.3+smoothstep(.8,1.,w)*.35*step(d,.86)+.14*step(d,.9))*pulse,1.); }",c));u.position.y=.19;let f=new Gt(new si(2.1*r,2.1*r),new Xe({transparent:!0,uniforms:{...ye,map:{value:LM(DM[n],e)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; vec4 v = viewMatrix*modelMatrix*vec4(0.,0.,0.,1.); float s = clamp(-v.z*.045,1.,2.6); v.xy += position.xy*s*vec2(1.,1.); gl_Position = projectionMatrix*v; }",fragmentShader:"varying vec2 vUv; uniform sampler2D map; void main(){ vec4 t = texture2D(map,vUv); gl_FragColor = vec4(t.rgb*1.5,t.a); }"}));return f.position.y=s,a.add(u,h,f),f.renderOrder=8,h.renderOrder=u.renderOrder=4,Ts.add(u),Ts.add(f),a.traverse(d=>d.frustumCulled=!1),bi(a),a.userData.pulse=l,a.userData.face=f,a.userData.y=s,a.visible=!1,a}function Rf(n){sr.visible=ia.visible=Ef.visible=n}var Gn=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function Ao(n={}){return{x:0,z:0,y:0,h:0,vx:0,vz:0,vy:0,vf:0,vl:0,steer:0,air:!1,airT:0,pitch:0,roll:0,spin:0,bob:0,top:17,acc:13,grip:7.5,r:.92,hl:1.02,...n}}function i0(n,t){if(n.room!==t||Math.hypot(n.x-(n.lx??1e9),n.z-(n.lz??1e9))>5){n.room=t,n.lx=n.x,n.lz=n.z,n.list=[];for(let e of t?[t]:[ns,is])for(let i of e)n.x>i[0]-9&&n.x<i[1]+9&&n.z>i[2]-9&&n.z<i[3]+9&&n.list.push(i)}return n.list}function Cf(n,t,e,i){let s=-Math.sin(n.h),r=-Math.cos(n.h),a=Math.cos(n.h),o=-Math.sin(n.h),l=n.vx*s+n.vz*r,c=n.vx*a+n.vz*o;n.steer=Ve(n.steer,t.steer,1-Math.exp(-(Math.abs(t.steer)>Math.abs(n.steer)?9:13)*e));let h=n.top+(t.boost?n.bike?4.6:8.5:0),u=Math.abs(l);if(n.drift=t.drift&&u>5&&!n.air,n.air)n.h+=n.steer*.6*e;else{t.gas&&(l+=(t.boost?n.bike?13:26:n.acc)*Math.max(-1,1-l/h)*e*(l<0?2.2:1)),t.brake&&(l=l>.3?Math.max(0,l-27*e):Math.max(-6.5,l-9*e)),!t.gas&&!t.brake&&(l*=Math.exp(-.75*e)),l>h&&(l=Ve(l,h,1-Math.exp(-2.5*e))),n.drift&&(l*=Math.exp(-.42*e));let M=3.1*Math.min(u/5.5,1)/(1+u*.05)*Math.sign(l||1)*(n.drift?1.42:1);n.h+=n.steer*M*e,n.yaw=n.steer*M;let E=n.drift?1.9:n.grip,_=c;c*=Math.exp(-E*e),l+=Math.sign(l)*(Math.abs(_)-Math.abs(c))*.35}let f=-Math.sin(n.h),d=-Math.cos(n.h),v=Math.cos(n.h),g=-Math.sin(n.h);if(!n.air){let M=n.vx,E=n.vz}n.vf=l,n.vl=c,n.vx=s*l+a*c,n.vz=r*l+o*c;let p=n.x,m=n.z;n.x+=n.vx*e,n.z+=n.vz*e;for(let M of n.main?i0(n):ns)for(let E of[1,-1]){let _=n.x+f*n.hl*E,x=n.z+d*n.hl*E,T=jt(_,M[0],M[1]),D=jt(x,M[2],M[3]),P=_-T,N=x-D,U=Math.hypot(P,N);if(!(U>=n.r)){if(U<1e-4){let I=[_-M[0],M[1]-_,x-M[2],M[3]-x],F=I.indexOf(Math.min(...I));P=F===0?-1:F===1?1:0,N=F===2?-1:F===3?1:0,U=-I[F]}else P/=U,N/=U;n.y>1&&M[1]-M[0]<3&&M[3]-M[2]<4||t0(n,P,N,n.r-U,E,.28,i)}}let S=Hi(n.x,n.z);if(!n.air){let M=S.y-n.y;if(S.ramp&&M>.5)n.x=p,n.z=m,t0(n,-S.ramp.fx*-1,-S.ramp.fz*-1,0,1,.4,i);else if(S.ramp){let E=S.slope*(f*S.ramp.fx+d*S.ramp.fz);n.vy=Math.max(0,E*n.vf),n.y=Math.max(S.y,n.y-9*e),n.on=E}else M<-.25?(n.air=!0,n.airT=0,n.on=0):(n.y=Ve(n.y,S.y,1-Math.exp(-18*e)),Math.abs(M)>.08&&(n.bob=Math.min(1,Math.abs(n.vf)/14)),n.vy=0,n.on=0)}n.landed=0,n.air&&(n.airT+=e,n.vy-=17*e,n.y+=n.vy*e,n.y<=S.y&&n.vy<0&&(S.y-n.y>.7&&S.ramp?(n.x=p,n.z=m,n.vx*=.3,n.vz*=.3):(n.y=S.y,n.air=!1,n.landed=n.airT,n.bob=1.6,n.vy=0))),n.bob*=Math.exp(-6*e);let A=n.air?jt(n.vy*.035,-.18,.3):n.on?Math.atan(n.on):jt((t.gas?1-l/h:0)*.045-(t.brake&&l>2?.055:0),-.07,.07);n.pitch=Ve(n.pitch,A,1-Math.exp(-(n.on?16:7)*e)),n.roll=Ve(n.roll,n.bike?jt(n.steer*u*.058,-.5,.5):jt(n.steer*u*-.0052-c*.006,-.13,.13),1-Math.exp(-8*e)),n.spin-=l*e/.33}function t0(n,t,e,i,s,r,a){n.x+=t*i,n.z+=e*i;let o=n.vx*t+n.vz*e;if(o<0){n.vx-=t*o*(1+r),n.vz-=e*o*(1+r);let l=-e,c=t,h=n.vx*l+n.vz*c;n.vx-=l*h*.1*Math.min(1,-o/6),n.vz-=c*h*.1*Math.min(1,-o/6);let u=(Math.cos(n.h)*t-Math.sin(n.h)*e)*s;n.h+=-u*Math.min(-o,8)*.012,a?.(-o,t,e)}}var NM=3.9,UM={taxi:{l:2.25,w:.95,v:8.2},van:{l:2.5,w:1.02,v:7.4},bus:{l:4.7,w:1.12,v:6.4}},_h=(n,t,e)=>Qe(n,e,(n.ax==="x"?1:-1)*t*NM),e0=(n,t)=>t>0?[n.a0+Te,n.a1-Te]:[n.a1-Te,n.a0+Te];function s0(n,t){let e=[];return n.map(i=>{let s,r,a,o,l=0;do s=Be[Math.floor(t()*Be.length)],r=t()<.5?1:-1,a=s.a0+Te+4+t()*(s.len-2*Te-8),o=_h(s,r,a);while(l++<60&&e.some(u=>Math.hypot(u.x-o.x,u.z-o.z)<20));e.push(o);let c=UM[i],h={kind:i,...c,seg:s,dir:r,a,turn:null,x:o.x,z:o.z,h:0,sp:c.v*.7,ox:0,oz:0,ux:0,uz:0,tilt:0,wait:0,stun:0,near:9};return h.h=s.ax==="x"?r>0?-Math.PI/2:Math.PI/2:r>0?Math.PI:0,h})}var n0=(n,t)=>{let e=1-t,{p:i,m:s,q:r}=n;return{x:e*e*i.x+2*t*e*s.x+t*t*r.x,z:e*e*i.z+2*t*e*s.z+t*t*r.z}};function Pf(n,t,e,i){for(let s of n){let r=-Math.sin(s.h),a=-Math.cos(s.h),o=s.v*(s.turn?.72:1),l=!1;for(let d of[...n,...t]){if(d===s||!d)continue;let v=d.x-s.x,g=d.z-s.z;if(Math.abs(v)>22||Math.abs(g)>22)continue;let p=v*r+g*a,m=Math.abs(v*a-g*r),S=p-s.l-(d.l||1.9);if(p>0&&m<(d.idle?1.5:1.9)&&S<6){if(!(Math.cos((d.h||0)-s.h)>-.4||t.includes(d))&&m>1.6)continue;o=Math.min(o,Math.max(0,S-1.6)*1.7),S<2.4&&(l=d)}}l?(s.wait+=e,t[0]===l&&s.wait>1.4&&!s.honk&&(s.honk=1,s.toot=1),s.wait>3.4&&l!==t[0]&&(o=s.v*.55)):(s.wait=Math.max(0,s.wait-e*2),s.wait===0&&(s.honk=0)),s.stun>0&&(s.stun-=e,o=0),s.brake=o<s.sp-.6,s.sp+=jt(o-s.sp,-16*e,5*e);let c=s.sp*e,h,u,f;if(s.turn){let d=s.turn;d.u=Math.min(1,d.u+c/d.len);let v=n0(d,d.u),g=n0(d,Math.min(1.02,d.u+.02));h=v.x,u=v.z,f=Math.atan2(-(g.x-v.x),-(g.z-v.z)),d.u>=1&&(s.seg=d.o.seg,s.dir=d.o.dir,s.a=d.b,s.turn=null)}else{s.a+=c*s.dir;let d=e0(s.seg,s.dir)[1];if((d-s.a)*s.dir<=0){let g=s.dir>0?s.seg.n1:s.seg.n0,p=Ne[g].out.filter(_=>_.seg!==s.seg),m=p[Math.floor(i()*p.length)],S=_h(s.seg,s.dir,d),A=e0(m.seg,m.dir)[0],M=_h(m.seg,m.dir,A),E=s.seg.ax===m.seg.ax?{x:(S.x+M.x)/2,z:(S.z+M.z)/2}:s.seg.ax==="x"?{x:M.x,z:S.z}:{x:S.x,z:M.z};s.turn={p:S,q:M,m:E,o:m,b:A,u:0,len:Math.hypot(S.x-E.x,S.z-E.z)*.8+Math.hypot(M.x-E.x,M.z-E.z)*.8+1}}let v=_h(s.seg,s.dir,s.a);h=v.x,u=v.z,f=s.seg.ax==="x"?s.dir>0?-Math.PI/2:Math.PI/2:s.dir>0?Math.PI:0}s.h+=Gn(f-s.h)*(1-Math.exp(-14*e)),s.ux*=Math.exp(-4*e),s.uz*=Math.exp(-4*e),s.ox+=s.ux*e,s.oz+=s.uz*e,s.stun<=0&&(s.ox*=Math.exp(-1.5*e),s.oz*=Math.exp(-1.5*e)),s.x=h+s.ox,s.z=u+s.oz,s.tilt*=Math.exp(-4*e)}}function Eo(n,t,e,i){let s=n.r+t.w;if(Math.abs(t.x-n.x)>9||Math.abs(t.z-n.z)>9||n.y>1.5)return;let r=-Math.sin(t.h),a=-Math.cos(t.h),o=t.l>3?4:3,l=-Math.sin(n.h)*n.hl,c=-Math.cos(n.h)*n.hl,h=99;for(let u=0;u<o;u++){let f=(u/(o-1)*2-1)*(t.l-t.w*.9),d=t.x+r*f,v=t.z+a*f;for(let g of[1,-1]){let p=n.x+l*g-d,m=n.z+c*g-v,S=Math.hypot(p,m)||.01;if(h=Math.min(h,S-s),S>=s)continue;let A=p/S,M=m/S,E=n.vx-(t.vx??r*t.sp),_=n.vz-(t.vz??a*t.sp),x=E*A+_*M;if(n.x+=A*(s-S),n.z+=M*(s-S),x<0){let T=t.kind==="bus"?.15:.42;n.vx-=A*x*(1.25-T*.3),n.vz-=M*x*(1.25-T*.3),t.vx!==void 0?(t.vx+=A*x*T*1.5,t.vz+=M*x*T*1.5):(t.ux+=A*x*T,t.uz+=M*x*T,x<-2.5&&(t.stun=1.2,t.toot=1)),t.tilt=jt(x*.02,-.12,0)*Math.sign(A*a-M*r||1);let D=(Math.cos(n.h)*A-Math.sin(n.h)*M)*g;n.h-=D*Math.min(-x,8)*.015,i?.(-x,A,M,t)}}}return h}function r0(n,t,e,i,s){n.think=(n.think||0)-e,n.think<=0&&(n.think=.35,n.path=na(n,t));let r=Math.hypot(t.x-n.x,t.z-n.z),a=n.path?.[0];a&&Math.hypot(a.x-n.x,a.z-n.z)<9&&(n.path.shift(),a=n.path[0]);let o=a||{x:t.x+t.vx*.25,z:t.z+t.vz*.25},l=o.x-n.x,c=o.z-n.z;if(a){let f=Math.hypot(l,c)||1;l+=-c/f*2.6,c+=(o.x-n.x)/f*2.6}let h=Gn(Math.atan2(-l,-c)-n.h),u=Math.abs(h)>.7&&n.vf>8;return n.back=Math.max(0,(n.back||0)-e),Math.abs(n.vf)<.8&&r>5?n.stuck=(n.stuck||0)+e:n.stuck=0,n.stuck>.8&&(n.back=.9,n.stuck=0),n.top=i+(r>45?2:r<12?-2.2:0),Cf(n,n.back?{gas:0,brake:1,steer:jt(-h*2,-1,1)}:{gas:r>4.2&&!u,brake:u,steer:jt(h*2.2,-1,1),drift:Math.abs(h)>.6},e,s),r}function If(n,t,e,i,s){let r=Math.min(1,Math.hypot(t.x,t.z)),a=n.top*r,o=1-Math.exp(-(n.air?2.5:11)*e),l=r?t.x/Math.hypot(t.x,t.z)*a:0,c=r?t.z/Math.hypot(t.x,t.z)*a:0;n.down>0?(n.down-=e,n.vx*=Math.exp(-3*e),n.vz*=Math.exp(-3*e)):(n.vx=Ve(n.vx,l,o),n.vz=Ve(n.vz,c,o)),r>.1&&!(n.down>0)&&(n.h+=Gn(Math.atan2(-t.x,-t.z)-n.h)*(1-Math.exp(-13*e))),t.jump&&!n.air&&!(n.down>0)?(n.air=!0,n.airT=0,n.vy=7.2,n.hopped=1):n.hopped=0;let h=n.x,u=n.z;n.x+=n.vx*e,n.z+=n.vz*e;for(let d of i0(n,i)){let v=jt(n.x,d[0],d[1]),g=jt(n.z,d[2],d[3]),p=n.x-v,m=n.z-g,S=Math.hypot(p,m);if(S>=n.r)continue;if(S<1e-4){let M=[n.x-d[0],d[1]-n.x,n.z-d[2],d[3]-n.z],E=M.indexOf(Math.min(...M));p=E===0?-1:E===1?1:0,m=E===2?-1:E===3?1:0,S=-M[E]}else p/=S,m/=S;n.x+=p*(n.r-S),n.z+=m*(n.r-S);let A=n.vx*p+n.vz*m;A<0&&(n.vx-=p*A,n.vz-=m*A)}let f=i?{y:s}:Hi(n.x,n.z);f.y-n.y>.5&&(n.x=h,n.z=u,n.vx=n.vz=0,f=Hi(n.x,n.z)),n.landed=0,!n.air&&f.y-n.y<-.3&&(n.air=!0,n.airT=0,n.vy=0),n.air?(n.airT+=e,n.vy-=17*e,n.y+=n.vy*e,n.y<=f.y&&n.vy<0&&(n.y=f.y,n.air=!1,n.landed=n.airT,n.vy=0)):n.y=Ve(n.y,f.y,1-Math.exp(-20*e)),n.vf=Math.hypot(n.vx,n.vz),n.vl=0,n.steer=0}var Xf={};ig(Xf,{GOODS:()=>as,MENU:()=>Do,POOL:()=>li,SHOP:()=>Ye,SUITS:()=>ra,WEAR:()=>h0,bubble:()=>Hf,buildLife:()=>Of,cap:()=>Po,card:()=>Eh,closest:()=>No,cost:()=>f0,daily:()=>Uo,enter:()=>Bf,folk:()=>HM,hitLight:()=>Ch,leave:()=>ar,light:()=>jM,lightStep:()=>p0,link:()=>Nf,load:()=>Io,near:()=>Lo,nearDoors:()=>Ah,open:()=>Rh,preload:()=>zf,price:()=>Uf,roomFor:()=>Ff,roomOffer:()=>kf,roomPlace:()=>Vf,roomStep:()=>Gf,serve:()=>wh,serveKey:()=>Wf,today:()=>m0,track:()=>Ai});var Vn,zt,yh,oi,Ti,Co,ss=!0,hn=null,pn=0,Mh=0,FM,zM=n=>440*2**((n-69)/12),Ct={get on(){return ss},start(){if(zt){zt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;zt=new n,yh=zt.createDynamicsCompressor();let t=zt.createGain();t.gain.value=.8,yh.connect(t).connect(zt.destination),oi=zt.createGain(),oi.gain.value=ss?.34:0,Ti=zt.createGain(),Ti.gain.value=ss?.7:0,oi.connect(yh),Ti.connect(yh),Co=zt.createBuffer(1,zt.sampleRate*2,zt.sampleRate);let e=Co.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;FM=setInterval(GM,60)},toggle(){return ss=!ss,zt&&(oi.gain.setTargetAtTime(ss?.34:0,zt.currentTime,.05),Ti.gain.setTargetAtTime(ss?.7:0,zt.currentTime,.05)),ss},sleep(n){zt&&(n?zt.suspend():zt.resume())},play(n){hn=kM[n],Mh=0,zt&&(pn=zt.currentTime+.1),OM(n)},stop(){hn=null},duck(n){zt&&ss&&oi.gain.setTargetAtTime(n?.12:.34,zt.currentTime,.15)},coin(n){let t=79+[0,2,4,7,9,12,14,16][Math.min(n,7)];Si(t,.09,"square",.1),Si(t+5,.22,"triangle",.22,.055)},jump(){rs(260,620,.2,"triangle",.28),wi(.12,1800,.07)},hover(){wi(.32,900,.22),rs(180,330,.3,"sawtooth",.05)},slide(){wi(.45,1300,.24,400)},land(){rs(130,60,.12,"sine",.5)},lane(){wi(.1,2400,.09)},yip(n=1){rs(620,980,.07,"triangle",.3*n),setTimeout(()=>rs(560,900,.08,"triangle",.26*n),130)},step(n){rs(n?150:170,80,.05,"sine",.11),wi(.035,3800,.035)},bump(n){rs(150,45,.22,"sine",.3+n*.5),wi(.16+n*.2,900,.2+n*.5,220)},beep(n){Si(n?84:72,n?.5:.16,"square",.12)},bad(){[64,60,55].forEach((n,t)=>Si(n,.3,"sawtooth",.1,t*.14))},cash(){[76,81,88].forEach((n,t)=>Si(n,.28,"triangle",.26,t*.07)),wi(.18,6e3,.12)},motor(n,t,e,i){if(!zt)return;let s=zt.currentTime;if(!Vn){Vn={};let o=Vn.g=zt.createGain(),l=Vn.f=zt.createBiquadFilter();l.type="lowpass",l.Q.value=2,o.gain.value=0,Vn.o=[1,1.005,.5].map((g,p)=>{let m=zt.createOscillator();return m.type=p===2?"square":"sawtooth",m.connect(l),m.start(),[m,g]}),l.connect(o).connect(Ti);let c=zt.createBufferSource(),h=zt.createBiquadFilter(),u=Vn.h=zt.createGain();c.buffer=Co,c.loop=!0,h.type="bandpass",h.frequency.value=1500,h.Q.value=3,u.gain.value=0,c.connect(h).connect(u).connect(Ti),c.start();let f=Vn.s=zt.createOscillator(),d=Vn.sg=zt.createGain(),v=zt.createBiquadFilter();f.type="square",v.type="lowpass",v.frequency.value=1400,d.gain.value=0,f.connect(v).connect(d).connect(Ti),f.start()}let r=n<1?0:n%6.5/6.5,a=46+Math.min(n,30)*1.5+r*34;for(let[o,l]of Vn.o)o.frequency.setTargetAtTime(a*l,s,.05);Vn.f.frequency.setTargetAtTime(260+Math.max(0,t)*520+n*22,s,.08),Vn.g.gain.setTargetAtTime(t<0?0:.055+t*.045,s,.08),Vn.h.gain.setTargetAtTime(e*.3,s,.05),Vn.s.frequency.setTargetAtTime(Math.floor(s*2.2)%2?620:830,s,.02),Vn.sg.gain.setTargetAtTime(i*.055,s,.1)},crash(){rs(190,38,.55,"sawtooth",.3),wi(.6,700,.75,160),rs(90,30,.7,"sine",.8)},save(){[67,71,74,79].forEach((n,t)=>Si(n,.25,"triangle",.24,t*.05)),wi(.25,1e3,.3)},power(){[72,76,79,84,88].forEach((n,t)=>Si(n,.22,"square",.09,t*.055))},win(){[[0,72],[.12,76],[.24,79],[.36,84],[.6,79],[.72,84],[.84,88]].forEach(([n,t])=>{Si(t,.5,"triangle",.3,n),Si(t-12,.5,"sawtooth",.05,n)})},horn(){[55,59].forEach(n=>Si(n,.35,"sawtooth",.09))},click(){Si(84,.06,"triangle",.15)}};function bh(n,t,e,i,s){n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(8e-4,t+e+s)}function Si(n,t,e,i,s=0,r=Ti,a){if(!zt)return;let o=zt.currentTime+s;Ro(n,o,t,e,i,r,a)}function Ro(n,t,e,i,s,r,a){let o=zt.createOscillator(),l=zt.createGain();o.type=i,o.frequency.value=zM(n),bh(l,t,.006,s,e);let c=l;if(a){let h=zt.createBiquadFilter();h.type="lowpass",h.Q.value=4,h.frequency.setValueAtTime(a*2.4,t),h.frequency.exponentialRampToValueAtTime(a,t+e),l.connect(h),c=h}o.connect(l),c.connect(r),o.start(t),o.stop(t+e+.1)}function rs(n,t,e,i,s){if(!zt)return;let r=zt.currentTime,a=zt.createOscillator(),o=zt.createGain();a.type=i,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(t,r+e),bh(o,r,.006,s,e),a.connect(o).connect(Ti),a.start(r),a.stop(r+e+.1)}function wi(n,t,e,i,s=zt?.currentTime,r=Ti,a="bandpass"){if(!zt)return;let o=zt.createBufferSource(),l=zt.createBiquadFilter(),c=zt.createGain();o.buffer=Co,o.loop=!0,l.type=a,l.frequency.setValueAtTime(t,s),i&&l.frequency.exponentialRampToValueAtTime(i,s+n),bh(c,s,.008,e,n),o.connect(l).connect(c).connect(r),o.start(s,Math.random()),o.stop(s+n+.1)}var a0;function OM(n){if(!zt)return;a0?.stop();let t=a0=zt.createBufferSource(),e=zt.createBiquadFilter(),i=zt.createGain();t.buffer=Co,t.loop=!0,e.type="lowpass",e.frequency.value=5200,i.gain.value=.035,t.connect(e).connect(i).connect(Ti),t.start()}var Lf=[0,7,12,15,19,15,12,7],BM=[0,7,12,16,19,16,12,7],kM={city:{bpm:116,roots:[45,41,48,43],arp:Lf,arp2:BM,min:[0],drums:!0,lead:"sawtooth",cut:1500},chase:{bpm:138,roots:[45,44,41,40],arp:Lf,arp2:Lf,min:[0,1,2,3],drums:!0,lead:"sawtooth",cut:1900}};function GM(){if(!hn||!zt||zt.state!=="running"){zt&&(pn=Math.max(pn,zt.currentTime+.05));return}let n=60/hn.bpm/4;for(pn<zt.currentTime&&(pn=zt.currentTime+.02);pn<zt.currentTime+.2;){let t=Mh>>4,e=Mh&15,i=hn.roots[(t>>1)%4],s=hn.min.includes((t>>1)%4),r=s?hn.arp:hn.arp2;if((e%2===0||e%8===3)&&Ro(i-12+(e===14?12:0),pn,n*1.7,"sawtooth",hn.soft?.16:.26,oi,hn.soft?260:340),(t>1||hn.soft)&&Ro(i+12+r[e%8],pn,n*2.2,hn.lead,hn.soft?.13:.06,oi,hn.cut),e===0&&[0,r[3],7,12].forEach(a=>Ro(i+12+a,pn,n*15,"triangle",.055,oi,1200)),t>3&&[0,3,6,10,12].includes(e)&&Ro(i+24+[12,10,7,12,14][[0,3,6,10,12].indexOf(e)]-(t>>2&1?5:0),pn,n*3,"square",hn.soft?.02:.035,oi,1900),hn.drums&&t>0){if(e%8===0||e===10&&!hn.soft){let a=zt.createOscillator(),o=zt.createGain();a.frequency.setValueAtTime(140,pn),a.frequency.exponentialRampToValueAtTime(44,pn+.12),bh(o,pn,.003,hn.soft?.4:.75,.2),a.connect(o).connect(oi),a.start(pn),a.stop(pn+.3)}(e===4||e===12)&&wi(.13,1700,hn.soft?.1:.3,900,pn,oi),e%2===0&&wi(.03,8e3,e%4===2?.12:.05,0,pn,oi,"highpass")}pn+=n,Mh++}}var un=n=>"\u20AC"+Math.round(n).toLocaleString("en"),l0=Math.random,Df=n=>n[Math.floor(l0()*n.length)],Ye={cafe:{n:"Coffee shop",c:"#ffb066",rgb:[1.5,.75,.25],at:[1.9,3.42],talk:[1.2,2.1],suit:[.55,.16,.05],wear:["a_apron"],hi:"We are short of hands today. Can you serve coffee?",biz:340,rate:21,buys:"beans"},bakery:{n:"Bakery",c:"#ffc577",rgb:[1.5,.9,.35],at:[0,2.5],talk:[0,1.05],suit:[.8,.42,.1],wear:["a_apron","a_moust"],hi:"We bake all day, so we always need flour.",biz:260,rate:16,buys:"flour"},market:{n:"Mini market",c:"#7dff9a",rgb:[.3,1.4,.5],at:[2.6,2.15],talk:[2.6,.85],suit:[.03,.55,.2],wear:["a_cap"],hi:"Buy here, sell to the other shops for more. That is how trade works.",biz:550,rate:34},books:{n:"Book shop",c:"#9ad8ff",rgb:[.35,.9,1.5],at:[0,2.25],talk:[0,.7],suit:[.08,.22,.6],wear:["a_glasses"],hi:"I buy comics. And some of my books can make you money.",biz:200,rate:12,buys:"comics"},phones:{n:"Phone shop",c:"#5ab8ff",rgb:[.2,.7,1.6],at:[0,2.75],talk:[0,1.1],suit:[.04,.1,.35],wear:["a_phones"],hi:"A phone saves you many trips to the bank.",biz:700,rate:43,buys:"pods"},clothes:{n:"Clothes shop",c:"#ff9ad0",rgb:[1.5,.4,1],at:[-.55,3.2],talk:[-.55,2.1],suit:[.9,.1,.35],wear:["a_bow"],hi:"New look, new luck. What would you like to try on?",biz:420,rate:26},arcade:{n:"Arcade",c:"#c08bff",rgb:[.8,.35,1.7],at:[2.9,1.1],talk:[-.2,2.1],suit:[.3,.06,.7],wear:["a_beanie"],hi:"Stop the light in the middle and win money. One go every two minutes.",biz:900,rate:55},bank:{n:"Bank",c:"#4dffa0",rgb:[.2,1.3,.45],at:[.2,3.5],talk:[.2,2.2],suit:[.05,.07,.14],wear:["a_tie"],hi:""}},c0=["cafe","books","market","arcade","bank","clothes","bakery","phones"],as={flour:{n:"Bag of flour",cost:8,sell:15,to:"bakery"},beans:{n:"Coffee beans",cost:12,sell:22,to:"cafe"},comics:{n:"Comic books",cost:15,sell:27,to:"books"},pods:{n:"Headphones",cost:30,sell:50,to:"phones"}},ra=[["Purple",null,0],["Cherry",[.75,.03,.05],30],["Mint",[.03,.6,.42],30],["Ocean",[.04,.28,.95],30],["Sunset",[1,.3,.03],40],["Pink",[.95,.16,.42],40],["Night",[.03,.035,.06],60],["Gold",[1,.56,.06],-1]],h0=[["a_cap","Cap",40,"head"],["a_beanie","Woolly hat",40,"head"],["a_phones","Headphones",70,"head"],["a_sleep","Sleepy hat",35,"head"],["a_grad","Graduate hat",90,"head"],["a_glasses","Glasses",35,"face"],["a_moust","Moustache",30,"face"],["a_bow","Bow",25,"top"],["a_tie","Tie",25,"neck"],["a_scarf","Scarf",45,"neck"],["a_pack","Backpack",60,"back","Carry 8 goods instead of 4"]],VM={m:{r:.62},gl:{r:.16},me:{r:.28,mt:1,g:1.5},fl:{r:.3},e:{em:1,g:2.6},n:{em:1,g:1.5}},In=700,Hn=.15,bt,Nf=n=>{bt=n},je=()=>bt.G$,Po=()=>je().have.includes("a_pack")?8:4,Io=()=>Object.values(je().bag).reduce((n,t)=>n+t,0),u0=(n,t)=>{let e=Math.sin((t+1)*12.9898+n*78.233)*43758.5453;return e-Math.floor(e)},f0=n=>{let t=Object.keys(as).indexOf(n);return Math.round(as[n].cost*(.8+.4*u0(t,Math.floor(je().time/120))))},Uf=n=>{let t=Object.keys(as).indexOf(n),e=Math.floor(je().time/120),i=je().sold[n];return Math.max(3,Math.round(as[n].sell*(.82+.45*u0(t+5,e))*(je().books.includes("trade")?1.15:1)*Math.pow(.95,i&&i[0]===e?i[1]:0)))},o0={},HM=[],mn,os=[],WM,XM;async function Ff(n){return o0[n]||=(async()=>{let t="shop_"+n,[e]=await Promise.all([_o(t),vo(t+"_lm")]),i=400+c0.indexOf(n)*40,s=new Re,r=hh(e,ai[t+"_lm"],VM,4),a={kind:n,g:s,x:In,z:i,front:[]},o=r.info;a.tone=o.tone,a.solid=o.solid.map(([l,c,h,u])=>[In+l,In+c,i-u,i-h]).concat([[In-5,In-3.6,i-6,i+4],[In+3.6,In+5,i-6,i+4],[In-5,In+5,i-6,i-4.2],[In-5,In-.66,i+2.4,i+4],[In+.66,In+5,i+2.4,i+4],[In-1,In+1,i+3.1,i+5]]);for(let l of r){let c=l.geo.attributes.position.array,h=l.geo.index.array,u=[],f=[];for(let d=0;d<h.length;d+=3)(Math.min(c[h[d]*3+2],c[h[d+1]*3+2],c[h[d+2]*3+2])>2.3?f:u).push(h[d],h[d+1],h[d+2]);for(let[d,v]of[[u,0],[f,1]])if(d.length){let g=v?l.geo.clone():l.geo;g.setIndex(d);let p=new Gt(g,l.mat);p.frustumCulled=!1,s.add(p),v&&a.front.push(p)}}{let l=r.find(u=>u.name==="fl"),c={...l.mat.uniforms,gain:{value:.55}},h=a.step=new Gt(l.geo,new Xe({vertexShader:l.mat.vertexShader,fragmentShader:l.mat.fragmentShader,defines:{...l.mat.defines},uniforms:c}));h.scale.z=-1,h.position.z=4.8,h.frustumCulled=!1,s.add(h)}return s.position.set(In,Hn,i),s.visible=!1,jn.add(s),a})().catch(t=>{throw delete o0[n],t})}async function zf(){for(let n of c0)try{await Ff(n)}catch{}}function Of(n,t){mn=n(),mn.R.visible=!1,os=[0,1,2].map(e=>{let i=n([[1,.3,.03],[.03,.5,.65],[.75,.08,.4]][e]);return i.R.visible=!1,{r:i,x:0,z:0,h:0}});for(let e in Ye){let i=Ye[e];t["d_"+e]=zn(e,i.rgb,i.c,1.05,2.75,.52)}WM=t.exit=zn("exit",[.3,1.4,.6],"#4dffa0",.7,2.3,.36),XM=t.talk=zn("talk",[1.5,1.05,.3],"#ffd54d",.62,2.05,.34)}var aa=(n,[t,e])=>({x:n.x+t,z:n.z-e}),Lo={door:null};function Ah(n){let t=null,e=1e9,i={};for(let s of gh){let r=Math.hypot(s.x-n.x,s.z-n.z);r<e&&(e=r,t=s),r<42&&!(i[s.kind]?.q<r)&&(i[s.kind]={...s,q:r})}return Lo.door=e<1.9?t:null,Lo.by=i,i}var No=(n,t)=>{let e=null,i=1e9;for(let s of gh)if(s.kind===n){let r=Math.hypot(s.x-t.x,s.z-t.z);r<i&&(i=r,e=s)}return e};async function Bf(n){let t=bt.S;if(t.busy)return;t.busy=1,at("fade").classList.add("on");let e;try{[e]=await Promise.all([Ff(n.kind),new Promise(a=>setTimeout(a,bt.quick?0:220))])}catch{t.busy=0,at("fade").classList.remove("on"),bt.say("This shop did not open. Check your connection and try again.");return}let i=bt.foot;t.back=n,t.room=e,e.g.visible=!0,Object.assign(i,{x:e.x,z:e.z+.75,y:Hn,h:0,vx:0,vz:0,air:!1,down:0}),Rf(!1),ye.roomP.value.set(e.x,Hn,e.z,1),ye.lampC.value.setRGB(...e.tone.map(a=>a*.2)),Cn.uniforms.expo.value={cafe:2.5,books:2.2,arcade:1.9,bakery:1.8}[e.kind]||1.55,Cn.uniforms.glow.value=.36,t.camSnap=1,t.greeted=0;let s=Ye[e.kind];mn.R.visible=!0,bt.dressUp(mn,s.suit,s.wear);let r=aa(e,s.at);mn.R.position.set(r.x,Hn,r.z),mn.R.rotation.y=Math.PI,os.forEach((a,o)=>{a.on=0,a.r.R.visible=!1,e.kind==="clothes"?(a.on="model",Object.assign(a,{x:e.x-2.9+o*.9,z:e.z-1,h:Math.PI+.5-o*.1,y:Hn+.07}),bt.dressUp(a.r,ra[[3,6,1][o]][1],[["a_scarf","a_glasses"],["a_phones"],["a_cap","a_pack"]][o])):(bt.dressUp(a.r,[[1,.3,.03],[.03,.5,.65],[.75,.08,.4]][o],[]),o<2&&e.kind!=="cafe"&&(a.on="look",Object.assign(a,{...Df([[{x:e.x-1.6,z:e.z-.3,h:.4}],[{x:e.x-1.2,z:e.z+.3,h:-.6}]])[0],y:Hn}),o&&(a.x=e.x+2.6,a.z=e.z+.7,a.h=2.4)))}),t.chase&&bt.hide(),bt.track("visit",1,e.kind),Ct.click(),bt.say(je().biz[e.kind]!==void 0?`Your own ${s.n.toLowerCase()}. Everything here belongs to you!`:`${s.n}. Walk up to the yellow light to talk.`,2600),setTimeout(()=>{at("fade").classList.remove("on"),t.busy=0},bt.quick?0:120),bt.quick&&(t.busy=0)}function ar(){let n=bt.S,t=n.room,e=n.back,i=bt.foot;if(t){t.g.visible=!1,n.room=null,mn.R.visible=!1;for(let s of os)s.r.R.visible=!1,s.on=0;bt.M$.exit.visible=bt.M$.talk.visible=!1,Object.assign(i,{x:e.x+Math.sin(e.h)*-.9,z:e.z+Math.cos(e.h)*-.9,y:Hn,h:e.h,vx:0,vz:0,air:!1}),Rf(!0),ye.roomP.value.w=0,ye.lampC.value.setRGB(1,.7,.42),Cn.uniforms.expo.value=1.75,Cn.uniforms.glow.value=.6,n.camSnap=1,n.leftT=n.t,Ct.click(),bt.keep()}}var kf=()=>{let n=bt.S.room,t=bt.foot,e=aa(n,Ye[n.kind].talk);return Math.hypot(e.x-t.x,e.z-t.z)<1?["Talk",Rh]:t.z>n.z+1.35?["Go outside",ar]:null};function Gf(n){let t=bt.S,e=bt.foot,i=t.room;if(t.shift)return JM(n);let s=aa(i,Ye[i.kind].talk),r=Math.hypot(s.x-e.x,s.z-e.z);if(r>1.5)t.greeted=0;else if(r<.62&&!t.greeted){t.greeted=1,Rh();return}e.z>i.z+2.45&&ar()}function Vf(n,t,e){let i=bt.S,s=i.room;if(!s)return;let r=bt.foot,a=Ye[s.kind],o=aa(s,a.talk),l=i.shift?{x:1e4,z:0}:r;if(i.shift)mn.R.visible=!1;else{mn.R.visible=!0;let u=Math.atan2(-(l.x-mn.R.position.x),-(l.z-mn.R.position.z)),f=Math.hypot(l.x-mn.R.position.x,l.z-mn.R.position.z)<3.4;mn.R.rotation.y=Ve(mn.R.rotation.y,f?(u+6.283)%6.283:Math.PI,1-Math.exp(-6*n)),mn.update({mode:f?"wave":"idle",speed:0,dx:0},n,t),e.put(mn.R.position.x,Hn+.015,mn.R.position.z,.8,.8,.5)}for(let u of os)u.r.R.visible=!!u.on,u.on&&(u.r.R.position.set(u.x,u.y??Hn,u.z),u.r.R.rotation.y=u.h,u.r.update({mode:u.mode||"idle",speed:u.mode==="run"?-2.4:0,dx:0},n,t+u.x),e.put(u.x,(u.y??Hn)+.015,u.z,.8,.8,.5));let c=bt.M$,h=!i.shift&&i.mode==="play";c.talk.visible=h,c.exit.visible=h,c.talk.position.set(o.x,Hn-.1,o.z),c.exit.position.set(s.x,Hn-.1,s.z+1.85);for(let u of[c.talk,c.exit])u.userData.pulse.value=.75,u.userData.face.position.y=u.userData.y+Math.sin(t*2.2)*.05;c.exit.children[1].visible=!1,c.exit.userData.face.visible=Math.hypot(r.x-s.x,r.z-s.z-1.85)>1.5&&r.z<s.z+.3&&r.z>s.z-1.6&&Math.abs(r.x-s.x)>.9}function Eh(n){at("shopc").style.setProperty("--c",n.color||"#ffd54d"),at("sct").textContent=n.title,at("scm").textContent=un(je().cash),at("sch").textContent=n.text||"",at("sch").hidden=!n.text;let e=at("scl"),i=e.scrollTop;e.textContent="";for(let s of n.rows){if(!s)continue;if(typeof s=="string"){let o=document.createElement("h3");o.textContent=s,e.append(o);continue}let r=document.createElement("div");r.className="row"+(s.big?" first":"");let a=document.createElement("div");if(a.innerHTML="<b></b><small></small>",s.dot){let o=document.createElement("i");o.style.background=s.dot,r.append(o)}if(a.children[0].textContent=s.n,a.children[1].textContent=s.s||"",r.append(a),s.bar!==void 0){let o=document.createElement("div");o.className="bar",o.innerHTML="<i></i>",o.firstChild.style.width=jt(s.bar,0,1)*100+"%",a.append(o)}if(s.b){let o=document.createElement("button");o.textContent=s.b,o.disabled=!!s.off,s.big&&(o.className="main"),o.onclick=()=>{s.go(),bt.S.mode==="stop"&&document.body.dataset.screen==="shop"&&!s.last&&n.again?.()},r.append(o)}e.append(r)}at("scx").textContent=n.leave||"Back",document.body.dataset.screen!=="shop"?(bt.stop("shop"),e.scrollTop=0):e.scrollTop=i}var rr=n=>{je().cash-=n,Ct.cash(),bt.keep()},qM=n=>{let t=as[n],e=je().bag[n]||0,i=Uf(n);return{n:t.n,s:e?`You carry ${e}. They pay ${un(i)} each.`:`They pay ${un(i)} each. Buy some at the mini market.`,b:"Sell 1",off:!e,go(){je().bag[n]--;let s=Math.floor(je().time/120),r=je().sold[n];je().sold[n]=[s,r&&r[0]===s?r[1]+1:1],bt.earn(i,"trade"),Ct.cash(),bt.pop("+"+un(i)),bt.track("sell",1)}}};function YM(n){let t=Ye[n];if(!t.biz)return null;let e=je().biz[n];return e===void 0?{n:"Buy this shop",s:`It earns ${un(t.rate)} every minute, even while you do other jobs. Come back to collect.`,b:un(t.biz),off:je().cash<t.biz,go(){rr(t.biz),je().biz[n]=0,Ct.win(),bt.track("own",1),bt.big("It is yours!")}}:{n:"Your till",s:`Fills up by ${un(t.rate)} a minute, up to ${un(t.rate*5)}.`,bar:e/(t.rate*5),b:"Take "+un(Math.floor(e)),off:e<1,big:e>=5,go(){bt.collect(n)}}}function Rh(){let n=bt.S.room,t=n.kind,e=Ye[t],i=je();if(t==="bank")return bt.bank();let s=()=>{bt.S.room&&Rh()},r=[];if(t==="cafe"&&(r.push({n:"Work a shift",s:"Serve what the customers ask for. 45 seconds, about \u20AC35.",b:"Start",big:1,last:1,go:$M}),r.push({n:"Buy a coffee",s:"Run and pedal faster for two minutes.",b:"\u20AC4",off:i.cash<4||bt.S.coffee>100,go(){rr(4),bt.S.coffee=120}})),t==="arcade"){let a=Math.ceil((i.arc||0)-i.time);r.push({n:"Stop the light",s:a>0?`The machine is resting. Ready in ${a} seconds.`:"Five rounds, faster each time. Win up to \u20AC30.",b:"Play",off:a>0,big:a<=0,last:1,go:KM})}if(t==="market"){r.push(`Your bag: ${Io()} of ${Po()}`);for(let a in as){let o=f0(a),l=Io()>=Po();r.push({n:as[a].n,s:`The ${Ye[as[a].to].n.toLowerCase()} pays ${un(Uf(a))} today.${i.bag[a]?` You carry ${i.bag[a]}.`:""}`,b:l?"Bag full":un(o),off:l||i.cash<o,go(){rr(o),i.bag[a]=(i.bag[a]||0)+1}})}}if(e.buys&&r.push(qM(e.buys)),t==="books")for(let[a,o,l,c]of[["trade","How to trade","Every shop pays you 15% more for goods.",60],["time","Never be late","15% more time for every delivery.",70]])r.push({n:o,s:l,b:i.books.includes(a)?"Read":un(c),off:i.books.includes(a)||i.cash<c,go(){rr(c),i.books.push(a),Ct.power()}});if(t==="phones"&&r.push({n:"Smartphone",s:"Pay the debt and empty your tills from anywhere. Look in the Jobs list.",b:i.phone?"Yours":"\u20AC80",off:i.phone||i.cash<80,go(){rr(80),i.phone=1,Ct.power()}}),t==="clothes"){r.push("Colours"),ra.forEach(([a,,o],l)=>{let c=i.suits.includes(l);r.push({n:a,s:o<0&&!c?`Finish all daily missions on 3 days. You have ${i.days||0}.`:"",dot:l?`rgb(${ra[l][1].map(h=>Math.round(Math.sqrt(h)*255))})`:"#a884fb",b:i.suit===l?"Wearing":c?"Wear":o<0?"Prize":un(o),off:i.suit===l||!c&&(o<0||i.cash<o),go(){c||(rr(o),i.suits.push(l),bt.track("outfit",1)),i.suit=l,bt.outfit(),bt.keep()}})}),r.push("Things to wear");for(let[a,o,l,c,h]of h0){let u=i.have.includes(a),f=i.wear[c]===a;r.push({n:o,s:h||"",b:f?"Take off":u?"Wear":un(l),off:!u&&i.cash<l,go(){u||(rr(l),i.have.push(a),bt.track("outfit",1)),i.wear[c]=f?null:a,bt.outfit(),bt.keep()}})}}r.push(YM(t)),bt.S.greeted=1,Eh({title:e.n,color:e.c,text:e.hi,rows:r,again:s,leave:"Back to the shop"})}var sa=n=>`<svg viewBox="0 0 48 48" aria-hidden="true">${n}</svg>`,Do={coffee:["Coffee",sa('<path d="M10 18h22v12a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z" fill="#fff"/><path d="M32 21h3a5 5 0 0 1 0 11h-3" fill="none" stroke="#fff" stroke-width="3"/><path d="M10 18h22v4H10z" fill="#7a4522"/><path d="M17 13c-2-3 2-4 0-7M25 13c-2-3 2-4 0-7" fill="none" stroke="#e8dfff" stroke-width="2.4" stroke-linecap="round"/>')],juice:["Juice",sa('<path d="M14 14h20l-3 27H17z" fill="#ff9b2f"/><path d="M14 14h20l-.8 7H14.8z" fill="#ffd9a3"/><path d="M25 14 30 4h6" fill="none" stroke="#ff5a7a" stroke-width="3" stroke-linecap="round"/>')],cake:["Cake",sa('<path d="M6 26 38 14a10 10 0 0 1 4 10v15H6z" fill="#ffe9c9"/><path d="M6 26 38 14a10 10 0 0 1 4 10v2z" fill="#ff7fa8"/><path d="M6 31h36v3H6z" fill="#ff7fa8"/><circle cx="31" cy="11" r="4.5" fill="#e3213c"/>')],bun:["Croissant",sa('<path d="M4 33C6 16 15 10 24 10s18 6 20 23c-6 2-10-2-11-7-3-3-15-3-18 0-1 5-5 9-11 7z" fill="#f0a64a"/><path d="m18 11-3 14M30 11l3 14M10 19l1 11M38 19l-1 11" stroke="#a45a18" stroke-width="2.4" fill="none"/>')],ice:["Ice cream",sa('<path d="m15 24 9 20 9-20z" fill="#e0a052"/><circle cx="17" cy="19" r="8" fill="#ff9ac2"/><circle cx="31" cy="19" r="8" fill="#fff3d1"/><circle cx="24" cy="12" r="8" fill="#8fe6c8"/>')],roll:["Sandwich",sa('<path d="M6 24C6 13 14 9 24 9s18 4 18 15z" fill="#e9a955"/><path d="M4 24h40l-3 5-5-3-6 4-6-4-6 4-6-4-5 3z" fill="#69c950"/><path d="M6 31h36v3a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="#d38b38"/>')]},Sh=Object.keys(Do);function $M(){let n=bt.S,t=n.room;bt.closeAll(),n.shift={t:45,got:0,n:0,streak:0,wait:.3,order:null};let e=aa(t,Ye.cafe.at);Object.assign(bt.foot,{x:e.x,z:e.z,h:Math.PI,vx:0,vz:0,y:Hn}),os.forEach((s,r)=>{s.on=1,s.x=t.x+1.75+r*.5,s.z=t.z-1.95+r*.95,s.h=0,s.mode="idle",s.y=Hn}),document.body.classList.add("work"),n.camSnap=1,bt.big("Go!"),Ct.beep(1);let i=at("tray");i.textContent="",Sh.forEach((s,r)=>{let a=document.createElement("button");a.innerHTML=Do[s][1]+`<span>${Do[s][0]}</span>`,a.dataset.k=s,a.setAttribute("aria-keyshortcuts",r+1),a.onpointerdown=o=>{o.preventDefault(),wh(s)},a.onclick=o=>{o.detail===0&&wh(s)},i.append(a)})}var Hf=(n,t)=>{let e=at("order");e.style.left=jt(n,120,innerWidth-120)+"px",e.style.top=Math.max(innerWidth<700?236:90,t-e.offsetHeight-8)+"px"},Wf=n=>bt.S.shift&&Sh[n]&&wh(Sh[n]);function wh(n){let t=bt.S.shift,e=t?.order;if(!e)return;let i=e.want.findIndex((s,r)=>s===n&&!e.ok[r]);if(i<0){t.streak=0,e.left-=2.2,Ct.bad(),ZM(at("order")),Th();return}if(e.ok[i]=1,Ct.coin(e.ok.filter(Boolean).length*2),Th(),e.want.every((s,r)=>e.ok[r])){t.streak++;let s=e.want.length+(t.streak>=5?1:0);t.got+=s,t.n++,bt.pop("+"+un(s)+(t.streak>=5?" On a roll!":"")),Ct.cash(),bt.track("serve",1),d0(1)}}var ZM=n=>{n.classList.remove("no"),n.offsetWidth,n.classList.add("no")};function d0(n){let t=bt.S.shift;t.order=null,t.wait=.42,Th();let e=os.shift();e.mode=n?"cheer":"idle",e.go=.4,os.push(e)}function Th(){let n=bt.S.shift?.order;at("order").classList.toggle("on",!!n),n&&(at("want").innerHTML=n.want.map((e,i)=>`<i class="${n.ok[i]?"ok":""}">${Do[e][1]}</i>`).join(""))}function JM(n){let t=bt.S,e=t.shift,i=t.room;if(e.t-=n,os.forEach((s,r)=>{if(s.go>0){s.go-=n,s.go<=0&&(s.x=i.x+2.9,s.z=i.z+1.9,s.mode="run");return}let a=i.z-1.95+r*.95,o=i.x+1.75+r*.5,l=Math.hypot(o-s.x,a-s.z);if(l>.03){let c=Math.min(l,4.2*n)/l;s.x+=(o-s.x)*c,s.z+=(a-s.z)*c,s.h=0,s.mode="run"}else s.mode=r?"idle":"wave"}),e.order)e.order.left-=n,at("wantb").style.width=jt(e.order.left/e.order.full,0,1)*100+"%",e.order.left<=0&&(e.streak=0,Ct.bad(),bt.pop("Too slow",0),d0(0));else if((e.wait-=n)<=0&&e.t>1){let s=e.n<2?1:e.n<5?2:Df([2,2,3]),r=3+s*2.1;e.order={want:Array.from({length:s},()=>Df(Sh)),ok:[],left:r,full:r},Th()}if(e.t<=0){document.body.classList.remove("work"),t.shift=null,at("order").classList.remove("on");let s=aa(i,Ye.cafe.talk);Object.assign(bt.foot,{x:s.x-1.3,z:s.z+.3,h:0}),os.forEach(r=>r.on=0),t.camSnap=1,t.greeted=1,bt.worked("cafe",e.got,`Shift over. ${e.n} customers served, ${un(e.got)} earned.`)}}var ie=null;function KM(){bt.closeAll(),bt.stop("light"),je().arc=je().time+120,ie={i:0,got:0,x:0,v:.75,dir:1,wait:.5,last:performance.now()},at("lr").textContent="Round 1 of 5",at("lm").textContent="Tap when the light is in the green part.",at("lz").style.cssText="left:36%;width:28%",at("lstop").textContent="Stop!",ie.zone=[.36,.64];let n=t=>{if(!ie)return;let e=Math.min(.05,(t-ie.last)/1e3);ie.last=t,p0(e),requestAnimationFrame(n)};requestAnimationFrame(n)}function p0(n){if(ie){if(ie.wait>0){if(ie.wait-=n,ie.wait<=0&&ie.i>=5){let t=ie.got;ie=null,bt.closeAll(),bt.S.greeted=1,bt.worked("arcade",t,t?`The machine pays out ${un(t)}. Come back in two minutes.`:"Nothing this time. Come back in two minutes.")}return}ie.x+=ie.dir*ie.v*n,ie.x>1&&(ie.x=2-ie.x,ie.dir=-1),ie.x<0&&(ie.x=-ie.x,ie.dir=1),at("ld").style.left=ie.x*100+"%"}}function Ch(){if(!ie||ie.wait>0)return;let n=(ie.zone[0]+ie.zone[1])/2,t=Math.abs(ie.x-n),e=(ie.zone[1]-ie.zone[0])/2,i=t<e*.3?6:t<e?3:0;ie.got+=i,ie.i++,i?Ct.coin(i):Ct.bad(),at("lm").textContent=(i===6?"Perfect! ":i?"Good. ":"Missed. ")+un(ie.got)+" so far.",ie.wait=.75,ie.v=.75+ie.i*.22;let s=.26-ie.i*.03,r=.2+l0()*.6;ie.i<5&&(ie.zone=[r-s/2,r+s/2],setTimeout(()=>{ie&&(at("lz").style.cssText=`left:${ie.zone[0]*100}%;width:${s*100}%`,at("lr").textContent=`Round ${ie.i+1} of 5`)},bt.quick?0:500))}var jM=()=>ie,li={pizza:["Deliver 6 pizzas",6,40],taxi:["Drive 2 passengers",2,45],mail:["Deliver 10 letters by bike",10,40],pup:["Bring home a lost puppy",1,40],serve:["Serve 12 coffee shop customers",12,40],sell:["Sell 6 goods to shops",6,40],coin:["Pick up 40 coins",40,30],jump:["Make 5 jumps",5,30],bike:["Ride a bike for 1,000 metres",1e3,30],walk:["Walk 500 metres",500,30],visit:["Go into 4 different shops",4,30],pay:["Pay \u20AC150 to the bank",150,40]},m0=()=>{let n=new Date;return n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate()};function Uo(){let n=je(),t=m0();if(n.day?.d===t)return n.day;let e=Object.keys(li),i=[],s=t;for(;i.length<3;){s=(s*16807+11)%2147483647;let r=e.splice(s%e.length,1)[0];n.won&&r==="pay"||i.push([r,0])}return n.day={d:t,m:i,seen:[]},bt.keep(),n.day}function Ai(n,t,e){let i=Uo();if(n==="visit"){if(i.seen.includes(e))return;i.seen.push(e)}let s=i.m.find(o=>o[0]===n);if(!s||s[1]>=li[n][1]||(s[1]=Math.min(li[n][1],s[1]+t),s[1]<li[n][1]))return;let[r,,a]=li[n];if(bt.earn(a,"missions"),Ct.win(),bt.pop("Mission done! +"+un(a)),i.m.every(o=>o[1]>=li[o[0]][1])){let o=je();o.days=(o.days||0)+1,bt.earn(50,"missions"),setTimeout(()=>{bt.pop("All missions! +\u20AC50"),o.days>=3&&!o.suits.includes(7)?(o.suits.push(7),bt.say("Three days of missions: the gold suit is yours. Put it on at the clothes shop.",6e3)):bt.say(`All three missions done. New ones tomorrow.${o.days<3?` ${3-o.days} more day${o.days===2?"":"s"} like this and you win the gold suit.`:""}`,6e3),bt.keep()},1200)}else bt.say(`Mission done: ${r}.`);bt.keep()}var $e=Math.sin,g0=Math.cos;function x0(n){let t=ws(),e=ws({refk:".55"}),i=ws({two:1});e.defines.FACE=1,e.defines.FACEV="0.",e.uniforms.blink={value:0},e.uniforms.mouth={value:1},e.uniforms.look={value:0},e.fragmentShader=e.fragmentShader.replace("uniform vec3 mood;","uniform vec3 mood; uniform float blink, mouth, look;").replace("float bl = FACEV;","").replace("vec3 teal = vec3(.20,.92,.80);",`
    vec3 teal = vec3(.10,.90,.74); q.x -= look*.12; vec2 e = vec2(abs(q.x)-.40, q.y-.12); float open = mix(1.,.10,blink); if(mouth<-.5){ vec2 k = abs(vec2(e.x+e.y,e.x-e.y))*.707; em += teal*4.*(smoothstep(.045,.02,min(k.x,k.y))*smoothstep(.20,.17,length(e))); }
    else { float eye = smoothstep(1.06,.94,length(e/vec2(.155,.215*open))); float hi = smoothstep(1.15,.85,length((vec2(q.x-sign(q.x)*.40-.05,e.y-.09))/vec2(.055,.055)))*step(blink,.5); em += teal*eye*3.2+vec3(1.)*hi*3.; }
    vec2 mq = vec2(q.x,q.y+.24); float mo = mouth>0. ? step(mq.y,.02+mq.x*mq.x*.25)*smoothstep(1.06,.94,length(vec2(mq.x/.20,(mq.y-.02)/(.10+.13*mouth)))) : smoothstep(.035,.015,abs(length(mq+vec2(0.,.16))-.16))*step(-.09,mq.y); em += teal*mo*3.; em = mix(em, vec3(1.,.22,.35)*2.2, (mouth>0.?1.:0.)*smoothstep(1.1,.9,length((mq+vec2(0.,.17*mouth+.02))/vec2(.10,.055)))*mo);
    em += vec3(1.,.16,.30)*.55*smoothstep(1.08,.92,length(vec2(abs(q.x)-.70,q.y+.17)/vec2(.17,.105)));`);let s={},r=U=>{let I=new Gt(n[U],U==="face"?e:t);return(s[U]||=[]).push(I),I},a=(U,I,F,G,...Z)=>{let k=new Re;return k.position.set(I,F,G),k.add(...Z),U.add(k),k},o=new Re,l=new Re,c=new Re;o.add(l),l.position.y=.7,l.add(c),c.position.y=-.17;let h=a(c,0,0,0,r("torso")),u=a(h,0,.5,0,r("head"),r("face")),f=U=>{let I=a(h,U*.235,.37,0,r("uarm")),F=a(I,0,-.17,0,r("farm"));return[I,F]},d=U=>{let I=a(c,U*.105,.02,0,r("thigh")),F=a(I,0,-.2,0,r("shin"));return[I,F]},[v,g]=f(-1),[p,m]=f(1),[S,A]=d(-1),[M,E]=d(1),_={run:0,air:0,slide:0,hover:0,wave:0,cheer:0,fall:0,idle:1},x={},T=2,D=0,P=0,N=(U,I,F,G=14)=>_[U]=Ve(_[U],I,1-Math.exp(-G*F));return{R:o,spin:l,mats:[t,e,i],hot:[h,u],suit(U){for(let I in s)if(U[I])for(let F of s[I])F.geometry=U[I]},dress(U){for(let I of[u,h])for(let F of[...I.children])F.userData.worn&&I.remove(F);for(let I of U){let F=new Gt(n[I],i);F.userData.worn=!0,(["a_tie","a_scarf","a_pack","a_lei","a_apron"].includes(I)?h:u).add(F),I==="a_cap"&&(F.rotation.x=.16,F.position.y=.025)}},ride(U,I,F,G){let Z=($,X,j,ot,Tt,Ht,J)=>{let ct=Math.min(Math.hypot(Tt,Ht),j+ot-.002),Rt=Math.atan2(Tt,Ht),It=Math.acos(jt((j*j+ct*ct-ot*ot)/(2*j*ct),-1,1)),ut=Math.acos(jt((j*j+ot*ot-ct*ct)/(2*j*ot),-1,1));$.rotation.set(Rt+It*J,0,0),X.rotation.set(-(Math.PI-ut)*J,0,0)},k=G*.06;c.position.y=k,c.rotation.set(-.3-G*.12,0,$e(I)*.035*F),h.rotation.set(0,0,0),u.rotation.set(.26+G*.1,-U*.35,0);for(let[$,X,j]of[[S,A,I],[M,E,I+Math.PI]])Z($,X,.2,.235,.145+g0(j)*.114+.02,.435+k+$e(j)*.114-.01,1);for(let[$,X,j]of[[v,g,-1],[p,m,1]])Z($,X,.17,.205,.3+j*U*.06,.3,-1),$.rotation.x+=.3,$.rotation.z=j*-.03},hold(U){if(U>0)for(let[I,F]of[[v,g],[p,m]])I.rotation.set(.75*U,0,0),F.rotation.set(.85*U,0,0)},footfall:0,update(U,I,F){let G=U.mode;N("run",G==="run"?1:0,I),N("air",G==="jump"||G==="hover"?1:0,I,18),N("hover",G==="hover"?1:0,I,12),N("slide",G==="slide"?1:0,I,20),N("wave",G==="wave"?1:0,I,8),N("cheer",G==="cheer"?1:0,I,7),N("fall",G==="fall"?1:0,I,11),N("idle",["idle","wave"].includes(G)?1:0,I,8);let Z=Math.floor(D/Math.PI);D+=I*(U.speed*.62+3.2)*(_.run>.02?1:0),this.footfall=G==="run"&&Math.floor(D/Math.PI)!==Z?1:0;let k=D,$=_.run,X=Math.abs($e(k))*.085*$,j=$e(F*2.4)*.012*_.idle,ot=Math.abs($e(F*7))*.2*_.cheer;P=Ve(P,jt(U.dx,-1,1),1-Math.exp(-12*I)),c.position.y=-.17+X+j+ot-_.slide*.3-_.fall*.34+$e(F*9)*.02*_.hover,c.rotation.set(-.2*$-.1*_.air-.28*_.hover+1.02*_.slide+1.25*_.fall,$e(k)*.1*$-P*.35,-P*.2+$e(k)*.035*$),h.rotation.set(0,-$e(k)*.22*$+$e(F*3.5)*.1*_.cheer,$e(F*3.5)*.06*_.cheer),u.rotation.set(.16*$+.14*_.hover-.75*_.slide-.5*_.fall+$e(k*2)*.035*$+$e(F*1.3)*.03*_.idle,$e(k)*.1*$+$e(F*.7)*.12*_.idle,-P*.16+$e(F*3.5)*.1*_.cheer+.1*_.wave*$e(F*2));let Tt=(ct,Rt,It)=>{let ut=$e(It),Ot=g0(It);ct.rotation.set($*(ut*.95+.18)+_.air*(It===k?.95:-.35)*(1-_.hover*.55)+_.slide*(It===k?.52:.25)+.2*_.fall,0,0),Rt.rotation.x=-$*Math.max(.12,.75-Ot*.85)-_.air*(It===k?1.25:.75)*(1-_.hover*.5)-_.slide*(It===k?.15:.75)-.7*_.fall};Tt(S,A,k),Tt(M,E,k+Math.PI);let Ht=(ct,Rt,It,ut)=>{let Ot=$e(It+Math.PI),Ee=ut>0?_.wave:0;ct.rotation.set($*Ot*1*(1-Ee)+_.air*.5-_.slide*.9+_.fall*2.4+_.cheer*.25,0,ut*(.16+$*.1+_.idle*.06+_.air*1.05+_.hover*.3*$e(F*16)+_.slide*.5+_.cheer*(2.45+.3*$e(F*7))+Ee*2.15)),Rt.rotation.set($*(1.45+Ot*.25)+.35*_.idle*(1-Ee)+_.air*.5+_.slide*.6,0,Ee*(.75+.55*$e(F*9))*ut+_.cheer*.2*ut)};Ht(v,g,k,-1),Ht(p,m,k+Math.PI,1),T-=I,T<-.14&&(T=1.6+Math.random()*2.6);let J=e.uniforms;J.blink.value=T<0?1:0,J.mouth.value=G==="fall"?-1:Ve(J.mouth.value<0?0:J.mouth.value,_.cheer>.5||_.wave>.5?1:G==="hover"||G==="jump"?.85:.45,.2),J.look.value=$e(F*.8)*.6*_.idle}}}var v0={street0:[[4.83,-4.21,.36,.76],[4.83,-19.5,.32,.75],[-4.82,-27.01,.36,.76],[-4.8,-44,.33,.75],[-4.75,-8,.1,.1],[-4.75,-24,.1,.1],[-4.75,-40,.1,.1],[4.75,-8,.1,.1],[4.75,-24,.1,.1],[4.75,-40,.1,.1],[-4.8,-10.4,.31,.31],[4.7,-13.4,.15,.18],[-6.35,-3.3,.33,1.67],[-4.78,-34.5,.25,.25],[6.65,-28.74,.25,.09],[6.65,-30.26,.25,.09],[-4.6,-29.6,.07,.07],[4.6,-29.6,.07,.07],[4.6,-34.4,.07,.07]],street1:[[-4.81,-13.99,.32,.76],[4.81,-34,.32,.75],[4.83,-29.51,.35,.76],[-4.83,-43.49,.34,.76],[-4.75,-8,.1,.1],[-4.75,-24,.1,.1],[-4.75,-40,.1,.1],[4.75,-8,.1,.1],[4.75,-24,.1,.1],[4.75,-40,.1,.1],[-6.21,-32.2,.01,.05],[-5.19,-32.2,.01,.05],[-6.05,-29.01,.2,.01],[-6.05,-31.59,.2,.01],[6.35,-9.05,.33,.72],[6.35,-10.95,.33,.72],[4.8,-21.6,.31,.31],[-6.65,-4.24,.25,.09],[-6.65,-5.76,.25,.09],[-4.7,-20.5,.15,.18],[4.81,-43.5,.26,.25]],street2:[[-4.83,-4,.32,.75],[4.82,-11.5,.3,.75],[-4.8,-35.5,.31,.75],[4.81,-45,.35,.75],[-4.82,-15.71,.31,.02],[-4.82,-16.29,.31,.02],[4.53,-15.71,.01,.02],[4.53,-16.29,.01,.02],[5.11,-15.71,.01,.02],[5.11,-16.29,.01,.02],[-4.82,-19.71,.31,.02],[-4.82,-20.29,.31,.02],[4.53,-19.71,.01,.02],[4.53,-20.29,.01,.02],[5.11,-19.71,.01,.02],[5.11,-20.29,.01,.02],[-4.75,-8,.1,.1],[-4.75,-24,.1,.1],[-4.75,-40,.1,.1],[4.75,-8,.1,.1],[4.75,-24,.1,.1],[4.75,-40,.1,.1],[-6.35,-27.6,.33,1.67],[6.65,-4.74,.25,.09],[6.65,-6.26,.25,.09],[4.81,-31,.26,.25],[-4.8,-42.6,.31,.31],[-4.7,-12.4,.15,.18]]};var ui=document.body,Ih=matchMedia("(prefers-reduced-motion: reduce)").matches,R0="debt_city_test_1",ve=Math.random,ha=n=>n[Math.floor(ve()*n.length)],pe=n=>"\u20AC"+Math.round(n).toLocaleString("en"),C0=1e3,da=100,cr=240,P0=()=>({debt:C0,cash:0,engine:0,tyres:0,tank:0,paint:0,own:[0],jobs:0,kinds:{},race:0,time:0,earned:0,won:0,due:cr+90,seen:{},bag:{},sold:{},biz:{},books:[],have:[],wear:{},suit:0,suits:[0],phone:0,step:0,days:0,paid:0}),Y=P0();try{Y={...Y,...JSON.parse(localStorage.getItem(R0)||"{}")}}catch{}var Wn=()=>{try{localStorage.setItem(R0,JSON.stringify(Y))}catch{}},I0=[["Mint",.03,.62,.6],["Cherry",.72,.02,.04],["Sunny",.95,.5,.02],["Violet",.32,.12,.85],["Pink",.95,.16,.42],["Night",.03,.035,.06],["Snow",.85,.86,.9],["Lime",.32,.78,.04]],_0={engine:["Engine","Higher top speed",[80,150,250]],tyres:["Tyres","More grip in corners",[60,120]],tank:["Boost tank","Boost lasts longer",[60,120]]},be,rn,ls,Se,L0,y0,Lh,Is=[],D0=[],Bh=[],pr=[],la,Dh,hr,On,Xo={},cs,fn,Jt=Ao({main:!0,l:1.95,w:.9}),ee=Ao({foot:1,main:!0,top:5.8,r:.32,hl:0,l:.35,w:.35}),us=[],C=ee,Vo,Ei,de,Nh=[],tb=new Pe,Bn=new B,eb=new ii,nb=new B(1,1,1),ib=new B(0,1,0),kn=(n,t=0)=>(n.renderOrder=t,jn.add(n),n),Ho=(n,t,e)=>{let i=new sn;for(let l in n.attributes)i.setAttribute(l,n.attributes[l]);i.setIndex(n.index),i.boundingSphere=n.boundingSphere;let s=n.attributes.tint,r=new ke(s.array.slice(),s.itemSize,!0),a=t.map(l=>Math.sqrt(l)*255),o=e.map(l=>Math.sqrt(l)*255);for(let l=0;l<s.count;l++){let c=l*s.itemSize;if(Math.abs(s.array[c]-a[0])+Math.abs(s.array[c+1]-a[1])+Math.abs(s.array[c+2]-a[2])<12)for(let h=0;h<3;h++)r.array[c+h]=o[h]}return i.setAttribute("tint",r),i},Uh=[.03,.62,.6],sb=[.133,.0465,.953],rb=["torso","head","uarm","farm","thigh","shin"],Fo=n=>{let t=x0(n?{...be,...N0(n)}:be);return kn(t.R),t};function Fh(){rn.body.geometry=Y.paint?Ho(be.car,Uh,I0[Y.paint].slice(1)):be.car,Jt.top=16.5+Y.engine*1.9,Jt.acc=12.5+Y.engine*1.6,Jt.grip=7.5+Y.tyres*2.4,Jt.tank=1+Y.tank*.55,ee.tank=1}var ab={},N0=n=>ab[n||""]||=n?Object.fromEntries(rb.map(t=>[t,Ho(be[t],sb,n)])):be,ed=(n,t,e)=>{n.suit(N0(t)),n.dress(e)},kh=()=>ed(ls,ra[Y.suit][1],Object.values(Y.wear).filter(Boolean));function ob(n,t){be=Object.assign({},...t.map(Bm)),ye.env.value=ai.city_env,Object.assign(Cn.uniforms.expo,{value:1.75}),Cn.uniforms.glow.value=.6,Cn.uniforms.vig.value=.66,Cn.uniforms.tone.value.setRGB(1.02,.98,1.05),ye.fogC.value.setRGB(.021,.018,.046),ye.fogD.value=.0092,Xm(v0),Ym(n),fn=ws(),fn.uniforms.mood.value.setRGB(.1,.09,.13);let e=ws({self:".0"});e.uniforms.mood.value.setRGB(.16,.15,.19),rn={g:kn(new Re),lean:new Re,body:new Gt(be.car,e)},rn.g.add(rn.lean),rn.lean.add(rn.body),L0=[[-.8,-1.22,1],[.8,-1.22,1],[-.8,1.18,0],[.8,1.18,0]].map(([h,u,f])=>{let d=new Re,v=new Re,g=new Gt(be.wheel,e);return d.position.set(h,.33,u),h<0&&(g.rotation.y=Math.PI),v.add(g),d.add(v),rn.g.add(d),{p:d,s:v,f}}),y0=new Gt(be.screen,Rs("varying vec3 vN, vP; uniform float mir; void main(){ vec4 w = modelMatrix*vec4(position,1.); vN = mat3(modelMatrix)*normal; vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }","varying vec3 vN, vP; void main(){ float f = pow(1.-abs(dot(normalize(vN),normalize(cameraPosition-vP))),2.); gl_FragColor = vec4(vec3(.45,.60,.80)*(.035+f*.22),1.); }",{side:Mn})),rn.lean.add(y0),Lh=new Gt(be.bag,e),Lh.position.set(0,.8,1.34),rn.lean.add(Lh),ls=Fo(),Se=Fo([1,.3,.03]),Fh(),kh(),Ei=Fo([.95,.12,.35]),ed(Ei,[.95,.12,.35],["a_scarf"]),Vo=kn(new Gt(be.parcel,fn)),Vo.visible=!1,de={g:kn(new Re),x:0,z:0,y:.15,h:0,vy:0},de.g.add(new Gt(be.pup,fn));{let h=de.tail=new Gt(be.tail,fn);h.position.set(0,.3,.17),de.g.add(h)}let i=[[.7,.03,.03],[.06,.16,.7],[.75,.75,.8],[.05,.06,.09],[.55,.2,.75]],s={taxi:be.taxi,bus:be.bus};Is=s0(["taxi","bus","taxi","van","taxi","taxi","van","taxi","taxi","bus","taxi","van"],ve),D0=Is.map((h,u)=>{let f=h.kind==="bus"?be.bus:h.kind==="van"?Ho(be.lorry,Uh,i[(u+2)%5]):u%4===0?be.taxi:Ho(be.sedan,Uh,i[u%5]);return kn(new Gt(f,fn))}),pr=[0,1].map(()=>{let h=Ao({top:16,acc:14,grip:9,r:1.02,hl:1.45,l:2.5,w:1.02,on:0,live:!1});return h.m=kn(new Gt(be.van,fn)),h.m.visible=!1,h}),Bh=[[1,.3,.03],[.03,.62,.25],[.95,.12,.35],[.08,.35,.95],[.85,.55,.03]].map((h,u)=>{let f=Fo(h),d=Be[(u*5+3)%Be.length],v=u%2?1:-1;return{r:f,s:d,side:v,a:d.a0+Te+5+ve()*(d.len-2*Te-10),dir:u%3?1:-1,hop:0,y:0,vy:0,off:8.6,cheer:0}});let a=[null,[.9,.3,.03],[.75,.03,.06],[.1,.25,.85],[.9,.62,.05]];Vt.mail=Wo(1,126,1),[[1,121,1],[11,48,-1],[13,88,1],[3,40,1],[6,150,-1],[16,60,1],[4,130,1]].forEach(([h,u,f],d)=>{let v=Be[h],g=xh(v,u,f*8,1.7,.9),p=kn(new Gt(be.stand,fn)),m=v.ax==="x";p.position.set(g.x,.15,g.z),p.rotation.y=m?f>0?0:Math.PI:f>0?Math.PI/2:-Math.PI/2,p.updateMatrix(),U0.push(p),is.push(m?[g.x-1.45,g.x+1.6,g.z-.15,g.z+.15]:[g.x-.15,g.x+.15,g.z-1.6,g.z+1.6]);for(let S of d?[0,2]:[0,1,2]){let A=Bn.set(-.92+S*.92,0,-.62).applyMatrix4(p.matrix),M=Ao({main:!0,bike:1,top:9.6,acc:7.5,grip:12,r:.36,hl:.42,l:.85,w:.3,x:A.x,z:A.z,y:.15,h:p.rotation.y+Math.PI,tank:1});M.home=[M.x,M.z,M.h],us.push(M);let E=kn(new Re),_=new Re,x=new Re,T=a[(d*2+S)%5],D=[new Gt(be.bikew,fn),new Gt(be.bikew,fn)],P=new Gt(be.bikep,fn);E.add(_),_.add(new Gt(T?Ho(be.bikef,Uh,T):be.bikef,fn),x,D[0],P),x.position.set(0,.74,-.38),x.add(new Gt(be.bikeh,fn),D[1]),D[0].position.set(0,.34,.52),D[1].position.set(0,-.4,-.16),P.position.set(0,.3,.1),_.scale.setScalar(.78),Nh.push({g:E,lean:_,turn:x,wh:D,ped:P})}});for(let h of So){let u=kn(new Gt(be.ramp,fn));u.position.set(h.x,.15,h.z),u.rotation.y=h.r}for(let h of wf)kn(new Gt(be.hang,fn)).position.set(h.x,h.y+.06,h.z),oa(h.x-10,11,h.z-10,h.x,h.y+.34,h.z),oa(h.x+10,11,h.z+10,h.x,h.y+.34,h.z),oa(h.x-10,11,h.z+10,h.x,h.y+.34,h.z),oa(h.x+10,11,h.z-10,h.x,h.y+.34,h.z);for(let h of bo){oa(h.x,.1,h.z,h.x,7.8,h.z,.1),oa(h.x-1.2,7.7,h.z,h.x+1.2,7.7,h.z,.05);for(let u of[-1,1])kn(new Gt(be.hang,fn)).position.set(h.x+u*1.1,7.36,h.z)}lb();for(let[h,u]of[[-6,-3.4],[-6,3.4],[6,-3.4],[6,3.4],[-20,-9],[20,9],[-22,10],[23,-10],[0,-6],[0,6]]){let f=kn(new Gt(be.cone,fn));f.position.set((Qt.x0+Qt.x1)/2+h,.15,(Qt.z0+Qt.z1)/2+u),nd.push({m:f,x:f.position.x,z:f.position.z,vx:0,vy:0,vz:0,y:.15,t:0})}let o=fn.clone();o.uniforms={...fn.uniforms,glow:{value:1},mood:{value:new se(.26,.2,.05)}},la=kn(new $s(be.coin,o,80)),la.frustumCulled=!1,la.instanceMatrix.setUsage(lo),On=Qm(110),Dh=Km(90),hr=jm(420),Xo={pizza:zn("pizza",[1.5,.42,.12],"#ff7a3c"),taxi:zn("taxi",[1.5,1,.12],"#ffd23c"),race:zn("race",[.2,1.3,1.2],"#3cf0dc"),bank:zn("bank",[.2,1.3,.45],"#4dffa0"),garage:zn("garage",[.75,.35,1.6],"#b48bff"),drop:zn("drop",[1.5,.42,.12],"#ff7a3c"),next:zn("race",[.1,.5,.5],"#3cf0dc"),mail:zn("mail",[.25,.65,1.7],"#5aa8ff",3),pup:zn("pup",[1.5,.45,.9],"#ff8ac4",2.6),letter:zn("mail",[.25,.65,1.7],"#5aa8ff",2,4,.8)},Of(Fo,Xo);let l=new Gr;[[0,.62],[.52,-.02],[.2,-.02],[.2,-.56],[-.2,-.56],[-.2,-.02],[-.52,-.02]].forEach((h,u)=>u?l.lineTo(...h):l.moveTo(...h));let c=new Ya(l,{depth:.1,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2});c.rotateX(-Math.PI/2+.85),c.scale(.85,.85,.85),cs=kn(new Gt(c,new Xe({uniforms:{...ye,col:{value:new B(1.5,1,.1)}},vertexShader:"varying vec3 vN; void main(){ vN = mat3(modelMatrix)*normal; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vN; uniform vec3 col; void main(){ gl_FragColor = vec4(col*(.55+.6*max(normalize(vN).y,0.)),1.); }"})),9),Ts.add(cs),O0()}var U0=[],nd=[],F0=[],oa=(...n)=>F0.push(n);function lb(){let n=[],t=[],e=[],i=[],s=[],r=[];for(let[c,h,u,f,d,v,g=.022]of F0){let p=new B(c,h,u),m=new B(f,d,v),S=m.clone().sub(p).normalize(),A=new B(0,1,0).cross(S);A.length()<.1&&A.set(1,0,0),A.normalize();let M=S.clone().cross(A),E=n.length/3;for(let _ of[p,m])for(let x=0;x<6;x++){let T=A.clone().multiplyScalar(Math.cos(x*1.0472)).addScaledVector(M,Math.sin(x*1.0472));n.push(_.x+T.x*g,_.y+T.y*g,_.z+T.z*g),t.push(T.x,T.y,T.z),e.push(.2,.2,.22,1),i.push(.5,.3,0,0),s.push(0,0)}for(let _=0;_<6;_++){let x=(_+1)%6;r.push(E+_,E+x,E+6+_,E+x,E+6+x,E+6+_)}}let a=new sn,o=(c,h,u)=>a.setAttribute(c,new ke(new Float32Array(h),u));o("position",n,3),o("normal",t,3),o("tint",e,4),o("kind",i,4),o("uv",s,2),a.setIndex(r);let l=ws({two:1});kn(new Gt(a,l))}var ur=[],z0=(n=0)=>{for(let t=0;t<40;t++){let e=ha(Be),i=e.a0+Te+4+ve()*(e.len-2*Te-18),s=ha([-3.9,-1.6,1.6,3.9,-7.9,7.9]),r=Qe(e,i,s);if(!(Math.abs(s)>7&&is.some(a=>Math.abs((a[0]+a[1])/2-r.x)<9&&Math.abs((a[2]+a[3])/2-r.z)<9&&Array.from({length:5},(o,l)=>Qe(e,i+l*2.1,s)).some(o=>o.x>a[0]-.5&&o.x<a[1]+.5&&o.z>a[2]-.5&&o.z<a[3]+.5)))&&!(Math.hypot(r.x-C.x,r.z-C.z)<n||ur.some(a=>a.on&&Math.hypot(a.c[0].x-r.x,a.c[0].z-r.z)<16)))return{on:1,c:Array.from({length:5},(a,o)=>({...Qe(e,i+o*2.1,s),y:.85,on:1}))}}return null};function O0(){ur.length=0;for(let n=0;n<24;n++){let t=z0(18);t&&ur.push(t)}for(let n of So)ur.push({on:1,yard:1,c:Array.from({length:5},(t,e)=>{let i=3.2+e*1.9;return{x:n.x+n.fx*i,z:n.z+n.fz*i,y:1.9+1.25*(1-((e-1.6)/2.6)**2),on:1}})})}var y={ride:"foot",bike:-1,room:null,shift:null,track:null,tilt:0,lookT:0,stick:{x:0,y:0},coffee:0,mode:"menu",t:0,job:null,boost:1,coins:0,chain:0,chainT:0,zoneOut:null,chase:0,caught:0,hitT:0,near:new Map},Wo=(n,t,e)=>({...Qe(Be[n],t,e*4.5),s:Be[n],a:t,side:e}),Vt={mail:null,pup:null,pizza:Wo(1,104,1),bank:Wo(11,62,-1),garage:Wo(13,74,1),race:{x:(Qt.x0+Qt.x1)/2,z:Qt.z0+15},taxi:null},hs=(n,t,e)=>{let i=null;for(let s=0;s<200;s++){let r=ha(Be),a=r.a0+Te+6+ve()*(r.len-2*Te-12),o=ha([-1,1]),l={...Qe(r,a,o*4.5),s:r,a,side:o},c=Math.hypot(l.x-n.x,l.z-n.z);if(!(c<t||c>e||Object.values(Vt).some(h=>h&&Math.hypot(h.x-l.x,h.z-l.z)<12))){i=l;break}}return i||Wo(4,100,1)},qf=(n,t)=>{let e=n,i=0;for(let s of na(n,t))i+=Math.abs(s.x-e.x)+Math.abs(s.z-e.z),e=s;return i+Math.abs(t.x-e.x)+Math.abs(t.z-e.z)},B0=[[2,1],[2,0],[1,0],[0,0],[0,1],[1,1],[1,2],[2,2]].map(([n,t])=>({x:qe[n],z:He[t]})).concat([{x:(Qt.x0+Qt.x1)/2,z:(Qt.z0+Qt.z1)/2}]),cb=[[54,90,"Gold"],[64,60,"Silver"],[80,35,"Bronze"]],Ls=(n,t)=>{Y.cash+=n,t&&(y.from=t),Y.earned+=Math.max(0,n),Wn()},M0,Ze=(n,t=3200)=>{let e=at("say");e.textContent=n,e.classList.add("on"),clearTimeout(M0),M0=setTimeout(()=>e.classList.remove("on"),t)},Ri=(n,t=1)=>{let e=document.createElement("div");for(e.className="pop"+(t?"":" bad"),e.textContent=n,at("pops").append(e),setTimeout(()=>e.remove(),1500);at("pops").children.length>4;)at("pops").firstChild.remove()},Ps=(n,t,e)=>{Y.seen[n]||(Y.seen[n]=1,Ze(t,e||5200),Wn())},k0=n=>{n?(rn.lean.add(Se.R),Se.R.position.set(.31,.1,.52),Se.R.rotation.set(0,0,0),Se.R.scale.setScalar(.84)):(jn.add(Se.R),Se.R.scale.setScalar(1),Se.R.rotation.set(0,0,0)),Se.in=n};function Gh(){Vt.taxi=null,Vt.taxi=hs(C,45,190),k0(!1);let n=Qe(Vt.taxi.s,Vt.taxi.a,Vt.taxi.side*7.9);Se.R.position.set(n.x,.15,n.z),Se.wait=1,Se.R.rotation.y=Math.atan2(-(Vt.taxi.x-n.x),-(Vt.taxi.z-n.z))}function Zo(){Vt.pup=null,Vt.pup=hs(C,40,170);let n=Vt.pup,t=xh(n.s,n.a,n.side*7.9,.5);Object.assign(n,{x:t.x,z:t.z});let e=Qe(n.s,t.a,n.side*9.1);Ei.R.position.set(e.x,.15,e.z),Ei.R.rotation.y=Math.atan2(-(n.x-e.x),-(n.z-e.z))}var G0=()=>Math.max(.78,1-(Y.jobs||0)*.02)*(Y.books.includes("time")?1.15:1);function Yf(n){if(y.zoneOut=n,y.track=null,Ct.power(),n==="pizza"){let t=!Y.kinds.pizza,e=t?hs(C,45,85):hs(C,50,150),i=hs(e,60,170),s=hs(i,60,190),r=t?[e]:[e,i,s];y.job={kind:n,L:r,i:0,got:0,left:0,full:0},$f(y.job,C,e),Ze(C===ee?`${t?"A hot pizza":"Three hot pizzas"}! Get in your car and follow the arrow.`:"Three hot pizzas. Go through each light before they get cold!",5e3)}if(n==="mail"){let t=[],e=C,i=0;for(let s=0;s<6;s++){let r=hs(e,32,95);Object.assign(r,Qe(r.s,r.a,r.side*8.1)),i+=qf(e,r),t.push(r),e=r}y.job={kind:n,L:t,i:0,got:0},y.job.left=y.job.full=Math.round((i/6.4+16)*G0()),Ze(C.bike?"Six letters. Ride past each blue light, on the road or on the pavement!":"Six letters. Take a bike from the stand and follow the arrow!",5e3)}if(n==="pup"){let t=Vt.pup,e=hs(t,45,120),i=xh(e.s,e.a,e.side*(ve()<.5?7.7:8.6),.4),s=ve()*6.28,r=ve()*16;Object.assign(de,{x:i.x,z:i.z,y:.15,h:ve()*6,on:1,bark:1}),y.job={kind:n,L:[t],i:0,stage:0,area:{x:i.x+Math.cos(s)*r,z:i.z+Math.sin(s)*r}},y.job.start=Math.hypot(i.x-C.x,i.z-C.z),Ze('"My puppy ran away! Please look inside the pink circle on the map."',6e3),Ct.yip()}if(n==="taxi"){let t=hs(C,95,260);y.job={kind:n,L:[t],i:0,calm:100,left:0,full:0},$f(y.job,C,t),k0(!0),Se.hopIn=.5,Ze('"Please drive nicely, I just had soup!" No crashes means a bigger tip.')}n==="race"&&(y.job={kind:n,L:B0,i:0,t:-3,left:0},C.vx=C.vz=0,C.x=Vt.race.x,C.z=Vt.race.z,C.h=0,y.camSnap=1)}function $f(n,t,e){n.left=n.full=Math.round((qf(t,e)/9.5+9+(C===ee?14:0))*G0()),n.from=qf(t,e)}function lr(n,t,e){let i=y.job;y.job=null,i.kind==="taxi"&&Gh(),i.kind==="pup"&&(de.on=0,Zo()),n?(Ai(i.kind==="pizza"||i.kind==="mail"?"":i.kind,1),Y.jobs++,Y.kinds[i.kind]=(Y.kinds[i.kind]||0)+1,Ls(t),Ri("+"+pe(t)),Ct.win(),qo(C.x,2,C.z,60),Ze(e,4200)):(Ct.bad(),Ze(e,4200)),Wn()}function zo(){let n=y.job,t=n.L[n.i];if(n.kind==="pizza"){let e=jt(n.left/n.full,0,1),i=14+Math.round(12*Math.min(1,e*1.6));n.got+=i,n.i++,Ct.cash(),Ai("pizza",1),qo(t.x,1.6,t.z,26),Ri(e>.3?"Still hot! "+pe(i):"Warm\u2026 "+pe(i)),n.i===n.L.length?lr(1,n.got,(n.L.length>1?"All pizzas":"Pizza")+" delivered. You earned "+pe(n.got)+"."):$f(n,C,n.L[n.i])}if(n.kind==="mail"){let e=n.left>0?6:3;n.got+=e,n.i++,Ai("mail",1),Ct.coin(n.i),Ri("+"+pe(e));let i=t.s,s=Qe(i,t.a,t.side*9.7);if(y.fly={t:0,a:[C.x,C.y+.9,C.z],b:[s.x,.15,s.z]},n.i===n.L.length){let r=n.left>0?12:0;lr(1,n.got+r,`All letters delivered. ${pe(n.got)}${r?` plus ${pe(r)} for being on time.`:". Be faster next time for a bonus."}`)}}if(n.kind==="pup"&&lr(1,45,'"You found my puppy! Thank you, thank you!"'),n.kind==="taxi"){let e=Math.round(32*n.calm/100*(n.left>0?1:.3)),i=30+Math.round(n.from*.1);lr(1,i+e,`Fare ${pe(i)} plus a ${pe(e)} tip. ${n.calm>95?"A perfect ride!":n.calm>50?"A bit bumpy, but thanks.":"My soup! My poor soup!"}`)}if(n.kind==="race"&&(n.i++,Ct.coin(n.i%8),qo(t.x,2,t.z,24,[.3,1.2,1.1]),n.i===n.L.length)){let e=cb.find(s=>n.t<=s[0]),i=!Y.race||n.t<Y.race;i&&(Y.race=Math.round(n.t*10)/10),lr(1,e?e[1]:15,`${e?e[2]+"!":"Finished."} ${n.t.toFixed(1)} seconds.${i?" Your best time so far.":" Your best is "+Y.race.toFixed(1)+"."}`)}}var qo=(n,t,e,i,s)=>{for(let r=0;r<i;r++)hr.spark(n+(ve()-.5)*2,t+ve()*1.5,e+(ve()-.5)*2,(ve()-.5)*8+C.vx*.7,ve()*6,(ve()-.5)*8+C.vz*.7,.17,1.2+ve()*.7,s||[[1.2,.3,.6],[.3,1.1,1],[1.2,.8,.2],[.7,.4,1.4]][r%4],{g:5,sq:1,drag:1.1})},gn={},hi={l:0,r:0,brake:0,boost:0},ua=es,Zf={arrowup:"gas",w:"gas",arrowdown:"brake",s:"brake",arrowleft:"left",a:"left",arrowright:"right",d:"right"," ":"drift",shift:"boost"};addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;let t=n.key.toLowerCase();if(t==="escape"||t==="p"){y.mode==="play"?od(!0):["menu","light"].includes(ui.dataset.screen)||Xi();return}if(ui.dataset.screen==="light"&&(t===" "||t==="enter")){n.preventDefault(),n.repeat||Ch();return}if(y.mode==="play"){if(y.shift&&t>="1"&&t<="6"){Wf(+t-1);return}if((t==="e"||t==="f"||t==="enter")&&!n.repeat)return n.preventDefault(),id();if(t==="j"&&!n.repeat)return Vh();Zf[t]&&(gn[Zf[t]]=1,n.preventDefault(),ua&&(ua=!1,ui.classList.remove("touch")))}});addEventListener("keyup",n=>{let t=Zf[n.key.toLowerCase()];t&&(gn[t]=0)});addEventListener("blur",()=>{y.stick.x=y.stick.y=0;for(let n in gn)gn[n]=0;for(let n in hi)hi[n]=0});for(let n of document.querySelectorAll("[data-t]")){let t=n.dataset.t,e=i=>s=>{if(s.preventDefault(),hi[t]=i,n.classList.toggle("down",!!i),i)try{n.setPointerCapture(s.pointerId)}catch{}};n.addEventListener("pointerdown",e(1));for(let i of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(i,e(0));n.addEventListener("contextmenu",i=>i.preventDefault())}addEventListener("pointerdown",n=>{n.pointerType==="touch"&&!ua&&(ua=!0,ui.classList.add("touch"))},!0);document.addEventListener("touchmove",n=>{y.mode==="play"&&n.preventDefault()},{passive:!1});{let n=at("view"),t={},e=0,i=at("stick"),s=i.firstElementChild,r=()=>{y.stick.x=y.stick.y=0,i.classList.remove("on"),i.style.left=i.style.top="",s.style.transform=""};n.addEventListener("pointerdown",a=>{if(y.mode!=="play"||y.ride!=="foot"||y.shift)return;let o=a.pointerType!=="mouse"&&a.clientX<innerWidth*.5&&a.clientY>innerHeight*.35&&!Object.values(t).some(l=>l.k==="walk")?"walk":"look";t[a.pointerId]={k:o,x:a.clientX,y:a.clientY};try{n.setPointerCapture(a.pointerId)}catch{}o==="walk"&&(i.classList.add("on"),i.style.left=a.clientX-60+"px",i.style.top=a.clientY-60+"px")}),n.addEventListener("pointermove",a=>{let o=t[a.pointerId];if(o)if(o.k==="walk"){let l=(a.clientX-o.x)/46,c=(a.clientY-o.y)/46,h=Math.hypot(l,c);h>1&&(l/=h,c/=h),y.stick.x=h<.14?0:l,y.stick.y=h<.14?0:c,s.style.transform=`translate(${l*40}px,${c*40}px)`}else an-=(a.clientX-o.x)*.0062,y.tilt=jt(y.tilt+(a.clientY-o.y)*.004,-.5,.9),o.x=a.clientX,o.y=a.clientY,y.lookT=1.6});for(let a of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(a,o=>{let l=t[o.pointerId];l&&(delete t[o.pointerId],l.k==="walk"&&r())});y.idle=()=>{for(let a in t)delete t[a];r()}}var b0=()=>{let n=jt((gn.right?1:0)-(gn.left?1:0)+y.stick.x,-1,1),t=jt((gn.brake?1:0)-(gn.gas?1:0)+y.stick.y,-1,1),e=Math.sin(an),i=Math.cos(an),s=gn.drift||hi.jump,r=s&&!y.jumped;return y.jumped=s,y.shift||y.busy?{x:0,z:0}:{x:n*i+t*e,z:-n*e+t*i,jump:r}},hb=()=>{if(y.exit)return{gas:0,brake:C.vf>.3?1:0,steer:0,drift:0,boost:0};let n=ua,t=gn.brake||hi.brake,e=jt((gn.left||hi.l?1:0)-(gn.right||hi.r?1:0),-1,1),i=gn.boost||hi.boost;i||(y.dry=0);let s=i&&y.boost>.02&&!y.dry&&!t;return i&&y.boost<=.02&&(y.dry=1),{gas:!t&&(gn.gas||n||s)?1:0,brake:t,steer:e,drift:!C.bike&&(gn.drift||n&&hi.brake&&e&&C.vf>7),boost:s}},fr=0,Jf=0,ko=0,Kf=(n,t,e,i)=>{if(n<1.6)return;if(C===ee){n>3&&(ee.down=.9,Ri("Ouch!",0),Ct.bump(.4),fr=.4);return}let s=jt(n/14,0,1);fr=Math.max(fr,s*.8),Ct.bump(s);for(let r=0;r<5+s*20;r++)hr.spark(C.x-t*1.1,C.y+.5,C.z-e*1.1,t*4+(ve()-.5)*6,1+ve()*4,e*4+(ve()-.5)*6,.09,.5,[1.6,.9,.35],{g:10});if(n>3.2&&y.t-y.hitT>.7&&(y.hitT=y.t,y.chain=0,y.job?.kind==="taxi")){let r=Math.round(8+s*26);y.job.calm=Math.max(0,y.job.calm-r),Se.oops=.8,Ri("Ouch! Tip \u2212"+r+"%",0)}};function V0(n){let t=[C,C===Jt?null:Jt];if(Jt.idle=C!==Jt,y.t+=n,y.mode!=="play"){Pf(Is,t,n,ve);return}Y.time+=n;let e=y.job;for(let a in Y.biz)Y.biz[a]=Math.min(Ye[a].rate*5,Y.biz[a]+Ye[a].rate*n/60);if(y.coffee>0&&(y.coffee-=n),y.lookT>0&&(y.lookT-=n),y.pend&&(y.pend.t-=n,y.pend.t<=0)){let a=y.pend.f;y.pend=null,a()}let i={gas:0,brake:0,steer:0};if(y.room){ee.top=y.coffee>0?5.6:4.6,If(ee,b0(),n,y.room.solid,.15),Gf(n),S0(n),jf(n),y.offer=y.mode==="play"&&y.room&&!y.shift?kf():null,y.k=i;return}if(C===ee){ee.top=y.coffee>0?7.6:5.9;let a=b0();If(ee,a,n),y.k=i,Eo(ee,Jt,n),Jt.vx=Jt.vz=0,Ai("walk",ee.vf*n),ee.hopped&&Ct.jump(),ee.landed&&Ct.land()}else{let a=e?.kind==="race"&&e.t<0;a||(i=hb()),C.top=C.bike?9.6+(y.coffee>0?2:0):C.top,Cf(C,i,n,Kf),y.k=i,a&&(C.vx=C.vz=C.vf=0),y.exit&&Math.abs(C.vf)<1.3&&!C.air&&H0()}if(C.bike&&Ai("bike",Math.abs(C.vf)*n),i.boost&&C.bike)y.boost=Math.max(0,y.boost-n*.3);else if(i.boost){y.boost=Math.max(0,y.boost-n*.36);let a=Math.sin(C.h),o=Math.cos(C.h),l=Math.cos(C.h),c=-Math.sin(C.h);for(let h of[-1,1])hr.spark(C.x+a*1.95+l*h*.5,C.y+.28,C.z+o*1.95+c*h*.5,C.vx*.55+a*4,.3,C.vz*.55+o*4,.22,.16,[.35,.8,1.6],{g:0});y.whoosh||(y.whoosh=1,Ct.hover())}else y.whoosh=0,y.boost=Math.min(C.tank||1,y.boost+n*(C===Jt?.025:.1));let s=C===Jt&&!C.air&&Math.abs(C.vl)>2.6;if(ko=Ve(ko,s?jt((Math.abs(C.vl)-2)/6,0,1):0,.2),s&&(y.boost=Math.min(C.tank,y.boost+n*.13)),C===Jt&&!C.air&&Math.abs(C.vf)>7){for(let a of[-1,1])if(ve()<.35+ko){let o=Math.sin(C.h)*1.4+Math.cos(C.h)*a*.8,l=Math.cos(C.h)*1.4-Math.sin(C.h)*a*.8;hr.spark(C.x+o,C.y+.08,C.z+l,C.vx*.35+(ve()-.5)*2,1.2+ve()*1.8,C.vz*.35+(ve()-.5)*2,.1+ko*.12,.45,[.16,.18,.28],{g:6})}}if(C.landed&&C!==ee&&(Ct.land(),fr=Math.max(fr,.25),C.landed>.45)){let a=Math.round(C.landed*6);Ls(a),Ai("jump",1),Ri("Jump! +"+pe(a)),y.boost=Math.min(C.tank,y.boost+.3),Ps("jump","Jumps earn money too. Longer flight, more euros.",3600)}Pf(Is,t,n,ve);for(let a of Is){let o=Eo(C,a,n,Kf);if(a.toot&&(a.toot=0,Math.hypot(a.x-C.x,a.z-C.z)<40&&Ct.horn()),o===void 0||C!==Jt){y.near.delete(a);continue}o<.85&&o>0&&Math.abs(C.vf)>11&&!y.near.has(a)&&y.t-y.hitT>.8?y.near.set(a,y.t):o>1.5&&y.near.get(a)&&(y.hitT<y.near.get(a)?(y.near.set(a,0),y.chain=Math.min(5,y.chain+1),y.chainT=6,Ls(y.chain),Ri(`Close one! +${pe(y.chain)}`),Ct.coin(y.chain),y.boost=Math.min(C.tank,y.boost+.14)):y.near.set(a,0))}y.chainT>0&&(y.chainT-=n)<=0&&(y.chain=0),S0(n),xb(n),pb(n);let r=C===Jt?1.7:C.bike?1.4:1.05;for(let a of ur){let o=0;for(let l of a.c)if(l.on&&(o++,Math.abs(l.x-C.x)<r&&Math.abs(l.z-C.z)<r&&Math.abs(l.y-C.y-.6)<1.3)){l.on=0,o--,y.coins++,Ls(1),Ai("coin",1),y.boost=Math.min(C.tank,y.boost+.035),y.cc=y.t-(y.ct||0)<.7?Math.min(7,(y.cc||0)+1):0,y.ct=y.t,Ct.coin(y.cc);for(let c=0;c<6;c++)hr.spark(l.x,l.y,l.z,C.vx*.8+(ve()-.5)*4,1+ve()*3,C.vz*.8+(ve()-.5)*4,.15,.42,[1.7,1.05,.28],{g:5})}if(!o&&(a.on=0,a.back=(a.back||14)-n,a.back<=0))if(a.yard)Vi(C.x,C.z)||(a.c.forEach(l=>l.on=1),a.on=1,a.back=0);else{let l=z0(50);l&&(a.c=l.c,a.on=1,a.back=0)}}mb(n,e),jf(n),X0(),y.mode==="play"&&fb(),Se.hopIn>0&&(Se.hopIn-=n),Se.oops>0&&(Se.oops-=n)}var or=(n,t)=>n&&Math.hypot(n.x-C.x,n.z-C.z)<(C===ee?t*.92:t)&&!C.air,ub={car:()=>{C=Jt,y.ride="car"},foot:()=>{C=ee,y.ride="foot",y.bike=-1}};function Yo(n,t){if(y.exit=0,y.jumped=1,y.idle?.(),n==="bike"){let e=C=us[t];if(y.ride="bike",y.bike=t,Math.hypot(e.x-e.home[0],e.z-e.home[1])<.1){e.x-=Math.sin(e.h)*-.75,e.z-=Math.cos(e.h)*-.75;let i=[1,-1].map(s=>e.h+s*Math.PI/2).sort((s,r)=>Math.abs(Gn(s-an))-Math.abs(Gn(r-an)));e.h=i[0]}}else ub[n]();for(let e of[Jt,...us])e.vx=e.vz=e.vf=e.vl=e.steer=0,e.lx=1e9;ee.lx=1e9,ui.dataset.ride=y.ride,y.k=null,n!=="foot"&&(Ct.start_?.(),an=C.h)}function H0(){let n=C,t=Math.cos(n.h),e=-Math.sin(n.h),i=n.bike?.75:1.55,s=(r,a)=>[ns,is].some(o=>o.some(l=>r>l[0]-.34&&r<l[1]+.34&&a>l[2]-.34&&a<l[3]+.34));for(let[r,a]of[[-i,0],[i,0],[-i,1.6],[i,1.6],[0,2.9],[0,-2.9]]){let o=n.x+t*r+Math.sin(n.h)*a,l=n.z+e*r+Math.cos(n.h)*a;if(!s(o,l)){Yo("foot"),Object.assign(ee,{x:o,z:l,y:Hi(o,l).y,h:n.h,vx:0,vz:0,air:!1,down:0}),Ct.click(),y.job?.kind==="taxi"&&(y.job.wait=1);return}}y.exit=0,Ze("There is no room to get out here. Move a little.")}function fb(){if(y.offer=null,C!==ee){if(y.job&&["taxi","race"].includes(y.job.kind))return;y.offer=[C.bike?"Get off":"Get out",()=>{y.exit=1},1];return}Ah(ee);let n=-1,t=2;us.forEach((r,a)=>{let o=Math.hypot(r.x-ee.x,r.z-ee.z);o<t&&(t=o,n=a)});let e=Math.hypot(Jt.x-ee.x,Jt.z-ee.z),i=Lo.door,s=i?Math.hypot(i.x-ee.x,i.z-ee.z):9;i&&s<t&&!(y.leftT&&y.t-y.leftT<.4)?y.offer=["Go in: "+Ye[i.kind].n,()=>Bf(i)]:n>=0?y.offer=["Ride this bike",()=>{Ct.click(),Yo("bike",n)}]:e<3.1&&(y.offer=["Get in the car",()=>{Ct.click(),Yo("car")}])}var db=()=>us.reduce((n,t)=>Math.hypot(t.x-C.x,t.z-C.z)<Math.hypot(n.x-C.x,n.z-C.z)?t:n);function id(){y.mode==="play"&&y.offer&&!y.busy&&y.offer[1]()}at("act").addEventListener("click",id);function W0(){let n=Be.map(i=>({q:i,d:Math.abs((i.ax==="x"?C.z:C.x)-i.c)+Math.max(0,i.a0+Te-(i.ax==="x"?C.x:C.z),(i.ax==="x"?C.x:C.z)-i.a1+Te)})).sort((i,s)=>i.d-s.d)[0].q,t=jt((n.ax==="x"?C.x:C.z)+4,n.a0+Te+3,n.a1-Te-3),e=Math.sign((n.ax==="x"?C.z:C.x)-n.c)||1;Object.assign(Jt,{...Qe(n,t,e*5.5),y:0,h:n.ax==="x"?-Math.PI/2*e:e>0?0:Math.PI,vx:0,vz:0,vf:0,air:!1,pitch:0,roll:0}),Ze("Your car is waiting at the side of the road.")}var Ds=[["Walk to the pizza light",()=>Vt.pizza,()=>y.job?.kind==="pizza"||Y.kinds.pizza],["Deliver the pizza",()=>Vt.pizza,()=>Y.kinds.pizza],["Deliver letters by bike",()=>Vt.mail,()=>Y.kinds.mail],["Go into a coffee shop",()=>No("cafe",C),()=>y.room?.kind==="cafe"||Y.kinds.cafe],["Work a shift in the coffee shop",()=>No("cafe",C),()=>Y.kinds.cafe],["Pay some money to the bank",()=>Vt.bank,()=>Y.paid>0]];function X0(){let n=Ds[Y.step];!n||!n[2]()||(Y.step++,Y.step>1&&(Ls(10),setTimeout(()=>Ri("Step done! +\u20AC10"),900)),Y.step===Ds.length?y.pend={t:5,f:()=>Ze("You know the city now. Open Jobs to see every way to earn, and today's missions.",6500)}:Y.step>1&&(y.pend={t:4.4,f:()=>Ze("Next: "+Ds[Y.step][0].toLowerCase()+". Follow the arrow.",5e3)}),Wn())}function pb(n){let t=y.job;if(!de.on||t?.kind!=="pup")return;let e=Math.hypot(de.x-C.x,de.z-C.z);if(de.seat=0,!t.stage){e<26&&(de.bark-=n)<=0&&(de.bark=1.1+e*.05,Ct.yip(jt(1-e/30,.15,1))),e<(C===ee?2.4:3.6)&&Math.abs(C.vf)<7&&(t.stage=1,Ct.save(),qo(de.x,.8,de.z,20),Ze("You found it! Bring the puppy home. It follows you.",5e3)),e<9&&(de.h+=Gn(Math.atan2(-(C.x-de.x),-(C.z-de.z))-de.h)*(1-Math.exp(-6*n)));return}if(C!==ee){de.seat=1,de.x=C.x,de.z=C.z;return}e>25&&(de.x=C.x+1,de.z=C.z+1);let i=e>1.5?Math.min(7.5,(e-1.2)*4):0;e>.01&&(de.x+=(C.x-de.x)/e*i*n,de.z+=(C.z-de.z)/e*i*n,de.h+=Gn(Math.atan2(-(C.x-de.x),-(C.z-de.z))-de.h)*(1-Math.exp(-8*n))),de.v=i}function mb(n,t){if(y.zoneOut){let e=Vt[y.zoneOut];(!e||Math.hypot(e.x-C.x,e.z-C.z)>8)&&(y.zoneOut=null)}if((y.chase||t&&!Y.won&&Y.due<60)&&or(Vt.bank,4.6)&&y.zoneOut!=="bank"&&Math.abs(C.vf)<9)return $o();if(t){if(t.kind==="race"){if(t.t+=n,t.t<0){Math.ceil(-t.t)!==t.beep&&(t.beep=Math.ceil(-t.t),dr(t.beep||"Go!"),Ct.beep());return}t.go||(t.go=1,dr("Go!"),Ct.beep(1)),or(t.L[t.i],8.5)&&zo();return}if(t.kind==="pup"){t.stage&&or(Vt.pup,4.4)&&zo();return}if(t.left-=n,t.kind==="mail"){or(t.L[t.i],3.6)&&(C===Jt?Ps("mail1","Letters go by bike. Park the car and take one."):zo());return}if(t.left<=0&&t.kind==="pizza"&&t.left<-20)return lr(t.got>0,t.got,t.got?"The last pizzas went cold, but you keep "+pe(t.got)+".":"The pizzas went cold. Try again, and use boost!");or(t.L[t.i],4.4)&&(t.kind==="pizza"||Math.abs(C.vf)<2.5?zo():Ps("stop","Brake and stop inside the light to let your passenger out."));return}if(!y.chase){for(let e of["pizza","race","mail","pup","bank","garage"])if(e!==y.zoneOut&&or(Vt[e],e==="mail"||e==="pup"?3.4:4.2)){if(e==="race"&&C!==Jt){Ps("race0","The race is for cars. Come back with yours.");continue}if(e==="mail"&&C===Jt){Ps("mail0","Letters go by bike. Get out and take one from the stand.");continue}if(e==="pup"&&Math.abs(C.vf)>7)continue;if(e==="bank"||e==="garage"){if(Math.abs(C.vf)>9){Ps("slow","Slow down inside the light to go in.");continue}e==="bank"?$o():$0();return}Yf(e);return}y.zoneOut!=="taxi"&&or(Vt.taxi,4.6)&&(C!==Jt?Ps("taxi0","Passengers want a car. Come back with yours."):Math.abs(C.vf)<2.5?Yf("taxi"):Ps("stop2","Stop inside the yellow light to pick up a passenger."))}}var dr=n=>{let t=at("big");t.textContent=n,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")};function jf(n){if(Y.won)return;if(y.chase)return gb(n);if(!Y.jobs&&!y.job)return;let t=Y.due;Y.due-=n,t>30&&Y.due<=30&&(Ze(`Your ${pe(da)} payment is due in 30 seconds. The bank is the green light.`),Ct.beep()),Y.due<=0&&(y.chase=1,y.chaseT=0,y.caught=0,Ct.play("chase"),Ct.bad(),dr("Payment missed!"),Ze("The debt collectors are after you. Get to the bank, lose them, or hide in a shop!",4500),pr.slice(0,Y.missed?2:1).forEach((e,i)=>{let s=Ne.filter(r=>{let a=Math.hypot(r.x-C.x,r.z-C.z);return a>60&&a<170}).sort(()=>ve()-.5)[i]||Ne[i];Object.assign(e,{x:s.x,z:s.z,y:0,h:Math.atan2(-(C.x-s.x),-(C.z-s.z)),vx:0,vz:0,live:!0,think:0,path:null}),e.m.visible=!0}),Y.missed=(Y.missed||0)+1)}function ca(n){y.chase=0,y.caught=0;for(let t of pr)t.live=!1,t.m.visible=!1;Y.due=n,Ct.play("city"),Wn()}function gb(n){if(y.chaseT+=n,y.room){y.hidT+=n,y.hidT>7&&!y.shift&&(Y.debt+=25,ca(90),dr("They are gone!"),Ze("Good hiding place. The missed payment added a \u20AC25 late fee to your debt.",5e3));return}y.hidT=0;let t=1e9;for(let e of pr)if(e.live){let i=r0(e,C,n,C===Jt?14.6+Y.engine*1.5:C.bike?10:7);t=Math.min(t,i),Eo(C,e,n,Kf);for(let s of Is)Eo(e,s,n)}if(y.near_=t,y.caught=jt(y.caught+(t<(C===Jt?4.6:2.6)&&Math.abs(C.vf)<6.5?n/2.2:-n*.5),0,1),y.caught>=1){let e=Math.min(Y.cash,150),i=40;Y.cash-=e,Y.debt+=i-e,Y.debt<=0&&(Y.debt=0),ca(cr),Jf=1,Ct.crash(),dr("Caught!"),Ze(`They took ${pe(e)} for the debt and added a ${pe(i)} collection fee.`,5e3),Y.debt||cd()}else(y.chaseT>(C===Jt?55:40)||t>120&&y.chaseT>14)&&(Y.debt+=25,ca(75),dr("You lost them!"),Ze("They will be back. The missed payment added a \u20AC25 late fee to your debt.",5e3))}function S0(n){for(let t of Bh){let e=t.w||(t.w={x:0,z:0}),i=t.s,s=Qe(i,t.a,t.side*t.off);e.x=s.x,e.z=s.z;let r=Math.hypot(e.x-C.x,e.z-C.z);if(r>90){if(t.r.R.visible=!1,r>130||ve()<.004)for(let u=0;u<12;u++){let f=ha(Be),d=f.a0+Te+4+ve()*(f.len-2*Te-8),v=ha([-1,1]),g=Qe(f,d,v*8.6),p=Math.hypot(g.x-C.x,g.z-C.z);if(p>45&&p<85&&!Vi(g.x,g.z)){t.s=f,t.a=d,t.side=v;break}}continue}let a=i.a0+Te+1,o=i.a1-Te-1;t.cheer>0?t.cheer-=n:t.y<=.16&&(t.a+=t.dir*1.25*n,(t.a<a||t.a>o)&&(t.dir*=-1,t.a=jt(t.a,a,o)));let l=Math.hypot(e.x-C.x-C.vx*.45,e.z-C.z-C.vz*.45),c=Math.abs((i.ax==="x"?C.z:C.x)-i.c);(l<2.8||r<2.4)&&c>5.6&&t.y<=.16&&Math.abs(C.vf)>1&&(t.vy=7.5,t.y=.2,Ct.jump(),t.a+=Math.sign((i.ax==="x"?e.x-C.x:e.z-C.z)||1)*.2),t.y>.15?(t.vy-=13*n,t.y+=t.vy*n,t.a+=Math.sign((i.ax==="x"?e.x-C.x:e.z-C.z)||1)*2.4*n,t.y<=.15&&(t.y=.15,r<14&&(t.cheer=1.4))):t.y=.15,r<9&&Math.abs(C.vf)>15&&t.cheer<=0&&ve()<.02&&(t.cheer=1.2),t.r.R.visible=r<75,t.r.R.position.set(e.x,t.y,e.z);let h=t.cheer>0?Math.atan2(-(C.x-e.x),-(C.z-e.z)):i.ax==="x"?t.dir>0?-Math.PI/2:Math.PI/2:t.dir>0?Math.PI:0;t.r.R.rotation.y+=Gn(h-t.r.R.rotation.y)*(1-Math.exp(-8*n)),t.r.R.visible&&t.r.update({mode:t.y>.2?"jump":t.cheer>0?"cheer":"run",speed:-2.6,dx:0},n,y.t+t.a)}}function xb(n){for(let t of nd)if(!t.t&&Math.hypot(t.m.position.x-C.x,t.m.position.z-C.z)<1.5&&C.y<.8&&(t.t=8,t.vx=C.vx*1.1+(ve()-.5)*4,t.vz=C.vz*1.1+(ve()-.5)*4,t.vy=4+ve()*3,Ct.land()),t.t>0){t.t-=n;let e=t.m.position;t.vy-=16*n,e.x+=t.vx*n,e.y+=t.vy*n,e.z+=t.vz*n,e.y<.2&&(e.y=.2,t.vy=Math.abs(t.vy)*.35,t.vx*=.7,t.vz*=.7),t.m.rotation.x+=t.vz*n*1.2,t.m.rotation.z-=t.vx*n*1.2,t.t<=0&&(Math.hypot(t.x-C.x,t.z-C.z)<20?t.t=2:(t.t=0,e.set(t.x,.15,t.z),t.m.rotation.set(0,0,0)))}}var an=0,fa=0,Wi=new B,Ph=new B;function w0(n,t,e){n.update({mode:"idle",speed:0,dx:0},t,y.t+e*3);let i=n.R.children[0].children[0],[s,r,a]=[i.children[0],i.children[1],i.children[2]],[o,l,c]=[s.children[1],s.children[2],s.children[3]];for(let f of[r,a])f.rotation.set(1.45,0,0),f.children[1].rotation.x=-1.15;i.rotation.set(.1,0,0),o.rotation.y=e?o.rotation.y:Jt.steer*.45,o.rotation.z=Jt.roll*-1.6;let h=e?0:Jt.steer,u=e&&(Se.oops>0||Jt.air);l.rotation.set(u?2.7:e?.5:1+h*.28,0,u?-.4:.1),c.rotation.set(u?2.7:e?.5:1-h*.28,0,u?.4:-.1),l.children[1].rotation.set(u?.2:.55,0,0),c.children[1].rotation.set(u?.2:.55,0,0)}function sd(n){let t=y.t,e=Jt,i=C===Jt;rn.g.visible=!y.room,rn.g.position.set(e.x,e.y,e.z),rn.g.rotation.set(0,e.h,0,"YXZ");let s=i?Math.sin(t*31)*.0035*(y.k?.gas?1:.5):0;rn.lean.position.y=-Math.sin(e.bob*3)*.045*e.bob+s,rn.lean.rotation.set(e.pitch,0,e.roll,"YXZ"),(e.air||e.on)&&(rn.g.rotation.x=e.pitch,rn.lean.rotation.x=0);for(let g of L0)g.p.rotation.y=g.f?e.steer*.48:0,g.s.rotation.x=e.spin;let r=ls.R,a=i?rn.lean:C.bike?Nh[y.bike].lean:jn;if(r.parent!==a&&a.add(r),r.rotation.set(0,0,0),i)r.position.set(-.31,.1,.52),r.scale.setScalar(.84),w0(ls,n,0);else if(C.bike){let g=jt(Math.abs(C.vf)/4,0,1);y.ped=(y.ped||0)+C.vf*n*1.5*(y.k?.gas?1:0),r.scale.setScalar(1.18),r.position.set(0,.905-.53*1.18+.02,.3),ls.update({mode:"idle",speed:0,dx:0},n,t),ls.ride(C.steer,y.ped,g,y.k?.boost?1:0)}else{let g=ee,p=y.mode==="menu"||g.vf<.35;r.scale.setScalar(1),r.position.set(g.x,g.y,g.z),r.rotation.y=g.h,ls.update({mode:g.down>0?"fall":g.air?"jump":y.mode==="menu"?"wave":p?"idle":"run",speed:g.vf*1.5,dx:0},n,t),ls.footfall&&!g.air&&Ct.step(y.foot_=!y.foot_),y.shift&&ls.hold(1)}us.forEach((g,p)=>{let m=Nh[p],S=Math.hypot(g.x-C.x,g.z-C.z),A=!y.room&&S<70;if(m.g.visible=A,!A)return;let M=g===C;m.g.position.set(g.x,g.y,g.z),m.g.rotation.y=g.h,m.g.rotation.x=g.air||g.on?g.pitch:0,m.lean.rotation.z=M?g.roll:g.home&&Math.abs(g.x-g.home[0])<.01?0:-.16,m.turn.rotation.y=M?g.steer*.5:g.home&&Math.abs(g.x-g.home[0])<.01?0:.5,m.wh[0].rotation.x=m.wh[1].rotation.x=g.spin,m.ped.rotation.x=M?-(y.ped||0):0});for(let g of U0)g.visible=!y.room&&Math.hypot(g.position.x-C.x,g.position.z-C.z)<90;if(Se.in)w0(Se,n,1),Se.R.position.y=.1+Math.max(0,Math.sin(jt(Se.hopIn/.5,0,1)*Math.PI))*.8,Se.R.visible=!0;else{let g=Math.hypot(Se.R.position.x-C.x,Se.R.position.z-C.z);Se.R.visible=g<80,Se.R.visible&&Se.update({mode:"wave",speed:0,dx:0},n,t)}Lh.visible=y.job?.kind==="pizza",On.begin(),Dh.begin(),Ei.R.visible=!y.room&&Math.hypot(Ei.R.position.x-C.x,Ei.R.position.z-C.z)<75,Ei.R.visible&&(Ei.update({mode:y.job?.kind==="pup"&&y.job.stage?"cheer":"wave",speed:0,dx:0},n,t+2),On.put(Ei.R.position.x,.17,Ei.R.position.z,.9,.9,.6));{let g=de,p=g.on&&!y.room,m=g.g;if(m.visible=p,p){let S=g.seat?null:g.v||0,A=g.seat?i?rn.lean:Nh[y.bike]?.lean||jn:jn;m.parent!==A&&A.add(m),g.seat?(i?m.position.set(.31,.52,.3):m.position.set(0,.8,.6),m.rotation.set(0,0,0),m.scale.setScalar(i?1.1:1)):(m.position.set(g.x,Hi(g.x,g.z).y+(S>1?Math.abs(Math.sin(t*13))*.12:0),g.z),m.rotation.set(0,g.h,0),m.scale.setScalar(1.25),On.put(g.x,.17,g.z,.7,.8,.6)),g.tail.rotation.z=Math.sin(t*15)*.7}}if(y.fly){let g=y.fly;g.t+=n*2;let p=Math.min(1,g.t);Vo.visible=g.t<5,Vo.position.set(Ve(g.a[0],g.b[0],p),Ve(g.a[1],g.b[1],p)+Math.sin(p*Math.PI)*1.4,Ve(g.a[2],g.b[2],p)),Vo.rotation.y=p*7,g.t>5&&(y.fly=null)}y.room&&Vf(n,t,On),C===ee&&On.put(ee.x,(y.room?.15:Hi(ee.x,ee.z).y)+.018,ee.z,.85,.85,.7/(1+ee.y*.6)),y.room||us.forEach(g=>{Math.hypot(g.x-C.x,g.z-C.z)<60&&On.put(g.x,Hi(g.x,g.z).y+.018,g.z,.7,1.9,.6,g.h)}),y.room||On.put(e.x,Hi(e.x,e.z).y+.02,e.z,2.5,4.7,.85/(1+(e.y>.3?e.y:0)),e.h);let o=(g,p,m,S,...A)=>{let M=Math.sin(g.h),E=Math.cos(g.h);Dh.put(g.x+M*p+E*m,(g.y||0)+S,g.z+E*p-M*m,...A)};if(i)for(let g of[-.6,.6])o(e,-1.95,g,.57,.8,1,.9,.7,.8);let l=y.k?.brake||!y.k?.gas&&y.mode==="play";if(i)for(let g of[-.53,.53])o(e,1.98,g,.6,l?1.1:.55,1.4,.05,.04,l?1.1:.55);{let g=C,p=g.bike?.6:1.6;g.bike&&(o(g,-.45,0,.8,.7,1,.92,.75,.8),o(g,.62,0,.66,.4,1.3,.05,.04,.7)),ye.headP.value.set(g.x-Math.sin(g.h)*p,g.y+.75,g.z-Math.cos(g.h)*p),ye.headD.value.set(-Math.sin(g.h),-.1+g.pitch,-Math.cos(g.h)).normalize(),ye.headK.value=g===Jt?1:g.bike?.55:0}Is.forEach((g,p)=>{let m=D0[p],S=Math.hypot(g.x-C.x,g.z-C.z);if(m.visible=S<150,!!m.visible&&(m.position.set(g.x,0,g.z),m.rotation.set(0,g.h,g.tilt,"YXZ"),On.put(g.x,.02,g.z,g.w*2.5,g.l*2.35,.85,g.h),S<100)){let A=g.kind==="bus"?.82:g.kind==="van"?.86:.6,M=g.w*.72;for(let E of[-M,M])o(g,-g.l+.02,E,A,.8,1,.9,.72,.8),o(g,g.l+.02,E,g.kind==="bus"?.95:g.kind==="van"?1:.68,g.brake?1:.5,1.4,.05,.04,g.brake?1:.5)}});let c=0;for(let g of pr)if(g.live){g.m.position.set(g.x,g.y,g.z),g.m.rotation.set(g.pitch*.6,g.h,g.roll,"YXZ"),On.put(g.x,.02,g.z,2.5,5.8,.85,g.h);let p=Math.floor(t*5)%2;o(g,-2.2,p?.7:-.7,2.6,3.4,1.8,.16,.06,1.2);for(let m of[-.76,.76])o(g,-2.52,m,.86,1,1,.9,.72,.9);c||(c=1,ye.copP.value.set(g.x,2.7,g.z),ye.copC.value.setRGB(p?3.4:1.2,.1,p?.1:.5))}c||ye.copC.value.setRGB(0,0,0);for(let g of Bh)g.r.R.visible&&g.w&&On.put(g.w.x,.17,g.w.z,.9,.9,.6/(1+g.y));!Se.in&&Se.R.visible&&On.put(Se.R.position.x,.17,Se.R.position.z,.9,.9,.6);for(let g of nd)g.m.position.y<.5&&On.put(g.m.position.x,.17,g.m.position.z,.7,.7,.6);let h=0,u=t*3.4;for(let g of ur)if(g.on)for(let p of g.c)p.on&&h<80&&Math.hypot(p.x-C.x,p.z-C.z)<75&&(la.setMatrixAt(h++,tb.compose(Bn.set(p.x,p.y+Math.sin(t*3+p.x+p.z)*.05,p.z),eb.setFromAxisAngle(ib,u+(p.x+p.z)*.22),nb)),p.y<1.2&&On.put(p.x,.021,p.z,.8,.5,.42));la.count=h,la.instanceMatrix.needsUpdate=!0;let f=y.job,d={};if(!(y.room||y.mode==="menu"))if(f)f.kind!=="pup"?d[{race:"race",taxi:"taxi",mail:"letter",pizza:"drop"}[f.kind]]=f.L[f.i]:f.stage&&(d.pup=Vt.pup),f.kind==="race"&&f.L[f.i+1]&&(d.next=f.L[f.i+1]),(y.chase||!Y.won&&Y.due<60)&&(d.bank=Vt.bank);else if(y.chase)d.bank=Vt.bank;else for(let g in Vt)d[g]=Vt[g];if(!y.room&&y.mode!=="menu"&&f?.kind!=="race"){let g=Ah(C);for(let p in g)d["d_"+p]=g[p]}for(let g in Xo){if(g==="exit"||g==="talk")continue;let p=d[g],m=Xo[g],S=g.startsWith("d_");m.visible=!!p,p&&(m.position.set(p.x,S||Vi(p.x,p.z,8)||g==="letter"||g==="pup"?.15:0,p.z),m.userData.pulse.value=(g===y.zoneOut?.35:S?.6:1)*jt(Math.hypot(p.x-Ge.position.x,p.z-Ge.position.z)/14,.25,1),m.userData.face.position.y=m.userData.y+Math.sin(t*2.2)*(S?.06:.18))}y.track&&Math.hypot(y.track.x-C.x,y.track.z-C.z)<5&&(y.track=null);let v=Ds[Y.step];if(y.goal=y.room?null:y.chase?Vt.bank:f?f.kind==="pup"&&!f.stage?null:f.kind==="mail"&&!C.bike?db():f.kind==="pizza"&&C===ee&&Math.hypot(f.L[f.i].x-C.x,f.L[f.i].z-C.z)>25&&Math.hypot(Jt.x-C.x,Jt.z-C.z)<70?Jt:f.L[f.i]:Y.won?y.track:Y.jobs&&Y.due<45&&Y.cash>=da?Vt.bank:y.track||(v?v[1]():Y.cash>=250?Vt.bank:null),cs.visible=!!y.goal&&y.mode==="play"&&Math.hypot(y.goal.x-C.x,y.goal.z-C.z)>(C===ee?2.6:7),cs.visible){y.wayT=(y.wayT||0)-n,(y.wayT<=0||Math.hypot(y.goal.x-(y.wayG?.x||0),y.goal.z-(y.wayG?.z||0))>1)&&(y.wayT=.4,y.wayG=y.goal,y.way=na(C,y.goal));let g=y.way[0]||y.goal,p=Math.atan2(-(g.x-C.x),-(g.z-C.z));cs.rotation.y+=Gn(p-cs.rotation.y)*(1-Math.exp(-10*n)),cs.scale.setScalar(C===ee?.62:C.bike?.75:1),cs.position.set(C.x,C.y+(C===ee?2:C.bike?2.35:2.75)+Math.sin(t*4)*.06,C.z),cs.material.uniforms.col.value.set(...y.chase?[.2,1.5,.5]:f?{race:[.2,1.4,1.3],taxi:[1.6,1.05,.1],mail:[.3,.8,1.8],pup:[1.6,.5,1]}[f.kind]||[1.7,.5,.12]:y.goal===Vt.bank?[.2,1.5,.5]:y.goal===Vt.mail?[.3,.8,1.8]:y.goal===Vt.pizza?[1.7,.5,.12]:[1.7,1.15,.2])}else y.way=null,y.wayT=0;On.end(),Dh.end(),hr.step(n),sr.position.x=Ge.position.x,sr.position.z=Ge.position.z,y.room||ia.material.uniforms.drift.value.set(C.vx,0,C.vz)}function rd(n){ye.time.value=y.t+20,fr*=Math.exp(-5*n),Jf*=Math.exp(-1.6*n);let t=C,e=Ge.aspect<.8,i=t===ee,s=i?0:jt((Math.abs(t.vf)-8)/18,0,1),r=Math.abs(t.vf)>3&&!t.air?Math.atan2(-t.vx,-t.vz):t.h,o=t.vf<-1.5?t.h:t.h+Gn(r-t.h)*.35;if(i){let m=Gn(t.h-an);y.camSnap?an=y.room?0:t.h:y.lookT<=0&&t.vf>.6&&!y.room&&(an+=m*(1-Math.exp(-1.5*Math.max(0,Math.cos(m*.5)**2)*n))),y.tilt*=y.lookT>0?1:Math.exp(-1.5*n)}else an+=Gn(o-an)*(1-Math.exp(-(y.camSnap?1e3:4.6)*n));let l=(i?e?4.9:4.2:t.bike?e?5.6:4.8:e?7.8:6.9)+s*.8,c=(i?(e?2.35:2)+y.tilt*2.2:t.bike?e?2.7:2.25:e?3.9:3)+s*.15,h=Math.sin(an),u=Math.cos(an),f=l;for(let m=1.5;m<=l;m+=.35){let S=t.x+h*m,A=t.z+u*m;if(ns.some(M=>S>M[0]-.35&&S<M[1]+.35&&A>M[2]-.35&&A<M[3]+.35)){f=Math.max(2.2,m-.3);break}}y.r=f<(y.r||f)||y.camSnap?f:Ve(y.r||f,f,1-Math.exp(-3*n)),f=y.r;let d=i?1.6:t.bike?3.4:5.5,v=i?e?.85:1.05:e?.7:1;Wi.set(t.x+h*f,t.y*.8+c+(l-f)*.25,t.z+u*f),Ph.set(t.x-h*d,t.y*.8+v,t.z-u*d);let g=(e?70:Ge.aspect>1.5?54:60)+s*11+(y.k?.boost?5:0);if(y.room){let m=y.room,S=y.shift,A=y.camSnap?1:1-Math.exp(-5*n);g=e?66:Ge.aspect>1.5?50:58;let M=t.x-m.x,E=t.z-m.z;if(y.rc||=[new B,new B],S)Bn.set(m.x+.1,e?2.15:1.95,m.z+(e?1.5:-.35)),y.rc[0].lerp(Bn,A),Bn.set(m.x+(e?1.75:1.8),e?1:.95,m.z-2.75),y.rc[1].lerp(Bn,A);else{let _=jt(Gn(an),-.65,.65),x=e?4.3:3.8;an=_,Bn.set(jt(m.x+M*.8+Math.sin(_)*x,m.x-3.35,m.x+3.35),2.15+y.tilt,Math.min(t.z+Math.cos(_)*x,m.z+5.2)),y.rc[0].lerp(Bn,A),Bn.set(t.x-Math.sin(_)*1.2,e?.8:1,t.z-1.2),y.rc[1].lerp(Bn,A)}Wi.copy(y.rc[0]),Ph.copy(y.rc[1]);for(let _ of m.front)_.visible=Wi.z<m.z+2.2;m.step.visible=Wi.z>=m.z+2.2}if(y.camSnap=0,y.shift&&(Bn.set(y.room.x+1.75,1.98,y.room.z-1.95).project(Ge),Hf((Bn.x*.5+.5)*innerWidth,(.5-Bn.y*.5)*innerHeight)),y.mode==="menu"||fa<1){let m=1-fa,S=m*m*(3-2*m),A=t.h+Math.PI-.78+Math.sin(y.t*.18)*.07,M=e?5:4.6,E=t.x+Math.sin(A)*M,_=t.z+Math.cos(A)*M,x=e?0:Math.cos(A)*-1.5,T=e?0:-Math.sin(A)*-1.5;Wi.lerp(Bn.set(E,1.35,_),S),Wi.x+=Math.sin(S*Math.PI)*Math.cos(t.h)*3,Wi.z-=Math.sin(S*Math.PI)*Math.sin(t.h)*3,Ph.lerp(Bn.set(t.x+x,e?-.15:.85,t.z+T),S),g=Ve(g,e?56:46,S)}let p=Ih?0:fr;Ge.position.copy(Wi),Ge.position.y+=Math.sin(y.t*47)*p*.22,Ge.position.x+=Math.sin(y.t*61)*p*.16,Ge.up.set(0,1,0),Ge.lookAt(Ph),Ge.rotateZ(Ih?0:t.steer*s*-.018),g=Ve(Ge.fov,g,y.mode==="menu"?1:1-Math.exp(-6*n)),Math.abs(Ge.fov-g)>.01&&(Ge.fov=g,Ge.updateProjectionMatrix()),Cn.uniforms.rush.value=Ih||i?0:jt((Math.abs(t.vf)-13)/11,0,1),Cn.uniforms.hurt.value=Math.max(Jf*.8,y.chase?y.caught*.7:0),$m(Wi.x,Wi.z)}var vb=at("map").getContext("2d"),Go=150;at("map").width=at("map").height=Go*2;var zh={},bn=(n,t)=>{zh[n]!==t&&(zh[n]=t,at(n).textContent=t)},Cs=(n,t,e)=>{let i=n+t;zh[i]!==!!e&&(zh[i]=!!e,at(n).classList.toggle(t,!!e))},ad=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0");function q0(){bn("cash",pe(Y.cash)),bn("debt",Y.won?"Debt free":pe(Y.debt)),bn("due",Y.won?"":y.chase?"Collectors are after you!":!Y.jobs&&!y.job?"Do a job to earn money":`${pe(da)} due in ${ad(Math.max(0,Y.due))}`),Cs("due","hot",y.chase||Y.due<30),at("paid").style.width=jt(1-Y.debt/C0,0,1)*100+"%",at("fuel").style.width=jt(y.boost/C.tank,0,1)*100+"%",bn("kmh",String(Math.round(Math.abs(C.vf)*4.6)));let n=y.job;if(Cs("job","on",n||y.chase||y.shift),y.shift)Cs("job","red",y.shift.t<8),bn("jt",`Shift: ${y.shift.n} served, ${pe(y.shift.got)}`),bn("jv",Math.ceil(y.shift.t)+" s"),at("jb").style.width=jt(y.shift.t/45,0,1)*100+"%";else if(y.chase)bn("jt",y.room?"Hiding from the collectors":"Lose the collectors"),bn("jv",y.near_<1e6&&!y.room?Math.round(y.near_)+" m away":""),at("jb").style.width=y.caught*100+"%",Cs("job","red",1);else if(n)if(Cs("job","red",n.left!==void 0&&n.kind!=="race"&&n.left<6),n.kind==="race")bn("jt",`Race: gate ${Math.min(n.i+1,n.L.length)} of ${n.L.length}`),bn("jv",Math.max(0,n.t).toFixed(1)+" s"),at("jb").style.width=n.i/n.L.length*100+"%";else if(n.kind==="pup"){let a=Math.hypot(de.x-C.x,de.z-C.z);bn("jt",n.stage?"Bring the puppy home":a<12?"Very close! Look around":a<28?"Close. Listen for it":"Find the puppy"),bn("jv",n.stage?"\u20AC45":""),at("jb").style.width=(n.stage?100:jt(1-a/110,.04,1)*100)+"%"}else bn("jt",n.kind==="pizza"?n.L.length>1?`Pizza ${n.i+1} of ${n.L.length}`:"Hot pizza":n.kind==="mail"?`Letter ${n.i+1} of 6`:`Passenger: tip ${n.calm}%`),bn("jv",n.left>0?Math.ceil(n.left)+" s":n.kind==="pizza"?"Getting cold!":"Late"),at("jb").style.width=jt(n.left/n.full,0,1)*100+"%";Cs("quitjob","on",n&&!y.chase);let t=y.offer;Cs("act","on",t),Cs("act","calm",t&&t[2]),t&&bn("acl",y.exit?"Stopping":t[0]);let e=Uo(),i=Ds[Y.step],s=!i&&e.m.find(a=>a[1]<li[a[0]][1]);bn("nt",n||y.chase||y.shift||y.room?"":y.track?"Going to: "+y.track.name:i?"Next: "+i[0]:s?`Today: ${li[s[0]][0]} (${Math.floor(s[1])}/${li[s[0]][1]})`:"");let r=Io();if(bn("bagn",r?`Bag ${r}/${Po()}`:""),T0++,T0%2&&!y.room)return _b()}var T0=0,ci={mail:"#5aa8ff",pup:"#ff8ac4",pizza:"#ff7a3c",taxi:"#ffd23c",race:"#3cf0dc",bank:"#4dffa0",garage:"#b48bff"};function _b(){let n=vb,t=1.9;n.setTransform(2,0,0,2,0,0),n.clearRect(0,0,Go,Go),n.save(),n.beginPath(),n.arc(75,75,73,0,7),n.clip(),n.fillStyle="rgba(14,10,34,.82)",n.fillRect(0,0,Go,Go),n.translate(75,86),n.rotate(an),n.scale(t/2.4,t/2.4),n.translate(-C.x,-C.z),n.lineCap="square",n.fillStyle="rgba(120,110,170,.30)",n.fillRect(Qt.x0,Qt.z0,Qt.x1-Qt.x0,Qt.z1-Qt.z0),n.strokeStyle="#6d63a6",n.lineWidth=13,n.beginPath();for(let i of Be){let s=Qe(i,i.a0),r=Qe(i,i.a1);n.moveTo(s.x,s.z),n.lineTo(r.x,r.z)}if(n.stroke(),y.way){n.strokeStyle=y.chase?"#4dffa0":"#fff",n.lineWidth=5,n.lineJoin="round",n.beginPath(),n.moveTo(C.x,C.z);for(let i of y.way)n.lineTo(i.x,i.z);n.lineTo(y.goal.x,y.goal.z),n.stroke()}let e=(i,s,r,a)=>{let o=i.x-C.x,l=i.z-C.z,c=Math.hypot(o,l),h=82;c>h&&(o*=h/c,l*=h/c),n.fillStyle=s,n.beginPath(),n.arc(C.x+o,C.z+l,r,0,7),n.fill(),a&&(n.strokeStyle="#120c26",n.lineWidth=2.5,n.stroke())};if(y.job?.kind==="pup"&&!y.job.stage){let i=y.job.area;n.fillStyle="rgba(255,120,190,.34)",n.strokeStyle="#ff8ac4",n.lineWidth=3,n.beginPath(),n.arc(i.x,i.z,26,0,7),n.fill(),n.stroke(),Math.hypot(i.x-C.x,i.z-C.z)>70&&e(i,ci.pup,9,1)}!y.job&&!y.chase&&C!==Jt&&e(Jt,"#fff",6,1),y.track&&e(y.track,"#ffd54d",9,1);for(let i of pr)i.live&&e(i,Math.floor(y.t*5)%2?"#ff3b3b":"#fff",7,1);if(y.job&&y.chase&&e(Vt.bank,ci.bank,9,1),y.job)(y.job.kind!=="pup"||y.job.stage)&&e(y.job.L[y.job.i],ci[y.job.kind],9,1);else if(y.chase)e(Vt.bank,ci.bank,9,1);else for(let i in Vt)Vt[i]&&e(Vt[i],ci[i],8,1);n.restore(),n.save(),n.translate(75,86),n.rotate(an-C.h),n.fillStyle="#fff",n.beginPath(),n.moveTo(0,-9),n.lineTo(6.5,7),n.lineTo(0,3.5),n.lineTo(-6.5,7),n.fill(),n.restore(),n.strokeStyle="rgba(200,185,255,.55)",n.lineWidth=2,n.beginPath(),n.arc(75,75,73,0,7),n.stroke()}var Jo=n=>{ui.dataset.screen=n},pa=n=>{y.mode="stop",y.idle?.();for(let t in gn)gn[t]=0;for(let t in hi)hi[t]=0;Jo(n),Ct.duck(!0),Ct.motor(0,-1,0,0)};function Xi(){ui.classList.contains("ready")&&(Jo("play"),y.mode="play",Ct.duck(!1),Oh=performance.now(),Wn())}function od(n){n?(pa("pause"),at("resume").focus({preventScroll:!0})):Xi()}var A0=["Debt grows while you wait. Paying more than the minimum clears it sooner and costs you less.","Interest is the price of borrowing. The smaller the debt, the less interest you pay.","Late fees make a debt bigger. Paying on time is the cheapest way.","Spending on something that helps you earn more can pay for itself. Spending on paint is just fun.","Keep a little cash back for surprises, so that a surprise does not become a new debt."];function $o(n){!y.room&&!n&&(y.zoneOut="bank"),C.vx*=.2,C.vz*=.2,pa("bank"),Ct.cash(),Qf(),at("btip").textContent=A0[(Y.jobs+(Y.missed||0))%A0.length],(at("payall").disabled?at("leave"):at("payall")).focus({preventScroll:!0})}function Qf(){at("bd").textContent=pe(Y.debt),at("bc").textContent=pe(Y.cash);let n=Math.min(da,Y.debt),t=Math.min(Y.cash,Y.debt);at("paymin").textContent="Pay "+pe(n),at("paymin").disabled=Y.cash<n||!Y.debt,at("payall").textContent=t>0?"Pay "+pe(t):"No cash yet",at("payall").disabled=t<=0,at("paymin").hidden=t===n,at("bn").textContent=Y.won?"You owe nothing. Well done.":`At least ${pe(n)} is due every ${cr/60} minutes. If you pay less, the clock keeps running.`}function ld(n){if(n=Math.min(n,Y.cash,Y.debt),n<=0)return;Y.cash-=n,Y.debt-=n,Y.paid+=n,Ai("pay",n),Ct.win();let t=n>=Math.min(da,Y.debt+n)||y.chase&&!Y.cash;if(Y.debt<=0)return Y.debt=0,y.chase&&ca(cr),cd();if(t){let e=Math.round(Y.debt*.02);Y.debt+=e,y.chase&&ca(cr),Y.due=cr,at("bn").textContent=`Thank you. Interest of ${pe(e)} (2%) was added to what is left. Next payment in ${ad(cr)}.`;let i=at("bn").textContent;Qf(),at("bn").textContent=i}else Qf();Wn()}function cd(){Y.won=1,Wn(),pa("win"),Ct.win(),at("wt").textContent=ad(Y.time),at("we").textContent=pe(Y.earned),at("wj").textContent=Y.jobs,qo(C.x,3,C.z,160),at("wgo").focus({preventScroll:!0})}function Y0(n){let t=Math.floor(Y.biz[n]);Y.biz[n]-=t,Ls(t),t&&(Ct.cash(),Ri("+"+pe(t)))}function yb(n,t,e){Y.jobs++,Y.kinds[n]=(Y.kinds[n]||0)+1,t&&(Ls(t),Ri("+"+pe(t)),Ct.win()),Ze(e,4600),X0(),Wn()}function Vh(){if(y.mode!=="play"||y.shift||y.busy)return;let n=Uo(),t=(a,o)=>({b:"Go",last:1,go(){let l=o();l&&(y.room&&ar(),y.track={x:l.x,z:l.z,name:a},Xi(),Ze(`Follow the arrow to: ${a.toLowerCase()}.${y.job?" Finish your job first.":""}`))}}),e=a=>()=>No(a,C),i=Object.keys(Y.biz),s=i.reduce((a,o)=>a+Math.floor(Y.biz[o]),0),r=Object.values(Ye).filter(a=>a.biz).length;Eh({title:"Jobs",color:"#53f0d6",leave:"Back to the city",again:()=>Mb(),rows:["Today's missions",...n.m.map(([a,o])=>{let[l,c,h]=li[a];return{n:l,s:o>=c?"Done":`${Math.floor(o)} of ${c}, pays ${pe(h)}`,bar:o/c}}),"Ways to earn",{n:"Pizza delivery",s:"About \u20AC60. By car or bike.",dot:ci.pizza,...t("Pizza delivery",()=>Vt.pizza)},{n:"Letters by bike",s:"About \u20AC48. Six stops.",dot:ci.mail,...t("Letters by bike",()=>Vt.mail)},{n:"Coffee shop shift",s:"About \u20AC35. Serve the customers.",dot:Ye.cafe.c,...t("Coffee shop",e("cafe"))},{n:"Taxi",s:"About \u20AC60. Drive gently for the tip.",dot:ci.taxi,...t("Taxi passenger",()=>Vt.taxi)},{n:"Lost puppy",s:"\u20AC45. Look and listen.",dot:ci.pup,...t("Lost puppy",()=>Vt.pup)},{n:"City race",s:"Up to \u20AC90. In the open yard.",dot:ci.race,...t("City race",()=>Vt.race)},{n:"Buy and sell",s:"Buy goods here, sell them to the shops that need them.",dot:Ye.market.c,...t("Mini market",e("market"))},{n:"Arcade machine",s:"Up to \u20AC30, every two minutes.",dot:Ye.arcade.c,...t("Arcade",e("arcade"))},{n:"Own a shop",s:`You own ${i.length} of ${r}. The book shop is the cheapest, ${pe(Ye.books.biz)}.`,dot:Ye.books.c,...t("Book shop",e("books"))},"Your things",{n:"Your car",s:"Have it brought to you.",b:"Bring",last:1,off:C===Jt||y.room||y.job?.kind==="race",go(){W0(),Xi()}},{n:"Garage",s:"A faster car, new paint.",dot:ci.garage,...t("Garage",()=>Vt.garage)},{n:"Clothes shop",s:"New looks for your robot.",dot:Ye.clothes.c,...t("Clothes shop",e("clothes"))},Y.phone?{n:"Pay the bank by phone",s:Y.won?"You owe nothing.":`You owe ${pe(Y.debt)}.`,b:"Open",last:1,off:Y.won,go:()=>$o(1)}:{n:"Bank",s:"Pay the debt before the time runs out.",dot:ci.bank,...t("Bank",()=>Vt.bank)},i.length?{n:"Your tills",s:Y.phone?"Collect everything with your phone.":"Visit your shops to collect, or buy a smartphone.",b:"Take "+pe(s),off:!Y.phone||!s,go(){i.forEach(Y0)}}:null]})}var Mb=()=>{y.mode="play",Vh(),y.mode="stop"};function $0(){y.zoneOut="garage",C.vx*=.2,C.vz*=.2,pa("garage"),Ct.click(),td(),at("leave2").focus({preventScroll:!0})}function td(){at("gc").textContent=pe(Y.cash);let n=at("ups");n.textContent="";for(let e in _0){let[i,s,r]=_0[e],a=Y[e],o=document.createElement("button"),l=a>=r.length;o.innerHTML=`<b>${i}</b><small>${s}</small><i>${r.map((c,h)=>`<u class="${h<a?"f":""}"></u>`).join("")}</i><em>${l?"Best":pe(r[a])}</em>`,o.disabled=l||Y.cash<r[a],o.onclick=()=>{Y.cash-=r[a],Y[e]++,Fh(),Ct.power(),Wn(),td()},n.append(o)}let t=at("paints");t.textContent="",I0.forEach(([e,...i],s)=>{let r=document.createElement("button"),a=Y.own.includes(s);r.style.setProperty("--c",`rgb(${i.map(o=>Math.round(Math.sqrt(o)*255))})`),r.setAttribute("aria-label",e+(a?"":", \u20AC20")),r.title=e,r.className=s===Y.paint?"sel":"",r.innerHTML=a?"":"<span>\u20AC20</span>",r.disabled=!a&&Y.cash<20,r.onclick=()=>{a||(Y.cash-=20,Y.own.push(s)),Y.paint=s,Fh(),Ct.click(),Wn(),td(),uh()},t.append(r)})}function hd(){y.room&&ar(),y.shift=null,ui.classList.remove("work"),Yo("foot");let n=Vt.pizza.a-8,t=Qe(Vt.pizza.s,n,7.7);Object.assign(ee,{x:t.x,z:t.z,y:.15,h:Math.atan2(-(Vt.pizza.x-t.x),-(Vt.pizza.z-t.z)),vx:0,vz:0,vf:0,air:!1,down:0}),Object.assign(Jt,{...Qe(Vt.pizza.s,n-5.2,5.5),y:0,h:-Math.PI/2,vx:0,vz:0,vf:0,vl:0,steer:0,air:!1,pitch:0,roll:0}),us.forEach(e=>{[e.x,e.z,e.h]=e.home,e.y=.15}),an=ee.h,y.job=null,y.boost=1,y.chase=0,y.track=null,y.offer=null,de.on=0}function ud(){let n=Y.jobs>0||Y.earned>0;at("go").textContent=n?"Keep playing":"Play",at("new").hidden=!n,at("status").textContent=n?Y.won?`Debt free, with ${pe(Y.cash)} in your pocket.`:`You still owe ${pe(Y.debt)} and have ${pe(Y.cash)}.`:""}var Hh=0;function fd(){!ui.classList.contains("ready")||y.mode==="play"||(Ct.start(),Ct.click(),Jo("play"),y.mode="play",Hh=1,Ct.play("city"),Y.step?Ze(Ds[Y.step]?"Next: "+Ds[Y.step][0].toLowerCase()+". Follow the arrow.":"Open Jobs to see every way to earn.",5e3):Ze(ua?"Slide your left thumb to walk. Go to the orange light for your first job.":"Walk with WASD or the arrow keys. Go to the orange light for your first job.",7e3),Oh=performance.now())}at("go").onclick=fd;at("new").onclick=()=>{Y=P0(),Wn(),Fh(),kh(),Gh(),Zo(),O0(),ud(),fd()};at("jobsb").onclick=()=>Vh();at("scx").onclick=Xi;at("lstop").addEventListener("pointerdown",n=>{n.preventDefault(),Ch()});at("pause").onclick=()=>y.mode==="play"&&od(!0);at("resume").onclick=at("leave").onclick=at("leave2").onclick=at("wgo").onclick=Xi;at("paymin").onclick=()=>ld(da);at("payall").onclick=()=>ld(1e9);at("quit").onclick=()=>{y.job&&y.job.kind==="taxi"&&Gh(),y.job?.kind==="pup"&&Zo(),y.chase&&ca(60),Ct.stop(),Ct.duck(!1),hd(),fa=0,Hh=0,y.mode="menu",ud(),Jo("menu"),Wn()};at("reload").onclick=()=>location.reload();at("quitjob").onclick=()=>{y.job&&lr(0,0,"Job dropped. Pick another one whenever you like.")};at("unstick").onclick=()=>{if(y.room)return ar(),Xi();let n=Ne.slice().sort((t,e)=>Math.hypot(t.x-C.x,t.z-C.z)-Math.hypot(e.x-C.x,e.z-C.z))[0];Object.assign(C,{x:n.x+(C===Jt?0:8.2),z:n.z+(C===Jt?0:8.2),y:.15,vx:0,vz:0,air:!1}),Xi()};for(let n of document.querySelectorAll(".mute"))n.onclick=()=>{let t=Ct.toggle();document.querySelectorAll(".mute").forEach(e=>{e.setAttribute("aria-pressed",!t),e.textContent=t?"Sound on":"Sound off"})};document.addEventListener("visibilitychange",()=>{document.hidden?(y.mode==="play"&&od(!0),Ct.sleep(!0)):Ct.sleep(!1)});addEventListener("resize",()=>{rn&&jr()});Nf({get G$(){return Y},S:y,foot:ee,get M$(){return Xo},quick:lh,say:Ze,pop:Ri,big:dr,earn:Ls,keep:Wn,bank:$o,stop:pa,closeAll:Xi,dressUp:ed,outfit:kh,collect:Y0,worked:yb,track:Ai,hide(){y.hidT=0,Ze("They did not see you go in. Wait here a moment.",3500)}});var Oh=0,Oo=0,Bo=0;function Z0(n){if(y.mode==="stop")return;Hh&&(fa=Ih?1:Math.min(1,fa+n/1.3));let t=Math.max(1,Math.ceil(n/.02));for(let e=0;e<t&&(y.mode==="play"||y.mode==="menu");e++)V0(n/t);rd(n),sd(n),y.mode==="play"&&(q0(),Ct.motor(C===Jt?Math.abs(C.vf):0,C!==Jt?-1:y.k?.gas?1:0,C.air||C!==Jt?0:ko,y.chase?jt(1.2-y.near_/90,.15,1):0))}function J0(n){if(requestAnimationFrame(J0),!ui.classList.contains("ready"))return;let t=n-Oh;Oh=n;let e=jt(t/1e3,.001,.05);y.mode!=="stop"&&(Z0(e),uh(),t<200&&(Oo=Ve(Oo||t,t,.04),++Bo>70&&(Oo>24&&Pn.ratio>.62?(Pn.ratio=Math.max(.6,Pn.ratio*.86),jr(),Bo=0):Oo>27&&Pn.wet?(Pn.wet=!1,Bo=0):Oo<13&&Pn.ratio<Pn.max&&Bo>400&&(Pn.ratio=Math.min(Pn.max,Pn.ratio*1.1),jr(),Bo=0))))}var bb=["road_c","road_n","road_m","pave_c","pave_n","brick_c","brick_n","brickw_c","brickw_n","conc_c","conc_n","plast_c","plast_n","win_c","shop_c","sign_c","city_env"],E0=["street0","street1","street2"];async function Sb(){try{let[n,t]=await Promise.all([Promise.all(E0.map(_o)),Promise.all(["props","props_city","props_drive","props_life","props_wear"].map(_o)),...bb.map(vo),...E0.map(e=>vo(e+"_lm"))]);ob(n,t),hd(),Gh(),Zo(),jr(),ud(),y.k=null,rd(.016),sd(.016),ui.classList.add("ready"),at("load").hidden=!0,lh||setTimeout(zf,2500)}catch(n){console.error(n),at("loadt").textContent="The game did not finish loading. Check your connection and try again.",at("reload").hidden=!1}}es&&ui.classList.add("touch");lh&&(window.game={dress:kh,get camH(){return an},life:Xf,act:id,ways:Vh,ride:Yo,getOff:H0,foot:ee,carB:Jt,bikes:us,newPup:Zo,get pup(){return de},STEPS:Ds,bring:W0,S:y,get me(){return C},get G$(){return Y},step:V0,advance:Z0,view:rd,place:sd,draw:uh,camera:Ge,Q:Pn,resize:jr,go:fd,start:Yf,SPOT:Vt,get traffic(){return Is},get vans(){return pr},K:gn,touchK:hi,spawn:hd,bank:$o,garage:$0,pay:ld,win:cd,closeAll:Xi,money:jf,route:na,renderer:Fn,GATES:B0,rows:ur,hud:q0,set intro(n){fa=n,Hh=1},set cam(n){an=n},stop:pa,peds:Bh,U:ye,film:Cn});Jo("menu");Sb().then(()=>{location.hash!=="#test"&&requestAnimationFrame(J0)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
