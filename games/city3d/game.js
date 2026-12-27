var Us,Is,Os,zs,Ha,Fs,Om=Object.defineProperty,zm=(e,t)=>{for(var i in t)Om(e,i,{get:t[i],enumerable:!0})},Fm=0,wu=1,km=2,qo=1,Bm=2,Bs=3,Ar=0,Mi=1,Oi=2,Wa=0,Gs=1,Bl=2,Au=3,Ru=4,Gm=5,Xa=100,Vm=101,Hm=102,Wm=103,Xm=104,jm=200,qm=201,Ym=202,Zm=203,Cu=204,Pu=205,Km=206,$m=207,Jm=208,Qm=209,eg=210,tg=211,ig=212,rg=213,ag=214,Gl=0,Vl=1,Hl=2,Vs=3,Wl=4,Xl=5,jl=6,ql=7,Lu=0,sg=1,og=2,fr=0,Nu=1,Du=2,Uu=3,Iu=4,Ou=5,zu=6,Fu=7,ku=300,Zr=301,ma=302,Yo=303,Zo=304,Hs=1e3,mr=1001,Yl=1002,It=1003,Zl=1004,Bu=1005,Si=1006,ng=1007,Kr=1008,Hi=1009,Gu=1010,Vu=1011,Ws=1012,Kl=1013,gr=1014,zi=1015,Ki=1016,$l=1017,Jl=1018,ja=1020,Hu=35902,Wu=35899,Xu=1021,ju=1022,$i=1023,Rr=1026,Cr=1027,Ql=1028,eh=1029,ga=1030,th=1031,ih=1033,Ko=33776,$o=33777,Jo=33778,Qo=33779,rh=35840,ah=35841,sh=35842,oh=35843,nh=36196,lh=37492,hh=37496,ch=37488,uh=37489,en=37490,dh=37491,ph=37808,fh=37809,mh=37810,gh=37811,vh=37812,_h=37813,xh=37814,yh=37815,Mh=37816,Sh=37817,bh=37818,Eh=37819,Th=37820,wh=37821,Ah=36492,Rh=36494,Ch=36495,Ph=36283,Lh=36284,tn=36285,Nh=36286,rn=2300,Dh=2301,Uh=2302,qu=2303,Yu=2400,Zu=2401,Ku=2402,lg=3200,$u=0,hg=1,Pr="",Ri="srgb",Xs="srgb-linear",an="linear",Tt="srgb",Ih=7680,cg=519,ug=512,dg=513,pg=514,Ju=515,fg=516,mg=517,Qu=518,ed=519,gg=35044,td=35048,id="300 es",Ji=2e3,sn=2001;function vg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var _g={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_g.Float16Array=Float16Array);function xg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function js(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function yg(){let e=js("canvas");return e.style.display="block",e}var rd={},qa=null;function ad(...e){let t="THREE."+e.shift();qa?qa("log",t,...e):console.log(t,...e)}function sd(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Xe(...e){e=sd(e);let t="THREE."+e.shift();if(qa)qa("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function je(...e){e=sd(e);let t="THREE."+e.shift();if(qa)qa("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Lr(...e){let t=e.join(" ");t in rd||(rd[t]=!0,Xe(...e))}function Mg(e,t,i){return new Promise(function(r,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:r()}}setTimeout(s,i)})}var Sg={[Gl]:Gl,[Hl]:jl,[Wl]:Wl,[Vs]:Xl,[Vl]:Vl,[jl]:Hl,[ql]:ql,[Xl]:Vs},va=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,qs=Math.PI/180,Ys=180/Math.PI;function _a(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(gi[e&255]+gi[e>>8&255]+gi[e>>16&255]+gi[e>>24&255]+"-"+gi[t&255]+gi[t>>8&255]+"-"+gi[t>>16&15|64]+gi[t>>24&255]+"-"+gi[i&63|128]+gi[i>>8&255]+"-"+gi[i>>16&255]+gi[i>>24&255]+gi[r&255]+gi[r>>8&255]+gi[r>>16&255]+gi[r>>24&255]).toLowerCase()}function nt(e,t,i){return Math.max(t,Math.min(i,e))}function Oh(e,t){return(e%t+t)%t}function bg(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Eg(e,t,i){return e!==t?(i-e)/(t-e):0}function Zs(e,t,i){return(1-i)*e+i*t}function Tg(e,t,i,r){return Zs(e,t,1-Math.exp(-i*r))}function wg(e,t=1){return t-Math.abs(Oh(e,t*2)-t)}function Ag(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Rg(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Cg(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Pg(e,t){return e+Math.random()*(t-e)}function Lg(e){return e*(.5-Math.random())}function Ng(e){e!==void 0&&(od=e);let t=od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dg(e){return e*qs}function Ug(e){return e*Ys}function Ig(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Og(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function on(e){return Math.pow(2,Math.floor(Math.log2(e)))}function zg(e,t,i,r,a){let s=Math.cos,o=Math.sin,n=s(i/2),l=o(i/2),h=s((t+r)/2),c=o((t+r)/2),u=s((t-r)/2),d=o((t-r)/2),g=s((r-t)/2),_=o((r-t)/2);switch(a){case"XYX":e.set(n*c,l*u,l*d,n*h);break;case"YZY":e.set(l*d,n*c,l*u,n*h);break;case"ZXZ":e.set(l*u,l*d,n*c,n*h);break;case"XZX":e.set(n*c,l*_,l*g,n*h);break;case"YXY":e.set(l*g,n*c,l*_,n*h);break;case"ZYZ":e.set(l*_,l*g,n*c,n*h);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function zh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=zh(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function ld(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=zh(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Fg={DEG2RAD:qs,RAD2DEG:Ys,generateUUID:_a,clamp:nt,euclideanModulo:Oh,mapLinear:bg,inverseLerp:Eg,lerp:Zs,damp:Tg,pingpong:wg,smoothstep:Ag,smootherstep:Rg,randInt:Cg,randFloat:Pg,randFloatSpread:Lg,seededRandom:Ng,degToRad:Dg,radToDeg:Ug,isPowerOfTwo:Ig,ceilPowerOfTwo:Og,floorPowerOfTwo:on,setQuaternionFromProperEuler:zg,normalize:ld,denormalize:nd},me=(Us=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=nt(this.x,t.x,i.x),this.y=nt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=nt(this.x,t,i),this.y=nt(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(nt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(nt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),s=this.x-t.x,o=this.y-t.y;return this.x=s*r-o*a+t.x,this.y=s*a+o*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Us.prototype.isVector2=!0,Us),$r=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let n=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[s+0],d=a[s+1],g=a[s+2],_=a[s+3];if(c!==_||n!==u||l!==d||h!==g){let p=n*u+l*d+h*g+c*_;p<0&&(u=-u,d=-d,g=-g,_=-_,p=-p);let f=1-o;if(p<.9995){let m=Math.acos(p),T=Math.sin(m);f=Math.sin(f*m)/T,o=Math.sin(o*m)/T,n=n*f+u*o,l=l*f+d*o,h=h*f+g*o,c=c*f+_*o}else{n=n*f+u*o,l=l*f+d*o,h=h*f+g*o,c=c*f+_*o;let m=1/Math.sqrt(n*n+l*l+h*h+c*c);n*=m,l*=m,h*=m,c*=m}}e[t]=n,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],n=i[r+1],l=i[r+2],h=i[r+3],c=a[s],u=a[s+1],d=a[s+2],g=a[s+3];return e[t]=o*g+h*c+n*d-l*u,e[t+1]=n*g+h*u+l*c-o*d,e[t+2]=l*g+h*d+o*u-n*c,e[t+3]=h*g-o*c-n*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,n=Math.sin,l=o(i/2),h=o(r/2),c=o(a/2),u=n(i/2),d=n(r/2),g=n(a/2);switch(s){case"XYZ":this._x=u*h*c+l*d*g,this._y=l*d*c-u*h*g,this._z=l*h*g+u*d*c,this._w=l*h*c-u*d*g;break;case"YXZ":this._x=u*h*c+l*d*g,this._y=l*d*c-u*h*g,this._z=l*h*g-u*d*c,this._w=l*h*c+u*d*g;break;case"ZXY":this._x=u*h*c-l*d*g,this._y=l*d*c+u*h*g,this._z=l*h*g+u*d*c,this._w=l*h*c-u*d*g;break;case"ZYX":this._x=u*h*c-l*d*g,this._y=l*d*c+u*h*g,this._z=l*h*g-u*d*c,this._w=l*h*c+u*d*g;break;case"YZX":this._x=u*h*c+l*d*g,this._y=l*d*c+u*h*g,this._z=l*h*g-u*d*c,this._w=l*h*c-u*d*g;break;case"XZY":this._x=u*h*c-l*d*g,this._y=l*d*c-u*h*g,this._z=l*h*g+u*d*c,this._w=l*h*c+u*d*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],n=t[9],l=t[2],h=t[6],c=t[10],u=i+o+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-n)*d,this._y=(a-l)*d,this._z=(s-r)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(h-n)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+l)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(a-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(n+h)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(s-r)/d,this._x=(a+l)/d,this._y=(n+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,n=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*n,this._y=r*h+s*n+a*o-i*l,this._z=a*h+s*l+i*n-r*o,this._w=s*h-i*o-r*n-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let n=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);n=Math.sin(n*l)/h,t=Math.sin(t*l)/h,this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+s*t,this._onChangeCallback()}else this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=(Is=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(hd.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[3]*r+s[6]*a,this.y=s[1]*i+s[4]*r+s[7]*a,this.z=s[2]*i+s[5]*r+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=t.elements,o=1/(s[3]*i+s[7]*r+s[11]*a+s[15]);return this.x=(s[0]*i+s[4]*r+s[8]*a+s[12])*o,this.y=(s[1]*i+s[5]*r+s[9]*a+s[13])*o,this.z=(s[2]*i+s[6]*r+s[10]*a+s[14])*o,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,s=t.x,o=t.y,n=t.z,l=t.w,h=2*(o*a-n*r),c=2*(n*i-s*a),u=2*(s*r-o*i);return this.x=i+l*h+o*u-n*c,this.y=r+l*c+n*h-s*u,this.z=a+l*u+s*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a,this.y=s[1]*i+s[5]*r+s[9]*a,this.z=s[2]*i+s[6]*r+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=nt(this.x,t.x,i.x),this.y=nt(this.y,t.y,i.y),this.z=nt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=nt(this.x,t,i),this.y=nt(this.y,t,i),this.z=nt(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(nt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,s=t.z,o=i.x,n=i.y,l=i.z;return this.x=a*l-s*n,this.y=s*o-r*l,this.z=r*n-a*o,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Fh.copy(this).projectOnVector(t),this.sub(Fh)}reflect(t){return this.sub(Fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(nt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Is.prototype.isVector3=!0,Is),Fh=new B,hd=new $r,tt=(Os=class{constructor(t,i,r,a,s,o,n,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,o,n,l,h)}set(t,i,r,a,s,o,n,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=n,c[3]=i,c[4]=s,c[5]=l,c[6]=r,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,o=r[0],n=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],g=r[5],_=r[8],p=a[0],f=a[3],m=a[6],T=a[1],w=a[4],y=a[7],A=a[2],M=a[5],v=a[8];return s[0]=o*p+n*T+l*A,s[3]=o*f+n*w+l*M,s[6]=o*m+n*y+l*v,s[1]=h*p+c*T+u*A,s[4]=h*f+c*w+u*M,s[7]=h*m+c*y+u*v,s[2]=d*p+g*T+_*A,s[5]=d*f+g*w+_*M,s[8]=d*m+g*y+_*v,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],o=t[4],n=t[5],l=t[6],h=t[7],c=t[8];return i*o*c-i*n*h-r*s*c+r*n*l+a*s*h-a*o*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],o=t[4],n=t[5],l=t[6],h=t[7],c=t[8],u=c*o-n*h,d=n*l-c*s,g=h*s-o*l,_=i*u+r*d+a*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/_;return t[0]=u*p,t[1]=(a*h-c*r)*p,t[2]=(n*r-a*o)*p,t[3]=d*p,t[4]=(c*i-a*l)*p,t[5]=(a*s-n*i)*p,t[6]=g*p,t[7]=(r*l-h*i)*p,t[8]=(o*i-r*s)*p,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,s,o,n){let l=Math.cos(s),h=Math.sin(s);return this.set(r*l,r*h,-r*(l*o+h*n)+o+t,-a*h,a*l,-a*(-h*o+l*n)+n+i,0,0,1),this}scale(t,i){return Lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(t,i)),this}rotate(t){return Lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-t)),this}translate(t,i){return Lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Os.prototype.isMatrix3=!0,Os),kh=new tt,cd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kg(){let e={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(a,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(a.r=Nr(a.r),a.g=Nr(a.g),a.b=Nr(a.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(a.r=Ya(a.r),a.g=Ya(a.g),a.b=Ya(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Pr?an:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,o){return a.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Xs]:{primaries:t,whitePoint:r,transfer:an,toXYZ:cd,fromXYZ:ud,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:t,whitePoint:r,transfer:Tt,toXYZ:cd,fromXYZ:ud,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),e}var ft=kg();function Nr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ya(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Za,Bg=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Za===void 0&&(Za=js("canvas")),Za.width=e.width,Za.height=e.height;let r=Za.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Za}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Nr(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Nr(t[i]/255)*255):t[i]=Nr(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gg=0,Bh=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=_a(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Gh(r[s].image)):a.push(Gh(r[s]))}else a=Gh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Gh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Bg.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Vg=0,Vh=new B,Fi=class zl extends va{constructor(t=zl.DEFAULT_IMAGE,i=zl.DEFAULT_MAPPING,r=mr,a=mr,s=Si,o=Kr,n=$i,l=Hi,h=zl.DEFAULT_ANISOTROPY,c=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=_a(),this.name="",this.source=new Bh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=n,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Xe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Xe(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case mr:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case mr:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fi.DEFAULT_IMAGE=null,Fi.DEFAULT_MAPPING=ku,Fi.DEFAULT_ANISOTROPY=1;var Dt=(zs=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=this.w,o=t.elements;return this.x=o[0]*i+o[4]*r+o[8]*a+o[12]*s,this.y=o[1]*i+o[5]*r+o[9]*a+o[13]*s,this.z=o[2]*i+o[6]*r+o[10]*a+o[14]*s,this.w=o[3]*i+o[7]*r+o[11]*a+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=nt(t.w,-1,1);this.w=2*Math.acos(i);let r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,a,s,o=t.elements,n=o[0],l=o[4],h=o[8],c=o[1],u=o[5],d=o[9],g=o[2],_=o[6],p=o[10];if(Math.abs(l-c)<.01&&Math.abs(h-g)<.01&&Math.abs(d-_)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+g)<.1&&Math.abs(d+_)<.1&&Math.abs(n+u+p-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let m=(n+1)/2,T=(u+1)/2,w=(p+1)/2,y=(l+c)/4,A=(h+g)/4,M=(d+_)/4;return m>T&&m>w?m<.01?(r=0,a=.707106781,s=.707106781):(r=Math.sqrt(m),a=y/r,s=A/r):T>w?T<.01?(r=.707106781,a=0,s=.707106781):(a=Math.sqrt(T),r=y/a,s=M/a):w<.01?(r=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),r=A/s,a=M/s),this.set(r,a,s,i),this}let f=Math.sqrt((_-d)*(_-d)+(h-g)*(h-g)+(c-l)*(c-l));return Math.abs(f)<.001&&(f=1),this.x=(_-d)/f,this.y=(h-g)/f,this.z=(c-l)/f,this.w=Math.acos((n+u+p-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=nt(this.x,t.x,i.x),this.y=nt(this.y,t.y,i.y),this.z=nt(this.z,t.z,i.z),this.w=nt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=nt(this.x,t,i),this.y=nt(this.y,t,i),this.z=nt(this.z,t,i),this.w=nt(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(nt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zs.prototype.isVector4=!0,zs),Hg=class extends va{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Fi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let o=this.textures[a],n=o.images?o.images[0]:o.image;n.width=e,n.height=t,n.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=n.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Bh(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qi=class extends Hg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},dd=class extends Fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wg=class extends Fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Nt=(Ha=class{constructor(t,i,r,a,s,o,n,l,h,c,u,d,g,_,p,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,o,n,l,h,c,u,d,g,_,p,f)}set(t,i,r,a,s,o,n,l,h,c,u,d,g,_,p,f){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=s,m[5]=o,m[9]=n,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=g,m[7]=_,m[11]=p,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ha().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Ka.setFromMatrixColumn(t,0).length(),s=1/Ka.setFromMatrixColumn(t,1).length(),o=1/Ka.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,o=Math.cos(r),n=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*c,g=o*u,_=n*c,p=n*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=g+_*h,i[5]=d-p*h,i[9]=-n*l,i[2]=p-d*h,i[6]=_+g*h,i[10]=o*l}else if(t.order==="YXZ"){let d=l*c,g=l*u,_=h*c,p=h*u;i[0]=d+p*n,i[4]=_*n-g,i[8]=o*h,i[1]=o*u,i[5]=o*c,i[9]=-n,i[2]=g*n-_,i[6]=p+d*n,i[10]=o*l}else if(t.order==="ZXY"){let d=l*c,g=l*u,_=h*c,p=h*u;i[0]=d-p*n,i[4]=-o*u,i[8]=_+g*n,i[1]=g+_*n,i[5]=o*c,i[9]=p-d*n,i[2]=-o*h,i[6]=n,i[10]=o*l}else if(t.order==="ZYX"){let d=o*c,g=o*u,_=n*c,p=n*u;i[0]=l*c,i[4]=_*h-g,i[8]=d*h+p,i[1]=l*u,i[5]=p*h+d,i[9]=g*h-_,i[2]=-h,i[6]=n*l,i[10]=o*l}else if(t.order==="YZX"){let d=o*l,g=o*h,_=n*l,p=n*h;i[0]=l*c,i[4]=p-d*u,i[8]=_*u+g,i[1]=u,i[5]=o*c,i[9]=-n*c,i[2]=-h*c,i[6]=g*u+_,i[10]=d-p*u}else if(t.order==="XZY"){let d=o*l,g=o*h,_=n*l,p=n*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+p,i[5]=o*c,i[9]=g*u-_,i[2]=_*u-g,i[6]=n*c,i[10]=p*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xg,t,jg)}lookAt(t,i,r){let a=this.elements;return ki.subVectors(t,i),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),Jr.crossVectors(r,ki),Jr.lengthSq()===0&&(Math.abs(r.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),Jr.crossVectors(r,ki)),Jr.normalize(),nn.crossVectors(ki,Jr),a[0]=Jr.x,a[4]=nn.x,a[8]=ki.x,a[1]=Jr.y,a[5]=nn.y,a[9]=ki.y,a[2]=Jr.z,a[6]=nn.z,a[10]=ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,o=r[0],n=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],g=r[13],_=r[2],p=r[6],f=r[10],m=r[14],T=r[3],w=r[7],y=r[11],A=r[15],M=a[0],v=a[4],E=a[8],P=a[12],z=a[1],D=a[5],U=a[9],N=a[13],I=a[2],V=a[6],$=a[10],G=a[14],K=a[3],q=a[7],j=a[11],fe=a[15];return s[0]=o*M+n*z+l*I+h*K,s[4]=o*v+n*D+l*V+h*q,s[8]=o*E+n*U+l*$+h*j,s[12]=o*P+n*N+l*G+h*fe,s[1]=c*M+u*z+d*I+g*K,s[5]=c*v+u*D+d*V+g*q,s[9]=c*E+u*U+d*$+g*j,s[13]=c*P+u*N+d*G+g*fe,s[2]=_*M+p*z+f*I+m*K,s[6]=_*v+p*D+f*V+m*q,s[10]=_*E+p*U+f*$+m*j,s[14]=_*P+p*N+f*G+m*fe,s[3]=T*M+w*z+y*I+A*K,s[7]=T*v+w*D+y*V+A*q,s[11]=T*E+w*U+y*$+A*j,s[15]=T*P+w*N+y*G+A*fe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],o=t[1],n=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],g=t[14],_=t[3],p=t[7],f=t[11],m=t[15],T=l*g-h*d,w=n*g-h*u,y=n*d-l*u,A=o*g-h*c,M=o*d-l*c,v=o*u-n*c;return i*(p*T-f*w+m*y)-r*(_*T-f*A+m*M)+a*(_*w-p*A+m*v)-s*(_*y-p*M+f*v)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],n=t[9],l=t[2],h=t[6],c=t[10];return i*(o*c-n*h)-r*(s*c-n*l)+a*(s*h-o*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],o=t[4],n=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],g=t[11],_=t[12],p=t[13],f=t[14],m=t[15],T=i*n-r*o,w=i*l-a*o,y=i*h-s*o,A=r*l-a*n,M=r*h-s*n,v=a*h-s*l,E=c*p-u*_,P=c*f-d*_,z=c*m-g*_,D=u*f-d*p,U=u*m-g*p,N=d*m-g*f,I=T*N-w*U+y*D+A*z-M*P+v*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return t[0]=(n*N-l*U+h*D)*V,t[1]=(a*U-r*N-s*D)*V,t[2]=(p*v-f*M+m*A)*V,t[3]=(d*M-u*v-g*A)*V,t[4]=(l*z-o*N-h*P)*V,t[5]=(i*N-a*z+s*P)*V,t[6]=(f*y-_*v-m*w)*V,t[7]=(c*v-d*y+g*w)*V,t[8]=(o*U-n*z+h*E)*V,t[9]=(r*z-i*U-s*E)*V,t[10]=(_*M-p*y+m*T)*V,t[11]=(u*y-c*M-g*T)*V,t[12]=(n*P-o*D-l*E)*V,t[13]=(i*D-r*P+a*E)*V,t[14]=(p*w-_*A-f*T)*V,t[15]=(c*A-u*w+d*T)*V,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,o=t.x,n=t.y,l=t.z,h=s*o,c=s*n;return this.set(h*o+r,h*n-a*l,h*l+a*n,0,h*n+a*l,c*n+r,c*l-a*o,0,h*l-a*n,c*l+a*o,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,o){return this.set(1,r,s,0,t,1,o,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,o=i._y,n=i._z,l=i._w,h=s+s,c=o+o,u=n+n,d=s*h,g=s*c,_=s*u,p=o*c,f=o*u,m=n*u,T=l*h,w=l*c,y=l*u,A=r.x,M=r.y,v=r.z;return a[0]=(1-(p+m))*A,a[1]=(g+y)*A,a[2]=(_-w)*A,a[3]=0,a[4]=(g-y)*M,a[5]=(1-(d+m))*M,a[6]=(f+T)*M,a[7]=0,a[8]=(_+w)*v,a[9]=(f-T)*v,a[10]=(1-(d+p))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),i.identity(),this;let o=Ka.set(a[0],a[1],a[2]).length(),n=Ka.set(a[4],a[5],a[6]).length(),l=Ka.set(a[8],a[9],a[10]).length();s<0&&(o=-o),er.copy(this);let h=1/o,c=1/n,u=1/l;return er.elements[0]*=h,er.elements[1]*=h,er.elements[2]*=h,er.elements[4]*=c,er.elements[5]*=c,er.elements[6]*=c,er.elements[8]*=u,er.elements[9]*=u,er.elements[10]*=u,i.setFromRotationMatrix(er),r.x=o,r.y=n,r.z=l,this}makePerspective(t,i,r,a,s,o,n=Ji,l=!1){let h=this.elements,c=2*s/(i-t),u=2*s/(r-a),d=(i+t)/(i-t),g=(r+a)/(r-a),_,p;if(l)_=s/(o-s),p=o*s/(o-s);else if(n===Ji)_=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(n===sn)_=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=p,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,s,o,n=Ji,l=!1){let h=this.elements,c=2/(i-t),u=2/(r-a),d=-(i+t)/(i-t),g=-(r+a)/(r-a),_,p;if(l)_=1/(o-s),p=o/(o-s);else if(n===Ji)_=-2/(o-s),p=-(o+s)/(o-s);else if(n===sn)_=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=_,h[14]=p,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Ha.prototype.isMatrix4=!0,Ha),Ka=new B,er=new Nt,Xg=new B(0,0,0),jg=new B(1,1,1),Jr=new B,nn=new B,ki=new B,pd=new Nt,fd=new $r,Ks=class Mm{constructor(t=0,i=0,r=0,a=Mm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],o=a[4],n=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],g=a[10];switch(i){case"XYZ":this._y=Math.asin(nt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(n,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(n,g));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(n,s)):(this._x=Math.atan2(-c,g),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return fd.setFromEuler(this),this.setFromQuaternion(fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ks.DEFAULT_ORDER="XYZ";var md=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qg=0,gd=new B,$a=new $r,Dr=new Nt,ln=new B,$s=new B,Yg=new B,Zg=new $r,vd=new B(1,0,0),_d=new B(0,1,0),xd=new B(0,0,1),yd={type:"added"},Kg={type:"removed"},Ja={type:"childadded",child:null},Hh={type:"childremoved",child:null},Wh=!0,Xh=!0,xa=class Sm extends va{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=_a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sm.DEFAULT_UP.clone();let t=new B,i=new Ks,r=new $r,a=new B(1,1,1);function s(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Nt},normalMatrix:{value:new tt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Wh,this.matrixWorldAutoUpdate=Xh,this.matrixWorldNeedsUpdate=!1,this.layers=new md,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return $a.setFromAxisAngle(t,i),this.quaternion.multiply($a),this}rotateOnWorldAxis(t,i){return $a.setFromAxisAngle(t,i),this.quaternion.premultiply($a),this}rotateX(t){return this.rotateOnAxis(vd,t)}rotateY(t){return this.rotateOnAxis(_d,t)}rotateZ(t){return this.rotateOnAxis(xd,t)}translateOnAxis(t,i){return gd.copy(t).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(vd,t)}translateY(t){return this.translateOnAxis(_d,t)}translateZ(t){return this.translateOnAxis(xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ln.copy(t):ln.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dr.lookAt($s,ln,this.up):Dr.lookAt(ln,$s,this.up),this.quaternion.setFromRotationMatrix(Dr),a&&(Dr.extractRotation(a.matrixWorld),$a.setFromRotationMatrix(Dr),this.quaternion.premultiply($a.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(je("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Kg),Hh.child=t,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Yg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,s=this.matrix.elements;s[12]+=i-s[0]*i-s[4]*r-s[8]*a,s[13]+=r-s[1]*i-s[5]*r-s[9]*a,s[14]+=a-s[2]*i-s[6]*r-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let s=this.children;for(let o=0,n=s.length;o<n;o++)s[o].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox?n.boundingBox.toJSON():void 0,boundingSphere:n.boundingSphere?n.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(n=>({...n})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(n,l){return n[l.uuid]===void 0&&(n[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let l=n.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let n=[];for(let l=0,h=this.material.length;l<h;l++)n.push(s(t.materials,this.material[l]));a.material=n}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let n=0;n<this.children.length;n++)a.children.push(this.children[n].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let n=0;n<this.animations.length;n++){let l=this.animations[n];a.animations.push(s(t.animations,l))}}if(i){let n=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),g=o(t.animations),_=o(t.nodes);n.length>0&&(r.geometries=n),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),g.length>0&&(r.animations=g),_.length>0&&(r.nodes=_)}return r.object=a,r;function o(n){let l=[];for(let h in n){let c=n[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Lr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Lr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Lr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Lr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh=t}};xa.DEFAULT_UP=new B(0,1,0);var Vt=class extends xa{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},jh=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,n=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),f=this._getHandJoint(l,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else n!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(n.matrix.fromArray(a.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,a.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(a.linearVelocity)):n.hasLinearVelocity=!1,a.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(a.angularVelocity)):n.hasAngularVelocity=!1,n.eventsEnabled&&n.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=r!==null),n!==null&&(n.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},ya={h:0,s:0,l:0};function qh(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=Oh(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=qh(s,a,e+1/3),this.g=qh(s,a,e),this.b=qh(s,a,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Ri){function i(a){a!==void 0&&parseFloat(a)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ri){let i=Md[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}copyLinearToSRGB(e){return this.r=Ya(e.r),this.g=Ya(e.g),this.b=Ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ri){return ft.workingToColorSpace(vi.copy(this),e),Math.round(nt(vi.r*255,0,255))*65536+Math.round(nt(vi.g*255,0,255))*256+Math.round(nt(vi.b*255,0,255))}getHexString(e=Ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(vi.copy(this),t);let i=vi.r,r=vi.g,a=vi.b,s=Math.max(i,r,a),o=Math.min(i,r,a),n,l,h=(o+s)/2;if(o===s)n=0,l=0;else{let c=s-o;switch(l=h<=.5?c/(s+o):c/(2-s-o),s){case i:n=(r-a)/c+(r<a?6:0);break;case r:n=(a-i)/c+2;break;case a:n=(i-r)/c+4;break}n/=6}return e.h=n,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=Ri){ft.workingToColorSpace(vi.copy(this),e);let t=vi.r,i=vi.g,r=vi.b;return e!==Ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(ya),tr.s===0&&(tr.h=ya.h),ya.s===0&&(ya.h=tr.h);let i=Zs(tr.h,ya.h,t),r=Zs(tr.s,ya.s,t),a=Zs(tr.l,ya.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new ct;ct.NAMES=Md;var Sd=class extends xa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ks,this.environmentIntensity=1,this.environmentRotation=new Ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ir=new B,Ur=new B,Yh=new B,Ir=new B,Qa=new B,es=new B,bd=new B,Zh=new B,Kh=new B,$h=new B,Jh=new Dt,Qh=new Dt,ec=new Dt,Ed=class Ns{constructor(t=new B,i=new B,r=new B){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),ir.subVectors(t,i),a.cross(ir);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){ir.subVectors(a,i),Ur.subVectors(r,i),Yh.subVectors(t,i);let o=ir.dot(ir),n=ir.dot(Ur),l=ir.dot(Yh),h=Ur.dot(Ur),c=Ur.dot(Yh),u=o*h-n*n;if(u===0)return s.set(0,0,0),null;let d=1/u,g=(h*l-n*c)*d,_=(o*c-n*l)*d;return s.set(1-g-_,_,g)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Ir)===null?!1:Ir.x>=0&&Ir.y>=0&&Ir.x+Ir.y<=1}static getInterpolation(t,i,r,a,s,o,n,l){return this.getBarycoord(t,i,r,a,Ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ir.x),l.addScaledVector(o,Ir.y),l.addScaledVector(n,Ir.z),l)}static getInterpolatedAttribute(t,i,r,a,s,o){return Jh.setScalar(0),Qh.setScalar(0),ec.setScalar(0),Jh.fromBufferAttribute(t,i),Qh.fromBufferAttribute(t,r),ec.fromBufferAttribute(t,a),o.setScalar(0),o.addScaledVector(Jh,s.x),o.addScaledVector(Qh,s.y),o.addScaledVector(ec,s.z),o}static isFrontFacing(t,i,r,a){return ir.subVectors(r,i),Ur.subVectors(t,i),ir.cross(Ur).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ir.subVectors(this.c,this.b),Ur.subVectors(this.a,this.b),ir.cross(Ur).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ns.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ns.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return Ns.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return Ns.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ns.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,o,n;Qa.subVectors(a,r),es.subVectors(s,r),Zh.subVectors(t,r);let l=Qa.dot(Zh),h=es.dot(Zh);if(l<=0&&h<=0)return i.copy(r);Kh.subVectors(t,a);let c=Qa.dot(Kh),u=es.dot(Kh);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),i.copy(r).addScaledVector(Qa,o);$h.subVectors(t,s);let g=Qa.dot($h),_=es.dot($h);if(_>=0&&g<=_)return i.copy(s);let p=g*h-l*_;if(p<=0&&h>=0&&_<=0)return n=h/(h-_),i.copy(r).addScaledVector(es,n);let f=c*_-g*u;if(f<=0&&u-c>=0&&g-_>=0)return bd.subVectors(s,a),n=(u-c)/(u-c+(g-_)),i.copy(a).addScaledVector(bd,n);let m=1/(f+p+d);return o=p*m,n=d*m,i.copy(r).addScaledVector(Qa,o).addScaledVector(es,n)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ma=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,rr):rr.fromBufferAttribute(a,s),rr.applyMatrix4(e.matrixWorld),this.expandByPoint(rr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hn.copy(i.boundingBox)),hn.applyMatrix4(e.matrixWorld),this.union(hn)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,rr),rr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Js),cn.subVectors(this.max,Js),ts.subVectors(e.a,Js),is.subVectors(e.b,Js),rs.subVectors(e.c,Js),!tc(Jg,ts,is,rs,cn)))return!1;Qr.subVectors(is,ts),ea.subVectors(rs,is),Sa.subVectors(ts,rs);let t=[0,-Qr.z,Qr.y,0,-ea.z,ea.y,0,-Sa.z,Sa.y,Qr.z,0,-Qr.x,ea.z,0,-ea.x,Sa.z,0,-Sa.x,-Qr.y,Qr.x,0,-ea.y,ea.x,0,-Sa.y,Sa.x,0];return tc(t,ts,is,rs,cn)?(un.crossVectors(Qr,ea),t=[un.x,un.y,un.z],tc(t,ts,is,rs,cn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Or=[new B,new B,new B,new B,new B,new B,new B,new B],rr=new B,hn=new Ma,ts=new B,is=new B,rs=new B,Qr=new B,ea=new B,Sa=new B,Js=new B,cn=new B,un=new B,ba=new B,Jg=[1,0,0,0,1,0,0,0,1];function tc(e,t,i,r,a){for(let s=0,o=e.length-3;s<=o;s+=3){ba.fromArray(e,s);let n=a.x*Math.abs(ba.x)+a.y*Math.abs(ba.y)+a.z*Math.abs(ba.z),l=t.dot(ba),h=i.dot(ba),c=r.dot(ba);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>n)return!1}return!0}var Kt=new B,dn=new me,Qg=0,li=class extends va{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gg,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXY(t,dn.x,dn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ld(e,this.array)}},Td=class extends li{constructor(e,t,i){super(new Uint16Array(e),t,i)}},wd=class extends li{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ci=class extends li{constructor(e,t,i){super(new Float32Array(e),t,i)}},e0=new Ma,Qs=new B,ic=new B,as=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):e0.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Qs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(ic)),this.expandByPoint(Qs.copy(e.center).sub(ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},t0=0,Wi=new Nt,rc=new xa,ss=new B,Bi=new Ma,eo=new Ma,vr=new B,pn=new B,fn=new B,Pi=class bm extends va{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=_a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vg(t)?wd:Td)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new tt().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wi.makeRotationFromQuaternion(t),this.applyMatrix4(Wi),this}rotateX(t){return Wi.makeRotationX(t),this.applyMatrix4(Wi),this}rotateY(t){return Wi.makeRotationY(t),this.applyMatrix4(Wi),this}rotateZ(t){return Wi.makeRotationZ(t),this.applyMatrix4(Wi),this}translate(t,i,r){return Wi.makeTranslation(t,i,r),this.applyMatrix4(Wi),this}scale(t,i,r){return Wi.makeScale(t,i,r),this.applyMatrix4(Wi),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let o=t[a];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ci(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let s=t[a];i.setXYZ(a,s.x,s.y,s.z||0)}t.length>i.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ma);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];Bi.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Bi.min),fn.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(pn),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let r=this.boundingSphere.center;if(Bi.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let n=i[s];eo.setFromBufferAttribute(n),this.morphTargetsRelative?(pn.addVectors(Bi.min,eo.min),fn.addVectors(Bi.max,eo.max),Bi.expandByPoint(pn),Bi.expandByPoint(fn)):(Bi.expandByPoint(eo.min),Bi.expandByPoint(eo.max))}Bi.getCenter(r);let a=0;for(let s=0,o=t.count;s<o;s++)vr.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(vr));if(i)for(let s=0,o=i.length;s<o;s++){let n=i[s],l=this.morphTargetsRelative;for(let h=0,c=n.count;h<c;h++)vr.fromBufferAttribute(n,h),l&&(ss.fromBufferAttribute(t,h),vr.add(ss)),a=Math.max(a,r.distanceToSquared(vr))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new li(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let n=[],l=[],h=new Uint8Array(r.count);for(let P=0;P<r.count;P++)n[P]=new B,l[P]=new B;let c=new B,u=new B,d=new B,g=new me,_=new me,p=new me,f=new B,m=new B;function T(P,z,D){h[P]=h[z]=h[D]=1,c.fromBufferAttribute(r,P),u.fromBufferAttribute(r,z),d.fromBufferAttribute(r,D),g.fromBufferAttribute(s,P),_.fromBufferAttribute(s,z),p.fromBufferAttribute(s,D),u.sub(c),d.sub(c),_.sub(g),p.sub(g);let U=1/(_.x*p.y-p.x*_.y);isFinite(U)&&(f.copy(u).multiplyScalar(p.y).addScaledVector(d,-_.y).multiplyScalar(U),m.copy(d).multiplyScalar(_.x).addScaledVector(u,-p.x).multiplyScalar(U),n[P].add(f),n[z].add(f),n[D].add(f),l[P].add(m),l[z].add(m),l[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,z=w.length;P<z;++P){let D=w[P],U=D.start,N=D.count;for(let I=U,V=Math.min(t.count,U+N);I<V;I+=3)T(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new B,A=new B,M=new B,v=new B;function E(P){M.fromBufferAttribute(a,P),v.copy(M);let z=n[P];y.copy(z),y.sub(M.multiplyScalar(M.dot(z))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),A.crossVectors(v,z);let D=A.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,z=r.count;P<z;++P)h[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new li(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,g=r.count;d<g;d++)r.setXYZ(d,0,0,0);let a=new B,s=new B,o=new B,n=new B,l=new B,h=new B,c=new B,u=new B;if(t)for(let d=0,g=t.count;d<g;d+=3){let _=t.getX(d+0),p=t.getX(d+1),f=t.getX(d+2);a.fromBufferAttribute(i,_),s.fromBufferAttribute(i,p),o.fromBufferAttribute(i,f),c.subVectors(o,s),u.subVectors(a,s),c.cross(u),n.fromBufferAttribute(r,_),l.fromBufferAttribute(r,p),h.fromBufferAttribute(r,f),n.add(c),l.add(c),h.add(c),r.setXYZ(_,n.x,n.y,n.z),r.setXYZ(p,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,g=i.count;d<g;d+=3)a.fromBufferAttribute(i,d+0),s.fromBufferAttribute(i,d+1),o.fromBufferAttribute(i,d+2),c.subVectors(o,s),u.subVectors(a,s),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)vr.fromBufferAttribute(t,i),vr.normalize(),t.setXYZ(i,vr.x,vr.y,vr.z)}toNonIndexed(){function t(n,l){let h=n.array,c=n.itemSize,u=n.normalized,d=new h.constructor(l.length*c),g=0,_=0;for(let p=0,f=l.length;p<f;p++){n.isInterleavedBufferAttribute?g=l[p]*n.data.stride+n.offset:g=l[p]*c;for(let m=0;m<c;m++)d[_++]=h[g++]}return new li(d,c,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new bm,r=this.index.array,a=this.attributes;for(let n in a){let l=a[n],h=t(l,r);i.setAttribute(n,h)}let s=this.morphAttributes;for(let n in s){let l=[],h=s[n];for(let c=0,u=h.length;c<u;c++){let d=h[c],g=t(d,r);l.push(g)}i.morphAttributes[n]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let n=0,l=o.length;n<l;n++){let h=o[n];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let g=h[u];c.push(g.toJSON(t.data))}c.length>0&&(a[l]=c,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let n=this.boundingSphere;return n!==null&&(t.data.boundingSphere=n.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let s=t.morphAttributes;for(let h in s){let c=[],u=s[h];for(let d=0,g=u.length;d<g;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let n=t.boundingBox;n!==null&&(this.boundingBox=n.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ac=new B,i0=new B,r0=new tt,ta=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ac.subVectors(i,t).cross(i0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(ac),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||r0.getNormalMatrix(e),r=this.coplanarPoint(ac).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},a0=0,mn=class extends va{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=_a(),this.name="",this.type="Material",this.blending=Gs,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Pu,this.blendEquation=Xa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ih,this.stencilZFail=Ih,this.stencilZPass=Ih,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let n=a[o];delete n.metadata,s.push(n)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ta().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zr=new B,sc=new B,gn=new B,vn=new B,s0=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zr.copy(this.origin).addScaledVector(this.direction,t),zr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){sc.copy(e).add(t).multiplyScalar(.5),gn.copy(t).sub(e).normalize(),vn.copy(this.origin).sub(sc);let a=e.distanceTo(t)*.5,s=-this.direction.dot(gn),o=vn.dot(this.direction),n=-vn.dot(gn),l=vn.lengthSq(),h=Math.abs(1-s*s),c,u,d,g;if(h>0)if(c=s*n-o,u=s*o-n,g=a*h,c>=0)if(u>=-g)if(u<=g){let _=1/h;c*=_,u*=_,d=c*(c+s*u+2*o)+u*(s*c+u+2*n)+l}else u=a,c=Math.max(0,-(s*u+o)),d=-c*c+u*(u+2*n)+l;else u=-a,c=Math.max(0,-(s*u+o)),d=-c*c+u*(u+2*n)+l;else u<=-g?(c=Math.max(0,-(-s*a+o)),u=c>0?-a:Math.min(Math.max(-a,-n),a),d=-c*c+u*(u+2*n)+l):u<=g?(c=0,u=Math.min(Math.max(-a,-n),a),d=u*(u+2*n)+l):(c=Math.max(0,-(s*a+o)),u=c>0?a:Math.min(Math.max(-a,-n),a),d=-c*c+u*(u+2*n)+l);else u=s>0?-a:a,c=Math.max(0,-(s*u+o)),d=-c*c+u*(u+2*n)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(sc).addScaledVector(gn,u),d}intersectSphere(e,t){if(e.radius<0)return null;zr.subVectors(e.center,this.origin);let i=zr.dot(this.direction),r=zr.dot(zr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,n=i+s;return n<0?null:o<0?this.at(n,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,n,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),c>=0?(o=(e.min.z-u.z)*c,n=(e.max.z-u.z)*c):(o=(e.max.z-u.z)*c,n=(e.min.z-u.z)*c),i>n||o>r)||((o>i||i!==i)&&(i=o),(n<r||r!==r)&&(r=n),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zr)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,n=o.x,l=o.y,h=o.z,c=e.x-s.x,u=e.y-s.y,d=e.z-s.z,g=t.x-s.x,_=t.y-s.y,p=t.z-s.z,f=i.x-s.x,m=i.y-s.y,T=i.z-s.z,w=Math.abs(n),y=Math.abs(l),A=Math.abs(h),M,v,E,P,z,D,U,N,I,V,$,G;if(w>=y&&w>=A?(E=n,D=c,I=g,G=f,n>=0?(M=l,v=h,P=u,z=d,U=_,N=p,V=m,$=T):(M=h,v=l,P=d,z=u,U=p,N=_,V=T,$=m)):y>=A?(E=l,D=u,I=_,G=m,l>=0?(M=h,v=n,P=d,z=c,U=p,N=g,V=T,$=f):(M=n,v=h,P=c,z=d,U=g,N=p,V=f,$=T)):(E=h,D=d,I=p,G=T,h>=0?(M=n,v=l,P=c,z=u,U=g,N=_,V=f,$=m):(M=l,v=n,P=u,z=c,U=_,N=g,V=m,$=f)),E===0)return null;let K=M/E,q=v/E,j=1/E,fe=P-K*D,Ae=z-q*D,J=U-K*I,re=N-q*I,ye=V-K*G,De=$-q*G,Le=ye*re-De*J,oe=fe*De-Ae*ye,qe=J*Ae-re*fe;if(r){if(Le<0||oe<0||qe<0)return null}else if((Le<0||oe<0||qe<0)&&(Le>0||oe>0||qe>0))return null;let ot=Le+oe+qe;if(ot===0)return null;let Ue=j*(Le*D+oe*I+qe*G);return(ot>0?Ue<0:Ue>0)?null:this.at(Ue/ot,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},o0=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ks,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ad=new Nt,Ea=new s0,_n=new as,Rd=new B,xn=new B,yn=new B,Mn=new B,Cd=new B,Pd=new B,Ld=new B,Sn=new me,bn=new me,En=new me,oc=new Dt,Tn=new Dt,Nd=new B,wn=new B,Je=class extends xa{constructor(e=new Pi,t=new o0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let n=this.morphTargetInfluences;if(s&&n){Tn.setScalar(0);for(let l=0,h=s.length;l<h;l++){let c=n[l];c!==0&&(oc.fromBufferAttribute(s[l],t),o?Tn.addScaledVector(oc,c):Tn.addScaledVector(oc.sub(i),c))}i.add(Tn)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_n.copy(i.boundingSphere),_n.applyMatrix4(a),Ea.copy(e.ray).recast(e.near),!(_n.containsPoint(Ea.origin)===!1&&(Ea.intersectSphere(_n,Rd)===null||Ea.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ad.copy(a).invert(),Ea.copy(e.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&Ea.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ea)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,n=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,_=u.length;g<_;g++){let p=u[g],f=s[p.materialIndex],m=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=m,y=T;w<y;w+=3){let A=o.getX(w),M=o.getX(w+1),v=o.getX(w+2);r=An(this,f,e,i,l,h,c,A,M,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,f=_;p<f;p+=3){let m=o.getX(p),T=o.getX(p+1),w=o.getX(p+2);r=An(this,s,e,i,l,h,c,m,T,w),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(n!==void 0)if(Array.isArray(s))for(let g=0,_=u.length;g<_;g++){let p=u[g],f=s[p.materialIndex],m=Math.max(p.start,d.start),T=Math.min(n.count,Math.min(p.start+p.count,d.start+d.count));for(let w=m,y=T;w<y;w+=3){let A=w,M=w+1,v=w+2;r=An(this,f,e,i,l,h,c,A,M,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),_=Math.min(n.count,d.start+d.count);for(let p=g,f=_;p<f;p+=3){let m=p,T=p+1,w=p+2;r=An(this,s,e,i,l,h,c,m,T,w),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function n0(e,t,i,r,a,s,o,n){let l;if(t.side===Mi?l=r.intersectTriangle(o,s,a,!0,n):l=r.intersectTriangle(a,s,o,t.side===Ar,n),l===null)return null;wn.copy(n),wn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(wn);return h<i.near||h>i.far?null:{distance:h,point:wn.clone(),object:e}}function An(e,t,i,r,a,s,o,n,l,h){e.getVertexAttribute("position",n,xn),e.getVertexAttribute("position",l,yn),e.getVertexAttribute("position",h,Mn);let c=n0(e,t,i,r,xn,yn,Mn,Nd);if(c){let u=new B;Ed.getBarycoord(Nd,xn,yn,Mn,u),a&&(e.getVertexAttribute("uv",n,Sn),e.getVertexAttribute("uv",l,bn),e.getVertexAttribute("uv",h,En),c.uv=new me().addScaledVector(Sn,u.x).addScaledVector(bn,u.y).addScaledVector(En,u.z)),s&&(e.getVertexAttribute("uv1",n,Sn),e.getVertexAttribute("uv1",l,bn),e.getVertexAttribute("uv1",h,En),c.uv1=new me().addScaledVector(Sn,u.x).addScaledVector(bn,u.y).addScaledVector(En,u.z)),o&&(e.getVertexAttribute("normal",n,Cd),e.getVertexAttribute("normal",l,Pd),e.getVertexAttribute("normal",h,Ld),c.normal=new B().addScaledVector(Cd,u.x).addScaledVector(Pd,u.y).addScaledVector(Ld,u.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:n,b:l,c:h,normal:new B,materialIndex:0};Ed.getNormal(xn,yn,Mn,d.normal),c.face=d,c.barycoord=u}return c}var nc=class extends Fi{constructor(e=null,t=1,i=1,r,a,s,o,n,l=It,h=It,c,u){super(null,s,o,n,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=class extends li{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},os=new Nt,Dd=new Nt,Rn=[],Ud=new Ma,l0=new Nt,to=new Je,io=new as,Id=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,l0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ma),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,os),Ud.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(Ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,os),io.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),e.ray.intersectsSphere(io)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,os),Dd.multiplyMatrices(i,os),to.matrixWorld=Dd,to.raycast(e,Rn);for(let s=0,o=Rn.length;s<o;s++){let n=Rn[s];n.instanceId=a,n.object=this,t.push(n)}Rn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new nc(new Float32Array(r*this.count),r,this.count,Ql,zi));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,n=r*e;return a[n]=o,a.set(i,n+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ta=new as,h0=new me(.5,.5),Cn=new B,Pn=class{constructor(e=new ta,t=new ta,i=new ta,r=new ta,a=new ta,s=new ta){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ji,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],n=a[2],l=a[3],h=a[4],c=a[5],u=a[6],d=a[7],g=a[8],_=a[9],p=a[10],f=a[11],m=a[12],T=a[13],w=a[14],y=a[15];if(r[0].setComponents(l-s,d-h,f-g,y-m).normalize(),r[1].setComponents(l+s,d+h,f+g,y+m).normalize(),r[2].setComponents(l+o,d+c,f+_,y+T).normalize(),r[3].setComponents(l-o,d-c,f-_,y-T).normalize(),i)r[4].setComponents(n,u,p,w).normalize(),r[5].setComponents(l-n,d-u,f-p,y-w).normalize();else if(r[4].setComponents(l-n,d-u,f-p,y-w).normalize(),t===Ji)r[5].setComponents(l+n,d+u,f+p,y+w).normalize();else if(t===sn)r[5].setComponents(n,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ta.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ta.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ta)}intersectsSprite(e){Ta.center.set(0,0,0);let t=h0.distanceTo(e.center);return Ta.radius=.7071067811865476+t,Ta.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ta)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Cn.x=r.normal.x>0?e.max.x:e.min.x,Cn.y=r.normal.y>0?e.max.y:e.min.y,Cn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new Nt,c0=class Em{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let s=i[a];Od.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r[a]===void 0&&(r[a]=new Pn),r[a].setFromProjectionMatrix(Od,s.coordinateSystem,s.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Pn),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Em().copy(this)}},zd=class extends Fi{constructor(e=[],t=Zr,i,r,a,s,o,n,l,h){super(e,t,i,r,a,s,o,n,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},u0=class extends Fi{constructor(e,t,i,r,a,s,o,n,l){super(e,t,i,r,a,s,o,n,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ns=class extends Fi{constructor(e,t,i=gr,r,a,s,o=It,n=It,l,h=Rr,c=1){if(h!==Rr&&h!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:c};super(u,r,a,s,o,n,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fd=class extends ns{constructor(e,t=gr,i=Zr,r,a,s=It,o=It,n,l=Rr){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,s,o,n,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kd=class extends Fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hc=class Tm extends Pi{constructor(t=1,i=1,r=1,a=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:o};let n=this;a=Math.floor(a),s=Math.floor(s),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,g=0;_("z","y","x",-1,-1,r,i,t,o,s,0),_("z","y","x",1,-1,r,i,-t,o,s,1),_("x","z","y",1,1,t,r,i,a,o,2),_("x","z","y",1,-1,t,r,-i,a,o,3),_("x","y","z",1,-1,t,i,r,a,s,4),_("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new Ci(h,3)),this.setAttribute("normal",new Ci(c,3)),this.setAttribute("uv",new Ci(u,2));function _(p,f,m,T,w,y,A,M,v,E,P){let z=y/v,D=A/E,U=y/2,N=A/2,I=M/2,V=v+1,$=E+1,G=0,K=0,q=new B;for(let j=0;j<$;j++){let fe=j*D-N;for(let Ae=0;Ae<V;Ae++){let J=Ae*z-U;q[p]=J*T,q[f]=fe*w,q[m]=I,h.push(q.x,q.y,q.z),q[p]=0,q[f]=0,q[m]=M>0?1:-1,c.push(q.x,q.y,q.z),u.push(Ae/v),u.push(1-j/E),G+=1}}for(let j=0;j<E;j++)for(let fe=0;fe<v;fe++){let Ae=d+fe+V*j,J=d+fe+V*(j+1),re=d+(fe+1)+V*(j+1),ye=d+(fe+1)+V*j;l.push(Ae,J,ye),l.push(J,re,ye),K+=6}n.addGroup(g,K,P),g+=K,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tm(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bd=class wm extends Pi{constructor(t=1,i=1,r=1,a=32,s=1,o=!1,n=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:s,openEnded:o,thetaStart:n,thetaLength:l};let h=this;a=Math.floor(a),s=Math.floor(s);let c=[],u=[],d=[],g=[],_=0,p=[],f=r/2,m=0;T(),o===!1&&(t>0&&w(!0),i>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new Ci(u,3)),this.setAttribute("normal",new Ci(d,3)),this.setAttribute("uv",new Ci(g,2));function T(){let y=new B,A=new B,M=0,v=(i-t)/r;for(let E=0;E<=s;E++){let P=[],z=E/s,D=z*(i-t)+t;for(let U=0;U<=a;U++){let N=U/a,I=N*l+n,V=Math.sin(I),$=Math.cos(I);A.x=D*V,A.y=-z*r+f,A.z=D*$,u.push(A.x,A.y,A.z),y.set(V,v,$).normalize(),d.push(y.x,y.y,y.z),g.push(N,1-z),P.push(_++)}p.push(P)}for(let E=0;E<a;E++)for(let P=0;P<s;P++){let z=p[P][E],D=p[P+1][E],U=p[P+1][E+1],N=p[P][E+1];(t>0||P!==0)&&(c.push(z,D,N),M+=3),(i>0||P!==s-1)&&(c.push(D,U,N),M+=3)}h.addGroup(m,M,0),m+=M}function w(y){let A=_,M=new me,v=new B,E=0,P=y===!0?t:i,z=y===!0?1:-1;for(let U=1;U<=a;U++)u.push(0,f*z,0),d.push(0,z,0),g.push(.5,.5),_++;let D=_;for(let U=0;U<=a;U++){let N=U/a*l+n,I=Math.cos(N),V=Math.sin(N);v.x=P*V,v.y=f*z,v.z=P*I,u.push(v.x,v.y,v.z),d.push(0,z,0),M.x=I*.5+.5,M.y=V*.5*z+.5,g.push(M.x,M.y),_++}for(let U=0;U<a;U++){let N=A+U,I=D+U;y===!0?c.push(I,I+1,N):c.push(I+1,I,N),E+=3}h.addGroup(m,E,y===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_r=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let o=0,n=a-1,l;for(;o<=n;)if(r=Math.floor(o+(n-o)/2),l=i[r]-s,l<0)o=r+1;else if(l>0)n=r-1;else{n=r;break}if(r=n,i[r]===s)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(s-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),s=this.getPoint(r),o=t||(a.isVector2?new me:new B);return o.copy(s).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,r=[],a=[],s=[],o=new B,n=new Nt;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new B)}a[0]=new B,s[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(n.makeRotationAxis(o,g))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(nt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let g=1;g<=e;g++)a[g].applyMatrix4(n.makeRotationAxis(r[g],d*g)),s[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cc=class extends _r{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,o=!1,n=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=n}getPoint(e,t=new me){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,n=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=n-this.aX,d=l-this.aY;n=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(n,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},d0=class extends cc{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let e=0,t=0,i=0,r=0;function a(s,o,n,l){e=s,t=n,i=-3*s+3*o-2*n-l,r=2*s-2*o+n+l}return{initCatmullRom:function(s,o,n,l,h){a(o,n,h*(n-s),h*(l-o))},initNonuniformCatmullRom:function(s,o,n,l,h,c,u){let d=(o-s)/h-(n-s)/(h+c)+(n-o)/c,g=(n-o)/c-(l-o)/(c+u)+(l-n)/u;d*=c,g*=c,a(o,n,d,g)},calc:function(s){let o=s*s,n=o*s;return e+t*s+i*o+r*n}}}var Gd=new B,Vd=new B,dc=new uc,pc=new uc,fc=new uc,p0=class extends _r{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),n=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:n===0&&o===a-1&&(o=a-2,n=1);let l,h;this.closed||o>0?l=r[(o-1)%a]:(Vd.subVectors(r[0],r[1]).add(r[0]),l=Vd);let c=r[o%a],u=r[(o+1)%a];if(this.closed||o+2<a?h=r[(o+2)%a]:(Gd.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Gd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),dc.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,g,_,p),pc.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,g,_,p),fc.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),pc.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),fc.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(dc.calc(n),pc.calc(n),fc.calc(n)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hd(e,t,i,r,a){let s=(r-t)*.5,o=(a-i)*.5,n=e*e,l=e*n;return(2*i-2*r+s+o)*l+(-3*i+3*r-2*s-o)*n+s*e+i}function f0(e,t){let i=1-e;return i*i*t}function m0(e,t){return 2*(1-e)*e*t}function g0(e,t){return e*e*t}function ro(e,t,i,r){return f0(e,t)+m0(e,i)+g0(e,r)}function v0(e,t){let i=1-e;return i*i*i*t}function _0(e,t){let i=1-e;return 3*i*i*e*t}function x0(e,t){return 3*(1-e)*e*e*t}function y0(e,t){return e*e*e*t}function ao(e,t,i,r,a){return v0(e,t)+_0(e,i)+x0(e,r)+y0(e,a)}var Wd=class extends _r{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ao(e,r.x,a.x,s.x,o.x),ao(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},M0=class extends _r{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ao(e,r.x,a.x,s.x,o.x),ao(e,r.y,a.y,s.y,o.y),ao(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xd=class extends _r{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},S0=class extends _r{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jd=class extends _r{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ro(e,r.x,a.x,s.x),ro(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},b0=class extends _r{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ro(e,r.x,a.x,s.x),ro(e,r.y,a.y,s.y),ro(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qd=class extends _r{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,n=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],c=r[s>r.length-3?r.length-1:s+2];return i.set(Hd(o,n.x,l.x,h.x,c.x),Hd(o,n.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new me().fromArray(r))}return this}},mc=Object.freeze({__proto__:null,ArcCurve:d0,CatmullRomCurve3:p0,CubicBezierCurve:Wd,CubicBezierCurve3:M0,EllipseCurve:cc,LineCurve:Xd,LineCurve3:S0,QuadraticBezierCurve:jd,QuadraticBezierCurve3:b0,SplineCurve:qd}),E0=class extends _r{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],n=o.getLength(),l=n===0?0:1-s/n;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,n=s.getPoints(o);for(let l=0;l<n.length;l++){let h=n[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new mc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Yd=class extends E0{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Xd(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new jd(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Wd(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new qd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,n=this.currentPoint.y;return this.absarc(e+o,t+n,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,n){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,n),this}absellipse(e,t,i,r,a,s,o,n){let l=new cc(e,t,i,r,a,s,o,n);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zd=class extends Yd{constructor(e){super(e),this.uuid=_a(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Yd().fromJSON(r))}return this}};function T0(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,s=Kd(e,0,a,i,!0),o=[];if(!s||s.next===s.prev)return o;let n,l,h;if(r&&(s=P0(e,t,s,i)),e.length>80*i){n=e[0],l=e[1];let c=n,u=l;for(let d=i;d<a;d+=i){let g=e[d],_=e[d+1];g<n&&(n=g),_<l&&(l=_),g>c&&(c=g),_>u&&(u=_)}h=Math.max(c-n,u-l),h=h!==0?32767/h:0}return so(s,o,i,n,l,h,0),o}function Kd(e,t,i,r,a){let s;if(a===G0(e,t,i,r)>0)for(let o=t;o<i;o+=r)s=ep(o/r|0,e[o],e[o+1],s);else for(let o=i-r;o>=t;o-=r)s=ep(o/r|0,e[o],e[o+1],s);return s&&ls(s,s.next)&&(lo(s),s=s.next),s}function wa(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(ls(i,i.next)||Ot(i.prev,i,i.next)===0)){if(lo(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function so(e,t,i,r,a,s,o){if(!e)return;!o&&s&&I0(e,r,a,s);let n=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(s?A0(e,r,a,s):w0(e)){t.push(l.i,e.i,h.i),lo(e),e=h.next,n=h.next;continue}if(e=h,e===n){o?o===1?(e=R0(wa(e),t),so(e,t,i,r,a,s,2)):o===2&&C0(e,t,i,r,a,s):so(wa(e),t,i,r,a,s,1);break}}}function w0(e){let t=e.prev,i=e,r=e.next;if(Ot(t,i,r)>=0)return!1;let a=t.x,s=i.x,o=r.x,n=t.y,l=i.y,h=r.y,c=Math.min(a,s,o),u=Math.min(n,l,h),d=Math.max(a,s,o),g=Math.max(n,l,h),_=r.next;for(;_!==t;){if(_.x>=c&&_.x<=d&&_.y>=u&&_.y<=g&&oo(a,n,s,l,o,h,_.x,_.y)&&Ot(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function A0(e,t,i,r){let a=e.prev,s=e,o=e.next;if(Ot(a,s,o)>=0)return!1;let n=a.x,l=s.x,h=o.x,c=a.y,u=s.y,d=o.y,g=Math.min(n,l,h),_=Math.min(c,u,d),p=Math.max(n,l,h),f=Math.max(c,u,d),m=gc(g,_,t,i,r),T=gc(p,f,t,i,r),w=e.prevZ,y=e.nextZ;for(;w&&w.z>=m&&y&&y.z<=T;){if(w.x>=g&&w.x<=p&&w.y>=_&&w.y<=f&&w!==a&&w!==o&&oo(n,c,l,u,h,d,w.x,w.y)&&Ot(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=g&&y.x<=p&&y.y>=_&&y.y<=f&&y!==a&&y!==o&&oo(n,c,l,u,h,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=g&&w.x<=p&&w.y>=_&&w.y<=f&&w!==a&&w!==o&&oo(n,c,l,u,h,d,w.x,w.y)&&Ot(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=T;){if(y.x>=g&&y.x<=p&&y.y>=_&&y.y<=f&&y!==a&&y!==o&&oo(n,c,l,u,h,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function R0(e,t){let i=e;do{let r=i.prev,a=i.next.next;!ls(r,a)&&Jd(r,i,i.next,a)&&no(r,a)&&no(a,r)&&(t.push(r.i,i.i,a.i),lo(i),lo(i.next),i=e=a),i=i.next}while(i!==e);return wa(i)}function C0(e,t,i,r,a,s){let o=e;do{let n=o.next.next;for(;n!==o.prev;){if(o.i!==n.i&&F0(o,n)){let l=Qd(o,n);o=wa(o,o.next),l=wa(l,l.next),so(o,t,i,r,a,s,0),so(l,t,i,r,a,s,0);return}n=n.next}o=o.next}while(o!==e)}function P0(e,t,i,r){let a=[];for(let s=0,o=t.length;s<o;s++){let n=t[s]*r,l=s<o-1?t[s+1]*r:e.length,h=Kd(e,n,l,r,!1);h===h.next&&(h.steiner=!0),a.push(z0(h))}a.sort(L0);for(let s=0;s<a.length;s++)i=N0(a[s],i);return i}function L0(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function N0(e,t){let i=D0(e,t);if(!i)return t;let r=Qd(i,e);return wa(r,r.next),wa(i,i.next)}function D0(e,t){let i=t,r=e.x,a=e.y,s=-1/0,o;if(ls(e,i))return i;do{if(ls(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let u=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(u<=r&&u>s&&(s=u,o=i.x<i.next.x?i:i.next,u===r))return o}i=i.next}while(i!==t);if(!o)return null;let n=o,l=o.x,h=o.y,c=1/0;i=o;do{if(r>=i.x&&i.x>=l&&r!==i.x&&$d(a<h?r:s,a,l,h,a<h?s:r,a,i.x,i.y)){let u=Math.abs(a-i.y)/(r-i.x);no(i,e)&&(u<c||u===c&&(i.x>o.x||i.x===o.x&&U0(o,i)))&&(o=i,c=u)}i=i.next}while(i!==n);return o}function U0(e,t){return Ot(e.prev,e,t.prev)<0&&Ot(t.next,e,e.next)<0}function I0(e,t,i,r){let a=e;do a.z===0&&(a.z=gc(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,O0(a)}function O0(e){let t,i=1;do{let r=e,a;e=null;let s=null;for(t=0;r;){t++;let o=r,n=0;for(let h=0;h<i&&(n++,o=o.nextZ,!!o);h++);let l=i;for(;n>0||l>0&&o;)n!==0&&(l===0||!o||r.z<=o.z)?(a=r,r=r.nextZ,n--):(a=o,o=o.nextZ,l--),s?s.nextZ=a:e=a,a.prevZ=s,s=a;r=o}s.nextZ=null,i*=2}while(t>1);return e}function gc(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function z0(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function $d(e,t,i,r,a,s,o,n){return(a-o)*(t-n)>=(e-o)*(s-n)&&(e-o)*(r-n)>=(i-o)*(t-n)&&(i-o)*(s-n)>=(a-o)*(r-n)}function oo(e,t,i,r,a,s,o,n){return!(e===o&&t===n)&&$d(e,t,i,r,a,s,o,n)}function F0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!k0(e,t)&&(no(e,t)&&no(t,e)&&B0(e,t)&&(Ot(e.prev,e,t.prev)||Ot(e,t.prev,t))||ls(e,t)&&Ot(e.prev,e,e.next)>0&&Ot(t.prev,t,t.next)>0)}function Ot(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function ls(e,t){return e.x===t.x&&e.y===t.y}function Jd(e,t,i,r){let a=Nn(Ot(e,t,i)),s=Nn(Ot(e,t,r)),o=Nn(Ot(i,r,e)),n=Nn(Ot(i,r,t));return!!(a!==s&&o!==n||a===0&&Ln(e,i,t)||s===0&&Ln(e,r,t)||o===0&&Ln(i,e,r)||n===0&&Ln(i,t,r))}function Ln(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Nn(e){return e>0?1:e<0?-1:0}function k0(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Jd(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function no(e,t){return Ot(e.prev,e,e.next)<0?Ot(e,t,e.next)>=0&&Ot(e,e.prev,t)>=0:Ot(e,t,e.prev)<0||Ot(e,e.next,t)<0}function B0(e,t){let i=e,r=!1,a=(e.x+t.x)/2,s=(e.y+t.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&a<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Qd(e,t){let i=vc(e.i,e.x,e.y),r=vc(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,s.next=r,r.prev=s,r}function ep(e,t,i,r){let a=vc(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function lo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vc(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(e,t,i,r){let a=0;for(let s=t,o=i-r;s<i;s+=r)a+=(e[o]-e[s])*(e[s+1]+e[o+1]),o=s;return a}var V0=class{static triangulate(e,t,i=2){return T0(e,t,i)}},Dn=class Am{static area(t){let i=t.length,r=0;for(let a=i-1,s=0;s<i;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return Am.area(t)<0}static triangulateShape(t,i){let r=[],a=[],s=[];tp(t),ip(r,t);let o=t.length;i.forEach(tp);for(let l=0;l<i.length;l++)a.push(o),o+=i[l].length,ip(r,i[l]);let n=V0.triangulate(r,a);for(let l=0;l<n.length;l+=3)s.push(n.slice(l,l+3));return s}};function tp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ip(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var H0=class Rm extends Pi{constructor(t=new Zd([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],s=[];for(let n=0,l=t.length;n<l;n++){let h=t[n];o(h)}this.setAttribute("position",new Ci(a,3)),this.setAttribute("uv",new Ci(s,2)),this.computeVertexNormals();function o(n){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,g=i.bevelThickness!==void 0?i.bevelThickness:.2,_=i.bevelSize!==void 0?i.bevelSize:g-.1,p=i.bevelOffset!==void 0?i.bevelOffset:0,f=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,T=i.UVGenerator!==void 0?i.UVGenerator:W0,w,y=!1,A,M,v,E;if(m){w=m.getSpacedPoints(c),y=!0,d=!1;let le=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(c,le),M=new B,v=new B,E=new B}d||(f=0,g=0,_=0,p=0);let P=n.extractPoints(h),z=P.shape,D=P.holes;!Dn.isClockWise(z)&&(z=z.reverse());for(let le=0,de=D.length;le<de;le++){let he=D[le];Dn.isClockWise(he)&&(D[le]=he.reverse())}function U(le){let de=10000000000000001e-36,he=le[0];for(let we=1;we<=le.length;we++){let Ne=we%le.length,ze=le[Ne],ke=ze.x-he.x,lt=ze.y-he.y,ht=ke*ke+lt*lt,Mt=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(he.x),Math.abs(he.y)),F=de*Mt*Mt;if(ht<=F){le.splice(Ne,1),we--;continue}he=ze}}U(z),D.forEach(U);let N=D.length,I=z;for(let le=0;le<N;le++){let de=D[le];z=z.concat(de)}function V(le,de,he){return de||je("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(de,he)}let $=z.length;function G(le,de,he){let we,Ne,ze,ke=le.x-de.x,lt=le.y-de.y,ht=he.x-le.x,Mt=he.y-le.y,F=ke*ke+lt*lt,di=ke*Mt-lt*ht;if(Math.abs(di)>Number.EPSILON){let rt=Math.sqrt(F),Yt=Math.sqrt(ht*ht+Mt*Mt),pe=de.x-lt/rt,Et=de.y+ke/rt,We=he.x-Mt/Yt,Ke=he.y+ht/Yt,ei=((We-pe)*Mt-(Ke-Et)*ht)/(ke*Mt-lt*ht);we=pe+ke*ei-le.x,Ne=Et+lt*ei-le.y;let R=we*we+Ne*Ne;if(R<=2)return new me(we,Ne);ze=Math.sqrt(R/2)}else{let rt=!1;ke>Number.EPSILON?ht>Number.EPSILON&&(rt=!0):ke<-Number.EPSILON?ht<-Number.EPSILON&&(rt=!0):Math.sign(lt)===Math.sign(Mt)&&(rt=!0),rt?(we=-lt,Ne=ke,ze=Math.sqrt(F)):(we=ke,Ne=lt,ze=Math.sqrt(F/2))}return new me(we/ze,Ne/ze)}let K=[];for(let le=0,de=I.length,he=de-1,we=le+1;le<de;le++,he++,we++)he===de&&(he=0),we===de&&(we=0),K[le]=G(I[le],I[he],I[we]);let q=[],j,fe=K.concat();for(let le=0,de=N;le<de;le++){let he=D[le];j=[];for(let we=0,Ne=he.length,ze=Ne-1,ke=we+1;we<Ne;we++,ze++,ke++)ze===Ne&&(ze=0),ke===Ne&&(ke=0),j[we]=G(he[we],he[ze],he[ke]);q.push(j),fe=fe.concat(j)}let Ae;if(f===0)Ae=Dn.triangulateShape(I,D);else{let le=[],de=[];for(let he=0;he<f;he++){let we=he/f,Ne=g*Math.cos(we*Math.PI/2),ze=_*Math.sin(we*Math.PI/2)+p;for(let ke=0,lt=I.length;ke<lt;ke++){let ht=V(I[ke],K[ke],ze);oe(ht.x,ht.y,-Ne),we===0&&le.push(ht)}for(let ke=0,lt=N;ke<lt;ke++){let ht=D[ke];j=q[ke];let Mt=[];for(let F=0,di=ht.length;F<di;F++){let rt=V(ht[F],j[F],ze);oe(rt.x,rt.y,-Ne),we===0&&Mt.push(rt)}we===0&&de.push(Mt)}}Ae=Dn.triangulateShape(le,de)}let J=Ae.length,re=_+p;for(let le=0;le<$;le++){let de=d?V(z[le],fe[le],re):z[le];y?(v.copy(A.normals[0]).multiplyScalar(de.x),M.copy(A.binormals[0]).multiplyScalar(de.y),E.copy(w[0]).add(v).add(M),oe(E.x,E.y,E.z)):oe(de.x,de.y,0)}for(let le=1;le<=c;le++)for(let de=0;de<$;de++){let he=d?V(z[de],fe[de],re):z[de];y?(v.copy(A.normals[le]).multiplyScalar(he.x),M.copy(A.binormals[le]).multiplyScalar(he.y),E.copy(w[le]).add(v).add(M),oe(E.x,E.y,E.z)):oe(he.x,he.y,u/c*le)}for(let le=f-1;le>=0;le--){let de=le/f,he=g*Math.cos(de*Math.PI/2),we=_*Math.sin(de*Math.PI/2)+p;for(let Ne=0,ze=I.length;Ne<ze;Ne++){let ke=V(I[Ne],K[Ne],we);oe(ke.x,ke.y,u+he)}for(let Ne=0,ze=D.length;Ne<ze;Ne++){let ke=D[Ne];j=q[Ne];for(let lt=0,ht=ke.length;lt<ht;lt++){let Mt=V(ke[lt],j[lt],we);y?oe(Mt.x,Mt.y+w[c-1].y,w[c-1].x+he):oe(Mt.x,Mt.y,u+he)}}}ye(),De();function ye(){let le=a.length/3;if(d){let de=0,he=$*de;for(let we=0;we<J;we++){let Ne=Ae[we];qe(Ne[2]+he,Ne[1]+he,Ne[0]+he)}de=c+f*2,he=$*de;for(let we=0;we<J;we++){let Ne=Ae[we];qe(Ne[0]+he,Ne[1]+he,Ne[2]+he)}}else{for(let de=0;de<J;de++){let he=Ae[de];qe(he[2],he[1],he[0])}for(let de=0;de<J;de++){let he=Ae[de];qe(he[0]+$*c,he[1]+$*c,he[2]+$*c)}}r.addGroup(le,a.length/3-le,0)}function De(){let le=a.length/3,de=0;Le(I,de),de+=I.length;for(let he=0,we=D.length;he<we;he++){let Ne=D[he];Le(Ne,de),de+=Ne.length}r.addGroup(le,a.length/3-le,1)}function Le(le,de){let he=le.length;for(;--he>=0;){let we=he,Ne=he-1;Ne<0&&(Ne=le.length-1);for(let ze=0,ke=c+f*2;ze<ke;ze++){let lt=$*ze,ht=$*(ze+1),Mt=de+we+lt,F=de+Ne+lt,di=de+Ne+ht,rt=de+we+ht;ot(Mt,F,di,rt)}}}function oe(le,de,he){l.push(le),l.push(de),l.push(he)}function qe(le,de,he){Ue(le),Ue(de),Ue(he);let we=a.length/3,Ne=T.generateTopUV(r,a,we-3,we-2,we-1);At(Ne[0]),At(Ne[1]),At(Ne[2])}function ot(le,de,he,we){Ue(le),Ue(de),Ue(we),Ue(de),Ue(he),Ue(we);let Ne=a.length/3,ze=T.generateSideWallUV(r,a,Ne-6,Ne-3,Ne-2,Ne-1);At(ze[0]),At(ze[1]),At(ze[3]),At(ze[1]),At(ze[2]),At(ze[3])}function Ue(le){a.push(l[le*3+0]),a.push(l[le*3+1]),a.push(l[le*3+2])}function At(le){s.push(le.x),s.push(le.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return X0(i,r,t)}static fromJSON(t,i){let r=[];for(let s=0,o=t.shapes.length;s<o;s++){let n=i[t.shapes[s]];r.push(n)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new mc[a.type]().fromJSON(a)),new Rm(r,t.options)}},W0={generateTopUV:function(e,t,i,r,a){let s=t[i*3],o=t[i*3+1],n=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new me(s,o),new me(n,l),new me(h,c)]},generateSideWallUV:function(e,t,i,r,a,s){let o=t[i*3],n=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],g=t[a*3+1],_=t[a*3+2],p=t[s*3],f=t[s*3+1],m=t[s*3+2];return Math.abs(n-c)<Math.abs(o-h)?[new me(o,1-l),new me(h,1-u),new me(d,1-_),new me(p,1-m)]:[new me(n,1-l),new me(c,1-u),new me(g,1-_),new me(f,1-m)]}};function X0(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let s=e[r];i.shapes.push(s.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var Aa=class Cm extends Pi{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,o=i/2,n=Math.floor(r),l=Math.floor(a),h=n+1,c=l+1,u=t/n,d=i/l,g=[],_=[],p=[],f=[];for(let m=0;m<c;m++){let T=m*d-o;for(let w=0;w<h;w++){let y=w*u-s;_.push(y,-T,0),p.push(0,0,1),f.push(w/n),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<n;T++){let w=T+h*m,y=T+h*(m+1),A=T+1+h*(m+1),M=T+1+h*m;g.push(w,y,M),g.push(y,A,M)}this.setIndex(g),this.setAttribute("position",new Ci(_,3)),this.setAttribute("normal",new Ci(p,3)),this.setAttribute("uv",new Ci(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cm(t.width,t.height,t.widthSegments,t.heightSegments)}};function hs(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(rp(a))a.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(rp(a[0])){let s=[];for(let o=0,n=a.length;o<n;o++)s[o]=a[o].clone();t[i][r]=s}else t[i][r]=a.slice();else t[i][r]=a}}return t}function bi(e){let t={};for(let i=0;i<e.length;i++){let r=hs(e[i]);for(let a in r)t[a]=r[a]}return t}function rp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function j0(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function ap(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ft.workingColorSpace}var q0={clone:hs,merge:bi},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=j0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(r.value);break;case"v2":this.uniforms[i].value=new me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},K0=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$0=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},J0=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Un(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ho=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let n=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===n)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Q0=class extends ho{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],n=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Zu:a=e,o=2*t-i;break;case Ku:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(n===void 0)switch(this.getSettings_().endingEnd){case Zu:s=e,n=2*i-t;break;case Ku:s=1,n=i+r[1]-r[0];break;default:s=e-1,n=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(n-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),_=g*g,p=_*g,f=-u*p+2*u*_-u*g,m=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-d)*p+(1.5+d)*_+.5*g,w=d*p-d*_;for(let y=0;y!==o;++y)a[y]=f*s[h+y]+m*s[l+y]+T*s[n+y]+w*s[c+y];return a}},ev=class extends ho{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==o;++u)a[u]=s[l+u]*c+s[n+u]*h;return a}},tv=class extends ho{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},iv=class extends ho{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,h=this.inTangents,c=this.outTangents;if(!h||!c){let g=(i-t)/(r-t),_=1-g;for(let p=0;p!==o;++p)a[p]=s[l+p]*_+s[n+p]*g;return a}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let _=s[l+g],p=s[n+g],f=d*u+g*2,m=c[f],T=c[f+1],w=e*u+g*2,y=h[w],A=h[w+1],M=av(i,t,m,y,r);a[g]=sp(M,_,T,A,p)}return a}};function sp(e,t,i,r,a){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*r+e*e*e*a}function rv(e,t,i,r,a){let s=1-e;return 3*s*s*(i-t)+6*s*e*(r-i)+3*e*e*(a-r)}function av(e,t,i,r,a){let s=(e-t)/(a-t);for(let o=0;o<8;o++){let n=sp(s,t,i,r,a)-e;if(Math.abs(n)<1e-10)break;let l=rv(s,t,i,r,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-n/l))}return s}var xr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Un(e.settings)&&(i.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ev(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Q0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new iv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rn:t=this.InterpolantFactoryMethodDiscrete;break;case Dh:t=this.InterpolantFactoryMethodLinear;break;case Uh:t=this.InterpolantFactoryMethodSmooth;break;case qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rn;case this.InterpolantFactoryMethodLinear:return Dh;case this.InterpolantFactoryMethodSmooth:return Uh;case this.InterpolantFactoryMethodBezier:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Un(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Un(this.settings)&&(np(this.settings.inTangents,e),np(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let n=i[o];if(typeof n=="number"&&isNaN(n)){je("KeyframeTrack: Time is not a valid number.",this,o,n),e=!1;break}if(s!==null&&s>n){je("KeyframeTrack: Out of order keys.",this,o,n,s),e=!1;break}s=n}if(r!==void 0&&xg(r))for(let o=0,n=r.length;o!==n;++o){let l=r[o];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Uh,a=e.length-1,s=1;for(let o=1;o<a;++o){let n=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)n=!0;else{let c=o*i,u=c-i,d=c+i;for(let g=0;g!==i;++g){let _=t[c+g];if(_!==t[u+g]||_!==t[d+g]){n=!0;break}}}if(n){if(o!==s){e[s]=e[o];let c=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,n=s*i,l=0;l!==i;++l)t[n+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Un(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function op(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function np(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}xr.prototype.ValueTypeName="",xr.prototype.TimeBufferType=Float32Array,xr.prototype.ValueBufferType=Float32Array,xr.prototype.DefaultInterpolation=Dh;var co=class extends xr{constructor(e,t,i){super(e,t,i)}};co.prototype.ValueTypeName="bool",co.prototype.ValueBufferType=Array,co.prototype.DefaultInterpolation=rn,co.prototype.InterpolantFactoryMethodLinear=void 0,co.prototype.InterpolantFactoryMethodSmooth=void 0;var sv=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}};sv.prototype.ValueTypeName="color";var ov=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}};ov.prototype.ValueTypeName="number";var nv=class extends ho{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)$r.slerpFlat(a,0,s,l-o,s,l,n);return a}},lp=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new nv(this.times,this.values,this.getValueSize(),e)}};lp.prototype.ValueTypeName="quaternion",lp.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends xr{constructor(e,t,i){super(e,t,i)}};uo.prototype.ValueTypeName="string",uo.prototype.ValueBufferType=Array,uo.prototype.DefaultInterpolation=rn,uo.prototype.InterpolantFactoryMethodLinear=void 0,uo.prototype.InterpolantFactoryMethodSmooth=void 0;var lv=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}};lv.prototype.ValueTypeName="vector";var _c={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(hp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!hp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function hp(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var hv=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,n,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),n?n(h):h},this.setURLModifier=function(h){return n=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],g=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cv=new hv,xc=class{constructor(e){this.manager=e!==void 0?e:cv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=new WeakMap,uv=class extends xc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=_c.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let c=us.get(s);c===void 0&&(c=[],us.set(s,c)),c.push({onLoad:t,onError:r})}return s}let o=js("img");function n(){h(),t&&t(this);let c=us.get(this)||[];for(let u=0;u<c.length;u++){let d=c[u];d.onLoad&&d.onLoad(this)}us.delete(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),_c.remove(`image:${e}`);let u=us.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(c)}us.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",n,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",n,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_c.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},dv=class extends xc{constructor(e){super(e)}load(e,t,i,r){let a=new Fi,s=new uv(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},In=new B,On=new $r,yr=new B,cp=class extends xa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(In,On,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(In,On,yr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(In,On,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(In,On,yr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ia=new B,up=new me,dp=new me,ar=class extends cp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ia.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ia.x,ia.y).multiplyScalar(-e/ia.z),ia.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ia.x,ia.y).multiplyScalar(-e/ia.z)}getViewSize(e,t){return this.getViewBounds(e,up,dp),t.subVectors(dp,up)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let n=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/n,t-=s.offsetY*i/l,r*=s.width/n,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pp=class extends cp{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,n=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,n=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pv=class extends Pi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ds=-90,ps=1,yc=class extends xa{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ar(ds,ps,e,t);r.layers=this.layers,this.add(r);let a=new ar(ds,ps,e,t);a.layers=this.layers,this.add(a);let s=new ar(ds,ps,e,t);s.layers=this.layers,this.add(s);let o=new ar(ds,ps,e,t);o.layers=this.layers,this.add(o);let n=new ar(ds,ps,e,t);n.layers=this.layers,this.add(n);let l=new ar(ds,ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,n]=t;for(let l of t)this.remove(l);if(e===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),n.up.set(0,1,0),n.lookAt(0,0,-1);else if(e===sn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),n.up.set(0,-1,0),n.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,n,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fv=class extends ar{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Mc="\\[\\]\\.:\\/",mv=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",gv="[^"+Mc.replace("\\.","")+"]",vv=/((?:WC+[\/:])*)/.source.replace("WC",Sc),_v=/(WCOD+)?/.source.replace("WCOD",gv),xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),Mv=new RegExp("^"+vv+_v+xv+yv+"$"),Sv=["material","materials","bones","map"],zn=["__proto__","constructor","prototype"],bv=class{constructor(e,t,i){let r=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class Ds{constructor(t,i,r){this.path=i,this.parsedPath=r||Ds.parseTrackName(i),this.node=Ds.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Ds.Composite(t,i,r):new Ds(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(t){let i=Mv.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);Sv.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let o=0;o<s.length;o++){let n=s[o];if(n.name===i||n.uuid===i)return n;let l=r(n.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=Ds.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(zn.includes(r)||zn.includes(i.objectIndex)||zn.includes(a)||zn.includes(s)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[a];if(o===void 0){let h=i.nodeName;je("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let n=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?n=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(n=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][n]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=bv,Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray],Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kS=new Float32Array(1),BS=(Fs=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let s=this.elements;return s[0]=t,s[2]=i,s[1]=r,s[3]=a,this}},Fs.prototype.isMatrix2=!0,Fs);function fp(e,t,i,r){let a=Ev(r);switch(i){case Xu:return e*t;case Ql:return e*t/a.components*a.byteLength;case eh:return e*t/a.components*a.byteLength;case ga:return e*t*2/a.components*a.byteLength;case th:return e*t*2/a.components*a.byteLength;case ju:return e*t*3/a.components*a.byteLength;case $i:return e*t*4/a.components*a.byteLength;case ih:return e*t*4/a.components*a.byteLength;case Ko:case $o:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Qo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ah:case oh:return Math.max(e,16)*Math.max(t,8)/4;case rh:case sh:return Math.max(e,8)*Math.max(t,8)/2;case nh:case lh:case ch:case uh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hh:case en:case dh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case vh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _h:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case bh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ah:case Rh:case Ch:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ph:case Lh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tn:case Nh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Ev(e){switch(e){case Hi:case Gu:return{byteLength:1,components:1};case Ws:case Vu:case Ki:return{byteLength:2,components:1};case $l:case Jl:return{byteLength:2,components:4};case gr:case Kl:case zi:return{byteLength:4,components:1};case Hu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mp(){let e=null,t=!1,i=null,r=null;function a(s,o){r=e.requestAnimationFrame(a),i(s,o)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function Tv(e){let t=new WeakMap;function i(l,h){let c=l.array,u=l.usage,d=c.byteLength,g=e.createBuffer();e.bindBuffer(h,g),e.bufferData(h,c,u),l.onUploadCallback();let _;if(c instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=e.HALF_FLOAT;else if(c instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=e.SHORT;else if(c instanceof Uint32Array)_=e.UNSIGNED_INT;else if(c instanceof Int32Array)_=e.INT;else if(c instanceof Int8Array)_=e.BYTE;else if(c instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,c){let u=h.array,d=h.updateRanges;if(e.bindBuffer(c,l),d.length===0)e.bufferSubData(c,0,u);else{d.sort(a);let g=0;for(let _=1;_<d.length;_++){let p=d[g],f=d[_];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++g,d[g]=f)}d.length=g+1;for(let _=0,p=d.length;_<p;_++){let f=d[_];e.bufferSubData(c,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function n(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:s,remove:o,update:n}}var wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Av=`#ifdef USE_ALPHAHASH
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
#endif`,Rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nv=`#ifdef USE_AOMAP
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
#endif`,Dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uv=`#ifdef USE_BATCHING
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
#endif`,Iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kv=`#ifdef USE_IRIDESCENCE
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
#endif`,Bv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zv=`#define PI 3.141592653589793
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
} // validated`,Kv=`vec3 transformedNormal = objectNormal;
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
#endif`,$v=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d1=`#ifdef USE_GRADIENTMAP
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
}`,p1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v1=`#ifdef USE_ANISOTROPY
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
#endif`,_1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,b1=`uniform sampler2D dfgLUT;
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
}`,E1=`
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,O1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k1=`#if defined( USE_MORPHCOLORS )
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
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y1=`#ifdef USE_NORMALMAP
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
#endif`,Z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c_=`float getShadowMask() {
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
}`,u_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w_=`uniform sampler2D t2D;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform float backgroundBlurriness;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,N_=`#if DEPTH_PACKING == 3200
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
}`,D_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,F_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,W_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,j_=`#define NORMAL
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
}`,q_=`#define PHONG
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
}`,Y_=`#define PHONG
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
}`,Z_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,$_=`#define TOON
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
}`,J_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:wv,alphahash_pars_fragment:Av,alphamap_fragment:Rv,alphamap_pars_fragment:Cv,alphatest_fragment:Pv,alphatest_pars_fragment:Lv,aomap_fragment:Nv,aomap_pars_fragment:Dv,batching_pars_vertex:Uv,batching_vertex:Iv,begin_vertex:Ov,beginnormal_vertex:zv,bsdfs:Fv,iridescence_fragment:kv,bumpmap_pars_fragment:Bv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Vv,clipping_planes_pars_vertex:Hv,clipping_planes_vertex:Wv,color_fragment:Xv,color_pars_fragment:jv,color_pars_vertex:qv,color_vertex:Yv,common:Zv,defaultnormal_vertex:Kv,displacementmap_pars_vertex:$v,displacementmap_vertex:Jv,emissivemap_fragment:Qv,emissivemap_pars_fragment:e1,colorspace_fragment:t1,colorspace_pars_fragment:i1,envmap_fragment:r1,envmap_common_pars_fragment:a1,envmap_pars_fragment:s1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:v1,envmap_vertex:n1,fog_vertex:l1,fog_pars_vertex:h1,fog_fragment:c1,fog_pars_fragment:u1,gradientmap_pars_fragment:d1,lightmap_pars_fragment:p1,lights_lambert_fragment:f1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:_1,lights_toon_pars_fragment:x1,lights_phong_fragment:y1,lights_phong_pars_fragment:M1,lights_physical_fragment:S1,lights_physical_pars_fragment:b1,lights_fragment_begin:E1,lights_fragment_maps:T1,lights_fragment_end:w1,lightprobes_pars_fragment:A1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:P1,logdepthbuf_vertex:L1,map_fragment:N1,map_pars_fragment:D1,map_particle_fragment:U1,map_particle_pars_fragment:I1,metalnessmap_fragment:O1,metalnessmap_pars_fragment:z1,morphinstance_vertex:F1,morphcolor_vertex:k1,morphnormal_vertex:B1,morphtarget_pars_vertex:G1,morphtarget_vertex:V1,normal_fragment_begin:H1,normal_fragment_maps:W1,normal_pars_fragment:X1,normal_pars_vertex:j1,normal_vertex:q1,normalmap_pars_fragment:Y1,clearcoat_normal_fragment_begin:Z1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:$1,iridescence_pars_fragment:J1,opaque_fragment:Q1,packing:e_,premultiplied_alpha_fragment:t_,project_vertex:i_,dithering_fragment:r_,dithering_pars_fragment:a_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:n_,shadowmap_pars_vertex:l_,shadowmap_vertex:h_,shadowmask_pars_fragment:c_,skinbase_vertex:u_,skinning_pars_vertex:d_,skinning_vertex:p_,skinnormal_vertex:f_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:v_,tonemapping_pars_fragment:__,transmission_fragment:x_,transmission_pars_fragment:y_,uv_pars_fragment:M_,uv_pars_vertex:S_,uv_vertex:b_,worldpos_vertex:E_,background_vert:T_,background_frag:w_,backgroundCube_vert:A_,backgroundCube_frag:R_,cube_vert:C_,cube_frag:P_,depth_vert:L_,depth_frag:N_,distance_vert:D_,distance_frag:U_,equirect_vert:I_,equirect_frag:O_,linedashed_vert:z_,linedashed_frag:F_,meshbasic_vert:k_,meshbasic_frag:B_,meshlambert_vert:G_,meshlambert_frag:V_,meshmatcap_vert:H_,meshmatcap_frag:W_,meshnormal_vert:X_,meshnormal_frag:j_,meshphong_vert:q_,meshphong_frag:Y_,meshphysical_vert:Z_,meshphysical_frag:K_,meshtoon_vert:$_,meshtoon_frag:J_,points_vert:Q_,points_frag:ex,shadow_vert:tx,shadow_frag:ix,sprite_vert:rx,sprite_frag:ax},bc=class extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new zd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hc(5,5,5),a=new _i({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:Wa});a.uniforms.tEquirect.value=t;let s=new Je(r,a),o=t.minFilter;return t.minFilter===Kr&&(t.minFilter=Si),new yc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},gp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yc(1,10,null),this._boxMesh=new Je(new hc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Zr||e.mapping===ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fn(e,t,i){return new bc(e,{minFilter:Kr,generateMipmaps:t,type:Ki,colorSpace:Xs,depthBuffer:i})}function fs(e,t,i){return new _i({name:e,uniforms:t,vertexShader:st.cube_vert,fragmentShader:i,side:Mi,blending:Wa,depthTest:!1,depthWrite:!1})}function vp(e){return fs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _p(e){return fs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sx=256,xp=256,ox=512,nx=class{constructor(e){this._cubeMapGenerator=new gp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(on(6/a),16),sx),o=Math.min(2*s,xp),n=2/o,l=2/s,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-n*n/6,0)),.25*l);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=Fn(s,!1,!1),i.texture.minFilter=Si);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lx());let u=this._blurMaterial.uniforms;return u.envMap.value=c.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(c.width/o),u.sourceSize.value=o,u.radius.value=s>16?Math.ceil(4*h/n):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Zr||e.mapping===ma?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(on(i),xp),ox);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fn(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lx(){return fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Mr={basic:{uniforms:bi([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:bi([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:bi([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:bi([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:bi([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ct(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:bi([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:bi([Se.points,Se.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:bi([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:bi([Se.common,Se.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:bi([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:bi([Se.sprite,Se.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:bi([Se.common,Se.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:bi([Se.lights,Se.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Mr.physical={uniforms:bi([Mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var kn={r:0,b:0,g:0},hx=new Nt,yp=new tt;yp.set(-1,0,0,0,1,0,0,0,1);function cx(e,t,i,r,a,s){let o=new ct(0),n=a===!0?0:1,l,h,c=null,u=0,d=null,g=new WeakMap,_=null;function p(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Zr||v===ma||v===Yo||v===Zo)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(A):M=t.get(M)}return M}function f(A){let M=A.background,v=g.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},g.set(A,v));let E=A.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==E){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new nx(e)),v.renderTarget=_.fromTexture(M,E,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function m(A){let M=!1,v=p(A);v===null?w(o,n):v&&v.isColor&&(w(v,1),M=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(A,M){let v=p(M);v&&v.isCubeTexture?(h===void 0&&(h=new Je(new hc(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:hs(Mr.backgroundCube.uniforms),vertexShader:Mr.backgroundCube.vertexShader,fragmentShader:Mr.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(yp),h.material.toneMapped=ft.getTransfer(v.colorSpace)!==Tt,(c!==v||u!==v.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,c=v,u=v.version,d=e.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Je(new Aa(2,2),new _i({name:"BackgroundMaterial",uniforms:hs(Mr.background.uniforms),vertexShader:Mr.background.vertexShader,fragmentShader:Mr.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(v.colorSpace)!==Tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||u!==v.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,c=v,u=v.version,d=e.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,M){A.getRGB(kn,ap(e)),i.buffers.color.setClear(kn.r,kn.g,kn.b,M,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),n=M,w(o,n)},getClearAlpha:function(){return n},setClearAlpha:function(A){n=A,w(o,n)},render:m,addToRenderList:T,dispose:y}}function ux(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),s=a,o=!1;function n(D,U,N,I,V){let $=!1,G=u(D,I,N,U);s!==G&&(s=G,h(s.object)),$=g(D,I,N,V),$&&_(D,I,N,V),V!==null&&t.update(V,e.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(D,U,N,I),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return e.createVertexArray()}function h(D){return e.bindVertexArray(D)}function c(D){return e.deleteVertexArray(D)}function u(D,U,N,I){let V=I.wireframe===!0,$=r[U.id];$===void 0&&($={},r[U.id]=$);let G=D.isInstancedMesh===!0?D.id:0,K=$[G];K===void 0&&(K={},$[G]=K);let q=K[N.id];q===void 0&&(q={},K[N.id]=q);let j=q[V];return j===void 0&&(j=d(l()),q[V]=j),j}function d(D){let U=[],N=[],I=[];for(let V=0;V<i;V++)U[V]=0,N[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:I,object:D,attributes:{},index:null}}function g(D,U,N,I){let V=s.attributes,$=U.attributes,G=0,K=N.getAttributes();for(let q in K)if(K[q].location>=0){let j=V[q],fe=$[q];if(fe===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor)),j===void 0||j.attribute!==fe||fe&&j.data!==fe.data)return!0;G++}return s.attributesNum!==G||s.index!==I}function _(D,U,N,I){let V={},$=U.attributes,G=0,K=N.getAttributes();for(let q in K)if(K[q].location>=0){let j=$[q];j===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));let fe={};fe.attribute=j,j&&j.data&&(fe.data=j.data),V[q]=fe,G++}s.attributes=V,s.attributesNum=G,s.index=I}function p(){let D=s.newAttributes;for(let U=0,N=D.length;U<N;U++)D[U]=0}function f(D){m(D,0)}function m(D,U){let N=s.newAttributes,I=s.enabledAttributes,V=s.attributeDivisors;N[D]=1,I[D]===0&&(e.enableVertexAttribArray(D),I[D]=1),V[D]!==U&&(e.vertexAttribDivisor(D,U),V[D]=U)}function T(){let D=s.newAttributes,U=s.enabledAttributes;for(let N=0,I=U.length;N<I;N++)U[N]!==D[N]&&(e.disableVertexAttribArray(N),U[N]=0)}function w(D,U,N,I,V,$,G){G===!0?e.vertexAttribIPointer(D,U,N,V,$):e.vertexAttribPointer(D,U,N,I,V,$)}function y(D,U,N,I){p();let V=I.attributes,$=N.getAttributes(),G=U.defaultAttributeValues;for(let K in $){let q=$[K];if(q.location>=0){let j=V[K];if(j===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let fe=j.normalized,Ae=j.itemSize,J=t.get(j);if(J===void 0)continue;let re=J.buffer,ye=J.type,De=J.bytesPerElement,Le=ye===e.INT||ye===e.UNSIGNED_INT||j.gpuType===Kl;if(j.isInterleavedBufferAttribute){let oe=j.data,qe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,ot=j.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ue=0;Ue<q.locationSize;Ue++)m(q.location+Ue,oe.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ue=0;Ue<q.locationSize;Ue++)f(q.location+Ue);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Ue=0;Ue<q.locationSize;Ue++)w(q.location+Ue,Ae/q.locationSize,ye,fe,qe*De,(ot+Ae/q.locationSize*Ue)*De,Le)}else{if(j.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe,j.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let oe=0;oe<q.locationSize;oe++)f(q.location+oe);e.bindBuffer(e.ARRAY_BUFFER,re);for(let oe=0;oe<q.locationSize;oe++)w(q.location+oe,Ae/q.locationSize,ye,fe,Ae*De,Ae/q.locationSize*oe*De,Le)}}else if(G!==void 0){let fe=G[K];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(q.location,fe);break;case 3:e.vertexAttrib3fv(q.location,fe);break;case 4:e.vertexAttrib4fv(q.location,fe);break;default:e.vertexAttrib1fv(q.location,fe)}}}}T()}function A(){P();for(let D in r){let U=r[D];for(let N in U){let I=U[N];for(let V in I){let $=I[V];for(let G in $)c($[G].object),delete $[G];delete I[V]}}delete r[D]}}function M(D){if(r[D.id]===void 0)return;let U=r[D.id];for(let N in U){let I=U[N];for(let V in I){let $=I[V];for(let G in $)c($[G].object),delete $[G];delete I[V]}}delete r[D.id]}function v(D){for(let U in r){let N=r[U];for(let I in N){let V=N[I];if(V[D.id]===void 0)continue;let $=V[D.id];for(let G in $)c($[G].object),delete $[G];delete V[D.id]}}}function E(D){for(let U in r){let N=r[U],I=D.isInstancedMesh===!0?D.id:0,V=N[I];if(V!==void 0){for(let $ in V){let G=V[$];for(let K in G)c(G[K].object),delete G[K];delete V[$]}delete N[I],Object.keys(N).length===0&&delete r[U]}}}function P(){z(),o=!0,s!==a&&(s=a,h(s.object))}function z(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:n,reset:P,resetDefaultState:z,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:p,enableAttribute:f,disableUnusedAttributes:T}}function dx(e,t,i){let r;function a(l){r=l}function s(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function o(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function n(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];i.update(u,r,1)}this.setMode=a,this.render=s,this.renderInstances=o,this.renderMultiDraw=n}function px(e,t,i,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(v){return!(v!==$i&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function n(v){let E=v===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Hi&&v!==zi&&!E&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(Xe("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&u===!1;i.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:n,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:_,maxTextureSize:p,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:y,maxSamples:A,samples:M}}function fx(e){let t=this,i=null,r=0,a=!1,s=!1,o=new ta,n=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||r!==0||a;return a=d,r=u.length,g},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,g){let _=u.clippingPlanes,p=u.clipIntersection,f=u.clipShadows,m=e.get(u);if(!a||_===null||_.length===0||s&&!f)s?c(null):h();else{let T=s?0:r,w=T*4,y=m.clippingState||null;l.value=y,y=c(_,d,w,g);for(let A=0;A!==w;++A)y[A]=i[A];m.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,g,_){let p=u!==null?u.length:0,f=null;if(p!==0){if(f=l.value,_!==!0||f===null){let m=g+p*4,T=d.matrixWorldInverse;n.getNormalMatrix(T),(f===null||f.length<m)&&(f=new Float32Array(m));for(let w=0,y=g;w!==p;++w,y+=4)o.copy(u[w]).applyMatrix4(T,n),o.normal.toArray(f,y),f[y+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,f}}var Mp=256,mx=3,gx=20,Sp=256,bp=16,vx=3,_x=new B,xx=new ct,Ep=class Pm{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gp(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,s={}){let{size:o=256,position:n=_x}=s,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(xx));let f=new yc(r,a,c);return f.position.copy(n),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=_,t.background=p,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Mp,on(t))}_fromTexture(t,i){t.mapping===Zr||t.mapping===ma?this._setSize(t.image.length===0?Mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Fn(t,!1,!1),r=Math.log2(t)-mx;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Fn(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yx(),this._integrationMaterial=Mx());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(i/bp);for(let o=0;o<=r;o++){let n=Pm.lodToRoughness(o,r);if(o>r-vx)s.roughness.value=n,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=n>0?Math.log2(i)+.5*Math.log2(6/(Sp*Math.pow(n,4)))+.5:0;a.roughness.value=n,a.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Sx());let r=this._blurMaterial,a=r.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,r)}};function yx(){return fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function Mx(){return fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bp}},`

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
	`)}function Sx(){return fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gx}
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
	`)}function bx(e){let t=new WeakMap,i=new WeakMap,r=null;function a(d,g=!1){return d==null?null:g?o(d):s(d)}function s(d){if(d&&d.isTexture){let g=d.mapping;if(g===Yo||g===Zo)if(t.has(d)){let _=t.get(d).texture;return n(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let p=new bc(_.height);return p.fromEquirectangularTexture(e,d),t.set(d,p),d.addEventListener("dispose",h),n(p.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,_=g===Yo||g===Zo,p=g===Zr||g===ma;if(_||p){let f=i.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return r===null&&(r=new Ep(e)),f=_?r.fromEquirectangular(d,f):r.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,i.set(d,f),f.texture;if(f!==void 0)return f.texture;{let T=d.image;return _&&T&&T.height>0||p&&T&&l(T)?(r===null&&(r=new Ep(e)),f=_?r.fromEquirectangular(d):r.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,i.set(d,f),d.addEventListener("dispose",c),f.texture):null}}}return d}function n(d,g){return g===Yo?d.mapping=Zr:g===Zo&&(d.mapping=ma),d}function l(d){let g=0,_=6;for(let p=0;p<_;p++)d[p]!==void 0&&g++;return g===_}function h(d){let g=d.target;g.removeEventListener("dispose",h);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function c(d){let g=d.target;g.removeEventListener("dispose",c);let _=i.get(g);_!==void 0&&(i.delete(g),_.dispose())}function u(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:u}}function Ex(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Lr("WebGLRenderer: "+r+" extension not supported."),a}}}function Tx(e,t,i,r){let a={},s=new WeakMap,o=new FinalizationRegistry(_=>delete a[_]);function n(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",n),delete a[_.id],o.unregister(_);let p=s.get(_);p&&(t.remove(p),s.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(_,p){return a[p.id]!==void 0||(p.addEventListener("dispose",n),a[p.id]=new WeakRef(p),o.register(p,p.id,p),i.memory.geometries++),p}function c(_){let p=_.attributes;for(let f in p)t.update(p[f],e.ARRAY_BUFFER)}function u(_){let p=_.index,f=_.attributes.position,m=0;if(f===void 0)return;let T=p!==null?p.count:f.count-1,w=f.count>=65535?wd:Td,y=new w(Math.ceil(T/3)*6,1),A=y.array;if(p!==null){let v=p.array;m=p.version;for(let E=0,P=0;E<T;E+=3){let z=v[E+0],D=v[E+1],U=v[E+2];A[P++]=z,A[P++]=D,A[P++]=D,A[P++]=U,A[P++]=U,A[P++]=z}}else{m=f.version;for(let v=0,E=0;v<T;v+=3){let P=v+0,z=v+1,D=v+2;A[E++]=P,A[E++]=z,A[E++]=z,A[E++]=D,A[E++]=D,A[E++]=P}}y.version=m;let M=s.get(_);M&&t.remove(M),s.set(_,y)}function d(_){let p=s.get(_);if(p){let f=_.index;f!==null&&p.version<f.version&&u(_)}else u(_);return s.get(_)}function g(){for(let _ in a){let p=a[_].deref();p!==void 0&&l(p)}}return{get:h,update:c,getWireframeAttribute:d,dispose:g}}function wx(e,t,i){let r;function a(u){r=u}let s,o;function n(u){s=u.type,o=u.bytesPerElement}function l(u,d){e.drawElements(r,d,s,u*o),i.update(d,r,1)}function h(u,d,g){g!==0&&(e.drawElementsInstanced(r,d,s,u*o,g),i.update(d,r,g))}function c(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,s,u,0,g);let _=0;for(let p=0;p<g;p++)_+=d[p];i.update(_,r,1)}this.setMode=a,this.setIndex=n,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Ax(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,o,n){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=n*(s/3);break;case e.LINES:i.lines+=n*(s/2);break;case e.LINE_STRIP:i.lines+=n*(s-1);break;case e.LINE_LOOP:i.lines+=n*s;break;case e.POINTS:i.points+=n*s;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Rx(e,t,i){let r=new WeakMap,a=new Dt;function s(o,n,l){let h=o.morphTargetInfluences,c=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(n);if(d===void 0||d.count!==u){let g=function(){E.dispose(),r.delete(n),n.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();let _=n.morphAttributes.position!==void 0,p=n.morphAttributes.normal!==void 0,f=n.morphAttributes.color!==void 0,m=n.morphAttributes.position||[],T=n.morphAttributes.normal||[],w=n.morphAttributes.color||[],y=0;_===!0&&(y=1),p===!0&&(y=2),f===!0&&(y=3);let A=n.attributes.position.count*y,M=1;A>t.maxTextureSize&&(M=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let v=new Float32Array(A*M*4*u),E=new dd(v,A,M,u);E.type=zi,E.needsUpdate=!0;let P=y*4;for(let z=0;z<u;z++){let D=m[z],U=T[z],N=w[z],I=A*M*4*z;for(let V=0;V<D.count;V++){let $=V*P;_===!0&&(a.fromBufferAttribute(D,V),v[I+$+0]=a.x,v[I+$+1]=a.y,v[I+$+2]=a.z,v[I+$+3]=0),p===!0&&(a.fromBufferAttribute(U,V),v[I+$+4]=a.x,v[I+$+5]=a.y,v[I+$+6]=a.z,v[I+$+7]=0),f===!0&&(a.fromBufferAttribute(N,V),v[I+$+8]=a.x,v[I+$+9]=a.y,v[I+$+10]=a.z,v[I+$+11]=N.itemSize===4?a.w:1)}}d={count:u,texture:E,size:new me(A,M)},r.set(n,d),n.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,i);else{let g=0;for(let p=0;p<h.length;p++)g+=h[p];let _=n.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function Cx(e,t,i,r,a){let s=new WeakMap;function o(h){let c=a.render.frame,u=h.geometry,d=t.get(h,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;s.get(g)!==c&&(g.update(),s.set(g,c))}return d}function n(){s=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:o,dispose:n}}var Px={[Nu]:"LINEAR_TONE_MAPPING",[Du]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[Fu]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function Lx(e,t,i,r,a,s){let o=new Qi(t,i,{type:e,depthBuffer:a,stencilBuffer:s,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),n=null,l=null,h=null,c=new Pi;c.setAttribute("position",new Ci([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ci([0,2,0,0,2,0],2));let u=new K0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Je(c,u),g=new pp(-1,1,1,-1,0,1),_=null,p=null,f=!1,m,T=null,w=[],y=!1,A=performance.now();this.setSize=function(M,v){o.setSize(M,v),n!==null&&n.setSize(M,v),l!==null&&l.setSize(M,v);for(let E=0;E<w.length;E++){let P=w[E];P.setSize&&P.setSize(M,v)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let v=o.width,E=o.height;w.length>0&&n===null&&(n=new Qi(v,E,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),l=new Qi(v,E,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));let P=a===!0&&w.some(z=>z.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&h===null&&(h=new ns(v,E),s===!0&&(h.format=Cr,h.type=ja)),o.dispose(),o.depthTexture=P?h:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let z=0;z<w.length;z++){let D=w[z];D.setSize&&D.setSize(v,E),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(h)}},this.begin=function(M,v){if(f||M.toneMapping===fr&&w.length===0)return!1;if(T=v,v!==null){let E=v.width,P=v.height;(o.width!==E||o.height!==P)&&this.setSize(E,P)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=fr,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,f=!0;let v=performance.now(),E=(v-A)/1e3;A=v;let P=o,z=n;for(let D=0;D<w.length;D++){let U=w[D];U.enabled!==!1&&(U.render(M,z,P,E),U.needsSwap!==!1&&(P=z,z=z===n?l:n))}if(_!==M.outputColorSpace||p!==M.toneMapping){_=M.outputColorSpace,p=M.toneMapping,u.defines={},ft.getTransfer(_)===Tt&&(u.defines.SRGB_TRANSFER="");let D=Px[p];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(T),M.render(d,g),T=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),n!==null&&n.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Tp=new Fi,wp=new ns(1,1),Ap=new Fd(1),Rp=new dd,Cp=new Wg,Pp=new zd,Lp=[],Np=[],Dp=new Float32Array(16),Up=new Float32Array(9),Ip=new Float32Array(4);function ms(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=Lp[a];if(s===void 0&&(s=new Float32Array(a),Lp[a]=s),t!==0){r.toArray(s,0);for(let o=1,n=0;o!==t;++o)n+=i,e[o].toArray(s,n)}return s}function ti(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function ii(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Bn(e,t){let i=Np[t];i===void 0&&(i=new Int32Array(t),Np[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Nx(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Dx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ti(i,t))return;e.uniform2fv(this.addr,t),ii(i,t)}}function Ux(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ti(i,t))return;e.uniform3fv(this.addr,t),ii(i,t)}}function Ix(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ti(i,t))return;e.uniform4fv(this.addr,t),ii(i,t)}}function Ox(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ti(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ii(i,t)}else{if(ti(i,r))return;Ip.set(r),e.uniformMatrix2fv(this.addr,!1,Ip),ii(i,r)}}function zx(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ti(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ii(i,t)}else{if(ti(i,r))return;Up.set(r),e.uniformMatrix3fv(this.addr,!1,Up),ii(i,r)}}function Fx(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ti(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ii(i,t)}else{if(ti(i,r))return;Dp.set(r),e.uniformMatrix4fv(this.addr,!1,Dp),ii(i,r)}}function kx(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Bx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ti(i,t))return;e.uniform2iv(this.addr,t),ii(i,t)}}function Gx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ti(i,t))return;e.uniform3iv(this.addr,t),ii(i,t)}}function Vx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ti(i,t))return;e.uniform4iv(this.addr,t),ii(i,t)}}function Hx(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Wx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ti(i,t))return;e.uniform2uiv(this.addr,t),ii(i,t)}}function Xx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ti(i,t))return;e.uniform3uiv(this.addr,t),ii(i,t)}}function jx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ti(i,t))return;e.uniform4uiv(this.addr,t),ii(i,t)}}function Gn(e){return e.version===0&&(e.compareFunction=ed,e.needsUpdate=!0),e}function qx(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=Gn(wp):s=Tp,i.setTexture2D(t||s,a)}function Yx(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Cp,a)}function Zx(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Gn(Ap):s=Pp,i.setTextureCube(t||s,a)}function Kx(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Rp,a)}function $x(e){switch(e){case 5126:return Nx;case 35664:return Dx;case 35665:return Ux;case 35666:return Ix;case 35674:return Ox;case 35675:return zx;case 35676:return Fx;case 5124:case 35670:return kx;case 35667:case 35671:return Bx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Hx;case 36294:return Wx;case 36295:return Xx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Kx}}function Jx(e,t){e.uniform1fv(this.addr,t)}function Qx(e,t){let i=ms(t,this.size,2);e.uniform2fv(this.addr,i)}function ey(e,t){let i=ms(t,this.size,3);e.uniform3fv(this.addr,i)}function ty(e,t){let i=ms(t,this.size,4);e.uniform4fv(this.addr,i)}function iy(e,t){let i=ms(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function ry(e,t){let i=ms(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function ay(e,t){let i=ms(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function sy(e,t){e.uniform1iv(this.addr,t)}function oy(e,t){e.uniform2iv(this.addr,t)}function ny(e,t){e.uniform3iv(this.addr,t)}function ly(e,t){e.uniform4iv(this.addr,t)}function hy(e,t){e.uniform1uiv(this.addr,t)}function cy(e,t){e.uniform2uiv(this.addr,t)}function uy(e,t){e.uniform3uiv(this.addr,t)}function dy(e,t){e.uniform4uiv(this.addr,t)}function py(e,t,i){let r=this.cache,a=t.length,s=Bn(i,a);ti(r,s)||(e.uniform1iv(this.addr,s),ii(r,s));let o;this.type===e.SAMPLER_2D_SHADOW?o=Gn(wp):o=Tp;for(let n=0;n!==a;++n)i.setTexture2D(t[n]||o,s[n])}function fy(e,t,i){let r=this.cache,a=t.length,s=Bn(i,a);ti(r,s)||(e.uniform1iv(this.addr,s),ii(r,s));for(let o=0;o!==a;++o)i.setTexture3D(t[o]||Cp,s[o])}function my(e,t,i){let r=this.cache,a=t.length,s=Bn(i,a);ti(r,s)||(e.uniform1iv(this.addr,s),ii(r,s));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Gn(Ap):o=Pp;for(let n=0;n!==a;++n)i.setTextureCube(t[n]||o,s[n])}function gy(e,t,i){let r=this.cache,a=t.length,s=Bn(i,a);ti(r,s)||(e.uniform1iv(this.addr,s),ii(r,s));for(let o=0;o!==a;++o)i.setTexture2DArray(t[o]||Rp,s[o])}function vy(e){switch(e){case 5126:return Jx;case 35664:return Qx;case 35665:return ey;case 35666:return ty;case 35674:return iy;case 35675:return ry;case 35676:return ay;case 5124:case 35670:return sy;case 35667:case 35671:return oy;case 35668:case 35672:return ny;case 35669:case 35673:return ly;case 5125:return hy;case 36294:return cy;case 36295:return uy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}var _y=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$x(t.type)}},xy=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vy(t.type)}},yy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Op(e,t){e.seq.push(t),e.map[t.id]=t}function My(e,t,i){let r=e.name,a=r.length;for(Ec.lastIndex=0;;){let s=Ec.exec(r),o=Ec.lastIndex,n=s[1],l=s[2]==="]",h=s[3];if(l&&(n=n|0),h===void 0||h==="["&&o+2===a){Op(i,h===void 0?new _y(n,e,t):new xy(n,e,t));break}else{let c=i.map[n];c===void 0&&(c=new yy(n),Op(i,c)),i=c}}}var Vn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),n=e.getUniformLocation(t,o.name);My(o,n,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],n=i[o.id];n.needsUpdate!==!1&&o.setValue(e,n.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function zp(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Sy=37297,by=0;function Ey(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let o=a;o<s;o++){let n=o+1;r.push(`${n===t?">":" "} ${n}: ${i[o]}`)}return r.join(`
`)}var Fp=new tt;function Ty(e){ft._getMatrix(Fp,ft.workingColorSpace,e);let t=`mat3( ${Fp.elements.map(i=>i.toFixed(4))} )`;switch(ft.getTransfer(e)){case an:return[t,"LinearTransferOETF"];case Tt:return[t,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function kp(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+Ey(e.getShaderSource(t),o)}else return a}function wy(e,t){let i=Ty(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ay={[Nu]:"Linear",[Du]:"Reinhard",[Uu]:"Cineon",[Iu]:"ACESFilmic",[zu]:"AgX",[Fu]:"Neutral",[Ou]:"Custom"};function Ry(e,t){let i=Ay[t];return i===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Hn=new B;function Cy(){ft.getLuminanceCoefficients(Hn);let e=Hn.x.toFixed(4),t=Hn.y.toFixed(4),i=Hn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function Ly(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Ny(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),o=s.name,n=1;s.type===e.FLOAT_MAT2&&(n=2),s.type===e.FLOAT_MAT3&&(n=3),s.type===e.FLOAT_MAT4&&(n=4),i[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:n}}return i}function po(e){return e!==""}function Bp(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(e){return e.replace(Dy,Uy)}function Uy(e,t){let i=st[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tc(i)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(e){return e.replace(Iy,Oy)}function Oy(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Hp(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var zy={[qo]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function Fy(e){return zy[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ky={[ma]:"ENVMAP_MODE_REFRACTION"};function By(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":ky[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gy={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[sg]:"ENVMAP_BLENDING_MIX",[og]:"ENVMAP_BLENDING_ADD"};function Vy(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Gy[e.combine]||"ENVMAP_BLENDING_NONE"}function Hy(e,t,i,r){let a=e.getContext(),s=i.defines,o=i.vertexShader,n=i.fragmentShader,l=Fy(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=By(i),u=Vy(i),d=Py(i),g=Ly(s),_=a.createProgram(),p,f,m=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(po).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(po).join(`
`),f.length>0&&(f+=`
`)):(p=[Hp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),f=[Hp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==fr?"#define TONE_MAPPING":"",i.toneMapping!==fr?st.tonemapping_pars_fragment:"",i.toneMapping!==fr?Ry("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,wy("linearToOutputTexel",i.outputColorSpace),Cy(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(po).join(`
`)),o=Tc(o),o=Bp(o,i),o=Gp(o,i),n=Tc(n),n=Bp(n,i),n=Gp(n,i),o=Vp(o),n=Vp(n),i.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",i.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=m+p+o,w=m+f+n,y=zp(a,a.VERTEX_SHADER,T),A=zp(a,a.FRAGMENT_SHADER,w);a.attachShader(_,y),a.attachShader(_,A),i.index0AttributeName!==void 0?a.bindAttribLocation(_,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function M(z){if(e.debug.checkShaderErrors){let D=a.getProgramInfoLog(_)||"",U=a.getShaderInfoLog(y)||"",N=a.getShaderInfoLog(A)||"",I=D.trim(),V=U.trim(),$=N.trim(),G=!0,K=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,y,A);else{let q=kp(a,y,"vertex"),j=kp(a,A,"fragment");je("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+I+`
`+q+`
`+j)}else I!==""?Xe("WebGLProgram: Program Info Log:",I):(V===""||$==="")&&(K=!1);K&&(z.diagnostics={runnable:G,programLog:I,vertexShader:{log:V,prefix:p},fragmentShader:{log:$,prefix:f}})}a.deleteShader(y),a.deleteShader(A),v=new Vn(a,_),E=Ny(a,_)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let P=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(_,Sy)),P},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=by++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=A,this}var Wy=0,Xy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jy(e),t.set(e,i)),i}},jy=class{constructor(e){this.id=Wy++,this.code=e,this.usedTimes=0}};function qy(e){return e===ga||e===en||e===tn}function Yy(e,t,i,r,a,s){let o=new md,n=new Xy,l=new Set,h=[],c=new Map,u=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,E,P,z,D,U){let N=z.fog,I=D.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?z.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||V,$),K=d[v.type],q=r.precision;v.precision!==null&&(q=r.getMaxPrecision(v.precision),q!==v.precision&&Xe("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,fe=j!==void 0?j.length:0,Ae=0;I.morphAttributes.position!==void 0&&(Ae=1),I.morphAttributes.normal!==void 0&&(Ae=2),I.morphAttributes.color!==void 0&&(Ae=3);let J,re,ye,De;if(K){let Te=Mr[K];J=Te.vertexShader,re=Te.fragmentShader}else{J=v.vertexShader,re=v.fragmentShader;let Te=n.getVertexShaderStage(v),gt=n.getFragmentShaderStage(v);n.update(v,Te,gt),ye=Te.id,De=gt.id}let Le=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),qe=D.isInstancedMesh===!0,ot=D.isBatchedMesh===!0,Ue=!!v.map,At=!!v.matcap,le=!!G,de=le&&G.isPMREMTexture===!0,he=!!v.aoMap,we=!!v.lightMap,Ne=!!v.bumpMap&&v.wireframe===!1,ze=!!v.normalMap,ke=!!v.displacementMap,lt=!!v.emissiveMap,ht=!!v.metalnessMap,Mt=!!v.roughnessMap,F=v.anisotropy>0,di=v.clearcoat>0,rt=v.diffuseRoughness>0,Yt=v.dispersion>0,pe=v.retroreflectivity>0,Et=v.iridescence>0,We=v.sheen>0,Ke=v.transmission>0,ei=F&&!!v.anisotropyMap,R=di&&!!v.clearcoatMap,S=di&&!!v.clearcoatNormalMap,W=di&&!!v.clearcoatRoughnessMap,ie=rt&&!!v.diffuseRoughnessMap,Q=Et&&!!v.iridescenceMap,ve=Et&&!!v.iridescenceThicknessMap,ge=We&&!!v.sheenColorMap,k=We&&!!v.sheenRoughnessMap,ae=!!v.specularMap,Ee=!!v.specularColorMap,Be=!!v.specularIntensityMap,L=Ke&&!!v.transmissionMap,se=Ke&&!!v.thicknessMap,ee=!!v.gradientMap,ue=!!v.alphaMap,Re=v.alphaTest>0,be=!!v.alphaHash,te=!!v.extensions,Ve=fr;v.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Ve=e.toneMapping);let ut=de?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,He={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:J,fragmentShader:re,defines:v.defines,customVertexShaderID:ye,customFragmentShaderID:De,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:ot,batchingColor:ot&&D._colorsTexture!==null,instancing:qe,instancingColor:qe&&D.instanceColor!==null,instancingMorph:qe&&D.morphTexture!==null,outputColorSpace:Le===null?e.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:At,envMap:le,envMapMode:le&&G.mapping,envMapPMREM:de,envMapMaxLod:de?ut.length-1:null,envMapSize:de?ut[0].width:null,aoMap:he,lightMap:we,bumpMap:Ne,normalMap:ze,displacementMap:ke,emissiveMap:lt,normalMapObjectSpace:ze&&v.normalMapType===hg,normalMapTangentSpace:ze&&v.normalMapType===$u,packedNormalMap:ze&&v.normalMapType===$u&&qy(v.normalMap.format),metalnessMap:ht,roughnessMap:Mt,anisotropy:F,anisotropyMap:ei,clearcoat:di,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:rt,diffuseRoughnessMap:ie,dispersion:Yt,retroreflection:pe,iridescence:Et,iridescenceMap:Q,iridescenceThicknessMap:ve,sheen:We,sheenColorMap:ge,sheenRoughnessMap:k,specularMap:ae,specularColorMap:Ee,specularIntensityMap:Be,transmission:Ke,transmissionMap:L,thicknessMap:se,gradientMap:ee,opaque:v.transparent===!1&&v.blending===Gs&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:Re,alphaHash:be,combine:v.combine,mapUv:Ue&&g(v.map.channel),aoMapUv:he&&g(v.aoMap.channel),lightMapUv:we&&g(v.lightMap.channel),bumpMapUv:Ne&&g(v.bumpMap.channel),normalMapUv:ze&&g(v.normalMap.channel),displacementMapUv:ke&&g(v.displacementMap.channel),emissiveMapUv:lt&&g(v.emissiveMap.channel),metalnessMapUv:ht&&g(v.metalnessMap.channel),roughnessMapUv:Mt&&g(v.roughnessMap.channel),anisotropyMapUv:ei&&g(v.anisotropyMap.channel),clearcoatMapUv:R&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:k&&g(v.sheenRoughnessMap.channel),specularMapUv:ae&&g(v.specularMap.channel),specularColorMapUv:Ee&&g(v.specularColorMap.channel),specularIntensityMapUv:Be&&g(v.specularIntensityMap.channel),transmissionMapUv:L&&g(v.transmissionMap.channel),thicknessMapUv:se&&g(v.thicknessMap.channel),alphaMapUv:ue&&g(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ze||F),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Ue||ue),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&ze===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:lt&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Oi,flipSided:v.side===Mi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function p(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(f(E,v),m(E,v)),E.push(v.customProgramCacheKey),E.join()}function f(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function T(v){let E=d[v.type],P;if(E){let z=Mr[E];P=q0.clone(z.uniforms)}else P=v.uniforms;return P}function w(v,E){let P=c.get(E);return P!==void 0?++P.usedTimes:(P=new Hy(e,E,v,a),h.push(P),c.set(E,P)),P}function y(v){if(--v.usedTimes===0){let E=h.indexOf(v);h[E]=h[h.length-1],h.pop(),c.delete(v.cacheKey),v.destroy()}}function A(v){n.remove(v)}function M(){n.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:T,acquireProgram:w,releaseProgram:y,releaseShaderCache:A,programs:h,dispose:M}}function Zy(){let e=new WeakMap;function t(o){return e.has(o)}function i(o){let n=e.get(o);return n===void 0&&(n={},e.set(o,n)),n}function r(o){e.delete(o)}function a(o,n,l){e.get(o)[n]=l}function s(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:s}}function Ky(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Wp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Xp(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function n(d,g,_,p,f,m){let T=e[t];return T===void 0?(T={id:d.id,object:d,geometry:g,material:_,materialVariant:o(d),groupOrder:p,renderOrder:d.renderOrder,z:f,group:m},e[t]=T):(T.id=d.id,T.object=d,T.geometry=g,T.material=_,T.materialVariant=o(d),T.groupOrder=p,T.renderOrder=d.renderOrder,T.z=f,T.group=m),t++,T}function l(d,g,_,p,f,m,T){T.reversedDepth===!0&&(f=-f);let w=n(d,g,_,p,f,m);_.transmission>0?r.push(w):_.transparent===!0?a.push(w):i.push(w)}function h(d,g,_,p,f,m){let T=n(d,g,_,p,f,m);_.transmission>0?r.unshift(T):_.transparent===!0?a.unshift(T):i.unshift(T)}function c(d,g){i.length>1&&i.sort(d||Ky),r.length>1&&r.sort(g||Wp),a.length>1&&a.sort(g||Wp)}function u(){for(let d=t,g=e.length;d<g;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:l,unshift:h,finish:u,sort:c}}function $y(){let e=new WeakMap;function t(r,a){let s=e.get(r),o;return s===void 0?(o=new Xp,e.set(r,[o])):a>=s.length?(o=new Xp,s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function Jy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new B,color:new ct};break;case"SpotLight":i={position:new B,direction:new B,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new B,color:new ct,distance:0,decay:0};break;case"HemisphereLight":i={direction:new B,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":i={color:new ct,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=i,i}}}function Qy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var eM=0;function tM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function iM(e){let t=new Jy,i=Qy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new B,s=new Nt,o=new Nt;function n(h){let c=0,u=0,d=0,g=0,_=0,p=0,f=0,m=0,T=0,w=0,y=0,A=0,M=0,v=0,E=0,P=0;h.sort(tM);for(let D=0,U=h.length;D<U;D++){let N=h[D],I=N.color,V=N.intensity,$=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ga?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=I.r*V,u+=I.g*V,d+=I.b*V;else if(N.isSunLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,j=i.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),r.sunShadow[_]=j,r.sunShadowMap[_]=G;let fe=q.getViewportCount();for(let Ae=0;Ae<fe;Ae++)r.sunShadowMatrix[p+Ae]=q.getMatrix(Ae),r.sunShadowCascade[p+Ae]=q._cascadeData[Ae];p+=fe,_++}r.sun[g]=K,g++}else if(N.isDirectionalLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,j=i.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,r.directionalShadow[f]=j,r.directionalShadowMap[f]=G,r.directionalShadowMatrix[f]=N.shadow.matrix,A++}r.directional[f]=K,f++}else if(N.isSpotLight){let K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(I).multiplyScalar(V),K.distance=$,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,r.spot[T]=K;let q=N.shadow;if(N.map&&(r.spotLightMap[E]=N.map,E++,q.updateMatrices(N),N.castShadow&&P++),r.spotLightMatrix[T]=q.matrix,N.castShadow){let j=i.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,r.spotShadow[T]=j,r.spotShadowMap[T]=G,v++}T++}else if(N.isRectAreaLight){let K=t.get(N);K.color.copy(I).multiplyScalar(V),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),r.rectArea[w]=K,w++}else if(N.isPointLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let q=N.shadow,j=i.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,r.pointShadow[m]=j,r.pointShadowMap[m]=G,r.pointShadowMatrix[m]=N.shadow.matrix,M++}r.point[m]=K,m++}else if(N.isHemisphereLight){let K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(V),K.groundColor.copy(N.groundColor).multiplyScalar(V),r.hemi[y]=K,y++}}w>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Se.LTC_FLOAT_1,r.rectAreaLTC2=Se.LTC_FLOAT_2):(r.rectAreaLTC1=Se.LTC_HALF_1,r.rectAreaLTC2=Se.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let z=r.hash;(z.sunLength!==g||z.directionalLength!==f||z.pointLength!==m||z.spotLength!==T||z.rectAreaLength!==w||z.hemiLength!==y||z.numSunShadows!==_||z.numDirectionalShadows!==A||z.numPointShadows!==M||z.numSpotShadows!==v||z.numSpotMaps!==E)&&(r.sun.length=g,r.directional.length=f,r.spot.length=T,r.rectArea.length=w,r.point.length=m,r.hemi.length=y,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=p,r.sunShadowCascade.length=p,r.directionalShadow.length=A,r.directionalShadowMap.length=A,r.directionalShadowMatrix.length=A,r.pointShadow.length=M,r.pointShadowMap.length=M,r.pointShadowMatrix.length=M,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+E-P,r.spotLightMap.length=E,r.numSpotLightShadowsWithMaps=P,z.sunLength=g,z.directionalLength=f,z.pointLength=m,z.spotLength=T,z.rectAreaLength=w,z.hemiLength=y,z.numSunShadows=_,z.numDirectionalShadows=A,z.numPointShadows=M,z.numSpotShadows=v,z.numSpotMaps=E,r.version=eM++)}function l(h,c){let u=0,d=0,g=0,_=0,p=0,f=0,m=c.matrixWorldInverse;for(let T=0,w=h.length;T<w;T++){let y=h[T];if(y.isSunLight){let A=r.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let A=r.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(m),d++}else if(y.isSpotLight){let A=r.spot[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(m),_++}else if(y.isRectAreaLight){let A=r.rectArea[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let A=r.point[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),g++}else if(y.isHemisphereLight){let A=r.hemi[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),f++}}}return{setup:n,setupView:l,state:r}}function jp(e){let t=new iM(e),i=[],r=[],a=[];function s(u){c.camera=u,i.length=0,r.length=0,a.length=0}function o(u){u.isLightProbeGrid?a.push(u):i.push(u)}function n(u){r.push(u)}function l(){t.setup(i),a.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(i,u)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:n}}function rM(e){let t=new WeakMap;function i(a,s=0){let o=t.get(a),n;return o===void 0?(n=new jp(e),t.set(a,[n])):s>=o.length?(n=new jp(e),o.push(n)):n=o[s],n}function r(){t=new WeakMap}return{get:i,dispose:r}}var aM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sM=`uniform sampler2D shadow_pass;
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
}`,oM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],nM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],qp=new Nt,fo=new B,wc=new B;function lM(e,t,i){let r=new Pn,a=new me,s=new me,o=new Dt,n=new $0,l=new J0,h={},c=i.maxTextureSize,u={[Ar]:Mi,[Mi]:Ar,[Oi]:Oi},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:aM,fragmentShader:sM}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let _=new Pi;_.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Je(_,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let m=this.type;this.render=function(M,v,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Bm&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qo);let P=e.getRenderTarget(),z=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),U=e.state;U.setBlending(Wa),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=m!==this.type;N&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=M.length;I<V;I++){let $=M[I],G=$.shadow;if(G===void 0){Xe("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let K=G.getFrameExtents();a.multiply(K),s.copy(G.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/K.x),a.x=s.x*K.x,G.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/K.y),a.y=s.y*K.y,G.mapSize.y=s.y));let q=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Bs){if($.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Qi(a.x,a.y,{format:ga,type:Ki,minFilter:Si,magFilter:Si,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new ns(a.x,a.y,zi),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=Rr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=It,G.map.depthTexture.magFilter=It}else $.isPointLight?(G.map=new bc(a.x),G.map.depthTexture=new Fd(a.x,gr)):(G.map=new Qi(a.x,a.y),G.map.depthTexture=new ns(a.x,a.y,gr)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=Rr,this.type===qo?(G.map.depthTexture.compareFunction=q?Qu:Ju,G.map.depthTexture.minFilter=Si,G.map.depthTexture.magFilter=Si):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=It,G.map.depthTexture.magFilter=It);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==a.x||G.map.height!==a.y)&&G.map.setSize(a.x,a.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,E);let fe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let Ae=0;Ae<j;Ae++){let J=G.getCamera(Ae);if($.isPointLight){let re=G.camera,ye=G.matrix,De=$.distance||re.far;De!==re.far&&(re.far=De,re.updateProjectionMatrix()),fo.setFromMatrixPosition($.matrixWorld),re.position.copy(fo),wc.copy(re.position),wc.add(oM[Ae]),re.up.copy(nM[Ae]),re.lookAt(wc),re.updateMatrixWorld(),ye.makeTranslation(-fo.x,-fo.y,-fo.z),qp.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),G._frustum.setFromProjectionMatrix(qp,re.coordinateSystem,re.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(G.map),e.clear());let re=G.getViewport(Ae);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),U.viewport(o)}r=G.getFrustum(Ae),y(v,E,J,$,fe,this.type)}G.isPointLightShadow!==!0&&this.type===Bs&&T(G,E),G.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(P,z,D)};function T(M,v){let E=t.update(p);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new Qi(a.x,a.y,{format:ga,type:Ki}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(v,null,E,d,p,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(v,null,E,g,p,null)}function w(M,v,E,P){let z=null,D=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)z=D;else if(z=E.isPointLight===!0?l:n,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=z.uuid,N=v.uuid,I=h[U];I===void 0&&(I={},h[U]=I);let V=I[N];V===void 0&&(V=z.clone(),I[N]=V,v.addEventListener("dispose",A)),z=V}if(z.visible=v.visible,z.wireframe=v.wireframe,P===Bs?z.side=v.shadowSide!==null?v.shadowSide:v.side:z.side=v.shadowSide!==null?v.shadowSide:u[v.side],z.alphaMap=v.alphaMap,z.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,z.map=v.map,z.clipShadows=v.clipShadows,z.clippingPlanes=v.clippingPlanes,z.clipIntersection=v.clipIntersection,z.displacementMap=v.displacementMap,z.displacementScale=v.displacementScale,z.displacementBias=v.displacementBias,z.wireframeLinewidth=v.wireframeLinewidth,z.linewidth=v.linewidth,E.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let U=e.properties.get(z);U.light=E}return z}function y(M,v,E,P,z,D){if(M.visible===!1)return;if(M.layers.test(z)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Bs)&&(!M.frustumCulled||M.intersectsFrustum(r))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let N=t.update(M),I=M.material;if(Array.isArray(I)){let V=N.groups;for(let $=0,G=V.length;$<G;$++){let K=V[$],q=I[K.materialIndex];if(q&&q.visible){let j=w(M,q,P,D);M.onBeforeShadow(e,M,v,E,N,j,K),e.renderBufferDirect(E,null,N,j,M,K),M.onAfterShadow(e,M,v,E,N,j,K)}}}else if(I.visible){let V=w(M,I,P,D);M.onBeforeShadow(e,M,v,E,N,V,null),e.renderBufferDirect(E,null,N,V,M,null),M.onAfterShadow(e,M,v,E,N,V,null)}}let U=M.children;for(let N=0,I=U.length;N<I;N++)y(U[N],v,E,P,z,D)}function A(M){M.target.removeEventListener("dispose",A);for(let v in h){let E=h[v],P=M.target.uuid;P in E&&(E[P].dispose(),delete E[P])}}}function hM(e,t){function i(){let L=!1,se=new Dt,ee=null,ue=new Dt(0,0,0,0);return{setMask:function(Re){ee!==Re&&!L&&(e.colorMask(Re,Re,Re,Re),ee=Re)},setLocked:function(Re){L=Re},setClear:function(Re,be,te,Ve,ut){ut===!0&&(Re*=Ve,be*=Ve,te*=Ve),se.set(Re,be,te,Ve),ue.equals(se)===!1&&(e.clearColor(Re,be,te,Ve),ue.copy(se))},reset:function(){L=!1,ee=null,ue.set(-1,0,0,0)}}}function r(){let L=!1,se=!1,ee=null,ue=null,Re=null;return{setReversed:function(be){if(se!==be){let te=t.get("EXT_clip_control");be?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),se=be;let Ve=Re;Re=null,this.setClear(Ve)}},getReversed:function(){return se},setTest:function(be){be?oe(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(be){ee!==be&&!L&&(e.depthMask(be),ee=be)},setFunc:function(be){if(se&&(be=Sg[be]),ue!==be){switch(be){case Gl:e.depthFunc(e.NEVER);break;case Vl:e.depthFunc(e.ALWAYS);break;case Hl:e.depthFunc(e.LESS);break;case Vs:e.depthFunc(e.LEQUAL);break;case Wl:e.depthFunc(e.EQUAL);break;case Xl:e.depthFunc(e.GEQUAL);break;case jl:e.depthFunc(e.GREATER);break;case ql:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=be}},setLocked:function(be){L=be},setClear:function(be){Re!==be&&(Re=be,se&&(be=1-be),e.clearDepth(be))},reset:function(){L=!1,ee=null,ue=null,Re=null,se=!1}}}function a(){let L=!1,se=null,ee=null,ue=null,Re=null,be=null,te=null,Ve=null,ut=null;return{setTest:function(He){L||(He?oe(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(He){se!==He&&!L&&(e.stencilMask(He),se=He)},setFunc:function(He,Te,gt){(ee!==He||ue!==Te||Re!==gt)&&(e.stencilFunc(He,Te,gt),ee=He,ue=Te,Re=gt)},setOp:function(He,Te,gt){(be!==He||te!==Te||Ve!==gt)&&(e.stencilOp(He,Te,gt),be=He,te=Te,Ve=gt)},setLocked:function(He){L=He},setClear:function(He){ut!==He&&(e.clearStencil(He),ut=He)},reset:function(){L=!1,se=null,ee=null,ue=null,Re=null,be=null,te=null,Ve=null,ut=null}}}let s=new i,o=new r,n=new a,l={},h=new WeakMap,c={},u={},d={},g=new WeakMap,_=[],p=null,f=!1,m=null,T=null,w=null,y=null,A=null,M=null,v=null,E=new ct(0,0,0),P=0,z=!1,D=null,U=null,N=null,I=null,V=null,$=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=K>=2);let j=null,fe={},Ae=e.getParameter(e.SCISSOR_BOX),J=e.getParameter(e.VIEWPORT),re=new Dt().fromArray(Ae),ye=new Dt().fromArray(J);function De(L,se,ee,ue){let Re=new Uint8Array(4),be=e.createTexture();e.bindTexture(L,be),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let te=0;te<ee;te++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,Re):e.texImage2D(se+te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Re);return be}let Le={};Le[e.TEXTURE_2D]=De(e.TEXTURE_2D,e.TEXTURE_2D,1),Le[e.TEXTURE_CUBE_MAP]=De(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[e.TEXTURE_2D_ARRAY]=De(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Le[e.TEXTURE_3D]=De(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),n.setClear(0),oe(e.DEPTH_TEST),o.setFunc(Vs),ze(!1),ke(wu),oe(e.CULL_FACE),we(Wa);function oe(L){c[L]!==!0&&(e.enable(L),c[L]=!0)}function qe(L){c[L]!==!1&&(e.disable(L),c[L]=!1)}function ot(L,se){return L===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===se&&d[e.READ_FRAMEBUFFER]===se?!1:(e.bindFramebuffer(e.FRAMEBUFFER,se),d[e.DRAW_FRAMEBUFFER]=se,d[e.READ_FRAMEBUFFER]=se,!0):d[L]===se?!1:(e.bindFramebuffer(L,se),d[L]=se,!0)}function Ue(L){return L===e.FRAMEBUFFER&&(L=e.DRAW_FRAMEBUFFER),d[L]||null}function At(L,se){let ee=_,ue=!1;if(L){ee=g.get(se),ee===void 0&&(ee=[],g.set(se,ee));let Re=L.textures;if(ee.length!==Re.length||ee[0]!==e.COLOR_ATTACHMENT0){for(let be=0,te=Re.length;be<te;be++)ee[be]=e.COLOR_ATTACHMENT0+be;ee.length=Re.length,ue=!0}}else ee[0]!==e.BACK&&(ee[0]=e.BACK,ue=!0);ue&&e.drawBuffers(ee)}function le(L){return p!==L?(e.useProgram(L),p=L,!0):!1}let de={[Xa]:e.FUNC_ADD,[Vm]:e.FUNC_SUBTRACT,[Hm]:e.FUNC_REVERSE_SUBTRACT};de[Wm]=e.MIN,de[Xm]=e.MAX;let he={[jm]:e.ZERO,[qm]:e.ONE,[Ym]:e.SRC_COLOR,[Cu]:e.SRC_ALPHA,[eg]:e.SRC_ALPHA_SATURATE,[Jm]:e.DST_COLOR,[Km]:e.DST_ALPHA,[Zm]:e.ONE_MINUS_SRC_COLOR,[Pu]:e.ONE_MINUS_SRC_ALPHA,[Qm]:e.ONE_MINUS_DST_COLOR,[$m]:e.ONE_MINUS_DST_ALPHA,[tg]:e.CONSTANT_COLOR,[ig]:e.ONE_MINUS_CONSTANT_COLOR,[rg]:e.CONSTANT_ALPHA,[ag]:e.ONE_MINUS_CONSTANT_ALPHA};function we(L,se,ee,ue,Re,be,te,Ve,ut,He){if(L===Wa){f===!0&&(qe(e.BLEND),f=!1);return}if(f===!1&&(oe(e.BLEND),f=!0),L!==Gm){if(L!==m||He!==z){if((T!==Xa||A!==Xa)&&(e.blendEquation(e.FUNC_ADD),T=Xa,A=Xa),He)switch(L){case Gs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bl:e.blendFunc(e.ONE,e.ONE);break;case Au:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ru:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:je("WebGLState: Invalid blending: ",L);break}else switch(L){case Gs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Au:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",L);break}w=null,y=null,M=null,v=null,E.set(0,0,0),P=0,m=L,z=He}return}Re=Re||se,be=be||ee,te=te||ue,(se!==T||Re!==A)&&(e.blendEquationSeparate(de[se],de[Re]),T=se,A=Re),(ee!==w||ue!==y||be!==M||te!==v)&&(e.blendFuncSeparate(he[ee],he[ue],he[be],he[te]),w=ee,y=ue,M=be,v=te),(Ve.equals(E)===!1||ut!==P)&&(e.blendColor(Ve.r,Ve.g,Ve.b,ut),E.copy(Ve),P=ut),m=L,z=!1}function Ne(L,se){L.side===Oi?qe(e.CULL_FACE):oe(e.CULL_FACE);let ee=L.side===Mi;se&&(ee=!ee),ze(ee),L.blending===Gs&&L.transparent===!1?we(Wa):we(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let ue=L.stencilWrite;n.setTest(ue),ue&&(n.setMask(L.stencilWriteMask),n.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),n.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ht(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ze(L){D!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),D=L)}function ke(L){L!==Fm?(oe(e.CULL_FACE),L!==U&&(L===wu?e.cullFace(e.BACK):L===km?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),U=L}function lt(L){L!==N&&(G&&e.lineWidth(L),N=L)}function ht(L,se,ee){L?(oe(e.POLYGON_OFFSET_FILL),(I!==se||V!==ee)&&(I=se,V=ee,o.getReversed()&&(se=-se,ee=-ee),e.polygonOffset(se,ee))):qe(e.POLYGON_OFFSET_FILL)}function Mt(L){L?oe(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function F(L){L===void 0&&(L=e.TEXTURE0+$-1),j!==L&&(e.activeTexture(L),j=L)}function di(L,se,ee){ee===void 0&&(j===null?ee=e.TEXTURE0+$-1:ee=j);let ue=fe[ee];ue===void 0&&(ue={type:void 0,texture:void 0},fe[ee]=ue),(ue.type!==L||ue.texture!==se)&&(j!==ee&&(e.activeTexture(ee),j=ee),e.bindTexture(L,se||Le[L]),ue.type=L,ue.texture=se)}function rt(){let L=fe[j];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Yt(){try{e.compressedTexImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function pe(){try{e.compressedTexImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Et(){try{e.texSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function We(){try{e.texSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Ke(){try{e.compressedTexSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function ei(){try{e.compressedTexSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function R(){try{e.texStorage2D(...arguments)}catch(L){je("WebGLState:",L)}}function S(){try{e.texStorage3D(...arguments)}catch(L){je("WebGLState:",L)}}function W(){try{e.texImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function ie(){try{e.texImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Q(L){return u[L]!==void 0?u[L]:e.getParameter(L)}function ve(L,se){u[L]!==se&&(e.pixelStorei(L,se),u[L]=se)}function ge(L){re.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),re.copy(L))}function k(L){ye.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function ae(L,se){let ee=h.get(se);ee===void 0&&(ee=new WeakMap,h.set(se,ee));let ue=ee.get(L);ue===void 0&&(ue=e.getUniformBlockIndex(se,L.name),e.uniformBlockBinding(se,ue,ue),ee.set(L,ue))}function Ee(L,se,ee){let ue=h.get(se).get(L);l[ue]!==ee&&(e.bindBufferBase(e.UNIFORM_BUFFER,ue,ee),l[ue]=ee)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},u={},j=null,fe={},d={},l={},g=new WeakMap,_=[],p=null,f=!1,m=null,T=null,w=null,y=null,A=null,M=null,v=null,E=new ct(0,0,0),P=0,z=!1,D=null,U=null,N=null,I=null,V=null,re.set(0,0,e.canvas.width,e.canvas.height),ye.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),n.reset()}return{buffers:{color:s,depth:o,stencil:n},enable:oe,disable:qe,bindFramebuffer:ot,getBoundFramebuffer:Ue,drawBuffers:At,useProgram:le,setBlending:we,setMaterial:Ne,setFlipSided:ze,setCullFace:ke,setLineWidth:lt,setPolygonOffset:ht,setScissorTest:Mt,activeTexture:F,bindTexture:di,unbindTexture:rt,compressedTexImage2D:Yt,compressedTexImage3D:pe,texImage2D:W,texImage3D:ie,pixelStorei:ve,getParameter:Q,updateUBOMapping:ae,uniformBlockBinding:Ee,texStorage2D:R,texStorage3D:S,texSubImage2D:Et,texSubImage3D:We,compressedTexSubImage2D:Ke,compressedTexSubImage3D:ei,scissor:ge,viewport:k,reset:Be}}function cM(e,t,i,r,a,s,o){let n=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new me,c=new WeakMap,u=new Set,d,g=new WeakMap,_=new Set,p=new FinalizationRegistry(R=>_.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return f?new OffscreenCanvas(R,S):js("canvas")}function T(R,S,W){let ie=1,Q=ei(R);if((Q.width>W||Q.height>W)&&(ie=W/Math.max(Q.width,Q.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ve=Math.floor(ie*Q.width),ge=Math.floor(ie*Q.height);d===void 0&&(d=m(ve,ge));let k=S?m(ve,ge):d;return k.width=ve,k.height=ge,k.getContext("2d").drawImage(R,0,0,ve,ge),Xe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ve+"x"+ge+")."),k}else return"data"in R&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function w(R){return R.type===zi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){e.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(R,S,W,ie,Q,ve=!1){if(R!==null){if(e[R]!==void 0)return e[R];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;ie&&(ge=t.get("EXT_texture_norm16"),ge||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=S;if(S===e.RED&&(W===e.FLOAT&&(k=e.R32F),W===e.HALF_FLOAT&&(k=e.R16F),W===e.UNSIGNED_BYTE&&(k=e.R8),W===e.UNSIGNED_SHORT&&ge&&(k=ge.R16_EXT),W===e.SHORT&&ge&&(k=ge.R16_SNORM_EXT)),S===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(k=e.R8UI),W===e.UNSIGNED_SHORT&&(k=e.R16UI),W===e.UNSIGNED_INT&&(k=e.R32UI),W===e.BYTE&&(k=e.R8I),W===e.SHORT&&(k=e.R16I),W===e.INT&&(k=e.R32I)),S===e.RG&&(W===e.FLOAT&&(k=e.RG32F),W===e.HALF_FLOAT&&(k=e.RG16F),W===e.UNSIGNED_BYTE&&(k=e.RG8),W===e.UNSIGNED_SHORT&&ge&&(k=ge.RG16_EXT),W===e.SHORT&&ge&&(k=ge.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(k=e.RG8UI),W===e.UNSIGNED_SHORT&&(k=e.RG16UI),W===e.UNSIGNED_INT&&(k=e.RG32UI),W===e.BYTE&&(k=e.RG8I),W===e.SHORT&&(k=e.RG16I),W===e.INT&&(k=e.RG32I)),S===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(k=e.RGB8UI),W===e.UNSIGNED_SHORT&&(k=e.RGB16UI),W===e.UNSIGNED_INT&&(k=e.RGB32UI),W===e.BYTE&&(k=e.RGB8I),W===e.SHORT&&(k=e.RGB16I),W===e.INT&&(k=e.RGB32I)),S===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),W===e.UNSIGNED_INT&&(k=e.RGBA32UI),W===e.BYTE&&(k=e.RGBA8I),W===e.SHORT&&(k=e.RGBA16I),W===e.INT&&(k=e.RGBA32I)),S===e.RGB&&(W===e.UNSIGNED_SHORT&&ge&&(k=ge.RGB16_EXT),W===e.SHORT&&ge&&(k=ge.RGB16_SNORM_EXT),W===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),W===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),S===e.RGBA){let ae=ve?an:ft.getTransfer(Q);W===e.FLOAT&&(k=e.RGBA32F),W===e.HALF_FLOAT&&(k=e.RGBA16F),W===e.UNSIGNED_BYTE&&(k=ae===Tt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT&&ge&&(k=ge.RGBA16_EXT),W===e.SHORT&&ge&&(k=ge.RGBA16_SNORM_EXT),W===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function v(R,S){let W;return R?S===null||S===gr||S===ja?W=e.DEPTH24_STENCIL8:S===zi?W=e.DEPTH32F_STENCIL8:S===Ws&&(W=e.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gr||S===ja?W=e.DEPTH_COMPONENT24:S===zi?W=e.DEPTH_COMPONENT32F:S===Ws&&(W=e.DEPTH_COMPONENT16),W}function E(R,S){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==It&&R.minFilter!==Si?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);r.get(R).__ref=S,_.add(S),p.register(R,S,S)}function z(R){let S=r.get(R).__ref;S!==void 0&&(_.delete(S),p.unregister(S))}function D(R){N(R.target)}function U(R){I(R.target)}function N(R){R.removeEventListener("dispose",D),z(R),$(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",U),z(R),K(R)}function V(){for(let R of _){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):N(S))}_.clear(),u.clear()}function $(R){let S=r.get(R);if(S.__webglInit===void 0)return;let W=R.source,ie=g.get(W);if(ie){let Q=ie[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(R),Object.keys(ie).length===0&&g.delete(W)}r.remove(R)}function G(R){let S=r.get(R);e.deleteTexture(S.__webglTexture);let W=R.source,ie=g.get(W);delete ie[S.__cacheKey],o.memory.textures--}function K(R){let S=r.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&N(W),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ve=0;ve<S.__webglFramebuffer[Q].length;ve++)e.deleteFramebuffer(S.__webglFramebuffer[Q][ve]);else e.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)e.deleteFramebuffer(S.__webglFramebuffer[Q]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=R.textures;for(let Q=0,ve=ie.length;Q<ve;Q++){let ge=r.get(ie[Q]);ge.__webglTexture&&(e.deleteTexture(ge.__webglTexture),o.memory.textures--),r.remove(ie[Q])}r.remove(R)}let q=0;function j(){q=0}function fe(){return q}function Ae(R){q=R}function J(){let R=q;return R>=a.maxTextures&&Xe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+a.maxTextures),q+=1,R}function re(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ye(R,S){let W=r.get(R);if(R.isVideoTexture&&We(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ie=R.image;if(ie===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{we(W,R,S);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+S)}function De(R,S){let W=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){we(W,R,S);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+S)}function Le(R,S){let W=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){we(W,R,S);return}i.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+S)}function oe(R,S){let W=r.get(R);if(R.version>0&&W.__version!==R.version){Ne(W,R,S);return}i.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+S)}let qe={[Hs]:e.REPEAT,[mr]:e.CLAMP_TO_EDGE,[Yl]:e.MIRRORED_REPEAT},ot={[It]:e.NEAREST,[Zl]:e.NEAREST_MIPMAP_NEAREST,[Bu]:e.NEAREST_MIPMAP_LINEAR,[Si]:e.LINEAR,[ng]:e.LINEAR_MIPMAP_NEAREST,[Kr]:e.LINEAR_MIPMAP_LINEAR},Ue={[ug]:e.NEVER,[ed]:e.ALWAYS,[dg]:e.LESS,[Ju]:e.LEQUAL,[pg]:e.EQUAL,[Qu]:e.GEQUAL,[fg]:e.GREATER,[mg]:e.NOTEQUAL};function At(R,S){let W=S.magFilter,ie=S.minFilter;if(S.type===zi&&S.format!==Rr&&S.format!==Cr&&t.has("OES_texture_float_linear")===!1&&((W!==It||ie!==It&&ie!==Zl)&&Lr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=It,ie=ie!==It&&ie!==Si&&S.mipmaps.length>0?Zl:It),e.texParameteri(R,e.TEXTURE_WRAP_S,qe[S.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,qe[S.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,qe[S.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,ot[W]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ot[ie]),S.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Ue[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===It||S.minFilter!==Bu&&S.minFilter!==Kr||S.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||r.get(S).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),r.get(S).__currentAnisotropy=S.anisotropy}}}function le(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),P(S));let ie=S.source,Q=g.get(ie);Q===void 0&&(Q={},g.set(ie,Q));let ve=re(S);if(ve!==R.__cacheKey){Q[ve]===void 0&&(Q[ve]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[ve].usedTimes++;let ge=Q[R.__cacheKey];ge!==void 0&&(Q[R.__cacheKey].usedTimes--,ge.usedTimes===0&&G(S)),R.__cacheKey=ve,R.__webglTexture=Q[ve].texture}return W}function de(R,S,W){return Math.floor(Math.floor(R/W)/S)}function he(R,S,W,ie){let Q=R.updateRanges;if(Q.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,W,ie,S.data);else{Q.sort((Ee,Be)=>Ee.start-Be.start);let ve=0;for(let Ee=1;Ee<Q.length;Ee++){let Be=Q[ve],L=Q[Ee],se=Be.start+Be.count,ee=de(L.start,S.width,4),ue=de(Be.start,S.width,4);L.start<=se+1&&ee===ue&&de(L.start+L.count-1,S.width,4)===ee?Be.count=Math.max(Be.count,L.start+L.count-Be.start):(++ve,Q[ve]=L)}Q.length=ve+1;let ge=i.getParameter(e.UNPACK_ROW_LENGTH),k=i.getParameter(e.UNPACK_SKIP_PIXELS),ae=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let Ee=0,Be=Q.length;Ee<Be;Ee++){let L=Q[Ee],se=Math.floor(L.start/4),ee=Math.ceil(L.count/4),ue=se%S.width,Re=Math.floor(se/S.width),be=ee;i.pixelStorei(e.UNPACK_SKIP_PIXELS,ue),i.pixelStorei(e.UNPACK_SKIP_ROWS,Re),i.texSubImage2D(e.TEXTURE_2D,0,ue,Re,be,1,W,ie,S.data)}R.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,ge),i.pixelStorei(e.UNPACK_SKIP_PIXELS,k),i.pixelStorei(e.UNPACK_SKIP_ROWS,ae)}}function we(R,S,W){let ie=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=e.TEXTURE_3D);let Q=le(R,S),ve=S.source;i.bindTexture(ie,R.__webglTexture,e.TEXTURE0+W);let ge=r.get(ve);if(ve.version!==ge.__version||Q===!0){if(i.activeTexture(e.TEXTURE0+W),!(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)){let te=ft.getPrimaries(ft.workingColorSpace),Ve=S.colorSpace===Pr?null:ft.getPrimaries(S.colorSpace),ut=S.colorSpace===Pr||te===Ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let k=T(S.image,!1,a.maxTextureSize);k=Ke(S,k);let ae=s.convert(S.format,S.colorSpace),Ee=s.convert(S.type),Be=M(S.internalFormat,ae,Ee,S.normalized,S.colorSpace,S.isVideoTexture);At(ie,S);let L,se=S.mipmaps,ee=S.isVideoTexture!==!0,ue=ge.__version===void 0||Q===!0,Re=ve.dataReady,be=E(S,k);if(S.isDepthTexture)Be=v(S.format===Cr,S.type),ue&&(ee?i.texStorage2D(e.TEXTURE_2D,1,Be,k.width,k.height):i.texImage2D(e.TEXTURE_2D,0,Be,k.width,k.height,0,ae,Ee,null));else if(S.isDataTexture)if(se.length>0){ee&&ue&&i.texStorage2D(e.TEXTURE_2D,be,Be,se[0].width,se[0].height);for(let te=0,Ve=se.length;te<Ve;te++)L=se[te],ee?Re&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,L.width,L.height,ae,Ee,L.data):i.texImage2D(e.TEXTURE_2D,te,Be,L.width,L.height,0,ae,Ee,L.data);S.generateMipmaps=!1}else ee?(ue&&i.texStorage2D(e.TEXTURE_2D,be,Be,k.width,k.height),Re&&he(S,k,ae,Ee)):i.texImage2D(e.TEXTURE_2D,0,Be,k.width,k.height,0,ae,Ee,k.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ee&&ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,be,Be,se[0].width,se[0].height,k.depth);for(let te=0,Ve=se.length;te<Ve;te++)if(L=se[te],S.format!==$i)if(ae!==null)if(ee){if(Re)if(S.layerUpdates.size>0){let ut=fp(L.width,L.height,S.format,S.type);for(let He of S.layerUpdates){let Te=L.data.subarray(He*ut/L.data.BYTES_PER_ELEMENT,(He+1)*ut/L.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,He,L.width,L.height,1,ae,Te)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,L.width,L.height,k.depth,ae,L.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,te,Be,L.width,L.height,k.depth,0,L.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Re&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,L.width,L.height,k.depth,ae,Ee,L.data):i.texImage3D(e.TEXTURE_2D_ARRAY,te,Be,L.width,L.height,k.depth,0,ae,Ee,L.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ee&&ue&&i.texStorage2D(e.TEXTURE_2D,be,Be,se[0].width,se[0].height);for(let te=0,Ve=se.length;te<Ve;te++)L=se[te],S.format!==$i?ae!==null?ee?Re&&i.compressedTexSubImage2D(e.TEXTURE_2D,te,0,0,L.width,L.height,ae,L.data):i.compressedTexImage2D(e.TEXTURE_2D,te,Be,L.width,L.height,0,L.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Re&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,L.width,L.height,ae,Ee,L.data):i.texImage2D(e.TEXTURE_2D,te,Be,L.width,L.height,0,ae,Ee,L.data)}else if(S.isDataArrayTexture)if(ee){if(ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,be,Be,k.width,k.height,k.depth),Re)if(S.layerUpdates.size>0){let te=fp(k.width,k.height,S.format,S.type);for(let Ve of S.layerUpdates){let ut=k.data.subarray(Ve*te/k.data.BYTES_PER_ELEMENT,(Ve+1)*te/k.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ve,k.width,k.height,1,ae,Ee,ut)}S.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ae,Ee,k.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Be,k.width,k.height,k.depth,0,ae,Ee,k.data);else if(S.isData3DTexture)ee?(ue&&i.texStorage3D(e.TEXTURE_3D,be,Be,k.width,k.height,k.depth),Re&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ae,Ee,k.data)):i.texImage3D(e.TEXTURE_3D,0,Be,k.width,k.height,k.depth,0,ae,Ee,k.data);else if(S.isFramebufferTexture){if(ue)if(ee)i.texStorage2D(e.TEXTURE_2D,be,Be,k.width,k.height);else{let te=k.width,Ve=k.height;for(let ut=0;ut<be;ut++)i.texImage2D(e.TEXTURE_2D,ut,Be,te,Ve,0,ae,Ee,null),te>>=1,Ve>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let te=e.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==te){te.appendChild(k),u.add(S),te.onpaint=Te=>{let gt=Te.changedElements;for(let Rt of u)gt.includes(Rt.image)&&(Rt.needsUpdate=!0)},te.requestPaint();return}let Ve;try{Ve=te.getElementImageDefaultSize(k)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;te.requestPaint();return}let ut=Math.ceil(Ve.width),He=Math.ceil(Ve.height);if(ut===0||He===0)return;(ue||R.__width!==ut||R.__height!==He)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ut,He,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=ut,R.__height=He),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,k,{width:ut,height:He}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(ee&&ue){let te=ei(se[0]);i.texStorage2D(e.TEXTURE_2D,be,Be,te.width,te.height)}for(let te=0,Ve=se.length;te<Ve;te++)L=se[te],ee?Re&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,ae,Ee,L):i.texImage2D(e.TEXTURE_2D,te,Be,ae,Ee,L);S.generateMipmaps=!1}else if(ee){if(ue){let te=ei(k);i.texStorage2D(e.TEXTURE_2D,be,Be,te.width,te.height)}Re&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,Ee,k)}else i.texImage2D(e.TEXTURE_2D,0,Be,ae,Ee,k);w(S)&&S.mipmapsAutoUpdate===!0&&y(ie),ge.__version=ve.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ne(R,S,W){if(S.image.length!==6)return;let ie=le(R,S),Q=S.source;i.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+W);let ve=r.get(Q);if(Q.version!==ve.__version||ie===!0){i.activeTexture(e.TEXTURE0+W);let ge=ft.getPrimaries(ft.workingColorSpace),k=S.colorSpace===Pr?null:ft.getPrimaries(S.colorSpace),ae=S.colorSpace===Pr||ge===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ee=S.isCompressedTexture||S.image[0].isCompressedTexture,Be=S.image[0]&&S.image[0].isDataTexture,L=[];for(let Te=0;Te<6;Te++)!Ee&&!Be?L[Te]=T(S.image[Te],!0,a.maxCubemapSize):L[Te]=Be?S.image[Te].image:S.image[Te],L[Te]=Ke(S,L[Te]);let se=L[0],ee=s.convert(S.format,S.colorSpace),ue=s.convert(S.type),Re=M(S.internalFormat,ee,ue,S.normalized,S.colorSpace),be=S.isVideoTexture!==!0,te=ve.__version===void 0||ie===!0,Ve=Q.dataReady,ut=E(S,se);At(e.TEXTURE_CUBE_MAP,S);let He;if(S.isDepthTexture){if(Re=v(S.format===Cr,S.type),te)if(be)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Re,se.width,se.height);else for(let Te=0;Te<6;Te++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,se.width,se.height,0,ee,ue,null)}else if(Ee){be&&te&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ut,Re,se.width,se.height);for(let Te=0;Te<6;Te++){He=L[Te].mipmaps;for(let gt=0;gt<He.length;gt++){let Rt=He[gt];S.format!==$i?ee!==null?be?Ve&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt,0,0,Rt.width,Rt.height,ee,Rt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt,Re,Rt.width,Rt.height,0,Rt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?Ve&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt,0,0,Rt.width,Rt.height,ee,ue,Rt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt,Re,Rt.width,Rt.height,0,ee,ue,Rt.data)}}}else{if(He=S.mipmaps,be&&te){He.length>0&&ut++;let Te=ei(L[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ut,Re,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Be){be?Ve&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,L[Te].width,L[Te].height,ee,ue,L[Te].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,L[Te].width,L[Te].height,0,ee,ue,L[Te].data);for(let gt=0;gt<He.length;gt++){let Rt=He[gt].image[Te].image;be?Ve&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt+1,0,0,Rt.width,Rt.height,ee,ue,Rt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt+1,Re,Rt.width,Rt.height,0,ee,ue,Rt.data)}}else{be?Ve&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ee,ue,L[Te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,ee,ue,L[Te]);for(let gt=0;gt<He.length;gt++){let Rt=He[gt];be?Ve&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt+1,0,0,ee,ue,Rt.image[Te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,gt+1,Re,ee,ue,Rt.image[Te])}}}w(S)&&S.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),ve.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ze(R,S,W,ie,Q,ve){let ge=s.convert(W.format,W.colorSpace),k=s.convert(W.type),ae=M(W.internalFormat,ge,k,W.normalized,W.colorSpace),Ee=r.get(S),Be=r.get(W);if(Be.__renderTarget=S,!Ee.__hasExternalTextures){let L=Math.max(1,S.width>>ve),se=Math.max(1,S.height>>ve);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?i.texImage3D(Q,ve,ae,L,se,S.depth,0,ge,k,null):i.texImage2D(Q,ve,ae,L,se,0,ge,k,null)}i.bindFramebuffer(e.FRAMEBUFFER,R),Et(S)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,Q,Be.__webglTexture,0,pe(S)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,Q,Be.__webglTexture,ve),i.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(R,S,W){if(e.bindRenderbuffer(e.RENDERBUFFER,R),S.depthBuffer){let ie=S.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,ve=v(S.stencilBuffer,Q),ge=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Et(S)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(S),ve,S.width,S.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(S),ve,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,ve,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ge,e.RENDERBUFFER,R)}else{let ie=S.textures;for(let Q=0;Q<ie.length;Q++){let ve=ie[Q],ge=s.convert(ve.format,ve.colorSpace),k=s.convert(ve.type),ae=M(ve.internalFormat,ge,k,ve.normalized,ve.colorSpace);Et(S)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(S),ae,S.width,S.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(S),ae,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,ae,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function lt(R,S,W){let ie=S.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=r.get(S.depthTexture);Q.__renderTarget=S;let ve=ie?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ve.width!==S.width||ve.height!==S.height)&&(ve.width=S.width,ve.height=S.height,S.depthTexture.needsUpdate=!0),ie?oe(S.depthTexture,0):ye(S.depthTexture,0);let ge=Q.__webglTexture,k=pe(S),ae=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,Ee=S.depthTexture.format===Cr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Rr)Et(S)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,ae,ge,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Ee,ae,ge,0);else if(S.depthTexture.format===Cr)Et(S)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,ae,ge,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Ee,ae,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(R){let S=r.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=ie}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)lt(S.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?lt(S.__webglFramebuffer[0],R,0):lt(S.__webglFramebuffer,R,0);else if(W){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=e.createRenderbuffer(),ke(S.__webglDepthbuffer[ie],R,!1);else{let Q=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,ve),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,ve)}}else if(R.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),ke(S.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Q)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Mt(R,S,W){let ie=r.get(R);S!==void 0&&ze(ie.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&ht(R)}function F(R){let S=R.texture,W=r.get(R),ie=r.get(S);R.addEventListener("dispose",U),P(R);let Q=R.textures,ve=R.isWebGLCubeRenderTarget===!0,ge=Q.length>1;if(ge||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=S.version,o.memory.textures++),ve){W.__webglFramebuffer=[];for(let k=0;k<6;k++)if(S.mipmaps.length>0){W.__webglFramebuffer[k]=[];for(let ae=0;ae<S.mipmaps.length;ae++)W.__webglFramebuffer[k][ae]=e.createFramebuffer()}else W.__webglFramebuffer[k]=e.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let k=0;k<S.mipmaps.length;k++)W.__webglFramebuffer[k]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(ge)for(let k=0,ae=Q.length;k<ae;k++){let Ee=r.get(Q[k]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=e.createTexture(),o.memory.textures++)}if(R.samples>0&&Et(R)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let k=0;k<Q.length;k++){let ae=Q[k];W.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[k]);let Ee=s.convert(ae.format,ae.colorSpace),Be=s.convert(ae.type),L=M(ae.internalFormat,Ee,Be,ae.normalized,ae.colorSpace,R.isXRRenderTarget===!0),se=pe(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,se,L,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,W.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),ke(W.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ve){i.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),At(e.TEXTURE_CUBE_MAP,S);for(let k=0;k<6;k++)if(S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)ze(W.__webglFramebuffer[k][ae],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ae);else ze(W.__webglFramebuffer[k],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);w(S)?y(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}else if(ge){for(let k=0,ae=Q.length;k<ae;k++){let Ee=Q[k],Be=r.get(Ee),L=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(L,Be.__webglTexture),At(L,Ee),ze(W.__webglFramebuffer,R,Ee,e.COLOR_ATTACHMENT0+k,L,0),w(Ee)&&y(L)}i.unbindTexture()}else{let k=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(k=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(k,ie.__webglTexture),At(k,S),S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)ze(W.__webglFramebuffer[ae],R,S,e.COLOR_ATTACHMENT0,k,ae);else ze(W.__webglFramebuffer,R,S,e.COLOR_ATTACHMENT0,k,0);w(S)?y(k):S.mipmaps.length>0&&e.texParameteri(k,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}R.depthBuffer&&ht(R)}function di(R){let S=R.textures;for(let W=0,ie=S.length;W<ie;W++){let Q=S[W];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let ve=A(R),ge=r.get(Q).__webglTexture;i.bindTexture(ve,ge),y(ve),i.unbindTexture()}}}let rt=[];function Yt(R){if(R.samples>0){if(Et(R)===!1){let S=R.textures,W=R.width,ie=R.height,Q=e.COLOR_BUFFER_BIT,ve=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=r.get(R),k=S.length>1;if(k)for(let ae=0;ae<S.length;ae++)i.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ae=0;ae<S.length;ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ge.__webglColorRenderbuffer[ae]);let Ee=r.get(S[ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ee,0)}e.blitFramebuffer(0,0,W,ie,0,0,W,ie,Q,e.NEAREST),l===!0&&(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+ae),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&rt.push(ve),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let ae=0;ae<S.length;ae++){i.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,ge.__webglColorRenderbuffer[ae]);let Ee=r.get(S[ae]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,Ee,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function pe(R){return Math.min(a.maxSamples,R.samples)}function Et(R){let S=r.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(R){let S=o.render.frame;c.get(R)!==S&&(c.set(R,S),R.update())}function Ke(R,S){let W=R.colorSpace,ie=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Xs&&W!==Pr&&(ft.getTransfer(W)===Tt?(ie!==$i||Q!==Hi)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),S}function ei(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=j,this.getTextureUnits=fe,this.setTextureUnits=Ae,this.setTexture2D=ye,this.setTexture2DArray=De,this.setTexture3D=Le,this.setTextureCube=oe,this.rebindTextures=Mt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=di,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Et,this.dispose=V}function uM(e,t){function i(r,a=Pr){let s,o=ft.getTransfer(a);if(r===Hi)return e.UNSIGNED_BYTE;if(r===$l)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Jl)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Hu)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Wu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Gu)return e.BYTE;if(r===Vu)return e.SHORT;if(r===Ws)return e.UNSIGNED_SHORT;if(r===Kl)return e.INT;if(r===gr)return e.UNSIGNED_INT;if(r===zi)return e.FLOAT;if(r===Ki)return e.HALF_FLOAT;if(r===Xu)return e.ALPHA;if(r===ju)return e.RGB;if(r===$i)return e.RGBA;if(r===Rr)return e.DEPTH_COMPONENT;if(r===Cr)return e.DEPTH_STENCIL;if(r===Ql)return e.RED;if(r===eh)return e.RED_INTEGER;if(r===ga)return e.RG;if(r===th)return e.RG_INTEGER;if(r===ih)return e.RGBA_INTEGER;if(r===Ko||r===$o||r===Jo||r===Qo)if(o===Tt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===Ko)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===Ko)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$o)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===rh||r===ah||r===sh||r===oh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===rh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ah)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===oh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===nh||r===lh||r===hh||r===ch||r===uh||r===en||r===dh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===nh||r===lh)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===hh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(r===ch)return s.COMPRESSED_R11_EAC;if(r===uh)return s.COMPRESSED_SIGNED_R11_EAC;if(r===en)return s.COMPRESSED_RG11_EAC;if(r===dh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===ph||r===fh||r===mh||r===gh||r===vh||r===_h||r===xh||r===yh||r===Mh||r===Sh||r===bh||r===Eh||r===Th||r===wh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===ph)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===fh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===mh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===gh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_h)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===xh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===yh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Mh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Eh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Th)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ah||r===Rh||r===Ch)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===Ah)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ch)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ph||r===Lh||r===tn||r===Nh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===Ph)return s.COMPRESSED_RED_RGTC1_EXT;if(r===Lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===tn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ja?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var dM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pM=`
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

}`,fM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new kd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _i({vertexShader:dM,fragmentShader:pM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Aa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mM=class extends va{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",n=1,l=null,h=null,c=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new fM,f={},m=t.getContextAttributes(),T=null,w=null,y=[],A=[],M=new me,v=null,E=null,P=new ar;P.viewport=new Dt;let z=new ar;z.viewport=new Dt;let D=[P,z],U=new fv,N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let re=y[J];return re===void 0&&(re=new jh,y[J]=re),re.getTargetRaySpace()},this.getControllerGrip=function(J){let re=y[J];return re===void 0&&(re=new jh,y[J]=re),re.getGripSpace()},this.getHand=function(J){let re=y[J];return re===void 0&&(re=new jh,y[J]=re),re.getHandSpace()};function V(J){let re=A.indexOf(J.inputSource);if(re===-1)return;let ye=y[re];ye!==void 0&&(ye.update(J.inputSource,J.frame,l||s),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",G);for(let J=0;J<y.length;J++){let re=A[J];re!==null&&(A[J]=null,y[J].disconnect(re))}N=null,I=null,p.reset();for(let J in f)delete f[J];if(e.setRenderTarget(T),d=null,u=null,c=null,r=null,w=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(M.width,M.height,!1),E!==null){let J=E.camera;J.fov=E.fov,J.zoom=E.zoom,J.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",$),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ye=null,De=null;m.depth&&(De=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?Cr:Rr,ye=m.stencil?ja:gr);let Le={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:a};c=this.getBinding(),u=c.createProjectionLayer(Le),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Qi(u.textureWidth,u.textureHeight,{format:$i,type:Hi,depthTexture:new ns(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Qi(d.framebufferWidth,d.framebufferHeight,{format:$i,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(n),l=null,s=await r.requestReferenceSpace(o),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(J){for(let re=0;re<J.removed.length;re++){let ye=J.removed[re],De=A.indexOf(ye);De>=0&&(A[De]=null,y[De].disconnect(ye))}for(let re=0;re<J.added.length;re++){let ye=J.added[re],De=A.indexOf(ye);if(De===-1){for(let oe=0;oe<y.length;oe++)if(oe>=A.length){A.push(ye),De=oe;break}else if(A[oe]===null){A[oe]=ye,De=oe;break}if(De===-1)break}let Le=y[De];Le&&Le.connect(ye)}}function K(J,re){re===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(re.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let re=J.near,ye=J.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),U.near=z.near=P.near=re,U.far=z.far=P.far=ye,(N!==U.near||I!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,I=U.far),U.layers.mask=J.layers.mask|6,P.layers.mask=U.layers.mask&-5,z.layers.mask=U.layers.mask&-3;let De=J.parent,Le=U.cameras;K(U,De);for(let oe=0;oe<Le.length;oe++)K(Le[oe],De);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),E===null&&J.isPerspectiveCamera&&(E={camera:J,fov:J.fov,zoom:J.zoom}),q(J,U,De)};function q(J,re,ye){ye===null?J.matrix.copy(re.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(re.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ys*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return n},this.setFoveation=function(J){n=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(J){return f[J]};let j=null;function fe(J,re){if(h=re.getViewerPose(l||s),g=re,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let De=!1;ye.length!==U.cameras.length&&(U.cameras.length=0,De=!0);for(let oe=0;oe<ye.length;oe++){let qe=ye[oe],ot=null;if(d!==null)ot=d.getViewport(qe);else{let At=c.getViewSubImage(u,qe);ot=At.viewport,oe===0&&(e.setRenderTargetTextures(w,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(w))}let Ue=D[oe];Ue===void 0&&(Ue=new ar,Ue.layers.enable(oe),Ue.viewport=new Dt,D[oe]=Ue),Ue.matrix.fromArray(qe.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(qe.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ot.x,ot.y,ot.width,ot.height),oe===0&&(U.matrix.copy(Ue.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),De===!0&&U.cameras.push(Ue)}let Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){c=i.getBinding();let oe=c.getDepthInformation(ye[0]);oe&&oe.isValid&&oe.texture&&p.init(oe,r.renderState)}if(Le&&Le.includes("camera-access")&&_){e.state.unbindTexture(),c=i.getBinding();for(let oe=0;oe<ye.length;oe++){let qe=ye[oe].camera;if(qe){let ot=f[qe];ot||(ot=new kd,f[qe]=ot);let Ue=c.getCameraImage(qe);ot.sourceTexture=Ue}}}}for(let ye=0;ye<y.length;ye++){let De=A[ye],Le=y[ye];De!==null&&Le!==void 0&&Le.update(De,re,l||s)}j&&j(J,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let Ae=new mp;Ae.setAnimationLoop(fe),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},gM=new Nt,Yp=new tt;Yp.set(-1,0,0,0,1,0,0,0,1);function vM(e,t){function i(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function r(f,m){m.color.getRGB(f.fogColor.value,ap(e)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,T,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(f,m):m.isMeshLambertMaterial?(s(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(f,m),u(f,m)):m.isMeshPhongMaterial?(s(f,m),c(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(f,m),d(f,m),m.isMeshPhysicalMaterial&&g(f,m,y)):m.isMeshMatcapMaterial?(s(f,m),_(f,m)):m.isMeshDepthMaterial?s(f,m):m.isMeshDistanceMaterial?(s(f,m),p(f,m)):m.isMeshNormalMaterial?s(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&n(f,m)):m.isPointsMaterial?l(f,m,T,w):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,i(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Mi&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,i(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Mi&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,i(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,i(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let T=t.get(m),w=T.envMap,y=T.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(gM.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform))}function n(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,T,w){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*T,f.scale.value=w*.5,m.map&&(f.map.value=m.map,i(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,T){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,i(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mi&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=T.texture,f.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,m){m.matcap&&(f.matcap.value=m.matcap)}function p(f,m){let T=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(T.matrixWorld),f.nearDistance.value=T.shadow.camera.near,f.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function _M(e,t,i,r){let a={},s={};function o(T,w){let y=w.program;r.uniformBlockBinding(T,y,a[T.id])}function n(T,w){let y=a[T.id];y===void 0&&(_(T),y=l(T),a[T.id]=y,T.addEventListener("dispose",f));let A=w.program;r.updateUBOMapping(T,A);let M=t.render.frame;s[T.id]!==M&&(h(T),s[T.id]=M)}function l(T){let w=e.createBuffer(),y=T.__size,A=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,y,A),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function h(T){let w=a[T.id],y=T.uniforms,A=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let M=0,v=y.length;M<v;M++){let E=y[M];if(Array.isArray(E))for(let P=0,z=E.length;P<z;P++)c(E[P],M,P,A);else c(E,M,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(T,w,y,A){if(d(T,w,y,A)===!0){let M=T.__offset,v=T.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){let z=v[P],D=p(z,!0);u(z,T.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,T.__data)}}function u(T,w,y){typeof T=="number"||typeof T=="boolean"?w[y]=T:T.isMatrix3?(w[y]=T.elements[0],w[y+1]=T.elements[1],w[y+2]=T.elements[2],w[y+3]=0,w[y+4]=T.elements[3],w[y+5]=T.elements[4],w[y+6]=T.elements[5],w[y+7]=0,w[y+8]=T.elements[6],w[y+9]=T.elements[7],w[y+10]=T.elements[8],w[y+11]=0):ArrayBuffer.isView(T)?w.set(T.subarray(0,w.length-y),y):T.toArray(w,y)}function d(T,w,y,A){let M=T.value,v=w+"_"+y;if(Array.isArray(M)){A[v]===void 0&&(A[v]=[]);let E=A[v],P=!1;for(let z=0;z<M.length;z++)g(M[z],E,z)===!0&&(P=!0);return P}return g(M,A,v)}function g(T,w,y){if(w[y]===void 0)return typeof T=="number"||typeof T=="boolean"?w[y]=T:ArrayBuffer.isView(T)?w[y]=T.slice():w[y]=T.clone(),!0;{let A=w[y];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return w[y]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(A.equals(T)===!1)return A.copy(T),!0}}return!1}function _(T){let w=T.uniforms,y=0,A=16;for(let v=0,E=w.length;v<E;v++){let P=Array.isArray(w[v])?w[v]:[w[v]];for(let z=0,D=P.length;z<D;z++){let U=P[z],N=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(w[v])||Array.isArray(U.value),V=y;for(let G=0,K=N.length;G<K;G++){let q=N[G],j=p(q,I),fe=y%A,Ae=fe%j.boundary,J=fe+Ae;y+=Ae,J!==0&&A-J<j.storage&&(y+=A-J),G===0&&(V=y),y+=j.storage}let $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((y-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let M=y%A;return M>0&&(y+=A-M),T.__size=y,T.__cache={},this}function p(T,w){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=16,y.storage=48):T.isMatrix4?(y.boundary=16,y.storage=64):T.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(y.boundary=16,y.storage=T.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",T),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(T){let w=T.target;w.removeEventListener("dispose",f),e.deleteBuffer(a[w.id]),delete a[w.id],delete s[w.id]}function m(){for(let T in a)e.deleteBuffer(a[T]);a={},s={}}return{bind:o,update:n,dispose:m}}var xM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sr=null;function yM(){return Sr===null&&(Sr=new nc(xM,16,16,ga,Ki),Sr.name="DFG_LUT",Sr.minFilter=Si,Sr.magFilter=Si,Sr.wrapS=mr,Sr.wrapT=mr,Sr.generateMipmaps=!1,Sr.needsUpdate=!0),Sr}var MM=class{constructor(e={}){let{canvas:t=yg(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:n=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Hi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=s;let _=d,p=new Set([ih,th,eh]),f=new Set([Hi,gr,Ws,ja,$l,Jl]),m=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,A=null,M=[],v=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,z=!1,D=null,U=null,N=null,I=null;this._outputColorSpace=Ri;let V=0,$=0,G=null,K=-1,q=null,j=new Dt,fe=new Dt,Ae=null,J=new ct(0),re=0,ye=t.width,De=t.height,Le=1,oe=null,qe=null,ot=new Dt(0,0,ye,De),Ue=new Dt(0,0,ye,De),At=!1,le=new Pn,de=new c0,he=!1,we=!1,Ne=new Nt,ze=new B,ke=new Dt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function Mt(){return G===null?Le:1}let F=i;function di(b,O){return t.getContext(b,O)}let rt,Yt,pe,Et,We,Ke,ei,R,S,W,ie,Q,ve,ge,k,ae,Ee,Be,L,se,ee,ue,Re;try{let b={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:n,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",He,!1),F===null){let O="webgl2";if(F=di(O,b),F===null)throw di(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(b){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",He,!1),je("WebGLRenderer: "+b.message),b}function be(){rt=new Ex(F),rt.init(),ee=new uM(F,rt),Yt=new px(F,rt,e,ee),pe=new hM(F,rt),Yt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),U=F.createFramebuffer(),N=F.createFramebuffer(),I=F.createFramebuffer(),Et=new Ax(F),We=new Zy,Ke=new cM(F,rt,pe,We,Yt,ee,Et),ei=new bx(P),R=new Tv(F),ue=new ux(F,R),S=new Tx(F,R,Et,ue),W=new Cx(F,S,R,ue,Et),Be=new Rx(F,Yt,Ke),k=new fx(We),ie=new Yy(P,ei,rt,Yt,ue,k),Q=new vM(P,We),ve=new $y,ge=new rM(rt),Ee=new cx(P,ei,pe,W,g,n),ae=new lM(P,W,Yt),Re=new _M(F,Et,Yt,pe),L=new dx(F,rt,Et),se=new wx(F,rt,Et),Et.programs=ie.programs,P.capabilities=Yt,P.extensions=rt,P.properties=We,P.renderLists=ve,P.shadowMap=ae,P.state=pe,P.info=Et}_!==Hi&&(E=new Lx(_,t.width,t.height,o,r,a));let te=new mM(P,F);this.xr=te,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(b){b===void 0||b===Le||(Le=b,this.setSize(ye,De,!1))},this.getSize=function(b){return b.set(ye,De)},this.setSize=function(b,O,Y=!0){if(te.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=b,De=O,t.width=Math.floor(b*Le),t.height=Math.floor(O*Le),Y===!0&&(t.style.width=b+"px",t.style.height=O+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(ye*Le,De*Le).floor()},this.setDrawingBufferSize=function(b,O,Y){ye=b,De=O,Le=Y,t.width=Math.floor(b*Y),t.height=Math.floor(O*Y),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(_===Hi){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(ot)},this.setViewport=function(b,O,Y,X){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,O,Y,X),pe.viewport(j.copy(ot).multiplyScalar(Mt()).round())},this.getScissor=function(b){return b.copy(Ue)},this.setScissor=function(b,O,Y,X){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,O,Y,X),pe.scissor(fe.copy(Ue).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(b){pe.setScissorTest(At=b)},this.setOpaqueSort=function(b){oe=b},this.setTransparentSort=function(b){qe=b},this.getClearColor=function(b){return b.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,Y=!0){let X=0;if(b){let H=!1;if(G!==null){let ce=G.texture.format;H=p.has(ce)}if(H){let ce=G.texture.type,Me=f.has(ce),_e=Ee.getClearColor(),Ce=Ee.getClearAlpha(),Ye=_e.r,at=_e.g,vt=_e.b;Me?(m[0]=Ye,m[1]=at,m[2]=vt,m[3]=Ce,F.clearBufferuiv(F.COLOR,0,m)):(T[0]=Ye,T[1]=at,T[2]=vt,T[3]=Ce,F.clearBufferiv(F.COLOR,0,T))}else X|=F.COLOR_BUFFER_BIT}O&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",He,!1),E!==null&&E.dispose(),Ee.dispose(),ve.dispose(),ge.dispose(),Ke.dispose(),We.dispose(),ei.dispose(),W.dispose(),S.dispose(),ue.dispose(),Re.dispose(),ie.dispose(),te.dispose(),te.removeEventListener("sessionstart",gu),te.removeEventListener("sessionend",vu),ua.stop()};function Ve(b){b.preventDefault(),ad("WebGLRenderer: Context Lost."),z=!0}function ut(){ad("WebGLRenderer: Context Restored."),z=!1;let b=Et.autoReset,O=ae.enabled,Y=ae.autoUpdate,X=ae.needsUpdate,H=ae.type;be(),Et.autoReset=b,ae.enabled=O,ae.autoUpdate=Y,ae.needsUpdate=X,ae.type=H}function He(b){je("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Te(b){let O=b.target;O.removeEventListener("dispose",Te),gt(O)}function gt(b){Rt(b),We.remove(b)}function Rt(b){let O=We.get(b).programs;O!==void 0&&(O.forEach(function(Y){ie.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,Y,X,H,ce){O===null&&(O=lt);let Me=H.isMesh&&H.matrixWorld.determinantAffine()<0,_e=Dm(b,O,Y,X,H);pe.setMaterial(X,Me);let Ce=Y.index,Ye=1;if(X.wireframe===!0){if(Ce=S.getWireframeAttribute(Y),Ce===void 0)return;Ye=2}let at=Y.drawRange,vt=Y.attributes.position,Ie=at.start*Ye,St=(at.start+at.count)*Ye;ce!==null&&(Ie=Math.max(Ie,ce.start*Ye),St=Math.min(St,(ce.start+ce.count)*Ye)),Ce!==null?(Ie=Math.max(Ie,0),St=Math.min(St,Ce.count)):vt!=null&&(Ie=Math.max(Ie,0),St=Math.min(St,vt.count));let Bt=St-Ie;if(Bt<0||Bt===1/0)return;ue.setup(H,X,_e,Y,Ce);let Ct,Lt=L;if(Ce!==null&&(Ct=R.get(Ce),Lt=se,Lt.setIndex(Ct)),H.isMesh)X.wireframe===!0?(pe.setLineWidth(X.wireframeLinewidth*Mt()),Lt.setMode(F.LINES)):Lt.setMode(F.TRIANGLES);else if(H.isLine){let Gt=X.linewidth;Gt===void 0&&(Gt=1),pe.setLineWidth(Gt*Mt()),H.isLineSegments?Lt.setMode(F.LINES):H.isLineLoop?Lt.setMode(F.LINE_LOOP):Lt.setMode(F.LINE_STRIP)}else H.isPoints?Lt.setMode(F.POINTS):H.isSprite&&Lt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Gt=H._multiDrawStarts,Fe=H._multiDrawCounts,yi=H._multiDrawCount,da=Ce?R.get(Ce).bytesPerElement:1,pa=We.get(X).currentProgram.getUniforms();for(let fi=0;fi<yi;fi++)pa.setValue(F,"_gl_DrawID",fi),Lt.render(Gt[fi]/da,Fe[fi])}else if(H.isInstancedMesh)Lt.renderInstances(Ie,Bt,H.count);else if(Y.isInstancedBufferGeometry){let Gt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Fe=Math.min(Y.instanceCount,Gt);Lt.renderInstances(Ie,Bt,Fe)}else Lt.render(Ie,Bt)};function mu(b,O,Y,X){D!==null&&b.isNodeMaterial&&D.setObject(X,b),he===!0&&k.setState(b,Y,!1),b.transparent===!0&&b.side===Oi&&b.forceSinglePass===!1?(b.side=Mi,b.needsUpdate=!0,ks(b,O,X),b.side=Ar,b.needsUpdate=!0,ks(b,O,X),b.side=Oi):ks(b,O,X)}this.compile=function(b,O,Y=null){Y===null&&(Y=b),D!==null&&D.renderStart(b,O,Y),A=ge.get(Y),A.init(O),v.push(A),Y.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),b!==Y&&b.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),we=this.localClippingEnabled,he=k.init(this.clippingPlanes,we),he===!0&&k.setGlobalState(this.clippingPlanes,O),D!==null&&ae.render(A.state.shadowsArray,Y,O);let X=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ce=H.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){let _e=ce[Me];mu(_e,Y,O,H),X.add(_e)}else mu(ce,Y,O,H),X.add(ce)}),A=v.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(b,O,Y=null){let X=this.compile(b,O,Y);return new Promise(H=>{function ce(){if(X.forEach(function(Me){let _e=We.get(Me).currentProgram;(_e===void 0||_e.isReady())&&X.delete(Me)}),X.size===0){H(b);return}setTimeout(ce,10)}rt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Fl=null;function Lm(b){Fl&&Fl(b)}function gu(){ua.stop()}function vu(){ua.start()}let ua=new mp;ua.setAnimationLoop(Lm),typeof self<"u"&&ua.setContext(self),this.setAnimationLoop=function(b){Fl=b,te.setAnimationLoop(b),b===null?ua.stop():ua.start()},te.addEventListener("sessionstart",gu),te.addEventListener("sessionend",vu),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;D!==null&&D.renderStart(b,O);let Y=te.enabled===!0&&te.isPresenting===!0,X=E!==null&&(G===null||Y)&&E.begin(P,G);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(O),O=te.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,O,G),A=ge.get(b,v.length),A.init(O),A.state.textureUnits=Ke.getTextureUnits(),v.push(A),Ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):le.setFromProjectionMatrix(Ne,Ji,O.reversedDepth),we=this.localClippingEnabled,he=k.init(this.clippingPlanes,we),y=ve.get(b,M.length),y.init(),M.push(y),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let ce=P.xr.getDepthSensingMesh();ce!==null&&kl(ce,O,-1/0,P.sortObjects)}kl(b,O,0,P.sortObjects),y.finish(),D!==null&&D.updateLights(A.state.lightsArray),P.sortObjects===!0&&y.sort(oe,qe),ht=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ht&&Ee.addToRenderList(y,b),this.info.autoReset===!0&&this.info.reset(),he===!0&&k.beginShadows();let H=A.state.shadowsArray;if(ae.render(H,b,O),he===!0&&k.endShadows(),(X&&E.hasRenderPass())===!1){let ce=y.opaque,Me=y.transmissive;if(A.setupLights(),O.isArrayCamera){let _e=O.cameras;if(Me.length>0)for(let Ce=0,Ye=_e.length;Ce<Ye;Ce++){let at=_e[Ce];xu(ce,Me,b,at)}ht&&Ee.render(b);for(let Ce=0,Ye=_e.length;Ce<Ye;Ce++){let at=_e[Ce];_u(y,b,at,at.viewport)}}else Me.length>0&&xu(ce,Me,b,O),ht&&Ee.render(b),_u(y,b,O)}G!==null&&$===0&&(Ke.updateMultisampleRenderTarget(G),Ke.updateRenderTargetMipmap(G)),X&&E.end(P),b.isScene===!0&&b.onAfterRender(P,b,O),ue.resetDefaultState(),K=-1,q=null,v.pop(),v.length>0?(A=v[v.length-1],Ke.setTextureUnits(A.state.textureUnits),he===!0&&k.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,M.pop(),M.length>0?y=M[M.length-1]:y=null,D!==null&&D.renderEnd()};function kl(b,O,Y,X){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let ce=O.isArrayCamera?de:le;if(!b.frustumCulled||b.intersectsFrustum(ce)){X&&ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ne);let Me=W.update(b),_e=b.material;_e.visible&&y.push(b,Me,_e,Y,ke.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){let ce=O.isArrayCamera?de:le;if(!b.frustumCulled||b.intersectsFrustum(ce)){let Me=W.update(b),_e=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ke.copy(b.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ke.copy(Me.boundingSphere.center)),ke.applyMatrix4(b.matrixWorld).applyMatrix4(Ne)),Array.isArray(_e)){let Ce=Me.groups;for(let Ye=0,at=Ce.length;Ye<at;Ye++){let vt=Ce[Ye],Ie=_e[vt.materialIndex];Ie&&Ie.visible&&y.push(b,Me,Ie,Y,ke.z,vt,O)}}else _e.visible&&y.push(b,Me,_e,Y,ke.z,null,O)}}}let H=b.children;for(let ce=0,Me=H.length;ce<Me;ce++)kl(H[ce],O,Y,X)}function _u(b,O,Y,X){let{opaque:H,transmissive:ce,transparent:Me}=b;A.setupLightsView(Y),he===!0&&k.setGlobalState(P.clippingPlanes,Y),X&&pe.viewport(j.copy(X)),H.length>0&&Xo(H,O,Y),ce.length>0&&Xo(ce,O,Y),Me.length>0&&Xo(Me,O,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function xu(b,O,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[X.id]===void 0){let vt=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[X.id]=new Qi(1,1,{generateMipmaps:!0,type:vt?Ki:Hi,minFilter:Kr,samples:Math.max(4,Yt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let H=A.state.transmissionRenderTarget[X.id],ce=X.viewport||j;H.setSize(ce.z*P.transmissionResolutionScale,ce.w*P.transmissionResolutionScale);let Me=P.getRenderTarget(),_e=P.getActiveCubeFace(),Ce=P.getActiveMipmapLevel();P.setRenderTarget(H),P.getClearColor(J),re=P.getClearAlpha(),re<1&&P.setClearColor(16777215,.5),P.clear(),ht&&Ee.render(Y);let Ye=P.toneMapping;P.toneMapping=fr;let at=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),A.setupLightsView(X),he===!0&&k.setGlobalState(P.clippingPlanes,X),Xo(b,Y,X),Ke.updateMultisampleRenderTarget(H),Ke.updateRenderTargetMipmap(H),rt.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Ie=0,St=O.length;Ie<St;Ie++){let Bt=O[Ie],{object:Ct,geometry:Lt,material:Gt,group:Fe}=Bt;if(Gt.side===Oi&&Ct.layers.test(X.layers)){let yi=Gt.side;Gt.side=Mi,Gt.needsUpdate=!0,yu(Ct,Y,X,Lt,Gt,Fe),Gt.side=yi,Gt.needsUpdate=!0,vt=!0}}vt===!0&&(Ke.updateMultisampleRenderTarget(H),Ke.updateRenderTargetMipmap(H))}P.setRenderTarget(Me,_e,Ce),P.setClearColor(J,re),at!==void 0&&(X.viewport=at),P.toneMapping=Ye}function Xo(b,O,Y){let X=O.isScene===!0?O.overrideMaterial:null;for(let H=0,ce=b.length;H<ce;H++){let Me=b[H],{object:_e,geometry:Ce,group:Ye}=Me,at=Me.material;at.allowOverride===!0&&X!==null&&(at=X),_e.layers.test(Y.layers)&&yu(_e,O,Y,Ce,at,Ye)}}function yu(b,O,Y,X,H,ce){D!==null&&H.isNodeMaterial&&D.setObject(b,H),b.onBeforeRender(P,O,Y,X,H,ce),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(P,O,Y,X,b,ce),H.transparent===!0&&H.side===Oi&&H.forceSinglePass===!1?(H.side=Mi,H.needsUpdate=!0,P.renderBufferDirect(Y,O,X,H,b,ce),H.side=Ar,H.needsUpdate=!0,P.renderBufferDirect(Y,O,X,H,b,ce),H.side=Oi):P.renderBufferDirect(Y,O,X,H,b,ce),b.onAfterRender(P,O,Y,X,H,ce)}function Mu(b){let O=0;for(let Y of b)Y.texture!==null&&O++;return O}function ks(b,O,Y){O.isScene!==!0&&(O=lt);let X=We.get(b),H=A.state.lights,ce=A.state.shadowsArray,Me=H.state.version,_e=ie.getParameters(b,H.state,ce,O,Y,A.state.lightProbeGridArray),Ce=ie.getProgramCacheKey(_e),Ye=X.programs;X.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let at=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;X.envMap=ei.get(b.envMap||X.environment,at),X.envMapRotation=X.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ye===void 0&&(b.addEventListener("dispose",Te),Ye=new Map,X.programs=Ye,X.programVariants=new Map);let vt=Ye.get(Ce);if(vt!==void 0){if(X.currentProgram===vt&&X.lightsStateVersion===Me)return bu(b,_e),vt}else _e.uniforms=ie.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,Y,_e),b.onBeforeCompile(_e,P),vt=ie.acquireProgram(_e,Ce),Ye.set(Ce,vt),X.uniforms=_e.uniforms;let Ie=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=k.uniform),bu(b,_e),X.needsLights=Im(b),X.lightsStateVersion=Me,X.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.sunLights.value=H.state.sun,Ie.sunLightShadows.value=H.state.sunShadow,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.sunShadowMatrix.value=H.state.sunShadowMatrix,Ie.sunShadowCascade.value=H.state.sunShadowCascade,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),X.numLightProbeGrids=Mu(A.state.lightProbeGridArray),X.currentProgram=vt,X.uniformsList=null,vt}function Nm(b,O,Y,X,H){let ce=We.get(b),Me=ce.currentProgram.id+","+X+","+H,_e=ce.programVariants.get(Me);return _e===void 0?(_e=ks(b,O,Y),ce.programVariants.set(Me,_e)):(ce.currentProgram=_e,ce.uniformsList=null,ce.outputColorSpace=X,ce.toneMapping=H),_e}function Su(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Vn.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function bu(b,O){let Y=We.get(b);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Dm(b,O,Y,X,H){O.isScene!==!0&&(O=lt),Ke.resetTextureUnits();let ce=O.fog,Me=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,_e=G===null?P.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ft.workingColorSpace,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ye=ei.get(X.envMap||Me,Ce),at=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,vt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!Y.morphAttributes.position,St=!!Y.morphAttributes.normal,Bt=!!Y.morphAttributes.color,Ct=fr;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ct=P.toneMapping);let Lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Gt=Lt!==void 0?Lt.length:0,Fe=We.get(X),yi=A.state.lights;if(he===!0&&(we===!0||b!==q)){let Pt=b===q&&X.id===K;k.setState(X,b,Pt)}let da=!1,pa=!1;X.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==yi.state.version||H.isBatchedMesh&&Fe.batching===!1||!H.isBatchedMesh&&Fe.batching===!0||H.isBatchedMesh&&Fe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Fe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Fe.instancing===!1||!H.isInstancedMesh&&Fe.instancing===!0||H.isSkinnedMesh&&Fe.skinning===!1||!H.isSkinnedMesh&&Fe.skinning===!0||H.isInstancedMesh&&Fe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Fe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Fe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Fe.instancingMorph===!1&&H.morphTexture!==null||Fe.envMap!==Ye||X.fog===!0&&Fe.fog!==ce||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==k.numPlanes||Fe.numIntersection!==k.numIntersection)||Fe.vertexAlphas!==at||Fe.vertexTangents!==vt||Fe.morphTargets!==Ie||Fe.morphNormals!==St||Fe.morphColors!==Bt||Fe.morphTargetsCount!==Gt||Fe.numLightProbeGrids!==Mu(A.state.lightProbeGridArray)?da=!0:(Fe.outputColorSpace!==_e||Fe.toneMapping!==Ct)&&(pa=!0):(da=!0,Fe.__version=X.version);let fi=Fe.currentProgram;(da===!0||pa===!0)&&(fi=pa===!0?Nm(X,O,H,_e,Ct):ks(X,O,H),D&&X.isNodeMaterial&&D.onUpdateProgram(X,fi,Fe));let jo=!1,Yr=!1,fa=!1,_t=fi.getUniforms(),ni=Fe.uniforms;if(pe.useProgram(fi.program)&&(jo=!0,Yr=!0,fa=!0),X.id!==K&&(K=X.id,Yr=!0),jo||q!==b){pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_t.setValue(F,"projectionMatrix",b.projectionMatrix),_t.setValue(F,"viewMatrix",b.matrixWorldInverse);let Pt=_t.map.cameraPosition;Pt!==void 0&&Pt.setValue(F,ze.setFromMatrixPosition(b.matrixWorld)),Yt.logarithmicDepthBuffer&&_t.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_t.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,Yr=!0,fa=!0)}if(Fe.needsLights&&(yi.state.sunShadowMap.length>0&&_t.setValue(F,"sunShadowMap",yi.state.sunShadowMap,Ke),yi.state.directionalShadowMap.length>0&&_t.setValue(F,"directionalShadowMap",yi.state.directionalShadowMap,Ke),yi.state.spotShadowMap.length>0&&_t.setValue(F,"spotShadowMap",yi.state.spotShadowMap,Ke),yi.state.pointShadowMap.length>0&&_t.setValue(F,"pointShadowMap",yi.state.pointShadowMap,Ke)),H.isSkinnedMesh){_t.setOptional(F,H,"bindMatrix"),_t.setOptional(F,H,"bindMatrixInverse");let Pt=H.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),_t.setValue(F,"boneTexture",Pt.boneTexture,Ke))}H.isBatchedMesh&&(_t.setOptional(F,H,"batchingTexture"),_t.setValue(F,"batchingTexture",H._matricesTexture,Ke),_t.setOptional(F,H,"batchingIdTexture"),_t.setValue(F,"batchingIdTexture",H._indirectTexture,Ke),_t.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&_t.setValue(F,"batchingColorTexture",H._colorsTexture,Ke));let Zi=Y.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&Be.update(H,Y,fi),(Yr||Fe.receiveShadow!==H.receiveShadow)&&(Fe.receiveShadow=H.receiveShadow,_t.setValue(F,"receiveShadow",H.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(ni.envMapIntensity.value=O.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=yM()),Yr){if(_t.setValue(F,"toneMappingExposure",P.toneMappingExposure),Fe.needsLights&&Um(ni,fa),ce&&X.fog===!0&&Q.refreshFogUniforms(ni,ce),Q.refreshMaterialUniforms(ni,X,Le,De,A.state.transmissionRenderTarget[b.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Pt=w,mi=0;for(let pr of A.state.lightProbeGridArray)pr.texture!==null&&(Pt.textures[mi]=pr.texture,Pt.min[mi]=pr.boundingBox.min,Pt.max[mi]=pr.boundingBox.max,Pt.resolution[mi]=pr.resolution,Pt.intensity[mi]=pr.intensity,mi++);for(let pr in Pt)Pt[pr].length=mi;ni.probesSH.value=Pt.textures,ni.probesMin.value=Pt.min,ni.probesMax.value=Pt.max,ni.probesResolution.value=Pt.resolution,ni.probesIntensity.value=Pt.intensity}Vn.upload(F,Su(Fe),ni,Ke)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Vn.upload(F,Su(Fe),ni,Ke),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_t.setValue(F,"center",H.center),_t.setValue(F,"modelViewMatrix",H.modelViewMatrix),_t.setValue(F,"normalMatrix",H.normalMatrix),_t.setValue(F,"modelMatrix",H.matrixWorld),X.uniformsGroups!==void 0){let Pt=X.uniformsGroups;for(let mi=0,pr=Pt.length;mi<pr;mi++){let Tu=Pt[mi];Re.update(Tu,fi),Re.bind(Tu,fi)}}return fi}function Um(b,O){b.ambientLightColor.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Im(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(b,O,Y){let X=We.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),We.get(b.texture).__webglTexture=O,We.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let Y=We.get(b);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,Y=0){G=b,V=O,$=Y;let X=null,H=!1,ce=!1;if(b){let Me=We.get(b);if(Me.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),j.copy(b.viewport),fe.copy(b.scissor),Ae=b.scissorTest,pe.viewport(j),pe.scissor(fe),pe.setScissorTest(Ae),K=-1;return}else if(Me.__webglFramebuffer===void 0)Ke.setupRenderTarget(b);else if(Me.__hasExternalTextures)Ke.rebindTextures(b,We.get(b.texture).__webglTexture,We.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ye=b.depthTexture;if(Me.__boundDepthTexture!==Ye){if(Ye!==null&&We.has(Ye)&&(b.width!==Ye.image.width||b.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(b)}}let _e=b.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ce=!0);let Ce=We.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ce[O])?X=Ce[O][Y]:X=Ce[O],H=!0):b.samples>0&&Ke.useMultisampledRTT(b)===!1?X=We.get(b).__webglMultisampledFramebuffer:Array.isArray(Ce)?X=Ce[Y]:X=Ce,j.copy(b.viewport),fe.copy(b.scissor),Ae=b.scissorTest}else j.copy(ot).multiplyScalar(Le).round(),fe.copy(Ue).multiplyScalar(Le).round(),Ae=At;if(Y!==0&&(X=U),pe.bindFramebuffer(F.FRAMEBUFFER,X)&&pe.drawBuffers(b,X),pe.viewport(j),pe.scissor(fe),pe.setScissorTest(Ae),H){let Me=We.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,Y)}else if(ce){let Me=O;for(let _e=0;_e<b.textures.length;_e++){let Ce=We.get(b.textures[_e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_e,Ce.__webglTexture,Y,Me)}}else if(b!==null&&Y!==0){let Me=We.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,Y)}K=-1};function Eu(b){let O=We.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=Yt.textureFormatReadable(b.format),O.__typeReadable=Yt.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,Y,X,H,ce,Me,_e=0){if(!(b&&b.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=We.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Ye=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ce);try{let at=b.textures[_e],vt=at.format,Ie=at.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let St=Eu(at);if(St.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-X&&Y>=0&&Y<=b.height-H&&F.readPixels(O,Y,X,H,ee.convert(vt),ee.convert(Ie),ce)}finally{pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(b,O,Y,X,H,ce,Me,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=We.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(O>=0&&O<=b.width-X&&Y>=0&&Y<=b.height-H){let Ye=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ce);let at=b.textures[_e],vt=at.format,Ie=at.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let St=Eu(at);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Bt),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),F.readPixels(O,Y,X,H,ee.convert(vt),ee.convert(Ie),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ye);let Ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mg(F,Ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Bt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Bt),F.deleteSync(Ct),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,Y=0){let X=Math.pow(2,-Y),H=Math.floor(b.image.width*X),ce=Math.floor(b.image.height*X),Me=O!==null?O.x:0,_e=O!==null?O.y:0;Ke.setTexture2D(b,0),pe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Me,_e,H,ce),pe.unbindTexture()},this.copyTextureToTexture=function(b,O,Y=null,X=null,H=0,ce=0){let Me,_e,Ce,Ye,at,vt,Ie,St,Bt,Ct=b.isCompressedTexture?b.mipmaps[ce]:b.image;if(Y!==null)Me=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,Ye=Y.min.x,at=Y.min.y,vt=Y.isBox3?Y.min.z:0;else{let _t=Math.pow(2,-H);Me=Math.floor(b.width*_t),_e=Math.floor(b.height*_t),b.isDataArrayTexture?Ce=Ct.depth:b.isData3DTexture?Ce=Math.floor(Ct.depth*_t):Ce=1,Ye=0,at=0,vt=0}X!==null?(Ie=X.x,St=X.y,Bt=X.z):(Ie=0,St=0,Bt=0);let Lt=ee.convert(O.format),Gt=ee.convert(O.type),Fe;O.isData3DTexture?(Ke.setTexture3D(O,0),Fe=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ke.setTexture2DArray(O,0),Fe=F.TEXTURE_2D_ARRAY):(Ke.setTexture2D(O,0),Fe=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let yi=pe.getParameter(F.UNPACK_ROW_LENGTH),da=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),pa=pe.getParameter(F.UNPACK_SKIP_PIXELS),fi=pe.getParameter(F.UNPACK_SKIP_ROWS),jo=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ye),pe.pixelStorei(F.UNPACK_SKIP_ROWS,at),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,vt);let Yr=b.isDataArrayTexture||b.isData3DTexture,fa=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let _t=We.get(b),ni=We.get(O),Zi=We.get(_t.__renderTarget),Pt=We.get(ni.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Zi.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let mi=0;mi<Ce;mi++)Yr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.get(b).__webglTexture,H,vt+mi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.get(O).__webglTexture,ce,Bt+mi)),F.blitFramebuffer(Ye,at,Ye+Me,at+_e,Ie,St,Ie+Me,St+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||We.has(b)){let _t=We.get(b),ni=We.get(O);pe.bindFramebuffer(F.READ_FRAMEBUFFER,N),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,I);for(let Zi=0;Zi<Ce;Zi++)Yr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.__webglTexture,H,vt+Zi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,H),fa?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ni.__webglTexture,ce,Bt+Zi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ni.__webglTexture,ce),H!==0?F.blitFramebuffer(Ye,at,Ye+Me,at+_e,Ie,St,Ie+Me,St+_e,F.COLOR_BUFFER_BIT,F.NEAREST):fa?F.copyTexSubImage3D(Fe,ce,Ie,St,Bt+Zi,Ye,at,Me,_e):F.copyTexSubImage2D(Fe,ce,Ie,St,Ye,at,Me,_e);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fa?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Fe,ce,Ie,St,Bt,Me,_e,Ce,Lt,Gt,Ct.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Fe,ce,Ie,St,Bt,Ct.width,Ct.height,Ce,Lt,Ct.data):F.texSubImage3D(Fe,ce,Ie,St,Bt,Me,_e,Ce,Lt,Gt,Ct):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ce,Ie,St,Me,_e,Lt,Gt,Ct.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ce,Ie,St,Ct.width,Ct.height,Lt,Ct.data):F.texSubImage2D(F.TEXTURE_2D,ce,Ie,St,Me,_e,Lt,Gt,Ct);pe.pixelStorei(F.UNPACK_ROW_LENGTH,yi),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,da),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,pa),pe.pixelStorei(F.UNPACK_SKIP_ROWS,fi),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,jo),ce===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Fe),pe.unbindTexture()},this.initRenderTarget=function(b){We.get(b).__webglFramebuffer===void 0&&Ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ke.setTextureCube(b,0):b.isData3DTexture?Ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ke.setTexture2DArray(b,0):Ke.setTexture2D(b,0),pe.unbindTexture()},this.resetState=function(){V=0,$=0,G=null,pe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}},Zp=new URL("city3d/",document.baseURI).href,ne=e=>document.getElementById(e),Ac=location.hash.startsWith("#test"),{clamp:it,lerp:$t}=Fg,Ra=matchMedia("(pointer: coarse)").matches,Li;try{Li=new MM({canvas:ne("view"),antialias:!1,powerPreference:"high-performance",alpha:!1})}catch(e){throw document.body.classList.add("nogl"),e}Li.toneMapping=fr,Li.outputColorSpace=Xs,Li.autoClear=!0;var Wn=new Sd,br=new Vt;Wn.add(br),Wn.background=new ct(0,0,0);var zt=new ar(62,1,.15,420),Kp=0,$p=0,Jp=e=>(Kp++,e.then(t=>($p++,ne("bar").style.width=Math.round($p/Kp*100)+"%",t))),SM=new dv,bM=Math.min(Ra?4:8,Li.capabilities.getMaxAnisotropy()),Xn={},Fr={},Rc=e=>Xn[e]||(Xn[e]=Jp(new Promise((t,i)=>SM.load(Zp+e+".webp",r=>{let a=/_(lm|env)$/.test(e);r.colorSpace=/_c$/.test(e)?Ri:Pr,r.wrapS=r.wrapT=a?mr:Hs,/_env$/.test(e)&&(r.wrapS=Hs),r.anisotropy=a?1:bM,r.generateMipmaps=!/_lm$/.test(e),r.minFilter=r.generateMipmaps?Kr:Si,t(Fr[e]=r)},void 0,i))).catch(t=>{throw delete Xn[e],t})),jn={},Cc=e=>jn[e]||(jn[e]=Jp((async()=>{let t=await fetch(Zp+e+".dat");if(!t.ok)throw new Error(e+" "+t.status);return new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})()).catch(t=>{throw delete jn[e],t}));function Qp(e){let t=new DataView(e).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),4+t]}var kr=(e,t,i,r,a,s)=>{let o=new t(e,i,r*a),n=t.BYTES_PER_ELEMENT*a%4?a+1:a,l=new t(r*n);for(let h=0;h<a;h++)for(let c=0;c<r;c++)l[c*n+h]=o[h*r+c];return new li(l,n,s)},bt={time:{value:0},mir:{value:1},env:{value:null},refl:{value:null},res:{value:new me(1,1)},lampT:{value:null},lampO:{value:new me},headP:{value:new B},headD:{value:new B(0,0,-1)},headK:{value:0},copP:{value:new B(0,-99,0)},copC:{value:new ct(0,0,0)},roomP:{value:new Dt(0,0,0,0)},lampC:{value:new ct(1,.7,.42)},fogC:{value:new ct(.018,.016,.04)},fogD:{value:.0105},flick:{value:1}},Pc=`float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08; }`,ef=`
uniform sampler2D env; uniform highp sampler2D lampT; uniform vec2 lampO; uniform vec3 headP, headD, copP, copC; uniform float headK; uniform vec4 roomP; uniform vec3 lampC; uniform float time; uniform vec3 fogC; uniform float fogD;
${Pc}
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
vec3 haze(vec3 c, vec3 P){ float d = length(cameraPosition-P); return mix(c, fogC*(1.+1.6*exp(-max(P.y,0.)*.10)), 1.-exp(-pow(d*fogD,1.35))); }`,tf=`
  vec4 lp = vec4(position,1.); vec3 ln = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix*lp; ln = mat3(instanceMatrix)*ln;
#endif`,rf=`
  vec4 w = modelMatrix*lp; vP = w.xyz; vN = mat3(modelMatrix)*ln; vP.y *= mir; vN.y *= mir; gl_Position = projectionMatrix*viewMatrix*w;`,EM=`attribute vec2 uvl; attribute vec3 tint; varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform vec4 uvx; uniform float mir, time;
void main(){ vUv = uv*uvx.zw+uvx.xy; vL = uvl; vC = tint*1.6; ${tf}
${rf} }`,TM=`varying vec2 vUv, vL; varying vec3 vP, vN, vC; uniform sampler2D map, nmap, mmap, lm, refl; uniform vec2 res; uniform float rough, metal, bump, gain, wetK, range, flick;
${ef}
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
}`;function af(e,t,i,r=12){let a={};return t.c&&(a.MAP=1),t.n&&(a.NMAP=1),t.wet&&(a.WET=1),t.em&&(a.EMIT=1),t.lit?a.GLIT=1:t.mend&&(a.MEND=1),new _i({vertexShader:EM,fragmentShader:TM,defines:a,side:t.two?Oi:Ar,polygonOffset:!!t.up,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{...bt,lm:{value:i},range:{value:r},map:{value:Fr[t.c]||null},nmap:{value:Fr[t.n]||null},mmap:{value:Fr[t.m]||null},uvx:{value:new Dt(...e.lo,...e.sz)},rough:{value:t.r??.85},metal:{value:t.mt??0},bump:{value:t.b??1},gain:{value:t.g??1},wetK:{value:t.wet??0}}})}function sf(e,t,i,r=12){let[a,s]=Qp(e),o=a.m.map(n=>{let l=new Pi,h=kr(e,Int16Array,s+n.p,n.v,3),c=new Float32Array(n.v*3);for(let d=0;d<n.v;d++)for(let g=0;g<3;g++)c[d*3+g]=h.array[d*4+g]/a.s.k;let u=(d,g)=>{let _=kr(e,Int16Array,d,g,2),p=new Uint16Array(g*2);for(let f=0;f<p.length;f++)p[f]=_.array[f]+32768;return new li(p,2,!0)};return l.setAttribute("position",new li(c,3)),l.setAttribute("normal",kr(e,Int8Array,s+n.nr,n.v,3,!0)),l.setAttribute("uv",u(s+n.a,n.v)),l.setAttribute("uvl",u(s+n.b,n.v)),l.setAttribute("tint",kr(e,Uint8Array,s+n.c,n.v,3,!0)),l.setIndex(new li(n.big?new Uint32Array(e.slice(s+n.x,s+n.x+n.i*4)):new Uint16Array(e.slice(s+n.x,s+n.x+n.i*2)),1)),l.computeBoundingSphere(),{name:n.n,geo:l,mat:af(n,i[n.n]||{},t,r),wet:!!i[n.n]?.wet}});return o.info=a.s,o}var wM=`attribute vec4 tint, kind; varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform float mir, time;
void main(){ vUv = uv; vC = vec4(tint.rgb*tint.rgb,tint.a); vK = kind; ${tf}
${rf} }`,AM=`varying vec2 vUv; varying vec4 vC, vK; varying vec3 vP, vN; uniform sampler2D map; uniform float glow, fade; uniform vec3 mood;
${ef}
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition-vP); if(!gl_FrontFacing) N = -N; vec3 alb = vC.rgb; float r = clamp(vK.x,.05,1.), mt = vK.y, ao = vC.a; vec3 em = vec3(0.);
  if(vK.w>.5){ vec3 s = texture2D(map,vUv).rgb; alb = s*.5; em = s*vK.z*4.6; } else em = alb*vK.z*12.; em *= glow;
#ifdef FACE
  vec2 q = (vUv-.5)*vec2(2.62,1.98); float bl = FACEV; vec3 teal = vec3(.20,.92,.80);
#endif
  vec3 sp, dif = lights(vP, N, V, r, vec3(.04), sp)+beams(vP, N)*SELF; float nv = max(dot(N,V),0.); vec3 F0 = mix(vec3(.045),alb,mt), F = F0+(max(vec3(1.-r),F0)-F0)*pow(1.-nv,5.);
  vec3 amb = around(N, 7.)*1.15;
  vec3 c = alb*(1.-mt)*(dif*mix(1.,ao,.6)+amb*ao) + around(reflect(-V,N), r*7.5)*F*mix(ao,1.,.25)*REFK + sp*F*mix(ao,1.,.5) + em + mood*alb;
  gl_FragColor = vec4(haze(c, vP), fade);
}`;function gs(e={}){let t={REFK:e.refk??"1.",SELF:e.self??"1."};return new _i({vertexShader:wM,fragmentShader:AM,defines:t,side:e.two?Oi:Ar,transparent:!!e.clear,depthWrite:!e.clear,uniforms:{...bt,map:{value:Fr.sign_c||null},glow:{value:1},fade:{value:e.clear??1},mood:{value:new ct(0,0,0)}}})}function RM(e){let[t,i]=Qp(e),r={};for(let a in t){let s=t[a],o=new Pi,n=kr(e,Int16Array,i+s.p,s.v,3),l=new Float32Array(s.v*3);for(let h=0;h<s.v;h++)for(let c=0;c<3;c++)l[h*3+c]=n.array[h*4+c]/32767*s.k;o.setAttribute("position",new li(l,3)),o.setAttribute("normal",kr(e,Int8Array,i+s.n,s.v,3,!0)),o.setAttribute("uv",kr(e,Uint16Array,i+s.u,s.v,2,!0)),o.setAttribute("tint",kr(e,Uint8Array,i+s.c,s.v,4,!0)),o.setAttribute("kind",kr(e,Uint8Array,i+s.m,s.v,4,!0)),o.setIndex(new li(s.big?new Uint32Array(e.slice(i+s.x,i+s.x+s.i*4)):new Uint16Array(e.slice(i+s.x,i+s.x+s.i*2)),1)),o.computeBoundingSphere(),o.computeBoundingBox(),r[a]=o}return r}var qn=(e,t,i={})=>new Qi(Math.max(2,e|0),Math.max(2,t|0),{type:Ki,depthBuffer:!1,...i}),Lc=new Je(new Aa(2,2)),of=new Sd,CM=new pp(-1,1,1,-1,0,1);Lc.frustumCulled=!1,of.add(Lc);var PM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }",Nc=(e,t)=>new _i({vertexShader:PM,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),Yn=Nc(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = min(texture2D(t,vUv+o*px).rgb,vec3(40.)); if(first>.5){ float l = max(c.r,max(c.g,c.b)); c *= smoothstep(.55,2.2,l)/(1.+l*.06); } return c; }
void main(){ gl_FragColor = vec4(s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.); }`,{t:{value:null},px:{value:new me},first:{value:0}}),Zn=Nc(`varying vec2 vUv; uniform sampler2D t, b; uniform vec2 px; uniform float k; vec3 s(vec2 o){ return texture2D(t,vUv+o*px).rgb; }
void main(){ vec3 c = s(vec2(0.))*4.+(s(vec2(1.,0.))+s(vec2(-1.,0.))+s(vec2(0.,1.))+s(vec2(0.,-1.)))*2.+s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)); gl_FragColor = vec4(texture2D(b,vUv).rgb+c/16.*k,1.); }`,{t:{value:null},b:{value:null},px:{value:new me},k:{value:.9}}),Ni=Nc(`varying vec2 vUv; uniform sampler2D t, b; uniform float expo, glow, time, vig, rush, hurt; uniform vec3 lift, tone; uniform vec2 px;
vec3 aces(vec3 v){ v = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a = v*(v+.0245786)-.000090537, q = v*(.983729*v+.4329510)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/q),0.,1.); }
void main(){ vec2 d = vUv-.5; float e = dot(d,d); vec3 c = texture2D(t,vUv).rgb;
  if(rush>.01){ vec2 s = d*e*rush*.05; c = (c+texture2D(t,vUv-s).rgb+texture2D(t,vUv-s*2.).rgb+texture2D(t,vUv-s*3.).rgb)*.25; }
  c += texture2D(b,vUv).rgb*glow; c = c*tone+lift*.02; c *= expo*(1.-vig*smoothstep(.12,.62,e)); c = mix(c, vec3(dot(c,vec3(.4)))*vec3(1.5,.45,.4), hurt*(.25+e)); c = aces(c); c = mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-.055, step(.0031308,c));
  float g = fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor = vec4(c+g*.018,1.); }`,{t:{value:null},b:{value:null},expo:{value:1},glow:{value:.5},time:bt.time,vig:{value:.8},rush:{value:0},hurt:{value:0},lift:{value:new ct(0,0,0)},tone:{value:new ct(1,1,1)},px:{value:new me}}),mo,Kn,ra=[],go=[],vo=1,_o=1,Ei={ratio:Math.min(devicePixelRatio||1,Ra?1.6:1.75),max:Math.min(devicePixelRatio||1,Ra?1.6:1.75),wet:!0};function xo(){let e=innerWidth,t=innerHeight;Li.setPixelRatio(Ei.ratio),Li.setSize(e,t,!1),vo=Math.round(e*Ei.ratio),_o=Math.round(t*Ei.ratio),[mo,Kn,...ra,...go].forEach(r=>r?.dispose()),mo=qn(vo,_o,{depthBuffer:!0,stencilBuffer:!0,samples:4});let i=Ra?.38:.5;Kn=qn(vo*i,_o*i,{depthBuffer:!0,generateMipmaps:!0,minFilter:Kr}),ra=[],go=[];for(let r=0,a=vo/2,s=_o/2;r<6&&Math.min(a,s)>6;r++,a/=2,s/=2)ra.push(qn(a,s)),go.push(qn(a,s));bt.res.value.set(vo,_o),zt.aspect=e/t,zt.updateProjectionMatrix()}var Dc=(e,t)=>{Lc.material=e,Li.setRenderTarget(t),Li.render(of,CM)},vs=new Set,_s=new Set;function Uc(){if(vs.size&&(!Ei.wet||bt.roomP.value.w))bt.refl.value=null;else if(vs.size){br.scale.y=-1,bt.mir.value=-1,bt.refl.value=null;let i=[...vs,..._s].filter(r=>r.visible);i.forEach(r=>r.visible=!1),Li.setRenderTarget(Kn),Li.render(Wn,zt),i.forEach(r=>r.visible=!0),br.scale.y=1,bt.mir.value=1,bt.refl.value=Kn.texture}Li.setRenderTarget(mo),Li.render(Wn,zt);let e=mo;ra.forEach((i,r)=>{Yn.uniforms.t.value=e.texture,Yn.uniforms.px.value.set(1/e.width,1/e.height),Yn.uniforms.first.value=r?0:1,Dc(Yn,i),e=i});let t=ra[ra.length-1];for(let i=ra.length-2;i>=0;i--)Zn.uniforms.t.value=t.texture,Zn.uniforms.b.value=ra[i].texture,Zn.uniforms.px.value.set(1/t.width,1/t.height),Dc(Zn,go[i]),t=go[i];Ni.uniforms.t.value=mo.texture,Ni.uniforms.b.value=t.texture,Dc(Ni,null)}var Zt=[0,69,186,255],Wt=[0,117,186],Ca=48,wt=10.5,yo=6.8,Pa=10,nf=2.6,Qe={x0:Zt[1],x1:Zt[2],z0:Wt[1],z1:Wt[2]},aa=(e,t,i=0)=>e>Qe.x0+i&&e<Qe.x1-i&&t>Qe.z0+i&&t<Qe.z1-i,Xt=[],$n=(e,t)=>e*Wt.length+t,Ut=[];for(let e=0;e<Zt.length;e++)for(let t=0;t<Wt.length;t++)Ut.push({x:Zt[e],z:Wt[t],i:e,j:t,out:[]});for(let e=0;e<Wt.length;e++)for(let t=0;t+1<Zt.length;t++)Xt.push({ax:"x",c:Wt[e],a0:Zt[t],a1:Zt[t+1],n0:$n(t,e),n1:$n(t+1,e),i:t,j:e});for(let e=0;e<Zt.length;e++)for(let t=0;t+1<Wt.length;t++)Xt.push({ax:"z",c:Zt[e],a0:Wt[t],a1:Wt[t+1],n0:$n(e,t),n1:$n(e,t+1),i:e,j:t});Xt.forEach((e,t)=>{e.k=t,e.len=e.a1-e.a0,Ut[e.n0].out.push({to:e.n1,seg:e,dir:1}),Ut[e.n1].out.push({to:e.n0,seg:e,dir:-1})});var LM=e=>e.ax==="x"?e.a0===Qe.x0&&(e.c===Qe.z0?1:e.c===Qe.z1?-1:0)||0:e.a0===Qe.z0&&(e.c===Qe.x0?1:e.c===Qe.x1?-1:0)||0,ri=(e,t,i=0)=>e.ax==="x"?{x:t,z:e.c+i}:{x:e.c+i,z:t},Mo=[],NM=0;for(let e of Xt){let t=Math.round((e.len-2*wt)/Ca),i=LM(e);for(let r=0;r<t;r++){let a=e.a0+wt+r*Ca;Mo.push({seg:e,kind:(NM++*2+e.i+e.j)%3,open:i,...e.ax==="x"?{x:a,z:e.c,r:-Math.PI/2}:{x:e.c,z:a+Ca,r:0}})}}var Jn=3,So=[];Ut.forEach((e,t)=>{let i=[];e.j===0&&i.push(["x",-1]),e.j===Wt.length-1&&i.push(["x",1]),e.i===0&&i.push(["z",-1]),e.i===Zt.length-1&&i.push(["z",1]);for(let[r,a]of i)So.push({node:t,ax:r,side:a,kind:(t+(r==="x"?1:0))%3,...r==="x"?{x:e.x-Ca/2,z:e.z+a*Jn,r:-Math.PI/2}:{x:e.x+a*Jn,z:e.z+Ca/2,r:0}})});var bo=(e,t,i)=>e.r?{x:e.x-i,z:e.z+t}:{x:e.x+t,z:e.z+i},lf=e=>Math.abs(e)<3.3?e*(3.3+nf)/3.3:e+Math.sign(e)*nf,xs=[];for(let e of Mo)for(let t of[-8,-24,-40])for(let i of[-1,1])xs.push({...bo(e,i*6,t),y:5.7});for(let e of So)xs.push({...bo(e,e.side*6,-24),y:5.7});var hf=Ut.map(e=>({x:e.x,z:e.z,y:7.1}));for(let e of hf)xs.push({...e},{x:e.x+.5,z:e.z+.5,y:7.1,twin:1});var Qn=[];for(let e of[.26,.5,.74])for(let t of[Qe.z0+22,Qe.z1-22])Qn.push({x:Qe.x0+(Qe.x1-Qe.x0)*e,z:t});for(let e of Qn)for(let t of[-1,1])xs.push({x:e.x+t*1.1,z:e.z,y:7.3});function DM(){let e=Zt[0]-32,t=Wt[0]-32,i=Math.ceil((Zt.at(-1)+32-e)/4),r=Math.ceil((Wt.at(-1)+32-t)/4),a=new Float32Array(i*4*r*4);for(let s=0;s<r;s++)for(let o=0;o<i;o++){let n=e+o*4+2,l=t+s*4+2;xs.map(h=>[(h.x-n)**2+(h.z-l)**2,h]).sort((h,c)=>h[0]-c[0]).slice(0,4).forEach(([,h],c)=>a.set([h.x,h.y,h.z,1],(s*i*4+o*4+c)*4))}return{d:a,w:i*4,h:r,ox:e,oz:t}}var el=5,UM=3.2,cf=1.15,tl=(Qe.x0+Qe.x1)/2,il=(Qe.z0+Qe.z1)/2,rl=[{x:tl-12,z:il,r:-Math.PI/2},{x:tl+14,z:il,r:Math.PI/2},{x:tl-30,z:il+4,r:0},{x:tl+31,z:il-3,r:Math.PI}];rl.forEach(e=>{e.fx=-Math.sin(e.r),e.fz=-Math.cos(e.r)});function sa(e,t){if(aa(e,t,8))for(let r of rl){let a=e-r.x,s=t-r.z,o=a*r.fx+s*r.fz,n=a*-r.fz+s*r.fx;if(Math.abs(o)<=el/2&&Math.abs(n)<=UM/2+.25){let l=(o+el/2)/el;return{y:cf*l**1.35+.03,ramp:r,slope:cf*1.35*l**.35/el}}}let i=(r,a)=>Math.min(...a.map(s=>Math.abs(r-s)));return{y:i(e,Zt)<yo||i(t,Wt)<yo?0:.15,ramp:null,slope:0}}var La=[],Na=[];function IM(e){for(let i=0;i+1<Zt.length;i++)for(let r=0;r+1<Wt.length;r++)(Zt[i]!==Qe.x0||Wt[r]!==Qe.z0)&&La.push([Zt[i]+Pa,Zt[i+1]-Pa,Wt[r]+Pa,Wt[r+1]-Pa]);for(let i of Xt){let r=i.ax==="x"?i.c===Wt[0]?-1:i.c===Wt.at(-1)?1:0:i.c===Zt[0]?-1:i.c===Zt.at(-1)?1:0;if(!r)continue;let a=i.c+r*Pa,s=i.c+r*24,o=[Math.min(a,s),Math.max(a,s)],n=[i.a0+wt,i.a1-wt];La.push(i.ax==="x"?[...n,...o]:[...o,...n])}for(let i of So){let r=Ut[i.node],a=i.ax==="x"?r.z:r.x,s=a+i.side*(Pa+Jn),o=a+i.side*26,n=[Math.min(s,o),Math.max(s,o)],l=i.ax==="x"?r.x:r.z,h=[l-14,l+14];La.push(i.ax==="x"?[...h,...n]:[...n,...h])}let t=(i,r,a)=>{for(let[s,o,n,l]of r){if(!a(s,o))continue;let h=bo(i,lf(s),o),c=i.r?[l,n]:[n,l];Na.push([h.x-c[0],h.x+c[0],h.z-c[1],h.z+c[1]])}};for(let i of Mo)t(i,e["street"+i.kind],r=>!i.open||Math.sign(r)!==i.open||Math.abs(r)<5.5);for(let i of So)t(i,e["street"+i.kind],(r,a)=>Math.sign(r)===i.side&&Math.abs(a+24)<10);for(let i of Qn)Na.push([i.x-.22,i.x+.22,i.z-.22,i.z+.22])}function uf(e,t){let i=null,r=1e9;for(let a of Xt){let s=a.ax==="x"?e:t,o=a.ax==="x"?t:e,n=Math.hypot(o-a.c,Math.max(0,a.a0-s,s-a.a1));n<r&&(r=n,i=a)}return i}function al(e,t){let i=uf(e.x,e.z),r=uf(t.x,t.z);if(i===r||aa(e.x,e.z,8)&&aa(t.x,t.z,-8))return[];let a=Ut.map(()=>1e9),s=[],o=[0,1].map(c=>c?i.n1:i.n0);for(let c of o)a[c]=Math.hypot(Ut[c].x-e.x,Ut[c].z-e.z);let n=new Set(Ut.keys());for(;n.size;){let c=-1;for(let u of n)(c<0||a[u]<a[c])&&(c=u);n.delete(c);for(let u of Ut[c].out){let d=a[c]+u.seg.len;d<a[u.to]&&(a[u.to]=d,s[u.to]=c)}}let l=[r.n0,r.n1].sort((c,u)=>a[c]+Math.hypot(Ut[c].x-t.x,Ut[c].z-t.z)-a[u]-Math.hypot(Ut[u].x-t.x,Ut[u].z-t.z))[0],h=[];for(let c=l;c!==void 0;c=s[c])h.unshift(Ut[c]);return h.length>0&&Math.hypot(h[0].x-e.x,h[0].z-e.z)<9&&h.shift(),h}var OM=[[[-1,-3.25,"cafe"],[-1,-9.75,"books"],[-1,-18,"bank"],[-1,-26.25,"market"],[-1,-32.75,"phones"],[-1,-42,"arcade"],[1,-2.75,"bakery"],[1,-8.25,"clothes"],[1,-39,"books"]],[[-1,-5.5,"clothes"],[-1,-20.75,"bakery"],[-1,-27,"phones"],[-1,-33,"books"],[1,-3.25,"market"],[1,-9.75,"cafe"],[1,-18.5,"arcade"],[1,-27.5,"bakery"],[1,-34.5,"clothes"],[1,-43,"bank"]],[[-1,-10.5,"clothes"],[-1,-19,"market"],[-1,-27.25,"cafe"],[-1,-33.75,"books"],[-1,-42.5,"arcade"],[1,-6,"bank"],[1,-15,"bakery"],[1,-39,"books"],[1,-45,"market"]]],Ic=Mo.flatMap(e=>OM[e.kind].filter(t=>t[0]!==e.open).map(([t,i,r])=>{let a=bo(e,t*9.15,i),s=bo(e,t*6,i);return{...a,kind:r,h:Math.atan2(-(s.x-a.x),-(s.z-a.z))}})),Oc=(e,t,i,r,a=.5)=>{for(let s=0;s<40;s++){let o=t+(s%2?1:-1)*Math.ceil(s/2)*.8,n=ri(e,o,i),l=e.ax==="x"?r:a,h=e.ax==="x"?a:r;if(!(o<e.a0+wt+r||o>e.a1-wt-r)&&!Na.some(c=>n.x+l>c[0]&&n.x-l<c[1]&&n.z+h>c[2]&&n.z-h<c[3])&&!Ic.some(c=>Math.hypot(c.x-n.x,c.z-n.z)<r+.8))return{...n,a:o}}return{...ri(e,t,i),a:t}},zc={road:{c:"road_c",n:"road_n",m:"road_m",wet:1,b:.8,mend:1},pave:{c:"pave_c",n:"pave_n",m:"road_m",wet:.8},paint:{wet:.8,m:"road_m",up:1},brick:{c:"brick_c",n:"brick_n",b:1.2},brickw:{c:"brickw_c",n:"brickw_n",b:1.1},conc:{c:"conc_c",n:"conc_n"},plast:{c:"plast_c",n:"plast_n",b:1.4},metal:{r:.32,g:1.2},fab:{r:.8,two:1,g:1.15},leaf:{r:.5,two:1,g:1.6},glow:{em:1,g:5,two:1},win:{c:"win_c",em:1,g:.95},shop:{c:"shop_c",em:1,g:1.35},sign:{c:"sign_c",em:1,g:2.6}},sr=(e,t=0,i=br)=>(e.renderOrder=t,i.add(e),e),Fc="varying vec2 vUv; varying vec3 vP; uniform float mir; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vP.y *= mir; gl_Position = projectionMatrix*viewMatrix*w; }",Da=(e,t,i={})=>new _i({vertexShader:e,fragmentShader:Pc+t,transparent:!0,depthWrite:!1,blending:Bl,...i,uniforms:{...bt,...i.uniforms||{}}}),or=class{constructor(e){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.tile=e}poly(e,t,i=[1,1,1],r){let a=this.p.length/3;for(let c of e){this.p.push(...c),this.n.push(...t),this.c.push(...i.map(d=>d/1.6));let u=this.tile;this.u.push(...r?r(c):Math.abs(t[1])>.5?[c[0]/u,c[2]/u]:[(c[0]*Math.abs(t[2])+c[2]*Math.abs(t[0]))/u,c[1]/u])}let s=e[0],o=e[1],n=e[2],l=[(o[1]-s[1])*(n[2]-s[2])-(o[2]-s[2])*(n[1]-s[1]),(o[2]-s[2])*(n[0]-s[0])-(o[0]-s[0])*(n[2]-s[2]),(o[0]-s[0])*(n[1]-s[1])-(o[1]-s[1])*(n[0]-s[0])],h=l[0]*t[0]+l[1]*t[1]+l[2]*t[2]>0;for(let c=1;c+1<e.length;c++)h?this.i.push(a,a+c,a+c+1):this.i.push(a,a+c+1,a+c)}flat(e,t,i,r,a,s){this.poly([[e,a,i],[t,a,i],[t,a,r],[e,a,r]],[0,1,0],s)}box(e,t,i,r,a,s,o){this.poly([[e,i,s],[t,i,s],[t,r,s],[e,r,s]],[0,0,1],o),this.poly([[e,i,a],[t,i,a],[t,r,a],[e,r,a]],[0,0,-1],o),this.poly([[e,i,a],[e,i,s],[e,r,s],[e,r,a]],[-1,0,0],o),this.poly([[t,i,a],[t,i,s],[t,r,s],[t,r,a]],[1,0,0],o),this.flat(e,t,a,s,r,o)}mesh(e){let t=new Pi,i=(a,s,o)=>t.setAttribute(a,new li(new Float32Array(s),o));i("position",this.p,3),i("normal",this.n,3),i("uv",this.u,2),i("uvl",new Array(this.p.length/3*2).fill(0),2),i("tint",this.c,3),t.setIndex(this.i),t.computeBoundingSphere();let r=new Je(t,af({lo:[0,0],sz:[1,1]},{...zc[e],lit:1},null));return zc[e].wet&&vs.add(r),r}},df=[1.15,.72,.1],Eo=[1.05,1.03,.98],To=[];function zM(e){let t=DM(),i=new nc(t.d,t.w,t.h,$i,zi);i.minFilter=i.magFilter=It,i.needsUpdate=!0,bt.lampT.value=i,bt.lampO.value.set(t.ox,t.oz);let r=["street0","street1","street2"].map((h,c)=>sf(e[c],Fr[h+"_lm"],zc,12).map(u=>{let d=u.geo.attributes.position.array,g=Float32Array.from(d),_=u.geo.index.array;for(let w=0;w<d.length;w+=3)d[w]=lf(d[w]);u.geo.computeBoundingSphere();let p={},f=(w,y)=>p[w]||(p[w]=(()=>{let A=[];for(let v=0;v<_.length;v+=3){let E=[_[v],_[v+1],_[v+2]];y(E.map(P=>g[P*3]),E.map(P=>g[P*3+1]),E.map(P=>g[P*3+2]))&&A.push(...E)}if(!A.length)return null;let M=new Pi;for(let v in u.geo.attributes)M.setAttribute(v,u.geo.attributes[v]);return M.setIndex(new li(new Uint32Array(A),1)),M.boundingSphere=u.geo.boundingSphere,M})());if(u.name==="road"){let w=u.mat.uniforms.uvx.value;w.x=-yo/6,w.z=yo/3}let m=["road","pave"].includes(u.name),T=w=>u.name!=="paint"||Math.max(...w.map(Math.abs))>3.5&&Math.min(...w.map(Math.abs))>3.4;return u.get={whole:()=>u.name==="paint"?f("whole",T):u.geo,open:w=>f("open"+w,(y,A)=>{if(!T(y))return!1;if(m)return!0;let M=Math.max(...y.map(v=>v*w));return M<=0?!0:Math.min(...y.map(v=>v*w))<0&&Math.max(...A)>3?!1:u.name!=="leaf"&&u.name!=="glow"?M<5.4||M<7.15&&Math.max(...A)<.3:M<5.6}),close:w=>f("close"+w,(y,A,M)=>{if(u.name==="road"||u.name==="paint")return!1;let v=Math.min(...y.map(P=>P*w)),E=Math.max(...y.map(P=>P*w));return E<4.1&&!(E>3&&Math.max(...A)>5.2&&Math.max(...A)<5.95)||v<2.9?!1:u.name==="pave"?!0:v>=7.15||Math.min(...M)>-34.4&&Math.max(...M)<-13.6})},u})),a=(h,c,u,d)=>{let g=new Vt;g.position.set(h.x,0,h.z),g.rotation.y=h.r;for(let _ of r[h.kind]){let p=_.get[c](u);if(!p)continue;let f=new Je(p,_.mat);g.add(f),_.wet&&vs.add(f)}sr(g),To.push({g,...d})};for(let h of Mo)a(h,h.open?"open":"whole",h.open,{seg:h.seg,a:h.seg.ax==="x"?h.x+Ca/2:h.z-Ca/2});for(let h of So)a(h,"close",h.side,{node:h.node});let s={road:new or(6),pave:new or(12),conc:new or(4),paint:new or(1)},o=yo,n=wt,l=Ut.map(()=>null);Ut.forEach((h,c)=>{let u={road:new or(6),pave:new or(12),conc:new or(4),paint:new or(1)},{x:d,z:g}=h,_={e:h.i<Zt.length-1,w:h.i>0,s:h.j<Wt.length-1,n:h.j>0};u.road.flat(d-n,d+n,g-n,g+n,0,[1,1,1]);for(let f of[-1,1])for(let m of[-1,1]){let T=n-o-.1,w=o+T,y=[[n,o],[w,o]],A=[];for(let D=0;D<=8;D++){let U=Math.PI/2*D/8;A.push([w-Math.sin(U)*T,w-Math.cos(U)*T])}y.push(...A.slice(1),[o,n],[n,n]);let M=([D,U],N)=>[d+D*f,N,g+U*m];for(let D=1;D+1<y.length;D++)u.pave.poly([M([n,n],.15),M(y[D-1+0],.15),M(y[D],.15)],[0,1,0]);u.pave.poly([M([n,n],.15),M(y.at(-3),.15),M(y.at(-2),.15)],[0,1,0]);let v=y.slice(0,-1);for(let D=0;D+1<v.length;D++){let U=v[D],N=v[D+1],I=N[0]-U[0],V=N[1]-U[1],$=Math.hypot(I,V)||1,G=V/$,K=-I/$;u.conc.poly([M(U,0),M(N,0),M(N,.16),M(U,.16)],[G*f*(G*-1+K*-1>0?1:-1),0,K*m*(G*-1+K*-1>0?1:-1)]);let q=.28,j=[U[0]+Math.max(0,(n-U[0])/(n-o))*q,U[1]+Math.max(0,(n-U[1])/(n-o))*q],fe=[N[0]+Math.max(0,(n-N[0])/(n-o))*q,N[1]+Math.max(0,(n-N[1])/(n-o))*q];u.conc.poly([M(U,.162),M(N,.162),M(fe,.162),M(j,.162)],[0,1,0])}let E=d+f*10.3,P=g+m*10.3,z=19+((c*7+f+m*2)%3+3)%3*1.4;if(!aa(E,P)){u.conc.box(E-.42,E+.42,0,z,P-.42,P+.42,[.62,.58,.6]);for(let D of[3.5,4.6,8.6,12.6,z])u.conc.box(E-.52,E+.52,D-.12,D+.12,P-.52,P+.52,[.7,.66,.66]);u.conc.box(E-.55,E+.55,0,.9,P-.55,P+.55,[.45,.43,.46])}}for(let[f,m,T]of[["e",1,0],["w",-1,0],["s",0,1],["n",0,-1]]){if(!_[f]){let w=o,y=Pa+Jn-.2,A=m?[d+(m>0?w:-y),d+(m>0?y:-w),g-o-.2,g+o+.2]:[d-o-.2,d+o+.2,g+(T>0?w:-y),g+(T>0?y:-w)];u.pave.flat(...A,.149);let M=m?d+m*o:g+T*o;m?u.conc.box(Math.min(M,M+m*.28),Math.max(M,M+m*.28),0,.16,g-n,g+n):u.conc.box(d-n,d+n,0,.16,Math.min(M,M+T*.28),Math.max(M,M+T*.28));continue}for(let w=-5;w<=5;w++){let y=w*1.16,A=7.5,M=9.9;m?u.paint.flat(Math.min(d+m*A,d+m*M),Math.max(d+m*A,d+m*M),g+y-.3,g+y+.3,.012,Eo):u.paint.flat(d+y-.3,d+y+.3,Math.min(g+T*A,g+T*M),Math.max(g+T*A,g+T*M),.012,Eo)}}let p=new Vt;for(let f in u)u[f].i.length&&p.add(u[f].mesh(f));sr(p),l[c]=p,To.push({g:p,node:c})});for(let h of Xt){let c=new or(1),u=h.a0+wt+.6,d=h.a1-wt-.6,g=(p,f,m,T,w)=>h.ax==="x"?c.flat(p,f,h.c+m-T,h.c+m+T,.012,w):c.flat(h.c+m-T,h.c+m+T,p,f,.012,w);for(let p of[-.16,.16])g(u,d,p,.065,df);for(let p of[-1,1]){let f=p>0?d-.45:u;h.ax==="x"?c.flat(f,f+.45,h.c-p*6.4,h.c-p*.5,.012,Eo):c.flat(h.c+p*.5,h.c+p*6.4,f,f+.45,.012,Eo)}let _=c.mesh("paint");sr(_),To.push({g:_,seg:h,a:(h.a0+h.a1)/2,line:1})}{let h=new Vt,c=new or(5),u=new or(1),d=Qe,g=10.2,_=12,p=6;for(let y=0;y<_;y++)for(let A=0;A<p;A++){let M=d.x0+g+(d.x1-d.x0-2*g)*y/_,v=d.x0+g+(d.x1-d.x0-2*g)*(y+1)/_,E=d.z0+g+(d.z1-d.z0-2*g)*A/p,P=d.z0+g+(d.z1-d.z0-2*g)*(A+1)/p,z=.55+(y*37+A*91)%17/17*.18;c.flat(M+.03,v-.03,E+.03,P-.03,.15,[z,z,z*1.03])}c.flat(d.x0+g,d.x1-g,d.z0+g,d.z1-g,.142,[.12,.12,.13]);let f=(d.x0+d.x1)/2,m=(d.z0+d.z1)/2,T=(y,A,M,v)=>{for(let E=0;E<56;E++)if(E%2===0){let P=(U,N)=>[f+Math.cos(U)*(y+N),.165,m+Math.sin(U)*(A+N)],z=E/56*6.2832,D=(E+1)/56*6.2832;u.poly([P(z,-M),P(D,-M),P(D,M),P(z,M)],[0,1,0],v)}};T(41,18,.12,Eo),T(30,9.5,.12,df);let w=c.mesh("conc");w.material.defines.WET=1,w.material.uniforms.mmap.value=Fr.road_m,w.material.uniforms.wetK.value=.75,vs.add(w),h.add(w,u.mesh("paint")),sr(h),To.push({g:h,yard:1})}kM(),BM(),GM()}function FM(e,t,i=200){if(e<400)for(let n of Xt){let l=n.ax==="x"?t:e,h=n.ax==="x"?e:t;if(h>n.a0-8&&h<n.a1+8&&Math.abs(l-n.c)>10.6&&Math.abs(l-n.c)<13){n.ax==="x"?t=n.c+Math.sign(l-n.c)*10.6:e=n.c+Math.sign(l-n.c)*10.6;break}}let r=new Set,a=new Set,s=aa(e,t,-8.5);for(let n of Xt)Math.abs((n.ax==="x"?t:e)-n.c)<10.7&&r.add(n);let o=[...r];for(let n of o)for(let l of[n.n0,n.n1])a.add(l);if(s)for(let n of Xt){let l=Qe;(n.ax==="x"?n.a0===l.x0&&(n.c===l.z0||n.c===l.z1):n.a0===l.z0&&(n.c===l.x0||n.c===l.x1))&&(r.add(n),a.add(n.n0),a.add(n.n1))}for(let n of a)for(let l of Ut[n].out)r.add(l.seg);for(let n of To){let l=!0;if(n.yard)l=[...r].some(h=>h.ax==="x"?h.a0===Qe.x0&&h.c>=Qe.z0:h.a0===Qe.z0&&(h.c===Qe.x0||h.c===Qe.x1));else if(n.seg){if(l=r.has(n.seg),l&&!o.includes(n.seg)&&!s){let h=n.seg.ax==="x"?{x:n.a,z:n.seg.c}:{x:n.seg.c,z:n.a};l=Math.hypot(h.x-e,h.z-t)<130}}else{let h=Ut[n.node];l=a.has(n.node)||Math.abs(h.x-e)<11||Math.abs(h.z-t)<11,l&&(l=Math.hypot(h.x-e,h.z-t)<i)}n.g.visible=l}}var ys,wo,kc;function kM(){ys=sr(new Je(new Bd(260,260,170,64,1,!0),new _i({side:Mi,uniforms:bt,depthWrite:!1,vertexShader:Fc,fragmentShader:Pc+`varying vec2 vUv; varying vec3 vP; uniform float time; uniform vec3 fogC;
    float tower(vec2 p, float w, float s, out vec2 cell){ float i = floor(p.x/w), h = h1(vec2(i,s)), g = step(.12,h1(vec2(i,s+3.))); cell = vec2(p.x-i*w,p.y); float hh = (18.+h*h*62.)*g; float st = step(.55,h1(vec2(i,s+9.))); hh -= st*step(w*.28,abs(cell.x-w*.5))*hh*.22; return hh; }
    void main(){ vec2 p = vec2(vUv.x*1540.,vP.y); vec3 c = mix(fogC*2.6,vec3(.010,.011,.030),smoothstep(0.,95.,p.y)); float cl = fbm(p*vec2(.018,.035)+vec2(time*.006,0.)); c += vec3(.075,.030,.085)*smoothstep(.35,.8,cl)*smoothstep(110.,12.,p.y);
      for(int k=0;k<3;k++){ float f = float(k), w = 17.-f*3.; vec2 q; float hh = tower(p+vec2(f*37.,0.),w,f*5.+1.,q)*(1.25-f*.22); float in_ = step(p.y,hh)*step(.6,q.x)*step(q.x,w-.6); vec3 b = mix(vec3(.030,.026,.062),vec3(.010,.010,.022),f*.5);
        vec2 g = vec2(1.5,2.2), id = floor(p/g)+f*31., u = fract(p/g); float on = step(.62,h1(id))*step(.22,u.x)*step(u.x,.80)*step(.25,u.y)*step(u.y,.75)*step(p.y,hh-2.5); vec3 wc = mix(vec3(1.,.66,.34),vec3(.55,.72,1.),step(.72,h1(id+5.))); b += wc*on*(.10+.42*h1(id+2.))*(.45+f*.35);
        c = mix(c,b,in_); float rd = length(vec2(q.x-w*.5,p.y-hh-1.2)); c += vec3(1.,.08,.06)*smoothstep(.9,.1,rd)*step(24.,hh)*(.6+.6*sin(time*2.+h1(vec2(floor((p.x+f*37.)/w),f))*20.)); }
      gl_FragColor = vec4(c,1.); }`})),-10),ys.position.y=60,ys.frustumCulled=!1}var sl=(e,t)=>{let i=new pv,r=new Aa(1,1);i.index=r.index,i.setAttribute("position",r.attributes.position),i.setAttribute("uv",r.attributes.uv);for(let[a,s]of t)i.setAttribute(a,new lc(new Float32Array(e*s),s).setUsage(td));return i.instanceCount=e,i.boundingSphere=new as(new B,1e5),i};function BM(){let e=Ra?900:1700,t=sl(e,[["seed",4]]),i=t.attributes.seed.array;for(let r=0;r<i.length;r++)i[r]=Math.random();wo=sr(new Je(t,Da(`attribute vec4 seed; varying vec2 vUv; varying float vA; uniform float time, mir; uniform vec3 drift; void main(){ vUv = uv; vec3 b = vec3(26.,12.,26.); vec3 o = vec3(seed.x*b.x, fract(seed.y-time*(1.15+seed.w*.35)), seed.z*b.z); vec3 c = cameraPosition;
      vec3 p = vec3(c.x-13.+mod(o.x-c.x,b.x), o.y*b.y, c.z-13.+mod(o.z-c.z,b.z)); vec3 dir = normalize(vec3(.05,1.,0.)-drift*.022); float L = .34+seed.w*.38; vec3 side = normalize(cross(dir,cameraPosition-p)); p += dir*position.y*L+side*position.x*.011; vA = smoothstep(1.2,3.5,distance(cameraPosition,p))*(.5+.5*seed.w); p.y *= mir; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,"varying vec2 vUv; varying float vA; void main(){ float a = smoothstep(.5,0.,abs(vUv.x-.5))*smoothstep(0.,.3,vUv.y)*smoothstep(1.,.6,vUv.y); gl_FragColor = vec4(vec3(.62,.66,.86)*a*vA*.24,1.); }",{uniforms:{drift:{value:new B}}})),6),wo.frustumCulled=!1,_s.add(wo)}var pf="attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*modelMatrix*vec4(at.xyz,1.); v.z += .3; v.xy += position.xy*at.w; gl_Position = projectionMatrix*v; }",ff="varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); gl_FragColor = vec4(vC.rgb*vC.a*(pow(max(1.-d,0.),3.)*.5+pow(max(1.-d,0.),14.)*1.4),1.); }";function GM(){let e=xs.filter(i=>!i.twin),t=sl(e.length,[["at",4],["co",4]]);e.forEach((i,r)=>{t.attributes.at.array.set([i.x,i.y+.02,i.z,2.5],r*4),t.attributes.co.array.set([1,.68,.38,1],r*4)}),kc=sr(new Je(t,Da(pf,ff)),5),kc.frustumCulled=!1}function VM(e){let t=sl(e,[["at",4],["co",4]]),i=sr(new Je(t,Da(pf,ff)),6);i.frustumCulled=!1;let r=0;return{begin(){r=0},put(a,s,o,n,l,h,c,u=1){r<e&&(t.attributes.at.array.set([a,s,o,n],r*4),t.attributes.co.array.set([l,h,c,u],r++*4))},end(){t.instanceCount=r,t.attributes.at.needsUpdate=t.attributes.co.needsUpdate=!0}}}function HM(e=420){let t=sl(e,[["at",4],["co",4]]),i=t.attributes.at.array,r=t.attributes.co.array,a=sr(new Je(t,Da("attribute vec4 at, co; varying vec2 vUv; varying vec4 vC; uniform float mir; void main(){ vUv = uv*2.-1.; vC = co; vec4 v = viewMatrix*modelMatrix*vec4(at.xyz,1.); v.xy += position.xy*at.w*smoothstep(-1.2,-2.6,v.z); gl_Position = projectionMatrix*v; }","varying vec2 vUv; varying vec4 vC; void main(){ float d = length(vUv); float s = vC.a>1.5 ? smoothstep(1.,.8,max(abs(vUv.x),abs(vUv.y)*1.6))*(vC.a-2.) : (pow(max(1.-d,0.),2.)+pow(max(1.-abs(vUv.x)*7.,0.),2.)*max(1.-abs(vUv.y),0.)*.6+pow(max(1.-abs(vUv.y)*7.,0.),2.)*max(1.-abs(vUv.x),0.)*.6)*vC.a; gl_FragColor = vec4(vC.rgb*s,1.); }")),7);a.frustumCulled=!1;let s=Array.from({length:e},()=>({t:0})),o=0;return{spark(n,l,h,c,u,d,g,_,p,f={}){let m=s[o=(o+1)%e];Object.assign(m,{x:n,y:l,z:h,vx:c,vy:u,vz:d,size:g,life:_,t:_,c:p,g:f.g??6,sq:f.sq||0,drag:f.drag||0})},step(n){for(let l=0;l<e;l++){let h=s[l];if(h.t<=0){i[l*4+3]=0;continue}h.t-=n,h.vy-=h.g*n;let c=Math.exp(-h.drag*n);h.vx*=c,h.vy*=c,h.vz*=c,h.x+=h.vx*n,h.y=Math.max(.03,h.y+h.vy*n),h.z+=h.vz*n;let u=Math.max(0,h.t/h.life);i.set([h.x,h.y,h.z,h.size*(h.sq?1:.4+.6*u)],l*4),r.set([...h.c,h.sq?2+Math.min(1,u*3):u],l*4)}t.attributes.at.needsUpdate=t.attributes.co.needsUpdate=!0}}}function WM(e=90){let t=new Id(new Aa(1,1).rotateX(-Math.PI/2),new _i({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"varying vec2 vUv; varying float vA; void main(){ vUv = uv*2.-1.; vA = instanceMatrix[1][1]; vec4 p = instanceMatrix*vec4(position,1.); gl_Position = projectionMatrix*viewMatrix*modelMatrix*p; }",fragmentShader:"varying vec2 vUv; varying float vA; void main(){ vec2 q = abs(vUv); float d = length(max(q-.45,0.))/.55; gl_FragColor = vec4(0.,0.,0.,vA*pow(max(1.-d,0.),1.6)); }"}),e);t.frustumCulled=!1,sr(t,1),_s.add(t);let i=0,r=new Nt;return{begin(){i=0},put(a,s,o,n,l,h,c=0){if(i>=e)return;let u=Math.cos(c),d=Math.sin(c);r.set(u*n,0,d*l,a,0,h,0,s,-d*n,0,u*l,o,0,0,0,1),t.setMatrixAt(i++,r)},end(){t.count=i,t.instanceMatrix.needsUpdate=!0}}}var XM=(e,t)=>{let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.fillStyle="rgba(12,8,30,.92)",r.beginPath(),r.roundRect(20,20,216,216,52),r.fill(),r.lineWidth=12,r.strokeStyle=t,r.shadowColor=t,r.shadowBlur=16,r.stroke(),r.shadowBlur=0,r.save(),e(r,t),r.restore();let a=new u0(i);return a.colorSpace=Ri,a.anisotropy=4,a},jM={pizza:e=>{e.translate(128,132),e.rotate(.35),e.fillStyle="#e9a13a",e.beginPath(),e.moveTo(0,72),e.lineTo(-62,-46),e.quadraticCurveTo(0,-84,62,-46),e.fill(),e.fillStyle="#ffd873",e.beginPath(),e.moveTo(0,60),e.lineTo(-48,-34),e.quadraticCurveTo(0,-58,48,-34),e.fill(),e.fillStyle="#d8301f";for(let[t,i,r]of[[-18,-22,13],[20,-14,12],[0,18,11]])e.beginPath(),e.arc(t,i,r,0,7),e.fill()},taxi:e=>{e.fillStyle="#ffd23c",e.beginPath(),e.roundRect(56,118,144,50,14),e.fill(),e.beginPath(),e.moveTo(80,120),e.lineTo(98,82),e.lineTo(158,82),e.lineTo(178,120),e.fill(),e.fillStyle="#171230",e.fillRect(101,91,24,27),e.fillRect(131,91,24,27);for(let t of[90,166])e.beginPath(),e.arc(t,170,17,0,7),e.fill();e.fillStyle="#fff",e.fillRect(110,66,36,14);for(let t=0;t<9;t++)t%2&&(e.fillStyle="#171230",e.fillRect(56+t*16,134,16,10))},race:e=>{e.fillStyle="#fff",e.fillRect(72,62,10,136);for(let t=0;t<5;t++)for(let i=0;i<4;i++)e.fillStyle=(t+i)%2?"#171230":"#fff",e.fillRect(82+t*21,66+i*21,21,21)},bank:e=>{e.fillStyle="#eafff4",e.beginPath(),e.moveTo(128,58),e.lineTo(200,100),e.lineTo(56,100),e.fill();for(let t of[70,102,134,166])e.fillRect(t,108,20,58);e.fillRect(56,172,144,18)},garage:e=>{e.translate(128,128),e.rotate(-.75),e.fillStyle="#efe6ff",e.beginPath(),e.roundRect(-12,-30,24,104,12),e.fill(),e.beginPath(),e.arc(0,-44,34,0,7),e.fill(),e.fillStyle="#171230",e.fillRect(-13,-86,26,44)},mail:e=>{e.fillStyle="#eaf4ff",e.beginPath(),e.roundRect(56,78,144,100,12),e.fill(),e.strokeStyle="#2f86ff",e.lineWidth=10,e.lineJoin="round",e.beginPath(),e.moveTo(62,86),e.lineTo(128,138),e.lineTo(194,86),e.stroke()},pup:e=>{e.fillStyle="#fff",e.beginPath(),e.ellipse(128,154,40,32,0,0,7),e.fill();for(let[t,i,r]of[[78,118,17],[108,88,19],[148,88,19],[178,118,17]])e.beginPath(),e.ellipse(t,i,r,r*1.25,(t-128)*.006,0,7),e.fill()},cafe:e=>{e.fillStyle="#fff",e.beginPath(),e.roundRect(66,104,98,78,[6,6,34,34]),e.fill(),e.strokeStyle="#fff",e.lineWidth=12,e.beginPath(),e.arc(166,132,21,-1.4,1.5),e.stroke(),e.lineWidth=8,e.lineCap="round";for(let t of[92,116,140])e.beginPath(),e.moveTo(t,92),e.quadraticCurveTo(t-11,80,t,70),e.quadraticCurveTo(t+9,62,t,54),e.stroke()},books:e=>{for(let[t,i,r,a]of[[62,156,128,"#ff8a7a"],[72,124,116,"#ffe08a"],[58,92,126,"#9ad8ff"]])e.fillStyle=a,e.beginPath(),e.roundRect(t,i,r,28,6),e.fill(),e.fillStyle="rgba(20,12,40,.55)",e.fillRect(t+16,i,9,28)},market:e=>{e.strokeStyle="#fff",e.fillStyle="#fff",e.lineWidth=11,e.lineJoin=e.lineCap="round",e.beginPath(),e.moveTo(52,76),e.lineTo(76,76),e.lineTo(96,152),e.lineTo(178,152),e.stroke(),e.beginPath(),e.moveTo(84,92),e.lineTo(200,92),e.lineTo(184,138),e.lineTo(96,138),e.fill();for(let t of[108,168])e.beginPath(),e.arc(t,180,13,0,7),e.fill()},arcade:e=>{e.fillStyle="#fff",e.beginPath(),e.roundRect(48,92,160,86,42),e.fill(),e.fillStyle="#7a35e8",e.fillRect(78,128,42,14),e.fillRect(92,114,14,42);for(let[t,i]of[[152,146],[176,122]])e.beginPath(),e.arc(t,i,11,0,7),e.fill()},clothes:e=>{e.fillStyle="#fff",e.beginPath();for(let[t,[i,r]]of[[98,66],[48,96],[66,132],[86,122],[86,190],[170,190],[170,122],[190,132],[208,96],[158,66]].entries())t?e.lineTo(i,r):e.moveTo(i,r);e.quadraticCurveTo(128,96,98,66),e.fill()},bakery:e=>{e.fillStyle="#ffc577",e.beginPath(),e.moveTo(54,164),e.quadraticCurveTo(62,76,128,72),e.quadraticCurveTo(194,76,202,164),e.quadraticCurveTo(172,170,160,138),e.quadraticCurveTo(128,118,96,138),e.quadraticCurveTo(84,170,54,164),e.fill(),e.strokeStyle="#a45a18",e.lineWidth=7;for(let[t,i,r,a]of[[108,78,100,128],[148,78,156,128],[78,104,80,142],[178,104,176,142]])e.beginPath(),e.moveTo(t,i),e.lineTo(r,a),e.stroke()},phones:e=>{e.fillStyle="#fff",e.beginPath(),e.roundRect(88,50,80,156,16),e.fill(),e.fillStyle="#1f7bd8",e.fillRect(97,68,62,108),e.fillStyle="#171230",e.beginPath(),e.arc(128,191,7,0,7),e.fill()},exit:e=>{e.fillStyle="#fff",e.fillRect(62,56,70,144),e.fillStyle="#171230",e.beginPath(),e.arc(118,130,7,0,7),e.fill(),e.fillStyle="#fff",e.fillRect(142,118,34,20),e.beginPath(),e.moveTo(172,96),e.lineTo(208,128),e.lineTo(172,160),e.fill()},talk:e=>{e.fillStyle="#fff",e.beginPath(),e.roundRect(52,66,152,96,30),e.fill(),e.beginPath(),e.moveTo(92,156),e.lineTo(88,198),e.lineTo(134,156),e.fill(),e.fillStyle="#171230";for(let t of[96,128,160])e.beginPath(),e.arc(t,114,10,0,7),e.fill()},drop:e=>{e.fillStyle="#fff",e.beginPath(),e.moveTo(128,66),e.lineTo(196,126),e.lineTo(60,126),e.fill(),e.fillRect(78,124,100,62),e.fillStyle="#d8301f",e.fillRect(114,142,28,44)}};function Gi(e,t,i,r=4,a=5.2,s=1){let o=new Vt,n={value:new B(...t)},l={value:1},h={side:Oi,uniforms:{col:n,pulse:l}},c=new Je(new Bd(r*.8,r*.8,1,36,1,!0),Da(Fc,"varying vec2 vUv; varying vec3 vP; uniform vec3 col; uniform float pulse, time; void main(){ float y = vUv.y, s = .6+.4*sin(vUv.x*75.4+time*1.3); gl_FragColor = vec4(col*pow(1.-y,2.2)*(.30+.22*s)*pulse,1.); }",h));c.scale.y=7*Math.min(1,r/2.6),c.position.y=c.scale.y/2+.05;let u=new Je(new Aa(r*2.3,r*2.3).rotateX(-Math.PI/2),Da(Fc,"varying vec2 vUv; varying vec3 vP; uniform vec3 col; uniform float pulse, time; void main(){ vec2 q = (vUv-.5)*2.3; float d = length(q), a = atan(q.y,q.x); float e = smoothstep(.10,.0,abs(d-.90))*(.65+.35*step(0.,sin(a*8.+time*1.6))); float w = fract(d-time*.45); gl_FragColor = vec4(col*(e*1.3+smoothstep(.8,1.,w)*.35*step(d,.86)+.14*step(d,.9))*pulse,1.); }",h));u.position.y=.19;let d=new Je(new Aa(2.1*s,2.1*s),new _i({transparent:!0,uniforms:{...bt,map:{value:XM(jM[e],i)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; vec4 v = viewMatrix*modelMatrix*vec4(0.,0.,0.,1.); float s = clamp(-v.z*.045,1.,2.6); v.xy += position.xy*s*vec2(1.,1.); gl_Position = projectionMatrix*v; }",fragmentShader:"varying vec2 vUv; uniform sampler2D map; void main(){ vec4 t = texture2D(map,vUv); gl_FragColor = vec4(t.rgb*1.5,t.a); }"}));return d.position.y=a,o.add(u,c,d),d.renderOrder=8,c.renderOrder=u.renderOrder=4,_s.add(u),_s.add(d),o.traverse(g=>g.frustumCulled=!1),sr(o),o.userData.pulse=l,o.userData.face=d,o.userData.y=a,o.visible=!1,o}function mf(e){ys.visible=wo.visible=kc.visible=e}var Vi=e=>((e+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function ol(e={}){return{x:0,z:0,y:0,h:0,vx:0,vz:0,vy:0,vf:0,vl:0,steer:0,air:!1,airT:0,pitch:0,roll:0,spin:0,bob:0,top:17,acc:13,grip:7.5,r:.92,hl:1.02,...e}}function gf(e,t){if(e.room!==t||Math.hypot(e.x-(e.lx??1e9),e.z-(e.lz??1e9))>5){e.room=t,e.lx=e.x,e.lz=e.z,e.list=[];for(let i of t?[t]:[La,Na])for(let r of i)e.x>r[0]-9&&e.x<r[1]+9&&e.z>r[2]-9&&e.z<r[3]+9&&e.list.push(r)}return e.list}function vf(e,t,i,r){let a=-Math.sin(e.h),s=-Math.cos(e.h),o=Math.cos(e.h),n=-Math.sin(e.h),l=e.vx*a+e.vz*s,h=e.vx*o+e.vz*n;e.steer=$t(e.steer,t.steer,1-Math.exp(-(Math.abs(t.steer)>Math.abs(e.steer)?9:13)*i));let c=e.top+(t.boost?e.bike?4.6:8.5:0),u=Math.abs(l);if(e.drift=t.drift&&u>5&&!e.air,e.air)e.h+=e.steer*.6*i;else{t.gas&&(l+=(t.boost?e.bike?13:26:e.acc)*Math.max(-1,1-l/c)*i*(l<0?2.2:1)),t.brake&&(l=l>.3?Math.max(0,l-27*i):Math.max(-6.5,l-9*i)),!t.gas&&!t.brake&&(l*=Math.exp(-.75*i)),l>c&&(l=$t(l,c,1-Math.exp(-2.5*i))),e.drift&&(l*=Math.exp(-.42*i));let y=3.1*Math.min(u/5.5,1)/(1+u*.05)*Math.sign(l||1)*(e.drift?1.42:1);e.h+=e.steer*y*i,e.yaw=e.steer*y;let A=e.drift?1.9:e.grip,M=h;h*=Math.exp(-A*i),l+=Math.sign(l)*(Math.abs(M)-Math.abs(h))*.35}let d=-Math.sin(e.h),g=-Math.cos(e.h),_=Math.cos(e.h),p=-Math.sin(e.h);if(!e.air){let y=e.vx,A=e.vz}e.vf=l,e.vl=h,e.vx=a*l+o*h,e.vz=s*l+n*h;let f=e.x,m=e.z;e.x+=e.vx*i,e.z+=e.vz*i;for(let y of e.main?gf(e):La)for(let A of[1,-1]){let M=e.x+d*e.hl*A,v=e.z+g*e.hl*A,E=it(M,y[0],y[1]),P=it(v,y[2],y[3]),z=M-E,D=v-P,U=Math.hypot(z,D);if(!(U>=e.r)){if(U<1e-4){let N=[M-y[0],y[1]-M,v-y[2],y[3]-v],I=N.indexOf(Math.min(...N));z=I===0?-1:I===1?1:0,D=I===2?-1:I===3?1:0,U=-N[I]}else z/=U,D/=U;e.y>1&&y[1]-y[0]<3&&y[3]-y[2]<4||_f(e,z,D,e.r-U,A,.28,r)}}let T=sa(e.x,e.z);if(!e.air){let y=T.y-e.y;if(T.ramp&&y>.5)e.x=f,e.z=m,_f(e,-T.ramp.fx*-1,-T.ramp.fz*-1,0,1,.4,r);else if(T.ramp){let A=T.slope*(d*T.ramp.fx+g*T.ramp.fz);e.vy=Math.max(0,A*e.vf),e.y=Math.max(T.y,e.y-9*i),e.on=A}else y<-.25?(e.air=!0,e.airT=0,e.on=0):(e.y=$t(e.y,T.y,1-Math.exp(-18*i)),Math.abs(y)>.08&&(e.bob=Math.min(1,Math.abs(e.vf)/14)),e.vy=0,e.on=0)}e.landed=0,e.air&&(e.airT+=i,e.vy-=17*i,e.y+=e.vy*i,e.y<=T.y&&e.vy<0&&(T.y-e.y>.7&&T.ramp?(e.x=f,e.z=m,e.vx*=.3,e.vz*=.3):(e.y=T.y,e.air=!1,e.landed=e.airT,e.bob=1.6,e.vy=0))),e.bob*=Math.exp(-6*i);let w=e.air?it(e.vy*.035,-.18,.3):e.on?Math.atan(e.on):it((t.gas?1-l/c:0)*.045-(t.brake&&l>2?.055:0),-.07,.07);e.pitch=$t(e.pitch,w,1-Math.exp(-(e.on?16:7)*i)),e.roll=$t(e.roll,e.bike?it(e.steer*u*.058,-.5,.5):it(e.steer*u*-.0052-h*.006,-.13,.13),1-Math.exp(-8*i)),e.spin-=l*i/.33}function _f(e,t,i,r,a,s,o){e.x+=t*r,e.z+=i*r;let n=e.vx*t+e.vz*i;if(n<0){e.vx-=t*n*(1+s),e.vz-=i*n*(1+s);let l=-i,h=t,c=e.vx*l+e.vz*h;e.vx-=l*c*.1*Math.min(1,-n/6),e.vz-=h*c*.1*Math.min(1,-n/6);let u=(Math.cos(e.h)*t-Math.sin(e.h)*i)*a;e.h+=-u*Math.min(-n,8)*.012,o?.(-n,t,i)}}var qM=3.9,YM={taxi:{l:2.25,w:.95,v:8.2},van:{l:2.5,w:1.02,v:7.4},bus:{l:4.7,w:1.12,v:6.4}},nl=(e,t,i)=>ri(e,i,(e.ax==="x"?1:-1)*t*qM),xf=(e,t)=>t>0?[e.a0+wt,e.a1-wt]:[e.a1-wt,e.a0+wt];function ZM(e,t){let i=[];return e.map(r=>{let a,s,o,n,l=0;do a=Xt[Math.floor(t()*Xt.length)],s=t()<.5?1:-1,o=a.a0+wt+4+t()*(a.len-2*wt-8),n=nl(a,s,o);while(l++<60&&i.some(u=>Math.hypot(u.x-n.x,u.z-n.z)<20));i.push(n);let h=YM[r],c={kind:r,...h,seg:a,dir:s,a:o,turn:null,x:n.x,z:n.z,h:0,sp:h.v*.7,ox:0,oz:0,ux:0,uz:0,tilt:0,wait:0,stun:0,near:9};return c.h=a.ax==="x"?s>0?-Math.PI/2:Math.PI/2:s>0?Math.PI:0,c})}var yf=(e,t)=>{let i=1-t,{p:r,m:a,q:s}=e;return{x:i*i*r.x+2*t*i*a.x+t*t*s.x,z:i*i*r.z+2*t*i*a.z+t*t*s.z}};function Mf(e,t,i,r){for(let a of e){let s=-Math.sin(a.h),o=-Math.cos(a.h),n=a.v*(a.turn?.72:1),l=!1;for(let g of[...e,...t]){if(g===a||!g)continue;let _=g.x-a.x,p=g.z-a.z;if(Math.abs(_)>22||Math.abs(p)>22)continue;let f=_*s+p*o,m=Math.abs(_*o-p*s),T=f-a.l-(g.l||1.9);if(f>0&&m<(g.idle?1.5:1.9)&&T<6){if(!(Math.cos((g.h||0)-a.h)>-.4||t.includes(g))&&m>1.6)continue;n=Math.min(n,Math.max(0,T-1.6)*1.7),T<2.4&&(l=g)}}l?(a.wait+=i,t[0]===l&&a.wait>1.4&&!a.honk&&(a.honk=1,a.toot=1),a.wait>3.4&&l!==t[0]&&(n=a.v*.55)):(a.wait=Math.max(0,a.wait-i*2),a.wait===0&&(a.honk=0)),a.stun>0&&(a.stun-=i,n=0),a.brake=n<a.sp-.6,a.sp+=it(n-a.sp,-16*i,5*i);let h=a.sp*i,c,u,d;if(a.turn){let g=a.turn;g.u=Math.min(1,g.u+h/g.len);let _=yf(g,g.u),p=yf(g,Math.min(1.02,g.u+.02));c=_.x,u=_.z,d=Math.atan2(-(p.x-_.x),-(p.z-_.z)),g.u>=1&&(a.seg=g.o.seg,a.dir=g.o.dir,a.a=g.b,a.turn=null)}else{a.a+=h*a.dir;let g=xf(a.seg,a.dir)[1];if((g-a.a)*a.dir<=0){let p=a.dir>0?a.seg.n1:a.seg.n0,f=Ut[p].out.filter(M=>M.seg!==a.seg),m=f[Math.floor(r()*f.length)],T=nl(a.seg,a.dir,g),w=xf(m.seg,m.dir)[0],y=nl(m.seg,m.dir,w),A=a.seg.ax===m.seg.ax?{x:(T.x+y.x)/2,z:(T.z+y.z)/2}:a.seg.ax==="x"?{x:y.x,z:T.z}:{x:T.x,z:y.z};a.turn={p:T,q:y,m:A,o:m,b:w,u:0,len:Math.hypot(T.x-A.x,T.z-A.z)*.8+Math.hypot(y.x-A.x,y.z-A.z)*.8+1}}let _=nl(a.seg,a.dir,a.a);c=_.x,u=_.z,d=a.seg.ax==="x"?a.dir>0?-Math.PI/2:Math.PI/2:a.dir>0?Math.PI:0}a.h+=Vi(d-a.h)*(1-Math.exp(-14*i)),a.ux*=Math.exp(-4*i),a.uz*=Math.exp(-4*i),a.ox+=a.ux*i,a.oz+=a.uz*i,a.stun<=0&&(a.ox*=Math.exp(-1.5*i),a.oz*=Math.exp(-1.5*i)),a.x=c+a.ox,a.z=u+a.oz,a.tilt*=Math.exp(-4*i)}}function ll(e,t,i,r){let a=e.r+t.w;if(Math.abs(t.x-e.x)>9||Math.abs(t.z-e.z)>9||e.y>1.5)return;let s=-Math.sin(t.h),o=-Math.cos(t.h),n=t.l>3?4:3,l=-Math.sin(e.h)*e.hl,h=-Math.cos(e.h)*e.hl,c=99;for(let u=0;u<n;u++){let d=(u/(n-1)*2-1)*(t.l-t.w*.9),g=t.x+s*d,_=t.z+o*d;for(let p of[1,-1]){let f=e.x+l*p-g,m=e.z+h*p-_,T=Math.hypot(f,m)||.01;if(c=Math.min(c,T-a),T>=a)continue;let w=f/T,y=m/T,A=e.vx-(t.vx??s*t.sp),M=e.vz-(t.vz??o*t.sp),v=A*w+M*y;if(e.x+=w*(a-T),e.z+=y*(a-T),v<0){let E=t.kind==="bus"?.15:.42;e.vx-=w*v*(1.25-E*.3),e.vz-=y*v*(1.25-E*.3),t.vx!==void 0?(t.vx+=w*v*E*1.5,t.vz+=y*v*E*1.5):(t.ux+=w*v*E,t.uz+=y*v*E,v<-2.5&&(t.stun=1.2,t.toot=1)),t.tilt=it(v*.02,-.12,0)*Math.sign(w*o-y*s||1);let P=(Math.cos(e.h)*w-Math.sin(e.h)*y)*p;e.h-=P*Math.min(-v,8)*.015,r?.(-v,w,y,t)}}}return c}function KM(e,t,i,r,a){e.think=(e.think||0)-i,e.think<=0&&(e.think=.35,e.path=al(e,t));let s=Math.hypot(t.x-e.x,t.z-e.z),o=e.path?.[0];o&&Math.hypot(o.x-e.x,o.z-e.z)<9&&(e.path.shift(),o=e.path[0]);let n=o||{x:t.x+t.vx*.25,z:t.z+t.vz*.25},l=n.x-e.x,h=n.z-e.z;if(o){let d=Math.hypot(l,h)||1;l+=-h/d*2.6,h+=(n.x-e.x)/d*2.6}let c=Vi(Math.atan2(-l,-h)-e.h),u=Math.abs(c)>.7&&e.vf>8;return e.back=Math.max(0,(e.back||0)-i),Math.abs(e.vf)<.8&&s>5?e.stuck=(e.stuck||0)+i:e.stuck=0,e.stuck>.8&&(e.back=.9,e.stuck=0),e.top=r+(s>45?2:s<12?-2.2:0),vf(e,e.back?{gas:0,brake:1,steer:it(-c*2,-1,1)}:{gas:s>4.2&&!u,brake:u,steer:it(c*2.2,-1,1),drift:Math.abs(c)>.6},i,a),s}function Sf(e,t,i,r,a){let s=Math.min(1,Math.hypot(t.x,t.z)),o=e.top*s,n=1-Math.exp(-(e.air?2.5:11)*i),l=s?t.x/Math.hypot(t.x,t.z)*o:0,h=s?t.z/Math.hypot(t.x,t.z)*o:0;e.down>0?(e.down-=i,e.vx*=Math.exp(-3*i),e.vz*=Math.exp(-3*i)):(e.vx=$t(e.vx,l,n),e.vz=$t(e.vz,h,n)),s>.1&&!(e.down>0)&&(e.h+=Vi(Math.atan2(-t.x,-t.z)-e.h)*(1-Math.exp(-13*i))),t.jump&&!e.air&&!(e.down>0)?(e.air=!0,e.airT=0,e.vy=7.2,e.hopped=1):e.hopped=0;let c=e.x,u=e.z;e.x+=e.vx*i,e.z+=e.vz*i;for(let g of gf(e,r)){let _=it(e.x,g[0],g[1]),p=it(e.z,g[2],g[3]),f=e.x-_,m=e.z-p,T=Math.hypot(f,m);if(T>=e.r)continue;if(T<1e-4){let y=[e.x-g[0],g[1]-e.x,e.z-g[2],g[3]-e.z],A=y.indexOf(Math.min(...y));f=A===0?-1:A===1?1:0,m=A===2?-1:A===3?1:0,T=-y[A]}else f/=T,m/=T;e.x+=f*(e.r-T),e.z+=m*(e.r-T);let w=e.vx*f+e.vz*m;w<0&&(e.vx-=f*w,e.vz-=m*w)}let d=r?{y:a}:sa(e.x,e.z);d.y-e.y>.5&&(e.x=c,e.z=u,e.vx=e.vz=0,d=sa(e.x,e.z)),e.landed=0,!e.air&&d.y-e.y<-.3&&(e.air=!0,e.airT=0,e.vy=0),e.air?(e.airT+=i,e.vy-=17*i,e.y+=e.vy*i,e.y<=d.y&&e.vy<0&&(e.y=d.y,e.air=!1,e.landed=e.airT,e.vy=0)):e.y=$t(e.y,d.y,1-Math.exp(-20*i)),e.vf=Math.hypot(e.vx,e.vz),e.vl=0,e.steer=0}var bf={};zm(bf,{GOODS:()=>Vr,MENU:()=>Po,POOL:()=>cr,SHOP:()=>jt,SUITS:()=>Co,WEAR:()=>Af,bubble:()=>zf,buildLife:()=>Nf,cap:()=>dl,card:()=>Xc,closest:()=>gl,cost:()=>Pf,daily:()=>Ml,enter:()=>Df,folk:()=>aS,hitLight:()=>jc,leave:()=>Ss,light:()=>pS,lightStep:()=>Bf,link:()=>Rf,load:()=>pl,near:()=>ml,nearDoors:()=>Wc,open:()=>vl,preload:()=>Lf,price:()=>Vc,roomFor:()=>Hc,roomOffer:()=>Uf,roomPlace:()=>Of,roomStep:()=>If,serve:()=>xl,serveKey:()=>Ff,today:()=>Gf,track:()=>Er});var Di,Oe,hl,Xi,nr,Ao,Br=!0,ai=null,hi=0,cl=0,$M,JM=e=>440*2**((e-69)/12),Pe={get on(){return Br},start(){if(Oe){Oe.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Oe=new e,hl=Oe.createDynamicsCompressor();let t=Oe.createGain();t.gain.value=.8,hl.connect(t).connect(Oe.destination),Xi=Oe.createGain(),Xi.gain.value=Br?.34:0,nr=Oe.createGain(),nr.gain.value=Br?.7:0,Xi.connect(hl),nr.connect(hl),Ao=Oe.createBuffer(1,Oe.sampleRate*2,Oe.sampleRate);let i=Ao.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;$M=setInterval(iS,60)},toggle(){return Br=!Br,Oe&&(Xi.gain.setTargetAtTime(Br?.34:0,Oe.currentTime,.05),nr.gain.setTargetAtTime(Br?.7:0,Oe.currentTime,.05)),Br},sleep(e){Oe&&(e?Oe.suspend():Oe.resume())},play(e){ai=tS[e],cl=0,Oe&&(hi=Oe.currentTime+.1),QM(e)},stop(){ai=null},duck(e){Oe&&Br&&Xi.gain.setTargetAtTime(e?.12:.34,Oe.currentTime,.15)},coin(e){let t=79+[0,2,4,7,9,12,14,16][Math.min(e,7)];lr(t,.09,"square",.1),lr(t+5,.22,"triangle",.22,.055)},jump(){Gr(260,620,.2,"triangle",.28),hr(.12,1800,.07)},hover(){hr(.32,900,.22),Gr(180,330,.3,"sawtooth",.05)},slide(){hr(.45,1300,.24,400)},land(){Gr(130,60,.12,"sine",.5)},lane(){hr(.1,2400,.09)},yip(e=1){Gr(620,980,.07,"triangle",.3*e),setTimeout(()=>Gr(560,900,.08,"triangle",.26*e),130)},step(e){Gr(e?150:170,80,.05,"sine",.11),hr(.035,3800,.035)},bump(e){Gr(150,45,.22,"sine",.3+e*.5),hr(.16+e*.2,900,.2+e*.5,220)},beep(e){lr(e?84:72,e?.5:.16,"square",.12)},bad(){[64,60,55].forEach((e,t)=>lr(e,.3,"sawtooth",.1,t*.14))},cash(){[76,81,88].forEach((e,t)=>lr(e,.28,"triangle",.26,t*.07)),hr(.18,6e3,.12)},motor(e,t,i,r){if(!Oe)return;let a=Oe.currentTime;if(!Di){Di={};let n=Di.g=Oe.createGain(),l=Di.f=Oe.createBiquadFilter();l.type="lowpass",l.Q.value=2,n.gain.value=0,Di.o=[1,1.005,.5].map((p,f)=>{let m=Oe.createOscillator();return m.type=f===2?"square":"sawtooth",m.connect(l),m.start(),[m,p]}),l.connect(n).connect(nr);let h=Oe.createBufferSource(),c=Oe.createBiquadFilter(),u=Di.h=Oe.createGain();h.buffer=Ao,h.loop=!0,c.type="bandpass",c.frequency.value=1500,c.Q.value=3,u.gain.value=0,h.connect(c).connect(u).connect(nr),h.start();let d=Di.s=Oe.createOscillator(),g=Di.sg=Oe.createGain(),_=Oe.createBiquadFilter();d.type="square",_.type="lowpass",_.frequency.value=1400,g.gain.value=0,d.connect(_).connect(g).connect(nr),d.start()}let s=e<1?0:e%6.5/6.5,o=46+Math.min(e,30)*1.5+s*34;for(let[n,l]of Di.o)n.frequency.setTargetAtTime(o*l,a,.05);Di.f.frequency.setTargetAtTime(260+Math.max(0,t)*520+e*22,a,.08),Di.g.gain.setTargetAtTime(t<0?0:.055+t*.045,a,.08),Di.h.gain.setTargetAtTime(i*.3,a,.05),Di.s.frequency.setTargetAtTime(Math.floor(a*2.2)%2?620:830,a,.02),Di.sg.gain.setTargetAtTime(r*.055,a,.1)},crash(){Gr(190,38,.55,"sawtooth",.3),hr(.6,700,.75,160),Gr(90,30,.7,"sine",.8)},save(){[67,71,74,79].forEach((e,t)=>lr(e,.25,"triangle",.24,t*.05)),hr(.25,1e3,.3)},power(){[72,76,79,84,88].forEach((e,t)=>lr(e,.22,"square",.09,t*.055))},win(){[[0,72],[.12,76],[.24,79],[.36,84],[.6,79],[.72,84],[.84,88]].forEach(([e,t])=>{lr(t,.5,"triangle",.3,e),lr(t-12,.5,"sawtooth",.05,e)})},horn(){[55,59].forEach(e=>lr(e,.35,"sawtooth",.09))},click(){lr(84,.06,"triangle",.15)}};function ul(e,t,i,r,a){e.gain.setValueAtTime(0,t),e.gain.linearRampToValueAtTime(r,t+i),e.gain.exponentialRampToValueAtTime(8e-4,t+i+a)}function lr(e,t,i,r,a=0,s=nr,o){if(!Oe)return;let n=Oe.currentTime+a;Ro(e,n,t,i,r,s,o)}function Ro(e,t,i,r,a,s,o){let n=Oe.createOscillator(),l=Oe.createGain();n.type=r,n.frequency.value=JM(e),ul(l,t,.006,a,i);let h=l;if(o){let c=Oe.createBiquadFilter();c.type="lowpass",c.Q.value=4,c.frequency.setValueAtTime(o*2.4,t),c.frequency.exponentialRampToValueAtTime(o,t+i),l.connect(c),h=c}n.connect(l),h.connect(s),n.start(t),n.stop(t+i+.1)}function Gr(e,t,i,r,a){if(!Oe)return;let s=Oe.currentTime,o=Oe.createOscillator(),n=Oe.createGain();o.type=r,o.frequency.setValueAtTime(e,s),o.frequency.exponentialRampToValueAtTime(t,s+i),ul(n,s,.006,a,i),o.connect(n).connect(nr),o.start(s),o.stop(s+i+.1)}function hr(e,t,i,r,a=Oe?.currentTime,s=nr,o="bandpass"){if(!Oe)return;let n=Oe.createBufferSource(),l=Oe.createBiquadFilter(),h=Oe.createGain();n.buffer=Ao,n.loop=!0,l.type=o,l.frequency.setValueAtTime(t,a),r&&l.frequency.exponentialRampToValueAtTime(r,a+e),ul(h,a,.008,i,e),n.connect(l).connect(h).connect(s),n.start(a,Math.random()),n.stop(a+e+.1)}var Ef;function QM(e){if(!Oe)return;Ef?.stop();let t=Ef=Oe.createBufferSource(),i=Oe.createBiquadFilter(),r=Oe.createGain();t.buffer=Ao,t.loop=!0,i.type="lowpass",i.frequency.value=5200,r.gain.value=.035,t.connect(i).connect(r).connect(nr),t.start()}var Bc=[0,7,12,15,19,15,12,7],eS=[0,7,12,16,19,16,12,7],tS={city:{bpm:116,roots:[45,41,48,43],arp:Bc,arp2:eS,min:[0],drums:!0,lead:"sawtooth",cut:1500},chase:{bpm:138,roots:[45,44,41,40],arp:Bc,arp2:Bc,min:[0,1,2,3],drums:!0,lead:"sawtooth",cut:1900}};function iS(){if(!ai||!Oe||Oe.state!=="running"){Oe&&(hi=Math.max(hi,Oe.currentTime+.05));return}let e=60/ai.bpm/4;for(hi<Oe.currentTime&&(hi=Oe.currentTime+.02);hi<Oe.currentTime+.2;){let t=cl>>4,i=cl&15,r=ai.roots[(t>>1)%4],a=ai.min.includes((t>>1)%4),s=a?ai.arp:ai.arp2;if((i%2===0||i%8===3)&&Ro(r-12+(i===14?12:0),hi,e*1.7,"sawtooth",ai.soft?.16:.26,Xi,ai.soft?260:340),(t>1||ai.soft)&&Ro(r+12+s[i%8],hi,e*2.2,ai.lead,ai.soft?.13:.06,Xi,ai.cut),i===0&&[0,s[3],7,12].forEach(o=>Ro(r+12+o,hi,e*15,"triangle",.055,Xi,1200)),t>3&&[0,3,6,10,12].includes(i)&&Ro(r+24+[12,10,7,12,14][[0,3,6,10,12].indexOf(i)]-(t>>2&1?5:0),hi,e*3,"square",ai.soft?.02:.035,Xi,1900),ai.drums&&t>0){if(i%8===0||i===10&&!ai.soft){let o=Oe.createOscillator(),n=Oe.createGain();o.frequency.setValueAtTime(140,hi),o.frequency.exponentialRampToValueAtTime(44,hi+.12),ul(n,hi,.003,ai.soft?.4:.75,.2),o.connect(n).connect(Xi),o.start(hi),o.stop(hi+.3)}(i===4||i===12)&&hr(.13,1700,ai.soft?.1:.3,900,hi,Xi),i%2===0&&hr(.03,8e3,i%4===2?.12:.05,0,hi,Xi,"highpass")}hi+=e,cl++}}var si=e=>"\u20AC"+Math.round(e).toLocaleString("en"),Tf=Math.random,Gc=e=>e[Math.floor(Tf()*e.length)],jt={cafe:{n:"Coffee shop",c:"#ffb066",rgb:[1.5,.75,.25],at:[1.9,3.42],talk:[1.2,2.1],suit:[.55,.16,.05],wear:["a_apron"],hi:"We are short of hands today. Can you serve coffee?",biz:340,rate:21,buys:"beans"},bakery:{n:"Bakery",c:"#ffc577",rgb:[1.5,.9,.35],at:[0,2.5],talk:[0,1.05],suit:[.8,.42,.1],wear:["a_apron","a_moust"],hi:"We bake all day, so we always need flour.",biz:260,rate:16,buys:"flour"},market:{n:"Mini market",c:"#7dff9a",rgb:[.3,1.4,.5],at:[2.6,2.15],talk:[2.6,.85],suit:[.03,.55,.2],wear:["a_cap"],hi:"Buy here, sell to the other shops for more. That is how trade works.",biz:550,rate:34},books:{n:"Book shop",c:"#9ad8ff",rgb:[.35,.9,1.5],at:[0,2.25],talk:[0,.7],suit:[.08,.22,.6],wear:["a_glasses"],hi:"I buy comics. And some of my books can make you money.",biz:200,rate:12,buys:"comics"},phones:{n:"Phone shop",c:"#5ab8ff",rgb:[.2,.7,1.6],at:[0,2.75],talk:[0,1.1],suit:[.04,.1,.35],wear:["a_phones"],hi:"A phone saves you many trips to the bank.",biz:700,rate:43,buys:"pods"},clothes:{n:"Clothes shop",c:"#ff9ad0",rgb:[1.5,.4,1],at:[-.55,3.2],talk:[-.55,2.1],suit:[.9,.1,.35],wear:["a_bow"],hi:"New look, new luck. What would you like to try on?",biz:420,rate:26},arcade:{n:"Arcade",c:"#c08bff",rgb:[.8,.35,1.7],at:[2.9,1.1],talk:[-.2,2.1],suit:[.3,.06,.7],wear:["a_beanie"],hi:"Stop the light in the middle and win money. One go every two minutes.",biz:900,rate:55},bank:{n:"Bank",c:"#4dffa0",rgb:[.2,1.3,.45],at:[.2,3.5],talk:[.2,2.2],suit:[.05,.07,.14],wear:["a_tie"],hi:""}},wf=["cafe","books","market","arcade","bank","clothes","bakery","phones"],Vr={flour:{n:"Bag of flour",cost:8,sell:15,to:"bakery"},beans:{n:"Coffee beans",cost:12,sell:22,to:"cafe"},comics:{n:"Comic books",cost:15,sell:27,to:"books"},pods:{n:"Headphones",cost:30,sell:50,to:"phones"}},Co=[["Purple",null,0],["Cherry",[.75,.03,.05],30],["Mint",[.03,.6,.42],30],["Ocean",[.04,.28,.95],30],["Sunset",[1,.3,.03],40],["Pink",[.95,.16,.42],40],["Night",[.03,.035,.06],60],["Gold",[1,.56,.06],-1]],Af=[["a_cap","Cap",40,"head"],["a_beanie","Woolly hat",40,"head"],["a_phones","Headphones",70,"head"],["a_sleep","Sleepy hat",35,"head"],["a_grad","Graduate hat",90,"head"],["a_glasses","Glasses",35,"face"],["a_moust","Moustache",30,"face"],["a_bow","Bow",25,"top"],["a_tie","Tie",25,"neck"],["a_scarf","Scarf",45,"neck"],["a_pack","Backpack",60,"back","Carry 8 goods instead of 4"]],rS={m:{r:.62},gl:{r:.16},me:{r:.28,mt:1,g:1.5},fl:{r:.3},e:{em:1,g:2.6},n:{em:1,g:1.5}},xi=700,Ui=.15,xe,Rf=e=>{xe=e},qt=()=>xe.G$,dl=()=>qt().have.includes("a_pack")?8:4,pl=()=>Object.values(qt().bag).reduce((e,t)=>e+t,0),Cf=(e,t)=>{let i=Math.sin((t+1)*12.9898+e*78.233)*43758.5453;return i-Math.floor(i)},Pf=e=>{let t=Object.keys(Vr).indexOf(e);return Math.round(Vr[e].cost*(.8+.4*Cf(t,Math.floor(qt().time/120))))},Vc=e=>{let t=Object.keys(Vr).indexOf(e),i=Math.floor(qt().time/120),r=qt().sold[e];return Math.max(3,Math.round(Vr[e].sell*(.82+.45*Cf(t+5,i))*(qt().books.includes("trade")?1.15:1)*Math.pow(.95,r&&r[0]===i?r[1]:0)))},fl={},aS=[],ci,Hr=[],sS,oS;async function Hc(e){return fl[e]||(fl[e]=(async()=>{let t="shop_"+e,[i]=await Promise.all([Cc(t),Rc(t+"_lm")]),r=400+wf.indexOf(e)*40,a=new Vt,s=sf(i,Fr[t+"_lm"],rS,4),o={kind:e,g:a,x:xi,z:r,front:[]},n=s.info;o.tone=n.tone,o.solid=n.solid.map(([l,h,c,u])=>[xi+l,xi+h,r-u,r-c]).concat([[xi-5,xi-3.6,r-6,r+4],[xi+3.6,xi+5,r-6,r+4],[xi-5,xi+5,r-6,r-4.2],[xi-5,xi-.66,r+2.4,r+4],[xi+.66,xi+5,r+2.4,r+4],[xi-1,xi+1,r+3.1,r+5]]);for(let l of s){let h=l.geo.attributes.position.array,c=l.geo.index.array,u=[],d=[];for(let g=0;g<c.length;g+=3)(Math.min(h[c[g]*3+2],h[c[g+1]*3+2],h[c[g+2]*3+2])>2.3?d:u).push(c[g],c[g+1],c[g+2]);for(let[g,_]of[[u,0],[d,1]])if(g.length){let p=_?l.geo.clone():l.geo;p.setIndex(g);let f=new Je(p,l.mat);f.frustumCulled=!1,a.add(f),_&&o.front.push(f)}}{let l=s.find(u=>u.name==="fl"),h={...l.mat.uniforms,gain:{value:.55}},c=o.step=new Je(l.geo,new _i({vertexShader:l.mat.vertexShader,fragmentShader:l.mat.fragmentShader,defines:{...l.mat.defines},uniforms:h}));c.scale.z=-1,c.position.z=4.8,c.frustumCulled=!1,a.add(c)}return a.position.set(xi,Ui,r),a.visible=!1,br.add(a),o})().catch(t=>{throw delete fl[e],t}))}async function Lf(){for(let e of wf)try{await Hc(e)}catch{}}function Nf(e,t){ci=e(),ci.R.visible=!1,Hr=[0,1,2].map(i=>{let r=e([[1,.3,.03],[.03,.5,.65],[.75,.08,.4]][i]);return r.R.visible=!1,{r,x:0,z:0,h:0}});for(let i in jt){let r=jt[i];t["d_"+i]=Gi(i,r.rgb,r.c,1.05,2.75,.52)}sS=t.exit=Gi("exit",[.3,1.4,.6],"#4dffa0",.7,2.3,.36),oS=t.talk=Gi("talk",[1.5,1.05,.3],"#ffd54d",.62,2.05,.34)}var Ms=(e,[t,i])=>({x:e.x+t,z:e.z-i}),ml={door:null};function Wc(e){let t=null,i=1e9,r={};for(let a of Ic){let s=Math.hypot(a.x-e.x,a.z-e.z);s<i&&(i=s,t=a),s<42&&!(r[a.kind]?.q<s)&&(r[a.kind]={...a,q:s})}return ml.door=i<1.9?t:null,ml.by=r,r}var gl=(e,t)=>{let i=null,r=1e9;for(let a of Ic)if(a.kind===e){let s=Math.hypot(a.x-t.x,a.z-t.z);s<r&&(r=s,i=a)}return i};async function Df(e){let t=xe.S;if(t.busy)return;t.busy=1,ne("fade").classList.add("on");let i;try{[i]=await Promise.all([Hc(e.kind),new Promise(o=>setTimeout(o,xe.quick?0:220))])}catch{t.busy=0,ne("fade").classList.remove("on"),xe.say("This shop did not open. Check your connection and try again.");return}let r=xe.foot;t.back=e,t.room=i,i.g.visible=!0,Object.assign(r,{x:i.x,z:i.z+.75,y:Ui,h:0,vx:0,vz:0,air:!1,down:0}),mf(!1),bt.roomP.value.set(i.x,Ui,i.z,1),bt.lampC.value.setRGB(...i.tone.map(o=>o*.2)),Ni.uniforms.expo.value={cafe:2.5,books:2.2,arcade:1.9,bakery:1.8}[i.kind]||1.55,Ni.uniforms.glow.value=.36,t.camSnap=1,t.greeted=0;let a=jt[i.kind];ci.R.visible=!0,xe.dressUp(ci,a.suit,a.wear);let s=Ms(i,a.at);ci.R.position.set(s.x,Ui,s.z),ci.R.rotation.y=Math.PI,Hr.forEach((o,n)=>{o.on=0,o.r.R.visible=!1,i.kind==="clothes"?(o.on="model",Object.assign(o,{x:i.x-2.9+n*.9,z:i.z-1,h:Math.PI+.5-n*.1,y:Ui+.07}),xe.dressUp(o.r,Co[[3,6,1][n]][1],[["a_scarf","a_glasses"],["a_phones"],["a_cap","a_pack"]][n])):(xe.dressUp(o.r,[[1,.3,.03],[.03,.5,.65],[.75,.08,.4]][n],[]),n<2&&i.kind!=="cafe"&&(o.on="look",Object.assign(o,{...Gc([[{x:i.x-1.6,z:i.z-.3,h:.4}],[{x:i.x-1.2,z:i.z+.3,h:-.6}]])[0],y:Ui}),n&&(o.x=i.x+2.6,o.z=i.z+.7,o.h=2.4)))}),t.chase&&xe.hide(),xe.track("visit",1,i.kind),Pe.click(),xe.say(qt().biz[i.kind]!==void 0?`Your own ${a.n.toLowerCase()}. Everything here belongs to you!`:`${a.n}. Walk up to the yellow light to talk.`,2600),setTimeout(()=>{ne("fade").classList.remove("on"),t.busy=0},xe.quick?0:120),xe.quick&&(t.busy=0)}function Ss(){let e=xe.S,t=e.room,i=e.back,r=xe.foot;if(t){t.g.visible=!1,e.room=null,ci.R.visible=!1;for(let a of Hr)a.r.R.visible=!1,a.on=0;xe.M$.exit.visible=xe.M$.talk.visible=!1,Object.assign(r,{x:i.x+Math.sin(i.h)*-.9,z:i.z+Math.cos(i.h)*-.9,y:Ui,h:i.h,vx:0,vz:0,air:!1}),mf(!0),bt.roomP.value.w=0,bt.lampC.value.setRGB(1,.7,.42),Ni.uniforms.expo.value=1.75,Ni.uniforms.glow.value=.6,e.camSnap=1,e.leftT=e.t,Pe.click(),xe.keep()}}var Uf=()=>{let e=xe.S.room,t=xe.foot,i=Ms(e,jt[e.kind].talk);return Math.hypot(i.x-t.x,i.z-t.z)<1?["Talk",vl]:t.z>e.z+1.35?["Go outside",Ss]:null};function If(e){let t=xe.S,i=xe.foot,r=t.room;if(t.shift)return uS(e);let a=Ms(r,jt[r.kind].talk),s=Math.hypot(a.x-i.x,a.z-i.z);if(s>1.5)t.greeted=0;else if(s<.62&&!t.greeted){t.greeted=1,vl();return}i.z>r.z+2.45&&Ss()}function Of(e,t,i){let r=xe.S,a=r.room;if(!a)return;let s=xe.foot,o=jt[a.kind],n=Ms(a,o.talk),l=r.shift?{x:1e4,z:0}:s;if(r.shift)ci.R.visible=!1;else{ci.R.visible=!0;let u=Math.atan2(-(l.x-ci.R.position.x),-(l.z-ci.R.position.z)),d=Math.hypot(l.x-ci.R.position.x,l.z-ci.R.position.z)<3.4;ci.R.rotation.y=$t(ci.R.rotation.y,d?(u+6.283)%6.283:Math.PI,1-Math.exp(-6*e)),ci.update({mode:d?"wave":"idle",speed:0,dx:0},e,t),i.put(ci.R.position.x,Ui+.015,ci.R.position.z,.8,.8,.5)}for(let u of Hr)u.r.R.visible=!!u.on,u.on&&(u.r.R.position.set(u.x,u.y??Ui,u.z),u.r.R.rotation.y=u.h,u.r.update({mode:u.mode||"idle",speed:u.mode==="run"?-2.4:0,dx:0},e,t+u.x),i.put(u.x,(u.y??Ui)+.015,u.z,.8,.8,.5));let h=xe.M$,c=!r.shift&&r.mode==="play";h.talk.visible=c,h.exit.visible=c,h.talk.position.set(n.x,Ui-.1,n.z),h.exit.position.set(a.x,Ui-.1,a.z+1.85);for(let u of[h.talk,h.exit])u.userData.pulse.value=.75,u.userData.face.position.y=u.userData.y+Math.sin(t*2.2)*.05;h.exit.children[1].visible=!1,h.exit.userData.face.visible=Math.hypot(s.x-a.x,s.z-a.z-1.85)>1.5&&s.z<a.z+.3&&s.z>a.z-1.6&&Math.abs(s.x-a.x)>.9}function Xc(e){ne("shopc").style.setProperty("--c",e.color||"#ffd54d"),ne("sct").textContent=e.title,ne("scm").textContent=si(qt().cash),ne("sch").textContent=e.text||"",ne("sch").hidden=!e.text;let t=ne("scl"),i=t.scrollTop;t.textContent="";for(let r of e.rows){if(!r)continue;if(typeof r=="string"){let o=document.createElement("h3");o.textContent=r,t.append(o);continue}let a=document.createElement("div");a.className="row"+(r.big?" first":"");let s=document.createElement("div");if(s.innerHTML="<b></b><small></small>",r.dot){let o=document.createElement("i");o.style.background=r.dot,a.append(o)}if(s.children[0].textContent=r.n,s.children[1].textContent=r.s||"",a.append(s),r.bar!==void 0){let o=document.createElement("div");o.className="bar",o.innerHTML="<i></i>",o.firstChild.style.width=it(r.bar,0,1)*100+"%",s.append(o)}if(r.b){let o=document.createElement("button");o.textContent=r.b,o.disabled=!!r.off,r.big&&(o.className="main"),o.onclick=()=>{r.go(),xe.S.mode==="stop"&&document.body.dataset.screen==="shop"&&!r.last&&e.again?.()},a.append(o)}t.append(a)}ne("scx").textContent=e.leave||"Back",document.body.dataset.screen!=="shop"?(xe.stop("shop"),t.scrollTop=0):t.scrollTop=i}var Ua=e=>{qt().cash-=e,Pe.cash(),xe.keep()},nS=e=>{let t=Vr[e],i=qt().bag[e]||0,r=Vc(e);return{n:t.n,s:i?`You carry ${i}. They pay ${si(r)} each.`:`They pay ${si(r)} each. Buy some at the mini market.`,b:"Sell 1",off:!i,go(){qt().bag[e]--;let a=Math.floor(qt().time/120),s=qt().sold[e];qt().sold[e]=[a,s&&s[0]===a?s[1]+1:1],xe.earn(r,"trade"),Pe.cash(),xe.pop("+"+si(r)),xe.track("sell",1)}}};function lS(e){let t=jt[e];if(!t.biz)return null;let i=qt().biz[e];return i===void 0?{n:"Buy this shop",s:`It earns ${si(t.rate)} every minute, even while you do other jobs. Come back to collect.`,b:si(t.biz),off:qt().cash<t.biz,go(){Ua(t.biz),qt().biz[e]=0,Pe.win(),xe.track("own",1),xe.big("It is yours!")}}:{n:"Your till",s:`Fills up by ${si(t.rate)} a minute, up to ${si(t.rate*5)}.`,bar:i/(t.rate*5),b:"Take "+si(Math.floor(i)),off:i<1,big:i>=5,go(){xe.collect(e)}}}function vl(){let e=xe.S.room,t=e.kind,i=jt[t],r=qt();if(t==="bank")return xe.bank();let a=()=>{xe.S.room&&vl()},s=[];if(t==="cafe"&&(s.push({n:"Work a shift",s:"Serve what the customers ask for. 45 seconds, about \u20AC35.",b:"Start",big:1,last:1,go:hS}),s.push({n:"Buy a coffee",s:"Run and pedal faster for two minutes.",b:"\u20AC4",off:r.cash<4||xe.S.coffee>100,go(){Ua(4),xe.S.coffee=120}})),t==="arcade"){let o=Math.ceil((r.arc||0)-r.time);s.push({n:"Stop the light",s:o>0?`The machine is resting. Ready in ${o} seconds.`:"Five rounds, faster each time. Win up to \u20AC30.",b:"Play",off:o>0,big:o<=0,last:1,go:dS})}if(t==="market"){s.push(`Your bag: ${pl()} of ${dl()}`);for(let o in Vr){let n=Pf(o),l=pl()>=dl();s.push({n:Vr[o].n,s:`The ${jt[Vr[o].to].n.toLowerCase()} pays ${si(Vc(o))} today.${r.bag[o]?` You carry ${r.bag[o]}.`:""}`,b:l?"Bag full":si(n),off:l||r.cash<n,go(){Ua(n),r.bag[o]=(r.bag[o]||0)+1}})}}if(i.buys&&s.push(nS(i.buys)),t==="books")for(let[o,n,l,h]of[["trade","How to trade","Every shop pays you 15% more for goods.",60],["time","Never be late","15% more time for every delivery.",70]])s.push({n,s:l,b:r.books.includes(o)?"Read":si(h),off:r.books.includes(o)||r.cash<h,go(){Ua(h),r.books.push(o),Pe.power()}});if(t==="phones"&&s.push({n:"Smartphone",s:"Pay the debt and empty your tills from anywhere. Look in the Jobs list.",b:r.phone?"Yours":"\u20AC80",off:r.phone||r.cash<80,go(){Ua(80),r.phone=1,Pe.power()}}),t==="clothes"){s.push("Colours"),Co.forEach(([o,,n],l)=>{let h=r.suits.includes(l);s.push({n:o,s:n<0&&!h?`Finish all daily missions on 3 days. You have ${r.days||0}.`:"",dot:l?`rgb(${Co[l][1].map(c=>Math.round(Math.sqrt(c)*255))})`:"#a884fb",b:r.suit===l?"Wearing":h?"Wear":n<0?"Prize":si(n),off:r.suit===l||!h&&(n<0||r.cash<n),go(){h||(Ua(n),r.suits.push(l),xe.track("outfit",1)),r.suit=l,xe.outfit(),xe.keep()}})}),s.push("Things to wear");for(let[o,n,l,h,c]of Af){let u=r.have.includes(o),d=r.wear[h]===o;s.push({n,s:c||"",b:d?"Take off":u?"Wear":si(l),off:!u&&r.cash<l,go(){u||(Ua(l),r.have.push(o),xe.track("outfit",1)),r.wear[h]=d?null:o,xe.outfit(),xe.keep()}})}}s.push(lS(t)),xe.S.greeted=1,Xc({title:i.n,color:i.c,text:i.hi,rows:s,again:a,leave:"Back to the shop"})}var bs=e=>`<svg viewBox="0 0 48 48" aria-hidden="true">${e}</svg>`,Po={coffee:["Coffee",bs('<path d="M10 18h22v12a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z" fill="#fff"/><path d="M32 21h3a5 5 0 0 1 0 11h-3" fill="none" stroke="#fff" stroke-width="3"/><path d="M10 18h22v4H10z" fill="#7a4522"/><path d="M17 13c-2-3 2-4 0-7M25 13c-2-3 2-4 0-7" fill="none" stroke="#e8dfff" stroke-width="2.4" stroke-linecap="round"/>')],juice:["Juice",bs('<path d="M14 14h20l-3 27H17z" fill="#ff9b2f"/><path d="M14 14h20l-.8 7H14.8z" fill="#ffd9a3"/><path d="M25 14 30 4h6" fill="none" stroke="#ff5a7a" stroke-width="3" stroke-linecap="round"/>')],cake:["Cake",bs('<path d="M6 26 38 14a10 10 0 0 1 4 10v15H6z" fill="#ffe9c9"/><path d="M6 26 38 14a10 10 0 0 1 4 10v2z" fill="#ff7fa8"/><path d="M6 31h36v3H6z" fill="#ff7fa8"/><circle cx="31" cy="11" r="4.5" fill="#e3213c"/>')],bun:["Croissant",bs('<path d="M4 33C6 16 15 10 24 10s18 6 20 23c-6 2-10-2-11-7-3-3-15-3-18 0-1 5-5 9-11 7z" fill="#f0a64a"/><path d="m18 11-3 14M30 11l3 14M10 19l1 11M38 19l-1 11" stroke="#a45a18" stroke-width="2.4" fill="none"/>')],ice:["Ice cream",bs('<path d="m15 24 9 20 9-20z" fill="#e0a052"/><circle cx="17" cy="19" r="8" fill="#ff9ac2"/><circle cx="31" cy="19" r="8" fill="#fff3d1"/><circle cx="24" cy="12" r="8" fill="#8fe6c8"/>')],roll:["Sandwich",bs('<path d="M6 24C6 13 14 9 24 9s18 4 18 15z" fill="#e9a955"/><path d="M4 24h40l-3 5-5-3-6 4-6-4-6 4-6-4-5 3z" fill="#69c950"/><path d="M6 31h36v3a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="#d38b38"/>')]},_l=Object.keys(Po);function hS(){let e=xe.S,t=e.room;xe.closeAll(),e.shift={t:45,got:0,n:0,streak:0,wait:.3,order:null};let i=Ms(t,jt.cafe.at);Object.assign(xe.foot,{x:i.x,z:i.z,h:Math.PI,vx:0,vz:0,y:Ui}),Hr.forEach((a,s)=>{a.on=1,a.x=t.x+1.75+s*.5,a.z=t.z-1.95+s*.95,a.h=0,a.mode="idle",a.y=Ui}),document.body.classList.add("work"),e.camSnap=1,xe.big("Go!"),Pe.beep(1);let r=ne("tray");r.textContent="",_l.forEach((a,s)=>{let o=document.createElement("button");o.innerHTML=Po[a][1]+`<span>${Po[a][0]}</span>`,o.dataset.k=a,o.setAttribute("aria-keyshortcuts",s+1),o.onpointerdown=n=>{n.preventDefault(),xl(a)},o.onclick=n=>{n.detail===0&&xl(a)},r.append(o)})}var zf=(e,t)=>{let i=ne("order");i.style.left=it(e,120,innerWidth-120)+"px",i.style.top=Math.max(innerWidth<700?236:90,t-i.offsetHeight-8)+"px"},Ff=e=>xe.S.shift&&_l[e]&&xl(_l[e]);function xl(e){let t=xe.S.shift,i=t?.order;if(!i)return;let r=i.want.findIndex((a,s)=>a===e&&!i.ok[s]);if(r<0){t.streak=0,i.left-=2.2,Pe.bad(),cS(ne("order")),yl();return}if(i.ok[r]=1,Pe.coin(i.ok.filter(Boolean).length*2),yl(),i.want.every((a,s)=>i.ok[s])){t.streak++;let a=i.want.length+(t.streak>=5?1:0);t.got+=a,t.n++,xe.pop("+"+si(a)+(t.streak>=5?" On a roll!":"")),Pe.cash(),xe.track("serve",1),kf(1)}}var cS=e=>{e.classList.remove("no"),e.offsetWidth,e.classList.add("no")};function kf(e){let t=xe.S.shift;t.order=null,t.wait=.42,yl();let i=Hr.shift();i.mode=e?"cheer":"idle",i.go=.4,Hr.push(i)}function yl(){let e=xe.S.shift?.order;ne("order").classList.toggle("on",!!e),e&&(ne("want").innerHTML=e.want.map((t,i)=>`<i class="${e.ok[i]?"ok":""}">${Po[t][1]}</i>`).join(""))}function uS(e){let t=xe.S,i=t.shift,r=t.room;if(i.t-=e,Hr.forEach((a,s)=>{if(a.go>0){a.go-=e,a.go<=0&&(a.x=r.x+2.9,a.z=r.z+1.9,a.mode="run");return}let o=r.z-1.95+s*.95,n=r.x+1.75+s*.5,l=Math.hypot(n-a.x,o-a.z);if(l>.03){let h=Math.min(l,4.2*e)/l;a.x+=(n-a.x)*h,a.z+=(o-a.z)*h,a.h=0,a.mode="run"}else a.mode=s?"idle":"wave"}),i.order)i.order.left-=e,ne("wantb").style.width=it(i.order.left/i.order.full,0,1)*100+"%",i.order.left<=0&&(i.streak=0,Pe.bad(),xe.pop("Too slow",0),kf(0));else if((i.wait-=e)<=0&&i.t>1){let a=i.n<2?1:i.n<5?2:Gc([2,2,3]),s=3+a*2.1;i.order={want:Array.from({length:a},()=>Gc(_l)),ok:[],left:s,full:s},yl()}if(i.t<=0){document.body.classList.remove("work"),t.shift=null,ne("order").classList.remove("on");let a=Ms(r,jt.cafe.talk);Object.assign(xe.foot,{x:a.x-1.3,z:a.z+.3,h:0}),Hr.forEach(s=>s.on=0),t.camSnap=1,t.greeted=1,xe.worked("cafe",i.got,`Shift over. ${i.n} customers served, ${si(i.got)} earned.`)}}var et=null;function dS(){xe.closeAll(),xe.stop("light"),qt().arc=qt().time+120,et={i:0,got:0,x:0,v:.75,dir:1,wait:.5,last:performance.now()},ne("lr").textContent="Round 1 of 5",ne("lm").textContent="Tap when the light is in the green part.",ne("lz").style.cssText="left:36%;width:28%",ne("lstop").textContent="Stop!",et.zone=[.36,.64];let e=t=>{if(!et)return;let i=Math.min(.05,(t-et.last)/1e3);et.last=t,Bf(i),requestAnimationFrame(e)};requestAnimationFrame(e)}function Bf(e){if(et){if(et.wait>0){if(et.wait-=e,et.wait<=0&&et.i>=5){let t=et.got;et=null,xe.closeAll(),xe.S.greeted=1,xe.worked("arcade",t,t?`The machine pays out ${si(t)}. Come back in two minutes.`:"Nothing this time. Come back in two minutes.")}return}et.x+=et.dir*et.v*e,et.x>1&&(et.x=2-et.x,et.dir=-1),et.x<0&&(et.x=-et.x,et.dir=1),ne("ld").style.left=et.x*100+"%"}}function jc(){if(!et||et.wait>0)return;let e=(et.zone[0]+et.zone[1])/2,t=Math.abs(et.x-e),i=(et.zone[1]-et.zone[0])/2,r=t<i*.3?6:t<i?3:0;et.got+=r,et.i++,r?Pe.coin(r):Pe.bad(),ne("lm").textContent=(r===6?"Perfect! ":r?"Good. ":"Missed. ")+si(et.got)+" so far.",et.wait=.75,et.v=.75+et.i*.22;let a=.26-et.i*.03,s=.2+Tf()*.6;et.i<5&&(et.zone=[s-a/2,s+a/2],setTimeout(()=>{et&&(ne("lz").style.cssText=`left:${et.zone[0]*100}%;width:${a*100}%`,ne("lr").textContent=`Round ${et.i+1} of 5`)},xe.quick?0:500))}var pS=()=>et,cr={pizza:["Deliver 6 pizzas",6,40],taxi:["Drive 2 passengers",2,45],mail:["Deliver 10 letters by bike",10,40],pup:["Bring home a lost puppy",1,40],serve:["Serve 12 coffee shop customers",12,40],sell:["Sell 6 goods to shops",6,40],coin:["Pick up 40 coins",40,30],jump:["Make 5 jumps",5,30],bike:["Ride a bike for 1,000 metres",1e3,30],walk:["Walk 500 metres",500,30],visit:["Go into 4 different shops",4,30],pay:["Pay \u20AC150 to the bank",150,40]},Gf=()=>{let e=new Date;return e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate()};function Ml(){let e=qt(),t=Gf();if(e.day?.d===t)return e.day;let i=Object.keys(cr),r=[],a=t;for(;r.length<3;){a=(a*16807+11)%2147483647;let s=i.splice(a%i.length,1)[0];e.won&&s==="pay"||r.push([s,0])}return e.day={d:t,m:r,seen:[]},xe.keep(),e.day}function Er(e,t,i){let r=Ml();if(e==="visit"){if(r.seen.includes(i))return;r.seen.push(i)}let a=r.m.find(n=>n[0]===e);if(!a||a[1]>=cr[e][1]||(a[1]=Math.min(cr[e][1],a[1]+t),a[1]<cr[e][1]))return;let[s,,o]=cr[e];if(xe.earn(o,"missions"),Pe.win(),xe.pop("Mission done! +"+si(o)),r.m.every(n=>n[1]>=cr[n[0]][1])){let n=qt();n.days=(n.days||0)+1,xe.earn(50,"missions"),setTimeout(()=>{xe.pop("All missions! +\u20AC50"),n.days>=3&&!n.suits.includes(7)?(n.suits.push(7),xe.say("Three days of missions: the gold suit is yours. Put it on at the clothes shop.",6e3)):xe.say(`All three missions done. New ones tomorrow.${n.days<3?` ${3-n.days} more day${n.days===2?"":"s"} like this and you win the gold suit.`:""}`,6e3),xe.keep()},1200)}else xe.say(`Mission done: ${s}.`);xe.keep()}var Ft=Math.sin,Vf=Math.cos;function fS(e){let t=gs(),i=gs({refk:".55"}),r=gs({two:1});i.defines.FACE=1,i.defines.FACEV="0.",i.uniforms.blink={value:0},i.uniforms.mouth={value:1},i.uniforms.look={value:0},i.fragmentShader=i.fragmentShader.replace("uniform vec3 mood;","uniform vec3 mood; uniform float blink, mouth, look;").replace("float bl = FACEV;","").replace("vec3 teal = vec3(.20,.92,.80);",`
    vec3 teal = vec3(.10,.90,.74); q.x -= look*.12; vec2 e = vec2(abs(q.x)-.40, q.y-.12); float open = mix(1.,.10,blink); if(mouth<-.5){ vec2 k = abs(vec2(e.x+e.y,e.x-e.y))*.707; em += teal*4.*(smoothstep(.045,.02,min(k.x,k.y))*smoothstep(.20,.17,length(e))); }
    else { float eye = smoothstep(1.06,.94,length(e/vec2(.155,.215*open))); float hi = smoothstep(1.15,.85,length((vec2(q.x-sign(q.x)*.40-.05,e.y-.09))/vec2(.055,.055)))*step(blink,.5); em += teal*eye*3.2+vec3(1.)*hi*3.; }
    vec2 mq = vec2(q.x,q.y+.24); float mo = mouth>0. ? step(mq.y,.02+mq.x*mq.x*.25)*smoothstep(1.06,.94,length(vec2(mq.x/.20,(mq.y-.02)/(.10+.13*mouth)))) : smoothstep(.035,.015,abs(length(mq+vec2(0.,.16))-.16))*step(-.09,mq.y); em += teal*mo*3.; em = mix(em, vec3(1.,.22,.35)*2.2, (mouth>0.?1.:0.)*smoothstep(1.1,.9,length((mq+vec2(0.,.17*mouth+.02))/vec2(.10,.055)))*mo);
    em += vec3(1.,.16,.30)*.55*smoothstep(1.08,.92,length(vec2(abs(q.x)-.70,q.y+.17)/vec2(.17,.105)));`);let a={},s=U=>{let N=new Je(e[U],U==="face"?i:t);return(a[U]||(a[U]=[])).push(N),N},o=(U,N,I,V,...$)=>{let G=new Vt;return G.position.set(N,I,V),G.add(...$),U.add(G),G},n=new Vt,l=new Vt,h=new Vt;n.add(l),l.position.y=.7,l.add(h),h.position.y=-.17;let c=o(h,0,0,0,s("torso")),u=o(c,0,.5,0,s("head"),s("face")),d=U=>{let N=o(c,U*.235,.37,0,s("uarm")),I=o(N,0,-.17,0,s("farm"));return[N,I]},g=U=>{let N=o(h,U*.105,.02,0,s("thigh")),I=o(N,0,-.2,0,s("shin"));return[N,I]},[_,p]=d(-1),[f,m]=d(1),[T,w]=g(-1),[y,A]=g(1),M={run:0,air:0,slide:0,hover:0,wave:0,cheer:0,fall:0,idle:1},v={},E=2,P=0,z=0,D=(U,N,I,V=14)=>M[U]=$t(M[U],N,1-Math.exp(-V*I));return{R:n,spin:l,mats:[t,i,r],hot:[c,u],suit(U){for(let N in a)if(U[N])for(let I of a[N])I.geometry=U[N]},dress(U){for(let N of[u,c])for(let I of[...N.children])I.userData.worn&&N.remove(I);for(let N of U){let I=new Je(e[N],r);I.userData.worn=!0,(["a_tie","a_scarf","a_pack","a_lei","a_apron"].includes(N)?c:u).add(I),N==="a_cap"&&(I.rotation.x=.16,I.position.y=.025)}},ride(U,N,I,V){let $=(K,q,j,fe,Ae,J,re)=>{let ye=Math.min(Math.hypot(Ae,J),j+fe-.002),De=Math.atan2(Ae,J),Le=Math.acos(it((j*j+ye*ye-fe*fe)/(2*j*ye),-1,1)),oe=Math.acos(it((j*j+fe*fe-ye*ye)/(2*j*fe),-1,1));K.rotation.set(De+Le*re,0,0),q.rotation.set(-(Math.PI-oe)*re,0,0)},G=V*.06;h.position.y=G,h.rotation.set(-.3-V*.12,0,Ft(N)*.035*I),c.rotation.set(0,0,0),u.rotation.set(.26+V*.1,-U*.35,0);for(let[K,q,j]of[[T,w,N],[y,A,N+Math.PI]])$(K,q,.2,.235,.145+Vf(j)*.114+.02,.435+G+Ft(j)*.114-.01,1);for(let[K,q,j]of[[_,p,-1],[f,m,1]])$(K,q,.17,.205,.3+j*U*.06,.3,-1),K.rotation.x+=.3,K.rotation.z=j*-.03},hold(U){if(U>0)for(let[N,I]of[[_,p],[f,m]])N.rotation.set(.75*U,0,0),I.rotation.set(.85*U,0,0)},footfall:0,update(U,N,I){let V=U.mode;D("run",V==="run"?1:0,N),D("air",V==="jump"||V==="hover"?1:0,N,18),D("hover",V==="hover"?1:0,N,12),D("slide",V==="slide"?1:0,N,20),D("wave",V==="wave"?1:0,N,8),D("cheer",V==="cheer"?1:0,N,7),D("fall",V==="fall"?1:0,N,11),D("idle",["idle","wave"].includes(V)?1:0,N,8);let $=Math.floor(P/Math.PI);P+=N*(U.speed*.62+3.2)*(M.run>.02?1:0),this.footfall=V==="run"&&Math.floor(P/Math.PI)!==$?1:0;let G=P,K=M.run,q=Math.abs(Ft(G))*.085*K,j=Ft(I*2.4)*.012*M.idle,fe=Math.abs(Ft(I*7))*.2*M.cheer;z=$t(z,it(U.dx,-1,1),1-Math.exp(-12*N)),h.position.y=-.17+q+j+fe-M.slide*.3-M.fall*.34+Ft(I*9)*.02*M.hover,h.rotation.set(-.2*K-.1*M.air-.28*M.hover+1.02*M.slide+1.25*M.fall,Ft(G)*.1*K-z*.35,-z*.2+Ft(G)*.035*K),c.rotation.set(0,-Ft(G)*.22*K+Ft(I*3.5)*.1*M.cheer,Ft(I*3.5)*.06*M.cheer),u.rotation.set(.16*K+.14*M.hover-.75*M.slide-.5*M.fall+Ft(G*2)*.035*K+Ft(I*1.3)*.03*M.idle,Ft(G)*.1*K+Ft(I*.7)*.12*M.idle,-z*.16+Ft(I*3.5)*.1*M.cheer+.1*M.wave*Ft(I*2));let Ae=(ye,De,Le)=>{let oe=Ft(Le),qe=Vf(Le);ye.rotation.set(K*(oe*.95+.18)+M.air*(Le===G?.95:-.35)*(1-M.hover*.55)+M.slide*(Le===G?.52:.25)+.2*M.fall,0,0),De.rotation.x=-K*Math.max(.12,.75-qe*.85)-M.air*(Le===G?1.25:.75)*(1-M.hover*.5)-M.slide*(Le===G?.15:.75)-.7*M.fall};Ae(T,w,G),Ae(y,A,G+Math.PI);let J=(ye,De,Le,oe)=>{let qe=Ft(Le+Math.PI),ot=oe>0?M.wave:0;ye.rotation.set(K*qe*1*(1-ot)+M.air*.5-M.slide*.9+M.fall*2.4+M.cheer*.25,0,oe*(.16+K*.1+M.idle*.06+M.air*1.05+M.hover*.3*Ft(I*16)+M.slide*.5+M.cheer*(2.45+.3*Ft(I*7))+ot*2.15)),De.rotation.set(K*(1.45+qe*.25)+.35*M.idle*(1-ot)+M.air*.5+M.slide*.6,0,ot*(.75+.55*Ft(I*9))*oe+M.cheer*.2*oe)};J(_,p,G,-1),J(f,m,G+Math.PI,1),E-=N,E<-.14&&(E=1.6+Math.random()*2.6);let re=i.uniforms;re.blink.value=E<0?1:0,re.mouth.value=V==="fall"?-1:$t(re.mouth.value<0?0:re.mouth.value,M.cheer>.5||M.wave>.5?1:V==="hover"||V==="jump"?.85:.45,.2),re.look.value=Ft(I*.8)*.6*M.idle}}}var mS={street0:[[4.83,-4.21,.36,.76],[4.83,-19.5,.32,.75],[-4.82,-27.01,.36,.76],[-4.8,-44,.33,.75],[-4.75,-8,.1,.1],[-4.75,-24,.1,.1],[-4.75,-40,.1,.1],[4.75,-8,.1,.1],[4.75,-24,.1,.1],[4.75,-40,.1,.1],[-4.8,-10.4,.31,.31],[4.7,-13.4,.15,.18],[-6.35,-3.3,.33,1.67],[-4.78,-34.5,.25,.25],[6.65,-28.74,.25,.09],[6.65,-30.26,.25,.09],[-4.6,-29.6,.07,.07],[4.6,-29.6,.07,.07],[4.6,-34.4,.07,.07]],street1:[[-4.81,-13.99,.32,.76],[4.81,-34,.32,.75],[4.83,-29.51,.35,.76],[-4.83,-43.49,.34,.76],[-4.75,-8,.1,.1],[-4.75,-24,.1,.1],[-4.75,-40,.1,.1],[4.75,-8,.1,.1],[4.75,-24,.1,.1],[4.75,-40,.1,.1],[-6.21,-32.2,.01,.05],[-5.19,-32.2,.01,.05],[-6.05,-29.01,.2,.01],[-6.05,-31.59,.2,.01],[6.35,-9.05,.33,.72],[6.35,-10.95,.33,.72],[4.8,-21.6,.31,.31],[-6.65,-4.24,.25,.09],[-6.65,-5.76,.25,.09],[-4.7,-20.5,.15,.18],[4.81,-43.5,.26,.25]],street2:[[-4.83,-4,.32,.75],[4.82,-11.5,.3,.75],[-4.8,-35.5,.31,.75],[4.81,-45,.35,.75],[-4.82,-15.71,.31,.02],[-4.82,-16.29,.31,.02],[4.53,-15.71,.01,.02],[4.53,-16.29,.01,.02],[5.11,-15.71,.01,.02],[5.11,-16.29,.01,.02],[-4.82,-19.71,.31,.02],[-4.82,-20.29,.31,.02],[4.53,-19.71,.01,.02],[4.53,-20.29,.01,.02],[5.11,-19.71,.01,.02],[5.11,-20.29,.01,.02],[-4.75,-8,.1,.1],[-4.75,-24,.1,.1],[-4.75,-40,.1,.1],[4.75,-8,.1,.1],[4.75,-24,.1,.1],[4.75,-40,.1,.1],[-6.35,-27.6,.33,1.67],[6.65,-4.74,.25,.09],[6.65,-6.26,.25,.09],[4.81,-31,.26,.25],[-4.8,-42.6,.31,.31],[-4.7,-12.4,.15,.18]]},ji=document.body,Sl=matchMedia("(prefers-reduced-motion: reduce)").matches,Hf="debt_city_test_1",mt=Math.random,Es=e=>e[Math.floor(mt()*e.length)],dt=e=>"\u20AC"+Math.round(e).toLocaleString("en"),Wf=1e3,Ts=100,Ia=240,Xf=()=>({debt:Wf,cash:0,engine:0,tyres:0,tank:0,paint:0,own:[0],jobs:0,kinds:{},race:0,time:0,earned:0,won:0,due:Ia+90,seen:{},bag:{},sold:{},biz:{},books:[],have:[],wear:{},suit:0,suits:[0],phone:0,step:0,days:0,paid:0}),Z=Xf();try{Z={...Z,...JSON.parse(localStorage.getItem(Hf)||"{}")}}catch{}var Ii=()=>{try{localStorage.setItem(Hf,JSON.stringify(Z))}catch{}},jf=[["Mint",.03,.62,.6],["Cherry",.72,.02,.04],["Sunny",.95,.5,.02],["Violet",.32,.12,.85],["Pink",.95,.16,.42],["Night",.03,.035,.06],["Snow",.85,.86,.9],["Lime",.32,.78,.04]],qf={engine:["Engine","Higher top speed",[80,150,250]],tyres:["Tyres","More grip in corners",[60,120]],tank:["Boost tank","Boost lasts longer",[60,120]]},xt,Jt,Wr,yt,Yf,Zf,bl,oa=[],Kf=[],El=[],Oa=[],ws,Tl,za,Ti,Lo={},Xr,oi,Ze=ol({main:!0,l:1.95,w:.9}),$e=ol({foot:1,main:!0,top:5.8,r:.32,hl:0,l:.35,w:.35}),jr=[],C=$e,No,ur,pt,wl=[],gS=new Nt,wi=new B,vS=new $r,_S=new B(1,1,1),xS=new B(0,1,0),Ai=(e,t=0)=>(e.renderOrder=t,br.add(e),e),Do=(e,t,i)=>{let r=new Pi;for(let l in e.attributes)r.setAttribute(l,e.attributes[l]);r.setIndex(e.index),r.boundingSphere=e.boundingSphere;let a=e.attributes.tint,s=new li(a.array.slice(),a.itemSize,!0),o=t.map(l=>Math.sqrt(l)*255),n=i.map(l=>Math.sqrt(l)*255);for(let l=0;l<a.count;l++){let h=l*a.itemSize;if(Math.abs(a.array[h]-o[0])+Math.abs(a.array[h+1]-o[1])+Math.abs(a.array[h+2]-o[2])<12)for(let c=0;c<3;c++)s.array[h+c]=n[c]}return r.setAttribute("tint",s),r},Al=[.03,.62,.6],yS=[.133,.0465,.953],MS=["torso","head","uarm","farm","thigh","shin"],Uo=e=>{let t=fS(e?{...xt,...$f(e)}:xt);return Ai(t.R),t};function Rl(){Jt.body.geometry=Z.paint?Do(xt.car,Al,jf[Z.paint].slice(1)):xt.car,Ze.top=16.5+Z.engine*1.9,Ze.acc=12.5+Z.engine*1.6,Ze.grip=7.5+Z.tyres*2.4,Ze.tank=1+Z.tank*.55,$e.tank=1}var qc={},$f=e=>{var t;return qc[t=e||""]||(qc[t]=e?Object.fromEntries(MS.map(i=>[i,Do(xt[i],yS,e)])):xt)},Yc=(e,t,i)=>{e.suit($f(t)),e.dress(i)},Cl=()=>Yc(Wr,Co[Z.suit][1],Object.values(Z.wear).filter(Boolean));function SS(e,t){xt=Object.assign({},...t.map(RM)),bt.env.value=Fr.city_env,Object.assign(Ni.uniforms.expo,{value:1.75}),Ni.uniforms.glow.value=.6,Ni.uniforms.vig.value=.66,Ni.uniforms.tone.value.setRGB(1.02,.98,1.05),bt.fogC.value.setRGB(.021,.018,.046),bt.fogD.value=.0092,IM(mS),zM(e),oi=gs(),oi.uniforms.mood.value.setRGB(.1,.09,.13);let i=gs({self:".0"});i.uniforms.mood.value.setRGB(.16,.15,.19),Jt={g:Ai(new Vt),lean:new Vt,body:new Je(xt.car,i)},Jt.g.add(Jt.lean),Jt.lean.add(Jt.body),Yf=[[-.8,-1.22,1],[.8,-1.22,1],[-.8,1.18,0],[.8,1.18,0]].map(([h,c,u])=>{let d=new Vt,g=new Vt,_=new Je(xt.wheel,i);return d.position.set(h,.33,c),h<0&&(_.rotation.y=Math.PI),g.add(_),d.add(g),Jt.g.add(d),{p:d,s:g,f:u}}),Zf=new Je(xt.screen,Da("varying vec3 vN, vP; uniform float mir; void main(){ vec4 w = modelMatrix*vec4(position,1.); vN = mat3(modelMatrix)*normal; vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }","varying vec3 vN, vP; void main(){ float f = pow(1.-abs(dot(normalize(vN),normalize(cameraPosition-vP))),2.); gl_FragColor = vec4(vec3(.45,.60,.80)*(.035+f*.22),1.); }",{side:Oi})),Jt.lean.add(Zf),bl=new Je(xt.bag,i),bl.position.set(0,.8,1.34),Jt.lean.add(bl),Wr=Uo(),yt=Uo([1,.3,.03]),Rl(),Cl(),ur=Uo([.95,.12,.35]),Yc(ur,[.95,.12,.35],["a_scarf"]),No=Ai(new Je(xt.parcel,oi)),No.visible=!1,pt={g:Ai(new Vt),x:0,z:0,y:.15,h:0,vy:0},pt.g.add(new Je(xt.pup,oi));{let h=pt.tail=new Je(xt.tail,oi);h.position.set(0,.3,.17),pt.g.add(h)}let r=[[.7,.03,.03],[.06,.16,.7],[.75,.75,.8],[.05,.06,.09],[.55,.2,.75]],a={taxi:xt.taxi,bus:xt.bus};oa=ZM(["taxi","bus","taxi","van","taxi","taxi","van","taxi","taxi","bus","taxi","van"],mt),Kf=oa.map((h,c)=>{let u=h.kind==="bus"?xt.bus:h.kind==="van"?Do(xt.lorry,Al,r[(c+2)%5]):c%4===0?xt.taxi:Do(xt.sedan,Al,r[c%5]);return Ai(new Je(u,oi))}),Oa=[0,1].map(()=>{let h=ol({top:16,acc:14,grip:9,r:1.02,hl:1.45,l:2.5,w:1.02,on:0,live:!1});return h.m=Ai(new Je(xt.van,oi)),h.m.visible=!1,h}),El=[[1,.3,.03],[.03,.62,.25],[.95,.12,.35],[.08,.35,.95],[.85,.55,.03]].map((h,c)=>{let u=Uo(h),d=Xt[(c*5+3)%Xt.length],g=c%2?1:-1;return{r:u,s:d,side:g,a:d.a0+wt+5+mt()*(d.len-2*wt-10),dir:c%3?1:-1,hop:0,y:0,vy:0,off:8.6,cheer:0}});let s=[null,[.9,.3,.03],[.75,.03,.06],[.1,.25,.85],[.9,.62,.05]];Ge.mail=Io(1,126,1),[[1,121,1],[11,48,-1],[13,88,1],[3,40,1],[6,150,-1],[16,60,1],[4,130,1]].forEach(([h,c,u],d)=>{let g=Xt[h],_=Oc(g,c,u*8,1.7,.9),p=Ai(new Je(xt.stand,oi)),f=g.ax==="x";p.position.set(_.x,.15,_.z),p.rotation.y=f?u>0?0:Math.PI:u>0?Math.PI/2:-Math.PI/2,p.updateMatrix(),Jf.push(p),Na.push(f?[_.x-1.45,_.x+1.6,_.z-.15,_.z+.15]:[_.x-.15,_.x+.15,_.z-1.6,_.z+1.6]);for(let m of d?[0,2]:[0,1,2]){let T=wi.set(-.92+m*.92,0,-.62).applyMatrix4(p.matrix),w=ol({main:!0,bike:1,top:9.6,acc:7.5,grip:12,r:.36,hl:.42,l:.85,w:.3,x:T.x,z:T.z,y:.15,h:p.rotation.y+Math.PI,tank:1});w.home=[w.x,w.z,w.h],jr.push(w);let y=Ai(new Vt),A=new Vt,M=new Vt,v=s[(d*2+m)%5],E=[new Je(xt.bikew,oi),new Je(xt.bikew,oi)],P=new Je(xt.bikep,oi);y.add(A),A.add(new Je(v?Do(xt.bikef,Al,v):xt.bikef,oi),M,E[0],P),M.position.set(0,.74,-.38),M.add(new Je(xt.bikeh,oi),E[1]),E[0].position.set(0,.34,.52),E[1].position.set(0,-.4,-.16),P.position.set(0,.3,.1),A.scale.setScalar(.78),wl.push({g:y,lean:A,turn:M,wh:E,ped:P})}});for(let h of rl){let c=Ai(new Je(xt.ramp,oi));c.position.set(h.x,.15,h.z),c.rotation.y=h.r}for(let h of hf)Ai(new Je(xt.hang,oi)).position.set(h.x,h.y+.06,h.z),As(h.x-10,11,h.z-10,h.x,h.y+.34,h.z),As(h.x+10,11,h.z+10,h.x,h.y+.34,h.z),As(h.x-10,11,h.z+10,h.x,h.y+.34,h.z),As(h.x+10,11,h.z-10,h.x,h.y+.34,h.z);for(let h of Qn){As(h.x,.1,h.z,h.x,7.8,h.z,.1),As(h.x-1.2,7.7,h.z,h.x+1.2,7.7,h.z,.05);for(let c of[-1,1])Ai(new Je(xt.hang,oi)).position.set(h.x+c*1.1,7.36,h.z)}bS();for(let[h,c]of[[-6,-3.4],[-6,3.4],[6,-3.4],[6,3.4],[-20,-9],[20,9],[-22,10],[23,-10],[0,-6],[0,6]]){let u=Ai(new Je(xt.cone,oi));u.position.set((Qe.x0+Qe.x1)/2+h,.15,(Qe.z0+Qe.z1)/2+c),Zc.push({m:u,x:u.position.x,z:u.position.z,vx:0,vy:0,vz:0,y:.15,t:0})}let o=oi.clone();o.uniforms={...oi.uniforms,glow:{value:1},mood:{value:new ct(.26,.2,.05)}},ws=Ai(new Id(xt.coin,o,80)),ws.frustumCulled=!1,ws.instanceMatrix.setUsage(td),Ti=WM(110),Tl=VM(90),za=HM(420),Lo={pizza:Gi("pizza",[1.5,.42,.12],"#ff7a3c"),taxi:Gi("taxi",[1.5,1,.12],"#ffd23c"),race:Gi("race",[.2,1.3,1.2],"#3cf0dc"),bank:Gi("bank",[.2,1.3,.45],"#4dffa0"),garage:Gi("garage",[.75,.35,1.6],"#b48bff"),drop:Gi("drop",[1.5,.42,.12],"#ff7a3c"),next:Gi("race",[.1,.5,.5],"#3cf0dc"),mail:Gi("mail",[.25,.65,1.7],"#5aa8ff",3),pup:Gi("pup",[1.5,.45,.9],"#ff8ac4",2.6),letter:Gi("mail",[.25,.65,1.7],"#5aa8ff",2,4,.8)},Nf(Uo,Lo);let n=new Zd;[[0,.62],[.52,-.02],[.2,-.02],[.2,-.56],[-.2,-.56],[-.2,-.02],[-.52,-.02]].forEach((h,c)=>c?n.lineTo(...h):n.moveTo(...h));let l=new H0(n,{depth:.1,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2});l.rotateX(-Math.PI/2+.85),l.scale(.85,.85,.85),Xr=Ai(new Je(l,new _i({uniforms:{...bt,col:{value:new B(1.5,1,.1)}},vertexShader:"varying vec3 vN; void main(){ vN = mat3(modelMatrix)*normal; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vN; uniform vec3 col; void main(){ gl_FragColor = vec4(col*(.55+.6*max(normalize(vN).y,0.)),1.); }"})),9),_s.add(Xr),tm()}var Jf=[],Zc=[],Qf=[],As=(...e)=>Qf.push(e);function bS(){let e=[],t=[],i=[],r=[],a=[],s=[];for(let[h,c,u,d,g,_,p=.022]of Qf){let f=new B(h,c,u),m=new B(d,g,_),T=m.clone().sub(f).normalize(),w=new B(0,1,0).cross(T);w.length()<.1&&w.set(1,0,0),w.normalize();let y=T.clone().cross(w),A=e.length/3;for(let M of[f,m])for(let v=0;v<6;v++){let E=w.clone().multiplyScalar(Math.cos(v*1.0472)).addScaledVector(y,Math.sin(v*1.0472));e.push(M.x+E.x*p,M.y+E.y*p,M.z+E.z*p),t.push(E.x,E.y,E.z),i.push(.2,.2,.22,1),r.push(.5,.3,0,0),a.push(0,0)}for(let M=0;M<6;M++){let v=(M+1)%6;s.push(A+M,A+v,A+6+M,A+v,A+6+v,A+6+M)}}let o=new Pi,n=(h,c,u)=>o.setAttribute(h,new li(new Float32Array(c),u));n("position",e,3),n("normal",t,3),n("tint",i,4),n("kind",r,4),n("uv",a,2),o.setIndex(s);let l=gs({two:1});Ai(new Je(o,l))}var Fa=[],em=(e=0)=>{for(let t=0;t<40;t++){let i=Es(Xt),r=i.a0+wt+4+mt()*(i.len-2*wt-18),a=Es([-3.9,-1.6,1.6,3.9,-7.9,7.9]),s=ri(i,r,a);if(!(Math.abs(a)>7&&Na.some(o=>Math.abs((o[0]+o[1])/2-s.x)<9&&Math.abs((o[2]+o[3])/2-s.z)<9&&Array.from({length:5},(n,l)=>ri(i,r+l*2.1,a)).some(n=>n.x>o[0]-.5&&n.x<o[1]+.5&&n.z>o[2]-.5&&n.z<o[3]+.5)))&&!(Math.hypot(s.x-C.x,s.z-C.z)<e||Fa.some(o=>o.on&&Math.hypot(o.c[0].x-s.x,o.c[0].z-s.z)<16)))return{on:1,c:Array.from({length:5},(o,n)=>({...ri(i,r+n*2.1,a),y:.85,on:1}))}}return null};function tm(){Fa.length=0;for(let e=0;e<24;e++){let t=em(18);t&&Fa.push(t)}for(let e of rl)Fa.push({on:1,yard:1,c:Array.from({length:5},(t,i)=>{let r=3.2+i*1.9;return{x:e.x+e.fx*r,z:e.z+e.fz*r,y:1.9+1.25*(1-((i-1.6)/2.6)**2),on:1}})})}var x={ride:"foot",bike:-1,room:null,shift:null,track:null,tilt:0,lookT:0,stick:{x:0,y:0},coffee:0,mode:"menu",t:0,job:null,boost:1,coins:0,chain:0,chainT:0,zoneOut:null,chase:0,caught:0,hitT:0,near:new Map},Io=(e,t,i)=>({...ri(Xt[e],t,i*4.5),s:Xt[e],a:t,side:i}),Ge={mail:null,pup:null,pizza:Io(1,104,1),bank:Io(11,62,-1),garage:Io(13,74,1),race:{x:(Qe.x0+Qe.x1)/2,z:Qe.z0+15},taxi:null},qr=(e,t,i)=>{let r=null;for(let a=0;a<200;a++){let s=Es(Xt),o=s.a0+wt+6+mt()*(s.len-2*wt-12),n=Es([-1,1]),l={...ri(s,o,n*4.5),s,a:o,side:n},h=Math.hypot(l.x-e.x,l.z-e.z);if(!(h<t||h>i||Object.values(Ge).some(c=>c&&Math.hypot(c.x-l.x,c.z-l.z)<12))){r=l;break}}return r||Io(4,100,1)},Kc=(e,t)=>{let i=e,r=0;for(let a of al(e,t))r+=Math.abs(a.x-i.x)+Math.abs(a.z-i.z),i=a;return r+Math.abs(t.x-i.x)+Math.abs(t.z-i.z)},im=[[2,1],[2,0],[1,0],[0,0],[0,1],[1,1],[1,2],[2,2]].map(([e,t])=>({x:Zt[e],z:Wt[t]})).concat([{x:(Qe.x0+Qe.x1)/2,z:(Qe.z0+Qe.z1)/2}]),ES=[[54,90,"Gold"],[64,60,"Silver"],[80,35,"Bronze"]],na=(e,t)=>{Z.cash+=e,t&&(x.from=t),Z.earned+=Math.max(0,e),Ii()},rm,kt=(e,t=3200)=>{let i=ne("say");i.textContent=e,i.classList.add("on"),clearTimeout(rm),rm=setTimeout(()=>i.classList.remove("on"),t)},dr=(e,t=1)=>{let i=document.createElement("div");for(i.className="pop"+(t?"":" bad"),i.textContent=e,ne("pops").append(i),setTimeout(()=>i.remove(),1500);ne("pops").children.length>4;)ne("pops").firstChild.remove()},la=(e,t,i)=>{Z.seen[e]||(Z.seen[e]=1,kt(t,i||5200),Ii())},am=e=>{e?(Jt.lean.add(yt.R),yt.R.position.set(.31,.1,.52),yt.R.rotation.set(0,0,0),yt.R.scale.setScalar(.84)):(br.add(yt.R),yt.R.scale.setScalar(1),yt.R.rotation.set(0,0,0)),yt.in=e};function Pl(){Ge.taxi=null,Ge.taxi=qr(C,45,190),am(!1);let e=ri(Ge.taxi.s,Ge.taxi.a,Ge.taxi.side*7.9);yt.R.position.set(e.x,.15,e.z),yt.wait=1,yt.R.rotation.y=Math.atan2(-(Ge.taxi.x-e.x),-(Ge.taxi.z-e.z))}function Oo(){Ge.pup=null,Ge.pup=qr(C,40,170);let e=Ge.pup,t=Oc(e.s,e.a,e.side*7.9,.5);Object.assign(e,{x:t.x,z:t.z});let i=ri(e.s,t.a,e.side*9.1);ur.R.position.set(i.x,.15,i.z),ur.R.rotation.y=Math.atan2(-(e.x-i.x),-(e.z-i.z))}var sm=()=>Math.max(.78,1-(Z.jobs||0)*.02)*(Z.books.includes("time")?1.15:1);function $c(e){if(x.zoneOut=e,x.track=null,Pe.power(),e==="pizza"){let t=!Z.kinds.pizza,i=t?qr(C,45,85):qr(C,50,150),r=qr(i,60,170),a=qr(r,60,190),s=t?[i]:[i,r,a];x.job={kind:e,L:s,i:0,got:0,left:0,full:0},Jc(x.job,C,i),kt(C===$e?`${t?"A hot pizza":"Three hot pizzas"}! Get in your car and follow the arrow.`:"Three hot pizzas. Go through each light before they get cold!",5e3)}if(e==="mail"){let t=[],i=C,r=0;for(let a=0;a<6;a++){let s=qr(i,32,95);Object.assign(s,ri(s.s,s.a,s.side*8.1)),r+=Kc(i,s),t.push(s),i=s}x.job={kind:e,L:t,i:0,got:0},x.job.left=x.job.full=Math.round((r/6.4+16)*sm()),kt(C.bike?"Six letters. Ride past each blue light, on the road or on the pavement!":"Six letters. Take a bike from the stand and follow the arrow!",5e3)}if(e==="pup"){let t=Ge.pup,i=qr(t,45,120),r=Oc(i.s,i.a,i.side*(mt()<.5?7.7:8.6),.4),a=mt()*6.28,s=mt()*16;Object.assign(pt,{x:r.x,z:r.z,y:.15,h:mt()*6,on:1,bark:1}),x.job={kind:e,L:[t],i:0,stage:0,area:{x:r.x+Math.cos(a)*s,z:r.z+Math.sin(a)*s}},x.job.start=Math.hypot(r.x-C.x,r.z-C.z),kt('"My puppy ran away! Please look inside the pink circle on the map."',6e3),Pe.yip()}if(e==="taxi"){let t=qr(C,95,260);x.job={kind:e,L:[t],i:0,calm:100,left:0,full:0},Jc(x.job,C,t),am(!0),yt.hopIn=.5,kt('"Please drive nicely, I just had soup!" No crashes means a bigger tip.')}e==="race"&&(x.job={kind:e,L:im,i:0,t:-3,left:0},C.vx=C.vz=0,C.x=Ge.race.x,C.z=Ge.race.z,C.h=0,x.camSnap=1)}function Jc(e,t,i){e.left=e.full=Math.round((Kc(t,i)/9.5+9+(C===$e?14:0))*sm()),e.from=Kc(t,i)}function ka(e,t,i){let r=x.job;x.job=null,r.kind==="taxi"&&Pl(),r.kind==="pup"&&(pt.on=0,Oo()),e?(Er(r.kind==="pizza"||r.kind==="mail"?"":r.kind,1),Z.jobs++,Z.kinds[r.kind]=(Z.kinds[r.kind]||0)+1,na(t),dr("+"+dt(t)),Pe.win(),zo(C.x,2,C.z,60),kt(i,4200)):(Pe.bad(),kt(i,4200)),Ii()}function Ll(){let e=x.job,t=e.L[e.i];if(e.kind==="pizza"){let i=it(e.left/e.full,0,1),r=14+Math.round(12*Math.min(1,i*1.6));e.got+=r,e.i++,Pe.cash(),Er("pizza",1),zo(t.x,1.6,t.z,26),dr(i>.3?"Still hot! "+dt(r):"Warm\u2026 "+dt(r)),e.i===e.L.length?ka(1,e.got,(e.L.length>1?"All pizzas":"Pizza")+" delivered. You earned "+dt(e.got)+"."):Jc(e,C,e.L[e.i])}if(e.kind==="mail"){let i=e.left>0?6:3;e.got+=i,e.i++,Er("mail",1),Pe.coin(e.i),dr("+"+dt(i));let r=t.s,a=ri(r,t.a,t.side*9.7);if(x.fly={t:0,a:[C.x,C.y+.9,C.z],b:[a.x,.15,a.z]},e.i===e.L.length){let s=e.left>0?12:0;ka(1,e.got+s,`All letters delivered. ${dt(e.got)}${s?` plus ${dt(s)} for being on time.`:". Be faster next time for a bonus."}`)}}if(e.kind==="pup"&&ka(1,45,'"You found my puppy! Thank you, thank you!"'),e.kind==="taxi"){let i=Math.round(32*e.calm/100*(e.left>0?1:.3)),r=30+Math.round(e.from*.1);ka(1,r+i,`Fare ${dt(r)} plus a ${dt(i)} tip. ${e.calm>95?"A perfect ride!":e.calm>50?"A bit bumpy, but thanks.":"My soup! My poor soup!"}`)}if(e.kind==="race"&&(e.i++,Pe.coin(e.i%8),zo(t.x,2,t.z,24,[.3,1.2,1.1]),e.i===e.L.length)){let i=ES.find(a=>e.t<=a[0]),r=!Z.race||e.t<Z.race;r&&(Z.race=Math.round(e.t*10)/10),ka(1,i?i[1]:15,`${i?i[2]+"!":"Finished."} ${e.t.toFixed(1)} seconds.${r?" Your best time so far.":" Your best is "+Z.race.toFixed(1)+"."}`)}}var zo=(e,t,i,r,a)=>{for(let s=0;s<r;s++)za.spark(e+(mt()-.5)*2,t+mt()*1.5,i+(mt()-.5)*2,(mt()-.5)*8+C.vx*.7,mt()*6,(mt()-.5)*8+C.vz*.7,.17,1.2+mt()*.7,a||[[1.2,.3,.6],[.3,1.1,1],[1.2,.8,.2],[.7,.4,1.4]][s%4],{g:5,sq:1,drag:1.1})},ui={},qi={l:0,r:0,brake:0,boost:0},Rs=Ra,Qc={arrowup:"gas",w:"gas",arrowdown:"brake",s:"brake",arrowleft:"left",a:"left",arrowright:"right",d:"right"," ":"drift",shift:"boost"};addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=e.key.toLowerCase();if(t==="escape"||t==="p"){x.mode==="play"?nu(!0):["menu","light"].includes(ji.dataset.screen)||wr();return}if(ji.dataset.screen==="light"&&(t===" "||t==="enter")){e.preventDefault(),e.repeat||jc();return}if(x.mode==="play"){if(x.shift&&t>="1"&&t<="6"){Ff(+t-1);return}if((t==="e"||t==="f"||t==="enter")&&!e.repeat)return e.preventDefault(),iu();if(t==="j"&&!e.repeat)return Ul();Qc[t]&&(ui[Qc[t]]=1,e.preventDefault(),Rs&&(Rs=!1,ji.classList.remove("touch")))}}),addEventListener("keyup",e=>{let t=Qc[e.key.toLowerCase()];t&&(ui[t]=0)}),addEventListener("blur",()=>{x.stick.x=x.stick.y=0;for(let e in ui)ui[e]=0;for(let e in qi)qi[e]=0});for(let e of document.querySelectorAll("[data-t]")){let t=e.dataset.t,i=r=>a=>{if(a.preventDefault(),qi[t]=r,e.classList.toggle("down",!!r),r)try{e.setPointerCapture(a.pointerId)}catch{}};e.addEventListener("pointerdown",i(1));for(let r of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(r,i(0));e.addEventListener("contextmenu",r=>r.preventDefault())}addEventListener("pointerdown",e=>{e.pointerType==="touch"&&!Rs&&(Rs=!0,ji.classList.add("touch"))},!0),document.addEventListener("touchmove",e=>{x.mode==="play"&&e.preventDefault()},{passive:!1});{let e=ne("view"),t={},i=0,r=ne("stick"),a=r.firstElementChild,s=()=>{x.stick.x=x.stick.y=0,r.classList.remove("on"),r.style.left=r.style.top="",a.style.transform=""};e.addEventListener("pointerdown",o=>{if(x.mode!=="play"||x.ride!=="foot"||x.shift)return;let n=o.pointerType!=="mouse"&&o.clientX<innerWidth*.5&&o.clientY>innerHeight*.35&&!Object.values(t).some(l=>l.k==="walk")?"walk":"look";t[o.pointerId]={k:n,x:o.clientX,y:o.clientY};try{e.setPointerCapture(o.pointerId)}catch{}n==="walk"&&(r.classList.add("on"),r.style.left=o.clientX-60+"px",r.style.top=o.clientY-60+"px")}),e.addEventListener("pointermove",o=>{let n=t[o.pointerId];if(n)if(n.k==="walk"){let l=(o.clientX-n.x)/46,h=(o.clientY-n.y)/46,c=Math.hypot(l,h);c>1&&(l/=c,h/=c),x.stick.x=c<.14?0:l,x.stick.y=c<.14?0:h,a.style.transform=`translate(${l*40}px,${h*40}px)`}else Qt-=(o.clientX-n.x)*.0062,x.tilt=it(x.tilt+(o.clientY-n.y)*.004,-.5,.9),n.x=o.clientX,n.y=o.clientY,x.lookT=1.6});for(let o of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(o,n=>{let l=t[n.pointerId];l&&(delete t[n.pointerId],l.k==="walk"&&s())});x.idle=()=>{for(let o in t)delete t[o];s()}}var om=()=>{let e=it((ui.right?1:0)-(ui.left?1:0)+x.stick.x,-1,1),t=it((ui.brake?1:0)-(ui.gas?1:0)+x.stick.y,-1,1),i=Math.sin(Qt),r=Math.cos(Qt),a=ui.drift||qi.jump,s=a&&!x.jumped;return x.jumped=a,x.shift||x.busy?{x:0,z:0}:{x:e*r+t*i,z:-e*i+t*r,jump:s}},TS=()=>{if(x.exit)return{gas:0,brake:C.vf>.3?1:0,steer:0,drift:0,boost:0};let e=Rs,t=ui.brake||qi.brake,i=it((ui.left||qi.l?1:0)-(ui.right||qi.r?1:0),-1,1),r=ui.boost||qi.boost;r||(x.dry=0);let a=r&&x.boost>.02&&!x.dry&&!t;return r&&x.boost<=.02&&(x.dry=1),{gas:!t&&(ui.gas||e||a)?1:0,brake:t,steer:i,drift:!C.bike&&(ui.drift||e&&qi.brake&&i&&C.vf>7),boost:a}},Ba=0,eu=0,Fo=0,tu=(e,t,i,r)=>{if(e<1.6)return;if(C===$e){e>3&&($e.down=.9,dr("Ouch!",0),Pe.bump(.4),Ba=.4);return}let a=it(e/14,0,1);Ba=Math.max(Ba,a*.8),Pe.bump(a);for(let s=0;s<5+a*20;s++)za.spark(C.x-t*1.1,C.y+.5,C.z-i*1.1,t*4+(mt()-.5)*6,1+mt()*4,i*4+(mt()-.5)*6,.09,.5,[1.6,.9,.35],{g:10});if(e>3.2&&x.t-x.hitT>.7&&(x.hitT=x.t,x.chain=0,x.job?.kind==="taxi")){let s=Math.round(8+a*26);x.job.calm=Math.max(0,x.job.calm-s),yt.oops=.8,dr("Ouch! Tip \u2212"+s+"%",0)}};function nm(e){let t=[C,C===Ze?null:Ze];if(Ze.idle=C!==Ze,x.t+=e,x.mode!=="play"){Mf(oa,t,e,mt);return}Z.time+=e;let i=x.job;for(let o in Z.biz)Z.biz[o]=Math.min(jt[o].rate*5,Z.biz[o]+jt[o].rate*e/60);if(x.coffee>0&&(x.coffee-=e),x.lookT>0&&(x.lookT-=e),x.pend&&(x.pend.t-=e,x.pend.t<=0)){let o=x.pend.f;x.pend=null,o()}let r={gas:0,brake:0,steer:0};if(x.room){$e.top=x.coffee>0?5.6:4.6,Sf($e,om(),e,x.room.solid,.15),If(e),um(e),ru(e),x.offer=x.mode==="play"&&x.room&&!x.shift?Uf():null,x.k=r;return}if(C===$e){$e.top=x.coffee>0?7.6:5.9;let o=om();Sf($e,o,e),x.k=r,ll($e,Ze,e),Ze.vx=Ze.vz=0,Er("walk",$e.vf*e),$e.hopped&&Pe.jump(),$e.landed&&Pe.land()}else{let o=i?.kind==="race"&&i.t<0;o||(r=TS()),C.top=C.bike?9.6+(x.coffee>0?2:0):C.top,vf(C,r,e,tu),x.k=r,o&&(C.vx=C.vz=C.vf=0),x.exit&&Math.abs(C.vf)<1.3&&!C.air&&lm()}if(C.bike&&Er("bike",Math.abs(C.vf)*e),r.boost&&C.bike)x.boost=Math.max(0,x.boost-e*.3);else if(r.boost){x.boost=Math.max(0,x.boost-e*.36);let o=Math.sin(C.h),n=Math.cos(C.h),l=Math.cos(C.h),h=-Math.sin(C.h);for(let c of[-1,1])za.spark(C.x+o*1.95+l*c*.5,C.y+.28,C.z+n*1.95+h*c*.5,C.vx*.55+o*4,.3,C.vz*.55+n*4,.22,.16,[.35,.8,1.6],{g:0});x.whoosh||(x.whoosh=1,Pe.hover())}else x.whoosh=0,x.boost=Math.min(C.tank||1,x.boost+e*(C===Ze?.025:.1));let a=C===Ze&&!C.air&&Math.abs(C.vl)>2.6;if(Fo=$t(Fo,a?it((Math.abs(C.vl)-2)/6,0,1):0,.2),a&&(x.boost=Math.min(C.tank,x.boost+e*.13)),C===Ze&&!C.air&&Math.abs(C.vf)>7){for(let o of[-1,1])if(mt()<.35+Fo){let n=Math.sin(C.h)*1.4+Math.cos(C.h)*o*.8,l=Math.cos(C.h)*1.4-Math.sin(C.h)*o*.8;za.spark(C.x+n,C.y+.08,C.z+l,C.vx*.35+(mt()-.5)*2,1.2+mt()*1.8,C.vz*.35+(mt()-.5)*2,.1+Fo*.12,.45,[.16,.18,.28],{g:6})}}if(C.landed&&C!==$e&&(Pe.land(),Ba=Math.max(Ba,.25),C.landed>.45)){let o=Math.round(C.landed*6);na(o),Er("jump",1),dr("Jump! +"+dt(o)),x.boost=Math.min(C.tank,x.boost+.3),la("jump","Jumps earn money too. Longer flight, more euros.",3600)}Mf(oa,t,e,mt);for(let o of oa){let n=ll(C,o,e,tu);if(o.toot&&(o.toot=0,Math.hypot(o.x-C.x,o.z-C.z)<40&&Pe.horn()),n===void 0||C!==Ze){x.near.delete(o);continue}n<.85&&n>0&&Math.abs(C.vf)>11&&!x.near.has(o)&&x.t-x.hitT>.8?x.near.set(o,x.t):n>1.5&&x.near.get(o)&&(x.hitT<x.near.get(o)?(x.near.set(o,0),x.chain=Math.min(5,x.chain+1),x.chainT=6,na(x.chain),dr(`Close one! +${dt(x.chain)}`),Pe.coin(x.chain),x.boost=Math.min(C.tank,x.boost+.14)):x.near.set(o,0))}x.chainT>0&&(x.chainT-=e)<=0&&(x.chain=0),um(e),NS(e),CS(e);let s=C===Ze?1.7:C.bike?1.4:1.05;for(let o of Fa){let n=0;for(let l of o.c)if(l.on&&(n++,Math.abs(l.x-C.x)<s&&Math.abs(l.z-C.z)<s&&Math.abs(l.y-C.y-.6)<1.3)){l.on=0,n--,x.coins++,na(1),Er("coin",1),x.boost=Math.min(C.tank,x.boost+.035),x.cc=x.t-(x.ct||0)<.7?Math.min(7,(x.cc||0)+1):0,x.ct=x.t,Pe.coin(x.cc);for(let h=0;h<6;h++)za.spark(l.x,l.y,l.z,C.vx*.8+(mt()-.5)*4,1+mt()*3,C.vz*.8+(mt()-.5)*4,.15,.42,[1.7,1.05,.28],{g:5})}if(!n&&(o.on=0,o.back=(o.back||14)-e,o.back<=0))if(o.yard)aa(C.x,C.z)||(o.c.forEach(l=>l.on=1),o.on=1,o.back=0);else{let l=em(50);l&&(o.c=l.c,o.on=1,o.back=0)}}PS(e,i),ru(e),cm(),x.mode==="play"&&AS(),yt.hopIn>0&&(yt.hopIn-=e),yt.oops>0&&(yt.oops-=e)}var Ga=(e,t)=>e&&Math.hypot(e.x-C.x,e.z-C.z)<(C===$e?t*.92:t)&&!C.air,wS={car:()=>{C=Ze,x.ride="car"},foot:()=>{C=$e,x.ride="foot",x.bike=-1}};function ko(e,t){if(x.exit=0,x.jumped=1,x.idle?.(),e==="bike"){let i=C=jr[t];if(x.ride="bike",x.bike=t,Math.hypot(i.x-i.home[0],i.z-i.home[1])<.1){i.x-=Math.sin(i.h)*-.75,i.z-=Math.cos(i.h)*-.75;let r=[1,-1].map(a=>i.h+a*Math.PI/2).sort((a,s)=>Math.abs(Vi(a-Qt))-Math.abs(Vi(s-Qt)));i.h=r[0]}}else wS[e]();for(let i of[Ze,...jr])i.vx=i.vz=i.vf=i.vl=i.steer=0,i.lx=1e9;$e.lx=1e9,ji.dataset.ride=x.ride,x.k=null,e!=="foot"&&(Pe.start_?.(),Qt=C.h)}function lm(){let e=C,t=Math.cos(e.h),i=-Math.sin(e.h),r=e.bike?.75:1.55,a=(s,o)=>[La,Na].some(n=>n.some(l=>s>l[0]-.34&&s<l[1]+.34&&o>l[2]-.34&&o<l[3]+.34));for(let[s,o]of[[-r,0],[r,0],[-r,1.6],[r,1.6],[0,2.9],[0,-2.9]]){let n=e.x+t*s+Math.sin(e.h)*o,l=e.z+i*s+Math.cos(e.h)*o;if(!a(n,l)){ko("foot"),Object.assign($e,{x:n,z:l,y:sa(n,l).y,h:e.h,vx:0,vz:0,air:!1,down:0}),Pe.click(),x.job?.kind==="taxi"&&(x.job.wait=1);return}}x.exit=0,kt("There is no room to get out here. Move a little.")}function AS(){if(x.offer=null,C!==$e){if(x.job&&["taxi","race"].includes(x.job.kind))return;x.offer=[C.bike?"Get off":"Get out",()=>{x.exit=1},1];return}Wc($e);let e=-1,t=2;jr.forEach((s,o)=>{let n=Math.hypot(s.x-$e.x,s.z-$e.z);n<t&&(t=n,e=o)});let i=Math.hypot(Ze.x-$e.x,Ze.z-$e.z),r=ml.door,a=r?Math.hypot(r.x-$e.x,r.z-$e.z):9;r&&a<t&&!(x.leftT&&x.t-x.leftT<.4)?x.offer=["Go in: "+jt[r.kind].n,()=>Df(r)]:e>=0?x.offer=["Ride this bike",()=>{Pe.click(),ko("bike",e)}]:i<3.1&&(x.offer=["Get in the car",()=>{Pe.click(),ko("car")}])}var RS=()=>jr.reduce((e,t)=>Math.hypot(t.x-C.x,t.z-C.z)<Math.hypot(e.x-C.x,e.z-C.z)?t:e);function iu(){x.mode==="play"&&x.offer&&!x.busy&&x.offer[1]()}ne("act").addEventListener("click",iu);function hm(){let e=Xt.map(r=>({q:r,d:Math.abs((r.ax==="x"?C.z:C.x)-r.c)+Math.max(0,r.a0+wt-(r.ax==="x"?C.x:C.z),(r.ax==="x"?C.x:C.z)-r.a1+wt)})).sort((r,a)=>r.d-a.d)[0].q,t=it((e.ax==="x"?C.x:C.z)+4,e.a0+wt+3,e.a1-wt-3),i=Math.sign((e.ax==="x"?C.z:C.x)-e.c)||1;Object.assign(Ze,{...ri(e,t,i*5.5),y:0,h:e.ax==="x"?-Math.PI/2*i:i>0?0:Math.PI,vx:0,vz:0,vf:0,air:!1,pitch:0,roll:0}),kt("Your car is waiting at the side of the road.")}var ha=[["Walk to the pizza light",()=>Ge.pizza,()=>x.job?.kind==="pizza"||Z.kinds.pizza],["Deliver the pizza",()=>Ge.pizza,()=>Z.kinds.pizza],["Deliver letters by bike",()=>Ge.mail,()=>Z.kinds.mail],["Go into a coffee shop",()=>gl("cafe",C),()=>x.room?.kind==="cafe"||Z.kinds.cafe],["Work a shift in the coffee shop",()=>gl("cafe",C),()=>Z.kinds.cafe],["Pay some money to the bank",()=>Ge.bank,()=>Z.paid>0]];function cm(){let e=ha[Z.step];!e||!e[2]()||(Z.step++,Z.step>1&&(na(10),setTimeout(()=>dr("Step done! +\u20AC10"),900)),Z.step===ha.length?x.pend={t:5,f:()=>kt("You know the city now. Open Jobs to see every way to earn, and today's missions.",6500)}:Z.step>1&&(x.pend={t:4.4,f:()=>kt("Next: "+ha[Z.step][0].toLowerCase()+". Follow the arrow.",5e3)}),Ii())}function CS(e){let t=x.job;if(!pt.on||t?.kind!=="pup")return;let i=Math.hypot(pt.x-C.x,pt.z-C.z);if(pt.seat=0,!t.stage){i<26&&(pt.bark-=e)<=0&&(pt.bark=1.1+i*.05,Pe.yip(it(1-i/30,.15,1))),i<(C===$e?2.4:3.6)&&Math.abs(C.vf)<7&&(t.stage=1,Pe.save(),zo(pt.x,.8,pt.z,20),kt("You found it! Bring the puppy home. It follows you.",5e3)),i<9&&(pt.h+=Vi(Math.atan2(-(C.x-pt.x),-(C.z-pt.z))-pt.h)*(1-Math.exp(-6*e)));return}if(C!==$e){pt.seat=1,pt.x=C.x,pt.z=C.z;return}i>25&&(pt.x=C.x+1,pt.z=C.z+1);let r=i>1.5?Math.min(7.5,(i-1.2)*4):0;i>.01&&(pt.x+=(C.x-pt.x)/i*r*e,pt.z+=(C.z-pt.z)/i*r*e,pt.h+=Vi(Math.atan2(-(C.x-pt.x),-(C.z-pt.z))-pt.h)*(1-Math.exp(-8*e))),pt.v=r}function PS(e,t){if(x.zoneOut){let i=Ge[x.zoneOut];(!i||Math.hypot(i.x-C.x,i.z-C.z)>8)&&(x.zoneOut=null)}if((x.chase||t&&!Z.won&&Z.due<60)&&Ga(Ge.bank,4.6)&&x.zoneOut!=="bank"&&Math.abs(C.vf)<9)return Vo();if(t){if(t.kind==="race"){if(t.t+=e,t.t<0){Math.ceil(-t.t)!==t.beep&&(t.beep=Math.ceil(-t.t),Va(t.beep||"Go!"),Pe.beep());return}t.go||(t.go=1,Va("Go!"),Pe.beep(1)),Ga(t.L[t.i],8.5)&&Ll();return}if(t.kind==="pup"){t.stage&&Ga(Ge.pup,4.4)&&Ll();return}if(t.left-=e,t.kind==="mail"){Ga(t.L[t.i],3.6)&&(C===Ze?la("mail1","Letters go by bike. Park the car and take one."):Ll());return}if(t.left<=0&&t.kind==="pizza"&&t.left<-20)return ka(t.got>0,t.got,t.got?"The last pizzas went cold, but you keep "+dt(t.got)+".":"The pizzas went cold. Try again, and use boost!");Ga(t.L[t.i],4.4)&&(t.kind==="pizza"||Math.abs(C.vf)<2.5?Ll():la("stop","Brake and stop inside the light to let your passenger out."));return}if(!x.chase){for(let i of["pizza","race","mail","pup","bank","garage"])if(i!==x.zoneOut&&Ga(Ge[i],i==="mail"||i==="pup"?3.4:4.2)){if(i==="race"&&C!==Ze){la("race0","The race is for cars. Come back with yours.");continue}if(i==="mail"&&C===Ze){la("mail0","Letters go by bike. Get out and take one from the stand.");continue}if(i==="pup"&&Math.abs(C.vf)>7)continue;if(i==="bank"||i==="garage"){if(Math.abs(C.vf)>9){la("slow","Slow down inside the light to go in.");continue}i==="bank"?Vo():vm();return}$c(i);return}x.zoneOut!=="taxi"&&Ga(Ge.taxi,4.6)&&(C!==Ze?la("taxi0","Passengers want a car. Come back with yours."):Math.abs(C.vf)<2.5?$c("taxi"):la("stop2","Stop inside the yellow light to pick up a passenger."))}}var Va=e=>{let t=ne("big");t.textContent=e,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")};function ru(e){if(Z.won)return;if(x.chase)return LS(e);if(!Z.jobs&&!x.job)return;let t=Z.due;Z.due-=e,t>30&&Z.due<=30&&(kt(`Your ${dt(Ts)} payment is due in 30 seconds. The bank is the green light.`),Pe.beep()),Z.due<=0&&(x.chase=1,x.chaseT=0,x.caught=0,Pe.play("chase"),Pe.bad(),Va("Payment missed!"),kt("The debt collectors are after you. Get to the bank, lose them, or hide in a shop!",4500),Oa.slice(0,Z.missed?2:1).forEach((i,r)=>{let a=Ut.filter(s=>{let o=Math.hypot(s.x-C.x,s.z-C.z);return o>60&&o<170}).sort(()=>mt()-.5)[r]||Ut[r];Object.assign(i,{x:a.x,z:a.z,y:0,h:Math.atan2(-(C.x-a.x),-(C.z-a.z)),vx:0,vz:0,live:!0,think:0,path:null}),i.m.visible=!0}),Z.missed=(Z.missed||0)+1)}function Cs(e){x.chase=0,x.caught=0;for(let t of Oa)t.live=!1,t.m.visible=!1;Z.due=e,Pe.play("city"),Ii()}function LS(e){if(x.chaseT+=e,x.room){x.hidT+=e,x.hidT>7&&!x.shift&&(Z.debt+=25,Cs(90),Va("They are gone!"),kt("Good hiding place. The missed payment added a \u20AC25 late fee to your debt.",5e3));return}x.hidT=0;let t=1e9;for(let i of Oa)if(i.live){let r=KM(i,C,e,C===Ze?14.6+Z.engine*1.5:C.bike?10:7);t=Math.min(t,r),ll(C,i,e,tu);for(let a of oa)ll(i,a,e)}if(x.near_=t,x.caught=it(x.caught+(t<(C===Ze?4.6:2.6)&&Math.abs(C.vf)<6.5?e/2.2:-e*.5),0,1),x.caught>=1){let i=Math.min(Z.cash,150),r=40;Z.cash-=i,Z.debt+=r-i,Z.debt<=0&&(Z.debt=0),Cs(Ia),eu=1,Pe.crash(),Va("Caught!"),kt(`They took ${dt(i)} for the debt and added a ${dt(r)} collection fee.`,5e3),Z.debt||cu()}else(x.chaseT>(C===Ze?55:40)||t>120&&x.chaseT>14)&&(Z.debt+=25,Cs(75),Va("You lost them!"),kt("They will be back. The missed payment added a \u20AC25 late fee to your debt.",5e3))}function um(e){for(let t of El){let i=t.w||(t.w={x:0,z:0}),r=t.s,a=ri(r,t.a,t.side*t.off);i.x=a.x,i.z=a.z;let s=Math.hypot(i.x-C.x,i.z-C.z);if(s>90){if(t.r.R.visible=!1,s>130||mt()<.004)for(let u=0;u<12;u++){let d=Es(Xt),g=d.a0+wt+4+mt()*(d.len-2*wt-8),_=Es([-1,1]),p=ri(d,g,_*8.6),f=Math.hypot(p.x-C.x,p.z-C.z);if(f>45&&f<85&&!aa(p.x,p.z)){t.s=d,t.a=g,t.side=_;break}}continue}let o=r.a0+wt+1,n=r.a1-wt-1;t.cheer>0?t.cheer-=e:t.y<=.16&&(t.a+=t.dir*1.25*e,(t.a<o||t.a>n)&&(t.dir*=-1,t.a=it(t.a,o,n)));let l=Math.hypot(i.x-C.x-C.vx*.45,i.z-C.z-C.vz*.45),h=Math.abs((r.ax==="x"?C.z:C.x)-r.c);(l<2.8||s<2.4)&&h>5.6&&t.y<=.16&&Math.abs(C.vf)>1&&(t.vy=7.5,t.y=.2,Pe.jump(),t.a+=Math.sign((r.ax==="x"?i.x-C.x:i.z-C.z)||1)*.2),t.y>.15?(t.vy-=13*e,t.y+=t.vy*e,t.a+=Math.sign((r.ax==="x"?i.x-C.x:i.z-C.z)||1)*2.4*e,t.y<=.15&&(t.y=.15,s<14&&(t.cheer=1.4))):t.y=.15,s<9&&Math.abs(C.vf)>15&&t.cheer<=0&&mt()<.02&&(t.cheer=1.2),t.r.R.visible=s<75,t.r.R.position.set(i.x,t.y,i.z);let c=t.cheer>0?Math.atan2(-(C.x-i.x),-(C.z-i.z)):r.ax==="x"?t.dir>0?-Math.PI/2:Math.PI/2:t.dir>0?Math.PI:0;t.r.R.rotation.y+=Vi(c-t.r.R.rotation.y)*(1-Math.exp(-8*e)),t.r.R.visible&&t.r.update({mode:t.y>.2?"jump":t.cheer>0?"cheer":"run",speed:-2.6,dx:0},e,x.t+t.a)}}function NS(e){for(let t of Zc)if(!t.t&&Math.hypot(t.m.position.x-C.x,t.m.position.z-C.z)<1.5&&C.y<.8&&(t.t=8,t.vx=C.vx*1.1+(mt()-.5)*4,t.vz=C.vz*1.1+(mt()-.5)*4,t.vy=4+mt()*3,Pe.land()),t.t>0){t.t-=e;let i=t.m.position;t.vy-=16*e,i.x+=t.vx*e,i.y+=t.vy*e,i.z+=t.vz*e,i.y<.2&&(i.y=.2,t.vy=Math.abs(t.vy)*.35,t.vx*=.7,t.vz*=.7),t.m.rotation.x+=t.vz*e*1.2,t.m.rotation.z-=t.vx*e*1.2,t.t<=0&&(Math.hypot(t.x-C.x,t.z-C.z)<20?t.t=2:(t.t=0,i.set(t.x,.15,t.z),t.m.rotation.set(0,0,0)))}}var Qt=0,Ps=0,Tr=new B,Nl=new B;function dm(e,t,i){e.update({mode:"idle",speed:0,dx:0},t,x.t+i*3);let r=e.R.children[0].children[0],[a,s,o]=[r.children[0],r.children[1],r.children[2]],[n,l,h]=[a.children[1],a.children[2],a.children[3]];for(let d of[s,o])d.rotation.set(1.45,0,0),d.children[1].rotation.x=-1.15;r.rotation.set(.1,0,0),n.rotation.y=i?n.rotation.y:Ze.steer*.45,n.rotation.z=Ze.roll*-1.6;let c=i?0:Ze.steer,u=i&&(yt.oops>0||Ze.air);l.rotation.set(u?2.7:i?.5:1+c*.28,0,u?-.4:.1),h.rotation.set(u?2.7:i?.5:1-c*.28,0,u?.4:-.1),l.children[1].rotation.set(u?.2:.55,0,0),h.children[1].rotation.set(u?.2:.55,0,0)}function au(e){let t=x.t,i=Ze,r=C===Ze;Jt.g.visible=!x.room,Jt.g.position.set(i.x,i.y,i.z),Jt.g.rotation.set(0,i.h,0,"YXZ");let a=r?Math.sin(t*31)*.0035*(x.k?.gas?1:.5):0;Jt.lean.position.y=-Math.sin(i.bob*3)*.045*i.bob+a,Jt.lean.rotation.set(i.pitch,0,i.roll,"YXZ"),(i.air||i.on)&&(Jt.g.rotation.x=i.pitch,Jt.lean.rotation.x=0);for(let p of Yf)p.p.rotation.y=p.f?i.steer*.48:0,p.s.rotation.x=i.spin;let s=Wr.R,o=r?Jt.lean:C.bike?wl[x.bike].lean:br;if(s.parent!==o&&o.add(s),s.rotation.set(0,0,0),r)s.position.set(-.31,.1,.52),s.scale.setScalar(.84),dm(Wr,e,0);else if(C.bike){let p=it(Math.abs(C.vf)/4,0,1);x.ped=(x.ped||0)+C.vf*e*1.5*(x.k?.gas?1:0),s.scale.setScalar(1.18),s.position.set(0,.905-.53*1.18+.02,.3),Wr.update({mode:"idle",speed:0,dx:0},e,t),Wr.ride(C.steer,x.ped,p,x.k?.boost?1:0)}else{let p=$e,f=x.mode==="menu"||p.vf<.35;s.scale.setScalar(1),s.position.set(p.x,p.y,p.z),s.rotation.y=p.h,Wr.update({mode:p.down>0?"fall":p.air?"jump":x.mode==="menu"?"wave":f?"idle":"run",speed:p.vf*1.5,dx:0},e,t),Wr.footfall&&!p.air&&Pe.step(x.foot_=!x.foot_),x.shift&&Wr.hold(1)}jr.forEach((p,f)=>{let m=wl[f],T=Math.hypot(p.x-C.x,p.z-C.z),w=!x.room&&T<70;if(m.g.visible=w,!w)return;let y=p===C;m.g.position.set(p.x,p.y,p.z),m.g.rotation.y=p.h,m.g.rotation.x=p.air||p.on?p.pitch:0,m.lean.rotation.z=y?p.roll:p.home&&Math.abs(p.x-p.home[0])<.01?0:-.16,m.turn.rotation.y=y?p.steer*.5:p.home&&Math.abs(p.x-p.home[0])<.01?0:.5,m.wh[0].rotation.x=m.wh[1].rotation.x=p.spin,m.ped.rotation.x=y?-(x.ped||0):0});for(let p of Jf)p.visible=!x.room&&Math.hypot(p.position.x-C.x,p.position.z-C.z)<90;if(yt.in)dm(yt,e,1),yt.R.position.y=.1+Math.max(0,Math.sin(it(yt.hopIn/.5,0,1)*Math.PI))*.8,yt.R.visible=!0;else{let p=Math.hypot(yt.R.position.x-C.x,yt.R.position.z-C.z);yt.R.visible=p<80,yt.R.visible&&yt.update({mode:"wave",speed:0,dx:0},e,t)}bl.visible=x.job?.kind==="pizza",Ti.begin(),Tl.begin(),ur.R.visible=!x.room&&Math.hypot(ur.R.position.x-C.x,ur.R.position.z-C.z)<75,ur.R.visible&&(ur.update({mode:x.job?.kind==="pup"&&x.job.stage?"cheer":"wave",speed:0,dx:0},e,t+2),Ti.put(ur.R.position.x,.17,ur.R.position.z,.9,.9,.6));{let p=pt,f=p.on&&!x.room,m=p.g;if(m.visible=f,f){let T=p.seat?null:p.v||0,w=p.seat?r?Jt.lean:wl[x.bike]?.lean||br:br;m.parent!==w&&w.add(m),p.seat?(r?m.position.set(.31,.52,.3):m.position.set(0,.8,.6),m.rotation.set(0,0,0),m.scale.setScalar(r?1.1:1)):(m.position.set(p.x,sa(p.x,p.z).y+(T>1?Math.abs(Math.sin(t*13))*.12:0),p.z),m.rotation.set(0,p.h,0),m.scale.setScalar(1.25),Ti.put(p.x,.17,p.z,.7,.8,.6)),p.tail.rotation.z=Math.sin(t*15)*.7}}if(x.fly){let p=x.fly;p.t+=e*2;let f=Math.min(1,p.t);No.visible=p.t<5,No.position.set($t(p.a[0],p.b[0],f),$t(p.a[1],p.b[1],f)+Math.sin(f*Math.PI)*1.4,$t(p.a[2],p.b[2],f)),No.rotation.y=f*7,p.t>5&&(x.fly=null)}x.room&&Of(e,t,Ti),C===$e&&Ti.put($e.x,(x.room?.15:sa($e.x,$e.z).y)+.018,$e.z,.85,.85,.7/(1+$e.y*.6)),x.room||jr.forEach(p=>{Math.hypot(p.x-C.x,p.z-C.z)<60&&Ti.put(p.x,sa(p.x,p.z).y+.018,p.z,.7,1.9,.6,p.h)}),x.room||Ti.put(i.x,sa(i.x,i.z).y+.02,i.z,2.5,4.7,.85/(1+(i.y>.3?i.y:0)),i.h);let n=(p,f,m,T,...w)=>{let y=Math.sin(p.h),A=Math.cos(p.h);Tl.put(p.x+y*f+A*m,(p.y||0)+T,p.z+A*f-y*m,...w)};if(r)for(let p of[-.6,.6])n(i,-1.95,p,.57,.8,1,.9,.7,.8);let l=x.k?.brake||!x.k?.gas&&x.mode==="play";if(r)for(let p of[-.53,.53])n(i,1.98,p,.6,l?1.1:.55,1.4,.05,.04,l?1.1:.55);{let p=C,f=p.bike?.6:1.6;p.bike&&(n(p,-.45,0,.8,.7,1,.92,.75,.8),n(p,.62,0,.66,.4,1.3,.05,.04,.7)),bt.headP.value.set(p.x-Math.sin(p.h)*f,p.y+.75,p.z-Math.cos(p.h)*f),bt.headD.value.set(-Math.sin(p.h),-.1+p.pitch,-Math.cos(p.h)).normalize(),bt.headK.value=p===Ze?1:p.bike?.55:0}oa.forEach((p,f)=>{let m=Kf[f],T=Math.hypot(p.x-C.x,p.z-C.z);if(m.visible=T<150,!!m.visible&&(m.position.set(p.x,0,p.z),m.rotation.set(0,p.h,p.tilt,"YXZ"),Ti.put(p.x,.02,p.z,p.w*2.5,p.l*2.35,.85,p.h),T<100)){let w=p.kind==="bus"?.82:p.kind==="van"?.86:.6,y=p.w*.72;for(let A of[-y,y])n(p,-p.l+.02,A,w,.8,1,.9,.72,.8),n(p,p.l+.02,A,p.kind==="bus"?.95:p.kind==="van"?1:.68,p.brake?1:.5,1.4,.05,.04,p.brake?1:.5)}});let h=0;for(let p of Oa)if(p.live){p.m.position.set(p.x,p.y,p.z),p.m.rotation.set(p.pitch*.6,p.h,p.roll,"YXZ"),Ti.put(p.x,.02,p.z,2.5,5.8,.85,p.h);let f=Math.floor(t*5)%2;n(p,-2.2,f?.7:-.7,2.6,3.4,1.8,.16,.06,1.2);for(let m of[-.76,.76])n(p,-2.52,m,.86,1,1,.9,.72,.9);h||(h=1,bt.copP.value.set(p.x,2.7,p.z),bt.copC.value.setRGB(f?3.4:1.2,.1,f?.1:.5))}h||bt.copC.value.setRGB(0,0,0);for(let p of El)p.r.R.visible&&p.w&&Ti.put(p.w.x,.17,p.w.z,.9,.9,.6/(1+p.y));!yt.in&&yt.R.visible&&Ti.put(yt.R.position.x,.17,yt.R.position.z,.9,.9,.6);for(let p of Zc)p.m.position.y<.5&&Ti.put(p.m.position.x,.17,p.m.position.z,.7,.7,.6);let c=0,u=t*3.4;for(let p of Fa)if(p.on)for(let f of p.c)f.on&&c<80&&Math.hypot(f.x-C.x,f.z-C.z)<75&&(ws.setMatrixAt(c++,gS.compose(wi.set(f.x,f.y+Math.sin(t*3+f.x+f.z)*.05,f.z),vS.setFromAxisAngle(xS,u+(f.x+f.z)*.22),_S)),f.y<1.2&&Ti.put(f.x,.021,f.z,.8,.5,.42));ws.count=c,ws.instanceMatrix.needsUpdate=!0;let d=x.job,g={};if(!(x.room||x.mode==="menu"))if(d)d.kind!=="pup"?g[{race:"race",taxi:"taxi",mail:"letter",pizza:"drop"}[d.kind]]=d.L[d.i]:d.stage&&(g.pup=Ge.pup),d.kind==="race"&&d.L[d.i+1]&&(g.next=d.L[d.i+1]),(x.chase||!Z.won&&Z.due<60)&&(g.bank=Ge.bank);else if(x.chase)g.bank=Ge.bank;else for(let p in Ge)g[p]=Ge[p];if(!x.room&&x.mode!=="menu"&&d?.kind!=="race"){let p=Wc(C);for(let f in p)g["d_"+f]=p[f]}for(let p in Lo){if(p==="exit"||p==="talk")continue;let f=g[p],m=Lo[p],T=p.startsWith("d_");m.visible=!!f,f&&(m.position.set(f.x,T||aa(f.x,f.z,8)||p==="letter"||p==="pup"?.15:0,f.z),m.userData.pulse.value=(p===x.zoneOut?.35:T?.6:1)*it(Math.hypot(f.x-zt.position.x,f.z-zt.position.z)/14,.25,1),m.userData.face.position.y=m.userData.y+Math.sin(t*2.2)*(T?.06:.18))}x.track&&Math.hypot(x.track.x-C.x,x.track.z-C.z)<5&&(x.track=null);let _=ha[Z.step];if(x.goal=x.room?null:x.chase?Ge.bank:d?d.kind==="pup"&&!d.stage?null:d.kind==="mail"&&!C.bike?RS():d.kind==="pizza"&&C===$e&&Math.hypot(d.L[d.i].x-C.x,d.L[d.i].z-C.z)>25&&Math.hypot(Ze.x-C.x,Ze.z-C.z)<70?Ze:d.L[d.i]:Z.won?x.track:Z.jobs&&Z.due<45&&Z.cash>=Ts?Ge.bank:x.track||(_?_[1]():Z.cash>=250?Ge.bank:null),Xr.visible=!!x.goal&&x.mode==="play"&&Math.hypot(x.goal.x-C.x,x.goal.z-C.z)>(C===$e?2.6:7),Xr.visible){x.wayT=(x.wayT||0)-e,(x.wayT<=0||Math.hypot(x.goal.x-(x.wayG?.x||0),x.goal.z-(x.wayG?.z||0))>1)&&(x.wayT=.4,x.wayG=x.goal,x.way=al(C,x.goal));let p=x.way[0]||x.goal,f=Math.atan2(-(p.x-C.x),-(p.z-C.z));Xr.rotation.y+=Vi(f-Xr.rotation.y)*(1-Math.exp(-10*e)),Xr.scale.setScalar(C===$e?.62:C.bike?.75:1),Xr.position.set(C.x,C.y+(C===$e?2:C.bike?2.35:2.75)+Math.sin(t*4)*.06,C.z),Xr.material.uniforms.col.value.set(...x.chase?[.2,1.5,.5]:d?{race:[.2,1.4,1.3],taxi:[1.6,1.05,.1],mail:[.3,.8,1.8],pup:[1.6,.5,1]}[d.kind]||[1.7,.5,.12]:x.goal===Ge.bank?[.2,1.5,.5]:x.goal===Ge.mail?[.3,.8,1.8]:x.goal===Ge.pizza?[1.7,.5,.12]:[1.7,1.15,.2])}else x.way=null,x.wayT=0;Ti.end(),Tl.end(),za.step(e),ys.position.x=zt.position.x,ys.position.z=zt.position.z,x.room||wo.material.uniforms.drift.value.set(C.vx,0,C.vz)}function su(e){bt.time.value=x.t+20,Ba*=Math.exp(-5*e),eu*=Math.exp(-1.6*e);let t=C,i=zt.aspect<.8,r=t===$e,a=r?0:it((Math.abs(t.vf)-8)/18,0,1),s=Math.abs(t.vf)>3&&!t.air?Math.atan2(-t.vx,-t.vz):t.h,o=t.vf<-1.5?t.h:t.h+Vi(s-t.h)*.35;if(r){let f=Vi(t.h-Qt);x.camSnap?Qt=x.room?0:t.h:x.lookT<=0&&t.vf>.6&&!x.room&&(Qt+=f*(1-Math.exp(-1.5*Math.max(0,Math.cos(f*.5)**2)*e))),x.tilt*=x.lookT>0?1:Math.exp(-1.5*e)}else Qt+=Vi(o-Qt)*(1-Math.exp(-(x.camSnap?1e3:4.6)*e));let n=(r?i?4.9:4.2:t.bike?i?5.6:4.8:i?7.8:6.9)+a*.8,l=(r?(i?2.35:2)+x.tilt*2.2:t.bike?i?2.7:2.25:i?3.9:3)+a*.15,h=Math.sin(Qt),c=Math.cos(Qt),u=n;for(let f=1.5;f<=n;f+=.35){let m=t.x+h*f,T=t.z+c*f;if(La.some(w=>m>w[0]-.35&&m<w[1]+.35&&T>w[2]-.35&&T<w[3]+.35)){u=Math.max(2.2,f-.3);break}}x.r=u<(x.r||u)||x.camSnap?u:$t(x.r||u,u,1-Math.exp(-3*e)),u=x.r;let d=r?1.6:t.bike?3.4:5.5,g=r?i?.85:1.05:i?.7:1;Tr.set(t.x+h*u,t.y*.8+l+(n-u)*.25,t.z+c*u),Nl.set(t.x-h*d,t.y*.8+g,t.z-c*d);let _=(i?70:zt.aspect>1.5?54:60)+a*11+(x.k?.boost?5:0);if(x.room){let f=x.room,m=x.shift,T=x.camSnap?1:1-Math.exp(-5*e);_=i?66:zt.aspect>1.5?50:58;let w=t.x-f.x,y=t.z-f.z;if(x.rc||(x.rc=[new B,new B]),m)wi.set(f.x+.1,i?2.15:1.95,f.z+(i?1.5:-.35)),x.rc[0].lerp(wi,T),wi.set(f.x+(i?1.75:1.8),i?1:.95,f.z-2.75),x.rc[1].lerp(wi,T);else{let A=it(Vi(Qt),-.65,.65),M=i?4.3:3.8;Qt=A,wi.set(it(f.x+w*.8+Math.sin(A)*M,f.x-3.35,f.x+3.35),2.15+x.tilt,Math.min(t.z+Math.cos(A)*M,f.z+5.2)),x.rc[0].lerp(wi,T),wi.set(t.x-Math.sin(A)*1.2,i?.8:1,t.z-1.2),x.rc[1].lerp(wi,T)}Tr.copy(x.rc[0]),Nl.copy(x.rc[1]);for(let A of f.front)A.visible=Tr.z<f.z+2.2;f.step.visible=Tr.z>=f.z+2.2}if(x.camSnap=0,x.shift&&(wi.set(x.room.x+1.75,1.98,x.room.z-1.95).project(zt),zf((wi.x*.5+.5)*innerWidth,(.5-wi.y*.5)*innerHeight)),x.mode==="menu"||Ps<1){let f=1-Ps,m=f*f*(3-2*f),T=t.h+Math.PI-.78+Math.sin(x.t*.18)*.07,w=i?5:4.6,y=t.x+Math.sin(T)*w,A=t.z+Math.cos(T)*w,M=i?0:Math.cos(T)*-1.5,v=i?0:-Math.sin(T)*-1.5;Tr.lerp(wi.set(y,1.35,A),m),Tr.x+=Math.sin(m*Math.PI)*Math.cos(t.h)*3,Tr.z-=Math.sin(m*Math.PI)*Math.sin(t.h)*3,Nl.lerp(wi.set(t.x+M,i?-.15:.85,t.z+v),m),_=$t(_,i?56:46,m)}let p=Sl?0:Ba;zt.position.copy(Tr),zt.position.y+=Math.sin(x.t*47)*p*.22,zt.position.x+=Math.sin(x.t*61)*p*.16,zt.up.set(0,1,0),zt.lookAt(Nl),zt.rotateZ(Sl?0:t.steer*a*-.018),_=$t(zt.fov,_,x.mode==="menu"?1:1-Math.exp(-6*e)),Math.abs(zt.fov-_)>.01&&(zt.fov=_,zt.updateProjectionMatrix()),Ni.uniforms.rush.value=Sl||r?0:it((Math.abs(t.vf)-13)/11,0,1),Ni.uniforms.hurt.value=Math.max(eu*.8,x.chase?x.caught*.7:0),FM(Tr.x,Tr.z)}var DS=ne("map").getContext("2d"),Bo=150;ne("map").width=ne("map").height=Bo*2;var Dl={},pi=(e,t)=>{Dl[e]!==t&&(Dl[e]=t,ne(e).textContent=t)},ca=(e,t,i)=>{let r=e+t;Dl[r]!==!!i&&(Dl[r]=!!i,ne(e).classList.toggle(t,!!i))},ou=e=>Math.floor(e/60)+":"+String(Math.floor(e%60)).padStart(2,"0");function pm(){pi("cash",dt(Z.cash)),pi("debt",Z.won?"Debt free":dt(Z.debt)),pi("due",Z.won?"":x.chase?"Collectors are after you!":!Z.jobs&&!x.job?"Do a job to earn money":`${dt(Ts)} due in ${ou(Math.max(0,Z.due))}`),ca("due","hot",x.chase||Z.due<30),ne("paid").style.width=it(1-Z.debt/Wf,0,1)*100+"%",ne("fuel").style.width=it(x.boost/C.tank,0,1)*100+"%",pi("kmh",String(Math.round(Math.abs(C.vf)*4.6)));let e=x.job;if(ca("job","on",e||x.chase||x.shift),x.shift)ca("job","red",x.shift.t<8),pi("jt",`Shift: ${x.shift.n} served, ${dt(x.shift.got)}`),pi("jv",Math.ceil(x.shift.t)+" s"),ne("jb").style.width=it(x.shift.t/45,0,1)*100+"%";else if(x.chase)pi("jt",x.room?"Hiding from the collectors":"Lose the collectors"),pi("jv",x.near_<1e6&&!x.room?Math.round(x.near_)+" m away":""),ne("jb").style.width=x.caught*100+"%",ca("job","red",1);else if(e)if(ca("job","red",e.left!==void 0&&e.kind!=="race"&&e.left<6),e.kind==="race")pi("jt",`Race: gate ${Math.min(e.i+1,e.L.length)} of ${e.L.length}`),pi("jv",Math.max(0,e.t).toFixed(1)+" s"),ne("jb").style.width=e.i/e.L.length*100+"%";else if(e.kind==="pup"){let o=Math.hypot(pt.x-C.x,pt.z-C.z);pi("jt",e.stage?"Bring the puppy home":o<12?"Very close! Look around":o<28?"Close. Listen for it":"Find the puppy"),pi("jv",e.stage?"\u20AC45":""),ne("jb").style.width=(e.stage?100:it(1-o/110,.04,1)*100)+"%"}else pi("jt",e.kind==="pizza"?e.L.length>1?`Pizza ${e.i+1} of ${e.L.length}`:"Hot pizza":e.kind==="mail"?`Letter ${e.i+1} of 6`:`Passenger: tip ${e.calm}%`),pi("jv",e.left>0?Math.ceil(e.left)+" s":e.kind==="pizza"?"Getting cold!":"Late"),ne("jb").style.width=it(e.left/e.full,0,1)*100+"%";ca("quitjob","on",e&&!x.chase);let t=x.offer;ca("act","on",t),ca("act","calm",t&&t[2]),t&&pi("acl",x.exit?"Stopping":t[0]);let i=Ml(),r=ha[Z.step],a=!r&&i.m.find(o=>o[1]<cr[o[0]][1]);pi("nt",e||x.chase||x.shift||x.room?"":x.track?"Going to: "+x.track.name:r?"Next: "+r[0]:a?`Today: ${cr[a[0]][0]} (${Math.floor(a[1])}/${cr[a[0]][1]})`:"");let s=pl();if(pi("bagn",s?`Bag ${s}/${dl()}`:""),fm++,fm%2&&!x.room)return US()}var fm=0,Yi={mail:"#5aa8ff",pup:"#ff8ac4",pizza:"#ff7a3c",taxi:"#ffd23c",race:"#3cf0dc",bank:"#4dffa0",garage:"#b48bff"};function US(){let e=DS,t=1.9;e.setTransform(2,0,0,2,0,0),e.clearRect(0,0,Bo,Bo),e.save(),e.beginPath(),e.arc(75,75,73,0,7),e.clip(),e.fillStyle="rgba(14,10,34,.82)",e.fillRect(0,0,Bo,Bo),e.translate(75,86),e.rotate(Qt),e.scale(t/2.4,t/2.4),e.translate(-C.x,-C.z),e.lineCap="square",e.fillStyle="rgba(120,110,170,.30)",e.fillRect(Qe.x0,Qe.z0,Qe.x1-Qe.x0,Qe.z1-Qe.z0),e.strokeStyle="#6d63a6",e.lineWidth=13,e.beginPath();for(let r of Xt){let a=ri(r,r.a0),s=ri(r,r.a1);e.moveTo(a.x,a.z),e.lineTo(s.x,s.z)}if(e.stroke(),x.way){e.strokeStyle=x.chase?"#4dffa0":"#fff",e.lineWidth=5,e.lineJoin="round",e.beginPath(),e.moveTo(C.x,C.z);for(let r of x.way)e.lineTo(r.x,r.z);e.lineTo(x.goal.x,x.goal.z),e.stroke()}let i=(r,a,s,o)=>{let n=r.x-C.x,l=r.z-C.z,h=Math.hypot(n,l),c=82;h>c&&(n*=c/h,l*=c/h),e.fillStyle=a,e.beginPath(),e.arc(C.x+n,C.z+l,s,0,7),e.fill(),o&&(e.strokeStyle="#120c26",e.lineWidth=2.5,e.stroke())};if(x.job?.kind==="pup"&&!x.job.stage){let r=x.job.area;e.fillStyle="rgba(255,120,190,.34)",e.strokeStyle="#ff8ac4",e.lineWidth=3,e.beginPath(),e.arc(r.x,r.z,26,0,7),e.fill(),e.stroke(),Math.hypot(r.x-C.x,r.z-C.z)>70&&i(r,Yi.pup,9,1)}!x.job&&!x.chase&&C!==Ze&&i(Ze,"#fff",6,1),x.track&&i(x.track,"#ffd54d",9,1);for(let r of Oa)r.live&&i(r,Math.floor(x.t*5)%2?"#ff3b3b":"#fff",7,1);if(x.job&&x.chase&&i(Ge.bank,Yi.bank,9,1),x.job)(x.job.kind!=="pup"||x.job.stage)&&i(x.job.L[x.job.i],Yi[x.job.kind],9,1);else if(x.chase)i(Ge.bank,Yi.bank,9,1);else for(let r in Ge)Ge[r]&&i(Ge[r],Yi[r],8,1);e.restore(),e.save(),e.translate(75,86),e.rotate(Qt-C.h),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-9),e.lineTo(6.5,7),e.lineTo(0,3.5),e.lineTo(-6.5,7),e.fill(),e.restore(),e.strokeStyle="rgba(200,185,255,.55)",e.lineWidth=2,e.beginPath(),e.arc(75,75,73,0,7),e.stroke()}var Go=e=>{ji.dataset.screen=e},Ls=e=>{x.mode="stop",x.idle?.();for(let t in ui)ui[t]=0;for(let t in qi)qi[t]=0;Go(e),Pe.duck(!0),Pe.motor(0,-1,0,0)};function wr(){ji.classList.contains("ready")&&(Go("play"),x.mode="play",Pe.duck(!1),Ol=performance.now(),Ii())}function nu(e){e?(Ls("pause"),ne("resume").focus({preventScroll:!0})):wr()}var mm=["Debt grows while you wait. Paying more than the minimum clears it sooner and costs you less.","Interest is the price of borrowing. The smaller the debt, the less interest you pay.","Late fees make a debt bigger. Paying on time is the cheapest way.","Spending on something that helps you earn more can pay for itself. Spending on paint is just fun.","Keep a little cash back for surprises, so that a surprise does not become a new debt."];function Vo(e){!x.room&&!e&&(x.zoneOut="bank"),C.vx*=.2,C.vz*=.2,Ls("bank"),Pe.cash(),lu(),ne("btip").textContent=mm[(Z.jobs+(Z.missed||0))%mm.length],(ne("payall").disabled?ne("leave"):ne("payall")).focus({preventScroll:!0})}function lu(){ne("bd").textContent=dt(Z.debt),ne("bc").textContent=dt(Z.cash);let e=Math.min(Ts,Z.debt),t=Math.min(Z.cash,Z.debt);ne("paymin").textContent="Pay "+dt(e),ne("paymin").disabled=Z.cash<e||!Z.debt,ne("payall").textContent=t>0?"Pay "+dt(t):"No cash yet",ne("payall").disabled=t<=0,ne("paymin").hidden=t===e,ne("bn").textContent=Z.won?"You owe nothing. Well done.":`At least ${dt(e)} is due every ${Ia/60} minutes. If you pay less, the clock keeps running.`}function hu(e){if(e=Math.min(e,Z.cash,Z.debt),e<=0)return;Z.cash-=e,Z.debt-=e,Z.paid+=e,Er("pay",e),Pe.win();let t=e>=Math.min(Ts,Z.debt+e)||x.chase&&!Z.cash;if(Z.debt<=0)return Z.debt=0,x.chase&&Cs(Ia),cu();if(t){let i=Math.round(Z.debt*.02);Z.debt+=i,x.chase&&Cs(Ia),Z.due=Ia,ne("bn").textContent=`Thank you. Interest of ${dt(i)} (2%) was added to what is left. Next payment in ${ou(Ia)}.`;let r=ne("bn").textContent;lu(),ne("bn").textContent=r}else lu();Ii()}function cu(){Z.won=1,Ii(),Ls("win"),Pe.win(),ne("wt").textContent=ou(Z.time),ne("we").textContent=dt(Z.earned),ne("wj").textContent=Z.jobs,zo(C.x,3,C.z,160),ne("wgo").focus({preventScroll:!0})}function gm(e){let t=Math.floor(Z.biz[e]);Z.biz[e]-=t,na(t),t&&(Pe.cash(),dr("+"+dt(t)))}function IS(e,t,i){Z.jobs++,Z.kinds[e]=(Z.kinds[e]||0)+1,t&&(na(t),dr("+"+dt(t)),Pe.win()),kt(i,4600),cm(),Ii()}function Ul(){if(x.mode!=="play"||x.shift||x.busy)return;let e=Ml(),t=(o,n)=>({b:"Go",last:1,go(){let l=n();l&&(x.room&&Ss(),x.track={x:l.x,z:l.z,name:o},wr(),kt(`Follow the arrow to: ${o.toLowerCase()}.${x.job?" Finish your job first.":""}`))}}),i=o=>()=>gl(o,C),r=Object.keys(Z.biz),a=r.reduce((o,n)=>o+Math.floor(Z.biz[n]),0),s=Object.values(jt).filter(o=>o.biz).length;Xc({title:"Jobs",color:"#53f0d6",leave:"Back to the city",again:()=>OS(),rows:["Today's missions",...e.m.map(([o,n])=>{let[l,h,c]=cr[o];return{n:l,s:n>=h?"Done":`${Math.floor(n)} of ${h}, pays ${dt(c)}`,bar:n/h}}),"Ways to earn",{n:"Pizza delivery",s:"About \u20AC60. By car or bike.",dot:Yi.pizza,...t("Pizza delivery",()=>Ge.pizza)},{n:"Letters by bike",s:"About \u20AC48. Six stops.",dot:Yi.mail,...t("Letters by bike",()=>Ge.mail)},{n:"Coffee shop shift",s:"About \u20AC35. Serve the customers.",dot:jt.cafe.c,...t("Coffee shop",i("cafe"))},{n:"Taxi",s:"About \u20AC60. Drive gently for the tip.",dot:Yi.taxi,...t("Taxi passenger",()=>Ge.taxi)},{n:"Lost puppy",s:"\u20AC45. Look and listen.",dot:Yi.pup,...t("Lost puppy",()=>Ge.pup)},{n:"City race",s:"Up to \u20AC90. In the open yard.",dot:Yi.race,...t("City race",()=>Ge.race)},{n:"Buy and sell",s:"Buy goods here, sell them to the shops that need them.",dot:jt.market.c,...t("Mini market",i("market"))},{n:"Arcade machine",s:"Up to \u20AC30, every two minutes.",dot:jt.arcade.c,...t("Arcade",i("arcade"))},{n:"Own a shop",s:`You own ${r.length} of ${s}. The book shop is the cheapest, ${dt(jt.books.biz)}.`,dot:jt.books.c,...t("Book shop",i("books"))},"Your things",{n:"Your car",s:"Have it brought to you.",b:"Bring",last:1,off:C===Ze||x.room||x.job?.kind==="race",go(){hm(),wr()}},{n:"Garage",s:"A faster car, new paint.",dot:Yi.garage,...t("Garage",()=>Ge.garage)},{n:"Clothes shop",s:"New looks for your robot.",dot:jt.clothes.c,...t("Clothes shop",i("clothes"))},Z.phone?{n:"Pay the bank by phone",s:Z.won?"You owe nothing.":`You owe ${dt(Z.debt)}.`,b:"Open",last:1,off:Z.won,go:()=>Vo(1)}:{n:"Bank",s:"Pay the debt before the time runs out.",dot:Yi.bank,...t("Bank",()=>Ge.bank)},r.length?{n:"Your tills",s:Z.phone?"Collect everything with your phone.":"Visit your shops to collect, or buy a smartphone.",b:"Take "+dt(a),off:!Z.phone||!a,go(){r.forEach(gm)}}:null]})}var OS=()=>{x.mode="play",Ul(),x.mode="stop"};function vm(){x.zoneOut="garage",C.vx*=.2,C.vz*=.2,Ls("garage"),Pe.click(),uu(),ne("leave2").focus({preventScroll:!0})}function uu(){ne("gc").textContent=dt(Z.cash);let e=ne("ups");e.textContent="";for(let i in qf){let[r,a,s]=qf[i],o=Z[i],n=document.createElement("button"),l=o>=s.length;n.innerHTML=`<b>${r}</b><small>${a}</small><i>${s.map((h,c)=>`<u class="${c<o?"f":""}"></u>`).join("")}</i><em>${l?"Best":dt(s[o])}</em>`,n.disabled=l||Z.cash<s[o],n.onclick=()=>{Z.cash-=s[o],Z[i]++,Rl(),Pe.power(),Ii(),uu()},e.append(n)}let t=ne("paints");t.textContent="",jf.forEach(([i,...r],a)=>{let s=document.createElement("button"),o=Z.own.includes(a);s.style.setProperty("--c",`rgb(${r.map(n=>Math.round(Math.sqrt(n)*255))})`),s.setAttribute("aria-label",i+(o?"":", \u20AC20")),s.title=i,s.className=a===Z.paint?"sel":"",s.innerHTML=o?"":"<span>\u20AC20</span>",s.disabled=!o&&Z.cash<20,s.onclick=()=>{o||(Z.cash-=20,Z.own.push(a)),Z.paint=a,Rl(),Pe.click(),Ii(),uu(),Uc()},t.append(s)})}function du(){x.room&&Ss(),x.shift=null,ji.classList.remove("work"),ko("foot");let e=Ge.pizza.a-8,t=ri(Ge.pizza.s,e,7.7);Object.assign($e,{x:t.x,z:t.z,y:.15,h:Math.atan2(-(Ge.pizza.x-t.x),-(Ge.pizza.z-t.z)),vx:0,vz:0,vf:0,air:!1,down:0}),Object.assign(Ze,{...ri(Ge.pizza.s,e-5.2,5.5),y:0,h:-Math.PI/2,vx:0,vz:0,vf:0,vl:0,steer:0,air:!1,pitch:0,roll:0}),jr.forEach(i=>{[i.x,i.z,i.h]=i.home,i.y=.15}),Qt=$e.h,x.job=null,x.boost=1,x.chase=0,x.track=null,x.offer=null,pt.on=0}function pu(){let e=Z.jobs>0||Z.earned>0;ne("go").textContent=e?"Keep playing":"Play",ne("new").hidden=!e,ne("status").textContent=e?Z.won?`Debt free, with ${dt(Z.cash)} in your pocket.`:`You still owe ${dt(Z.debt)} and have ${dt(Z.cash)}.`:""}var Il=0;function fu(){!ji.classList.contains("ready")||x.mode==="play"||(Pe.start(),Pe.click(),Go("play"),x.mode="play",Il=1,Pe.play("city"),Z.step?kt(ha[Z.step]?"Next: "+ha[Z.step][0].toLowerCase()+". Follow the arrow.":"Open Jobs to see every way to earn.",5e3):kt(Rs?"Slide your left thumb to walk. Go to the orange light for your first job.":"Walk with WASD or the arrow keys. Go to the orange light for your first job.",7e3),Ol=performance.now())}ne("go").onclick=fu,ne("new").onclick=()=>{Z=Xf(),Ii(),Rl(),Cl(),Pl(),Oo(),tm(),pu(),fu()},ne("jobsb").onclick=()=>Ul(),ne("scx").onclick=wr,ne("lstop").addEventListener("pointerdown",e=>{e.preventDefault(),jc()}),ne("pause").onclick=()=>x.mode==="play"&&nu(!0),ne("resume").onclick=ne("leave").onclick=ne("leave2").onclick=ne("wgo").onclick=wr,ne("paymin").onclick=()=>hu(Ts),ne("payall").onclick=()=>hu(1e9),ne("quit").onclick=()=>{x.job&&x.job.kind==="taxi"&&Pl(),x.job?.kind==="pup"&&Oo(),x.chase&&Cs(60),Pe.stop(),Pe.duck(!1),du(),Ps=0,Il=0,x.mode="menu",pu(),Go("menu"),Ii()},ne("reload").onclick=()=>location.reload(),ne("quitjob").onclick=()=>{x.job&&ka(0,0,"Job dropped. Pick another one whenever you like.")},ne("unstick").onclick=()=>{if(x.room)return Ss(),wr();let e=Ut.slice().sort((t,i)=>Math.hypot(t.x-C.x,t.z-C.z)-Math.hypot(i.x-C.x,i.z-C.z))[0];Object.assign(C,{x:e.x+(C===Ze?0:8.2),z:e.z+(C===Ze?0:8.2),y:.15,vx:0,vz:0,air:!1}),wr()};for(let e of document.querySelectorAll(".mute"))e.onclick=()=>{let t=Pe.toggle();document.querySelectorAll(".mute").forEach(i=>{i.setAttribute("aria-pressed",!t),i.textContent=t?"Sound on":"Sound off"})};document.addEventListener("visibilitychange",()=>{document.hidden?(x.mode==="play"&&nu(!0),Pe.sleep(!0)):Pe.sleep(!1)}),addEventListener("resize",()=>{Jt&&xo()}),Rf({get G$(){return Z},S:x,foot:$e,get M$(){return Lo},quick:Ac,say:kt,pop:dr,big:Va,earn:na,keep:Ii,bank:Vo,stop:Ls,closeAll:wr,dressUp:Yc,outfit:Cl,collect:gm,worked:IS,track:Er,hide(){x.hidT=0,kt("They did not see you go in. Wait here a moment.",3500)}});var Ol=0,Ho=0,Wo=0;function _m(e){if(x.mode==="stop")return;Il&&(Ps=Sl?1:Math.min(1,Ps+e/1.3));let t=Math.max(1,Math.ceil(e/.02));for(let i=0;i<t&&(x.mode==="play"||x.mode==="menu");i++)nm(e/t);su(e),au(e),x.mode==="play"&&(pm(),Pe.motor(C===Ze?Math.abs(C.vf):0,C!==Ze?-1:x.k?.gas?1:0,C.air||C!==Ze?0:Fo,x.chase?it(1.2-x.near_/90,.15,1):0))}function xm(e){if(requestAnimationFrame(xm),!ji.classList.contains("ready"))return;let t=e-Ol;Ol=e;let i=it(t/1e3,.001,.05);x.mode!=="stop"&&(_m(i),Uc(),t<200&&(Ho=$t(Ho||t,t,.04),++Wo>70&&(Ho>24&&Ei.ratio>.62?(Ei.ratio=Math.max(.6,Ei.ratio*.86),xo(),Wo=0):Ho>27&&Ei.wet?(Ei.wet=!1,Wo=0):Ho<13&&Ei.ratio<Ei.max&&Wo>400&&(Ei.ratio=Math.min(Ei.max,Ei.ratio*1.1),xo(),Wo=0))))}var zS=["road_c","road_n","road_m","pave_c","pave_n","brick_c","brick_n","brickw_c","brickw_n","conc_c","conc_n","plast_c","plast_n","win_c","shop_c","sign_c","city_env"],ym=["street0","street1","street2"];async function FS(){try{let[e,t]=await Promise.all([Promise.all(ym.map(Cc)),Promise.all(["props","props_city","props_drive","props_life","props_wear"].map(Cc)),...zS.map(Rc),...ym.map(i=>Rc(i+"_lm"))]);SS(e,t),du(),Pl(),Oo(),xo(),pu(),x.k=null,su(.016),au(.016),ji.classList.add("ready"),ne("load").hidden=!0,Ac||setTimeout(Lf,2500)}catch(e){console.error(e),ne("loadt").textContent="The game did not finish loading. Check your connection and try again.",ne("reload").hidden=!1}}Ra&&ji.classList.add("touch"),Ac&&(window.game={dress:Cl,get camH(){return Qt},life:bf,act:iu,ways:Ul,ride:ko,getOff:lm,foot:$e,carB:Ze,bikes:jr,newPup:Oo,get pup(){return pt},STEPS:ha,bring:hm,S:x,get me(){return C},get G$(){return Z},step:nm,advance:_m,view:su,place:au,draw:Uc,camera:zt,Q:Ei,resize:xo,go:fu,start:$c,SPOT:Ge,get traffic(){return oa},get vans(){return Oa},K:ui,touchK:qi,spawn:du,bank:Vo,garage:vm,pay:hu,win:cu,closeAll:wr,money:ru,route:al,renderer:Li,GATES:im,rows:Fa,hud:pm,set intro(e){Ps=e,Il=1},set cam(e){Qt=e},stop:Ls,peds:El,U:bt,film:Ni}),Go("menu"),FS().then(()=>{location.hash!=="#test"&&requestAnimationFrame(xm)});/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
