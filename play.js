(()=>{var Wm=0,Mf=1,Xm=2;var Jo=1,qm=2,Pa=3,Ni=0,Cn=1,$t=2,Rr=0,La=1,Cr=2,bf=3,Sf=4,Ym=5;var Ir=100,$m=101,Zm=102,Km=103,Jm=104,jm=200,Qm=201,eg=202,tg=203,wf=204,Tf=205,ng=206,ig=207,sg=208,rg=209,ag=210,og=211,lg=212,cg=213,ug=214,xc=0,_c=1,yc=2,fa=3,vc=4,Mc=5,da=6,bc=7,Yc=0,hg=1,fg=2,Di=0,Ef=1,Af=2,Rf=3,Cf=4,If=5,Pf=6,Lf=7,cf="attached",dg="detached",Nf=300,os=301,Fs=302,jo=303,Qo=304,ni=1e3,Qn=1001,pa=1002,Pt=1003,Na=1004;var el=1005;var Yt=1006,$c=1007;var Ui=1008;var Fn=1009,Df=1010,Uf=1011,Da=1012,Zc=1013,xi=1014,In=1015,_i=1016,Kc=1017,Jc=1018,Pr=1020,Ff=35902,Of=35899,Bf=1021,zf=1022,ri=1023,Ai=1026,Fi=1027,jc=1028,Qc=1029,Os=1030,eu=1031;var tu=1033,tl=33776,nl=33777,il=33778,sl=33779,nu=35840,iu=35841,su=35842,ru=35843,au=36196,ou=37492,lu=37496,cu=37488,uu=37489,rl=37490,hu=37491,fu=37808,du=37809,pu=37810,mu=37811,gu=37812,xu=37813,_u=37814,yu=37815,vu=37816,Mu=37817,bu=37818,Su=37819,wu=37820,Tu=37821,Eu=36492,Au=36494,Ru=36495,Cu=36283,Iu=36284,al=36285,Pu=36286,Lu=2200,Nu=2201,pg=2202,fr=2300,dr=2301,mc=2302,uf=2303,cr=2400,ur=2401,_o=2402,Du=2500,mg=2501,kf=0,ol=1,Ua=2,gg=3200;var ll=0,xg=1,ls="",yt="srgb",wn="srgb-linear",yo="linear",Tt="srgb";var gc=7680;var _g=519,yg=512,vg=513,Mg=514,Hf=515,bg=516,Sg=517,Gf=518,Vf=519,Wf=35044;var Xf="300 es",ei=2e3,ma=2001;function Bx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var zx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zx.Float16Array=Float16Array);function kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wg(){let i=ga("canvas");return i.style.display="block",i}var Yp={},xa=null;function vo(...i){let e="THREE."+i.shift();xa?xa("log",e,...i):console.log(e,...i)}function Tg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=Tg(i);let e="THREE."+i.shift();if(xa)xa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Tg(i);let e="THREE."+i.shift();if(xa)xa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ti(...i){let e=i.join(" ");e in Yp||(Yp[e]=!0,Ue(...i))}function Eg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ag={[xc]:xc,[yc]:da,[vc]:vc,[fa]:Mc,[_c]:_c,[da]:yc,[bc]:bc,[Mc]:fa},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$p=1234567,po=Math.PI/180,pr=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function qf(i,e){return(i%e+e)%e}function Hx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gx(i,e,t){return i!==e?(t-i)/(e-i):0}function mo(i,e,t){return(1-t)*i+t*e}function Vx(i,e,t,n){return mo(i,e,1-Math.exp(-t*n))}function Wx(i,e=1){return e-Math.abs(qf(i,e*2)-e)}function Xx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $x(i,e){return i+Math.random()*(e-i)}function Zx(i){return i*(.5-Math.random())}function Kx(i){i!==void 0&&($p=i);let e=$p+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jx(i){return i*po}function jx(i){return i*pr}function Qx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function e_(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function cl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function t_(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $f(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var On={DEG2RAD:po,RAD2DEG:pr,generateUUID:yi,clamp:et,euclideanModulo:qf,mapLinear:Hx,inverseLerp:Gx,lerp:mo,damp:Vx,pingpong:Wx,smoothstep:Xx,smootherstep:qx,randInt:Yx,randFloat:$x,randFloatSpread:Zx,seededRandom:Kx,degToRad:Jx,radToDeg:jx,isPowerOfTwo:Qx,ceilPowerOfTwo:e_,floorPowerOfTwo:cl,setQuaternionFromProperEuler:t_,normalize:$f,denormalize:Yf},ed=class ed{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ed.prototype.isVector2=!0;var re=ed,qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let x=1-o;if(m<.9995){let b=Math.acos(m),S=Math.sin(b);x=Math.sin(x*b)/S,o=Math.sin(o*b)/S,l=l*x+h*o,c=c*x+d*o,u=u*x+p*o,f=f*x+_*o}else{l=l*x+h*o,c=c*x+d*o,u=u*x+p*o,f=f*x+_*o;let b=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=b,c*=b,u*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-o*d,e[t+2]=c*p+u*d+o*h-l*f,e[t+3]=u*p-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},td=class td{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lh.copy(this).projectOnVector(e),this.sub(Lh)}reflect(e){return this.sub(Lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};td.prototype.isVector3=!0;var D=td,Lh=new D,Zp=new qt,nd=class nd{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],x=s[6],b=s[1],S=s[4],v=s[7],R=s[2],M=s[5],g=s[8];return r[0]=a*_+o*b+l*R,r[3]=a*m+o*S+l*M,r[6]=a*x+o*v+l*g,r[1]=c*_+u*b+f*R,r[4]=c*m+u*S+f*M,r[7]=c*x+u*v+f*g,r[2]=h*_+d*b+p*R,r[5]=h*m+d*S+p*M,r[8]=h*x+d*v+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(e,t)),this}rotate(e){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-e)),this}translate(e,t){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nd.prototype.isMatrix3=!0;var Ze=nd,Nh=new Ze,Kp=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n_(){let i={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=ha(s.r),s.g=ha(s.g),s.b=ha(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wn]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:Kp,fromXYZ:Jp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Kp,fromXYZ:Jp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var rt=n_();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,Sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yr===void 0&&(Yr=ga("canvas")),Yr.width=e.width,Yr.height=e.height;let s=Yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i_=0,_a=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dh(s[a].image)):r.push(Dh(s[a]))}else r=Dh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var s_=0,Uh=new D,an=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=Yt,a=Ui,o=ri,l=Fn,c=i.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=yi(),this.name="",this.source=new _a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Nf;an.DEFAULT_ANISOTROPY=1;var id=class id{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(d+1)/2,R=(x+1)/2,M=(u+h)/4,g=(f+_)/4,w=(p+m)/4;return S>v&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=g/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=w/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-_)/b,this.z=(h-u)/b,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};id.prototype.isVector4=!0;var Mt=id,wc=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _a(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mo=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,n,s,r,a,o,l,c,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,d,p,_,m)}set(e,t,n,s,r,a,o,l,c,u,f,h,d,p,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,_=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h+_*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h-_*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,_=o*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r_,e,a_)}lookAt(e,t,n){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Es.crossVectors(n,Gn),Es.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Es.crossVectors(n,Gn)),Es.normalize(),Dl.crossVectors(Gn,Es),s[0]=Es.x,s[4]=Dl.x,s[8]=Gn.x,s[1]=Es.y,s[5]=Dl.y,s[9]=Gn.y,s[2]=Es.z,s[6]=Dl.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],x=n[14],b=n[3],S=n[7],v=n[11],R=n[15],M=s[0],g=s[4],w=s[8],y=s[12],T=s[1],C=s[5],N=s[9],I=s[13],O=s[2],k=s[6],G=s[10],H=s[14],$=s[3],V=s[7],Z=s[11],le=s[15];return r[0]=a*M+o*T+l*O+c*$,r[4]=a*g+o*C+l*k+c*V,r[8]=a*w+o*N+l*G+c*Z,r[12]=a*y+o*I+l*H+c*le,r[1]=u*M+f*T+h*O+d*$,r[5]=u*g+f*C+h*k+d*V,r[9]=u*w+f*N+h*G+d*Z,r[13]=u*y+f*I+h*H+d*le,r[2]=p*M+_*T+m*O+x*$,r[6]=p*g+_*C+m*k+x*V,r[10]=p*w+_*N+m*G+x*Z,r[14]=p*y+_*I+m*H+x*le,r[3]=b*M+S*T+v*O+R*$,r[7]=b*g+S*C+v*k+R*V,r[11]=b*w+S*N+v*G+R*Z,r[15]=b*y+S*I+v*H+R*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],x=e[15],b=l*d-c*h,S=o*d-c*f,v=o*h-l*f,R=a*d-c*u,M=a*h-l*u,g=a*f-o*u;return t*(_*b-m*S+x*v)-n*(p*b-m*R+x*M)+s*(p*S-_*R+x*g)-r*(p*v-_*M+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],x=e[15],b=t*o-n*a,S=t*l-s*a,v=t*c-r*a,R=n*l-s*o,M=n*c-r*o,g=s*c-r*l,w=u*_-f*p,y=u*m-h*p,T=u*x-d*p,C=f*m-h*_,N=f*x-d*_,I=h*x-d*m,O=b*I-S*N+v*C+R*T-M*y+g*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*I-l*N+c*C)*k,e[1]=(s*N-n*I-r*C)*k,e[2]=(_*g-m*M+x*R)*k,e[3]=(h*M-f*g-d*R)*k,e[4]=(l*T-a*I-c*y)*k,e[5]=(t*I-s*T+r*y)*k,e[6]=(m*v-p*g-x*S)*k,e[7]=(u*g-h*v+d*S)*k,e[8]=(a*N-o*T+c*w)*k,e[9]=(n*T-t*N-r*w)*k,e[10]=(p*M-_*v+x*b)*k,e[11]=(f*v-u*M-d*b)*k,e[12]=(o*y-a*C-l*w)*k,e[13]=(t*C-n*y+s*w)*k,e[14]=(_*S-p*R-m*b)*k,e[15]=(u*R-f*S+h*b)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,_=a*u,m=a*f,x=o*f,b=l*c,S=l*u,v=l*f,R=n.x,M=n.y,g=n.z;return s[0]=(1-(_+x))*R,s[1]=(d+v)*R,s[2]=(p-S)*R,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(h+x))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(p+S)*g,s[9]=(m-b)*g,s[10]=(1-(h+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),l=$r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,u=1/o,f=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,t.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ei,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===ei)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ma)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ei,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===ei)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ma)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qc.prototype.isMatrix4=!0;var Xe=qc,$r=new D,ui=new Xe,r_=new D(0,0,0),a_=new D(1,1,1),Es=new D,Dl=new D,Gn=new D,jp=new Xe,Qp=new qt,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qp.setFromEuler(this),this.setFromQuaternion(Qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o_=0,em=new D,Zr=new qt,qi=new Xe,Ul=new D,Qa=new D,l_=new D,c_=new qt,tm=new D(1,0,0),nm=new D(0,1,0),im=new D(0,0,1),sm={type:"added"},u_={type:"removed"},Kr={type:"childadded",child:null},Fh={type:"childremoved",child:null},Oh=!0,Bh=!0,zt=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Ri,n=new qt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ze}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Oh,this.matrixWorldAutoUpdate=Bh,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(nm,e)}rotateZ(e){return this.rotateOnAxis(im,e)}translateOnAxis(e,t){return em.copy(e).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(nm,e)}translateZ(e){return this.translateOnAxis(im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ul.copy(e):Ul.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Qa,Ul,this.up):qi.lookAt(Ul,Qa,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(qi),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sm),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u_),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sm),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,e,l_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,c_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bh=e}};zt.DEFAULT_UP=new D(0,1,0);var vt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},h_={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},sr={h:0,s:0,l:0};function zh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=qf(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zh(a,r,e+1/3),this.g=zh(a,r,e),this.b=zh(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Rg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return rt.workingToColorSpace(gn.copy(this),e),Math.round(et(gn.r*255,0,255))*65536+Math.round(et(gn.g*255,0,255))*256+Math.round(et(gn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=yt){rt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(sr),hi.s===0&&(hi.h=sr.h),sr.s===0&&(sr.h=hi.h);let n=mo(hi.h,sr.h,t),s=mo(hi.s,sr.s,t),r=mo(hi.l,sr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new xe;xe.NAMES=Rg;var So=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wo=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new D,Yi=new D,kh=new D,$i=new D,Jr=new D,jr=new D,rm=new D,Hh=new D,Gh=new D,Vh=new D,Wh=new Mt,Xh=new Mt,qh=new Mt,va=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Yi.subVectors(n,t),kh.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(Yi),l=fi.dot(kh),c=Yi.dot(Yi),u=Yi.dot(kh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wh.setScalar(0),Xh.setScalar(0),qh.setScalar(0),Wh.fromBufferAttribute(e,t),Xh.fromBufferAttribute(e,n),qh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wh,r.x),a.addScaledVector(Xh,r.y),a.addScaledVector(qh,r.z),a}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Yi.subVectors(e,t),fi.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),fi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,n),jr.subVectors(r,n),Hh.subVectors(e,n);let l=Jr.dot(Hh),c=jr.dot(Hh);if(l<=0&&c<=0)return t.copy(n);Gh.subVectors(e,s);let u=Jr.dot(Gh),f=jr.dot(Gh);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Jr,a);Vh.subVectors(e,r);let d=Jr.dot(Vh),p=jr.dot(Vh);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(jr,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return rm.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(rm,o);let x=1/(m+_+h);return a=_*x,o=h*x,t.copy(n).addScaledVector(Jr,a).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fl.copy(n.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),Ol.subVectors(this.max,eo),Qr.subVectors(e.a,eo),ea.subVectors(e.b,eo),ta.subVectors(e.c,eo),!Yh(f_,Qr,ea,ta,Ol)))return!1;As.subVectors(ea,Qr),Rs.subVectors(ta,ea),rr.subVectors(Qr,ta);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-rr.z,rr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,rr.z,0,-rr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-rr.y,rr.x,0];return Yh(t,Qr,ea,ta,Ol)?(Bl.crossVectors(As,Rs),t=[Bl.x,Bl.y,Bl.z],Yh(t,Qr,ea,ta,Ol)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new D,new D,new D,new D,new D,new D,new D,new D],di=new D,Fl=new Tn,Qr=new D,ea=new D,ta=new D,As=new D,Rs=new D,rr=new D,eo=new D,Ol=new D,Bl=new D,ar=new D,f_=[1,0,0,0,1,0,0,0,1];function Yh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ar.fromArray(i,r);let o=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=e.dot(ar),c=t.dot(ar),u=n.dot(ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Qt=new D,zl=new re,d_=0,tt=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?Uu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.array)}};var mr=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gr=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},p_=new Tn,to=new D,$h=new D,Nn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add($h)),this.expandByPoint(to.copy(e.center).sub($h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m_=0,jn=new Xe,Zh=new zt,na=new D,Vn=new Tn,no=new Tn,wi=new D,kl=new D,Hl=new D,wt=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bx(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return Zh.lookAt(e),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(kl.addVectors(this.boundingBox.min,Vn.min),Hl.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(kl),this.boundingBox.expandByPoint(Hl)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];no.setFromBufferAttribute(o),this.morphTargetsRelative?(kl.addVectors(Vn.min,no.min),Hl.addVectors(Vn.max,no.max),Vn.expandByPoint(kl),Vn.expandByPoint(Hl)):(Vn.expandByPoint(no.min),Vn.expandByPoint(no.max))}Vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)wi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wi.fromBufferAttribute(o,c),l&&(na.fromBufferAttribute(e,c),wi.add(na)),s=Math.max(s,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new D,l[y]=new D;let u=new D,f=new D,h=new D,d=new re,p=new re,_=new re,m=new D,x=new D;function b(y,T,C){c[y]=c[T]=c[C]=1,u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,T),h.fromBufferAttribute(n,C),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,C),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(N),x.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(N),o[y].add(m),o[T].add(m),o[C].add(m),l[y].add(x),l[T].add(x),l[C].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let y=0,T=S.length;y<T;++y){let C=S[y],N=C.start,I=C.count;for(let O=N,k=Math.min(e.count,N+I);O<k;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new D,R=new D,M=new D,g=new D;function w(y){M.fromBufferAttribute(s,y),g.copy(M);let T=o[y];v.copy(T),v.sub(M.multiplyScalar(M.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),R.crossVectors(g,T);let N=R.dot(l[y])<0?-1:1;a.setXYZW(y,v.x,v.y,v.z,N)}for(let y=0,T=n.count;y<T;++y)c[y]&&w(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let x=0;x<u;x++)h[p++]=c[d++]}return new tt(h,u,f)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wf,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=am(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=am(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function am(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new D,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Uu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.data.array)}},Kh=new D,g_=new D,x_=new Ze,pi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kh.subVectors(n,t).cross(g_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x_.getNormalMatrix(e),s=this.coplanarPoint(Kh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},__=0,xn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=La,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wf,this.blendDst=Tf,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_g,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gc,this.stencilZFail=gc,this.stencilZPass=gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ci=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia,io=new D,sa=new D,ra=new D,aa=new re,so=new re,Cg=new Xe,Gl=new D,ro=new D,Vl=new D,om=new re,Jh=new re,lm=new re,gi=class extends zt{constructor(e=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xr(t,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new Ps(n,3,0,!1)),ia.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=ia,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),Cg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wl(Gl.set(-.5,-.5,0),ra,a,sa,s,r),Wl(ro.set(.5,-.5,0),ra,a,sa,s,r),Wl(Vl.set(.5,.5,0),ra,a,sa,s,r),om.set(0,0),Jh.set(1,0),lm.set(1,1);let o=e.ray.intersectTriangle(Gl,ro,Vl,!1,io);if(o===null&&(Wl(ro.set(-.5,.5,0),ra,a,sa,s,r),Jh.set(0,1),o=e.ray.intersectTriangle(Gl,Vl,ro,!1,io),o===null))return;let l=e.ray.origin.distanceTo(io);l<e.near||l>e.far||t.push({distance:l,point:io.clone(),uv:va.getInterpolation(io,Gl,ro,Vl,om,Jh,lm,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Wl(i,e,t,n,s,r){aa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(so.x=r*aa.x-s*aa.y,so.y=s*aa.x+r*aa.y):so.copy(aa),i.copy(e),i.x+=so.x,i.y+=so.y,i.applyMatrix4(Cg)}var Ki=new D,jh=new D,Xl=new D,ql=new D,_r=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jh.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),ql.copy(this.origin).sub(jh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xl),o=ql.dot(this.direction),l=-ql.dot(Xl),c=ql.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jh).addScaledVector(Xl,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,x=n.x-a.x,b=n.y-a.y,S=n.z-a.z,v=Math.abs(l),R=Math.abs(c),M=Math.abs(u),g,w,y,T,C,N,I,O,k,G,H,$;if(v>=R&&v>=M?(y=l,N=f,k=p,$=x,l>=0?(g=c,w=u,T=h,C=d,I=_,O=m,G=b,H=S):(g=u,w=c,T=d,C=h,I=m,O=_,G=S,H=b)):R>=M?(y=c,N=h,k=_,$=b,c>=0?(g=u,w=l,T=d,C=f,I=m,O=p,G=S,H=x):(g=l,w=u,T=f,C=d,I=p,O=m,G=x,H=S)):(y=u,N=d,k=m,$=S,u>=0?(g=l,w=c,T=f,C=h,I=p,O=_,G=x,H=b):(g=c,w=l,T=h,C=f,I=_,O=p,G=b,H=x)),y===0)return null;let V=g/y,Z=w/y,le=1/y,Ee=T-V*N,Ke=C-Z*N,J=I-V*k,ye=O-Z*k,Ce=G-V*$,ke=H-Z*$,ve=Ce*ye-ke*J,He=Ee*ke-Ke*Ce,Dt=J*Ke-ye*Ee;if(s){if(ve<0||He<0||Dt<0)return null}else if((ve<0||He<0||Dt<0)&&(ve>0||He>0||Dt>0))return null;let Ge=ve+He+Dt;if(Ge===0)return null;let st=le*(ve*N+He*k+Dt*$);return(Ge>0?st<0:st>0)?null:this.at(st/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cm=new Xe,or=new _r,Yl=new Nn,um=new D,$l=new D,Zl=new D,Kl=new D,hm=new D,fm=new D,dm=new D,Jl=new re,jl=new re,Ql=new re,Qh=new Mt,ec=new Mt,pm=new D,tc=new D,ze=class extends zt{constructor(e=new wt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ec.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Qh.fromBufferAttribute(a[c],t),o?ec.addScaledVector(Qh,f):ec.addScaledVector(Qh.sub(n),f))}n.add(ec)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(r),or.copy(e.ray).recast(e.near),!(Yl.containsPoint(or.origin)===!1&&(or.intersectSphere(Yl,um)===null||or.origin.distanceToSquared(um)>(e.far-e.near)**2))&&(cm.copy(r).invert(),or.copy(e.ray).applyMatrix4(cm),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let m=h[p],x=a[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,R=S;v<R;v+=3){let M=o.getX(v),g=o.getX(v+1),w=o.getX(v+2);s=nc(this,x,e,n,c,u,f,M,g,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let b=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=nc(this,a,e,n,c,u,f,b,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let m=h[p],x=a[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,R=S;v<R;v+=3){let M=v,g=v+1,w=v+2;s=nc(this,x,e,n,c,u,f,M,g,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let b=m,S=m+1,v=m+2;s=nc(this,a,e,n,c,u,f,b,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function y_(i,e,t,n,s,r,a,o){let l;if(e.side===Cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ni,o),l===null)return null;tc.copy(o),tc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tc);return c<t.near||c>t.far?null:{distance:c,point:tc.clone(),object:i}}function nc(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$l),i.getVertexAttribute("position",l,Zl),i.getVertexAttribute("position",c,Kl);let u=y_(i,e,t,n,$l,Zl,Kl,pm);if(u){let f=new D;va.getBarycoord(pm,$l,Zl,Kl,f),s&&(i.getVertexAttribute("uv",o,Jl),i.getVertexAttribute("uv",l,jl),i.getVertexAttribute("uv",c,Ql),u.uv=new re().addScaledVector(Jl,f.x).addScaledVector(jl,f.y).addScaledVector(Ql,f.z)),r&&(i.getVertexAttribute("uv1",o,Jl),i.getVertexAttribute("uv1",l,jl),i.getVertexAttribute("uv1",c,Ql),u.uv1=new re().addScaledVector(Jl,f.x).addScaledVector(jl,f.y).addScaledVector(Ql,f.z)),a&&(i.getVertexAttribute("normal",o,hm),i.getVertexAttribute("normal",l,fm),i.getVertexAttribute("normal",c,dm),u.normal=new D().addScaledVector(hm,f.x).addScaledVector(fm,f.y).addScaledVector(dm,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};va.getNormal($l,Zl,Kl,h.normal),u.face=h,u.barycoord=f}return u}var ao=new Mt,mm=new Mt,gm=new Mt,xm=new Mt,oo=new Mt,ic=new D,ef=new Nn,_m=new Xe,tf=new _r,yr=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cf,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ic),this.boundingBox.expandByPoint(ic)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ic),this.boundingSphere.expandByPoint(ic)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ef.copy(this.boundingSphere),ef.applyMatrix4(s),e.ray.intersectsSphere(ef)!==!1&&(_m.copy(s).invert(),tf.copy(e.ray).applyMatrix4(_m),!(this.boundingBox!==null&&tf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(oo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,oo),n.x=oo.x,n.y=oo.y,n.z=oo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mm.fromBufferAttribute(s.attributes.skinIndex,e),gm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ao.copy(t),t.set(0,0,0,0)):(ao.set(t.x,t.y,t.z,1),t.set(0,0,0)),ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=gm.getComponent(r);if(a!==0){let o=mm.getComponent(r);xm.copy(ao).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(xm,a)}}return t.isVector4&&(t.w=ao.w),t.applyMatrix4(this.bindMatrixInverse)}},Ma=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ls=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Pt,u=Pt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ym=new Xe,v_=new Xe,To=class i{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:v_;ym.multiplyMatrices(o,t[r]),ym.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ls(t,e,e,ri,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ue("Skeleton: No bone found with UUID:",r),a=new Ma),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Qi=class extends tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new Xe,vm=new Xe,sc=[],Mm=new Tn,M_=new Xe,lo=new ze,co=new Nn,vr=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),Mm.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(Mm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),co.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oa),vm.multiplyMatrices(n,oa),lo.matrixWorld=vm,lo.raycast(e,sc);for(let a=0,o=sc.length;a<o;a++){let l=sc[a];l.instanceId=r,l.object=this,t.push(l)}sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(s*this.count),s,this.count,jc,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lr=new Nn,b_=new re(.5,.5),rc=new D,Ns=class{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],x=r[11],b=r[12],S=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,d-u,x-p,R-b).normalize(),s[1].setComponents(c+a,d+u,x+p,R+b).normalize(),s[2].setComponents(c+o,d+f,x+_,R+S).normalize(),s[3].setComponents(c-o,d-f,x-_,R-S).normalize(),n)s[4].setComponents(l,h,m,v).normalize(),s[5].setComponents(c-l,d-h,x-m,R-v).normalize();else if(s[4].setComponents(c-l,d-h,x-m,R-v).normalize(),t===ei)s[5].setComponents(c+l,d+h,x+m,R+v).normalize();else if(t===ma)s[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=b_.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rc.x=s.normal.x>0?e.max.x:e.min.x,rc.y=s.normal.y>0?e.max.y:e.min.y,rc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bm=new Xe,Ec=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(bm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ba=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ac=new D,Rc=new D,Sm=new Xe,uo=new _r,ac=new Nn,nf=new D,wm=new D,Mr=class extends zt{constructor(e=new wt,t=new ba){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ac.fromBufferAttribute(t,s-1),Rc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ac.distanceTo(Rc);e.setAttribute("lineDistance",new ut(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;Sm.copy(s).invert(),uo.copy(e.ray).applyMatrix4(Sm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){let x=u.getX(_),b=u.getX(_+1),S=oc(this,e,uo,l,x,b,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(d),x=oc(this,e,uo,l,_,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){let x=oc(this,e,uo,l,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=oc(this,e,uo,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ac.fromBufferAttribute(o,s),Rc.fromBufferAttribute(o,r),t.distanceSqToSegment(Ac,Rc,nf,wm)>n)return;nf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nf);if(!(c<e.near||c>e.far))return{distance:c,point:wm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Tm=new D,Em=new D,Eo=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tm.fromBufferAttribute(t,s),Em.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tm.distanceTo(Em);e.setAttribute("lineDistance",new ut(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ao=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sa=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Am=new Xe,hf=new _r,lc=new Nn,cc=new D,es=class extends zt{constructor(e=new wt,t=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;Am.copy(s).invert(),hf.copy(e.ray).applyMatrix4(Am);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,_=d;p<_;p++){let m=c.getX(p);cc.fromBufferAttribute(f,m),Rm(cc,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,_=d;p<_;p++)cc.fromBufferAttribute(f,p),Rm(cc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rm(i,e,t,n,s,r,a){let o=hf.distanceSqToPoint(i);if(o<t){let l=new D;hf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ro=class extends an{constructor(e=[],t=os,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},En=class extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends an{constructor(e,t,n=xi,s,r,a,o=Pt,l=Pt,c,u=Ai,f=1){if(u!==Ai&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Co=class extends ts{constructor(e,t=xi,n=os,s,r,a=Pt,o=Pt,l,c=Ai){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Io=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function p(_,m,x,b,S,v,R,M,g,w,y){let T=v/g,C=R/w,N=v/2,I=R/2,O=M/2,k=g+1,G=w+1,H=0,$=0,V=new D;for(let Z=0;Z<G;Z++){let le=Z*C-I;for(let Ee=0;Ee<k;Ee++){let Ke=Ee*T-N;V[_]=Ke*b,V[m]=le*S,V[x]=O,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[x]=M>0?1:-1,u.push(V.x,V.y,V.z),f.push(Ee/g),f.push(1-Z/w),H+=1}}for(let Z=0;Z<w;Z++)for(let le=0;le<g;le++){let Ee=h+le+k*Z,Ke=h+le+k*(Z+1),J=h+(le+1)+k*(Z+1),ye=h+(le+1)+k*Z;l.push(Ee,Ke,ye),l.push(Ke,J,ye),$+=6}o.addGroup(d,$,y),d+=$,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xn=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,u=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ct=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],m=n/2,x=0;b(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(d,2));function b(){let v=new D,R=new D,M=0,g=(t-e)/n;for(let w=0;w<=r;w++){let y=[],T=w/r,C=T*(t-e)+e;for(let N=0;N<=s;N++){let I=N/s,O=I*l+o,k=Math.sin(O),G=Math.cos(O);R.x=C*k,R.y=-T*n+m,R.z=C*G,f.push(R.x,R.y,R.z),v.set(k,g,G).normalize(),h.push(v.x,v.y,v.z),d.push(I,1-T),y.push(p++)}_.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let T=_[y][w],C=_[y+1][w],N=_[y+1][w+1],I=_[y][w+1];(e>0||y!==0)&&(u.push(T,C,I),M+=3),(t>0||y!==r-1)&&(u.push(C,N,I),M+=3)}c.addGroup(x,M,0),x+=M}function S(v){let R=p,M=new re,g=new D,w=0,y=v===!0?e:t,T=v===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*T,0),h.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let O=N/s*l+o,k=Math.cos(O),G=Math.sin(O);g.x=y*G,g.y=m*T,g.z=y*k,f.push(g.x,g.y,g.z),h.push(0,T,0),M.x=k*.5+.5,M.y=G*.5*T+.5,d.push(M.x,M.y),p++}for(let N=0;N<s;N++){let I=R+N,O=C+N;v===!0?u.push(O,O+1,I):u.push(O+1,O,I),w+=3}c.addGroup(x,w,v===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},An=class i extends Ct{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Po=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let S=new D,v=new D,R=new D;for(let M=0;M<t.length;M+=3)d(t[M+0],S),d(t[M+1],v),d(t[M+2],R),l(S,v,R,b)}function l(b,S,v,R){let M=R+1,g=[];for(let w=0;w<=M;w++){g[w]=[];let y=b.clone().lerp(v,w/M),T=S.clone().lerp(v,w/M),C=M-w;for(let N=0;N<=C;N++)N===0&&w===M?g[w][N]=y:g[w][N]=y.clone().lerp(T,N/C)}for(let w=0;w<M;w++)for(let y=0;y<2*(M-w)-1;y++){let T=Math.floor(y/2);y%2===0?(h(g[w][T+1]),h(g[w+1][T]),h(g[w][T])):(h(g[w][T+1]),h(g[w+1][T+1]),h(g[w+1][T]))}}function c(b){let S=new D;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(b),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function u(){let b=new D;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let v=m(b)/2/Math.PI+.5,R=x(b)/Math.PI+.5;a.push(v,1-R)}p(),f()}function f(){for(let b=0;b<a.length;b+=6){let S=a[b+0],v=a[b+2],R=a[b+4],M=Math.max(S,v,R),g=Math.min(S,v,R);M>.9&&g<.1&&(S<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function d(b,S){let v=b*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function p(){let b=new D,S=new D,v=new D,R=new D,M=new re,g=new re,w=new re;for(let y=0,T=0;y<r.length;y+=9,T+=6){b.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),M.set(a[T+0],a[T+1]),g.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),R.copy(b).add(S).add(v).divideScalar(3);let C=m(R);_(M,T+0,b,C),_(g,T+2,S,C),_(w,T+4,v,C)}}function _(b,S,v,R){R<0&&b.x===1&&(a[S]=b.x-1),v.x===0&&v.z===0&&(a[S]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Xe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wa=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cc=class extends wa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Cm=new D,Im=new D,sf=new Zf,rf=new Zf,af=new Zf,Ds=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Im.subVectors(s[0],s[1]).add(s[0]),c=Im);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Cm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),sf.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,_,m),rf.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,_,m),af.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(sf.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),rf.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),af.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(sf.calc(l),rf.calc(l),af.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function S_(i,e){let t=1-i;return t*t*e}function w_(i,e){return 2*(1-i)*i*e}function T_(i,e){return i*i*e}function go(i,e,t,n){return S_(i,e)+w_(i,t)+T_(i,n)}function E_(i,e){let t=1-i;return t*t*t*e}function A_(i,e){let t=1-i;return 3*t*t*i*e}function R_(i,e){return 3*(1-i)*i*i*e}function C_(i,e){return i*i*i*e}function xo(i,e,t,n,s){return E_(i,e)+A_(i,t)+R_(i,n)+C_(i,s)}var Lo=class extends qn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xo(e,s.x,r.x,a.x,o.x),xo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ic=class extends qn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xo(e,s.x,r.x,a.x,o.x),xo(e,s.y,r.y,a.y,o.y),xo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends qn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends qn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends qn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(go(e,s.x,r.x,a.x),go(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends qn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(go(e,s.x,r.x,a.x),go(e,s.y,r.y,a.y),go(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Pm(o,l.x,c.x,u.x,f.x),Pm(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Lc=Object.freeze({__proto__:null,ArcCurve:Cc,CatmullRomCurve3:Ds,CubicBezierCurve:Lo,CubicBezierCurve3:Ic,EllipseCurve:wa,LineCurve:No,LineCurve3:Pc,QuadraticBezierCurve:Do,QuadraticBezierCurve3:Uo,SplineCurve:Fo}),Nc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oo=class extends Nc{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new No(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Do(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Lo(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new wa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ta=class extends Oo{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oo().fromJSON(s))}return this}};function I_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ig(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=U_(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Bo(r,a,t,o,l,c,0),a}function Ig(i,e,t,n,s){let r;if(s===q_(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Lm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Lm(a/n|0,i[a],i[a+1],r);return r&&Ea(r,r.next)&&(ko(r),r=r.next),r}function br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ea(t,t.next)||Bt(t.prev,t,t.next)===0)){if(ko(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&k_(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?L_(i,n,s,r):P_(i)){e.push(l.i,i.i,c.i),ko(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=N_(br(i),e),Bo(i,e,t,n,s,r,2)):a===2&&D_(i,e,t,n,s,r):Bo(br(i),e,t,n,s,r,1);break}}}function P_(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&ho(s,o,r,l,a,c,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function L_(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Bt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),_=Math.max(o,l,c),m=Math.max(u,f,h),x=ff(d,p,e,t,n),b=ff(_,m,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=x&&v&&v.z<=b;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ho(o,u,l,f,c,h,S.x,S.y)&&Bt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ho(o,u,l,f,c,h,v.x,v.y)&&Bt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ho(o,u,l,f,c,h,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ho(o,u,l,f,c,h,v.x,v.y)&&Bt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function N_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ea(n,s)&&Lg(n,t,t.next,s)&&zo(n,s)&&zo(s,n)&&(e.push(n.i,t.i,s.i),ko(t),ko(t.next),t=i=s),t=t.next}while(t!==i);return br(t)}function D_(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&V_(a,o)){let l=Ng(a,o);a=br(a,a.next),l=br(l,l.next),Bo(a,e,t,n,s,r,0),Bo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function U_(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ig(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(G_(c))}s.sort(F_);for(let r=0;r<s.length;r++)t=O_(s[r],t);return t}function F_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function O_(i,e){let t=B_(i,e);if(!t)return e;let n=Ng(t,i);return br(n,n.next),br(t,t.next)}function B_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ea(i,t))return t;do{if(Ea(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);zo(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&z_(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function z_(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function k_(i,e,t,n){let s=i;do s.z===0&&(s.z=ff(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H_(s)}function H_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ff(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function G_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ho(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Pg(i,e,t,n,s,r,a,o)}function V_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!W_(i,e)&&(zo(i,e)&&zo(e,i)&&X_(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Ea(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ea(i,e){return i.x===e.x&&i.y===e.y}function Lg(i,e,t,n){let s=hc(Bt(i,e,t)),r=hc(Bt(i,e,n)),a=hc(Bt(t,n,i)),o=hc(Bt(t,n,e));return!!(s!==r&&a!==o||s===0&&uc(i,t,e)||r===0&&uc(i,n,e)||a===0&&uc(t,i,n)||o===0&&uc(t,e,n))}function uc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function hc(i){return i>0?1:i<0?-1:0}function W_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zo(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function X_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ng(i,e){let t=df(i.i,i.x,i.y),n=df(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lm(i,e,t,n){let s=df(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function df(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q_(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pf=class{static triangulate(e,t,n=2){return I_(e,t,n)}},hr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nm(e),Dm(n,e);let a=e.length;t.forEach(Nm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Dm(n,t[l]);let o=pf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ho=class i extends wt{constructor(e=new Ta([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Y_,S,v=!1,R,M,g,w;if(x){S=x.getSpacedPoints(u),v=!0,h=!1;let te=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(u,te),M=new D,g=new D,w=new D}h||(m=0,d=0,p=0,_=0);let y=o.extractPoints(c),T=y.shape,C=y.holes;!hr.isClockWise(T)&&(T=T.reverse());for(let te=0,he=C.length;te<he;te++){let oe=C[te];hr.isClockWise(oe)&&(C[te]=oe.reverse())}function I(te){let oe=10000000000000001e-36,Re=te[0];for(let ge=1;ge<=te.length;ge++){let Je=ge%te.length,Fe=te[Je],ot=Fe.x-Re.x,ft=Fe.y-Re.y,bt=ot*ot+ft*ft,z=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Re.x),Math.abs(Re.y)),Jt=oe*z*z;if(bt<=Jt){te.splice(Je,1),ge--;continue}Re=Fe}}I(T),C.forEach(I);let O=C.length,k=T;for(let te=0;te<O;te++){let he=C[te];T=T.concat(he)}function G(te,he,oe){return he||We("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(he,oe)}let H=T.length;function $(te,he,oe){let Re,ge,Je,Fe=te.x-he.x,ot=te.y-he.y,ft=oe.x-te.x,bt=oe.y-te.y,z=Fe*Fe+ot*ot,Jt=Fe*bt-ot*ft;if(Math.abs(Jt)>Number.EPSILON){let lt=Math.sqrt(z),At=Math.sqrt(ft*ft+bt*bt),ce=he.x-ot/lt,Wt=he.y+Fe/lt,Ve=oe.x-bt/At,$e=oe.y+ft/At,P=((Ve-ce)*bt-($e-Wt)*ft)/(Fe*bt-ot*ft);Re=ce+Fe*P-te.x,ge=Wt+ot*P-te.y;let E=Re*Re+ge*ge;if(E<=2)return new re(Re,ge);Je=Math.sqrt(E/2)}else{let lt=!1;Fe>Number.EPSILON?ft>Number.EPSILON&&(lt=!0):Fe<-Number.EPSILON?ft<-Number.EPSILON&&(lt=!0):Math.sign(ot)===Math.sign(bt)&&(lt=!0),lt?(Re=-ot,ge=Fe,Je=Math.sqrt(z)):(Re=Fe,ge=ot,Je=Math.sqrt(z/2))}return new re(Re/Je,ge/Je)}let V=[];for(let te=0,he=k.length,oe=he-1,Re=te+1;te<he;te++,oe++,Re++)oe===he&&(oe=0),Re===he&&(Re=0),V[te]=$(k[te],k[oe],k[Re]);let Z=[],le,Ee=V.concat();for(let te=0,he=O;te<he;te++){let oe=C[te];le=[];for(let Re=0,ge=oe.length,Je=ge-1,Fe=Re+1;Re<ge;Re++,Je++,Fe++)Je===ge&&(Je=0),Fe===ge&&(Fe=0),le[Re]=$(oe[Re],oe[Je],oe[Fe]);Z.push(le),Ee=Ee.concat(le)}let Ke;if(m===0)Ke=hr.triangulateShape(k,C);else{let te=[],he=[];for(let oe=0;oe<m;oe++){let Re=oe/m,ge=d*Math.cos(Re*Math.PI/2),Je=p*Math.sin(Re*Math.PI/2)+_;for(let Fe=0,ot=k.length;Fe<ot;Fe++){let ft=G(k[Fe],V[Fe],Je);He(ft.x,ft.y,-ge),Re===0&&te.push(ft)}for(let Fe=0,ot=O;Fe<ot;Fe++){let ft=C[Fe];le=Z[Fe];let bt=[];for(let z=0,Jt=ft.length;z<Jt;z++){let lt=G(ft[z],le[z],Je);He(lt.x,lt.y,-ge),Re===0&&bt.push(lt)}Re===0&&he.push(bt)}}Ke=hr.triangulateShape(te,he)}let J=Ke.length,ye=p+_;for(let te=0;te<H;te++){let he=h?G(T[te],Ee[te],ye):T[te];v?(g.copy(R.normals[0]).multiplyScalar(he.x),M.copy(R.binormals[0]).multiplyScalar(he.y),w.copy(S[0]).add(g).add(M),He(w.x,w.y,w.z)):He(he.x,he.y,0)}for(let te=1;te<=u;te++)for(let he=0;he<H;he++){let oe=h?G(T[he],Ee[he],ye):T[he];v?(g.copy(R.normals[te]).multiplyScalar(oe.x),M.copy(R.binormals[te]).multiplyScalar(oe.y),w.copy(S[te]).add(g).add(M),He(w.x,w.y,w.z)):He(oe.x,oe.y,f/u*te)}for(let te=m-1;te>=0;te--){let he=te/m,oe=d*Math.cos(he*Math.PI/2),Re=p*Math.sin(he*Math.PI/2)+_;for(let ge=0,Je=k.length;ge<Je;ge++){let Fe=G(k[ge],V[ge],Re);He(Fe.x,Fe.y,f+oe)}for(let ge=0,Je=C.length;ge<Je;ge++){let Fe=C[ge];le=Z[ge];for(let ot=0,ft=Fe.length;ot<ft;ot++){let bt=G(Fe[ot],le[ot],Re);v?He(bt.x,bt.y+S[u-1].y,S[u-1].x+oe):He(bt.x,bt.y,f+oe)}}}Ce(),ke();function Ce(){let te=s.length/3;if(h){let he=0,oe=H*he;for(let Re=0;Re<J;Re++){let ge=Ke[Re];Dt(ge[2]+oe,ge[1]+oe,ge[0]+oe)}he=u+m*2,oe=H*he;for(let Re=0;Re<J;Re++){let ge=Ke[Re];Dt(ge[0]+oe,ge[1]+oe,ge[2]+oe)}}else{for(let he=0;he<J;he++){let oe=Ke[he];Dt(oe[2],oe[1],oe[0])}for(let he=0;he<J;he++){let oe=Ke[he];Dt(oe[0]+H*u,oe[1]+H*u,oe[2]+H*u)}}n.addGroup(te,s.length/3-te,0)}function ke(){let te=s.length/3,he=0;ve(k,he),he+=k.length;for(let oe=0,Re=C.length;oe<Re;oe++){let ge=C[oe];ve(ge,he),he+=ge.length}n.addGroup(te,s.length/3-te,1)}function ve(te,he){let oe=te.length;for(;--oe>=0;){let Re=oe,ge=oe-1;ge<0&&(ge=te.length-1);for(let Je=0,Fe=u+m*2;Je<Fe;Je++){let ot=H*Je,ft=H*(Je+1),bt=he+Re+ot,z=he+ge+ot,Jt=he+ge+ft,lt=he+Re+ft;Ge(bt,z,Jt,lt)}}}function He(te,he,oe){l.push(te),l.push(he),l.push(oe)}function Dt(te,he,oe){st(te),st(he),st(oe);let Re=s.length/3,ge=b.generateTopUV(n,s,Re-3,Re-2,Re-1);mt(ge[0]),mt(ge[1]),mt(ge[2])}function Ge(te,he,oe,Re){st(te),st(he),st(Re),st(he),st(oe),st(Re);let ge=s.length/3,Je=b.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);mt(Je[0]),mt(Je[1]),mt(Je[3]),mt(Je[1]),mt(Je[2]),mt(Je[3])}function st(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function mt(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lc[s.type]().fromJSON(s)),new i(n,e.options)}},Y_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-f),new re(h,1-p),new re(_,1-x)]:[new re(o,1-l),new re(u,1-f),new re(d,1-p),new re(m,1-x)]}};function $_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Go=class i extends Po{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Vo=class i extends Po{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Dn=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],p=[],_=[],m=[];for(let x=0;x<u;x++){let b=x*h-a;for(let S=0;S<c;S++){let v=S*f-r;p.push(v,-b,0),_.push(0,0,1),m.push(S/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<o;b++){let S=b+c*x,v=b+c*(x+1),R=b+1+c*(x+1),M=b+1+c*x;d.push(S,v,M),d.push(v,R,M)}this.setIndex(d),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var kt=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new D,h=new D,d=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let b=[],S=x/n,v=a+S*o,R=e*Math.cos(v),M=Math.sqrt(e*e-R*R),g=0;x===0&&a===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let y=w/t,T=s+y*r;f.x=-M*Math.cos(T),f.y=R,f.z=M*Math.sin(T),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(y+g,1-S),b.push(c++)}u.push(b)}for(let x=0;x<n;x++)for(let b=0;b<t;b++){let S=u[x][b+1],v=u[x][b],R=u[x+1][b],M=u[x+1][b+1];(x!==0||a>0)&&d.push(S,v,M),(x!==n-1||l<Math.PI)&&d.push(v,R,M)}this.setIndex(d),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ii=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new D,d=new D,p=new D;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let x=0;x<=s;x++){let b=x/s*r;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,b=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(x,b,v),l.push(b,S,v)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Sr=class i extends wt{constructor(e=new Uo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new re,u=new D,f=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(d,2));function _(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),b(),x()}function m(S){u=e.getPointAt(S/t,u);let v=a.normals[S],R=a.binormals[S];for(let M=0;M<=s;M++){let g=M/s*Math.PI*2,w=Math.sin(g),y=-Math.cos(g);l.x=y*v.x+w*R.x,l.y=y*v.y+w*R.y,l.z=y*v.z+w*R.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let S=1;S<=t;S++)for(let v=1;v<=s;v++){let R=(s+1)*(S-1)+(v-1),M=(s+1)*S+(v-1),g=(s+1)*S+v,w=(s+1)*(S-1)+v;p.push(R,M,w),p.push(M,g,w)}}function b(){for(let S=0;S<=t;S++)for(let v=0;v<=s;v++)c.x=S/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Um(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Um(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Lr(i[t]);for(let s in n)e[s]=n[s]}return e}function Um(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Z_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Fu={clone:Lr,merge:yn},K_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K_,this.fragmentShader=J_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=Z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dc=class extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wr=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends wr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var pt=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uc=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fc=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function j_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Fm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Q_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oc=class extends Ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cr,endingEnd:cr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ur:r=e,o=2*t-n;break;case _o:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ur:a=e,l=2*n-t;break;case _o:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,x=-h*m+2*h*_-h*p,b=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,v=d*m-d*_;for(let R=0;R!==o;++R)r[R]=x*a[u+R]+b*a[c+R]+S*a[l+R]+v*a[f+R];return r}},Wo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Bc=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zc=class extends Ii{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],x=d*h+p*2,b=f[x],S=f[x+1],v=e*h+p*2,R=u[v],M=u[v+1],g=ty(n,t,b,R,s);r[p]=Dg(g,_,S,M,m)}return r}};function Dg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ey(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ty(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Dg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ey(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fo(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case dr:t=this.InterpolantFactoryMethodLinear;break;case mc:t=this.InterpolantFactoryMethodSmooth;break;case uf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return mc;case this.InterpolantFactoryMethodBezier:return uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fo(this.settings)&&(Om(this.settings.inTangents,e),Om(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fo(this.settings)&&(Bm(this.settings.inTangents,e),Bm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&kx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Om(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=dr;var ns=class extends Un{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=fr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="color";var is=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};is.prototype.ValueTypeName="number";var kc=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pi=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Un{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=fr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};rs.prototype.ValueTypeName="vector";var Us=class{constructor(e="",t=-1,n=[],s=Du){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(iy(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=j_(l);l=Fm(l,1,u),c=Fm(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new is(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ny(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return Xo;case"quaternion":return Pi;case"bool":case"boolean":return ns;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function iy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ny(i.type);if(i.times===void 0){let n=[],s=[];Q_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),fo(i.settings)&&(t.settings={inTangents:Is(i.settings.inTangents,Float32Array),outTangents:Is(i.settings.outTangents,Float32Array)}),t}var Ei={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ul=new Hc,Li=class{constructor(e){this.manager=e!==void 0?e:ul,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji={},mf=class extends Error{constructor(e,t){super(e),this.response=t}},Aa=class extends Li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ei.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:n,onError:s});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ji[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,_=0,m=new ReadableStream({start(x){b();function b(){f.read().then(({done:S,value:v})=>{if(S)x.close();else{_+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let M=0,g=u.length;M<g;M++){let w=u[M];w.onProgress&&w.onProgress(R)}x.enqueue(v),b()}},S=>{x.error(S)})}}});return new Response(m)}else throw new mf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ei.add(`file:${e}`,c);let u=Ji[e];delete Ji[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Ji[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ji[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var la=new WeakMap,Gc=class extends Li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ei.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=la.get(a);f===void 0&&(f=[],la.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=ga("img");function l(){u(),t&&t(this);let f=la.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}la.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Ei.remove(`image:${e}`);let h=la.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}la.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var si=class extends Li{constructor(e){super(e)}load(e,t,n,s){let r=new an,a=new Gc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Tr=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qo=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},of=new Xe,km=new D,Hm=new D,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;km.setFromMatrixPosition(e.matrixWorld),t.position.copy(km),Hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){of.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(of,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ma||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=new D,dc=new qt,Ti=new D,Yo=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fc,dc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fc,dc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new D,Gm=new re,Vm=new re,rn=class extends Yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Gm,Vm),t.subVectors(Vm,Gm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gf=class extends Ra{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},$o=class extends Tr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xf=class extends Ra{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Zo=class extends Tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Er=class extends Yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_f=class extends Ra{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new _f}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var as=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var lf=new WeakMap,Ko=class extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ei.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{lf.has(a)===!0?(s&&s(lf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ei.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),lf.set(l,c),Ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ca=-90,ua=1,Ca=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(ca,ua,e,t);s.layers=this.layers,this.add(s);let r=new rn(ca,ua,e,t);r.layers=this.layers,this.add(r);let a=new rn(ca,ua,e,t);a.layers=this.layers,this.add(a);let o=new rn(ca,ua,e,t);o.layers=this.layers,this.add(o);let l=new rn(ca,ua,e,t);l.layers=this.layers,this.add(l);let c=new rn(ca,ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vc=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){qt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;qt.multiplyQuaternionsFlat(e,a,e,t,e,n),qt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Jf="\\[\\]\\.:\\/",sy=new RegExp("["+Jf+"]","g"),jf="[^"+Jf+"]",ry="[^"+Jf.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",jf),oy=/(WCOD+)?/.source.replace("WCOD",ry),ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jf),cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jf),uy=new RegExp("^"+ay+oy+ly+cy+"$"),hy=["material","materials","bones","map"],pc=["__proto__","constructor","prototype"],yf=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sy,"")}static parseTrackName(e){let t=uy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(pc.includes(n)||pc.includes(t.objectIndex)||pc.includes(s)||pc.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=yf;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:cr,endingEnd:cr};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Nu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case mg:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Du:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===pg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Lu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=ur,s.endingEnd=ur):(e?s.endingStart=this.zeroSlopeAtStart?ur:cr:s.endingStart=_o,t?s.endingEnd=this.zeroSlopeAtEnd?ur:cr:s.endingEnd=_o),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},fy=new Float32Array(1),Ia=class extends mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let _=t&&t._propertyBindings[f].binding.parsedPath;p=new Wc(Et.create(n,d,_),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,h=(e._localRoot||this._root).uuid;f.delete(h),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Wo(new Float32Array(2),new Float32Array(2),1,fy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Us.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Du),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new Xc(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Us.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var sd=class sd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};sd.prototype.isMatrix2=!0;var vf=sd;function Qf(i,e,t,n){let s=dy(n);switch(t){case Bf:return i*e;case jc:return i*e/s.components*s.byteLength;case Qc:return i*e/s.components*s.byteLength;case Os:return i*e*2/s.components*s.byteLength;case eu:return i*e*2/s.components*s.byteLength;case zf:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case tu:return i*e*4/s.components*s.byteLength;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case iu:case ru:return Math.max(i,16)*Math.max(e,8)/4;case nu:case su:return Math.max(i,8)*Math.max(e,8)/2;case au:case ou:case cu:case uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lu:case rl:case hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Su:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Eu:case Au:case Ru:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cu:case Iu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case al:case Pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dy(i){switch(i){case Fn:case Df:return{byteLength:1,components:1};case Da:case Uf:case _i:return{byteLength:2,components:1};case Kc:case Jc:return{byteLength:2,components:4};case xi:case Zc:case In:return{byteLength:4,components:1};case Ff:case Of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function n0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gy(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_y=`#ifdef USE_ALPHAHASH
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
#endif`,yy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,My=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,by=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sy=`#ifdef USE_AOMAP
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
#endif`,wy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ty=`#ifdef USE_BATCHING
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
#endif`,Ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ry=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iy=`#ifdef USE_IRIDESCENCE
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
#endif`,Py=`#ifdef USE_BUMPMAP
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
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,By=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ky=`#define PI 3.141592653589793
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
} // validated`,Hy=`vec3 transformedNormal = objectNormal;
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
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$y=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ky=`#ifdef USE_ENVMAP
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
#endif`,Jy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,Qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iv=`#ifdef USE_GRADIENTMAP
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
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ov=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lv=`#ifdef USE_ANISOTROPY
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
#endif`,cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dv=`PhysicalMaterial material;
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
#endif`,pv=`uniform sampler2D dfgLUT;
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
}`,mv=`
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
#endif`,gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_v=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tM=`float getShadowMask() {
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
}`,nM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,sM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rM=`#ifdef USE_SKINNING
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
#endif`,aM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uM=`#ifdef USE_TRANSMISSION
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
#endif`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xM=`uniform sampler2D t2D;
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`uniform float backgroundBlurriness;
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
}`,vM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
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
}`,SM=`#if DEPTH_PACKING == 3200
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
}`,wM=`#define DISTANCE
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
}`,TM=`#define DISTANCE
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`uniform float scale;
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
}`,CM=`uniform vec3 diffuse;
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
}`,IM=`#include <common>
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
}`,PM=`uniform vec3 diffuse;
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
}`,LM=`#define LAMBERT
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
}`,NM=`#define LAMBERT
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
}`,DM=`#define MATCAP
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
}`,UM=`#define MATCAP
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
}`,FM=`#define NORMAL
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
}`,OM=`#define NORMAL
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
}`,BM=`#define PHONG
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
}`,zM=`#define PHONG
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
}`,kM=`#define STANDARD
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
}`,HM=`#define STANDARD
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
}`,GM=`#define TOON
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
}`,VM=`#define TOON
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
}`,WM=`uniform float size;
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
}`,XM=`uniform vec3 diffuse;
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
}`,qM=`#include <common>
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
}`,YM=`uniform vec3 color;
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
}`,$M=`uniform float rotation;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:xy,alphahash_pars_fragment:_y,alphamap_fragment:yy,alphamap_pars_fragment:vy,alphatest_fragment:My,alphatest_pars_fragment:by,aomap_fragment:Sy,aomap_pars_fragment:wy,batching_pars_vertex:Ty,batching_vertex:Ey,begin_vertex:Ay,beginnormal_vertex:Ry,bsdfs:Cy,iridescence_fragment:Iy,bumpmap_pars_fragment:Py,clipping_planes_fragment:Ly,clipping_planes_pars_fragment:Ny,clipping_planes_pars_vertex:Dy,clipping_planes_vertex:Uy,color_fragment:Fy,color_pars_fragment:Oy,color_pars_vertex:By,color_vertex:zy,common:ky,defaultnormal_vertex:Hy,displacementmap_pars_vertex:Gy,displacementmap_vertex:Vy,emissivemap_fragment:Wy,emissivemap_pars_fragment:Xy,colorspace_fragment:qy,colorspace_pars_fragment:Yy,envmap_fragment:$y,envmap_common_pars_fragment:Zy,envmap_pars_fragment:Ky,envmap_pars_vertex:Jy,envmap_physical_pars_fragment:lv,envmap_vertex:jy,fog_vertex:Qy,fog_pars_vertex:ev,fog_fragment:tv,fog_pars_fragment:nv,gradientmap_pars_fragment:iv,lightmap_pars_fragment:sv,lights_lambert_fragment:rv,lights_lambert_pars_fragment:av,lights_pars_begin:ov,lights_toon_fragment:cv,lights_toon_pars_fragment:uv,lights_phong_fragment:hv,lights_phong_pars_fragment:fv,lights_physical_fragment:dv,lights_physical_pars_fragment:pv,lights_fragment_begin:mv,lights_fragment_maps:gv,lights_fragment_end:xv,lightprobes_pars_fragment:_v,logdepthbuf_fragment:yv,logdepthbuf_pars_fragment:vv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:bv,map_fragment:Sv,map_pars_fragment:wv,map_particle_fragment:Tv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Cv,morphcolor_vertex:Iv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Nv,normal_fragment_begin:Dv,normal_fragment_maps:Uv,normal_pars_fragment:Fv,normal_pars_vertex:Ov,normal_vertex:Bv,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:kv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Vv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:qv,project_vertex:Yv,dithering_fragment:$v,dithering_pars_fragment:Zv,roughnessmap_fragment:Kv,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:jv,shadowmap_pars_vertex:Qv,shadowmap_vertex:eM,shadowmask_pars_fragment:tM,skinbase_vertex:nM,skinning_pars_vertex:iM,skinning_vertex:sM,skinnormal_vertex:rM,specularmap_fragment:aM,specularmap_pars_fragment:oM,tonemapping_fragment:lM,tonemapping_pars_fragment:cM,transmission_fragment:uM,transmission_pars_fragment:hM,uv_pars_fragment:fM,uv_pars_vertex:dM,uv_vertex:pM,worldpos_vertex:mM,background_vert:gM,background_frag:xM,backgroundCube_vert:_M,backgroundCube_frag:yM,cube_vert:vM,cube_frag:MM,depth_vert:bM,depth_frag:SM,distance_vert:wM,distance_frag:TM,equirect_vert:EM,equirect_frag:AM,linedashed_vert:RM,linedashed_frag:CM,meshbasic_vert:IM,meshbasic_frag:PM,meshlambert_vert:LM,meshlambert_frag:NM,meshmatcap_vert:DM,meshmatcap_frag:UM,meshnormal_vert:FM,meshnormal_frag:OM,meshphong_vert:BM,meshphong_frag:zM,meshphysical_vert:kM,meshphysical_frag:HM,meshtoon_vert:GM,meshtoon_frag:VM,points_vert:WM,points_frag:XM,shadow_vert:qM,shadow_frag:YM,sprite_vert:$M,sprite_frag:ZM},dl=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Rr});r.uniforms.tEquirect.value=t;let a=new ze(s,r),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Yt),new Ca(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new ze(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===os||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ug(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ug(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ku(i,e,t){return new dl(i,{minFilter:Ui,generateMipmaps:e,type:_i,colorSpace:wn,depthBuffer:t})}function Oa(i,e,t){return new _n({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Cn,blending:Rr,depthTest:!1,depthWrite:!1})}function Ug(i){return Oa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fg(i){return Oa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var KM=256,Og=256,JM=512,od=class{constructor(e){this._cubeMapGenerator=new zu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cl(6/r),16),KM),o=Math.min(2*a,Og),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ku(a,!1,!1),n.texture.minFilter=Yt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jM());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===os||e.mapping===Fs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cl(s),Og),JM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ku(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jM(){return Oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Bi={basic:{uniforms:yn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:yn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:yn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:yn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:yn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new xe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:yn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:yn([Me.points,Me.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:yn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:yn([Me.common,Me.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:yn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:yn([Me.sprite,Me.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:yn([Me.common,Me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:yn([Me.lights,Me.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Bi.physical={uniforms:yn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Ou={r:0,b:0,g:0},QM=new Xe,i0=new Ze;i0.set(-1,0,0,0,1,0,0,0,1);function eb(i,e,t,n,s,r){let a=new xe(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function _(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let g=M.mapping;(g===os||g===Fs||g===jo||g===Qo)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(R):M=e.get(M)}return M}function m(R){let M=R.background,g=d.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(R,g));let w=R.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==w){let y=M.image;if(!(y&&(M.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;p===null&&(p=new od(i)),g.renderTarget=p.fromTexture(M,w,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function x(R){let M=!1,g=_(R);g===null?S(a,o):g&&g.isColor&&(S(g,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(R,M){let g=_(M);g&&g.isCubeTexture?(c===void 0&&(c=new ze(new en(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Lr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(QM.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(i0),c.material.toneMapped=rt.getTransfer(g.colorSpace)!==Tt,(u!==g||f!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ze(new Dn(2,2),new _n({name:"BackgroundMaterial",uniforms:Lr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=rt.getTransfer(g.colorSpace)!==Tt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,M){R.getRGB(Ou,Kf(i)),t.buffers.color.setClear(Ou.r,Ou.g,Ou.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:x,addToRenderList:b,dispose:v}}function tb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(C,N,I,O,k){let G=!1,H=f(C,O,I,N);r!==H&&(r=H,c(r.object)),G=d(C,O,I,k),G&&p(C,O,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(C,N,I,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,N,I,O){let k=O.wireframe===!0,G=n[N.id];G===void 0&&(G={},n[N.id]=G);let H=C.isInstancedMesh===!0?C.id:0,$=G[H];$===void 0&&($={},G[H]=$);let V=$[I.id];V===void 0&&(V={},$[I.id]=V);let Z=V[k];return Z===void 0&&(Z=h(l()),V[k]=Z),Z}function h(C){let N=[],I=[],O=[];for(let k=0;k<t;k++)N[k]=0,I[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:O,object:C,attributes:{},index:null}}function d(C,N,I,O){let k=r.attributes,G=N.attributes,H=0,$=I.getAttributes();for(let V in $)if($[V].location>=0){let le=k[V],Ee=G[V];if(Ee===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(Ee=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(Ee=C.instanceColor)),le===void 0||le.attribute!==Ee||Ee&&le.data!==Ee.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function p(C,N,I,O){let k={},G=N.attributes,H=0,$=I.getAttributes();for(let V in $)if($[V].location>=0){let le=G[V];le===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(le=C.instanceColor));let Ee={};Ee.attribute=le,le&&le.data&&(Ee.data=le.data),k[V]=Ee,H++}r.attributes=k,r.attributesNum=H,r.index=O}function _(){let C=r.newAttributes;for(let N=0,I=C.length;N<I;N++)C[N]=0}function m(C){x(C,0)}function x(C,N){let I=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;I[C]=1,O[C]===0&&(i.enableVertexAttribArray(C),O[C]=1),k[C]!==N&&(i.vertexAttribDivisor(C,N),k[C]=N)}function b(){let C=r.newAttributes,N=r.enabledAttributes;for(let I=0,O=N.length;I<O;I++)N[I]!==C[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function S(C,N,I,O,k,G,H){H===!0?i.vertexAttribIPointer(C,N,I,k,G):i.vertexAttribPointer(C,N,I,O,k,G)}function v(C,N,I,O){_();let k=O.attributes,G=I.getAttributes(),H=N.defaultAttributeValues;for(let $ in G){let V=G[$];if(V.location>=0){let Z=k[$];if(Z===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let le=Z.normalized,Ee=Z.itemSize,Ke=e.get(Z);if(Ke===void 0)continue;let J=Ke.buffer,ye=Ke.type,Ce=Ke.bytesPerElement,ke=ye===i.INT||ye===i.UNSIGNED_INT||Z.gpuType===Zc;if(Z.isInterleavedBufferAttribute){let ve=Z.data,He=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Dt=Z.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ge=0;Ge<V.locationSize;Ge++)x(V.location+Ge,ve.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ge=0;Ge<V.locationSize;Ge++)m(V.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ge=0;Ge<V.locationSize;Ge++)S(V.location+Ge,Ee/V.locationSize,ye,le,He*Ce,(Dt+Ee/V.locationSize*Ge)*Ce,ke)}else{if(Z.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)x(V.location+ve,Z.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<V.locationSize;ve++)m(V.location+ve);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ve=0;ve<V.locationSize;ve++)S(V.location+ve,Ee/V.locationSize,ye,le,Ee*Ce,Ee/V.locationSize*ve*Ce,ke)}}else if(H!==void 0){let le=H[$];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(V.location,le);break;case 3:i.vertexAttrib3fv(V.location,le);break;case 4:i.vertexAttrib4fv(V.location,le);break;default:i.vertexAttrib1fv(V.location,le)}}}}b()}function R(){y();for(let C in n){let N=n[C];for(let I in N){let O=N[I];for(let k in O){let G=O[k];for(let H in G)u(G[H].object),delete G[H];delete O[k]}}delete n[C]}}function M(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let I in N){let O=N[I];for(let k in O){let G=O[k];for(let H in G)u(G[H].object),delete G[H];delete O[k]}}delete n[C.id]}function g(C){for(let N in n){let I=n[N];for(let O in I){let k=I[O];if(k[C.id]===void 0)continue;let G=k[C.id];for(let H in G)u(G[H].object),delete G[H];delete k[C.id]}}}function w(C){for(let N in n){let I=n[N],O=C.isInstancedMesh===!0?C.id:0,k=I[O];if(k!==void 0){for(let G in k){let H=k[G];for(let $ in H)u(H[$].object),delete H[$];delete k[G]}delete I[O],Object.keys(I).length===0&&delete n[N]}}}function y(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function nb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ib(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ri&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Fn&&g!==In&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,maxSamples:R,samples:M}}function sb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pi,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,S=b*4,v=x.clippingState||null;l.value=v,v=u(p,h,S,d);for(let R=0;R!==S;++R)v[R]=t[R];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=d+_*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,v=d;S!==_;++S,v+=4)a.copy(f[S]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Bg=256,rb=3,ab=20,s0=256,r0=16,ob=3,lb=new D,cb=new xe,Hu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=lb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(cb));let m=new Ca(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bg,cl(e))}_fromTexture(e,t){e.mapping===os||e.mapping===Fs?this._setSize(e.image.length===0?Bg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ku(e,!1,!1),n=Math.log2(e)-rb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ku(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ub(),this._integrationMaterial=hb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/r0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ob)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(s0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ub(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s0}u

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
	`)}function hb(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r0}},`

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
	`)}function fb(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ab}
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
	`)}function db(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===jo||d===Qo)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new dl(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===jo||d===Qo,_=d===os||d===Fs;if(p||_){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new Hu(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return p&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new Hu(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===jo?h.mapping=os:d===Qo&&(h.mapping=Fs),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function pb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ti("WebGLRenderer: "+n+" extension not supported."),s}}}function mb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let b=_!==null?_.count:m.count-1,S=m.count>=65535?gr:mr,v=new S(Math.ceil(b/3)*6,1),R=v.array;if(_!==null){let g=_.array;x=_.version;for(let w=0,y=0;w<b;w+=3){let T=g[w+0],C=g[w+1],N=g[w+2];R[y++]=T,R[y++]=C,R[y++]=C,R[y++]=N,R[y++]=N,R[y++]=T}}else{x=m.version;for(let g=0,w=0;g<b;g+=3){let y=g+0,T=g+1,C=g+2;R[w++]=y,R[w++]=T,R[w++]=T,R[w++]=C,R[w++]=C,R[w++]=y}}v.version=x;let M=r.get(p);M&&e.remove(M),r.set(p,v)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function gb(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function xb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _b(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let y=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*R*4*f),g=new Mo(M,v,R,f);g.type=In,g.needsUpdate=!0;let w=S*4;for(let T=0;T<f;T++){let C=m[T],N=x[T],I=b[T],O=v*R*4*T;for(let k=0;k<C.count;k++){let G=k*w;d===!0&&(s.fromBufferAttribute(C,k),M[O+G+0]=s.x,M[O+G+1]=s.y,M[O+G+2]=s.z,M[O+G+3]=0),p===!0&&(s.fromBufferAttribute(N,k),M[O+G+4]=s.x,M[O+G+5]=s.y,M[O+G+6]=s.z,M[O+G+7]=0),_===!0&&(s.fromBufferAttribute(I,k),M[O+G+8]=s.x,M[O+G+9]=s.y,M[O+G+10]=s.z,M[O+G+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new re(v,R)},n.set(o,h),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function yb(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var vb={[Ef]:"LINEAR_TONE_MAPPING",[Af]:"REINHARD_TONE_MAPPING",[Rf]:"CINEON_TONE_MAPPING",[Cf]:"ACES_FILMIC_TONE_MAPPING",[Pf]:"AGX_TONE_MAPPING",[Lf]:"NEUTRAL_TONE_MAPPING",[If]:"CUSTOM_TONE_MAPPING"};function Mb(i,e,t,n,s,r){let a=new Wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new wt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let f=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ze(u,f),d=new Er(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,b=null,S=[],v=!1,R=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let w=0;w<S.length;w++){let y=S[w];y.setSize&&y.setSize(M,g)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;let g=a.width,w=a.height;S.length>0&&o===null&&(o=new Wn(g,w,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(g,w,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&S.some(T=>T.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new ts(g,w),r===!0&&(c.format=Fi,c.type=Pr)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let T=0;T<S.length;T++){let C=S[T];C.setSize&&C.setSize(g,w),y&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,g){if(m||M.toneMapping===Di&&S.length===0)return!1;if(b=g,g!==null){let w=g.width,y=g.height;(a.width!==w||a.height!==y)&&this.setSize(w,y)}return v===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=Di,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,m=!0;let g=performance.now(),w=(g-R)/1e3;R=g;let y=a,T=o;for(let C=0;C<S.length;C++){let N=S[C];N.enabled!==!1&&(N.render(M,T,y,w),N.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},rt.getTransfer(p)===Tt&&(f.defines.SRGB_TRANSFER="");let C=vb[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(b),M.render(h,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var a0=new an,o0=new ts(1,1),l0=new Co(1),c0=new Mo,u0=new Tc,h0=new Ro,zg=[],kg=[],Hg=new Float32Array(16),Gg=new Float32Array(9),Vg=new Float32Array(4);function Ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zg[s];if(r===void 0&&(r=new Float32Array(s),zg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vu(i,e){let t=kg[e];t===void 0&&(t=new Int32Array(e),kg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Eb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Vg.set(n),i.uniformMatrix2fv(this.addr,!1,Vg),ln(t,n)}}function Ab(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Gg.set(n),i.uniformMatrix3fv(this.addr,!1,Gg),ln(t,n)}}function Rb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Hg.set(n),i.uniformMatrix4fv(this.addr,!1,Hg),ln(t,n)}}function Cb(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function Nb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Wu(i){return i.version===0&&(i.compareFunction=Vf,i.needsUpdate=!0),i}function Ob(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wu(o0):r=a0,t.setTexture2D(e||r,s)}function Bb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||u0,s)}function zb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wu(l0):r=h0,t.setTextureCube(e||r,s)}function kb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||c0,s)}function Hb(i){switch(i){case 5126:return bb;case 35664:return Sb;case 35665:return wb;case 35666:return Tb;case 35674:return Eb;case 35675:return Ab;case 35676:return Rb;case 5124:case 35670:return Cb;case 35667:case 35671:return Ib;case 35668:case 35672:return Pb;case 35669:case 35673:return Lb;case 5125:return Nb;case 36294:return Db;case 36295:return Ub;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return kb}}function Gb(i,e){i.uniform1fv(this.addr,e)}function Vb(i,e){let t=Ba(e,this.size,2);i.uniform2fv(this.addr,t)}function Wb(i,e){let t=Ba(e,this.size,3);i.uniform3fv(this.addr,t)}function Xb(i,e){let t=Ba(e,this.size,4);i.uniform4fv(this.addr,t)}function qb(i,e){let t=Ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yb(i,e){let t=Ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $b(i,e){let t=Ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zb(i,e){i.uniform1iv(this.addr,e)}function Kb(i,e){i.uniform2iv(this.addr,e)}function Jb(i,e){i.uniform3iv(this.addr,e)}function jb(i,e){i.uniform4iv(this.addr,e)}function Qb(i,e){i.uniform1uiv(this.addr,e)}function eS(i,e){i.uniform2uiv(this.addr,e)}function tS(i,e){i.uniform3uiv(this.addr,e)}function nS(i,e){i.uniform4uiv(this.addr,e)}function iS(i,e,t){let n=this.cache,s=e.length,r=Vu(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wu(o0):a=a0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function sS(i,e,t){let n=this.cache,s=e.length,r=Vu(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||u0,r[a])}function rS(i,e,t){let n=this.cache,s=e.length,r=Vu(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wu(l0):a=h0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function aS(i,e,t){let n=this.cache,s=e.length,r=Vu(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||c0,r[a])}function oS(i){switch(i){case 5126:return Gb;case 35664:return Vb;case 35665:return Wb;case 35666:return Xb;case 35674:return qb;case 35675:return Yb;case 35676:return $b;case 5124:case 35670:return Zb;case 35667:case 35671:return Kb;case 35668:case 35672:return Jb;case 35669:case 35673:return jb;case 5125:return Qb;case 36294:return eS;case 36295:return tS;case 36296:return nS;case 35678:case 36198:case 36298:case 36306:case 35682:return iS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return rS;case 36289:case 36303:case 36311:case 36292:return aS}}var ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hb(t.type)}},cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oS(t.type)}},ud=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},rd=/(\w+)(\])?(\[|\.)?/g;function Wg(i,e){i.seq.push(e),i.map[e.id]=e}function lS(i,e,t){let n=i.name,s=n.length;for(rd.lastIndex=0;;){let r=rd.exec(n),a=rd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wg(t,c===void 0?new ld(o,i,e):new cd(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ud(o),Wg(t,f)),t=f}}}var Fa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);lS(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Xg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cS=37297,uS=0;function hS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var qg=new Ze;function fS(i){rt._getMatrix(qg,rt.workingColorSpace,i);let e=`mat3( ${qg.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case yo:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hS(i.getShaderSource(e),o)}else return r}function dS(i,e){let t=fS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pS={[Ef]:"Linear",[Af]:"Reinhard",[Rf]:"Cineon",[Cf]:"ACESFilmic",[Pf]:"AgX",[Lf]:"Neutral",[If]:"Custom"};function mS(i,e){let t=pS[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bu=new D;function gS(){rt.getLuminanceCoefficients(Bu);let i=Bu.x.toFixed(4),e=Bu.y.toFixed(4),t=Bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function _S(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fl(i){return i!==""}function $g(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vS=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(i){return i.replace(vS,MS)}function MS(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hd(t)}var bS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(i){return i.replace(bS,SS)}function SS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var wS={[Jo]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};function TS(i){return wS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ES={[Fs]:"ENVMAP_MODE_REFRACTION"};function AS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ES[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RS={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[hg]:"ENVMAP_BLENDING_MIX",[fg]:"ENVMAP_BLENDING_ADD"};function CS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":RS[i.combine]||"ENVMAP_BLENDING_NONE"}function IS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=TS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=AS(t),f=CS(t),h=xS(t),d=_S(r),p=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fl).join(`
`),m.length>0&&(m+=`
`)):(_=[Jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),m=[Jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?nt.tonemapping_pars_fragment:"",t.toneMapping!==Di?mS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,dS("linearToOutputTexel",t.outputColorSpace),gS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fl).join(`
`)),a=hd(a),a=$g(a,t),a=Zg(a,t),o=hd(o),o=$g(o,t),o=Zg(o,t),a=Kg(a),o=Kg(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=x+_+a,S=x+m+o,v=Xg(s,s.VERTEX_SHADER,b),R=Xg(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(R)||"",O=C.trim(),k=N.trim(),G=I.trim(),H=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,R);else{let V=Yg(s,v,"vertex"),Z=Yg(s,R,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+V+`
`+Z)}else O!==""?Ue("WebGLProgram: Program Info Log:",O):(k===""||G==="")&&($=!1);$&&(T.diagnostics={runnable:H,programLog:O,vertexShader:{log:k,prefix:_},fragmentShader:{log:G,prefix:m}})}s.deleteShader(v),s.deleteShader(R),g=new Fa(s,p),w=yS(s,p)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(p,cS)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=R,this}var PS=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dd(e),t.set(e,n)),n}},dd=class{constructor(e){this.id=PS++,this.code=e,this.usedTimes=0}};function LS(i){return i===Os||i===rl||i===al}function NS(i,e,t,n,s,r){let a=new bo,o=new fd,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,w,y,T,C,N){let I=T.fog,O=C.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||k,G),$=h[g.type],V=n.precision;g.precision!==null&&(V=n.getMaxPrecision(g.precision),V!==g.precision&&Ue("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=Z!==void 0?Z.length:0,Ee=0;O.morphAttributes.position!==void 0&&(Ee=1),O.morphAttributes.normal!==void 0&&(Ee=2),O.morphAttributes.color!==void 0&&(Ee=3);let Ke,J,ye,Ce;if($){let Se=Bi[$];Ke=Se.vertexShader,J=Se.fragmentShader}else{Ke=g.vertexShader,J=g.fragmentShader;let Se=o.getVertexShaderStage(g),Qe=o.getFragmentShaderStage(g);o.update(g,Se,Qe),ye=Se.id,Ce=Qe.id}let ke=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),He=C.isInstancedMesh===!0,Dt=C.isBatchedMesh===!0,Ge=!!g.map,st=!!g.matcap,mt=!!H,te=mt&&H.isPMREMTexture===!0,he=!!g.aoMap,oe=!!g.lightMap,Re=!!g.bumpMap&&g.wireframe===!1,ge=!!g.normalMap,Je=!!g.displacementMap,Fe=!!g.emissiveMap,ot=!!g.metalnessMap,ft=!!g.roughnessMap,bt=g.anisotropy>0,z=g.clearcoat>0,Jt=g.diffuseRoughness>0,lt=g.dispersion>0,At=g.retroreflectivity>0,ce=g.iridescence>0,Wt=g.sheen>0,Ve=g.transmission>0,$e=bt&&!!g.anisotropyMap,P=z&&!!g.clearcoatMap,E=z&&!!g.clearcoatNormalMap,W=z&&!!g.clearcoatRoughnessMap,ne=Jt&&!!g.diffuseRoughnessMap,ee=ce&&!!g.iridescenceMap,ue=ce&&!!g.iridescenceThicknessMap,de=Wt&&!!g.sheenColorMap,j=Wt&&!!g.sheenRoughnessMap,Q=!!g.specularMap,fe=!!g.specularColorMap,Ie=!!g.specularIntensityMap,U=Ve&&!!g.transmissionMap,K=Ve&&!!g.thicknessMap,ie=!!g.gradientMap,ae=!!g.alphaMap,_e=g.alphaTest>0,be=!!g.alphaHash,qe=!!g.extensions,se=Di;g.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(se=i.toneMapping);let je=te?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,De={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:Ke,fragmentShader:J,defines:g.defines,customVertexShaderID:ye,customFragmentShaderID:Ce,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:Dt,batchingColor:Dt&&C._colorsTexture!==null,instancing:He,instancingColor:He&&C.instanceColor!==null,instancingMorph:He&&C.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ge,matcap:st,envMap:mt,envMapMode:mt&&H.mapping,envMapPMREM:te,envMapMaxLod:te?je.length-1:null,envMapSize:te?je[0].width:null,aoMap:he,lightMap:oe,bumpMap:Re,normalMap:ge,displacementMap:Je,emissiveMap:Fe,normalMapObjectSpace:ge&&g.normalMapType===xg,normalMapTangentSpace:ge&&g.normalMapType===ll,packedNormalMap:ge&&g.normalMapType===ll&&LS(g.normalMap.format),metalnessMap:ot,roughnessMap:ft,anisotropy:bt,anisotropyMap:$e,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Jt,diffuseRoughnessMap:ne,dispersion:lt,retroreflection:At,iridescence:ce,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:Wt,sheenColorMap:de,sheenRoughnessMap:j,specularMap:Q,specularColorMap:fe,specularIntensityMap:Ie,transmission:Ve,transmissionMap:U,thicknessMap:K,gradientMap:ie,opaque:g.transparent===!1&&g.blending===La&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:_e,alphaHash:be,combine:g.combine,mapUv:Ge&&d(g.map.channel),aoMapUv:he&&d(g.aoMap.channel),lightMapUv:oe&&d(g.lightMap.channel),bumpMapUv:Re&&d(g.bumpMap.channel),normalMapUv:ge&&d(g.normalMap.channel),displacementMapUv:Je&&d(g.displacementMap.channel),emissiveMapUv:Fe&&d(g.emissiveMap.channel),metalnessMapUv:ot&&d(g.metalnessMap.channel),roughnessMapUv:ft&&d(g.roughnessMap.channel),anisotropyMapUv:$e&&d(g.anisotropyMap.channel),clearcoatMapUv:P&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:de&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(g.sheenRoughnessMap.channel),specularMapUv:Q&&d(g.specularMap.channel),specularColorMapUv:fe&&d(g.specularColorMap.channel),specularIntensityMapUv:Ie&&d(g.specularIntensityMap.channel),transmissionMapUv:U&&d(g.transmissionMap.channel),thicknessMapUv:K&&d(g.thicknessMap.channel),alphaMapUv:ae&&d(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ge||bt),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(Ge||ae),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&ge===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ge&&g.map.isVideoTexture===!0&&rt.getTransfer(g.map.colorSpace)===Tt,decodeVideoTextureEmissive:Fe&&g.emissiveMap.isVideoTexture===!0&&rt.getTransfer(g.emissiveMap.colorSpace)===Tt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===$t,flipSided:g.side===Cn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&g.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let y in g.defines)w.push(y),w.push(g.defines[y]);return g.isRawShaderMaterial===!1&&(m(w,g),x(w,g)),w.push(g.customProgramCacheKey),w.join()}function m(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function x(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let w=h[g.type],y;if(w){let T=Bi[w];y=Fu.clone(T.uniforms)}else y=g.uniforms;return y}function S(g,w){let y=u.get(w);return y!==void 0?++y.usedTimes:(y=new IS(i,w,g,s),c.push(y),u.set(w,y)),y}function v(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:b,acquireProgram:S,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:M}}function DS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function US(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,_,m,x){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:x},i[e]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=p,b.materialVariant=a(h),b.groupOrder=_,b.renderOrder=h.renderOrder,b.z=m,b.group=x),e++,b}function l(h,d,p,_,m,x,b){b.reversedDepth===!0&&(m=-m);let S=o(h,d,p,_,m,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(h,d,p,_,m,x){let b=o(h,d,p,_,m,x);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function u(h,d){t.length>1&&t.sort(h||US),n.length>1&&n.sort(d||jg),s.length>1&&s.sort(d||jg)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function FS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qg,i.set(n,[a])):s>=r.length?(a=new Qg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function OS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new xe};break;case"SpotLight":t={position:new D,direction:new D,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function BS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zS=0;function kS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function HS(i){let e=new OS,t=BS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Xe,a=new Xe;function o(c){let u=0,f=0,h=0,d=0,p=0,_=0,m=0,x=0,b=0,S=0,v=0,R=0,M=0,g=0,w=0,y=0;c.sort(kS);for(let C=0,N=c.length;C<N;C++){let I=c[C],O=I.color,k=I.intensity,G=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Os?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=O.r*k,f+=O.g*k,h+=O.b*k;else if(I.isSunLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,Z=t.get(I);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=H;let le=V.getViewportCount();for(let Ee=0;Ee<le;Ee++)n.sunShadowMatrix[_+Ee]=V.getMatrix(Ee),n.sunShadowCascade[_+Ee]=V._cascadeData[Ee];_+=le,p++}n.sun[d]=$,d++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,Z=t.get(I);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=I.shadow.matrix,R++}n.directional[m]=$,m++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(O).multiplyScalar(k),$.distance=G,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[b]=$;let V=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,V.updateMatrices(I),I.castShadow&&y++),n.spotLightMatrix[b]=V.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[b]=Z,n.spotShadowMap[b]=H,g++}b++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(O).multiplyScalar(k),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=$,S++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let V=I.shadow,Z=t.get(I);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[x]=Z,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=I.shadow.matrix,M++}n.point[x]=$,x++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(k),$.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[v]=$,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==x||T.spotLength!==b||T.rectAreaLength!==S||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==R||T.numPointShadows!==M||T.numSpotShadows!==g||T.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=S,n.point.length=x,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-y,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=y,T.sunLength=d,T.directionalLength=m,T.pointLength=x,T.spotLength=b,T.rectAreaLength=S,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=R,T.numPointShadows=M,T.numSpotShadows=g,T.numSpotMaps=w,n.version=zS++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0,m=0,x=u.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let v=c[b];if(v.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),h++}else if(v.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function e0(i){let e=new HS(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function GS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new e0(i),e.set(s,[o])):r>=a.length?(o=new e0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var VS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WS=`uniform sampler2D shadow_pass;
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
}`,XS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],qS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],t0=new Xe,hl=new D,ad=new D;function YS(i,e,t){let n=new Ns,s=new re,r=new re,a=new Mt,o=new Uc,l=new Fc,c={},u=t.maxTextureSize,f={[Ni]:Cn,[Cn]:Ni,[$t]:$t},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:VS,fragmentShader:WS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jo;let x=this.type;this.render=function(M,g,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===qm&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jo);let y=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Rr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=x!==this.type;I&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=M.length;O<k;O++){let G=M[O],H=G.shadow;if(H===void 0){Ue("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Pa){if(G.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Wn(s.x,s.y,{format:Os,type:_i,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new ts(s.x,s.y,In),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=Ai,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Pt,H.map.depthTexture.magFilter=Pt}else G.isPointLight?(H.map=new dl(s.x),H.map.depthTexture=new Co(s.x,xi)):(H.map=new Wn(s.x,s.y),H.map.depthTexture=new ts(s.x,s.y,xi)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=Ai,this.type===Jo?(H.map.depthTexture.compareFunction=V?Gf:Hf,H.map.depthTexture.minFilter=Yt,H.map.depthTexture.magFilter=Yt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Pt,H.map.depthTexture.magFilter=Pt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,w);let le=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let Ee=0;Ee<Z;Ee++){let Ke=H.getCamera(Ee);if(G.isPointLight){let J=H.camera,ye=H.matrix,Ce=G.distance||J.far;Ce!==J.far&&(J.far=Ce,J.updateProjectionMatrix()),hl.setFromMatrixPosition(G.matrixWorld),J.position.copy(hl),ad.copy(J.position),ad.add(XS[Ee]),J.up.copy(qS[Ee]),J.lookAt(ad),J.updateMatrixWorld(),ye.makeTranslation(-hl.x,-hl.y,-hl.z),t0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(t0,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(Ee);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}n=H.getFrustum(Ee),v(g,w,Ke,G,le,this.type)}H.isPointLightShadow!==!0&&this.type===Pa&&b(H,w),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(y,T,C)};function b(M,g){let w=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Wn(s.x,s.y,{format:Os,type:_i}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,w,h,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,w,d,_,null)}function S(M,g,w,y){let T=null,C=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)T=C;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=T.uuid,I=g.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let k=O[I];k===void 0&&(k=T.clone(),O[I]=k,g.addEventListener("dispose",R)),T=k}if(T.visible=g.visible,T.wireframe=g.wireframe,y===Pa?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:f[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=w}return T}function v(M,g,w,y,T,C){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Pa)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let O=e.update(M),k=M.material;if(Array.isArray(k)){let G=O.groups;for(let H=0,$=G.length;H<$;H++){let V=G[H],Z=k[V.materialIndex];if(Z&&Z.visible){let le=S(M,Z,y,C);M.onBeforeShadow(i,M,g,w,O,le,V),i.renderBufferDirect(w,null,O,le,M,V),M.onAfterShadow(i,M,g,w,O,le,V)}}}else if(k.visible){let G=S(M,k,y,C);M.onBeforeShadow(i,M,g,w,O,G,null),i.renderBufferDirect(w,null,O,G,M,null),M.onAfterShadow(i,M,g,w,O,G,null)}}let I=M.children;for(let O=0,k=I.length;O<k;O++)v(I[O],g,w,y,T,C)}function R(M){M.target.removeEventListener("dispose",R);for(let w in c){let y=c[w],T=M.target.uuid;T in y&&(y[T].dispose(),delete y[T])}}}function $S(i,e){function t(){let U=!1,K=new Mt,ie=null,ae=new Mt(0,0,0,0);return{setMask:function(_e){ie!==_e&&!U&&(i.colorMask(_e,_e,_e,_e),ie=_e)},setLocked:function(_e){U=_e},setClear:function(_e,be,qe,se,je){je===!0&&(_e*=se,be*=se,qe*=se),K.set(_e,be,qe,se),ae.equals(K)===!1&&(i.clearColor(_e,be,qe,se),ae.copy(K))},reset:function(){U=!1,ie=null,ae.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,ie=null,ae=null,_e=null;return{setReversed:function(be){if(K!==be){let qe=e.get("EXT_clip_control");be?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),K=be;let se=_e;_e=null,this.setClear(se)}},getReversed:function(){return K},setTest:function(be){be?ve(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(be){ie!==be&&!U&&(i.depthMask(be),ie=be)},setFunc:function(be){if(K&&(be=Ag[be]),ae!==be){switch(be){case xc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case fa:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=be}},setLocked:function(be){U=be},setClear:function(be){_e!==be&&(_e=be,K&&(be=1-be),i.clearDepth(be))},reset:function(){U=!1,ie=null,ae=null,_e=null,K=!1}}}function s(){let U=!1,K=null,ie=null,ae=null,_e=null,be=null,qe=null,se=null,je=null;return{setTest:function(De){U||(De?ve(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(De){K!==De&&!U&&(i.stencilMask(De),K=De)},setFunc:function(De,Se,Qe){(ie!==De||ae!==Se||_e!==Qe)&&(i.stencilFunc(De,Se,Qe),ie=De,ae=Se,_e=Qe)},setOp:function(De,Se,Qe){(be!==De||qe!==Se||se!==Qe)&&(i.stencilOp(De,Se,Qe),be=De,qe=Se,se=Qe)},setLocked:function(De){U=De},setClear:function(De){je!==De&&(i.clearStencil(De),je=De)},reset:function(){U=!1,K=null,ie=null,ae=null,_e=null,be=null,qe=null,se=null,je=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,x=null,b=null,S=null,v=null,R=null,M=null,g=null,w=new xe(0,0,0),y=0,T=!1,C=null,N=null,I=null,O=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=$>=2);let Z=null,le={},Ee=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),J=new Mt().fromArray(Ee),ye=new Mt().fromArray(Ke);function Ce(U,K,ie,ae){let _e=new Uint8Array(4),be=i.createTexture();i.bindTexture(U,be),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ie;qe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(K+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return be}let ke={};ke[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(fa),ge(!1),Je(Mf),ve(i.CULL_FACE),oe(Rr);function ve(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function He(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Dt(U,K){return U===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[U]===K?!1:(i.bindFramebuffer(U,K),h[U]=K,!0)}function Ge(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),h[U]||null}function st(U,K){let ie=p,ae=!1;if(U){ie=d.get(K),ie===void 0&&(ie=[],d.set(K,ie));let _e=U.textures;if(ie.length!==_e.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let be=0,qe=_e.length;be<qe;be++)ie[be]=i.COLOR_ATTACHMENT0+be;ie.length=_e.length,ae=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ie)}function mt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let te={[Ir]:i.FUNC_ADD,[$m]:i.FUNC_SUBTRACT,[Zm]:i.FUNC_REVERSE_SUBTRACT};te[Km]=i.MIN,te[Jm]=i.MAX;let he={[jm]:i.ZERO,[Qm]:i.ONE,[eg]:i.SRC_COLOR,[wf]:i.SRC_ALPHA,[ag]:i.SRC_ALPHA_SATURATE,[sg]:i.DST_COLOR,[ng]:i.DST_ALPHA,[tg]:i.ONE_MINUS_SRC_COLOR,[Tf]:i.ONE_MINUS_SRC_ALPHA,[rg]:i.ONE_MINUS_DST_COLOR,[ig]:i.ONE_MINUS_DST_ALPHA,[og]:i.CONSTANT_COLOR,[lg]:i.ONE_MINUS_CONSTANT_COLOR,[cg]:i.CONSTANT_ALPHA,[ug]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(U,K,ie,ae,_e,be,qe,se,je,De){if(U===Rr){m===!0&&(He(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),U!==Ym){if(U!==x||De!==T){if((b!==Ir||R!==Ir)&&(i.blendEquation(i.FUNC_ADD),b=Ir,R=Ir),De)switch(U){case La:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFunc(i.ONE,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",U);break}else switch(U){case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bf:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sf:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",U);break}S=null,v=null,M=null,g=null,w.set(0,0,0),y=0,x=U,T=De}return}_e=_e||K,be=be||ie,qe=qe||ae,(K!==b||_e!==R)&&(i.blendEquationSeparate(te[K],te[_e]),b=K,R=_e),(ie!==S||ae!==v||be!==M||qe!==g)&&(i.blendFuncSeparate(he[ie],he[ae],he[be],he[qe]),S=ie,v=ae,M=be,g=qe),(se.equals(w)===!1||je!==y)&&(i.blendColor(se.r,se.g,se.b,je),w.copy(se),y=je),x=U,T=!1}function Re(U,K){U.side===$t?He(i.CULL_FACE):ve(i.CULL_FACE);let ie=U.side===Cn;K&&(ie=!ie),ge(ie),U.blending===La&&U.transparent===!1?oe(Rr):oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ae=U.stencilWrite;o.setTest(ae),ae&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function Je(U){U!==Wm?(ve(i.CULL_FACE),U!==N&&(U===Mf?i.cullFace(i.BACK):U===Xm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),N=U}function Fe(U){U!==I&&(H&&i.lineWidth(U),I=U)}function ot(U,K,ie){U?(ve(i.POLYGON_OFFSET_FILL),(O!==K||k!==ie)&&(O=K,k=ie,a.getReversed()&&(K=-K,ie=-ie),i.polygonOffset(K,ie))):He(i.POLYGON_OFFSET_FILL)}function ft(U){U?ve(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function bt(U){U===void 0&&(U=i.TEXTURE0+G-1),Z!==U&&(i.activeTexture(U),Z=U)}function z(U,K,ie){ie===void 0&&(Z===null?ie=i.TEXTURE0+G-1:ie=Z);let ae=le[ie];ae===void 0&&(ae={type:void 0,texture:void 0},le[ie]=ae),(ae.type!==U||ae.texture!==K)&&(Z!==ie&&(i.activeTexture(ie),Z=ie),i.bindTexture(U,K||ke[U]),ae.type=U,ae.texture=K)}function Jt(){let U=le[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function ce(){try{i.texSubImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){We("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){We("WebGLState:",U)}}function W(){try{i.texImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function ne(){try{i.texImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function ee(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function ue(U,K){f[U]!==K&&(i.pixelStorei(U,K),f[U]=K)}function de(U){J.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function j(U){ye.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ye.copy(U))}function Q(U,K){let ie=c.get(K);ie===void 0&&(ie=new WeakMap,c.set(K,ie));let ae=ie.get(U);ae===void 0&&(ae=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,ae,ae),ie.set(U,ae))}function fe(U,K,ie){let _e=c.get(K).get(U);l[_e]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,ie),l[_e]=ie)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,le={},h={},l={},d=new WeakMap,p=[],_=null,m=!1,x=null,b=null,S=null,v=null,R=null,M=null,g=null,w=new xe(0,0,0),y=0,T=!1,C=null,N=null,I=null,O=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:He,bindFramebuffer:Dt,getBoundFramebuffer:Ge,drawBuffers:st,useProgram:mt,setBlending:oe,setMaterial:Re,setFlipSided:ge,setCullFace:Je,setLineWidth:Fe,setPolygonOffset:ot,setScissorTest:ft,activeTexture:bt,bindTexture:z,unbindTexture:Jt,compressedTexImage2D:lt,compressedTexImage3D:At,texImage2D:W,texImage3D:ne,pixelStorei:ue,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:fe,texStorage2D:P,texStorage3D:E,texSubImage2D:ce,texSubImage3D:Wt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:$e,scissor:de,viewport:j,reset:Ie}}function ZS(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return m?new OffscreenCanvas(P,E):ga("canvas")}function b(P,E,W){let ne=1,ee=$e(P);if((ee.width>W||ee.height>W)&&(ne=W/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ue=Math.floor(ne*ee.width),de=Math.floor(ne*ee.height);h===void 0&&(h=x(ue,de));let j=E?x(ue,de):h;return j.width=ue,j.height=de,j.getContext("2d").drawImage(P,0,0,ue,de),Ue("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+de+")."),j}else return"data"in P&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function S(P){return P.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,W,ne,ee,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&de&&(j=de.R16_EXT),W===i.SHORT&&de&&(j=de.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),E===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&de&&(j=de.RG16_EXT),W===i.SHORT&&de&&(j=de.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&de&&(j=de.RGB16_EXT),W===i.SHORT&&de&&(j=de.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let Q=ue?yo:rt.getTransfer(ee);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Q===Tt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&de&&(j=de.RGBA16_EXT),W===i.SHORT&&de&&(j=de.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(P,E){let W;return P?E===null||E===xi||E===Pr?W=i.DEPTH24_STENCIL8:E===In?W=i.DEPTH32F_STENCIL8:E===Da&&(W=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xi||E===Pr?W=i.DEPTH_COMPONENT24:E===In?W=i.DEPTH_COMPONENT32F:E===Da&&(W=i.DEPTH_COMPONENT16),W}function w(P,E){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pt&&P.minFilter!==Yt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function y(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),_.register(P,E,E)}function T(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function C(P){I(P.target)}function N(P){O(P.target)}function I(P){P.removeEventListener("dispose",C),T(P),G(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function O(P){P.removeEventListener("dispose",N),T(P),$(P)}function k(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):I(E))}p.clear(),f.clear()}function G(P){let E=n.get(P);if(E.__webglInit===void 0)return;let W=P.source,ne=d.get(W);if(ne){let ee=ne[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(P),Object.keys(ne).length===0&&d.delete(W)}n.remove(P)}function H(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let W=P.source,ne=d.get(W);delete ne[E.__cacheKey],a.memory.textures--}function $(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&I(W),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let ue=0;ue<E.__webglFramebuffer[ee].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[ee][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[ee]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ne=P.textures;for(let ee=0,ue=ne.length;ee<ue;ee++){let de=n.get(ne[ee]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ne[ee])}n.remove(P)}let V=0;function Z(){V=0}function le(){return V}function Ee(P){V=P}function Ke(){let P=V;return P>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function J(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ye(P,E){let W=n.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ne=P.image;if(ne===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(W,P,E);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function Ce(P,E){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){oe(W,P,E);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function ke(P,E){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){oe(W,P,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function ve(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Re(W,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let He={[ni]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},Dt={[Pt]:i.NEAREST,[Na]:i.NEAREST_MIPMAP_NEAREST,[el]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[$c]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Ge={[yg]:i.NEVER,[Vf]:i.ALWAYS,[vg]:i.LESS,[Hf]:i.LEQUAL,[Mg]:i.EQUAL,[Gf]:i.GEQUAL,[bg]:i.GREATER,[Sg]:i.NOTEQUAL};function st(P,E){let W=E.magFilter,ne=E.minFilter;if(E.type===In&&E.format!==Ai&&E.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((W!==Pt||ne!==Pt&&ne!==Na)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Pt,ne=ne!==Pt&&ne!==Yt&&E.mipmaps.length>0?Na:Pt),i.texParameteri(P,i.TEXTURE_WRAP_S,He[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,He[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,He[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Dt[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Dt[ne]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ge[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pt||E.minFilter!==el&&E.minFilter!==Ui||E.type===In&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function mt(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),y(E));let ne=E.source,ee=d.get(ne);ee===void 0&&(ee={},d.set(ne,ee));let ue=J(E);if(ue!==P.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[ue].usedTimes++;let de=ee[P.__cacheKey];de!==void 0&&(ee[P.__cacheKey].usedTimes--,de.usedTimes===0&&H(E)),P.__cacheKey=ue,P.__webglTexture=ee[ue].texture}return W}function te(P,E,W){return Math.floor(Math.floor(P/W)/E)}function he(P,E,W,ne){let ue=P.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,ne,E.data);else{ue.sort((Ie,U)=>Ie.start-U.start);let de=0;for(let Ie=1;Ie<ue.length;Ie++){let U=ue[de],K=ue[Ie],ie=U.start+U.count,ae=te(K.start,E.width,4),_e=te(U.start,E.width,4);K.start<=ie+1&&ae===_e&&te(K.start+K.count-1,E.width,4)===ae?U.count=Math.max(U.count,K.start+K.count-U.start):(++de,ue[de]=K)}ue.length=de+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ie=0,U=ue.length;Ie<U;Ie++){let K=ue[Ie],ie=Math.floor(K.start/4),ae=Math.ceil(K.count/4),_e=ie%E.width,be=Math.floor(ie/E.width),qe=ae,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,_e,be,qe,se,W,ne,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function oe(P,E,W){let ne=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=mt(P,E),ue=E.source;t.bindTexture(ne,P.__webglTexture,i.TEXTURE0+W);let de=n.get(ue);if(ue.version!==de.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let se=rt.getPrimaries(rt.workingColorSpace),je=E.colorSpace===ls?null:rt.getPrimaries(E.colorSpace),De=E.colorSpace===ls||se===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=b(E.image,!1,s.maxTextureSize);Q=Ve(E,Q);let fe=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),U=M(E.internalFormat,fe,Ie,E.normalized,E.colorSpace,E.isVideoTexture);st(ne,E);let K,ie=E.mipmaps,ae=E.isVideoTexture!==!0,_e=de.__version===void 0||ee===!0,be=ue.dataReady,qe=w(E,Q);if(E.isDepthTexture)U=g(E.format===Fi,E.type),_e&&(ae?t.texStorage2D(i.TEXTURE_2D,1,U,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,fe,Ie,null));else if(E.isDataTexture)if(ie.length>0){ae&&_e&&t.texStorage2D(i.TEXTURE_2D,qe,U,ie[0].width,ie[0].height);for(let se=0,je=ie.length;se<je;se++)K=ie[se],ae?be&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,fe,Ie,K.data):t.texImage2D(i.TEXTURE_2D,se,U,K.width,K.height,0,fe,Ie,K.data);E.generateMipmaps=!1}else ae?(_e&&t.texStorage2D(i.TEXTURE_2D,qe,U,Q.width,Q.height),be&&he(E,Q,fe,Ie)):t.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,fe,Ie,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,U,ie[0].width,ie[0].height,Q.depth);for(let se=0,je=ie.length;se<je;se++)if(K=ie[se],E.format!==ri)if(fe!==null)if(ae){if(be)if(E.layerUpdates.size>0){let De=Qf(K.width,K.height,E.format,E.type);for(let Se of E.layerUpdates){let Qe=K.data.subarray(Se*De/K.data.BYTES_PER_ELEMENT,(Se+1)*De/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Se,K.width,K.height,1,fe,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Q.depth,fe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,U,K.width,K.height,Q.depth,0,K.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Q.depth,fe,Ie,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,U,K.width,K.height,Q.depth,0,fe,Ie,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ae&&_e&&t.texStorage2D(i.TEXTURE_2D,qe,U,ie[0].width,ie[0].height);for(let se=0,je=ie.length;se<je;se++)K=ie[se],E.format!==ri?fe!==null?ae?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,fe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,se,U,K.width,K.height,0,K.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?be&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,fe,Ie,K.data):t.texImage2D(i.TEXTURE_2D,se,U,K.width,K.height,0,fe,Ie,K.data)}else if(E.isDataArrayTexture)if(ae){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,U,Q.width,Q.height,Q.depth),be)if(E.layerUpdates.size>0){let se=Qf(Q.width,Q.height,E.format,E.type);for(let je of E.layerUpdates){let De=Q.data.subarray(je*se/Q.data.BYTES_PER_ELEMENT,(je+1)*se/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,Q.width,Q.height,1,fe,Ie,De)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ie,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,fe,Ie,Q.data);else if(E.isData3DTexture)ae?(_e&&t.texStorage3D(i.TEXTURE_3D,qe,U,Q.width,Q.height,Q.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ie,Q.data)):t.texImage3D(i.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,fe,Ie,Q.data);else if(E.isFramebufferTexture){if(_e)if(ae)t.texStorage2D(i.TEXTURE_2D,qe,U,Q.width,Q.height);else{let se=Q.width,je=Q.height;for(let De=0;De<qe;De++)t.texImage2D(i.TEXTURE_2D,De,U,se,je,0,fe,Ie,null),se>>=1,je>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==se){se.appendChild(Q),f.add(E),se.onpaint=Qe=>{let jt=Qe.changedElements;for(let li of f)jt.includes(li.image)&&(li.needsUpdate=!0)},se.requestPaint();return}let je;try{je=se.getElementImageDefaultSize(Q)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;se.requestPaint();return}let De=Math.ceil(je.width),Se=Math.ceil(je.height);if(De===0||Se===0)return;(_e||P.__width!==De||P.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=De,P.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:De,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&_e){let se=$e(ie[0]);t.texStorage2D(i.TEXTURE_2D,qe,U,se.width,se.height)}for(let se=0,je=ie.length;se<je;se++)K=ie[se],ae?be&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe,Ie,K):t.texImage2D(i.TEXTURE_2D,se,U,fe,Ie,K);E.generateMipmaps=!1}else if(ae){if(_e){let se=$e(Q);t.texStorage2D(i.TEXTURE_2D,qe,U,se.width,se.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ie,Q)}else t.texImage2D(i.TEXTURE_2D,0,U,fe,Ie,Q);S(E)&&E.mipmapsAutoUpdate===!0&&v(ne),de.__version=ue.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Re(P,E,W){if(E.image.length!==6)return;let ne=mt(P,E),ee=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let ue=n.get(ee);if(ee.version!==ue.__version||ne===!0){t.activeTexture(i.TEXTURE0+W);let de=rt.getPrimaries(rt.workingColorSpace),j=E.colorSpace===ls?null:rt.getPrimaries(E.colorSpace),Q=E.colorSpace===ls||de===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,Ie=E.image[0]&&E.image[0].isDataTexture,U=[];for(let Se=0;Se<6;Se++)!fe&&!Ie?U[Se]=b(E.image[Se],!0,s.maxCubemapSize):U[Se]=Ie?E.image[Se].image:E.image[Se],U[Se]=Ve(E,U[Se]);let K=U[0],ie=r.convert(E.format,E.colorSpace),ae=r.convert(E.type),_e=M(E.internalFormat,ie,ae,E.normalized,E.colorSpace),be=E.isVideoTexture!==!0,qe=ue.__version===void 0||ne===!0,se=ee.dataReady,je=w(E,K);st(i.TEXTURE_CUBE_MAP,E);let De;if(E.isDepthTexture){if(_e=g(E.format===Fi,E.type),qe)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,K.width,K.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,K.width,K.height,0,ie,ae,null)}else if(fe){be&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,_e,K.width,K.height);for(let Se=0;Se<6;Se++){De=U[Se].mipmaps;for(let Qe=0;Qe<De.length;Qe++){let jt=De[Qe];E.format!==ri?ie!==null?be?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,0,0,jt.width,jt.height,ie,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,_e,jt.width,jt.height,0,jt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,0,0,jt.width,jt.height,ie,ae,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,_e,jt.width,jt.height,0,ie,ae,jt.data)}}}else{if(De=E.mipmaps,be&&qe){De.length>0&&je++;let Se=$e(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ie){be?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,U[Se].width,U[Se].height,ie,ae,U[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,U[Se].width,U[Se].height,0,ie,ae,U[Se].data);for(let Qe=0;Qe<De.length;Qe++){let li=De[Qe].image[Se].image;be?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,0,0,li.width,li.height,ie,ae,li.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,_e,li.width,li.height,0,ie,ae,li.data)}}else{be?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ie,ae,U[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,ie,ae,U[Se]);for(let Qe=0;Qe<De.length;Qe++){let jt=De[Qe];be?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,0,0,ie,ae,jt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,_e,ie,ae,jt.image[Se])}}}S(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ue.__version=ee.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ge(P,E,W,ne,ee,ue){let de=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=M(W.internalFormat,de,j,W.normalized,W.colorSpace),fe=n.get(E),Ie=n.get(W);if(Ie.__renderTarget=E,!fe.__hasExternalTextures){let U=Math.max(1,E.width>>ue),K=Math.max(1,E.height>>ue);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,Q,U,K,E.depth,0,de,j,null):t.texImage2D(ee,ue,Q,U,K,0,de,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ce(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,Ie.__webglTexture,0,At(E)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,Ie.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(P,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ne=E.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,ue=g(E.stencilBuffer,ee),de=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(E),ue,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(E),ue,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ue,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,P)}else{let ne=E.textures;for(let ee=0;ee<ne.length;ee++){let ue=ne[ee],de=r.convert(ue.format,ue.colorSpace),j=r.convert(ue.type),Q=M(ue.internalFormat,de,j,ue.normalized,ue.colorSpace);ce(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(E),Q,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(P,E,W){let ne=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(E.depthTexture);ee.__renderTarget=E;let ue=ne?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||ue.width!==E.width||ue.height!==E.height)&&(ue.width=E.width,ue.height=E.height,E.depthTexture.needsUpdate=!0),ne?ve(E.depthTexture,0):ye(E.depthTexture,0);let de=ee.__webglTexture,j=At(E),Q=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,fe=E.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ai)ce(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,Q,de,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,fe,Q,de,0);else if(E.depthTexture.format===Fi)ce(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,Q,de,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,fe,Q,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(P){let E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=ne}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ne=0;ne<6;ne++)Fe(E.__webglFramebuffer[ne],P,ne);else P.texture.mipmaps.length>0?Fe(E.__webglFramebuffer[0],P,0):Fe(E.__webglFramebuffer,P,0);else if(W){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=i.createRenderbuffer(),Je(E.__webglDepthbuffer[ne],P,!1);else{let ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Je(E.__webglDepthbuffer,P,!1);else{let ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(P,E,W){let ne=n.get(P);E!==void 0&&ge(ne.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ot(P)}function bt(P){let E=P.texture,W=n.get(P),ne=n.get(E);P.addEventListener("dispose",N),y(P);let ee=P.textures,ue=P.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=E.version,a.memory.textures++),ue){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(de)for(let j=0,Q=ee.length;j<Q;j++){let fe=n.get(ee[j]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ce(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let Q=ee[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let fe=r.convert(Q.format,Q.colorSpace),Ie=r.convert(Q.type),U=M(Q.internalFormat,fe,Ie,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),K=At(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),st(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ge(W.__webglFramebuffer[j][Q],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ge(W.__webglFramebuffer[j],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(de){for(let j=0,Q=ee.length;j<Q;j++){let fe=ee[j],Ie=n.get(fe),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Ie.__webglTexture),st(U,fe),ge(W.__webglFramebuffer,P,fe,i.COLOR_ATTACHMENT0+j,U,0),S(fe)&&v(U)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ne.__webglTexture),st(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ge(W.__webglFramebuffer[Q],P,E,i.COLOR_ATTACHMENT0,j,Q);else ge(W.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,j,0);S(E)?v(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ot(P)}function z(P){let E=P.textures;for(let W=0,ne=E.length;W<ne;W++){let ee=E[W];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let ue=R(P),de=n.get(ee).__webglTexture;t.bindTexture(ue,de),v(ue),t.unbindTexture()}}}let Jt=[];function lt(P){if(P.samples>0){if(ce(P)===!1){let E=P.textures,W=P.width,ne=P.height,ee=i.COLOR_BUFFER_BIT,ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(P),j=E.length>1;if(j)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[fe]);let Ie=n.get(E[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,W,ne,0,0,W,ne,ee,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Jt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,de.__webglColorRenderbuffer[fe]);let Ie=n.get(E[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function At(P){return Math.min(s.maxSamples,P.samples)}function ce(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(P){let E=a.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Ve(P,E){let W=P.colorSpace,ne=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==wn&&W!==ls&&(rt.getTransfer(W)===Tt?(ne!==ri||ee!==Fn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",W)),E}function $e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=Z,this.getTextureUnits=le,this.setTextureUnits=Ee,this.setTexture2D=ye,this.setTexture2DArray=Ce,this.setTexture3D=ke,this.setTextureCube=ve,this.rebindTextures=ft,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ce,this.dispose=k}function KS(i,e){function t(n,s=ls){let r,a=rt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Df)return i.BYTE;if(n===Uf)return i.SHORT;if(n===Da)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===Bf)return i.ALPHA;if(n===zf)return i.RGB;if(n===ri)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===jc)return i.RED;if(n===Qc)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===eu)return i.RG_INTEGER;if(n===tu)return i.RGBA_INTEGER;if(n===tl||n===nl||n===il||n===sl)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nu||n===iu||n===su||n===ru)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ru)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===au||n===ou||n===lu||n===cu||n===uu||n===rl||n===hu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===au||n===ou)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cu)return r.COMPRESSED_R11_EAC;if(n===uu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rl)return r.COMPRESSED_RG11_EAC;if(n===hu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fu||n===du||n===pu||n===mu||n===gu||n===xu||n===_u||n===yu||n===vu||n===Mu||n===bu||n===Su||n===wu||n===Tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===du)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_u)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Su)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tu)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eu||n===Au||n===Ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Eu)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cu||n===Iu||n===al||n===Pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var JS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jS=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:JS,fragmentShader:jS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new pd,x={},b=t.getContextAttributes(),S=null,v=null,R=[],M=[],g=new re,w=null,y=null,T=new rn;T.viewport=new Mt;let C=new rn;C.viewport=new Mt;let N=[T,C],I=new Vc,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ye=R[J];return ye===void 0&&(ye=new ya,R[J]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(J){let ye=R[J];return ye===void 0&&(ye=new ya,R[J]=ye),ye.getGripSpace()},this.getHand=function(J){let ye=R[J];return ye===void 0&&(ye=new ya,R[J]=ye),ye.getHandSpace()};function G(J){let ye=M.indexOf(J.inputSource);if(ye===-1)return;let Ce=R[ye];Ce!==void 0&&(Ce.update(J.inputSource,J.frame,c||a),Ce.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let J=0;J<R.length;J++){let ye=M[J];ye!==null&&(M[J]=null,R[J].disconnect(ye))}O=null,k=null,m.reset();for(let J in x)delete x[J];if(e.setRenderTarget(S),d=null,h=null,f=null,s=null,v=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),y!==null){let J=y.camera;J.fov=y.fov,J.zoom=y.zoom,J.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,ke=null,ve=null;b.depth&&(ve=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=b.stencil?Fi:Ai,ke=b.stencil?Pr:xi);let He={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Wn(h.textureWidth,h.textureHeight,{format:ri,type:Fn,depthTexture:new ts(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Wn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(J){for(let ye=0;ye<J.removed.length;ye++){let Ce=J.removed[ye],ke=M.indexOf(Ce);ke>=0&&(M[ke]=null,R[ke].disconnect(Ce))}for(let ye=0;ye<J.added.length;ye++){let Ce=J.added[ye],ke=M.indexOf(Ce);if(ke===-1){for(let He=0;He<R.length;He++)if(He>=M.length){M.push(Ce),ke=He;break}else if(M[He]===null){M[He]=Ce,ke=He;break}if(ke===-1)break}let ve=R[ke];ve&&ve.connect(Ce)}}function V(J,ye){ye===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ye.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ye=J.near,Ce=J.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),I.near=C.near=T.near=ye,I.far=C.far=T.far=Ce,(O!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,k=I.far),I.layers.mask=J.layers.mask|6,T.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let ke=J.parent,ve=I.cameras;V(I,ke);for(let He=0;He<ve.length;He++)V(ve[He],ke);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),y===null&&J.isPerspectiveCamera&&(y={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,I,ke)};function Z(J,ye,Ce){Ce===null?J.matrix.copy(ye.matrixWorld):(J.matrix.copy(Ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(ye.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ye.projectionMatrix),J.projectionMatrixInverse.copy(ye.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=pr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(J){return x[J]};let le=null;function Ee(J,ye){if(u=ye.getViewerPose(c||a),p=ye,u!==null){let Ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ke=!1;Ce.length!==I.cameras.length&&(I.cameras.length=0,ke=!0);for(let Ge=0;Ge<Ce.length;Ge++){let st=Ce[Ge],mt=null;if(d!==null)mt=d.getViewport(st);else{let he=f.getViewSubImage(h,st);mt=he.viewport,Ge===0&&(e.setRenderTargetTextures(v,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(v))}let te=N[Ge];te===void 0&&(te=new rn,te.layers.enable(Ge),te.viewport=new Mt,N[Ge]=te),te.matrix.fromArray(st.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(st.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(mt.x,mt.y,mt.width,mt.height),Ge===0&&(I.matrix.copy(te.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ke===!0&&I.cameras.push(te)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ge=f.getDepthInformation(Ce[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Ge=0;Ge<Ce.length;Ge++){let st=Ce[Ge].camera;if(st){let mt=x[st];mt||(mt=new Io,x[st]=mt);let te=f.getCameraImage(st);mt.sourceTexture=te}}}}for(let Ce=0;Ce<R.length;Ce++){let ke=M[Ce],ve=R[Ce];ke!==null&&ve!==void 0&&ve.update(ke,ye,c||a)}le&&le(J,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}let Ke=new n0;Ke.setAnimationLoop(Ee),this.setAnimationLoop=function(J){le=J},this.dispose=function(){}}},QS=new Xe,f0=new Ze;f0.set(-1,0,0,0,1,0,0,0,1);function e1(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Kf(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,b,S,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&d(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,b,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Cn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Cn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let b=e.get(x),S=b.envMap,v=b.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(QS.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(f0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,b,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*b,m.scale.value=S*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,b){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Cn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let b=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t1(i,e,t,n){let s={},r={};function a(b,S){let v=S.program;n.uniformBlockBinding(b,v,s[b.id])}function o(b,S){let v=s[b.id];v===void 0&&(p(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(b,R);let M=e.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let S=i.createBuffer(),v=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(b){let S=s[b.id],v=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,g=v.length;M<g;M++){let w=v[M];if(Array.isArray(w))for(let y=0,T=w.length;y<T;y++)u(w[y],M,y,R);else u(w,M,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,S,v,R){if(h(b,S,v,R)===!0){let M=b.__offset,g=b.value;if(Array.isArray(g)){let w=0;for(let y=0;y<g.length;y++){let T=g[y],C=_(T,!0);f(T,b.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function f(b,S,v){typeof b=="number"||typeof b=="boolean"?S[v]=b:b.isMatrix3?(S[v]=b.elements[0],S[v+1]=b.elements[1],S[v+2]=b.elements[2],S[v+3]=0,S[v+4]=b.elements[3],S[v+5]=b.elements[4],S[v+6]=b.elements[5],S[v+7]=0,S[v+8]=b.elements[6],S[v+9]=b.elements[7],S[v+10]=b.elements[8],S[v+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-v),v):b.toArray(S,v)}function h(b,S,v,R){let M=b.value,g=S+"_"+v;if(Array.isArray(M)){R[g]===void 0&&(R[g]=[]);let w=R[g],y=!1;for(let T=0;T<M.length;T++)d(M[T],w,T)===!0&&(y=!0);return y}return d(M,R,g)}function d(b,S,v){if(S[v]===void 0)return typeof b=="number"||typeof b=="boolean"?S[v]=b:ArrayBuffer.isView(b)?S[v]=b.slice():S[v]=b.clone(),!0;{let R=S[v];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return S[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function p(b){let S=b.uniforms,v=0,R=16;for(let g=0,w=S.length;g<w;g++){let y=Array.isArray(S[g])?S[g]:[S[g]];for(let T=0,C=y.length;T<C;T++){let N=y[T],I=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(S[g])||Array.isArray(N.value),k=v;for(let H=0,$=I.length;H<$;H++){let V=I[H],Z=_(V,O),le=v%R,Ee=le%Z.boundary,Ke=le+Ee;v+=Ee,Ke!==0&&R-Ke<Z.storage&&(v+=R-Ke),H===0&&(k=v),v+=Z.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((v-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let M=v%R;return M>0&&(v+=R-M),b.__size=v,b.__cache={},this}function _(b,S){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let S=b.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:x}}var n1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function i1(){return Oi===null&&(Oi=new Ls(n1,16,16,Os,_i),Oi.name="DFG_LUT",Oi.minFilter=Yt,Oi.magFilter=Yt,Oi.wrapS=Qn,Oi.wrapT=Qn,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Gu=class{constructor(e={}){let{canvas:t=wg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([tu,eu,Qc]),x=new Set([Fn,xi,Da,Pr,Kc,Jc]),b=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,g=[],w=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,N=null,I=null,O=null,k=null;this._outputColorSpace=yt;let G=0,H=0,$=null,V=-1,Z=null,le=new Mt,Ee=new Mt,Ke=null,J=new xe(0),ye=0,Ce=t.width,ke=t.height,ve=1,He=null,Dt=null,Ge=new Mt(0,0,Ce,ke),st=new Mt(0,0,Ce,ke),mt=!1,te=new Ns,he=new Ec,oe=!1,Re=!1,ge=new Xe,Je=new D,Fe=new Mt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function bt(){return $===null?ve:1}let z=n;function Jt(A,B){return t.getContext(A,B)}let lt,At,ce,Wt,Ve,$e,P,E,W,ne,ee,ue,de,j,Q,fe,Ie,U,K,ie,ae,_e,be;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Se,!1),z===null){let B="webgl2";if(z=Jt(B,A),z===null)throw Jt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(A){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),We("WebGLRenderer: "+A.message),A}function qe(){lt=new pb(z),lt.init(),ae=new KS(z,lt),At=new ib(z,lt,e,ae),ce=new $S(z,lt),At.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),I=z.createFramebuffer(),O=z.createFramebuffer(),k=z.createFramebuffer(),Wt=new xb(z),Ve=new DS,$e=new ZS(z,lt,ce,Ve,At,ae,Wt),P=new db(T),E=new gy(z),_e=new tb(z,E),W=new mb(z,E,Wt,_e),ne=new yb(z,W,E,_e,Wt),U=new _b(z,At,$e),Q=new sb(Ve),ee=new NS(T,P,lt,At,_e,Q),ue=new e1(T,Ve),de=new FS,j=new GS(lt),Ie=new eb(T,P,ce,ne,p,l),fe=new YS(T,ne,At),be=new t1(z,Wt,At,ce),K=new nb(z,lt,Wt),ie=new gb(z,lt,Wt),Wt.programs=ee.programs,T.capabilities=At,T.extensions=lt,T.properties=Ve,T.renderLists=de,T.shadowMap=fe,T.state=ce,T.info=Wt}_!==Fn&&(y=new Mb(_,t.width,t.height,o,s,r));let se=new md(T,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A===void 0||A===ve||(ve=A,this.setSize(Ce,ke,!1))},this.getSize=function(A){return A.set(Ce,ke)},this.setSize=function(A,B,Y=!0){if(se.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,ke=B,t.width=Math.floor(A*ve),t.height=Math.floor(B*ve),Y===!0&&(t.style.width=A+"px",t.style.height=B+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Ce*ve,ke*ve).floor()},this.setDrawingBufferSize=function(A,B,Y){Ce=A,ke=B,ve=Y,t.width=Math.floor(A*Y),t.height=Math.floor(B*Y),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(_===Fn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(le)},this.getViewport=function(A){return A.copy(Ge)},this.setViewport=function(A,B,Y,X){A.isVector4?Ge.set(A.x,A.y,A.z,A.w):Ge.set(A,B,Y,X),ce.viewport(le.copy(Ge).multiplyScalar(bt()).round())},this.getScissor=function(A){return A.copy(st)},this.setScissor=function(A,B,Y,X){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,B,Y,X),ce.scissor(Ee.copy(st).multiplyScalar(bt()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(A){ce.setScissorTest(mt=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){Dt=A},this.getClearColor=function(A){return A.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Y=!0){let X=0;if(A){let q=!1;if($!==null){let pe=$.texture.format;q=m.has(pe)}if(q){let pe=$.texture.type,Pe=x.has(pe),me=Ie.getClearColor(),we=Ie.getClearAlpha(),Be=me.r,Ye=me.g,dt=me.b;Pe?(b[0]=Be,b[1]=Ye,b[2]=dt,b[3]=we,z.clearBufferuiv(z.COLOR,0,b)):(S[0]=Be,S[1]=Ye,S[2]=dt,S[3]=we,z.clearBufferiv(z.COLOR,0,S))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),y!==null&&y.dispose(),Ie.dispose(),de.dispose(),j.dispose(),$e.dispose(),Ve.dispose(),P.dispose(),ne.dispose(),W.dispose(),_e.dispose(),be.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",Op),se.removeEventListener("sessionend",Bp),tr.stop()};function je(A){A.preventDefault(),vo("WebGLRenderer: Context Lost."),C=!0}function De(){vo("WebGLRenderer: Context Restored."),C=!1;let A=Wt.autoReset,B=fe.enabled,Y=fe.autoUpdate,X=fe.needsUpdate,q=fe.type;qe(),Wt.autoReset=A,fe.enabled=B,fe.autoUpdate=Y,fe.needsUpdate=X,fe.type=q}function Se(A){We("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qe(A){let B=A.target;B.removeEventListener("dispose",Qe),jt(B)}function jt(A){li(A),Ve.remove(A)}function li(A){let B=Ve.get(A).programs;B!==void 0&&(B.forEach(function(Y){ee.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Y,X,q,pe){B===null&&(B=ot);let Pe=q.isMesh&&q.matrixWorld.determinantAffine()<0,me=Ux(A,B,Y,X,q);ce.setMaterial(X,Pe);let we=Y.index,Be=1;if(X.wireframe===!0){if(we=W.getWireframeAttribute(Y),we===void 0)return;Be=2}let Ye=Y.drawRange,dt=Y.attributes.position,Ne=Ye.start*Be,ct=(Ye.start+Ye.count)*Be;pe!==null&&(Ne=Math.max(Ne,pe.start*Be),ct=Math.min(ct,(pe.start+pe.count)*Be)),we!==null?(Ne=Math.max(Ne,0),ct=Math.min(ct,we.count)):dt!=null&&(Ne=Math.max(Ne,0),ct=Math.min(ct,dt.count));let Xt=ct-Ne;if(Xt<0||Xt===1/0)return;_e.setup(q,X,me,Y,we);let It,Rt=K;if(we!==null&&(It=E.get(we),Rt=ie,Rt.setIndex(It)),q.isMesh)X.wireframe===!0?(ce.setLineWidth(X.wireframeLinewidth*bt()),Rt.setMode(z.LINES)):Rt.setMode(z.TRIANGLES);else if(q.isLine){let dn=X.linewidth;dn===void 0&&(dn=1),ce.setLineWidth(dn*bt()),q.isLineSegments?Rt.setMode(z.LINES):q.isLineLoop?Rt.setMode(z.LINE_LOOP):Rt.setMode(z.LINE_STRIP)}else q.isPoints?Rt.setMode(z.POINTS):q.isSprite&&Rt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let dn=q._multiDrawStarts,Le=q._multiDrawCounts,bn=q._multiDrawCount,St=we?E.get(we).bytesPerElement:1,nr=Ve.get(X).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)nr.setValue(z,"_gl_DrawID",pn),Rt.render(dn[pn]/St,Le[pn])}else if(q.isInstancedMesh)Rt.renderInstances(Ne,Xt,q.count);else if(Y.isInstancedBufferGeometry){let dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Le=Math.min(Y.instanceCount,dn);Rt.renderInstances(Ne,Xt,Le)}else Rt.render(Ne,Xt)};function Fp(A,B,Y,X){N!==null&&A.isNodeMaterial&&N.setObject(X,A),oe===!0&&Q.setState(A,Y,!1),A.transparent===!0&&A.side===$t&&A.forceSinglePass===!1?(A.side=Cn,A.needsUpdate=!0,ja(A,B,X),A.side=Ni,A.needsUpdate=!0,ja(A,B,X),A.side=$t):ja(A,B,X)}this.compile=function(A,B,Y=null){Y===null&&(Y=A),N!==null&&N.renderStart(A,B,Y),M=j.get(Y),M.init(B),w.push(M),Y.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),A!==Y&&A.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Re=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,Re),oe===!0&&Q.setGlobalState(this.clippingPlanes,B),N!==null&&fe.render(M.state.shadowsArray,Y,B);let X=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pe=q.material;if(pe)if(Array.isArray(pe))for(let Pe=0;Pe<pe.length;Pe++){let me=pe[Pe];Fp(me,Y,B,q),X.add(me)}else Fp(pe,Y,B,q),X.add(pe)}),M=w.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(A,B,Y=null){let X=this.compile(A,B,Y);return new Promise(q=>{function pe(){if(X.forEach(function(Pe){let we=Ve.get(Pe).currentProgram;(we===void 0||we.isReady())&&X.delete(Pe)}),X.size===0){q(A);return}setTimeout(pe,10)}lt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ih=null;function Nx(A){Ih&&Ih(A)}function Op(){tr.stop()}function Bp(){tr.start()}let tr=new n0;tr.setAnimationLoop(Nx),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(A){Ih=A,se.setAnimationLoop(A),A===null?tr.stop():tr.start()},se.addEventListener("sessionstart",Op),se.addEventListener("sessionend",Bp),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(A,B);let Y=se.enabled===!0&&se.isPresenting===!0,X=y!==null&&($===null||Y)&&y.begin(T,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,B,$),M=j.get(A,w.length),M.init(B),M.state.textureUnits=$e.getTextureUnits(),w.push(M),ge.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?he.setFromArrayCamera(B):te.setFromProjectionMatrix(ge,ei,B.reversedDepth),Re=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,Re),R=de.get(A,g.length),R.init(),g.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Pe=T.xr.getDepthSensingMesh();Pe!==null&&Ph(Pe,B,-1/0,T.sortObjects)}Ph(A,B,0,T.sortObjects),R.finish(),N!==null&&N.updateLights(M.state.lightsArray),T.sortObjects===!0&&R.sort(He,Dt),ft=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ft&&Ie.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Q.beginShadows();let q=M.state.shadowsArray;if(fe.render(q,A,B),oe===!0&&Q.endShadows(),(X&&y.hasRenderPass())===!1){let Pe=R.opaque,me=R.transmissive;if(M.setupLights(),B.isArrayCamera){let we=B.cameras;if(me.length>0)for(let Be=0,Ye=we.length;Be<Ye;Be++){let dt=we[Be];kp(Pe,me,A,dt)}ft&&Ie.render(A);for(let Be=0,Ye=we.length;Be<Ye;Be++){let dt=we[Be];zp(R,A,dt,dt.viewport)}}else me.length>0&&kp(Pe,me,A,B),ft&&Ie.render(A),zp(R,A,B)}$!==null&&H===0&&($e.updateMultisampleRenderTarget($),$e.updateRenderTargetMipmap($)),X&&y.end(T),A.isScene===!0&&A.onAfterRender(T,A,B),_e.resetDefaultState(),V=-1,Z=null,w.pop(),w.length>0?(M=w[w.length-1],$e.setTextureUnits(M.state.textureUnits),oe===!0&&Q.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,N!==null&&N.renderEnd()};function Ph(A,B,Y,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Pe=B.isArrayCamera?he:te;if(!A.frustumCulled||A.intersectsFrustum(Pe)){X&&Fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);let me=ne.update(A),we=A.material;we.visible&&R.push(A,me,we,Y,Fe.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Pe=B.isArrayCamera?he:te;if(!A.frustumCulled||A.intersectsFrustum(Pe)){let me=ne.update(A),we=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Fe.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Fe.copy(me.boundingSphere.center)),Fe.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(we)){let Be=me.groups;for(let Ye=0,dt=Be.length;Ye<dt;Ye++){let Ne=Be[Ye],ct=we[Ne.materialIndex];ct&&ct.visible&&R.push(A,me,ct,Y,Fe.z,Ne,B)}}else we.visible&&R.push(A,me,we,Y,Fe.z,null,B)}}}let pe=A.children;for(let Pe=0,me=pe.length;Pe<me;Pe++)Ph(pe[Pe],B,Y,X)}function zp(A,B,Y,X){let{opaque:q,transmissive:pe,transparent:Pe}=A;M.setupLightsView(Y),oe===!0&&Q.setGlobalState(T.clippingPlanes,Y),X&&ce.viewport(le.copy(X)),q.length>0&&Ll(q,B,Y),pe.length>0&&Ll(pe,B,Y),Pe.length>0&&Ll(Pe,B,Y),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function kp(A,B,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Ne=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Wn(1,1,{generateMipmaps:!0,type:Ne?_i:Fn,minFilter:Ui,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let pe=M.state.transmissionRenderTarget[X.id],Pe=X.viewport||le;pe.setSize(Pe.z*T.transmissionResolutionScale,Pe.w*T.transmissionResolutionScale);let me=T.getRenderTarget(),we=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(pe),T.getClearColor(J),ye=T.getClearAlpha(),ye<1&&T.setClearColor(16777215,.5),T.clear(),ft&&Ie.render(Y);let Ye=T.toneMapping;T.toneMapping=Di;let dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),oe===!0&&Q.setGlobalState(T.clippingPlanes,X),Ll(A,Y,X),$e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ct=0,Xt=B.length;ct<Xt;ct++){let It=B[ct],{object:Rt,geometry:dn,material:Le,group:bn}=It;if(Le.side===$t&&Rt.layers.test(X.layers)){let St=Le.side;Le.side=Cn,Le.needsUpdate=!0,Hp(Rt,Y,X,dn,Le,bn),Le.side=St,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&($e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe))}T.setRenderTarget(me,we,Be),T.setClearColor(J,ye),dt!==void 0&&(X.viewport=dt),T.toneMapping=Ye}function Ll(A,B,Y){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,pe=A.length;q<pe;q++){let Pe=A[q],{object:me,geometry:we,group:Be}=Pe,Ye=Pe.material;Ye.allowOverride===!0&&X!==null&&(Ye=X),me.layers.test(Y.layers)&&Hp(me,B,Y,we,Ye,Be)}}function Hp(A,B,Y,X,q,pe){N!==null&&q.isNodeMaterial&&N.setObject(A,q),A.onBeforeRender(T,B,Y,X,q,pe),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(T,B,Y,X,A,pe),q.transparent===!0&&q.side===$t&&q.forceSinglePass===!1?(q.side=Cn,q.needsUpdate=!0,T.renderBufferDirect(Y,B,X,q,A,pe),q.side=Ni,q.needsUpdate=!0,T.renderBufferDirect(Y,B,X,q,A,pe),q.side=$t):T.renderBufferDirect(Y,B,X,q,A,pe),A.onAfterRender(T,B,Y,X,q,pe)}function Gp(A){let B=0;for(let Y of A)Y.texture!==null&&B++;return B}function ja(A,B,Y){B.isScene!==!0&&(B=ot);let X=Ve.get(A),q=M.state.lights,pe=M.state.shadowsArray,Pe=q.state.version,me=ee.getParameters(A,q.state,pe,B,Y,M.state.lightProbeGridArray),we=ee.getProgramCacheKey(me),Be=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=P.get(A.envMap||X.environment,Ye),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Qe),Be=new Map,X.programs=Be,X.programVariants=new Map);let dt=Be.get(we);if(dt!==void 0){if(X.currentProgram===dt&&X.lightsStateVersion===Pe)return Wp(A,me),dt}else me.uniforms=ee.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,Y,me),A.onBeforeCompile(me,T),dt=ee.acquireProgram(me,we),Be.set(we,dt),X.uniforms=me.uniforms;let Ne=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=Q.uniform),Wp(A,me),X.needsLights=Ox(A),X.lightsStateVersion=Pe,X.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.sunLights.value=q.state.sun,Ne.sunLightShadows.value=q.state.sunShadow,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.sunShadowMatrix.value=q.state.sunShadowMatrix,Ne.sunShadowCascade.value=q.state.sunShadowCascade,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Gp(M.state.lightProbeGridArray),X.currentProgram=dt,X.uniformsList=null,dt}function Dx(A,B,Y,X,q){let pe=Ve.get(A),Pe=pe.currentProgram.id+","+X+","+q,me=pe.programVariants.get(Pe);return me===void 0?(me=ja(A,B,Y),pe.programVariants.set(Pe,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=X,pe.toneMapping=q),me}function Vp(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Fa.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Wp(A,B){let Y=Ve.get(A);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Ux(A,B,Y,X,q){B.isScene!==!0&&(B=ot),$e.resetTextureUnits();let pe=B.fog,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,me=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:rt.workingColorSpace,we=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Be=P.get(X.envMap||Pe,we),Ye=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,dt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ne=!!Y.morphAttributes.position,ct=!!Y.morphAttributes.normal,Xt=!!Y.morphAttributes.color,It=Di;X.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(It=T.toneMapping);let Rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,dn=Rt!==void 0?Rt.length:0,Le=Ve.get(X),bn=M.state.lights;if(oe===!0&&(Re===!0||A!==Z)){let Ut=A===Z&&X.id===V;Q.setState(X,A,Ut)}let St=!1,nr=!1;X.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==bn.state.version||q.isBatchedMesh&&Le.batching===!1||!q.isBatchedMesh&&Le.batching===!0||q.isBatchedMesh&&Le.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Le.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Le.instancing===!1||!q.isInstancedMesh&&Le.instancing===!0||q.isSkinnedMesh&&Le.skinning===!1||!q.isSkinnedMesh&&Le.skinning===!0||q.isInstancedMesh&&Le.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Le.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Le.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Le.instancingMorph===!1&&q.morphTexture!==null||Le.envMap!==Be||X.fog===!0&&Le.fog!==pe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Q.numPlanes||Le.numIntersection!==Q.numIntersection)||Le.vertexAlphas!==Ye||Le.vertexTangents!==dt||Le.morphTargets!==Ne||Le.morphNormals!==ct||Le.morphColors!==Xt||Le.morphTargetsCount!==dn||Le.numLightProbeGrids!==Gp(M.state.lightProbeGridArray)?St=!0:(Le.outputColorSpace!==me||Le.toneMapping!==It)&&(nr=!0):(St=!0,Le.__version=X.version);let pn=Le.currentProgram;(St===!0||nr===!0)&&(pn=nr===!0?Dx(X,B,q,me,It):ja(X,B,q),N&&X.isNodeMaterial&&N.onUpdateProgram(X,pn,Le));let Nl=!1,Ts=!1,ir=!1,_t=pn.getUniforms(),cn=Le.uniforms;if(ce.useProgram(pn.program)&&(Nl=!0,Ts=!0,ir=!0),X.id!==V&&(V=X.id,Ts=!0),Nl||Z!==A){ce.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(z,"projectionMatrix",A.projectionMatrix),_t.setValue(z,"viewMatrix",A.matrixWorldInverse);let sn=_t.map.cameraPosition;sn!==void 0&&sn.setValue(z,Je.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&_t.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_t.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Ts=!0,ir=!0)}if(Le.needsLights&&(bn.state.sunShadowMap.length>0&&_t.setValue(z,"sunShadowMap",bn.state.sunShadowMap,$e),bn.state.directionalShadowMap.length>0&&_t.setValue(z,"directionalShadowMap",bn.state.directionalShadowMap,$e),bn.state.spotShadowMap.length>0&&_t.setValue(z,"spotShadowMap",bn.state.spotShadowMap,$e),bn.state.pointShadowMap.length>0&&_t.setValue(z,"pointShadowMap",bn.state.pointShadowMap,$e)),q.isSkinnedMesh){_t.setOptional(z,q,"bindMatrix"),_t.setOptional(z,q,"bindMatrixInverse");let Ut=q.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),_t.setValue(z,"boneTexture",Ut.boneTexture,$e))}q.isBatchedMesh&&(_t.setOptional(z,q,"batchingTexture"),_t.setValue(z,"batchingTexture",q._matricesTexture,$e),_t.setOptional(z,q,"batchingIdTexture"),_t.setValue(z,"batchingIdTexture",q._indirectTexture,$e),_t.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&_t.setValue(z,"batchingColorTexture",q._colorsTexture,$e));let ci=Y.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&U.update(q,Y,pn),(Ts||Le.receiveShadow!==q.receiveShadow)&&(Le.receiveShadow=q.receiveShadow,_t.setValue(z,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=i1()),Ts){if(_t.setValue(z,"toneMappingExposure",T.toneMappingExposure),Le.needsLights&&Fx(cn,ir),pe&&X.fog===!0&&ue.refreshFogUniforms(cn,pe),ue.refreshMaterialUniforms(cn,X,ve,ke,M.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Ut=v,sn=0;for(let Si of M.state.lightProbeGridArray)Si.texture!==null&&(Ut.textures[sn]=Si.texture,Ut.min[sn]=Si.boundingBox.min,Ut.max[sn]=Si.boundingBox.max,Ut.resolution[sn]=Si.resolution,Ut.intensity[sn]=Si.intensity,sn++);for(let Si in Ut)Ut[Si].length=sn;cn.probesSH.value=Ut.textures,cn.probesMin.value=Ut.min,cn.probesMax.value=Ut.max,cn.probesResolution.value=Ut.resolution,cn.probesIntensity.value=Ut.intensity}Fa.upload(z,Vp(Le),cn,$e)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Fa.upload(z,Vp(Le),cn,$e),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_t.setValue(z,"center",q.center),_t.setValue(z,"modelViewMatrix",q.modelViewMatrix),_t.setValue(z,"normalMatrix",q.normalMatrix),_t.setValue(z,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ut=X.uniformsGroups;for(let sn=0,Si=Ut.length;sn<Si;sn++){let qp=Ut[sn];be.update(qp,pn),be.bind(qp,pn)}}return pn}function Fx(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Ox(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,B,Y){let X=Ve.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ve.get(A.texture).__webglTexture=B,Ve.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Y=Ve.get(A);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Y=0){$=A,G=B,H=Y;let X=null,q=!1,pe=!1;if(A){let me=Ve.get(A);if(me.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(z.FRAMEBUFFER,me.__webglFramebuffer),le.copy(A.viewport),Ee.copy(A.scissor),Ke=A.scissorTest,ce.viewport(le),ce.scissor(Ee),ce.setScissorTest(Ke),V=-1;return}else if(me.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(me.__hasExternalTextures)$e.rebindTextures(A,Ve.get(A.texture).__webglTexture,Ve.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(me.__boundDepthTexture!==Ye){if(Ye!==null&&Ve.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(pe=!0);let Be=Ve.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?X=Be[B][Y]:X=Be[B],q=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?X=Ve.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?X=Be[Y]:X=Be,le.copy(A.viewport),Ee.copy(A.scissor),Ke=A.scissorTest}else le.copy(Ge).multiplyScalar(ve).round(),Ee.copy(st).multiplyScalar(ve).round(),Ke=mt;if(Y!==0&&(X=I),ce.bindFramebuffer(z.FRAMEBUFFER,X)&&ce.drawBuffers(A,X),ce.viewport(le),ce.scissor(Ee),ce.setScissorTest(Ke),q){let me=Ve.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,me.__webglTexture,Y)}else if(pe){let me=B;for(let we=0;we<A.textures.length;we++){let Be=Ve.get(A.textures[we]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+we,Be.__webglTexture,Y,me)}}else if(A!==null&&Y!==0){let me=Ve.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,me.__webglTexture,Y)}V=-1};function Xp(A){let B=Ve.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=At.textureFormatReadable(A.format),B.__typeReadable=At.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Y,X,q,pe,Pe,me=0){if(!(A&&A.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),Array.isArray(we)&&(we=we[0]),we){let Be=ce.getBoundFramebuffer(z.READ_FRAMEBUFFER);ce.bindFramebuffer(z.READ_FRAMEBUFFER,we);try{let Ye=A.textures[me],dt=Ye.format,Ne=Ye.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let ct=Xp(Ye);if(ct.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&Y>=0&&Y<=A.height-q&&z.readPixels(B,Y,X,q,ae.convert(dt),ae.convert(Ne),pe)}finally{ce.bindFramebuffer(z.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,B,Y,X,q,pe,Pe,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),Array.isArray(we)&&(we=we[0]),we)if(B>=0&&B<=A.width-X&&Y>=0&&Y<=A.height-q){let Be=ce.getBoundFramebuffer(z.READ_FRAMEBUFFER);ce.bindFramebuffer(z.READ_FRAMEBUFFER,we);let Ye=A.textures[me],dt=Ye.format,Ne=Ye.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let ct=Xp(Ye);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Xt),z.bufferData(z.PIXEL_PACK_BUFFER,pe.byteLength,z.STREAM_READ),z.readPixels(B,Y,X,q,ae.convert(dt),ae.convert(Ne),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(z.READ_FRAMEBUFFER,Be);let It=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Eg(z,It,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Xt),z.deleteSync(It),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Y=0){let X=Math.pow(2,-Y),q=Math.floor(A.image.width*X),pe=Math.floor(A.image.height*X),Pe=B!==null?B.x:0,me=B!==null?B.y:0;$e.setTexture2D(A,0),ce.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Pe,me,q,pe),ce.unbindTexture()},this.copyTextureToTexture=function(A,B,Y=null,X=null,q=0,pe=0){let Pe,me,we,Be,Ye,dt,Ne,ct,Xt,It=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(Y!==null)Pe=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,Ye=Y.min.y,dt=Y.isBox3?Y.min.z:0;else{let _t=Math.pow(2,-q);Pe=Math.floor(A.width*_t),me=Math.floor(A.height*_t),A.isDataArrayTexture?we=It.depth:A.isData3DTexture?we=Math.floor(It.depth*_t):we=1,Be=0,Ye=0,dt=0}X!==null?(Ne=X.x,ct=X.y,Xt=X.z):(Ne=0,ct=0,Xt=0);let Rt=ae.convert(B.format),dn=ae.convert(B.type),Le;B.isData3DTexture?($e.setTexture3D(B,0),Le=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($e.setTexture2DArray(B,0),Le=z.TEXTURE_2D_ARRAY):($e.setTexture2D(B,0),Le=z.TEXTURE_2D),ce.activeTexture(z.TEXTURE0),ce.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),ce.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ce.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let bn=ce.getParameter(z.UNPACK_ROW_LENGTH),St=ce.getParameter(z.UNPACK_IMAGE_HEIGHT),nr=ce.getParameter(z.UNPACK_SKIP_PIXELS),pn=ce.getParameter(z.UNPACK_SKIP_ROWS),Nl=ce.getParameter(z.UNPACK_SKIP_IMAGES);ce.pixelStorei(z.UNPACK_ROW_LENGTH,It.width),ce.pixelStorei(z.UNPACK_IMAGE_HEIGHT,It.height),ce.pixelStorei(z.UNPACK_SKIP_PIXELS,Be),ce.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),ce.pixelStorei(z.UNPACK_SKIP_IMAGES,dt);let Ts=A.isDataArrayTexture||A.isData3DTexture,ir=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let _t=Ve.get(A),cn=Ve.get(B),ci=Ve.get(_t.__renderTarget),Ut=Ve.get(cn.__renderTarget);ce.bindFramebuffer(z.READ_FRAMEBUFFER,ci.__webglFramebuffer),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let sn=0;sn<we;sn++)Ts&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ve.get(A).__webglTexture,q,dt+sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ve.get(B).__webglTexture,pe,Xt+sn)),z.blitFramebuffer(Be,Ye,Be+Pe,Ye+me,Ne,ct,Ne+Pe,ct+me,z.DEPTH_BUFFER_BIT,z.NEAREST);ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Ve.has(A)){let _t=Ve.get(A),cn=Ve.get(B);ce.bindFramebuffer(z.READ_FRAMEBUFFER,O),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let ci=0;ci<we;ci++)Ts?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_t.__webglTexture,q,dt+ci):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_t.__webglTexture,q),ir?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,pe,Xt+ci):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,pe),q!==0?z.blitFramebuffer(Be,Ye,Be+Pe,Ye+me,Ne,ct,Ne+Pe,ct+me,z.COLOR_BUFFER_BIT,z.NEAREST):ir?z.copyTexSubImage3D(Le,pe,Ne,ct,Xt+ci,Be,Ye,Pe,me):z.copyTexSubImage2D(Le,pe,Ne,ct,Be,Ye,Pe,me);ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ir?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Le,pe,Ne,ct,Xt,Pe,me,we,Rt,dn,It.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,pe,Ne,ct,Xt,It.width,It.height,we,Rt,It.data):z.texSubImage3D(Le,pe,Ne,ct,Xt,Pe,me,we,Rt,dn,It):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pe,Ne,ct,Pe,me,Rt,dn,It.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pe,Ne,ct,It.width,It.height,Rt,It.data):z.texSubImage2D(z.TEXTURE_2D,pe,Ne,ct,Pe,me,Rt,dn,It);ce.pixelStorei(z.UNPACK_ROW_LENGTH,bn),ce.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St),ce.pixelStorei(z.UNPACK_SKIP_PIXELS,nr),ce.pixelStorei(z.UNPACK_SKIP_ROWS,pn),ce.pixelStorei(z.UNPACK_SKIP_IMAGES,Nl),pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Le),ce.unbindTexture()},this.initRenderTarget=function(A){Ve.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),ce.unbindTexture()},this.resetState=function(){G=0,H=0,$=null,ce.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function d0(i){let e,t,n,s=()=>{if(i())return!1;try{if(!e){e=new(window.AudioContext||window.webkitAudioContext);let h=e.createDynamicsCompressor();h.threshold.value=-16,h.ratio.value=5,t=e.createGain(),t.gain.value=.8,t.connect(h),h.connect(e.destination),n=e.createBuffer(1,e.sampleRate*.6,e.sampleRate);let d=n.getChannelData(0);for(let p=0;p<d.length;p++)d[p]=Math.random()*2-1}return e.state==="suspended"&&e.resume(),!0}catch{return!1}},r=(h,d,{type:p="sine",vol:_=.12,to:m=0,at:x=0,a:b=.005}={})=>{if(!s())return;let S=e.currentTime+x,v=e.createOscillator(),R=e.createGain();v.type=p,v.frequency.setValueAtTime(h,S),m&&v.frequency.exponentialRampToValueAtTime(Math.max(30,m),S+d),R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(_,S+b),R.gain.exponentialRampToValueAtTime(1e-4,S+d),v.connect(R),R.connect(t),v.start(S),v.stop(S+d+.02)},a=(h,d,p=.1,_=0)=>{r(h,d,{type:"sine",vol:p,at:_}),r(h*2,d*.7,{type:"sine",vol:p*.4,at:_}),r(h*3.01,d*.4,{type:"sine",vol:p*.18,at:_})},o=(h,{vol:d=.15,from:p=1200,to:_=200,at:m=0,kind:x="lowpass",q:b=.7}={})=>{if(!s())return;let S=e.currentTime+m,v=e.createBufferSource(),R=e.createBiquadFilter(),M=e.createGain();v.buffer=n,R.type=x,R.Q.value=b,R.frequency.setValueAtTime(p,S),R.frequency.exponentialRampToValueAtTime(Math.max(30,_),S+h),M.gain.setValueAtTime(d,S),M.gain.exponentialRampToValueAtTime(1e-4,S+h),v.connect(R),R.connect(M),M.connect(t),v.start(S,Math.random()*.2,h+.05)},l=[1047,1175,1319,1568,1760,2093,2349,2637],c=(h=6,d=0,p=.05)=>{for(let _=0;_<h;_++)a(l[Math.floor(Math.random()*l.length)],.22,p,d+_*.05+Math.random()*.03)},u=0,f=0;return{wake:s,tap:()=>r(880,.05,{type:"triangle",vol:.06,to:1200}),bonk:()=>{let h=.9+Math.random()*.25;r(210*h,.11,{type:"sine",vol:.16,to:80}),o(.07,{vol:.09,from:1800,to:300})},pick:()=>{let h=performance.now();u=h-f<450?Math.min(u+1,14):0,f=h,a(660*Math.pow(1.0595,u*2%24>14?14:u),.12,.07)},full:()=>{r(330,.12,{type:"triangle",vol:.09}),r(262,.18,{type:"triangle",vol:.09,at:.12})},drop:()=>{a(784,.16,.1),a(1047,.2,.1,.08),a(1568,.3,.08,.16)},coin:()=>{a(1319,.1,.08),a(1976,.25,.08,.06)},win:()=>{[523,659,784,1047].forEach((h,d)=>{a(h,.3,.12,d*.11),r(h/2,.25,{type:"triangle",vol:.06,at:d*.11})}),a(1319,.6,.1,.46),c(8,.5)},ouch:()=>{r(190,.16,{type:"triangle",vol:.12,to:95}),o(.08,{vol:.05,from:700,to:200})},boost:()=>{r(330,.35,{type:"triangle",vol:.09,to:1320}),o(.3,{vol:.05,from:500,to:5e3,kind:"bandpass",q:2}),c(6,.18)},dizzy:()=>{r(900,.32,{type:"sine",vol:.08,to:300}),r(1400,.08,{type:"triangle",vol:.08,at:.3,to:1900}),o(.1,{vol:.08,from:2500,to:600,at:.3})},warn:()=>{r(110,.5,{type:"sawtooth",vol:.05,to:150})},stomp:()=>{r(90,.45,{type:"sine",vol:.35,to:38}),o(.5,{vol:.22,from:500,to:60})},crack:()=>{o(.04,{vol:.12,from:5e3,to:2500,kind:"highpass"}),r(1500,.04,{type:"square",vol:.03})},hatch:()=>{o(.12,{vol:.14,from:4e3,to:800}),[784,988,1175,1568].forEach((h,d)=>a(h,.3,.11,.08+d*.09)),c(10,.4)},grow:()=>{[523,659,784].forEach((h,d)=>a(h,.16,.09,d*.06)),r(262,.3,{type:"triangle",vol:.07,to:523})},evolve:()=>{r(196,.9,{type:"triangle",vol:.1,to:784}),o(.9,{vol:.06,from:300,to:6e3,kind:"bandpass",q:1.5}),[784,988,1175,1568,1976].forEach((h,d)=>a(h,.4,.11,.7+d*.1)),c(12,1.1)},step:(h=0)=>{o(.06,{vol:.035+h*.03,from:500-h*200,to:110})},roar:(h=.4,d=.09)=>{if(!s())return;let p=e.currentTime,_=.35+h*.6,m=330-h*235,x=e.createOscillator(),b=e.createOscillator(),S=e.createGain(),v=e.createBiquadFilter(),R=e.createGain();x.type="sawtooth",x.frequency.setValueAtTime(m*.8,p),x.frequency.linearRampToValueAtTime(m*1.15,p+_*.25),x.frequency.exponentialRampToValueAtTime(m*.6,p+_),b.frequency.value=22+h*8,S.gain.value=m*.12,b.connect(S),S.connect(x.frequency),v.type="lowpass",v.Q.value=3,v.frequency.setValueAtTime(500+(1-h)*700,p),v.frequency.linearRampToValueAtTime(1100+(1-h)*1200,p+_*.3),v.frequency.exponentialRampToValueAtTime(300,p+_),R.gain.setValueAtTime(1e-4,p),R.gain.exponentialRampToValueAtTime(d,p+.05),R.gain.setValueAtTime(d,p+_*.5),R.gain.exponentialRampToValueAtTime(1e-4,p+_),x.connect(v),v.connect(R),R.connect(t),x.start(p),b.start(p),x.stop(p+_+.05),b.stop(p+_+.05),o(_,{vol:d*.35,from:900,to:250,kind:"bandpass",q:1})},chirp:()=>{r(1100,.09,{type:"triangle",vol:.07,to:1700}),r(1500,.12,{type:"triangle",vol:.07,to:1150,at:.1})},honk:()=>{r(392,.22,{type:"square",vol:.06,to:415}),r(294,.32,{type:"square",vol:.06,at:.2,to:311}),r(196,.5,{type:"triangle",vol:.08,at:.2})},thud:()=>{r(130,.25,{type:"sine",vol:.25,to:50}),o(.2,{vol:.14,from:900,to:120})},whoosh:()=>{o(.3,{vol:.1,from:400,to:3e3,kind:"bandpass",q:1.2})},rustle:()=>{o(.16,{vol:.035,from:5e3,to:2500,kind:"highpass"}),o(.1,{vol:.03,from:3500,to:6e3,kind:"bandpass",q:1,at:.07})},zap:()=>{r(1800,.16,{type:"sawtooth",vol:.06,to:200}),o(.18,{vol:.12,from:6e3,to:600,kind:"highpass"})},fire:()=>{o(.58,{vol:.16,from:400,to:1400,kind:"bandpass",q:.8}),o(.58,{vol:.14,from:1400,to:300,at:.5}),o(.58,{vol:.1,from:900,to:200,at:1})},gate:()=>{o(.55,{vol:.14,from:300,to:120}),r(80,.6,{type:"triangle",vol:.16,to:60}),r(110,.4,{type:"sawtooth",vol:.035,to:70,at:.2}),[523,659,784,1047,1319].forEach((h,d)=>a(h,.4,.11,.7+d*.1))},build:()=>{for(let h=0;h<3;h++)r(420,.06,{type:"square",vol:.06,at:h*.16,to:260}),o(.05,{vol:.08,from:2200,to:700,at:h*.16});a(784,.2,.09,.5),a(1175,.3,.09,.6)},song:()=>{[659,784,988,784,1175].forEach((h,d)=>r(h,.28,{type:"triangle",vol:.08,at:d*.17}))},ice:()=>{[2093,2637,3136].forEach((h,d)=>a(h,.35,.06,d*.06)),o(.3,{vol:.05,from:7e3,to:3e3,kind:"highpass"})},splash:()=>{o(.14,{vol:.045,from:1800,to:500,kind:"bandpass",q:1})},hop:()=>{r(392,.3,{type:"triangle",vol:.09,to:1175}),c(5,.2)},twinkle:c}}function p0(i,e=260){let t=new Float32Array(e*3),n=new Float32Array(e*3),s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e*3),o=new Float32Array(e),l=new Float32Array(e),c=new Float32Array(e),u=new Float32Array(e),f=new Float32Array(e),h=new wt;h.setAttribute("position",new tt(t,3)),h.setAttribute("color",new tt(n,3)),h.setAttribute("size",new tt(s,1)),h.setAttribute("fade",new tt(r,1)),h.setAttribute("soft",new tt(f,1));let d=new _n({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uScale:{value:600}},vertexShader:`attribute float size; attribute float fade; attribute float soft; attribute vec3 color; varying vec3 vC; varying float vF; varying float vS; uniform float uScale;
      void main() { vC = color; vF = fade; vS = soft; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`precision mediump float; varying vec3 vC; varying float vF; varying float vS;
      void main() {
        vec2 p = gl_PointCoord - .5; float d = length(p);
        float glow = max(0., 1. - d * 2.); glow *= glow;
        float ray = max(0., 1. - abs(p.x) * 14.) * max(0., 1. - abs(p.y) * 2.) + max(0., 1. - abs(p.y) * 14.) * max(0., 1. - abs(p.x) * 2.);
        // soft = a plain puff of dust, with no star rays or white centre
        float a = mix(clamp(glow * 1.2 + ray, 0., 1.), smoothstep(.5, .15, d) * .55, vS) * vF; if (a < .02) discard;
        vec3 c = mix(vC, vec3(1.), clamp(glow * glow * 1.6 + ray * .7, 0., 1.) * (1. - vS));
        gl_FragColor = vec4(c, a);
#include <colorspace_fragment>
      }`}),p=new es(h,d);p.frustumCulled=!1,p.renderOrder=9,i.add(p);let _=0,m=new xe;function x(S,v,R,{n:M=10,colors:g=["#fff6b0"],speed:w=4,up:y=3,time:T=.7,size:C=.9,g:N=9,ring:I=0,puff:O=!1}={}){for(let k=0;k<M;k++){let G=_;_=(_+1)%e;let H=Math.random()*6.283,$=Math.sqrt(Math.random()),V=w*(.4+$*.6);t[G*3]=S+Math.cos(H)*I,t[G*3+1]=v+Math.random()*.4,t[G*3+2]=R+Math.sin(H)*I,a[G*3]=Math.cos(H)*V,a[G*3+1]=y*(.5+Math.random()*.8),a[G*3+2]=Math.sin(H)*V,m.set(g[Math.floor(Math.random()*g.length)]),n[G*3]=m.r,n[G*3+1]=m.g,n[G*3+2]=m.b,l[G]=o[G]=T*(.6+Math.random()*.6),u[G]=C*(.6+Math.random()*.7),c[G]=N,f[G]=O?1:0}}function b(S,v){d.uniforms.uScale.value=v;let R=!1;for(let M=0;M<e;M++){if(o[M]<=0){r[M]!==0&&(r[M]=0,s[M]=0,R=!0);continue}R=!0,o[M]-=S;let g=Math.max(0,o[M]/l[M]);a[M*3+1]-=c[M]*S;let w=1-1.6*S;a[M*3]*=w,a[M*3+2]*=w,t[M*3]+=a[M*3]*S,t[M*3+1]=Math.max(.05,t[M*3+1]+a[M*3+1]*S),t[M*3+2]+=a[M*3+2]*S,r[M]=Math.min(1,g*2.2),s[M]=u[M]*(.35+.65*Math.sin(Math.min(1,(1-g)*4)*1.57))*(f[M]?1+(1-g)*.8:.75+.25*Math.sin(o[M]*30+M))}p.visible=R,R&&(h.attributes.position.needsUpdate=h.attributes.color.needsUpdate=h.attributes.size.needsUpdate=h.attributes.fade.needsUpdate=h.attributes.soft.needsUpdate=!0)}return{burst:x,update:b}}var Xu="#ff7a1a",qu="#ffd24a",Yu="#e8dcff",tn=[{name:"Scout",at:1,len:4.2,skin:"leader",glow:"#9fe8ff",atk:1,hp:1,parts:[]},{name:"Runner",at:6,len:5.4,skin:"leader2",glow:"#6fd0ff",atk:1.5,hp:1.4,parts:[{bone:"Head",at:.2,n:3,gap:.32,h:1.6,r:.3,lean:.9,color:Xu},{bone:"Neck",at:.1,n:2,gap:.35,h:1.28,r:.27,lean:.7,color:Xu},{bone:"Tail5",at:.7,n:2,gap:.45,h:1.44,r:.3,lean:-.8,color:Xu}]},{name:"Chief",at:18,len:6.6,wide:1.12,skin:"leader3",glow:"#ffd24a",atk:2.2,hp:2,parts:[{bone:"Head",at:.1,n:4,gap:.3,h:2.2,r:.36,lean:1,color:"#ff5a2a",taper:.8},{bone:"Neck",at:0,n:2,gap:.38,h:1.7,r:.33,lean:.7,color:Xu},{bone:"Shoulders",at:0,n:2,gap:.38,h:1.5,r:.39,lean:.4,color:"#3a6aff"},{bone:"Torso",at:0,n:4,gap:.42,h:1.7,r:.42,lean:.4,color:"#3a6aff"},{bone:"Hips",at:0,n:2,gap:.35,h:1.4,r:.39,lean:.4,color:"#3a6aff"},{bone:"Tail5",at:.5,n:3,gap:.4,h:2,r:.36,lean:-.9,color:"#ff5a2a"}]},{name:"Legend",at:36,len:7.8,wide:1.2,skin:"leader4",glow:"#c08aff",atk:3.2,hp:3,parts:[{bone:"Head",at:0,n:5,gap:.28,h:2.8,r:.38,lean:1,color:qu,taper:.8},{bone:"Neck",at:0,n:2,gap:.38,h:2.1,r:.36,lean:.7,color:qu},{bone:"Shoulders",at:0,n:2,gap:.38,h:2,r:.42,lean:.4,color:Yu},{bone:"Torso",at:0,n:4,gap:.42,h:2.3,r:.46,lean:.4,color:Yu},{bone:"Hips",at:0,n:2,gap:.35,h:1.9,r:.42,lean:.4,color:Yu},{bone:"Tail1",at:.1,n:2,gap:.5,h:1.4,r:.36,lean:-.4,color:Yu},{bone:"Tail2",at:.2,n:3,gap:.5,h:1.2,r:.32,lean:-.5,color:qu},{bone:"Tail5",at:.3,n:4,gap:.4,h:2.5,r:.38,lean:-.9,color:qu}]}],$n={zippy:{model:"Velociraptor",len:2.5,x:"#ff8a2a",atk:.3,every:5,name:"Zippy",move:"Pounce",does:"three quick bites"},tooter:{model:"Parasaurolophus",len:3,x:"#27c7d8",atk:.28,every:8,name:"Tooter",move:"Honk",does:"dazes rivals nearby"},bumper:{model:"Triceratops",len:3.1,x:"#b04ae0",atk:.4,every:7,name:"Bumper",move:"Charge",does:"one mighty bump"},spike:{model:"Stegosaurus",len:3.4,x:"#8ada3a",atk:.4,every:6,name:"Spike",move:"Tail whirl",does:"hits everyone close by"},stretch:{model:"Apatosaurus",len:5.2,x:"#ff82bf",atk:.45,every:8,name:"Stretch",move:"Big stomp",does:"shakes the ground"},dash:{model:"Velociraptor",len:2.7,x:"#ffd92a",atk:.36,every:6,name:"Dash",move:"Fetch",does:"zooms round and gathers food"},melody:{model:"Parasaurolophus",len:3.2,x:"#a878f0",atk:.3,every:9,name:"Melody",move:"Song",does:"heals you"},blaze:{model:"TRex",len:4,x:"#ff4a2a",atk:.6,every:8,name:"Blaze",move:"Mighty roar",does:"a huge blast"},frosty:{model:"Triceratops",len:3.3,x:"#9adcff",atk:.45,every:10,name:"Frosty",move:"Ice shield",does:"nothing can hurt you"}},ka=["Zippy","Tooter","Bumper","Spike","Stretch","Dash","Melody","Blaze","Frosty","Biscuit","Pickle","Noodle","Pebble","Sprout","Waffles","Bubbles","Rocket","Jellybean","Doodle","Muffin","Crumble","Pancake","Snuggles","Wobble","Peanut","Marmalade","Tiddles","Squish","Conker","Custard","Nibbles","Rumpus"],ml={scuttler:{model:"Velociraptor",len:1.6,small:!0,hp:16,atk:0,food:3,pieces:2,speed:3.2,power:1,name:"scuttlers"},plodder:{model:"Stegosaurus",len:6.2,hp:130,atk:6,food:15,pieces:5,speed:2.2,power:60,name:"plodders"},hornhead:{model:"Triceratops",len:6.8,hp:330,atk:11,food:32,pieces:7,speed:2.6,power:150,amber:1,name:"hornheads"},longneck:{model:"Apatosaurus",len:12,hp:700,atk:15,food:60,pieces:9,speed:1.8,power:330,amber:2,name:"longnecks"},sandskipper:{model:"Velociraptor",len:1.9,small:!0,hp:90,atk:0,food:10,pieces:2,speed:3.6,power:60,name:"sandskippers"},hooter:{model:"Parasaurolophus",len:6,hp:800,atk:20,food:48,pieces:6,speed:3,power:520,amber:1,name:"hooters"},rockback:{model:"Stegosaurus",len:7.4,hp:2e3,atk:30,food:105,pieces:8,speed:2.2,power:900,amber:2,name:"rockbacks"},mudsnapper:{model:"Velociraptor",len:2.1,small:!0,hp:480,atk:0,food:30,pieces:2,speed:3.8,power:500,name:"mudsnappers"},swamphorn:{model:"Triceratops",len:7.6,hp:4400,atk:70,food:170,pieces:7,speed:2.8,power:2600,amber:3,name:"swamphorns"},bogneck:{model:"Apatosaurus",len:13.5,hp:9500,atk:95,food:360,pieces:10,speed:1.9,power:4400,amber:5,name:"bognecks"},emberclaw:{model:"Velociraptor",len:2.3,small:!0,hp:2400,atk:0,food:95,pieces:2,speed:4,power:3e3,name:"emberclaws"},robot:{model:"robot",len:3.2,hp:9e3,atk:130,food:220,pieces:3,speed:3,power:5500,amber:4,name:"robot guards"},ashback:{model:"Stegosaurus",len:8.2,hp:15e3,atk:170,food:620,pieces:8,speed:2.3,power:6200,amber:6,name:"ashbacks"},cinderneck:{model:"Apatosaurus",len:14.5,hp:27e3,atk:220,food:1250,pieces:10,speed:2,power:9e3,amber:9,name:"cindernecks"}},cs={bigrumble:{model:"TRex",len:17,hp:2900,atk:30,food:200,pieces:16,power:800,amber:10,crystals:10,name:"Big Rumble",tip:"Run out of the red circles",moves:["stomp","stomp","spin"]},thunderhorn:{model:"Triceratops",len:13,hp:15e3,atk:62,food:900,pieces:18,power:2400,amber:20,crystals:14,name:"Thunderhorn",tip:"Dodge his charge, then he gets dizzy!",moves:["charge","bolts","charge","spin"]},spikeking:{model:"Stegosaurus",len:15,hp:72e3,atk:190,food:4200,pieces:20,power:7500,amber:35,crystals:18,name:"Spike King",tip:"Watch out for falling spikes and green puddles",moves:["spikes","spin","puddles","stomp"]},inferno:{model:"TRex",len:20,hp:21e4,atk:420,food:9e3,pieces:24,power:14e3,amber:60,crystals:25,name:"Inferno",tip:"Get out from in front of his fire!",moves:["fire","stomp","spikes","charge","spin"]}},pl=142,it=[{id:"meadow",name:"Fern Meadow",icon:"\u{1F33F}",z0:30,z1:-128,boss:"bigrumble",camp:{x:0,z:0},air:"#9ad0ee",rivals:[["scuttler",22,0,.5],["plodder",8,.3,.6],["hornhead",6,.5,.78],["longneck",3,.72,.97],["scuttler",8,.55,.9]],eggs:[{pal:"tooter",kind:2,x:-27,z:-34},{pal:"bumper",kind:3,x:31,z:-63}],boosts:[[17,-27],[-34,-58],[8,-80],[44,-98]],gold:"plodder"},{id:"canyon",name:"Sunny Canyon",icon:"\u{1F335}",z0:-128,z1:-128-pl,boss:"thunderhorn",camp:{x:0,z:-143},air:"#ffd9a8",rivals:[["sandskipper",20,.16,.75],["hooter",9,.22,.66],["rockback",7,.45,.95]],eggs:[{pal:"spike",kind:2,x:34,z:-176},{pal:"stretch",kind:3,x:-38,z:-214}],boosts:[[-20,-164],[24,-196],[-10,-212],[46,-236]],gold:"hooter"},{id:"swamp",name:"Misty Swamp",icon:"\u{1F344}",z0:-128-pl,z1:-128-2*pl,boss:"spikeking",camp:{x:0,z:-285},air:"#b9d8c8",rivals:[["mudsnapper",20,.16,.75],["swamphorn",9,.22,.66],["bogneck",6,.45,.95]],eggs:[{pal:"dash",kind:4,x:-36,z:-320},{pal:"melody",kind:3,x:37,z:-352}],boosts:[[22,-306],[-24,-336],[12,-354],[-46,-380]],gold:"swamphorn"},{id:"ember",name:"Ember Peak",icon:"\u{1F30B}",z0:-128-2*pl,z1:-128-3*pl,boss:"inferno",camp:{x:0,z:-427},air:"#c79a94",rivals:[["emberclaw",18,.16,.75],["robot",7,.22,.6],["ashback",7,.4,.8],["cinderneck",4,.6,.95]],eggs:[{pal:"blaze",kind:4,x:38,z:-466},{pal:"frosty",kind:5,x:-37,z:-498}],boosts:[[-22,-448],[22,-478],[-10,-496],[46,-520]],gold:"ashback"}];it.forEach((i,e)=>{i.i=e,i.arena={x:0,z:i.z1+24,r:17}});var Yn=(i,e,t,n)=>({icon:i,text:`Beat ${t} ${ml[e].name}`,kind:"beat",what:e,n:t,reward:n}),Bs=(i,e,t)=>({icon:"\u{1F95A}",text:i,kind:"hatch",what:e,n:1,reward:t}),$u=(i,e)=>({icon:"\u{1F451}",text:`Beat ${cs[i].name}`,kind:"beat",what:i,n:1,reward:e}),zs=[[Yn("\u{1F98E}","scuttler",5,{food:15}),{icon:"\u{1F9FA}",text:"Carry 20 food home",kind:"carry",n:20,reward:{amber:6}},{icon:"\u{1F331}",text:"Grow stronger once",kind:"grow",n:1,reward:{crystals:2}},Bs("Find an egg and bring it to a nest","tooter",{hat:"party",amber:4}),Yn("\u{1F995}","plodder",3,{amber:6}),{icon:"\u{1F9EC}",text:"Grow to level 6 for a new shape",kind:"level",n:6,reward:{crystals:4}},{icon:"\u{1F33E}",text:"Collect from the Food Farm",kind:"farm",n:1,reward:{food:40}},{icon:"\u{1F3E0}",text:"Build something at home",kind:"build",n:1,reward:{crystals:3}},Bs("Rescue the second egg","bumper",{colour:"sunset",amber:6}),Yn("\u{1F98F}","hornhead",3,{amber:10}),$u("bigrumble",{hat:"crown",crystals:6})],[{icon:"\u26FA",text:"Carry 80 food to your camp",kind:"carry",n:80,reward:{amber:8}},Yn("\u{1F98E}","sandskipper",6,{food:80}),Bs("Rescue the green friend's egg","spike",{hat:"cowboy",amber:8}),Yn("\u{1F3BA}","hooter",5,{crystals:5}),{icon:"\u2728",text:"Train a friend's special move",kind:"train",n:1,reward:{amber:10}},{icon:"\u{1F9EC}",text:"Grow to level 18 for a new shape",kind:"level",n:18,reward:{crystals:6}},Bs("Rescue the pink friend's egg","stretch",{colour:"candy",amber:10}),Yn("\u{1FAA8}","rockback",5,{amber:16}),$u("thunderhorn",{hat:"helmet",crystals:8})],[Yn("\u{1F40A}","mudsnapper",6,{food:300}),{icon:"\u26FA",text:"Carry 500 food to your camp",kind:"carry",n:500,reward:{amber:14}},Bs("Rescue the fast friend's egg","dash",{hat:"pirate",amber:14}),Yn("\u{1F98F}","swamphorn",5,{crystals:8}),{icon:"\u{1F3E0}",text:"Build something at home",kind:"build",n:1,reward:{crystals:6}},Bs("Rescue the singing friend's egg","melody",{hat:"flowers",amber:16}),{icon:"\u{1F9EC}",text:"Grow to level 36 for your best shape",kind:"level",n:36,reward:{colour:"ocean",crystals:10}},Yn("\u{1F995}","bogneck",4,{amber:24}),$u("spikeking",{hat:"wizard",crystals:12})],[Yn("\u{1F98E}","emberclaw",6,{food:1200}),Yn("\u{1F916}","robot",4,{amber:20}),Bs("Rescue the fiery friend's egg","blaze",{hat:"propeller",amber:20}),{icon:"\u26FA",text:"Carry 3000 food to your camp",kind:"carry",n:3e3,reward:{crystals:12}},Yn("\u{1F525}","ashback",5,{amber:30}),Bs("Rescue the icy friend's egg","frosty",{colour:"galaxy",amber:24}),Yn("\u{1F995}","cinderneck",3,{crystals:16}),$u("inferno",{hat:"star",colour:"rainbow",crystals:30})]],gl=[{id:"bite",icon:"\u{1F9B7}",name:"Bite",base:12,grow:1.58},{id:"health",icon:"\u2764\uFE0F",name:"Health",base:12,grow:1.58},{id:"speed",icon:"\u{1F4A8}",name:"Speed",base:18,grow:1.68,max:10},{id:"cargo",icon:"\u{1F9FA}",name:"Cargo",base:10,grow:1.56}],Zn=[{name:"Easy",rivalAtk:0,hp:.7,chase:!1,food:1.35},{name:"Medium",rivalAtk:1,hp:1,chase:!1,food:1.1},{name:"Hard",rivalAtk:1.6,hp:1.3,chase:!0,food:.9}],ks={magnet:{icon:"\u{1F9F2}",name:"Food magnet",time:16},dash:{icon:"\u26A1",name:"Super speed",time:12},giant:{icon:"\u{1F344}",name:"Giant!",time:12},shield:{icon:"\u{1F6E1}\uFE0F",name:"Bubble shield",time:14},double:{icon:"\u270C\uFE0F",name:"Double food",time:20},freeze:{icon:"\u2744\uFE0F",name:"Freeze",time:7},fire:{icon:"\u{1F525}",name:"Fire feet",time:12},heal:{icon:"\u{1F496}",name:"Full health",time:0}},Hs={nests:{icon:"\u{1FABA}",name:"More nests",cost:[12,40,90],says:["3 friends come along","4 friends come along","5 friends come along","6 friends come along"]},farm:{icon:"\u{1F33E}",name:"Food Farm",cost:[6,14,30,55,90,140],says:["Grows food","Grows more food","Grows lots of food","Grows heaps of food","Grows piles of food","Grows mountains of food","Grows the most food"]},bot:{icon:"\u{1F916}",name:"Helper Bot",cost:[8,18,36,70,110,160],says:["Carries a little","Carries more","Faster","Carries lots","Super fast","Carries heaps","The best bot"]},look:{icon:"\u{1F52D}",name:"Lookout",cost:[10,26,60,110],says:["Finds power-ups","Power-ups last longer","Power-ups come back sooner","Power-ups last much longer","The most power-ups"]}},Nr=[3,6,10,16,24],Ha={party:["\u{1F389}","Party hat"],crown:["\u{1F451}","Crown"],cowboy:["\u{1F920}","Cowboy hat"],helmet:["\u26D1\uFE0F","Horned helmet"],pirate:["\u{1F3F4}\u200D\u2620\uFE0F","Pirate hat"],flowers:["\u{1F33C}","Flower crown"],wizard:["\u{1F9D9}","Wizard hat"],propeller:["\u{1F681}","Propeller cap"],star:["\u{1F31F}","Star of the Ridge"]},Dr={none:["Own colours","#ffffff",null],sunset:["Sunset","#ffb08a","#ff7a4a"],candy:["Candy","#ffb4e4","#ff6ac8"],ocean:["Ocean","#8ad4ff","#2a9aff"],galaxy:["Galaxy","#b89aff","#8a4aff"],rainbow:["Rainbow","#ffffff","rainbow"]};var x0=new Float64Array(1),m0=new Int32Array(x0.buffer);function _0(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,u=new Float64Array(r*s),f=0;for(let M of n){let g=M.itemSize;for(let w=0;w<r;w++)for(let y=0;y<g;y++){let T=Math.trunc(M.getComponent(w,y)*l+c)+0;u[w*s+f+y]=T===T?T:.5}f+=g}let h=1;for(;h<r*2;)h<<=1;let d=h-1,p=new Uint32Array(h).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),x=new Uint32Array(a),b=0;for(let M=0;M<a;M++){let g=t?t.getX(M):M,w=_[g];if(w===4294967295){let y=g*s,T=-2128831035;for(let N=0;N<s;N++)x0[0]=u[y+N],T^=m0[0]^m0[1],T=Math.imul(T,2654435761),T^=T>>>16;T=Math.imul(T,2246822507),T^=T>>>13,T=Math.imul(T,3266489909),T^=T>>>16;let C=T&d;for(;;){let N=p[C];if(N===4294967295){m[b]=g,w=b++,p[C]=g;break}let I=N*s,O=!0;for(let k=0;k<s;k++)if(u[I+k]!==u[y+k]){O=!1;break}if(O){w=_[N];break}C=C+1&d}_[g]=w}x[M]=w}let S=m.subarray(0,b),v=new Map,R=i.clone();for(let M in i.attributes)R.setAttribute(M,g0(i.attributes[M],S,v));for(let M in i.morphAttributes)R.morphAttributes[M]=i.morphAttributes[M].map(g=>g0(g,S,v));return R.setIndex(b>65535?new gr(x.buffer,1):new mr(x,1)),R}function gd(i,e){if(e===kf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ua||e===ol){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ua)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function g0(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}function Zu(i){let e=new Map,t=new Map,n=i.clone();return y0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function y0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)y0(i.children[n],e.children[n],t)}var Ku=class extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ju(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ju(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Od(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=as.extractUrlBase(e);a=as.resolveURL(c,this.path)}else a=as.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Aa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===w0){try{a[at.KHR_BINARY_GLTF]=new Bd(e)}catch(f){s&&s(f);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case at.KHR_MATERIALS_UNLIT:a[f]=new Md;break;case at.KHR_DRACO_MESH_COMPRESSION:a[f]=new zd(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[f]=new kd;break;case at.KHR_MESH_QUANTIZATION:a[f]=new Hd;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function s1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ht(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vd=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new xe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],wn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ar(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zo(u),c.distance=f;break;case"spot":c=new $o(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Md=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){let s=[];e.color=new xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],wn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(r,r)}return Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ed=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,yt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(r[0],r[1],r[2],wn),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(r[0],r[1],r[2],wn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,yt)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ud=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Fd=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ju=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},Od=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let p of f){let _=new Xe,m=new D,x=new qt,b=new D(1,1,1),S=new vr(p.geometry,p.material,h);for(let R=0;R<h;R++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,R),l.SCALE&&b.fromBufferAttribute(l.SCALE,R),S.setMatrixAt(R,_.compose(m,x,b));let v=null;for(let R in l)if(R==="_COLOR_0"){let M=l[R];S.instanceColor=new Qi(M.array,M.itemSize,M.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(v===null){let g=S.geometry;v=new wt,v.name=g.name;for(let w in g.attributes)v.setAttribute(w,g.attributes[w]);for(let w in g.morphAttributes)v.morphAttributes[w]=g.morphAttributes[w];g.index!==null&&v.setIndex(g.index),v.morphTargetsRelative=g.morphTargetsRelative;for(let w of g.groups)v.addGroup(w.start,w.count,w.materialIndex);g.boundingBox!==null&&(v.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(v.boundingSphere=g.boundingSphere.clone()),v.drawRange.start=g.drawRange.start,v.drawRange.count=g.drawRange.count,v.userData=Object.assign({},g.userData),S.geometry=v}let M=l[R];v.setAttribute(R,new Qi(M.array,M.itemSize,M.normalized))}zt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},w0="glTF",xl=12,v0={JSON:1313821514,BIN:5130562},Bd=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==w0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xl,r=new DataView(e,xl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===v0.JSON){let c=new Uint8Array(e,xl+a,o);this.content=n.decode(c)}else if(l===v0.BIN){let c=xl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=Vd[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Vd[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=Ga[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}f(d)},o,c,wn,h)})})}},kd=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hd=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},ju=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*c,_=p-c,m=-2*d+3*h,x=d-h,b=1-m,S=x-h+f;for(let v=0;v!==o;v++){let R=a[_+v+o],M=a[_+v+l]*u,g=a[p+v+o],w=a[p+v]*u;r[v]=b*R+S*M+m*g+x*w}return r}},r1=new qt,Gd=class extends ju{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return r1.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ga={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},M0={9728:Pt,9729:Yt,9984:Na,9985:$c,9986:el,9987:Ui},b0={33071:Qn,33648:pa,10497:ni},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},a1={CUBICSPLINE:void 0,LINEAR:dr,STEP:fr},_d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function o1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ni})),i.DefaultMaterial}function Ur(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function l1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function c1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function u1(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yd(t.attributes):e=i.indices+":"+yd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yd(i.targets[n]);return e}function yd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var f1=new Xe,Xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new s1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new si(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ko(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Aa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ur(r,o,s),zi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(as.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=xd[s.type],o=Ga[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new tt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=xd[s.type],c=Ga[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,m;if(d&&d!==f){let x=Math.floor(h/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,S=t.cache.get(b);S||(_=new c(o,x*d,s.count*d/u),S=new xr(_,d/u),t.cache.add(b,S)),m=new Ps(S,l,h%d/u,p)}else o===null?_=new c(s.count*l):_=new c(o,h,s.count*l),m=new tt(_,l,p);if(s.sparse!==void 0){let x=xd.SCALAR,b=Ga[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new b(a[1],S,s.sparse.count*x),M=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,w=R.length;g<w;g++){let y=R[g];if(m.setX(y,M[g*l]),l>=2&&m.setY(y,M[g*l+1]),l>=3&&m.setZ(y,M[g*l+2]),l>=4&&m.setW(y,M[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=M0[h.magFilter]||Yt,u.minFilter=M0[h.minFilter]||Ui,u.wrapS=b0[h.wrapS]||ni,u.wrapT=b0[h.wrapT]||ni,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Pt&&u.minFilter!==Yt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){let x=new an(m);x.needsUpdate=!0,d(x)}),t.load(as.resolveURL(h,r.path),_,void 0,p)})})}let f=u.then(function(h){return c===!0&&o.revokeObjectURL(l),zi(h,a),h.userData.mimeType=a.mimeType||h1(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Sa,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ba,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return wr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let f=s[at.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new xe(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],wn),o.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,yt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=$t);let u=r.alphaMode||_d.OPAQUE;if(u===_d.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===_d.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Lt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Lt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Lt){let f=r.emissiveFactor;o.emissive=new xe().setRGB(f[0],f[1],f[2],wn)}return r.emissiveTexture!==void 0&&a!==Lt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,yt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),zi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Ur(s,f,r),f})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return S0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=u1(c),f=s[u];if(f)a.push(f.promise);else{let h;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=S0(new wt,c,t),c.mode===ai.TRIANGLE_STRIP?h=h.then(d=>gd(d,ol)):c.mode===ai.TRIANGLE_FAN&&(h=h.then(d=>gd(d,Ua))),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?o1(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let _=u[d],m=a[d],x,b=c[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=S&&v?new yr(_,b):new ze(_,b),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===ai.LINES)x=new Eo(_,b);else if(m.mode===ai.LINE_STRIP)x=new Mr(_,b);else if(m.mode===ai.LINE_LOOP)x=new Ao(_,b);else if(m.mode===ai.POINTS)x=new es(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&c1(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),zi(x,r),m.extensions&&Ur(s,x,m),t.assignFinalMaterial(x),f.push(x)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Ur(s,f[0],r),f[0];let h=new vt;r.extensions&&Ur(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(On.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Er(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let h=new Xe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new To(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],_=d.target,m=_.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,b=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",b)),c.push(p),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],_=f[3],m=f[4],x=[];for(let S=0,v=h.length;S<v;S++){let R=h[S],M=d[S],g=p[S],w=_[S],y=m[S];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let T=n._createAnimationTracks(R,M,g,w,y);if(T)for(let C=0;C<T.length;C++)x.push(T[C])}let b=new Us(r,void 0,x);return zi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,f1)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new D().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Ma:c.length>1?u=new vt:c.length===1?u=c[0]:u=new zt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),zi(u,r),r.extensions&&Ur(n,u,r),r.matrix!==void 0){let f=new Xe;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new vt;n.name&&(r.name=s.createUniqueName(n.name)),zi(r,n),n.extensions&&Ur(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(Zu(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof xn||h instanceof an)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Gs[r.path]===Gs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Gs[r.path]){case Gs.weights:u=is;break;case Gs.rotation:u=Pi;break;case Gs.translation:case Gs.scale:u=rs;break;default:n.itemSize===1?u=is:u=rs;break}let f=s.interpolation!==void 0?a1[s.interpolation]:dr,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let _=new u(l[d]+"."+Gs[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Pi?Gd:ju;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function d1(i,e,t){let n=e.attributes,s=new Tn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let u=Wd(Ga[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let _=Wd(Ga[h.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Nn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function S0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Vd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return rt.workingColorSpace!==wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),zi(i,e),d1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?l1(i,e.targets,t):i})}function _l(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Qu(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function qd(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Qu(t,n),c=Qu(t+1,n),u=Qu(t,n+1),f=Qu(t+1,n+1);return l+(c-l)*a+(u-l)*o+(l-c-u+f)*a*o}function th(i,e){return qd(i,e)*.6+qd(i*2.1,e*2.1)*.3+qd(i*4.3,e*4.3)*.1}function Pn(i,e){let t=new xe(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return i.setAttribute("color",new tt(s,3)),i}function ki(i){let e=0,t=0;for(let f of i)e+=f.attributes.position.count,t+=f.index?f.index.count:f.attributes.position.count;let n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e*2),o=new Uint32Array(t),l=0,c=0;for(let f of i){n.set(f.attributes.position.array,l*3),s.set(f.attributes.normal.array,l*3),r.set(f.attributes.color.array,l*3),f.attributes.uv&&a.set(f.attributes.uv.array,l*2);let h=f.attributes.position.count;if(f.index)for(let d=0;d<f.index.count;d++)o[c++]=f.index.array[d]+l;else for(let d=0;d<h;d++)o[c++]=d+l;l+=h}let u=new wt;return u.setAttribute("position",new tt(n,3)),u.setAttribute("normal",new tt(s,3)),u.setAttribute("color",new tt(r,3)),u.setAttribute("uv",new tt(a,2)),u.setIndex(new tt(o,1)),u}function C0(i,e,t,n){let r=[],a=[],o=[];for(let c=0;c<=6;c++){let u=c/6,f=e*Math.sin(Math.PI*Math.min(1,u*1.15+.08))*(1-u*.25),h=u*i,d=Math.sin(u*Math.PI*.75)*i*.28-u*u*t;if(r.push(h,d+f*.25,-f,h,d,0,h,d+f*.25,f),o.push(.04+u*.92,.06,.04+u*.92,.5,.04+u*.92,.94),c<6){let p=c*3,_=p+3;a.push(p,_,p+1,p+1,_,_+1,p+1,_+1,p+2,p+2,_+1,_+2)}}let l=new wt;return l.setAttribute("position",new ut(r,3)),l.setAttribute("uv",new ut(o,2)),l.setIndex(a),l.computeVertexNormals(),Pn(l,n)}function nh({fronds:i=9,len:e=3.4,droop:t=2.6,wide:n=.55,thick:s=.28,tall:r=1,bark:a="#9a7a52",a:o="#ffffff",b:l="#d9ecd0"}={}){let c=new Ds([new D(0,0,0),new D(.35,2.2*r,0),new D(1,4.4*r,.1),new D(1.2,6.2*r,.1)]),u=[Pn(new Sr(c,8,s,6,!1),a)],f=[],h=c.getPoint(1);for(let p=0;p<i;p++){let _=C0(e+p%3*.5,n,t+p%2*.8,p%2?l:o);_.rotateZ(.25+p%3*.12),_.rotateY(p/i*Math.PI*2+.3),_.translate(h.x,h.y,h.z),f.push(_)}let d=Pn(new kt(.45,6,5),"#6f5a36");return d.translate(h.x,h.y-.1,h.z),u.push(d),[ki(u),ki(f)]}function yl(i="#ffffff",e="#d2e8ca"){let t=[];for(let n=0;n<7;n++){let s=C0(1.5+n%3*.25,.32,.9,n%2?e:i);s.rotateZ(.5),s.rotateY(n/7*Math.PI*2),t.push(s)}return ki(t)}function Bn(i){let e=new Go(1,1),t=e.attributes.position,n=_l(i),s=new Map;for(let h=0;h<t.count;h++){let d=[t.getX(h),t.getY(h),t.getZ(h)].map(_=>_.toFixed(3)).join();s.has(d)||s.set(d,.78+n()*.44);let p=s.get(d);t.setXYZ(h,t.getX(h)*p,Math.max(-.3,t.getY(h)*p*.8),t.getZ(h)*p)}e.computeVertexNormals();let r=t.count,a=new Float32Array(r*3),o=new xe("#ffffff"),l=new xe("#a9a6a2"),c=new xe;for(let h=0;h<r;h++)c.copy(l).lerp(o,On.clamp(t.getY(h)*.7+.5,0,1)),a[h*3]=c.r,a[h*3+1]=c.g,a[h*3+2]=c.b;e.setAttribute("color",new tt(a,3));let u=e.attributes.normal,f=new Float32Array(r*2);for(let h=0;h<r;h++){let d=Math.abs(u.getX(h)),p=Math.abs(u.getY(h)),_=Math.abs(u.getZ(h)),m=.42;p>=d&&p>=_?(f[h*2]=t.getX(h)*m,f[h*2+1]=t.getZ(h)*m):d>=_?(f[h*2]=t.getZ(h)*m,f[h*2+1]=t.getY(h)*m):(f[h*2]=t.getX(h)*m,f[h*2+1]=t.getY(h)*m)}return e.setAttribute("uv",new tt(f,2)),e}function Fr(i,e="#ffffff",t=!0){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");s.strokeStyle=e,s.lineWidth=9,s.lineCap="round",t&&s.setLineDash([20,17]),s.beginPath(),s.arc(128,128,116,0,7),s.stroke(),s.fillStyle=e,s.globalAlpha=.13,s.beginPath(),s.arc(128,128,116,0,7),s.fill();let r=new En(n);r.colorSpace=yt;let a=new ze(new Dn(i*2.2,i*2.2),new Lt({map:r,transparent:!0,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.y=.04,a.renderOrder=1,a}var Yd;function vl(i){if(!Yd){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,30);s.addColorStop(0,"rgba(0,0,0,.42)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),Yd=new En(t)}let e=new ze(new Dn(1,1),new Lt({map:Yd,transparent:!0,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=.03,e.scale.set(i*2,i*2,1),e.renderOrder=1,e}function I0(i){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.fillStyle="#fff",t.beginPath(),t.arc(32,32,26,0,7),t.fill(),t.fillStyle=i,t.beginPath(),t.arc(32,32,20,0,7),t.fill();let n=new En(e);return n.colorSpace=yt,new Ci({map:n,depthTest:!1,transparent:!0})}function P0(i){let e=new Ci({transparent:!0,alphaTest:.05});return new si().load(i,t=>{t.colorSpace=yt,e.map=t,e.needsUpdate=!0}),e}function Ml(i,e=96){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d");n.font=`${e*.78}px serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(i,e/2,e/2+e*.04);let s=new En(t);return s.colorSpace=yt,new Ci({map:s,depthTest:!1,transparent:!0})}var T0=["Velociraptor","Parasaurolophus","Triceratops","Stegosaurus","Apatosaurus","TRex"],eh={};async function L0(i){let e=new Ku,t=0;return await Promise.all(T0.map(async n=>{let s=await e.loadAsync(`models/${n}.glb`),r=[];s.scene.traverse(l=>{l.isSkinnedMesh&&r.push(l)});let a=new Tn;for(let l of r){let c=l.geometry;c.deleteAttribute("normal");let u=_0(c,1e-4);u.computeVertexNormals(),l.geometry=u,u.computeBoundingBox(),a.union(u.boundingBox),l.frustumCulled=!1}let o={};for(let l of s.animations)o[l.name.split("_").pop()]=l;eh[n]={scene:s.scene,anims:o,length:a.max.z-a.min.z,height:a.max.y-a.min.y,mats:[...new Set(r.map(l=>l.material.name))]},i&&i(++t/T0.length)})),eh}var jd={},$d,Jd={};function Vs(i){return Promise.all(i.map(e=>Jd[e]=Jd[e]||p1(e)))}async function p1(i){try{$d=$d||fetch("skins/skins.json").then(o=>o.json());let e=await $d,t=e.skins[i];if(!t)return;let n=eh[t.model],s=e.proj[t.model];if(!n||!s)return;let r=await new si().loadAsync(t.file),a=new D;r.colorSpace=yt,r.anisotropy=4,n.hasUv||(n.hasUv=!0,n.scene.updateMatrixWorld(!0),n.scene.traverse(o=>{if(!o.isSkinnedMesh)return;o.skeleton.update();let l=o.geometry.attributes.position.count,c=new Float32Array(l*2);for(let u=0;u<l;u++)o.getVertexPosition(u,a),a.applyMatrix4(o.matrixWorld),c[u*2]=(s.W/2-(a.z-s.cx)/s.sc)/s.W,c[u*2+1]=1-(s.H/2-(a.y-s.cy)/s.sc)/s.H;o.geometry.setAttribute("uv",new tt(c,2))})),jd[i]={tex:r,model:t.model,mats:new Map}}catch{Jd[i]=null}}function Qd(i,e,t,n="#fff1c2"){return i.userData.rim={value:e},i.userData.bright={value:t},i.userData.rimColor={value:new xe(n)},i.onBeforeCompile=s=>{s.uniforms.uRim=i.userData.rim,s.uniforms.uBright=i.userData.bright,s.uniforms.uRimColor=i.userData.rimColor,s.fragmentShader=`uniform float uRim; uniform float uBright; uniform vec3 uRimColor;
`+s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      diffuseColor.rgb *= uBright;
      float rimF = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
      totalEmissiveRadiance += mix(diffuseColor.rgb * 2.2, uRimColor, .3) * (pow(rimF, 3.0) * uRim);     // mostly the skin's own colour, so dark dinosaurs stay dark`)},i.customProgramCacheKey=()=>"shine",i}function m1(i,e="#ffffff",t=0,n=!1){let s=jd[i],r=e+t,a=n?null:s.mats.get(r);return a||(a=new pt({map:s.tex,color:e}),t&&Qd(a,t,1+t*.22),n||s.mats.set(r,a)),a}var Zd;function us(i,e){if(!Zd){let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(255,255,255,.9)"),r.addColorStop(.45,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64),Zd=new En(n)}let t=new ze(new Dn(1,1),new Lt({map:Zd,color:e,transparent:!0,opacity:.55,depthWrite:!1,blending:Cr}));return t.rotation.x=-Math.PI/2,t.position.y=.05,t.scale.set(i*2,i*2,1),t.renderOrder=1,t}var E0=new Map,Kd=new D(0,1,0);function g1(i,e){i.updateMatrixWorld(!0);let t=new qt,n=new D,s=[];for(let r of e){let a=i.getObjectByName(r.bone);if(!a)continue;a.getWorldQuaternion(t),n.copy(Kd).applyQuaternion(t.invert());let o=E0.get(r.color);o||(o=Qd(new pt({color:r.color,flatShading:!0}),.5,1.1),E0.set(r.color,o));let l=n.clone().addScaledVector(Kd,-(r.lean||0)).normalize(),c=r.n||1;for(let u=0;u<c;u++){let f=1-Math.abs(u-(c-1)/2)/c*(r.taper||0),h=new ze(new An(r.r*f,r.h*f,5),o);h.quaternion.setFromUnitVectors(Kd,l),h.position.set(0,(r.at||0)+u*(r.gap||0),0).addScaledVector(n,r.lift||0).addScaledVector(l,r.h*f*.5),h.renderOrder=2,a.add(h),s.push(h)}}return s}var A0={},Ft=(i,e=0)=>A0[i+e]=A0[i+e]||new pt({color:i,emissive:e?i:"#000000",emissiveIntensity:e,side:$t});function x1(i){let e=new vt,t=(a,o,l=0,c=0,u=0,f=0,h=0)=>{let d=new ze(a,o);return d.position.set(l,c,u),d.rotation.set(f,0,h),d.renderOrder=2,e.add(d),d},n=(a,o,l=14)=>new An(a,o,l),s=(a,o,l,c=16,u=!1)=>new Ct(a,o,l,c,1,u),r=a=>new kt(a,10,8);if(i==="party")t(n(.45,1.2),Ft("#ff4f8b"),0,.6),t(new ii(.4,.06,6,16),Ft("#ffe24a"),0,.14,0,Math.PI/2),t(new ii(.25,.05,6,16),Ft("#5ac8ff"),0,.55,0,Math.PI/2),t(r(.17),Ft("#ffffff"),0,1.25);else if(i==="crown"){let a=Ft("#ffcf3a",.25);t(s(.5,.45,.4,16,!0),a,0,.2);for(let o=0;o<6;o++){let l=o/6*6.283;t(n(.14,.4,4),a,Math.cos(l)*.48,.55,Math.sin(l)*.48),t(r(.07),Ft(o%2?"#ff4a6a":"#4ac8ff",.3),Math.cos(l)*.5,.22,Math.sin(l)*.5)}}else if(i==="cowboy"){let a=Ft("#a8693a");t(s(.95,.95,.07),a,0,.06),t(s(.38,.5,.55),a,0,.35),t(s(.51,.52,.12),Ft("#d8483a"),0,.16)}else if(i==="helmet"){let a=Ft("#c2c8d2",.1);t(new kt(.55,14,8,0,7,0,Math.PI/2),a,0,0),t(new ii(.55,.07,6,18),Ft("#ffcf3a",.2),0,.05,0,Math.PI/2);for(let o of[-1,1])t(n(.16,.75,8),Ft("#fff3dc"),o*.68,.5,0,0,-o*.5)}else if(i==="pirate"){let a=Ft("#26242e");t(s(.42,.5,.5),a,0,.25);for(let o of[-1,1]){let l=t(new Xn(.85,16,0,Math.PI),a,0,.04,o*.34,-o*.2);l.scale.y=.85}t(r(.17),Ft("#ffffff"),0,.42,.47),t(r(.17),Ft("#ffffff"),0,.42,-.47)}else if(i==="flowers")t(new ii(.5,.08,6,18),Ft("#4fa83c"),0,.08,0,Math.PI/2),["#ff7ab8","#ffe24a","#ffffff","#b88aff","#ff9a4a","#7ad8ff","#ff7ab8","#ffe24a"].forEach((a,o)=>{let l=o/8*6.283,c=Math.cos(l)*.5,u=Math.sin(l)*.5;t(r(.17),Ft(a,.1),c,.18,u).scale.y=.6,t(r(.07),Ft("#ffb01a",.3),c,.29,u)});else if(i==="wizard"){let a=Ft("#4a3ab8");t(s(.85,.85,.06),a,0,.05),t(n(.5,1.5),a,0,.8),t(s(.5,.52,.14),Ft("#ffcf3a",.2),0,.15);for(let o=0;o<6;o++){let l=o*2.2,c=.4+o*.13,u=.5*(1-(c-.05)/1.5)+.03;t(new Vo(.08),Ft("#fff6b0",.6),Math.cos(l)*u,c,Math.sin(l)*u)}}else if(i==="propeller"){["#ff4a4a","#ffd21f","#4aa8ff","#5ad15a"].forEach((o,l)=>t(new kt(.52,8,8,l*Math.PI/2,Math.PI/2,0,Math.PI/2),Ft(o))),t(s(.04,.04,.3),Ft("#5a5a66"),0,.62);let a=t(new en(1.3,.05,.2),Ft("#ffd21f",.2),0,.78);a.name="spin"}else if(i==="star"){let a=new Ta;for(let l=0;l<10;l++){let c=l/10*6.283+Math.PI/2,u=l%2?.28:.62;a[l?"lineTo":"moveTo"](Math.cos(c)*u,Math.sin(c)*u)}let o=new Ho(a,{depth:.16,bevelEnabled:!1});o.translate(0,0,-.08),t(o,Ft("#ffe24a",.6),0,.85).name="spin",t(s(.42,.45,.12),Ft("#ffcf3a",.3),0,.06)}return e}function _1(i){if(i.head)return i.head;let e;i.scene.updateMatrixWorld(!0),i.scene.traverse(u=>{u.name==="Head"&&(e=e||u)});let t=[],n=new D;i.scene.traverse(u=>{if(!u.isSkinnedMesh)return;u.skeleton.update();let f=u.skeleton.bones.findIndex(p=>p.name==="Head"),h=u.geometry.attributes.skinIndex,d=u.geometry.attributes.skinWeight;for(let p=0;p<h.count;p++){let _=0;for(let m=0;m<4;m++)h.getComponent(p,m)===f&&(_+=d.getComponent(p,m));_>.6&&(u.getVertexPosition(p,n),t.push(n.clone().applyMatrix4(u.matrixWorld)))}});let s=t.map(u=>u.z).sort((u,f)=>u-f),r=t.map(u=>Math.abs(u.x)).sort((u,f)=>u-f),a=s[s.length-1]-s[0],o=s[0]+a*.42,l=t.filter(u=>Math.abs(u.z-o)<a*.16&&Math.abs(u.x)<r[r.length-1]*.6),c=Math.max(...(l.length?l:t).map(u=>u.y));return i.head={p:new D(0,c,o),w:Math.max(r[Math.floor(r.length*.8)]*2,a*.3)}}var R0=new Map;function y1(i){let e=R0.get(i);return e||(e=new Lt({color:i,depthFunc:da,depthWrite:!1}),R0.set(i,e)),e}function ih(i,e,t={}){let n=eh[i],s=new vt,r=Zu(n.scene),a=e/n.length;r.scale.setScalar(a),s.add(r);let o=[];r.traverse(h=>{h.isSkinnedMesh&&o.push(h)});for(let h of o)if(h.renderOrder=2,h.material=t.skin&&jd[t.skin]?m1(t.skin,t.tint,t.glow||0,t.own):Qd(new pt({color:t.flat||"#8a9a8a"}),.5,1),t.xray){let d=new yr(h.geometry,y1(t.xray));d.bind(h.skeleton,h.bindMatrix),d.frustumCulled=!1,d.renderOrder=1,h.parent.add(d)}t.parts&&g1(r,t.parts);let l=null;if(t.hat){let h=_1(n),d=r.getObjectByName("Head");l=x1(t.hat);let p=h.w*(t.hatSize||1.15);s.updateMatrixWorld(!0),l.scale.setScalar(p*a),l.position.copy(h.p).multiplyScalar(a),l.position.y-=p*a*.1,s.add(l),s.updateMatrixWorld(!0),d.attach(l)}let c=new Ia(r),u={};for(let h in n.anims)u[h]=c.clipAction(n.anims[h]);let f={root:s,body:r,mixer:c,actions:u,cur:null,baseScale:a,height:n.height*a,length:e,meshes:o,spin:l&&l.getObjectByName("spin")};return Ot(f,"Idle",0),c.update(Math.random()*2),f}function Ot(i,e,t=.16,n=!1){if(i.cur===e&&!n)return;let s=i.actions[e];if(!s)return;let r=i.actions[i.cur];s.reset(),s.setLoop(n?Lu:Nu,1/0),s.clampWhenFinished=n,r&&r!==s&&t>0?s.crossFadeFrom(r,t,!1):r&&r!==s&&r.stop(),s.play(),i.cur=e}var Zt={minX:-62,maxX:62,minZ:it[it.length-1].z1,maxZ:30},hs=On.smoothstep,bl=On.clamp,ds=i=>{for(let e of it)if(i>e.z1)return e.i;return it.length-1};function sh(i){let e=it[ds(i)],t=bl((e.camp.z-6-i)/(e.camp.z-6-(e.arena.z+e.arena.r)),0,1);return(11*Math.sin(i*.055+e.i*2)+3*Math.sin(i*.13+1))*Math.min(1,Math.sin(t*Math.PI)*1.6)}function Sl(i,e,t){let n=i.i?11:19,s=Math.hypot(e-i.camp.x,t-i.camp.z),r=th(e*.06+10+i.i*7,t*.06-4),a=th(e*.045-7,t*.045+3+i.i*5),o=Math.max(hs(n+6+r*8-s,-4,4),hs(r,.62,.7)*.9),l=Math.hypot(e-i.arena.x,t-i.arena.z);l<i.arena.r+4&&(o*=hs(l,i.arena.r-2,i.arena.r+4));let c=0;if(!(l<i.arena.r-2)){let f=Math.abs(e-sh(t)),h=2.6+th(e*.2,t*.2)*1.6;c=hs(h+1.4-f,0,1.4),i.i===0&&(c*=hs(-6-t,0,5))}let u=hs(a,i.id==="swamp"?.5:.56,i.id==="swamp"?.56:.66)*hs(s,n+8,n+18)*hs(l,i.arena.r,i.arena.r+6);return i.id!=="meadow"&&(u*=1-hs(5-Math.abs(e-sh(t)),0,2)),[o,u,c]}var D0=(i,e)=>{let t=it[ds(e)];if(t.id!=="swamp")return!1;let n=Sl(t,i,e);return n[1]>.5&&n[2]<.5},U0={meadow:{t:["earth","grass","forest","path"],c:["#c29a6b","#6fb544","#6b6a3c","#e3cf9c"],rock:"rock"},canyon:{t:["canyon","path","redrock","path"],c:["#e89a58","#e8d29c","#c4603a","#e3cf9c"],rock:"redrock"},swamp:{t:["moss","grass","water","mud"],c:["#4c8a3c","#6fb544","#4cb8b8","#7a5a40"],rock:"rock"},ember:{t:["ash","earth","lavarock","mud"],c:["#66626a","#9a7a5a","#4a3e40","#6a5040"],rock:"lavarock"}},F0=new si,ep={},v1=i=>{let e=new xe(i),t=new Ls(new Uint8Array([e.r*255,e.g*255,e.b*255,255]),1,1);return t.needsUpdate=!0,t};function ip(i,e){ep[i]=ep[i]||F0.loadAsync(`ground/${i}.webp`).then(t=>(t.wrapS=t.wrapT=ni,t.colorSpace=yt,t.anisotropy=4,t)),ep[i].then(e,()=>{})}var sp={value:new xe(1.12,1.1,1.02)},rp={value:0};function M1(i){let e=i.i===0?40:0,t=i.i===it.length-1?40:0,n=Zt.maxX-Zt.minX+80,s=Zt.minX-40,r=i.z1-t,a=i.z0+e-r,o=200,l=Math.round(o*a/n),c=document.createElement("canvas");c.width=o,c.height=l;let u=c.getContext("2d"),f=u.createImageData(o,l);for(let b=0;b<l;b++)for(let S=0;S<o;S++){let v=r+(b+.5)/l*a,R=Sl(i,s+(S+.5)/o*n,bl(v,i.z1+.1,i.z0)),M=(b*o+S)*4;f.data[M]=R[0]*255,f.data[M+1]=R[1]*255,f.data[M+2]=R[2]*255,f.data[M+3]=255}u.putImageData(f,0,0);let h=new En(c);h.flipY=!1,h.minFilter=h.magFilter=Yt,h.generateMipmaps=!1;let d=U0[i.id],p=Fu.merge([Me.fog,{uOrigin:{value:new re(s,r)},uSize:{value:new re(n,a)},uTile:{value:1/9},uFlow:{value:i.id==="swamp"?1:0}}]);["t0","t1","t2","t3"].forEach((b,S)=>{p[b]={value:v1(d.c[S])}}),p.tSplat={value:h},p.uLight=sp,p.uTime=rp;let _=new _n({uniforms:p,fog:!0,vertexShader:`varying vec2 vW;
#include <fog_pars_vertex>
void main(){ vW = position.xz; vec4 mvPosition = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,fragmentShader:`precision highp float; varying vec2 vW; uniform sampler2D t0,t1,t2,t3,tSplat; uniform vec2 uOrigin,uSize; uniform vec3 uLight; uniform float uTile,uFlow,uTime;
#include <fog_pars_fragment>
      void main(){
        vec2 uv = vW * uTile; vec3 s = texture2D(tSplat,(vW-uOrigin)/uSize).rgb;
        vec2 fl = uFlow * vec2(sin(uTime*.5 + vW.y*.35), cos(uTime*.4 + vW.x*.3)) * .02;      // swamp water sways
        vec3 e = texture2D(t0,uv*1.13).rgb, g = texture2D(t1,uv).rgb, f = texture2D(t2,uv*.93 + fl).rgb, p = texture2D(t3,uv*1.31).rgb;
        float big = texture2D(t0, uv*.083 + .37).g / max(.15, texture2D(t0, uv*.083 + .37, 9.).g);      // slow light and dark patches hide the repeat
        float rough = dot(e, vec3(.33)) - dot(g, vec3(.33));          // makes the borders ragged, following the paint
        float wg = smoothstep(.38,.62, s.r + rough*.25), wf = smoothstep(.4,.6, s.g + rough*.2*(1.-uFlow)), wp = smoothstep(.42,.58, s.b - rough*.15);
        float bank = uFlow * smoothstep(.25,.42, s.g) * (1. - smoothstep(.42,.6, s.g));                  // a darker wet edge round the water
        vec3 c = mix(e, g, wg); c = mix(c, f, wf*(1.0-.35*wg*(1.-uFlow))); c *= 1. - bank*.35; c = mix(c, p, wp);
        c *= uLight * (.75 + .25*clamp(big, .5, 1.5));
        gl_FragColor = vec4(c,1.0);
#include <colorspace_fragment>
#include <fog_fragment>
      }`});d.t.forEach((b,S)=>ip(b,v=>{p["t"+S].value=v}));let m=new Dn(n,a,1,1);m.rotateX(-Math.PI/2),m.translate(s+n/2,0,r+a/2);let x=new ze(m,_);return x.matrixAutoUpdate=!1,x.frustumCulled=!1,x}function b1(){let i="#5fa04a",e="#4c8a3e",t=[],n=(a,o)=>t.push(Pn(a,o)),s=(a,o)=>new Sr(new Ds(a.map(l=>new D(...l))),8,o,8,!1),r=(a,o,l,c)=>{let u=new kt(c,8,6);return u.translate(a,o,l),u};return n(s([[0,0,0],[0,1.6,0],[0,3.4,0]],.5),i),n(r(0,3.4,0,.5),i),n(s([[.3,1.5,0],[1.05,1.6,0],[1.2,2.7,0]],.3),e),n(r(1.2,2.7,0,.3),e),n(s([[-.3,1,0],[-.95,1.15,0],[-1.05,2,0]],.27),e),n(r(-1.05,2,0,.27),e),n(r(0,3.95,0,.2),"#ff7ab8"),n(r(1.2,3.02,0,.14),"#ff7ab8"),ki(t)}function N0(i){let e=[Pn(new Ct(.28,.42,1.6,8),"#efe6d2")];e[0].translate(0,.8,0);let t=new kt(1.25,12,6,0,7,0,Math.PI/2);t.scale(1,.75,1),t.translate(0,1.45,0),e.push(Pn(t,i));let n=new Xn(1.2,12);n.rotateX(Math.PI/2),n.translate(0,1.47,0),e.push(Pn(n,"#d9c8a8"));for(let s=0;s<7;s++){let r=s*2.4,a=.35+s%3*.28,o=new kt(.17+s%2*.06,6,4);o.translate(Math.cos(r)*1.22*Math.sin(a),1.45+.93*Math.cos(a),Math.sin(r)*1.22*Math.sin(a)),e.push(Pn(o,"#fff6e6"))}return ki(e)}function S1(){let i=[],e=(t,n,s,r,a,o,l)=>{let c=new Ct(l*.35,l,o,5);c.translate(0,o/2,0),c.rotateX(r),c.rotateZ(a),c.translate(t,n,s),i.push(Pn(c,"#4a3c3c"))};return e(0,0,0,.05,.06,4.2,.42),e(-.12,1.9,0,.2,.9,2,.2),e(-.15,2.6,.1,-.5,-.8,1.8,.17),e(-.2,3.2,.1,.8,.3,1.5,.13),e(-.1,1.4,0,-.9,.2,1.4,.15),ki(i)}function w1(){let i=[];for(let e=0;e<5;e++){let t=1+e*37%10/7,n=new An(.3,t,5);n.translate(0,t/2,0),n.rotateZ(e?.55:0),n.rotateY(e*1.57),i.push(Pn(n,e%2?"#ff8a2a":"#ffc04a"))}return ki(i)}function T1(){let i=[];for(let e=0;e<7;e++){let t=new An(.06,1.5+e%3*.4,4);if(t.translate(0,.8,0),t.rotateZ((e%3-1)*.16),t.translate(Math.cos(e*2.2)*.4,0,Math.sin(e*2.2)*.4),i.push(Pn(t,e%2?"#86b04a":"#a8c860")),e%3===0){let n=new Ct(.1,.1,.45,6);n.translate(Math.cos(e*2.2)*.4,1.75,Math.sin(e*2.2)*.4),i.push(Pn(n,"#7a4e2a"))}}return ki(i)}function E1(){let i=new Xn(.7,12,.3,5.7);i.rotateX(-Math.PI/2);let e=new kt(.17,6,4);return e.translate(.15,.1,.1),ki([Pn(i,"#5fb04a"),Pn(e,"#ffb4dc")])}var fs=new pt({vertexColors:!0,side:$t}),A1=new pt({vertexColors:!0,emissive:"#ff6a10",emissiveIntensity:.55}),tp={},np={};function Or(i){if(!tp[i]){let e=tp[i]=new pt({vertexColors:!0,side:$t,color:"#55b84a"});F0.load("ground/leaf.webp",t=>{t.colorSpace=yt,t.anisotropy=4,e.map=t,e.color.set(i),e.needsUpdate=!0})}return tp[i]}function R1(i){if(!np[i]){let e=np[i]=new pt({vertexColors:!0,color:{rock:"#9b9a95",redrock:"#b8603c",lavarock:"#4a4044"}[i]});ip(i,t=>{e.map=t,e.color.set("#ffffff"),i==="lavarock"&&(e.emissiveMap=t,e.emissive.set("#ff7a20"),e.emissiveIntensity=.35),e.needsUpdate=!0})}return np[i]}var Ws=6;function O0(i,e){let t=new vt,n=_l(2026+i.i*71),s=[],r=[],a=U0[i.id],o=R1(a.rock);e.add(t),t.add(M1(i));let l=[{...i.camp,r:i.i?12:15},i.arena,...i.eggs.map(y=>({...y,r:2})),...i.boosts.map(y=>({x:y[0],z:y[1],r:2})),{x:0,z:i.z0-5,r:8},{x:0,z:i.z1+5,r:8}],c=[],u=(y,T,C,N=!1)=>{let I=[],O=0,k=i.z0+(i.i?-7:14),G=i.z1+(i.i<it.length-1?7:-14);for(;I.length<y&&O++<y*40;){let H=Zt.minX-12+n()*(Zt.maxX-Zt.minX+24),$=G+n()*(k-G);if(!l.every(Z=>Math.hypot(H-Z.x,$-Z.z)>Z.r+T)||C&&!C(H,$)||T>.6&&Math.abs(H-sh($))<3+T||T>.6&&Math.hypot(H-i.arena.x,$-i.arena.z)<i.arena.r+8+T||c.some(Z=>Math.hypot(Z.x-H,Z.z-$)<T+Z.pad+.8))continue;let V={x:H,z:$,pad:T};I.push(V),c.push(V)}return I},f=new Xe,h=new qt,d=new D,p=new D(0,1,0),_=(y,T,C,N,I=0,O=1,k=0)=>{if(y=[].concat(y),T=[].concat(T),!C.length)return null;let G;return y.forEach((H,$)=>{let V=new vr(H,T[$],C.length);V.frustumCulled=!1,$?V.instanceMatrix=G.instanceMatrix:G=V,t.add(V)}),C.forEach((H,$)=>{let V=N();h.setFromAxisAngle(p,n()*6.28),d.set(V,V*O*(.85+n()*.3),V),f.compose(new D(H.x,k,H.z),h,d),G.setMatrixAt($,f),I&&s.push({x:H.x,z:H.z,r:I*V})}),G},m=(y,T)=>()=>y+n()*(T-y),x=(y,T)=>Sl(i,y,T)[1]<.3,b=(y,T)=>Sl(i,y,T)[1]>.75,S=(y,T,C,N)=>{let I=_(y,T,C,N);I&&r.push({mesh:I,spots:C,t:C.map(()=>0),base:[]})},v=[];if(i.id==="meadow")_(nh(),[fs,Or("#ffffff")],u(44,1.2),m(.9,1.4),.55),S(yl(),Or("#ffffff"),u(90,.3),m(.8,1.6)),_(Bn(1),o,u(26,1.6),m(1.1,2.8),1),_(Bn(2),o,u(26,1.2),m(.7,1.8),1);else if(i.id==="canyon")_(Bn(4),o,u(16,2.4),m(1.8,3),.95,2.6),_(Bn(1),o,u(24,1.6),m(1.1,2.8),1),_(Bn(2),o,u(24,1),m(.6,1.5),1),_(b1(),fs,u(40,.9),m(.7,1.35),.6),_(nh({fronds:8}),[fs,Or("#fff2a8")],u(8,1.2),m(.8,1.1),.55),S(yl(),Or("#ffe07a"),u(70,.3),m(.55,1.1));else if(i.id==="swamp")_(nh({fronds:12,len:3.9,droop:4.2,wide:.5,thick:.5,tall:.95,bark:"#6a5a48"}),[fs,Or("#a8d8a0")],u(40,1.5,x),m(.95,1.5),.7),_(N0("#d84a5a"),fs,u(20,1.2,x),m(.7,1.6),.55),_(N0("#8a5ae0"),fs,u(16,1,x),m(.6,1.3),.55),_(Bn(1),o,u(18,1.5,x),m(1,2.3),1),S(yl(),Or("#b8f0a8"),u(90,.3,x),m(.8,1.7)),S(T1(),fs,u(70,.3,(y,T)=>{let C=Sl(i,y,T)[1];return C>.35&&C<.85}),m(.8,1.4)),_(E1(),fs,u(70,.4,b),m(.6,1.3),0,1,.06);else{v=u(12,3.6,(I,O)=>Math.abs(I-sh(O))>8&&Math.abs(I)<56);let y=new Lt({color:"#ff9a3a"}),T=new Xn(1,28);T.rotateX(-Math.PI/2);let C=T.attributes.uv;for(let I=0;I<C.count;I++)C.setXY(I,C.getX(I)*.8,C.getY(I)*.8);ip("lava",I=>{let O=I.clone();O.needsUpdate=!0,y.map=O,y.color.set("#ffffff"),y.needsUpdate=!0});let N=[];for(let I of v){I.r=2.4+n()*1.6;let O=new ze(T,y);O.position.set(I.x,.07,I.z),O.scale.setScalar(I.r),t.add(O);let k=us(I.r*1.9,"#ff6a1a");k.position.set(I.x,.06,I.z),t.add(k),s.push({x:I.x,z:I.z,r:I.r});for(let G=0;G<12;G++){let H=G/12*6.283+n()*.2;N.push({x:I.x+Math.cos(H)*I.r,z:I.z+Math.sin(H)*I.r})}}v.mat=y,_(Bn(6),o,N,m(.45,.8)),_(Bn(5),o,u(14,2.2),m(1.6,2.6),.95,2.4),_(Bn(1),o,u(26,1.6),m(1.1,2.8),1),_(Bn(2),o,u(22,1),m(.6,1.5),1),_(S1(),fs,u(34,1),m(.8,1.5),.45),_(w1(),A1,u(26,.8),m(.6,1.4),.5),S(yl(),Or("#d88a5a"),u(40,.3),m(.5,1))}let R=[],M=[],g=i.i===it.length-1;for(let y=i.z1-(g?4:0);y<=i.z0+(i.i?0:4);y+=5.5)R.push({x:Zt.minX-5-n()*3,z:y+n()*2},{x:Zt.maxX+5+n()*3,z:y+n()*2});if(i.i===0)for(let y=Zt.minX-4;y<=Zt.maxX+4;y+=5.5)R.push({x:y+n()*2,z:i.z0+5+n()*3});for(let y=Ws+3.6;y<=Zt.maxX+6;y+=4.6)for(let T of g?[1,-1]:[1,-1])M.push({x:T*(y+n()),z:i.z1-(g?5:0)+(n()-.5)*1.6});if(g)for(let y of[-4.5,0,4.5])M.push({x:y,z:i.z1-5});_(Bn(3),o,R,m(3.2,5.4)),_(Bn(7),o,M,m(2.9,3.9),0,1.35);let w=[];for(let y=0;y<28;y++){let T=y/28*6.283;Math.abs(Math.sin(T))>.93||w.push({x:i.arena.x+Math.cos(T)*(i.arena.r+1.5),z:i.arena.z+Math.sin(T)*(i.arena.r+1.5)})}return _(Bn(8),o,w,m(1.4,2.3),.85),{group:t,blockers:s,plants:r,lava:v,gate:g?null:C1(i,t)}}function C1(i,e){let t=new vt,n=new pt({color:"#9a6a3a"}),s=new pt({color:"#6f4a28"}),r=new pt({color:"#ffcf3a",emissive:"#6a4a00"}),a=(f,h,d)=>new ze(new Ct(f,f*1.1,h,8),d);for(let f of[-1,1]){let h=a(.75,8,s);h.position.set(f*(Ws+.4),4,0),t.add(h);let d=new ze(new kt(.95,10,8),r);d.position.set(f*(Ws+.4),8.4,0),t.add(d)}let o=a(.5,Ws*2+2.4,s);o.rotation.z=Math.PI/2,o.position.y=7.2,t.add(o);let l=[-1,1].map(f=>{let h=new vt;for(let p=0;p<5;p++){let _=a(.55,5.6,p%2?n:s);_.position.set(-f*(.6+p*1.18),2.8,0),t.add(h),h.add(_)}let d=new ze(new en(5.8,.5,.4),r);return d.position.set(-f*3,3.2,.6),h.add(d),h.position.x=f*Ws,h});for(let f=0;f<7;f++){let h=new ze(new en(Ws*2,.12,1.02),f%2?n:s);h.position.set(0,.05+f%2*.02,(f-3)*1.06),t.add(h)}let c=new gi(Ml("\u{1F512}"));c.scale.set(3,3,1),c.position.set(0,5,1.4),t.add(c);let u=us(9,"#ffe27a");return u.visible=!1,t.add(u),t.position.set(0,0,i.z1),e.add(t),{t:0,open:!1,lock:c,glow:u,set(f){this.t=f,l[0].rotation.y=-f*1.75,l[1].rotation.y=f*1.75,c.visible=f<.1,u.visible=f>.5}}}function ap(i,e,t){i.x=bl(i.x,Zt.minX,Zt.maxX),i.z=bl(i.z,Zt.minZ,Zt.maxZ);for(let n of it){if(n.i===it.length-1)break;let s=i.z-n.z1;if(!(Math.abs(s)>3.4+e))if(n.i<t&&Math.abs(i.x)<Ws+1.5){let r=Math.max(.5,Ws-.6-e);i.x=bl(i.x,-r,r)}else i.z=n.z1+(s>0?1:-1)*(3.4+e)}}function B0(i,e){let t=new vt,n=h=>new pt({color:h,side:$t}),s=n(["#fff","#e8574a","#4a9ad8","#8a5ae0"][i.i]),r=n("#fff3dc"),a=n("#8a5e36"),o=new vt;for(let h=0;h<8;h++){let d=new An(3,4,1,1,!0,h/8*6.283,.785375),p=new ze(d,h%2?s:r);p.position.y=2,o.add(p)}let l=new ze(new Xn(1.05,3,Math.PI/6+Math.PI/3),n("#4a3424"));l.scale.set(1,1.5,1),l.position.set(0,.85,2.35),l.rotation.x=-.55,o.add(l),o.position.set(-7.5,0,-1.5),o.rotation.y=.5,t.add(o);for(let h=0;h<5;h++){let d=new ze(new Ct(.14,.14,1.5,6),a);d.rotation.set(Math.PI/2,0,h*1.25),d.rotation.order="YXZ",d.rotation.y=h*1.25,d.position.set(-3.6,.18,3.6),t.add(d)}let c=us(2.6,"#ff9a3a");c.position.set(-3.6,.06,3.6),t.add(c);let u=new ze(new Ct(.09,.11,6,6),a);u.position.set(5.6,3,-3.4),t.add(u);let f=new ze(new Dn(2,1.2,6,1),s);return f.position.set(6.65,5.3,-3.4),t.add(f),t.add(Fr(3.4)),t.position.set(i.camp.x,0,i.camp.z),e.add(t),{group:t,flag:f,fire:{x:i.camp.x-3.6,z:i.camp.z+3.6},blockers:[{x:i.camp.x-7.5,z:i.camp.z-1.5,r:2.7},{x:i.camp.x-3.6,z:i.camp.z+3.6,r:.7}],egg:{x:i.camp.x+7.5,z:i.camp.z+2.5}}}var un=i=>new xe(i),rh=[{at:0,sun:un("#fff2d8"),pow:1.35,sky:un("#ffffff"),air:un("#ffffff"),land:new xe(1.12,1.1,1.02),night:0},{at:.5,sun:un("#fff2d8"),pow:1.35,sky:un("#ffffff"),air:un("#ffffff"),land:new xe(1.12,1.1,1.02),night:0},{at:.62,sun:un("#ffb46a"),pow:1.4,sky:un("#ffdcc0"),air:un("#ffcfa6"),land:new xe(1.16,1,.84),night:0},{at:.72,sun:un("#a8c0ff"),pow:1.05,sky:un("#b4c4ff"),air:un("#46589a"),land:new xe(.62,.72,1),night:1},{at:.9,sun:un("#a8c0ff"),pow:1.05,sky:un("#b4c4ff"),air:un("#46589a"),land:new xe(.62,.72,1),night:1},{at:1,sun:un("#fff2d8"),pow:1.35,sky:un("#ffffff"),air:un("#ffffff"),land:new xe(1.12,1.1,1.02),night:0}],z0=420,I1={meadow:{kind:1,color:"#dff0ff",vel:[1.5,-34,1],n:1,often:.3,name:"shower"},canyon:{kind:0,color:"#ffe6b8",vel:[16,-.6,3],n:.6,often:.45,name:"sandy wind"},swamp:{kind:1,color:"#e4fff4",vel:[1,-30,0],n:1,often:.55,name:"rain"},ember:{kind:2,color:"#ffb46a",vel:[1.5,2.2,.5],n:.8,often:1,name:"embers"}};function k0(i){let e=new qo(16777215,12173984,1.35),t=new Ar(16773848,1.35);i.add(e,t);let n=420,s=new Float32Array(n*3);for(let _=0;_<s.length;_++)s[_]=Math.random();let r=new wt;r.setAttribute("position",new tt(s,3));let a={uMid:{value:new D},uMove:{value:new D},uColor:{value:new xe},uKind:{value:1},uAmount:{value:0},uScale:{value:600},uTime:{value:0}},o=new es(r,new _n({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`uniform vec3 uMid,uMove; uniform float uKind,uScale,uAmount,uTime; varying float vA;
      void main(){ vec3 box = vec3(64.,24.,64.); vec3 p = mod(position*box + uMove - uMid, box) - box*vec3(.5,0.,.5) + uMid; if (uKind > 1.5) p.x += sin(uTime*2. + position.y*40.)*.6;
        vA = step(position.x*.999, uAmount) * (uKind > 1.5 ? .5+.5*sin(uTime*6. + position.z*60.) : 1.); vec4 mv = viewMatrix * vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = uScale*(uKind > .5 && uKind < 1.5 ? .9 : uKind > 1.5 ? .2 : .32)/-mv.z; }`,fragmentShader:`precision highp float; uniform vec3 uColor; uniform float uKind; varying float vA;
      void main(){ vec2 p = gl_PointCoord - .5; float a; if (uKind < .5) a = max(0.,1.-abs(p.y)*16.)*max(0.,1.-abs(p.x)*2.)*.7; else if (uKind < 1.5) a = max(0.,1.-abs(p.x)*22.)*max(0.,1.-abs(p.y)*2.)*.65; else a = max(0.,1.-length(p)*2.)*1.4;
        a *= vA; if (a < .02) discard; gl_FragColor = vec4(uColor, min(a,1.));
#include <colorspace_fragment>
      }`}));o.frustumCulled=!1,o.renderOrder=8,i.add(o);let l=20,c=null,u=0,f=0,h=!1,d=new xe("#9ad0ee"),p=new xe;return{night:0,get raining(){return u>.4&&a.uKind.value===1},set time(_){l=_},get time(){return l},update(_,m,x,b){l+=_;let S=l%z0/z0,v=0;for(;v<rh.length-2&&rh[v+1].at<=S;)v++;let R=rh[v],M=rh[v+1],g=On.smoothstep(S,R.at,M.at);t.color.copy(R.sun).lerp(M.sun,g),t.intensity=R.pow+(M.pow-R.pow)*g,e.color.copy(R.sky).lerp(M.sky,g),sp.value.copy(R.land).lerp(M.land,g),this.night=R.night+(M.night-R.night)*g,t.position.set(-6-this.night*4,12,5),rp.value+=_,p.set(m.air).multiply(new xe().copy(R.air).lerp(M.air,g)),d.lerp(p,Math.min(1,_*1.2)),i.background.copy(d),i.fog.color.copy(d);let w=I1[m.id];c!==w?(u=Math.max(0,u-_*1.5),u<=0&&(c=w,f=8+Math.random()*15,h=w.often>=1,a.uKind.value=w.kind,a.uColor.value.set(w.color))):(f-=_,f<=0&&(h=Math.random()<w.often,f=30+Math.random()*25),u+=((h?w.n:0)-u)*Math.min(1,_*.6)),c&&(a.uMove.value.x+=c.vel[0]*_,a.uMove.value.y+=c.vel[1]*_,a.uMove.value.z+=c.vel[2]*_),a.uAmount.value=u,a.uMid.value.set(x.x,0,x.z),a.uScale.value=b*1.45,a.uTime.value+=_,o.visible=u>.02}}}function*Kn(i,e){for(;i>0;){let t=yield;i-=t,e&&e(t,i)}}function H0(i){let{scene:e,fx:t,sfx:n}=i,s={},r=[],a=y=>{let T=document.createElement("canvas");T.width=T.height=256,y(T.getContext("2d"));let C=new En(T);return C.colorSpace=yt,C},o={ring:a(y=>{y.fillStyle="rgba(255,255,255,.3)",y.strokeStyle="#fff",y.lineWidth=14,y.beginPath(),y.arc(128,128,118,0,7),y.fill(),y.stroke()}),lane:a(y=>{y.fillStyle="rgba(255,255,255,.3)",y.fillRect(6,0,244,256),y.fillStyle="#fff",y.fillRect(0,0,14,256),y.fillRect(242,0,14,256),y.globalAlpha=.6;for(let T=0;T<4;T++)y.beginPath(),y.moveTo(60,T*64+56),y.lineTo(128,T*64+14),y.lineTo(196,T*64+56),y.lineTo(128,T*64+36),y.fill()}),cone:a(y=>{y.fillStyle="rgba(255,255,255,.35)",y.strokeStyle="#fff",y.lineWidth=8,y.beginPath(),y.moveTo(128,252),y.arc(128,252,244,-Math.PI/2-.5,-Math.PI/2+.5),y.closePath(),y.fill(),y.stroke()}),pool:a(y=>{let T=y.createRadialGradient(128,128,20,128,128,124);T.addColorStop(0,"#fff"),T.addColorStop(.8,"rgba(255,255,255,.85)"),T.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=T,y.fillRect(0,0,256,256)})};function l(y,T){let C=s[y]=s[y]||[],N=C.find(I=>!I.visible);if(!N){let I=new Dn(1,1);I.rotateX(-Math.PI/2),(y==="lane"||y==="cone")&&(I.rotateY(Math.PI),I.translate(0,0,.5)),N=new ze(I,new Lt({map:o[y],transparent:!0,depthWrite:!1})),N.renderOrder=1,e.add(N),C.push(N)}return N.visible=!0,N.material.color.set(T),N.material.opacity=.9,N.rotation.y=0,N}let c=new An(.9,4.2,6),u={};c.translate(0,2.1,0);function f(y,T,C,N,I,O){let k=l("ring",I);k.position.set(y,.08,T),r.push({m:k,x:y,z:T,r:C,t:N,T:N,fire:O})}function h(){for(let y of r)y.m.visible=!1,y.spike&&e.remove(y.spike);r.length=0;for(let y in s)for(let T of s[y])T.visible=!1}let d=()=>i.leader(),p=(y,T,C)=>Math.hypot(y.x-T,y.z-C),_=y=>{y.material.opacity=.55+.45*Math.sin(performance.now()/70)},m=y=>[2,1.5,1.1][i.diff()]*(y.angry?.8:1),x=["#e8d2a8","#ffffff","#c9a878"],b=(y,T,C,N)=>{let I=T-y.arena.x,O=C-y.arena.z,k=Math.hypot(I,O),G=y.arena.r-N;return k>G?{x:y.arena.x+I/k*G,z:y.arena.z+O/k*G}:{x:T,z:C}},S={*stomp(y){let T=d(),C=T.x,N=T.z,I=m(y),O=!1;f(C,N,4.8,I,"#ff3a2a",()=>{O=!0}),n.warn(),n.roar(1,.09),Ot(y.d,"Jump",.1,!0),yield*Kn(I),n.stomp(),i.shake(.5),t.burst(C,.3,N,{n:28,colors:x,speed:9,up:3,time:.7,size:1.3,ring:2}),p(d(),C,N)<4.8&&i.hurt(y.k.atk),Ot(y.d,"Idle",.2)},*spin(y){let T=Math.max(8,y.k.len*.5),C=m(y);f(y.x,y.z,T,C,"#ffa01a"),n.warn(),n.roar(.9,.08),yield*Kn(C),n.whoosh(),n.thud(),i.shake(.45),t.burst(y.x,.4,y.z,{n:36,colors:["#e8d2a8","#ffffff","#ffb46a"],speed:14,up:2,time:.7,size:1.4,ring:4});let N=d();if(p(N,y.x,y.z)<T){i.hurt(y.k.atk*.8);let I=Math.atan2(N.x-y.x,N.z-y.z);N.x+=Math.sin(I)*3,N.z+=Math.cos(I)*3}yield*Kn(.7,I=>{y.rot+=I*9})},*charge(y){let T=y.k.len*.42,C=m(y)*1.1,N=l("lane","#ff3a2a"),I=y.rot;n.warn(),n.roar(.8,.1),Ot(y.d,"Attack",.1),yield*Kn(C,($,V)=>{let Z=d();V>C*.35&&(I=Math.atan2(Z.x-y.x,Z.z-y.z)),y.rot=I,N.position.set(y.x,.07,y.z),N.rotation.y=I,N.scale.set(T,1,34),_(N),Math.random()<.4&&t.burst(y.x-Math.sin(I)*3,.3,y.z-Math.cos(I)*3,{n:1,colors:x,speed:3,up:2,time:.5,size:1.4,puff:!0})}),N.visible=!1,Ot(y.d,"Run",.08),y.d.mixer.timeScale=2;let O=!1,k=0,G=!1;for(n.whoosh();!G;){let $=yield,V=30*$;y.x+=Math.sin(I)*V,y.z+=Math.cos(I)*V,k+=V,t.burst(y.x,.3,y.z,{n:2,colors:x,speed:4,up:2,time:.6,size:1.6,puff:!0});let Z=d();!O&&p(Z,y.x,y.z)<T*.55+Z.r&&(O=!0,i.hurt(y.k.atk*1.2),Z.x+=Math.cos(I)*3.5,Z.z-=Math.sin(I)*3.5),G=k>36||Math.hypot(y.x+Math.sin(I)-y.arena.x,y.z+Math.cos(I)-y.arena.z)>y.arena.r-3}let H=b(y,y.x,y.z,3);y.x=H.x,y.z=H.z,y.d.mixer.timeScale=1,n.stomp(),n.dizzy(),i.shake(.6),t.burst(y.x,2,y.z,{n:30,colors:x,speed:8,up:6,time:.8,size:1.4}),Ot(y.d,"Idle",.1),y.weak=!0,y.stars.visible=!0,i.pop(y.x,y.z,"Dizzy! Go, go, go!","#ffe24a"),yield*Kn(3,$=>{y.stars.material.rotation+=$*5,y.rot+=Math.sin(performance.now()/200)*$}),y.weak=!1,y.stars.visible=!1},*bolts(y){n.warn(),n.roar(.8,.08),Ot(y.d,"Jump",.1,!0);let T=m(y)*.9;for(let C=0;C<6;C++){let N=d(),I=b(y,N.x+(C?(Math.random()-.5)*7:0),N.z+(C?(Math.random()-.5)*7:0),1),O=3.1;f(I.x,I.z,O,T,"#ffe21a",()=>{M(I.x,I.z),p(d(),I.x,I.z)<O&&i.hurt(y.k.atk*.6)}),yield*Kn(.42)}yield*Kn(T)},*spikes(y){n.warn(),n.roar(.9,.08),Ot(y.d,"Attack",.1,!0);let T=m(y),C=y.k.name==="Inferno"?"#ff6a1a":"#5ad13a";for(let N=0;N<9;N++){let I=d(),O=Math.random()*6.283,k=N%3?2+Math.random()*8:0,G=b(y,I.x+Math.cos(O)*k,I.z+Math.sin(O)*k,1),H=2.3;f(G.x,G.z,H,T,"#ff3a2a",$=>{u[C]=u[C]||new pt({color:C,emissive:C,emissiveIntensity:.25,flatShading:!0});let V=new ze(c,u[C]);V.position.set(G.x,0,G.z),V.scale.y=.01,e.add(V),r.push({m:V,spike:V,t:.9,T:.9}),n.thud(),t.burst(G.x,.5,G.z,{n:8,colors:[C,"#fff"],speed:5,up:4,time:.5,size:1}),p(d(),G.x,G.z)<H&&i.hurt(y.k.atk*.6)}),yield*Kn(.16)}yield*Kn(T)},*puddles(y){n.warn(),Ot(y.d,"Attack",.1,!0);let T=m(y);for(let C=0;C<5;C++){let N=d(),I=C*1.26,O=C?5:0,k=b(y,N.x+Math.cos(I)*O,N.z+Math.sin(I)*O,2),G=3;f(k.x,k.z,G,T,"#7aff3a",()=>{let H=l("pool","#6ae03a");H.position.set(k.x,.06,k.z),H.scale.set(G*2,1,G*2),r.push({m:H,x:k.x,z:k.z,r:G,t:6,T:6,pool:y.k.atk*.22,tick:0}),t.burst(k.x,.4,k.z,{n:10,colors:["#8aff4a","#d8ffb0"],speed:4,up:5,time:.6,size:.9}),n.pick()}),yield*Kn(.2)}yield*Kn(T)},*fire(y){let T=m(y),C=17,N=l("cone","#ff6a1a"),I=y.rot;n.warn(),n.roar(1,.12),Ot(y.d,"Attack",.1,!0),yield*Kn(T,(G,H)=>{let $=d();H>T*.3&&(I=Math.atan2($.x-y.x,$.z-y.z)),y.rot=I,N.position.set(y.x,.07,y.z),N.rotation.y=I,N.scale.set(C*1.05,1,C*1.05),_(N)});let O=0,k=Math.sign(Math.sin(Math.atan2(d().x-y.x,d().z-y.z)-I))||1;n.fire(),i.shake(.3),yield*Kn(1.7,G=>{I+=k*G*.35,y.rot=I,N.rotation.y=I,N.material.opacity=.35;for(let V=0;V<4;V++){let Z=I+(Math.random()-.5)*.9,le=3+Math.random()*(C-4);t.burst(y.x+Math.sin(Z)*le,.4+Math.random(),y.z+Math.cos(Z)*le,{n:1,colors:["#ff5a1a","#ffb02a","#ffe66a"],speed:1,up:3,time:.5,size:2.4,g:-2})}O-=G;let H=d(),$=Math.atan2(H.x-y.x,H.z-y.z)-I;O<=0&&p(H,y.x,y.z)<C&&Math.abs(Math.atan2(Math.sin($),Math.cos($)))<.5&&(O=.45,i.hurt(y.k.atk*.4))}),N.visible=!1}},v=new Lt({color:"#fff6a0",transparent:!0,opacity:.9}),R=new Ct(.16,.3,14,5);function M(y,T){let C=new ze(R,v);C.position.set(y,7,T),C.rotation.z=.12,e.add(C),r.push({m:C,spike:C,still:!0,t:.16,T:.16}),n.zap(),i.shake(.2),t.burst(y,.4,T,{n:16,colors:["#ffe24a","#fff","#8ad4ff"],speed:8,up:5,time:.5,size:1.2})}function g(y){for(let T=r.length-1;T>=0;T--){let C=r[T];if(!C)continue;C.t-=y;let N=1-Math.max(0,C.t)/C.T;if(C.spike){C.still||(C.m.scale.y=Math.max(.01,Math.min(1,N*9)*Math.min(1,C.t*5))),C.t<=0&&(e.remove(C.spike),r.splice(T,1));continue}if(C.pool){C.m.material.opacity=Math.min(.75,C.t),C.tick-=y,C.tick<=0&&p(d(),C.x,C.z)<C.r*.85&&(C.tick=.5,i.hurt(C.pool)),C.t<=0&&(C.m.visible=!1,r.splice(T,1));continue}C.m.scale.setScalar(C.r*2.14*(.6+.4*Math.min(1,N*3))),C.m.scale.y=1,C.m.material.opacity=.5+.5*Math.sin(N*N*40),C.t<=0&&(C.m.visible=!1,r.splice(T,1),C.fire&&C.fire(C))}}function w(y,T,C){let N=d(),I=y.d;if(!C){y.run&&(y.run=null,y.weak=!1,y.stars.visible=!1,h()),y.pt=1.5,y.d.mixer.timeScale=1,Ot(I,"Idle");let O=y.sx-y.x,k=y.sz-y.z,G=Math.hypot(O,k);G>.5&&(y.x+=O/G*6*T,y.z+=k/G*6*T),y.hp=Math.min(y.maxHp,y.hp+T*y.maxHp*.05),y.hp>y.maxHp*.55&&(y.angry=!1);return}if(!y.angry&&y.hp<y.maxHp*.5&&(y.angry=!0,n.roar(1,.15),i.shake(.5),i.pop(y.x,y.z,"Grrr! He is cross now!","#ff9a6a"),t.burst(y.x,I.height*.8,y.z,{n:30,colors:["#ff4a2a","#ffb02a"],speed:6,up:6,time:1,size:1.4})),y.run)y.run.next(T).done&&(y.run=null,y.pt=[2.6,1.9,1.3][i.diff()]*(y.angry?.75:1),Ot(I,"Idle",.2));else{let O=Math.atan2(N.x-y.x,N.z-y.z)-y.rot;O=Math.atan2(Math.sin(O),Math.cos(O)),y.rot+=O*Math.min(1,T*2.5);let k=y.sx-y.x,G=y.sz-y.z,H=Math.hypot(k,G);if(H>1?(y.x+=k/H*3*T,y.z+=G/H*3*T,Ot(I,"Walk")):Ot(I,"Idle"),y.pt-=T,y.pt<=0){let $=y.k.moves[y.n++%y.k.moves.length];y.run=S[$](y),y.run.next(0)}}}return{update:w,updateHazards:g,clear:h,moves:S}}var G0="raptor-ridge-save",V0=["zippy","tooter","bumper","spike","stretch","melody","blaze","frosty"];var zn={v:1,sound:!0,view:0,last:null,players:{}},kn=new URLSearchParams(location.search).has("test");try{let i=JSON.parse(localStorage.getItem(G0));i&&i.players&&!kn&&(zn=Object.assign(zn,i))}catch{}function ah(){if(kn)return!0;try{return localStorage.setItem(G0,JSON.stringify(zn)),!0}catch{return!1}}var P1=i=>i&&typeof i=="object"&&i.upg&&Array.isArray(i.friends),gt={db:zn,put:ah,games:i=>(zn.players[i]||[]).slice().sort((e,t)=>t.at-e.at),find:(i,e)=>(zn.players[i]||[]).find(t=>t.id===e),add(i,e){let t=zn.players[i]=zn.players[i]||[];if(t.length>=6)return null;let n={id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),at:Date.now(),S:e};return t.push(n),ah(),n},write(i,e,t){let n=gt.find(i,e);return n?(n.S=t,n.at=Date.now(),zn.last={p:i,id:e},ah()):!1},copy(i,e){let t=gt.find(i,e);return t&&gt.add(i,JSON.parse(JSON.stringify(t.S)))},remove(i,e){zn.players[i]=(zn.players[i]||[]).filter(t=>t.id!==e),zn.last&&zn.last.id===e&&(zn.last=null),ah()},file(i,e){let t=gt.find(i,e);if(!t)return;let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify({game:"raptor-ridge",v:1,S:t.S})],{type:"application/json"})),n.download=`raptor-ridge-${i}.json`,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)},async open(i,e){try{let t=JSON.parse(await e.text());return t.game!=="raptor-ridge"||!P1(t.S)?null:gt.add(i,t.S)}catch{return null}}};var Te=i=>document.getElementById(i),Nt=(i,e)=>({x:i,z:e}),Kt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Mi=On.clamp,$s=On.lerp,Zs=_l(99),fn=i=>i>=1e6?(i/1e6).toFixed(2)+"m":i>=1e4?(i/1e3).toFixed(i>=1e5?0:1)+"k":String(Math.floor(i)),W0={"\u{1F356}":"food","\u{1F536}":"amber","\u{1F48E}":"crystals","\u2764\uFE0F":"health","\u{1F4A5}":"power","\u{1F9FA}":"cargo","\u{1F996}":"pack","\u{1F331}":"grow","\u2699\uFE0F":"settings","\u{1F916}":"bot","\u{1F95A}":"egg1","\u{1F9B7}":"power","\u{1F5FA}\uFE0F":"map","\u{1F4D6}":"missions","\u{1F3C6}":"trophy","\u2B50":"star","\u{1F451}":"crown","\u{1F389}":"hat","\u{1F3A8}":"paint","\u26FA":"camp","\u{1FABA}":"nests","\u{1F4A8}":"wings"},Mp=i=>{for(let e in W0)i=i.split(e).join(`<img class="ui" src="ui/${W0[e]}.webp" alt="">`);return i},Gr=(i,e="face")=>`<img class="${e}" src="ui/face/${i}.webp" alt="">`,Sh=i=>({diff:i,food:0,amber:0,crystals:0,upg:{bite:0,health:0,speed:0,cargo:0},form:0,friends:["zippy"],out:["zippy"],mis:it.map(()=>({i:0,p:0,ready:!1})),gates:0,beaten:[],seen:[0],cargo:0,hp:100,farm:10,build:{nests:0,farm:0,bot:0,look:0},train:{},hats:[],colours:[],wear:{},x:0,z:6,time:20,won:!1}),F=Sh(1),hh=null;function bp(i){let e=Sh(Mi(i.diff|0,0,2)),t=(s,r)=>Number.isFinite(+s)?+s:r;for(let s of["food","amber","crystals","cargo","hp","farm","x","z","time"])e[s]=Math.max(["x","z"].includes(s)?-1e4:0,t(i[s],e[s]));for(let s in e.upg)e.upg[s]=Mi(t(i.upg&&i.upg[s],0)|0,0,60);for(let s in e.build)e.build[s]=Mi(t(i.build&&i.build[s],0)|0,0,Hs[s].cost.length);let n=(s,r)=>[...new Set(Array.isArray(s)?s:[])].filter(r);e.friends=n(i.friends,s=>$n[s]),e.friends.length||(e.friends=["zippy"]),e.out=n(i.out,s=>e.friends.includes(s)),e.gates=Mi(t(i.gates,0)|0,0,it.length-1),e.beaten=n(i.beaten,s=>cs[s]),e.seen=n(i.seen,s=>it[s]),e.hats=n(i.hats,s=>Ha[s]),e.colours=n(i.colours,s=>Dr[s]),e.won=!!i.won;for(let s of e.friends)e.train[s]=Mi(t(i.train&&i.train[s],0)|0,0,Nr.length);for(let s of["leader",...e.friends]){let r=(i.wear||{})[s]||{};e.wear[s]={hat:Ha[r.hat]?r.hat:null,colour:Dr[r.colour]?r.colour:"none",name:ka.includes(r.name)?r.name:null}}for(e.mis=it.map((s,r)=>{let a=(i.mis||[])[r]||{};return{i:Mi(t(a.i,0)|0,0,zs[r].length),p:Math.max(0,t(a.p,0)),ready:!!a.ready}});tn[e.form+1]&&Sp(e)>=tn[e.form+1].at;)e.form++;return e}var Sp=i=>1+i.upg.bite+i.upg.health+i.upg.speed+i.upg.cargo;function nn(){hh&&gt.write(hh.p,hh.id,F)}var Ms=i=>F.wear[i]=F.wear[i]||{hat:null,colour:"none",name:null},gh=i=>Ms(i).name||$n[i].name,Ae={level:()=>Sp(F),base:()=>10*Math.pow(1.22,F.upg.bite)*tn[F.form].atk,atk:()=>Math.round(Ae.base()),maxHp:()=>Math.round(100*Math.pow(1.2,F.upg.health)*tn[F.form].hp),speed:()=>7.4+F.upg.speed*.38,cargoCap:()=>Math.round(20*Math.pow(1.29,F.upg.cargo)),palAtk:i=>Ae.base()*$n[i].atk*(1+(F.train[i]||0)*.15),packAtk:()=>F.out.reduce((i,e)=>i+Ae.palAtk(e),0),power:()=>Math.round(Ae.base()*4+Ae.maxHp()*.5+Ae.packAtk()*3),cost:i=>Math.round(i.base*Math.pow(i.grow,F.upg[i.id])),slots:()=>3+F.build.nests,foodScale:()=>[1,4,18,70][F.gates]},Qs=Te("view"),ax=Trouble.crashes,Ks;try{Ks=new Gu({canvas:Qs,antialias:!ax,powerPreference:"high-performance",preserveDrawingBuffer:kn})}catch(i){throw Trouble.tell("This device can\u2019t draw the game\u2019s 3D pictures. On an iPad, look for an update in Settings, General, Software Update.",i.message),i}Qs.addEventListener("webglcontextlost",()=>{Wr&&nn(),setTimeout(()=>{Ks.getContext().isContextLost()&&Trouble.tell("The device ran short of memory. Your game is saved.","drawing stopped")},4e3)});Qs.addEventListener("webglcontextrestored",()=>Trouble.clear());var kr=Math.min(window.devicePixelRatio||1,[2,1.5,1][ax]);try{kr=Math.min(kr,+localStorage.getItem("raptor-ridge-sharp")||9)}catch{}var xt=new wo;xt.background=new xe("#9ad0ee");xt.fog=new So("#9ad0ee",62,118);var xs=new rn(38,1,1,170),Ss=k0(xt),ht=p0(xt);function wp(){let i=window.innerWidth,e=window.innerHeight;Ks.setPixelRatio(kr),Ks.setSize(i,e,!1),xs.aspect=i/e,xs.updateProjectionMatrix()}window.addEventListener("resize",wp);wp();var Oe=d0(()=>!gt.db.sound||kn);window.addEventListener("pointerdown",()=>Oe.wake(),{passive:!0});document.addEventListener("click",i=>{i.target.closest("button")&&Oe.tap()});var Hi=["#ffe24a","#fff6b0","#ffb62a"],Wi=["#ff5a7a","#ffb62a","#ffe24a","#6fe36a","#5ac8ff","#b88aff"],Tp=["#ffffff","#fff6b0"],Hn=0,ws=0,bi=!0,Wr=!1,ms=new D,Va=new D,Mn=[],oi=[],_s=[],vn=[],Za=[],Rl=[],El=[],Hr=[],Vt={},fh=[],gs=[],L,Gi,ox,Br=null,Xs,Cl=null,Vi={nest:Nt(0,0),farm:Nt(11,-6),nests:[Nt(-7,8.5),Nt(7,9)]},qs=()=>[Vi.nest,...Mn.filter(i=>i&&i.a.i&&i.camp).map(i=>i.a.camp)],zr=(i,e)=>i.reduce((t,n)=>!t||Kt(n,e)<Kt(t,e)?n:t,null),X0=new si().load("ground/straw.webp",i=>{i.colorSpace=yt,i.wrapS=i.wrapT=ni,i.repeat.set(3,1)});function xh(i,e=2.6,t="#ffffff"){let n=new vt,s=new ze(new ii(1,.4,7,16),new pt({color:"#fff4dc",map:X0}));s.rotation.x=Math.PI/2,s.position.y=.3,s.scale.set(1,1,.8);let r=new ze(new Xn(1,14),new pt({color:"#a98a5c",map:X0}));return r.rotation.x=-Math.PI/2,r.position.y=.18,n.add(s,r),t&&n.add(Fr(e,t)),n.position.set(i.x,0,i.z),xt.add(n),n}var wl={};function _h(i=1){let e=new gi((wl[i]=wl[i]||P0(`ui/egg${i}.webp`)).clone());if(e.material.map=wl[i].map,!e.material.map){let t=setInterval(()=>{wl[i].map&&(e.material.map=wl[i].map,e.material.needsUpdate=!0,clearInterval(t))},100)}return e.scale.set(1.9,1.9,1),e.position.y=1,e}function lx(i="#fff6b0"){let e=new ze(new Ct(.9,1.3,14,14,1,!0),new Lt({color:i,transparent:!0,opacity:.28,depthWrite:!1,side:$t,blending:Cr}));return e.position.y=7,e}var Ep;function Ya(){if(Ya.g)return Ya.g;Ep=new pt({vertexColors:!0});let i=(f,h)=>{let d=new xe(h),p=f.attributes.position.count,_=new Float32Array(p*3);for(let m=0;m<p;m++)_[m*3]=d.r,_[m*3+1]=d.g,_[m*3+2]=d.b;return f.setAttribute("color",new tt(_,3)),f.toNonIndexed()},e=i(new kt(.34,8,6),"#ff7d96"),t=i(new Ct(.07,.07,.5,6),"#fff8ea"),n=i(new kt(.12,6,5),"#fff8ea");e.scale(1.25,.8,1),t.rotateZ(Math.PI/2),t.translate(.52,0,0),n.translate(.78,0,0);let s=[e,t,n],r=0;s.forEach(f=>r+=f.attributes.position.count);let a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r*3),c=0;for(let f of s)a.set(f.attributes.position.array,c),o.set(f.attributes.normal.array,c),l.set(f.attributes.color.array,c),c+=f.attributes.position.count*3;let u=Ya.g=new wt;return u.setAttribute("position",new tt(a,3)),u.setAttribute("normal",new tt(o,3)),u.setAttribute("color",new tt(l,3)),u}function N1(i){let e=new vt,t=new pt({color:"#9a6a3a"}),n=new ze(new Xn(3,20),new pt({color:"#8a6238"}));n.rotation.x=-Math.PI/2,n.position.y=.05,e.add(n);for(let r=0;r<12;r++){if(r===3)continue;let a=r/12*6.283,o=new ze(new Ct(.14,.16,1.3,6),t);if(o.position.set(Math.cos(a)*3.2,.65,Math.sin(a)*3.2),e.add(o),r===2)continue;let l=(r+.5)/12*6.283,c=new ze(new en(1.75,.16,.1),t);c.position.set(Math.cos(l)*3.1,.8,Math.sin(l)*3.1),c.rotation.y=-l+Math.PI/2,e.add(c)}let s=new vt;Ya();for(let r=0;r<26;r++){let a=new ze(Ya.g,Ep),o=Math.floor(r/11);a.position.set((Zs()-.5)*(3.2-o),.3+o*.5,(Zs()-.5)*(3.2-o)),a.rotation.y=Zs()*6,a.scale.setScalar(1.2),s.add(a)}return e.add(s,Fr(3.4,"#ffe0e0")),e.position.set(i.x,0,i.z),xt.add(e),{g:e,pile:s}}function D1(i="#cfd6dc"){let e=new vt,t=new pt({color:i}),n=new pt({color:"#39424a"}),s=(a,o,l,c,u)=>{let f=new ze(a,o);return f.position.set(l,c,u),e.add(f),f};s(new kt(.55,12,10),t,0,.75,0).scale.set(1,.9,1.15),s(new kt(.2,10,8),new Lt({color:"#4fe0ff"}),0,.85,.52);for(let a of[-1,1])s(new Ct(.28,.28,.16,10),n,a*.5,.28,0).rotation.z=Math.PI/2;s(new Ct(.03,.03,.5,5),n,0,1.45,0),s(new kt(.1,8,6),new Lt({color:"#ffd24a"}),0,1.72,0);let r=s(new Ct(.5,.36,.4,10,1,!0),new pt({color:"#c89a5a",side:$t}),0,1.1,-.45);return e.add(vl(.7)),xt.add(e),{g:e,body:t,x:4,z:3,load:0,n:0,bk:r}}function U1(i){let e=new vt,t=new vt,n=new pt({color:"#5f7488",emissive:"#1a2a38"}),s=new pt({color:"#2f3842"}),r=new Lt({color:"#ff5a3a"}),a=new pt({color:"#ffc62a"}),o=(d,p,_,m,x,b=t)=>{let S=new ze(d,p);return S.position.set(_,m,x),S.renderOrder=2,b.add(S),S};o(new en(1.5,1.4,1),n,0,1.9,0),o(new en(1.52,.25,1.02),a,0,1.45,0);let l=o(new kt(.55,12,10),n,0,3,0);o(new en(.75,.2,.2),r,0,3.05,.45),o(new An(.08,.5,6),a,0,3.75,0);let c=[];for(let d of[-1,1]){let p=new vt;p.position.set(d*.95,2.4,0),o(new en(.32,1.2,.32),s,0,-.5,0,p),o(new kt(.28,8,6),a,0,-1.15,0,p),t.add(p);let _=new vt;_.position.set(d*.42,1.2,0),o(new en(.4,1.1,.45),s,0,-.55,0,_),o(new en(.5,.22,.8),n,0,-1.08,.12,_),t.add(_),c.push([p,-d],[_,d])}let u=i/3.2;t.scale.setScalar(u),e.add(t);let f={root:e,body:t,actions:{},cur:"Idle",baseScale:u,height:3.9*u,length:i,meshes:[],hit:0,robot:!0},h=Math.random()*9;return f.mixer={timeScale:1,update(d){h+=d*(f.cur==="Idle"?1:7);let p=f.cur==="Idle"?.06:.6;for(let[_,m]of c)_.rotation.x=Math.sin(h)*p*m;f.hit=Math.max(0,f.hit-d*3),c[0][0].rotation.x-=Math.sin(f.hit*3.1)*1.8,l.rotation.y=Math.sin(h*.3)*.5}},f}var ps=(i,e,t,n)=>{i.robot?e==="Attack"?i.hit=1:i.cur=e:Ot(i,e,t,n)};function cx(i){let e=new pt({color:["#ffcf3a","#6ac8ff","#a8e84a","#ff8a3a"][i],emissive:["#7a5200","#1a4a6a","#3a5a10","#6a2400"][i]}),t=new vt,n=(s,r,a=0)=>{let o=new ze(s,e);o.position.set(a,r,0),t.add(o)};n(new Ct(.7,.8,.3,10),.15),n(new Ct(.16,.22,.7,8),.65),n(new Ct(.75,.3,.9,12),1.45),n(new ii(.32,.08,6,10),1.5,.78),n(new ii(.32,.08,6,10),1.5,-.78),t.add(us(2.2,"#ffd24a")),t.position.set(-4.5+i*3,0,-8.5),xt.add(t),gs.push({g:t,spin:!0})}var Js={};for(let[i,e]of[["g","#47d147"],["y","#ffd21f"],["r","#ff4a3a"]])Js[i]=I0(e);var F1=Ml("\u{1F4AB}");function q0(i,e,t,n,s,r){let a=e.model==="robot"?U1(e.len):ih(e.model,e.len,{skin:i,glow:r?.6:.4}),o={kind:i,k:e,d:a,x:t,z:n,sx:t,sz:n,area:s,rot:Zs()*6.28,r:e.len*.28,state:"idle",t:Zs()*3,hitT:0,aggro:!1,wander:null,alive:!0,pulse:0,boss:!!r,speed:e.speed||0};o.hp=o.maxHp=e.hp*Zn[F.diff].hp,a.root.add(vl(e.len*(e.model==="robot"?.45:.34))),o.sign=new gi(Js.g),o.sign.scale.set(.75,.75,1),o.sign.position.y=a.height+.7,o.stars=new gi(F1.clone());let l=1.2+e.len*.1;return o.stars.scale.set(l,l,1),o.stars.position.y=a.height+.9,o.stars.visible=!1,a.root.add(o.sign,o.stars),a.root.position.set(t,0,n),a.root.rotation.y=o.rot,a.root.visible=!1,xt.add(a.root),oi.push(o),o}var ux=i=>{let e=Dr[Ms(i).colour]||Dr.none;return{tint:e[1],glow:e[2]}},hx=()=>1+Math.min(16,Ae.level()-tn[F.form].at)*.025;function Ap(){let i=L.d,e=tn[F.form],t=ux("leader"),n=ih("Velociraptor",e.len,{xray:"#dff3ff",skin:e.skin,tint:t.tint,glow:.75+F.form*.2,own:!0,parts:e.parts,hat:Ms("leader").hat,hatSize:1.35});e.wide&&(n.body.scale.x*=e.wide),n.root.add(vl(e.len*.3)),L.halo=us(e.len*.62,t.glow&&t.glow!=="rainbow"?t.glow:e.glow),n.root.add(L.halo),i&&(n.root.position.copy(i.root.position),n.root.rotation.y=i.root.rotation.y,n.root.scale.copy(i.root.scale),xt.remove(i.root)),xt.add(n.root),L.d=n,L.r=e.len*.2,L.size=L.size||hx()}function Rp(i,e=1){let t=$n[i],n=ux(i),s=ih(t.model,t.len*e,{xray:t.x,skin:i,tint:n.tint,glow:.7,hat:Ms(i).hat,hatSize:1.3}),r=us(t.len*.6,n.glow&&n.glow!=="rainbow"?n.glow:t.x);return s.root.add(vl(t.len*.3),r),xt.add(s.root),s.halo=r,s}function fx(i,e){let t={key:i,k:$n[i],d:Rp(i),x:e.x,z:e.z,rot:0,hitT:Zs(),hop:0};return t.d.root.position.set(t.x,0,t.z),vn.push(t),t}var Y0=[Nt(-13,3),Nt(13,5),Nt(-11,-7),Nt(3,14),Nt(-3,15),Nt(16,-1)];function wh(){F.out=F.out.slice(0,Ae.slots());for(let i=vn.length-1;i>=0;i--)F.out.includes(vn[i].key)||(xt.remove(vn[i].d.root),vn.splice(i,1));for(let i of F.out)vn.some(e=>e.key===i)||fx(i,Nt(L.x+1.5+vn.length,L.z+2));for(let i of fh)xt.remove(i.d.root);fh.length=0,F.friends.filter(i=>!F.out.includes(i)).forEach((i,e)=>{let t=Y0[e%Y0.length],n=Rp(i);n.root.position.set(t.x,0,t.z),n.root.rotation.y=Math.atan2(-t.x,4-t.z),fh.push({key:i,d:n,x:t.x,z:t.z})})}function $0(i){if(i==="leader")return Ap();let e=vn.find(t=>t.key===i);e?(xt.remove(e.d.root),e.d=Rp(i),e.d.root.position.set(e.x,0,e.z)):wh()}var yh=H0({scene:xt,fx:ht,sfx:Oe,leader:()=>L,hurt:i=>yx(i),shake:i=>Hn=Math.max(Hn,i),pop:Th,diff:()=>F.diff});function Vr(i){if(Mn[i])return Mn[i].done;let e=it[i],t=Mn[i]={a:e,ready:!1,blockers:[]};Object.assign(t,O0(e,xt)),t.gate&&F.gates>i&&(t.gate.open=!0,t.gate.set(1)),i&&(t.camp=B0(e,xt),t.blockers.push(...t.camp.blockers),t.campNest=t.camp.egg,xh(t.camp.egg,2.4,"#fff0b8"));let n=[...new Set(e.rivals.map(s=>s[0])),e.boss].filter(s=>s!=="robot");return kn?(Z0(i),t.done=Promise.resolve()):t.done=Vs(n).then(()=>Z0(i))}function Z0(i){let e=Mn[i],t=e.a,n=[];for(let[a,o,l,c]of t.rivals){let u=ml[a],f=u.small?3.5:7+u.len*.35,h=0,d=0;for(;h<o&&d++<400;){let p=Zt.minX+6+Zs()*(Zt.maxX-Zt.minX-12),_=t.z0+(l+Zs()*(c-l))*(t.z1-t.z0);_<t.z1+6||Math.hypot(p-t.camp.x,_-t.camp.z)<(i?17:23)||Math.hypot(p-t.arena.x,_-t.arena.z)<t.arena.r+5||e.blockers.some(m=>Math.hypot(m.x-p,m.z-_)<m.r+u.len*.4)||n.some(m=>Math.hypot(m.x-p,m.z-_)<f)||(n.push(q0(a,u,p,_,i)),h++)}}let s=n.find(a=>a.kind===t.gold);if(s){s.gold=!0;let a=new pt({color:"#ffcf3a",emissive:"#6a4a00"});s.d.meshes.forEach(o=>o.material=a)}let r=e.boss=q0(t.boss,cs[t.boss],t.arena.x,t.arena.z-3,i,!0);Object.assign(r,{arena:t.arena,n:0,pt:2,rot:0,met:!1}),F.beaten.includes(t.boss)&&(r.alive=!1,r.state="gone",r.sleep=!0),t.eggs.forEach(a=>{if(F.friends.includes(a.pal))return;let o=new vt,l=_h(a.kind);o.add(l,lx(),Fr(1.6,"#fff6b0")),o.position.set(a.x,0,a.z),xt.add(o),Za.push({g:o,e:l,kind:a.kind,x:a.x,z:a.z,pal:a.pal,area:i,taken:!1})}),t.boosts.forEach(([a,o])=>px(a,o)),e.ready=!0}var K0={},dx=i=>K0[i]=K0[i]||Ml(ks[i].icon);function px(i,e,t){let n=Object.keys(ks)[Math.floor(Math.random()*8)],s=new gi(dx(n));s.scale.set(1.8,1.8,1);let r=Fr(1.3,"#ffe24a"),a=us(1.9,"#ffe24a");r.add(a),a.rotation.x=0,a.position.set(0,0,.02),s.position.set(i,1.4,e),r.position.set(i,.04,e),xt.add(s,r),Rl.push({k:n,sp:s,ring:r,x:i,z:e,cool:0,temp:t?25:0})}function mx(i){let e=Mn[i];!e||!e.gate||e.gate.open||(e.gate.open=!0,e.gate.t=.001,Oe.gate(),ht.burst(0,3,e.a.z1,{n:60,colors:Wi,speed:8,up:9,time:1.6,size:1.5,ring:4}))}var J0=new Xe,j0=new Xe;function mp(i){let e=[L,...vn],t=[["#7ecb4a","#b8e06a"],["#e0c060","#c8a040"],["#5ac85a","#a8f08a"],["#c87a4a","#8a5a4a"]][L.area];for(let n of Mn)if(!(!n||!n.group.visible))for(let s of n.plants)for(let r=0;r<s.spots.length;r++){let a=s.spots[r];if(s.t[r]<=0){if(!L.moving||Math.abs(a.x-L.x)>12||Math.abs(a.z-L.z)>12||!e.some(l=>Math.abs(l.x-a.x)<1.3&&Math.abs(l.z-a.z)<1.3))continue;s.t[r]=.7,s.base[r]||(s.base[r]=new Xe,s.mesh.getMatrixAt(r,s.base[r])),performance.now()-(mp.at||0)>350&&(mp.at=performance.now(),Oe.rustle()),ht.burst(a.x,.8,a.z,{n:3,colors:t,speed:2.5,up:3,time:.6,size:.5,g:7,puff:!0})}s.t[r]-=i;let o=Math.max(0,s.t[r]);j0.makeRotationZ(Math.sin(o*34)*.3*o/.7),J0.multiplyMatrices(s.base[r],j0),s.mesh.setMatrixAt(r,J0),s.mesh.instanceMatrix.needsUpdate=!0}}var gx=[];function O1(){["#ffd24a","#ff8ac8","#8ad8ff","#ffffff"].forEach(i=>{let e=document.createElement("canvas");e.width=e.height=32;let t=e.getContext("2d");t.fillStyle=i;for(let r of[-1,1])t.beginPath(),t.ellipse(16+r*7,12,7,9,r*.5,0,7),t.fill(),t.beginPath(),t.ellipse(16+r*5,23,5,5,0,0,7),t.fill();t.fillStyle="#3a2a1a",t.fillRect(15,6,2,22);let n=new En(e);n.colorSpace=yt;let s=new Ci({map:n,transparent:!0,depthWrite:!1});for(let r=0;r<3;r++){let a=new gi(s);xt.add(a),gx.push({sp:a,cx:1e6,cz:0,a:Math.random()*6.28,r:1+Math.random()*2.5,v:.6+Math.random()*.8,ph:Math.random()*6.28})}})}function B1(i,e){let t=Ss.night<.5&&L.area!==3;for(let n of gx)if(n.sp.visible=t,!!t){if(Math.abs(n.cx-L.x)>26||Math.abs(n.cz-L.z)>30){let s=Math.random()*6.28,r=8+Math.random()*14;n.cx=L.x+Math.cos(s)*r,n.cz=L.z+Math.sin(s)*r}n.a+=i*n.v,n.cx+=Math.sin(e/3e3+n.ph)*i*.6,n.sp.position.set(n.cx+Math.cos(n.a)*n.r,1.3+Math.sin(e/350+n.ph)*.5,n.cz+Math.sin(n.a*1.3)*n.r),n.sp.scale.set(.15+.5*Math.abs(Math.sin(e/55+n.ph)),.6,1)}}function Th(i,e,t,n="#fff"){let s=mh(i,3,e);if(!s.on||kn)return;let r=document.createElement("div");r.className="pop",r.textContent=t,r.style.cssText=`left:${Mi(s.x,90,window.innerWidth-90)}px;top:${s.y}px;color:${n}`,document.body.appendChild(r),setTimeout(()=>r.remove(),1100)}var Gt={on:!1,id:null,sx:0,sy:0,x:0,y:0},Ln={},hn={ids:new Set,e:1,on:!1},Eh=()=>{Gt.on=!1,Gt.x=Gt.y=0,hn.ids.clear()};Qs.addEventListener("pointerdown",i=>{if(Gt.on){i.pointerId!==Gt.id&&hn.ids.add(i.pointerId);return}Gt.on=!0,Gt.id=i.pointerId,Gt.sx=i.clientX,Gt.sy=i.clientY,Gt.x=Gt.y=0;try{Qs.setPointerCapture(i.pointerId)}catch{}});Qs.addEventListener("pointermove",i=>{if(!Gt.on||i.pointerId!==Gt.id)return;let e=i.clientX-Gt.sx,t=i.clientY-Gt.sy,n=Math.hypot(e,t),s=60;n>s&&(Gt.sx+=e*(1-s/n),Gt.sy+=t*(1-s/n),e*=s/n,t*=s/n),Gt.x=e/s,Gt.y=t/s});var xx=i=>{hn.ids.delete(i.pointerId),i.pointerId===Gt.id&&Eh()};Qs.addEventListener("pointerup",xx);Qs.addEventListener("pointercancel",xx);window.addEventListener("blur",()=>{Eh();for(let i in Ln)Ln[i]=!1});window.addEventListener("keydown",i=>{Ln[i.key.toLowerCase()]=!0,i.key==="Escape"&&Ja()});window.addEventListener("keyup",i=>Ln[i.key.toLowerCase()]=!1);for(let i of["gesturestart","dblclick","contextmenu"])document.addEventListener(i,e=>e.preventDefault());function z1(){let i=Gt.x,e=Gt.y;(Ln.a||Ln.arrowleft)&&(i-=1),(Ln.d||Ln.arrowright)&&(i+=1),(Ln.w||Ln.arrowup)&&(e-=1),(Ln.s||Ln.arrowdown)&&(e+=1);let t=Math.hypot(i,e);if(t<.15)return null;let n=Math.min(1,t)/t;return{x:i*n,z:e*n}}function bs(i){let e=Te("toast");e.innerHTML=Mp(i),e.classList.add("on"),clearTimeout(bs.h),bs.h=setTimeout(()=>e.classList.remove("on"),2e3)}function ys(i,e,t,n=10){let s=e-i;return s=Math.atan2(Math.sin(s),Math.cos(s)),i+s*Math.min(1,t*n)}function Cp(i,e){for(let t of Mn)if(!(!t||i.z>t.a.z0+8||i.z<t.a.z1-8))for(let n of t.blockers){let s=i.x-n.x,r=i.z-n.z,a=n.r+e;if(s>a||s<-a||r>a||r<-a)continue;let o=Math.hypot(s,r);o<a&&o>1e-4&&(i.x=n.x+s/o*a,i.z=n.z+r/o*a)}ap(i,e,F.gates)}var op={};function lp(i,e){if(op[i]!==void 0&&e>op[i]){let t=Te(i).parentNode;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}op[i]=e}function k1(){if(kn)return;let i=document.createElement("div");i.className="flash",document.body.appendChild(i),setTimeout(()=>i.remove(),700)}function Xr(i,e){document.querySelectorAll(".banner").forEach(n=>n.remove());let t=document.createElement("div");t.className="banner",t.innerHTML="<b></b><span></span>",t.firstChild.textContent=i,t.lastChild.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),3200)}function Ka(i=26){if(kn)return;let e=document.createElement("div");e.className="confetti";for(let t=0;t<i;t++){let n=document.createElement("i");n.style.cssText=`left:${Math.random()*100}%;background:${Wi[t%6]};animation-delay:${Math.random()*.4}s;animation-duration:${1.1+Math.random()*.8}s;transform:rotate(${Math.random()*360}deg)`,e.appendChild(n)}document.body.appendChild(e),setTimeout(()=>e.remove(),2600)}function H1(){let i=L?L.area:0;if(i<=F.gates&&F.mis[i].i<zs[i].length)return i;for(let e=0;e<=F.gates;e++)if(F.mis[e].i<zs[e].length)return e;return-1}function Xi(){let i=H1();return i<0?null:{a:i,m:zs[i][F.mis[i].i],s:F.mis[i]}}function Wa(i){i.s.ready||(i.s.ready=!0,dh=0,Oe.drop(),Oe.twinkle(6,.2),er())}var dh=0;function _x(){let i=Xi();if(!i||i.s.ready)return;let e=i.m;e.kind==="level"?(i.s.p=Math.min(e.n,Ae.level()),i.s.p>=e.n&&Wa(i)):(e.kind==="hatch"&&F.friends.includes(e.what)||cs[e.what]&&F.beaten.includes(e.what)||e.kind==="build"&&Object.keys(Hs).every(t=>F.build[t]>=Hs[t].cost.length)||e.kind==="train"&&F.friends.every(t=>(F.train[t]||0)>=Nr.length))&&Wa(i)}function js(i,e,t=1){let n=Xi();!n||n.s.ready||n.m.kind!==i||n.m.what&&n.m.what!==e||(n.s.p=Math.min(n.m.n,n.s.p+t),n.s.p>=n.m.n&&Wa(n),er())}var gp=i=>F.mis[i].i;function er(){let i=Xi(),e=Te("mission");er.key=i?i.a+":"+i.s.i:"",e.classList.toggle("hidden",!i);let t=i?i.a:L.area,n=zs[t].length;Te("starTxt").textContent=`${it[t].name} ${gp(t)}/${n}`,Te("starFill").style.width=100*gp(t)/n+"%",i&&(e.classList.toggle("done",i.s.ready),Te("misIc").innerHTML=Mp(i.s.ready?"\u{1F381}":i.m.icon),Te("misTxt").textContent=i.s.ready?"Tap for your reward!":i.m.text,Te("misCnt").textContent=i.s.ready||i.m.n===1?"":`${fn(i.s.p)}/${fn(i.m.n)}`,Te("growBtn").classList.toggle("want",!i.s.ready&&(i.m.kind==="grow"||i.m.kind==="level")),Te("homeBtn").classList.toggle("want",!i.s.ready&&i.m.kind==="build"),Te("packBtn").classList.toggle("want",!i.s.ready&&i.m.kind==="train"))}function Ip(){let i=Xi();if(!i||!i.s.ready)return;let e=[],t=null;for(let[n,s]of Object.entries(i.m.reward))n==="hat"?F.hats.includes(s)||(F.hats.push(s),t=`${Ha[s][0]} New hat: ${Ha[s][1]}!`):n==="colour"?F.colours.includes(s)||(F.colours.push(s),t=(t?t+" ":"")+`\u{1F3A8} New colours: ${Dr[s][0]}!`):(F[n]+=s,e.push(`${s} ${{food:"\u{1F356}",amber:"\u{1F536}",crystals:"\u{1F48E}"}[n]}`));i.s.i++,i.s.p=0,i.s.ready=!1,bs((t?t+" ":"")+(e.length?"+"+e.join(" +"):"")),t&&(F.newGift=!0),Oe.win(),Ka(),ht.burst(L.x,1.5,L.z,{n:30,colors:Wi,speed:6,up:8,time:1.2,size:1.2}),i.s.i>=zs[i.a].length&&setTimeout(()=>{Xr(`${it[i.a].name}: all stars!`,i.a<3?"The path goes on north":"You are the Legend of the Ridge"),Ka(50)},900),er(),$a(),nn()}Te("mission").addEventListener("click",()=>{let i=Xi();i&&i.s.ready&&Ip()});function G1(i){let e=Math.round(i.k.food*Zn[F.diff].food*(Vt.double?2:1)),t=Math.min(i.k.pieces,12),n=Math.max(1,Math.round(e/t));for(let s=0;s<t;s++){let r=Math.random()*6.283,a=i.r+.6+Math.random()*2.2,o=new ze(Ya(),Ep),l={x:i.x+Math.cos(r)*a,z:i.z+Math.sin(r)*a};Cp(l,.5),o.rotation.y=r,o.scale.setScalar(1+Math.min(.6,i.k.len*.03)),o.userData.s=o.scale.x,xt.add(o),_s.push({m:o,x:i.x,z:i.z,tx:l.x,tz:l.z,t:0,v:n,fly:null,age:0})}}function V1(i){i.alive=!1,i.state="dizzy",i.t=0,i.stars.visible=!0,i.sign.visible=!1,ps(i.d,"Idle"),G1(i),Oe.dizzy(),js("beat",i.kind),ht.burst(i.x,i.d.height*.7,i.z,{n:i.boss?60:14+i.k.pieces,colors:i.boss?Wi:Hi,speed:i.boss?11:6,up:i.boss?9:5,time:i.boss?1.6:.8,size:i.boss?1.6:1.1});let e=i.boss&&!F.beaten.includes(i.kind),t=i.boss&&!e?.3:1;i.k.amber&&(F.amber+=Math.round(i.k.amber*t),ht.burst(i.x,1.5,i.z,{n:8,colors:["#ffb62a","#ffd88a"],speed:2,up:6,time:1,size:1.2,g:4}),Th(i.x,i.z,`+${Math.round(i.k.amber*t)} amber`,"#ffc84a")),i.k.crystals&&(F.crystals+=Math.round(i.k.crystals*t)),i.gold?Pp(Object.keys(ks)[Math.floor(Math.random()*7)]):!i.boss&&!i.k.small&&Math.random()<.08&&px(i.x,i.z,!0),L.target===i&&(L.target=null),i.boss&&(yh.clear(),i.run=null,i.weak=!1,Te("bossBar").classList.add("hidden"),e&&(F.beaten.push(i.kind),cx(i.area),i.area<it.length-1?F.gates=Math.max(F.gates,i.area+1):F.won=!0,Ah(1.6,()=>W1(i))),nn())}var ph=[];function Ah(i,e){ph.push({t:i,fn:e})}function W1(i){Oe.win(),Ka(60),i.area<it.length-1?(Vr(i.area+1),mx(i.area),ws=3,vh=Nt(0,it[i.area].z1),Xr("The gate is open!",`Next: ${it[i.area+1].name}`)):qr("You are the Legend of Raptor Ridge!",'<div class="cups">\u{1F3C6}\u{1F3C6}\u{1F3C6}\u{1F3C6}</div><p class="hint">You beat Inferno and brought peace to the whole ridge. Keep playing as long as you like: find every friend, finish every star, or fight any boss again from the Map.</p>')}function Pp(i){let e=ks[i];if(e.time&&(Vt[i]=e.time*(1+F.build.look*.2)),i==="heal"&&(F.hp=Ae.maxHp()),i==="freeze"){for(let t of oi)t.alive&&Kt(t,L)<26&&(t.boss?t.pt+=3:t.stun=7);Oe.ice()}Oe.boost(),ht.burst(L.x,1.2,L.z,{n:26,colors:i==="freeze"?["#bfefff","#fff"]:Wi,speed:i==="freeze"?14:5,up:7,time:1,size:1.2,g:5}),bs(`${e.icon} ${e.name}`)}var qa=0;function yx(i){if(Zn[F.diff].rivalAtk===0||Vt.shield||qa>0){i>0&&(ht.burst(L.x,1.4,L.z,{n:6,colors:["#bfefff","#fff"],speed:4,up:3,time:.4,size:.9,ring:1.4}),Zn[F.diff].rivalAtk&&Oe.ice());return}if(F.hp-=i*Zn[F.diff].rivalAtk,L.hurtT=.25,Oe.ouch(),Te("hp").classList.remove("hurt"),Te("hp").offsetWidth,Te("hp").classList.add("hurt"),F.hp<=0){kn&&(window.__faint=(window.__faint||0)+1),F.hp=Math.round(Ae.maxHp()*.6);let e=it[L.area].camp;Rh(e.x,e.z+4),oi.forEach(t=>t.aggro=!1),bs("\u{1F4AB} Back to camp for a rest")}}function Rh(i,e){L.x=i,L.z=e,L.target=null,Hr.length=0,vn.forEach((t,n)=>{t.x=i+(n%2?1:-1)*(1.4+n*.5),t.z=e+1.6}),Gi.x=i+3,Gi.z=e+2,yh.clear(),Ch(0,!0)}var Q0=0,cp=0,oh=1,ex=0;function vi(i,e,t){!i.alive||i.boss&&!i.met||(i.hp-=e*(i.weak?2:1),!i.aggro&&!i.k.small&&performance.now()-Q0>2e3&&(Q0=performance.now(),i.kind==="robot"?Oe.zap():Oe.roar(i.boss?1:Math.min(.85,i.k.len/15),.07)),i.aggro=!0,i.pulse=1,t||ht.burst(i.x+(L.x-i.x)*.35,Math.min(2.2,i.d.height*.6),i.z+(L.z-i.z)*.35,{n:5,colors:i.weak?Hi:Tp,speed:5,up:2.5,time:.35,size:.8}),i.hp<=0&&V1(i))}var Xa=(i,e,t)=>{for(let n of oi)n.alive&&n.d.root.visible&&Kt(n,i)<e+n.r&&t(n)};function vx(i,e){let t=Ae.palAtk(i.key),n=1+(F.train[i.key]||0)*.35;i.spT=i.k.every,Th(i.x,i.z,i.k.move+"!",i.k.x),{zippy(){i.hop=1,vi(e,t*3*n),Oe.chirp(),Oe.whoosh(),ht.burst(e.x,1.5,e.z,{n:16,colors:["#ff8a2a","#ffd9a0","#fff"],speed:6,up:4,time:.6,size:1.1})},tooter(){Oe.honk(),ht.burst(i.x,1,i.z,{n:40,colors:["#7fe8f0","#ffffff","#27c7d8"],speed:11,up:1.5,time:.7,size:1.2,g:1,ring:.6}),Xa(i,8,r=>{r.boss?r.pt+=.9*n:r.stun=2*n})},bumper(){vi(e,t*5*n),Hn=Math.max(Hn,.25),Oe.thud(),ht.burst(e.x,.4,e.z,{n:18,colors:["#e8d9b8","#fff","#d8a8ff"],speed:7,up:3,time:.6,size:1.3,ring:1})},spike(){i.twirl=.6,Oe.whoosh(),Oe.bonk(),ht.burst(i.x,.8,i.z,{n:24,colors:["#8ada3a","#fff06a","#fff"],speed:9,up:2,time:.5,size:1.1,ring:1.5}),Xa(i,5,r=>vi(r,t*3*n))},stretch(){i.hop=1,Oe.stomp(),Hn=Math.max(Hn,.4),ht.burst(i.x,.3,i.z,{n:34,colors:["#ffb4e0","#fff","#e8d9b8"],speed:13,up:2,time:.7,size:1.4,ring:1}),Xa(i,7,r=>{vi(r,t*2.6*n),r.boss||(r.stun=1.2)})},dash(){i.twirl=.5,Oe.whoosh(),vi(e,t*2*n);let r=0;for(let a of _s)if(!a.fly&&a.t>=1&&Math.hypot(a.x-L.x,a.z-L.z)<14+3*n&&F.cargo+r<Ae.cargoCap()){a.fly="leader",a.t=0;let o=Math.min(a.v,Ae.cargoCap()-F.cargo);F.cargo+=o}ht.burst(i.x,.6,i.z,{n:24,colors:["#ffd92a","#fff"],speed:12,up:1,time:.5,size:1})},melody(){Oe.song(),F.hp=Math.min(Ae.maxHp(),F.hp+Ae.maxHp()*.18*n),ht.burst(L.x,.6,L.z,{n:26,colors:["#ffb4e8","#a878f0","#fff0a8"],speed:1.2,up:5,time:1.2,size:1.2,g:-1,ring:1.8})},blaze(){Oe.roar(.55,.12),Oe.fire(),Hn=Math.max(Hn,.35);for(let r=0;r<3;r++)ht.burst($s(i.x,e.x,r/2),1.2,$s(i.z,e.z,r/2),{n:14,colors:["#ff5a1a","#ffb02a","#ffe66a"],speed:4,up:4,time:.6,size:1.9,g:-1});Xa(e,3,r=>vi(r,t*5*n))},frosty(){qa=3+n,Oe.ice(),ht.burst(L.x,1,L.z,{n:34,colors:["#bfefff","#ffffff","#7ac8ff"],speed:3,up:4,time:1,size:1.3,g:1,ring:2}),Xa(L,6,r=>{r.boss||(r.stun=1.5),vi(r,t*1.5*n)})}}[i.key](),ps(i.d,"Attack",.05,!0),i.d.cur=null}function X1(i){let e=ws>0?null:z1(),t=L.d,n=(hn.ids.size>0||Ln.shift||Ln[" "])&&!!e,s=hn.on;if(L.area=ds(L.z),hn.on=n&&(s?hn.e>0:hn.e>.25),hn.e=Mi(hn.e+(hn.on?-i/2.5:i/4),0,1),hn.on&&!s&&Oe.whoosh(),hn.on||Vt.dash){let h=L.x-Math.sin(L.rot)*1.2,d=L.z-Math.cos(L.rot)*1.2;e&&(ht.burst(h,.2,d,{n:1,colors:tx[L.area],speed:1.2,up:1.4,time:.5,size:1.1,g:1,puff:!0}),Math.random()<.6&&ht.burst(h+(Math.random()-.5)*2,.6+Math.random()*1.6,d+(Math.random()-.5)*2,{n:1,colors:["#ffffff","#dff3ff"],speed:.1,up:0,time:.28,size:.7,g:0}))}let r=Ae.speed()*(Vt.dash?1.6:1)*(hn.on?1.5:1);if(e){L.x+=e.x*r*i,L.z+=e.z*r*i,Cp(L,L.r+.4);for(let h of oi){if(!h.alive||h.k.small||!h.d.root.visible)continue;let d=L.x-h.x,p=L.z-h.z,_=Math.hypot(d,p),m=h.r*.85+L.r;_<m&&_>.001&&(L.x=h.x+d/_*m,L.z=h.z+p/_*m)}L.rot=ys(L.rot,Math.atan2(e.x,e.z),i,12)}L.moving=!!e;let a=null,o=1e9;for(let h of oi){if(!h.alive||!h.d.root.visible)continue;let d=Kt(L,h)-h.r-L.r;d<1.6&&d<o&&(o=d,a=h)}L.target=a,L.hitT-=i,a&&(e||(L.rot=ys(L.rot,Math.atan2(a.x-L.x,a.z-L.z),i,10)),L.hitT<=0&&(L.hitT=.55,vi(a,Ae.base()*(Vt.giant?2:1)),Oe.bonk(),performance.now()-ex>6e3&&!a.k.small&&Oe.roar(.35-F.form*.07,.06),ex=performance.now(),e||Ot(t,"Attack",.08,!0),L.atkAnim=.5)),Vt.fire&&(L.fireT=(L.fireT||0)-i,L.moving&&ht.burst(L.x,.3,L.z,{n:1,colors:["#ff5a1a","#ffb02a","#ffe66a"],speed:1,up:2,time:.8,size:1.8,g:-1.5}),L.fireT<=0&&(L.fireT=.35,Xa(L,3.5,h=>vi(h,Ae.base()*.6)))),L.atkAnim=(L.atkAnim||0)-i,e?Ot(t,"Run"):L.atkAnim<=0&&Ot(t,"Idle"),L.size=$s(L.size,hx(),Math.min(1,i*3)),L.pop=Math.max(0,(L.pop||0)-i*1.6);let l=(Vt.giant?1.5:1)*L.size*(1+Math.sin(L.pop*9)*.12*L.pop);t.root.scale.setScalar($s(t.root.scale.x,l,Math.min(1,i*10))),L.halo.material.opacity=.4+Math.sin(performance.now()/420)*.12+L.pop*.3+Ss.night*.25;let c=t.meshes[0].material.userData;if(c.rim&&(c.rim.value=.75+F.form*.2+L.pop*1.2+Ss.night*.3),Ms("leader").colour==="rainbow"){let h=performance.now()/4e3%1;L.halo.material.color.setHSL(h,1,.6),c.rimColor&&c.rimColor.value.setHSL(h,1,.65)}t.spin&&(t.spin.rotation.y+=i*(e?16:5)),t.root.position.set(L.x,0,L.z),t.root.rotation.y=L.rot,t.mixer.timeScale=e?Mi(r/7,.8,1.8):1,t.mixer.update(i),Ys.visible=!!Vt.shield||qa>0,Ys.visible&&(Ys.position.set(L.x,t.height*.5*l,L.z),Ys.scale.setScalar(tn[F.form].len*.55*l*(1+Math.sin(performance.now()/200)*.03)),Ys.material.opacity=Math.min(.3,.12+(Vt.shield||qa)*.06)),qa=Math.max(0,qa-i);let u=Hr[0];(!u||Kt(u,L)>.5)&&(Hr.unshift(Nt(L.x,L.z)),Hr.length>70&&Hr.pop());let f=qs().some(h=>Kt(L,h)<4.5);if(F.hp=Math.min(Ae.maxHp(),F.hp+i*Ae.maxHp()*(f?.5:.012)),L.hurtT-=i,e&&(cp-=i*r/7.4,cp<=0)){cp=.26+F.form*.04,oh=-oh;let h=D0(L.x,L.z);h?Oe.splash():Oe.step(F.form*.4);let d=h?["#c8fff4","#ffffff","#7ae0e0"]:tx[L.area],p=L.x-Math.sin(L.rot)*.8,_=L.z-Math.cos(L.rot)*.8;ht.burst(p+Math.cos(L.rot)*.4*oh,.15,_-Math.sin(L.rot)*.4*oh,{n:h?5:2,colors:d,speed:h?2:.8,up:h?2.6:1.1,time:.55,size:.8+F.form*.2,g:h?8:1,puff:!h});let m=vn[Math.floor(Math.random()*(vn.length+1))];m&&ht.burst(m.x,.12,m.z,{n:1,colors:d,speed:.5,up:.9,time:.45,size:.6,g:1,puff:!0})}}var tx=[["#e8d9b8","#d8c49a","#f4ead2"],["#ffd29a","#f0b070","#ffe6c0"],["#c8d8a8","#a8b888","#e0ecc8"],["#a8a0a0","#88808a","#ffb07a"]],Ys=new ze(new kt(1,20,14),new Lt({color:"#aee8ff",transparent:!0,opacity:.25,depthWrite:!1}));Ys.visible=!1;Ys.renderOrder=7;xt.add(Ys);function q1(i){let e=L.target;vn.forEach((t,n)=>{let s,r=!1;if(e&&e.alive){let l=Math.atan2(L.x-e.x,L.z-e.z)+(Math.floor(n/2)+1)*.95*(n%2?-1:1),c=e.r+t.k.len*.3+.2;s=Nt(e.x+Math.sin(l)*c,e.z+Math.cos(l)*c),r=!0}else{let l=Hr[Math.min(Hr.length-1,4+Math.floor(L.r)+n*4)]||L,c=(n%2?1:-1)*(1+Math.floor(n/2)*.6);s=Nt(l.x+Math.cos(L.rot)*c,l.z-Math.sin(L.rot)*c)}let a=Kt(t,s),o=Ae.speed()*(Vt.dash?1.6:1)*(hn.on?1.5:1)*(a>6?1.5:1.05);if(a>30&&(t.x=s.x,t.z=s.z),a>.5){let l=Math.min(1,o*i/a);t.x+=(s.x-t.x)*l,t.z+=(s.z-t.z)*l,t.rot=ys(t.rot,Math.atan2(s.x-t.x,s.z-t.z),i,10),Ot(t.d,"Run"),t.d.mixer.timeScale=1.2}else r&&(t.rot=ys(t.rot,Math.atan2(e.x-t.x,e.z-t.z),i,10)),t.d.mixer.timeScale=1,r||Ot(t.d,"Idle");r&&a<2.5&&(t.hitT-=i,t.hitT<=0&&(t.hitT=.8,vi(e,Ae.palAtk(t.key)),e.alive&&(Ot(t.d,"Attack",.08,!0),t.d.cur=null))),t.spT=(t.spT===void 0?2+n*1.3:t.spT)-i,r&&e.alive&&!e.k.small&&a<(e.boss?6:3.5)&&t.spT<=0&&vx(t,e),t.hop=Math.max(0,t.hop-i*2.4),t.twirl=Math.max(0,(t.twirl||0)-i),t.d.root.position.set(t.x,Math.sin(t.hop*Math.PI)*1.6,t.z),t.d.root.rotation.y=t.rot+t.twirl*21,t.d.halo.material.opacity=(.55+Ss.night*.25)/(1+vn.length*.22),t.d.spin&&(t.d.spin.rotation.y+=i*9),t.d.mixer.update(i)});for(let t of fh)t.d.root.visible=Kt(t,L)<48,t.d.root.visible&&t.d.mixer.update(i)}function Y1(i){let e=Ae.power();for(let t of oi){if(t.boss)continue;let n=Math.abs(t.z-L.z)>60?99:Kt(t,L),s=t.d;if(t.state==="gone"){t.t-=i,t.t<=0&&n>30&&(t.alive=!0,t.hp=t.maxHp=t.k.hp*Zn[F.diff].hp,t.state="idle",t.aggro=!1,t.stun=0,t.x=t.sx,t.z=t.sz,s.root.scale.setScalar(1),t.stars.visible=!1,t.sign.visible=!0);continue}if(n>46&&t.state!=="flee"){s.root.visible=!1,t.hp<t.maxHp&&t.alive&&(t.hp=t.maxHp,t.aggro=!1);continue}if(s.root.visible=!0,t.stun>0&&t.alive){t.stun-=i,t.stars.visible=t.stun>0,ps(s,"Idle"),s.root.position.set(t.x,0,t.z),s.mixer.update(i);continue}if(t.state==="dizzy")t.t+=i,t.rot+=i*9,t.stars.material.rotation+=i*6,t.t>.8&&(t.state="flee",t.t=0,ps(s,"Run"));else if(t.state==="flee")t.t+=i,t.rot=ys(t.rot,Math.atan2(t.x-L.x,t.z-L.z),i,8),t.x+=Math.sin(t.rot)*7*i,t.z+=Math.cos(t.rot)*7*i,s.root.scale.setScalar(Math.max(.01,1-t.t/1.3)),t.t>1.3&&(t.state="gone",t.t=22,s.root.visible=!1);else{let r=t.r+L.r+1.2,a=t.k.atk&&Zn[F.diff].rivalAtk>0;Zn[F.diff].chase&&t.k.atk&&n<9&&(t.aggro=!0),t.kind==="robot"&&a&&n<12&&(t.aggro=!0),t.aggro&&t.k.atk&&Math.hypot(t.x-t.sx,t.z-t.sz)>22&&(t.aggro=!1),t.aggro&&a?(t.rot=ys(t.rot,Math.atan2(L.x-t.x,L.z-t.z),i,5),n>r?(t.x+=Math.sin(t.rot)*t.speed*1.4*i,t.z+=Math.cos(t.rot)*t.speed*1.4*i,ps(s,"Walk")):(t.hitT-=i,t.hitT<=0&&(t.hitT=1.3,yx(t.k.atk),ps(s,"Attack",.1,!0)))):t.k.small&&n<5&&t.hp<t.maxHp?(t.rot=ys(t.rot,Math.atan2(t.x-L.x,t.z-L.z),i,8),t.x+=Math.sin(t.rot)*t.speed*i,t.z+=Math.cos(t.rot)*t.speed*i,ps(s,"Run")):(t.t-=i,t.t<=0&&(t.t=2+Math.random()*4,t.wander=Math.random()<.6?Nt(t.sx+(Math.random()-.5)*10,t.sz+(Math.random()-.5)*10):null),t.wander&&Kt(t,t.wander)>.6?(t.rot=ys(t.rot,Math.atan2(t.wander.x-t.x,t.wander.z-t.z),i,4),t.x+=Math.sin(t.rot)*t.speed*i,t.z+=Math.cos(t.rot)*t.speed*i,ps(s,"Walk")):ps(s,"Idle")),Cp(t,t.r*.6),t.sign.material=t.k.power<=e*.6?Js.g:t.k.power<=e*1.3?Js.y:Js.r}t.pulse=Math.max(0,t.pulse-i*6),t.state==="idle"&&s.body.scale.setScalar(s.baseScale*(1+t.pulse*.12)),s.root.position.set(t.x,0,t.z),s.root.rotation.y=t.rot,s.mixer.update(i)}}var vh=null;function $1(i){Cl=null,yh.updateHazards(i);for(let e of Mn){let t=e&&e.boss;if(!t)continue;let n=t.d,s=Math.hypot(t.arena.x-L.x,t.arena.z-L.z),r=!t.sleep&&Math.abs(t.z-L.z)<60;if(n.root.visible=r,!r)continue;if(t.state==="dizzy"){t.t+=i,t.rot+=i*5,n.root.rotation.y=t.rot,n.root.scale.setScalar(Math.max(.01,1-t.t*.3)),n.mixer.update(i),t.t>3.2&&(t.sleep=!0,t.state="gone");continue}let a=s<t.arena.r+1.5&&t.alive;a&&(Cl=t,t.met||(t.met=!0,ws=2.4,vh=Nt((L.x+t.x)/2,(L.z+t.z)/2),Eh(),t.rot=Math.atan2(L.x-t.x,L.z-t.z),Ot(n,"Jump",.1,!0),Oe.roar(1,.15),Ah(.6,()=>{Oe.stomp(),Hn=.7,ht.burst(t.x,.3,t.z,{n:40,colors:["#e8d2a8","#ffffff","#c9a878"],speed:12,up:4,time:.9,size:1.6,ring:3})}),Xr(t.k.name+"!",t.k.tip)),Te("bossFill").style.width=100*t.hp/t.maxHp+"%",Te("bossName").textContent=t.k.name+(t.angry?" \u{1F4A2}":"")),ws<=0&&yh.update(t,i,a),t.sign.material=t.k.power<=Ae.power()*.6?Js.g:t.k.power<=Ae.power()*1.3?Js.y:Js.r,t.pulse=Math.max(0,t.pulse-i*6),n.body.scale.setScalar(n.baseScale*(1+t.pulse*.05)),n.root.position.set(t.x,0,t.z),n.root.rotation.y=t.rot,n.mixer.update(i)}Te("bossBar").classList.toggle("hidden",!Cl)}function Mx(i){Vr(i).then(()=>{let e=Mn[i].boss;Object.assign(e,{alive:!0,sleep:!1,state:"idle",met:!1,angry:!1,weak:!1,run:null,n:0,pt:2,x:e.sx,z:e.sz}),e.hp=e.maxHp=e.k.hp*Zn[F.diff].hp,e.d.root.scale.setScalar(1),e.stars.visible=!1,e.sign.visible=!0,Dp(e.arena.x,e.arena.z+e.arena.r+6)})}function xp(i){let e=Ae.cargoCap(),t=Vt.magnet?12:2.4+L.r;for(let n=_s.length-1;n>=0;n--){let s=_s[n],r=s.m.userData.s;if(s.fly){s.t+=i*5;let a=s.fly==="bot"?Gi:L;s.x=$s(s.x,a.x,Math.min(1,s.t)),s.z=$s(s.z,a.z,Math.min(1,s.t)),s.m.position.set(s.x,1+Math.sin(Math.min(1,s.t)*3.14)*.8,s.z),s.m.scale.setScalar(r*(1-Math.min(.7,s.t*.7))),s.t>=1&&(xt.remove(s.m),_s.splice(n,1),s.fly==="bot"?(Gi.load+=s.v,Gi.n++):(Oe.pick(),ht.burst(L.x,1.6,L.z,{n:2,colors:Hi,speed:1.5,up:3,time:.4,size:.7,g:3})));continue}if(s.t<1){s.t=Math.min(1,s.t+i*2.4),s.m.position.set($s(s.x,s.tx,s.t),.3+Math.sin(s.t*3.14)*1.6,$s(s.z,s.tz,s.t)),s.t>=1&&(s.x=s.tx,s.z=s.tz);continue}if(s.age+=i,s.age>120||_s.length>160&&s.age>20){xt.remove(s.m),_s.splice(n,1);continue}s.m.position.y=.3+Math.sin(performance.now()/300+n)*.06,s.m.rotation.y+=i,Math.hypot(s.x-L.x,s.z-L.z)<t&&(F.cargo<e?(F.cargo+=Math.min(s.v,e-F.cargo),s.fly="leader",s.t=0):performance.now()-(xp.at||0)>2500&&(xp.at=performance.now(),bs("\u{1F9FA} Full! Take it to a camp"),Oe.full()))}}function Z1(i){let e=Gi,t=F.build.bot,n=4+t*2,s=Ae.speed()*.72+t*.8,r=zr(qs(),e),a=null,o=null;if(Kt(e,L)>85&&(e.x=L.x+3,e.z=L.z+3),e.n<n){let c=40;for(let u of _s){if(u.fly||u.t<1)continue;let f=Math.hypot(u.x-e.x,u.z-e.z);f<c&&Math.hypot(u.x-L.x,u.z-L.z)>(F.cargo<Ae.cargoCap()?3.5:0)&&(c=f,a=u,o="get")}}a||(a=e.n?r:Nt(L.x-2.5,L.z+3),o=e.n?"drop":null);let l=Math.hypot(a.x-e.x,a.z-e.z);if(l>(o==="drop"?2:.8)){let c=Math.min(1,s*i/l);e.x+=(a.x-e.x)*c,e.z+=(a.z-e.z)*c,ap(e,.6,F.gates),e.g.rotation.y=ys(e.g.rotation.y,Math.atan2(a.x-e.x,a.z-e.z),i,8)}else o==="drop"?(F.food+=e.load,Kt(e,L)<40&&(Th(e.x,e.z,"+"+fn(e.load),"#ffd0d8"),Oe.coin()),e.load=e.n=0):o==="get"&&(a.fly="bot",a.t=0);e.g.position.set(e.x,Math.abs(Math.sin(performance.now()/180))*.08,e.z),e.bk.scale.y=1+e.n*.06}var lh=()=>30*(1+F.build.farm*.7)*Ae.foodScale();function K1(i){for(let e of qs())if(F.cargo>0&&Kt(L,e)<3.6){let t=F.cargo;F.food+=t,F.cargo=0,Oe.drop(),Oe.coin(),bs(`+${fn(t)} \u{1F356}`),ht.burst(e.x,.8,e.z,{n:Math.min(40,12+t),colors:Hi,speed:3.5,up:9,time:1.1,size:1.2}),js("carry",null,t),nn()}if(F.farm=Math.min(lh(),F.farm+i*lh()/75),Math.abs(L.z)<60&&ox.pile.children.forEach((e,t)=>e.visible=t<Math.round(F.farm/lh()*(10+F.build.farm*2.7))),Kt(L,Vi.farm)<3.4&&F.farm>=lh()*.12){let e=Math.floor(F.farm);F.food+=e,F.farm-=e,Oe.coin(),bs(`\u{1F33E} +${fn(e)} \u{1F356}`),ht.burst(Vi.farm.x,.8,Vi.farm.z,{n:24,colors:Hi,speed:3,up:7,time:.9,size:1.1}),js("farm")}for(let e of Za)e.taken||Math.abs(e.z-L.z)>60||(e.e.position.y=1+Math.sin(performance.now()/400+e.x)*.12,!Br&&Kt(L,e)<1.6+L.r&&(e.taken=!0,e.g.visible=!1,Br=e,xt.remove(Xs),Xs=_h(e.kind),xt.add(Xs),Oe.boost(),ht.burst(e.x,1.2,e.z,{n:20,colors:Wi,speed:4,up:6,time:.9,size:1.1,g:5}),bs("\u{1F95A} Take it to a nest!")));if(Br){Xs.position.set(L.x,L.d.height*L.d.root.scale.x+1.3,L.z);for(let e of bx()){if(e.used||Kt(L,e)>2.8)continue;e.used=!0;let t=new vt,n=_h(Br.kind);t.add(n,lx()),t.position.set(e.x,.2,e.z),xt.add(t),El.push({g:t,egg:n,t:0,e:Br,n:e}),Br=null,Xs.visible=!1,Oe.drop(),ht.burst(e.x,.8,e.z,{n:14,colors:Hi,speed:3,up:5,time:.8});break}}for(let e=El.length-1;e>=0;e--){let t=El[e],n=t.t;if(t.t+=i,Math.floor(t.t/.8)!==Math.floor(n/.8)&&(Oe.crack(),ht.burst(t.n.x,1.2,t.n.z,{n:5,colors:Tp,speed:2.5,up:3,time:.5,size:.8})),t.egg.material.rotation=Math.sin(t.t*14)*.12*Math.min(1,t.t),t.egg.scale.setScalar(1.9+t.t*.08),t.t>3.6){xt.remove(t.g),El.splice(e,1),t.n.used=!1;let s=t.e.pal;F.friends.includes(s)||F.friends.push(s);let r=F.out.length<Ae.slots();r?(F.out.push(s),fx(s,t.n)):wh(),Oe.hatch(),Ah(.7,()=>Oe.chirp()),ht.burst(t.n.x,1.2,t.n.z,{n:50,colors:Wi,speed:7,up:9,time:1.4,size:1.4}),Ka(),Xr(`${$n[s].name} hatched!`,r?`${$n[s].move}: ${$n[s].does}`:"Waiting at home. Tap Pack to swap friends"),js("hatch",s),nn()}}for(let e=Rl.length-1;e>=0;e--){let t=Rl[e];if(t.temp&&(t.temp-=i,t.temp<=0)){xt.remove(t.sp,t.ring),Rl.splice(e,1);continue}if(Math.abs(t.z-L.z)>60){t.cool-=i;continue}t.cool-=i;let n=t.cool<=0;n&&!t.sp.visible&&(t.k=Object.keys(ks)[Math.floor(Math.random()*8)],t.sp.material=dx(t.k)),t.sp.visible=t.ring.visible=n,t.sp.position.y=1.4+Math.sin(performance.now()/300)*.2,n&&Kt(L,t)<1.5+L.r&&(Pp(t.k),t.cool=42-F.build.look*7,t.temp&&(t.temp=.01))}for(let e in Vt)Vt[e]-=i,Vt[e]<=0&&delete Vt[e]}var bx=()=>[...Vi.nests,...Mn.filter(i=>i&&i.campNest).map(i=>i.campNest)];function Mh(i){let e=L.z;for(let t of it){t.i<=F.gates&&e<t.z0+75&&e>t.z1-75&&Vr(t.i);let n=Mn[t.i];if(!n)continue;let s=e<t.z0+62&&e>t.z1-62;n.group.visible=s,n.camp&&(n.camp.group.visible=s,n.camp.flag.rotation.y=Math.sin(performance.now()/600)*.25),n.gate&&n.gate.open&&n.gate.t<1&&n.gate.set(Math.min(1,n.gate.t+i*.6)),n.lava&&n.lava.mat&&n.lava.mat.map&&s&&(n.lava.mat.map.offset.x+=i*.02,n.lava.mat.map.offset.y+=i*.012)}if(L.area!==Mh.at){Mh.at=L.area;let t=it[L.area];F.seen.includes(t.i)||(F.seen.push(t.i),Xr(t.name,"A new part of the ridge"),Oe.win(),nn()),er()}for(let t of gs)t.spin&&Math.abs(t.g.position.z-e)<60&&(t.g.rotation.y+=i*.8)}function Ch(i,e){let t=xs.aspect<1,n=(1+vn.length*.035+F.form*.07+(Vt.giant?.12:0)+(hn.on?.06:0)+(Cl?.16:0))*[.84,1,1.18][gt.db.view+1],s=(t?33:25)*n,r=50*Math.PI/180,a=ws>0&&vh?vh:L;ms.set(a.x,s*Math.sin(r),a.z+s*Math.cos(r)-(t?1.5:.5)),e?Va.copy(ms):Va.lerp(ms,Math.min(1,i*(ws>0?3:5))),xs.position.copy(Va),Hn>0&&(Hn-=i,xs.position.x+=(Math.random()-.5)*Hn,xs.position.y+=(Math.random()-.5)*Hn),xs.lookAt(Va.x,0,Va.z-Va.y/Math.tan(r)+(t?1.5:.5))}function mh(i,e,t){return ms.set(i,e,t).project(xs),{x:(ms.x*.5+.5)*window.innerWidth,y:(-ms.y*.5+.5)*window.innerHeight,on:ms.z<1&&Math.abs(ms.x)<1.05&&Math.abs(ms.y)<1.05}}function Tl(i){let e=Ae.power(),t=null,n=-1;for(let s of oi){if(!s.alive||s.boss||i&&s.kind!==i||!i&&s.k.power>e*1.1)continue;let r=(i?1:s.k.food/(1+s.maxHp/(Ae.base()*2+Ae.packAtk()*1.4)*.5))/(12+Kt(s,L))*(s.area===L.area?1:.3);r>n&&(n=r,t=s)}return t}function _p(i){let e=L.area;return i===e?null:i>e?Nt(0,it[e].z1-6):Nt(0,it[e].z0+6)}function Sx(){if(!L)return null;let i=j1();return i&&_p(ds(i.z))&&Math.abs(i.z-L.z)>14?_p(ds(i.z)):J1(i)}function J1(i){if(!i||i.boss)return i;let e=it[L.area].arena,t=e.r+1,n=c=>Math.hypot(c.x-e.x,c.z-e.z)>t;if(!n(L)||!n(i))return i;let s=i.x-L.x,r=i.z-L.z,a=Mi(((e.x-L.x)*s+(e.z-L.z)*r)/(s*s+r*r||1),0,1);if(n(Nt(L.x+s*a,L.z+r*a)))return i;let o=e.z+t+5,l=L.z>o-3?Math.sign(i.x):Math.sign(L.x);return Nt((l||1)*(t+4),o)}function j1(){let i=Xi();if(Br)return zr(bx().filter(s=>!s.used),L);let e=i&&i.m.kind==="hatch"&&i.a===L.area&&Za.find(s=>!s.taken&&s.pal===i.m.what);if(e&&Kt(e,L)<45)return e;if(F.cargo>=Ae.cargoCap())return zr(qs(),L);if(!i)return F.won?null:Tl();if(i.s.ready)return null;let t=i.m,n=_p(i.a);if(cs[t.what]){if(Ae.power()<cs[t.what].power*.55&&F.diff>0)return F.cargo>Ae.cargoCap()*.6?zr(qs(),L):Tl();let s=Mn[i.a]&&Mn[i.a].boss,r=it[i.a].arena,a=r.z+r.r+4;return n||(s&&Cl===s?s:Nt(0,L.z<a&&Math.abs(L.x)>5&&Math.hypot(L.x,L.z-r.z)>r.r-2?a:r.z+6))}if(n&&t.kind!=="farm"&&t.kind!=="grow"&&t.kind!=="level"&&t.kind!=="build"&&t.kind!=="train")return n;if(t.kind==="beat"){let s=ml[t.what];return F.diff>0&&s.power>Ae.power()*1.2?F.cargo>Ae.cargoCap()*.6?zr(qs(),L):Tl():Tl(t.what)}return t.kind==="hatch"?El.length?null:Za.find(s=>!s.taken&&s.pal===t.what)||null:t.kind==="farm"?Vi.farm:t.kind==="carry"&&F.cargo>=Math.min(Ae.cargoCap(),t.n-i.s.p)?zr(qs(),L):(t.kind==="grow"||t.kind==="level")&&gl.some(s=>F.food>=Ae.cost(s))&&F.cargo<5?null:F.cargo>Ae.cargoCap()*.75?zr(qs(),L):Tl()}var Q1=()=>gl.some(i=>F.food>=Ae.cost(i)&&!(i.max&&F.upg[i.id]>=i.max)),ew=()=>Object.keys(Hs).some(i=>F.amber>=(Hs[i].cost[F.build[i]]??1e9)),tw=()=>F.friends.some(i=>F.crystals>=(Nr[F.train[i]||0]??1e9));function $a(){let i=Ae.maxHp();Te("lvlN").textContent=Ae.level(),Te("hpFill").style.width=100*F.hp/i+"%",Te("hpTxt").textContent=`${fn(Math.ceil(F.hp))}/${fn(i)}`,lp("foodN",F.food),lp("amberN",F.amber),lp("crysN",F.crystals),Te("powN").textContent=fn(Ae.power()),Te("foodN").textContent=fn(F.food),Te("amberN").textContent=fn(F.amber),Te("crysN").textContent=fn(F.crystals),Te("growDot").classList.toggle("on",Q1()),Te("homeDot").classList.toggle("on",ew()),Te("packDot").classList.toggle("on",tw()||!!F.newGift);let e=Ae.cargoCap();Te("cargoFill").style.width=100*F.cargo/e+"%",Te("cargoTxt").textContent=`${fn(F.cargo)}/${fn(e)}`,Te("cargo").classList.toggle("full",F.cargo>=e),Te("runFill").style.width=hn.e*100+"%",Te("runFill").classList.toggle("on",hn.on);let t=Te("boosts"),n="";for(let s in Vt)n+=`<div class="boost">${ks[s].icon}<i><u style="width:${Math.min(100,Math.round(100*Vt[s]/(ks[s].time*(1+F.build.look*.2))))}%"></u></i></div>`;t.dataset.h!==n&&(t.innerHTML=n,t.dataset.h=n)}var ch=[],nx=null,up=0;function nw(i){let e=mh(L.x,0,L.z+1.2+L.r);Te("cargo").style.transform=`translate(${e.x}px,${e.y+8}px)`,up-=i,up<=0&&(up=.25,nx=Sx());let t=nx,n=Te("arrow"),s=t?Kt(t,L):0;if(t&&s>4&&ws<=0){n.style.display="";let o=Math.atan2(t.z-L.z,t.x-L.x),l=Math.min(window.innerWidth,window.innerHeight)*.17,c=mh(L.x,1,L.z);n.style.transform=`translate(${c.x+Math.cos(o)*l}px,${c.y+Math.sin(o)*l*.8}px)`,Te("arrowTip").style.transform=`rotate(${o}rad)`,Te("arrowTxt").textContent=Math.round(s)+"m"}else n.style.display="none";let r=0,a=Te("bars3d");for(let o of oi){if(!o.alive||o.hp>=o.maxHp||o.boss||!o.d.root.visible)continue;let l=mh(o.x,o.d.height+1.3,o.z);if(!l.on)continue;let c=ch[r];if(c||(c=document.createElement("div"),c.className="eb",c.innerHTML="<i></i>",a.appendChild(c),ch[r]=c),c.style.display="",c.style.transform=`translate(${l.x}px,${l.y}px)`,c.firstChild.style.width=100*o.hp/o.maxHp+"%",++r>=10)break}for(let o=r;o<ch.length;o++)ch[o].style.display="none"}var yp="";function qr(i,e,t=""){let n=Te("panelBox"),s=t&&t===yp?n.scrollTop:0;yp=t,Te("panelT").textContent=i,Te("panelBody").innerHTML=Mp(e),Te("panel").classList.remove("hidden"),n.scrollTop=s,bi=!0,Eh()}function Ja(){Wr&&(Te("panel").classList.add("hidden"),yp="",bi=!1)}Te("panelX").addEventListener("click",Ja);Te("panel").addEventListener("pointerdown",i=>{i.target===Te("panel")&&Ja()});var vs=(i,e,t="",n="")=>`<div class="row ${n}"><div class="big">${i}</div><div class="mid">${e}</div>${t}</div>`;function Lp(){let i={bite:()=>fn(Ae.atk()),health:()=>fn(Ae.maxHp()),speed:()=>Ae.speed().toFixed(1),cargo:()=>fn(Ae.cargoCap())},e=tn[F.form+1],t=n=>{F.upg[n.id]++;let s=i[n.id]();return F.upg[n.id]--,s};qr("Grow stronger",gl.map(n=>{let s=n.max&&F.upg[n.id]>=n.max,r=Ae.cost(n);return vs(n.icon,`<b>${n.name}</b>${s?i[n.id]()+" (best)":`${i[n.id]()} \u279C ${t(n)}`}`,`<button data-u="${n.id}" ${s||F.food<r?"disabled":""}>${s?"\u2605":fn(r)+" \u{1F356}"}</button>`)}).join("")+(e?`<div class="next"><span>Level ${Ae.level()}</span><i><u style="width:${100*(Ae.level()-tn[F.form].at)/(e.at-tn[F.form].at)}%"></u></i><span>${e.name} at ${e.at}</span></div>`:'<p class="hint">You have reached your best shape: Legend!</p>'),"grow")}function wx(){L.pop=1;let i=tn[F.form+1];!i||L.changing||Ae.level()<i.at||(L.changing=!0,Vs([i.skin]).then(()=>{L.changing=!1,F.form++,Ap(),L.size=.3,L.pop=1.6,F.hp=Ae.maxHp(),Hn=.4,Ah(.9,()=>Oe.roar(.5-F.form*.08,.1)),Oe.evolve(),Ka(40),k1(),ht.burst(L.x,1.5,L.z,{n:80,colors:Wi,speed:10,up:11,time:1.7,size:1.6}),ht.burst(L.x,.3,L.z,{n:30,colors:Hi,speed:1,up:9,time:1.4,size:1.3,g:-1,ring:2.2}),Xr(`New shape: ${i.name}!`,"Bigger, stronger and brighter"),nn();let e=tn[F.form+1];e&&Vs([e.skin]).then(()=>{Ae.level()>=e.at&&wx()})}),Ja())}var Tx=(i,e)=>'<span class="stars">'+"\u2605".repeat(i)+"\u2606".repeat(e-i)+"</span>";function Il(){F.newGift=!1;let i=F.out.length>=Ae.slots(),e=t=>`<button class="sq" data-dress="${t}" aria-label="Hats and colours">\u{1F3A9}</button>`;qr("Your pack",`<p class="hint">${F.out.length} of ${Ae.slots()} friends can come along. Build more nests at home to bring more.</p>`+vs(Gr(tn[F.form].skin),`<b>${tn[F.form].name}</b>Bite ${fn(Ae.atk())}`,e("leader"))+F.friends.map(t=>{let n=F.train[t]||0,s=Nr[n],r=F.out.includes(t);return vs(Gr(t),`<b>${gh(t)}</b>${$n[t].move}: ${$n[t].does}<br>${Tx(n,Nr.length)}`,`<div class="btns"><button data-train="${t}" ${!s||F.crystals<s?"disabled":""}>${s?s+" \u{1F48E}":"Best!"}</button>${e(t)}<button class="sq ${r?"on":""}" data-out="${t}" ${!r&&i?"disabled":""} aria-label="${r?"Coming along":"Resting at home"}">${r?"\u2714":"\u{1F4A4}"}</button></div>`,r?"":"rest")}).join("")+Object.keys($n).filter(t=>!F.friends.includes(t)).map(t=>{let n=it.find(s=>s.eggs.some(r=>r.pal===t));return vs(`<span class="shade">${Gr(t)}</span>`,`<b>???</b>An egg in ${n?n.name:"the ridge"}`)}).join(""),"pack")}function Jn(i){let e=Ms(i),t=(n,s,r,a,o)=>`<button class="pick ${n?"on":""}" ${s} ${o?"":"disabled"}><span>${o?r:"\u{1F512}"}</span><small>${a}</small></button>`;qr(i==="leader"?"Dress your leader":`Dress ${gh(i)}`,`<div class="dressTop">${Gr(i==="leader"?tn[F.form].skin:i,"face large")}${i==="leader"?"":`<div class="namer"><button class="sq" data-name="-1">\u25C0</button><b>${gh(i)}</b><button class="sq" data-name="1">\u25B6</button></div>`}</div><h3>Hats</h3><div class="grid">`+t(!e.hat,'data-hat=""',"\u{1F6AB}","No hat",!0)+Object.entries(Ha).map(([n,[s,r]])=>t(e.hat===n,`data-hat="${n}"`,s,r,F.hats.includes(n))).join("")+'</div><h3>Colours</h3><div class="grid">'+Object.entries(Dr).map(([n,[s,,r]])=>t(e.colour===n,`data-colour="${n}"`,`<i class="dot" style="background:${r==="rainbow"?"conic-gradient(#ff5a7a,#ffe24a,#6fe36a,#5ac8ff,#b88aff,#ff5a7a)":r||"#fff"}"></i>`,s,n==="none"||F.colours.includes(n))).join("")+'</div><p class="hint">Earn hats and colours by finishing missions. <button class="link" id="packBack">Back to your pack</button></p>',"dress"),Jn.k=i}function Np(){qr("Build up your home",Object.entries(Hs).map(([i,e])=>{let t=F.build[i],n=e.cost[t];return vs(e.icon,`<b>${e.name}</b>${e.says[t]}<br>${Tx(t,e.cost.length)}`,`<button data-build="${i}" ${n===void 0||F.amber<n?"disabled":""}>${n===void 0?"Best!":n+" \u{1F536}"}</button>`)}).join("")+'<p class="hint">Find amber by beating bigger rivals and finishing missions.</p>',"home")}function Ex(){qr("Raptor Ridge",'<div class="map">'+it.slice().reverse().map(i=>{let e=i.i<=F.gates,t=L.area===i.i,n=gp(i.i),s=zs[i.i].length;return`<div class="area ${i.id} ${e?"":"locked"}"><div class="aIc">${e?i.icon:'<img class="ui" src="ui/gate.webp" alt="Locked">'}</div><div class="mid"><b>${i.name}</b>${e?`\u2B50 ${n}/${s}${F.beaten.includes(i.boss)?" \u{1F3C6}":""}${t?" <em>You are here</em>":""}`:`Beat ${cs[it[i.i-1].boss].name} to open the gate`}</div>${e?`<div class="btns"><button data-go="${i.i}">${i.i?"\u26FA":"\u{1F3E0}"} Go</button>${F.beaten.includes(i.boss)?`<button data-boss="${i.i}">\u{1F451} Again</button>`:""}</div>`:""}</div>`}).join("")+"</div>","map")}function Dp(i,e){Ja();let t=Te("hop");t.classList.add("on"),Oe.hop();let n=ds(e),s=()=>{Rh(i,e),L.area=n;for(let r in Vt)r==="freeze"&&delete Vt[r];setTimeout(()=>t.classList.remove("on"),250),ht.burst(i,1,e,{n:40,colors:Wi,speed:6,up:8,time:1,size:1.2})};bi=!0,Promise.all([Vr(n),new Promise(r=>setTimeout(r,kn?0:450))]).then(()=>{bi=!1,s()}),kn&&(bi=!1,s())}function Pl(){qr("Settings",vs("\u{1F39A}\uFE0F",`<b>How hard</b>${Zn[F.diff].name}`,'<button id="diffBtn">Change</button>')+vs(gt.db.sound?"\u{1F50A}":"\u{1F507}","<b>Sound</b>",`<button id="muteBtn">${gt.db.sound?"On":"Off"}</button>`)+vs("\u{1F52D}",`<b>View</b>${["Close","Normal","Far"][gt.db.view+1]}`,'<button id="viewBtn">Change</button>')+vs("\u{1F4BE}","<b>Your games</b>Saved by itself as you play",'<button id="gamesBtn">Go back</button>')+`<p class="hint">Drag anywhere to run. Hold a second finger to sprint. <br><span id="version">${window.Update&&window.Update.about()||Te("ver").textContent}</span></p>`,"menu")}Te("panelBody").addEventListener("click",i=>{let e=i.target.closest("button");if(!e||e.disabled)return;let t=e.dataset;if(t.u){let n=gl.find(a=>a.id===t.u),s=Ae.cost(n);if(F.food<s)return;F.food-=s;let r=Ae.maxHp();F.upg[n.id]++,n.id==="health"&&(F.hp=Math.min(Ae.maxHp(),F.hp+Ae.maxHp()-r+Ae.maxHp()*.2)),Oe.grow(),ht.burst(L.x,.3,L.z,{n:22,colors:["#6fe36a","#d8ffb0","#fff6b0"],speed:.6,up:6,time:1,size:1.1,g:-1,ring:1.4}),js("grow"),_x(),Lp(),wx(),$a(),nn()}else if(t.build){let n=t.build,s=Hs[n].cost[F.build[n]];if(!(F.amber>=s))return;F.amber-=s,F.build[n]++,Oe.build(),Ka(14),Ax(),js("build"),Np(),$a(),nn()}else if(t.train){let n=t.train,s=Nr[F.train[n]||0];if(!(F.crystals>=s))return;F.crystals-=s,F.train[n]=(F.train[n]||0)+1,Oe.evolve(),js("train"),Il(),$a(),nn()}else if(t.out){let n=t.out;if(F.out.includes(n))F.out=F.out.filter(s=>s!==n);else if(F.out.length<Ae.slots())F.out.push(n);else return;Vs([n]).then(wh),Oe.chirp(),Il(),nn()}else if(t.dress)Jn(t.dress);else if(e.id==="packBack")Il();else if(t.name){let n=Jn.k,s=ka.indexOf(gh(n));Ms(n).name=ka[(s+ +t.name+ka.length)%ka.length],Jn(n),nn()}else if(t.hat!==void 0)Ms(Jn.k).hat=t.hat||null,$0(Jn.k),Oe.coin(),Jn(Jn.k),nn();else if(t.colour)Ms(Jn.k).colour=t.colour,$0(Jn.k),Oe.twinkle(5),Jn(Jn.k),nn();else if(t.go){let n=it[+t.go].camp;Dp(n.x,n.z+5)}else t.boss?Mx(+t.boss):e.id==="diffBtn"?(F.diff=(F.diff+1)%3,oi.forEach(n=>{let s=n.hp/n.maxHp;n.maxHp=n.k.hp*Zn[F.diff].hp,n.hp=s*n.maxHp}),Pl(),nn()):e.id==="muteBtn"?(gt.db.sound=!gt.db.sound,gt.put(),Pl(),Oe.coin()):e.id==="viewBtn"?(gt.db.view=gt.db.view===1?-1:gt.db.view+1,gt.put(),Pl()):e.id==="gamesBtn"&&(nn(),location.reload())});Te("growBtn").addEventListener("click",Lp);Te("packBtn").addEventListener("click",Il);Te("homeBtn").addEventListener("click",Np);Te("mapBtn").addEventListener("click",Ex);Te("menuBtn").addEventListener("click",Pl);function Ax(){for(let i=gs.length-1;i>=0;i--)gs[i].home&&(xt.remove(gs[i].g),gs.splice(i,1));for(let i=0;i<F.build.nests;i++)gs.push({g:xh([Nt(-13,3),Nt(-11,-7),Nt(3,14)][i],2,null),home:!0});if(Gi.body.color.set(["#cfd6dc","#bfe0ff","#b8f0c0","#ffe08a","#ffb4d8","#d0b0ff","#ffcf3a"][F.build.bot]),F.build.look){let i=new vt,e=new pt({color:"#8a5e36"}),t=2.5+F.build.look*1.1;for(let[r,a]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let o=new ze(new Ct(.13,.17,t,6),e);o.position.set(r,t/2,a),i.add(o)}let n=new ze(new en(2.7,.2,2.7),e);n.position.y=t;let s=new ze(new An(2.2,1.4,4),new pt({color:"#e8574a"}));s.rotation.y=Math.PI/4,s.position.y=t+2.4,i.add(n,s);for(let r of[-1,1]){let a=new ze(new Ct(.09,.09,1.7,6),e);a.position.set(r,t+.9,1),i.add(a)}i.position.set(17,0,7),xt.add(i),gs.push({g:i,home:!0})}}var ix=0,hp=0,fp=0,dp=0,uh=0,pp=0;function iw(){let i=n=>(Math.random()-.5)*n,e=(n,s,r,a,o={})=>ht.burst(n,s,r,{n:1,colors:a,speed:.2,up:.8,time:.8,size:1,g:-.5,...o}),t=n=>Math.abs(n.z-L.z)<36;for(let n of Za)!n.taken&&t(n)&&e(n.x+i(1.4),.6+Math.random()*1.6,n.z+i(1.4),Tp);for(let n of Rl)n.sp.visible&&t(n)&&e(n.x+i(1.6),.5+Math.random()*1.6,n.z+i(1.6),Hi);for(let n of oi)n.gold&&n.alive&&t(n)&&e(n.x+i(3),1+Math.random()*2.5,n.z+i(3),Hi,{size:1.2});for(let n of gs)n.spin&&t(n.g.position)&&e(n.g.position.x+i(1.6),1+Math.random()*1.6,n.g.position.z+i(1.6),Hi);for(let n of Mn)n&&n.camp&&t(n.camp.fire)&&e(n.camp.fire.x+i(.7),.5,n.camp.fire.z+i(.7),["#ff7a2a","#ffc84a"],{up:3,size:1.5,n:2});Ss.night>.4&&Math.random()<.8&&e(L.x+i(34),.6+Math.random()*2,L.z+i(40),L.area===3?["#ffb04a"]:["#e8ff8a","#fff6a0"],{time:2.2,speed:1,up:.3,size:.8,g:0}),L.area!==3&&Math.random()<.4&&e(L.x+i(30),6+Math.random()*3,L.z+i(30),[["#7ecb4a","#e8b84a"],["#ffdca0","#e8b070"],["#8ae08a","#c8f0a0"]][L.area],{speed:1.5,up:-.4,time:3.2,size:.45,g:1.1,puff:!0}),Object.keys(Vt).length&&ht.burst(L.x,.4,L.z,{n:1,colors:Wi,speed:.5,up:2.5,time:.7,size:.9,g:-1,ring:1})}function Rx(i){if(ws>0&&(ws-=i),!bi){for(let t=ph.length-1;t>=0;t--)(ph[t].t-=i)<=0&&ph.splice(t,1)[0].fn();Mh(i),mp(i),B1(i,performance.now()),X1(i),q1(i),Y1(i),$1(i),xp(i),Z1(i),K1(i),F.x=L.x,F.z=L.z,F.time=Ss.time;let e=Xi();e&&e.s.ready&&(dh+=i,dh>5&&(dh=0,Ip())),dp-=i,dp<=0&&(dp=.22,iw())}if(Ss.update(bi?0:i,it[L.area],L,Ks.domElement.height),ht.update(i,Ks.domElement.height*1.45),Ch(i),hp-=i,hp<=0){hp=.1,_x();let e=Xi();(e?e.a+":"+e.s.i:"")!==er.key&&er(),$a()}window.__noDraw||(nw(i),Ks.render(xt,xs))}function Cx(i){requestAnimationFrame(Cx);let e=Math.min(.05,(i-ix)/1e3||.016);if(ix=i,!!Wr&&(Rx(e),!document.hidden&&(bi||(fp+=e,fp>6&&(fp=0,nn())),uh+=e,pp++,uh>3))){let t=pp/uh;if(uh=pp=0,t<42&&kr>1&&!bi){kr=Math.max(1,kr-.25);try{localStorage.setItem("raptor-ridge-sharp",kr)}catch{}wp()}}}document.addEventListener("visibilitychange",()=>{document.hidden&&Wr&&nn()});window.addEventListener("pagehide",()=>{Wr&&nn()});var bh=null;function vp(){Te("startBody").innerHTML=`<p class="ask">Who is playing?</p><div class="players">${V0.map(i=>{let e=gt.games(i).length;return`<button data-p="${i}">${Gr(i)}${e?"<em>\u2B50</em>":""}</button>`}).join("")}</div>`,bh=null}function Al(i){bh=i;let e=gt.games(i);if(!e.length)return Ix(i);Te("startBody").innerHTML=`<div class="who">${Gr(i)}<button class="link" data-act="back">Not you?</button></div><div class="games">`+e.map((t,n)=>{let s=bp(t.S),r=s.gates;return`<div class="game"><button class="play" data-play="${t.id}"><span>\u25B6</span><span class="gm"><b>${it[r].icon} ${it[r].name}</b><small>Level ${Sp(s)} \xB7 \u2B50 ${s.mis.reduce((a,o)=>a+o.i,0)} \xB7 ${Zn[s.diff].name}</small></span></button><button class="sq" data-act="copy" data-id="${t.id}" aria-label="Copy">\u{1F4C4}</button><button class="sq" data-act="file" data-id="${t.id}" aria-label="Save to a file">\u{1F4BE}</button><button class="sq" data-act="del" data-id="${t.id}" aria-label="Delete">\u{1F5D1}\uFE0F</button></div>`}).join("")+`</div><div class="gameBtns">${e.length<6?'<button data-act="new">\u2795 New game</button>':""}<button data-act="open">\u{1F4C2} Open a file</button></div>`}function Ix(i){Te("startBody").innerHTML=`<div class="who">${Gr(i)}<button class="link" data-act="back">Not you?</button></div><div id="diffs"><button data-d="0"><span><img class="ui" src="ui/egg1.webp" alt=""></span><b>Easy</b></button><button data-d="1"><span><img class="ui" src="ui/pack.webp" alt=""></span><b>Medium</b></button><button data-d="2"><span><img class="ui" src="ui/power.webp" alt=""></span><b>Hard</b></button></div>${gt.games(i).length?"":'<div class="gameBtns"><button data-act="open">\u{1F4C2} Open a file</button></div>'}`}Te("startBody").addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset,n=bh;if(t.p)bh=t.p,Al(t.p);else if(t.act==="back")vp();else if(t.act==="new")Ix(n);else if(t.act==="copy")gt.copy(n,t.id),Al(n);else if(t.act==="file")gt.file(n,t.id);else if(t.act==="del")e.classList.contains("sure")?(gt.remove(n,t.id),gt.games(n).length?Al(n):vp()):(e.classList.add("sure"),e.textContent="Sure?",setTimeout(()=>{e.classList.remove("sure"),e.textContent="\u{1F5D1}\uFE0F"},3e3));else if(t.act==="open"){let s=Te("file");s.value="",s.onchange=async()=>{s.files[0]&&await gt.open(n,s.files[0])?Al(n):sx("That file did not open as a saved game.")},s.click()}else if(t.play)rx(n,t.play);else if(t.d!==void 0){let s=gt.add(n,Sh(+t.d));s?rx(n,s.id):sx("This player has six saved games already. Delete one first.")}});function sx(i){let e=Te("loading");e.textContent=i,e.classList.remove("hidden"),setTimeout(()=>e.classList.add("hidden"),3500)}var rx=(i,e)=>sw(i,e).catch(t=>{Trouble.tell("Something went wrong while the game was starting.",t.message),console.error(t)});async function sw(i,e){let t=gt.find(i,e);F=bp(t.S),hh={p:i,id:e},Te("startBody").classList.add("hidden"),Te("loading").classList.remove("hidden"),Te("loading").textContent="Waking the dinosaurs\u2026",await Vs([tn[F.form].skin,...F.friends]),tn[F.form+1]&&Vs([tn[F.form+1].skin]),ds(Mi(F.z,Zt.minZ,Zt.maxZ))>F.gates&&(F.x=0,F.z=6),Px(),await Vr(L.area),await rw(6e3),nn(),Lx()}var Up={n:0};ul.onStart=(i,e,t)=>Up.n=t-e;ul.onProgress=(i,e,t)=>Up.n=t-e;async function rw(i){let e=performance.now()+i;for(;Up.n>0&&performance.now()<e;)await new Promise(t=>setTimeout(t,60))}function Px(){L={x:F.x,z:F.z,rot:Math.PI,moving:!1,hitT:0,target:null,hurtT:0,d:null,r:1,area:ds(F.z)},Ap(),Ss.time=F.time,Mh.at=L.area,xh(Vi.nest,3.6),Vi.nests.forEach(i=>xh(i,2.6,"#fff0b8")),ox=N1(Vi.farm),Gi=D1(),Gi.x=L.x+3,Gi.z=L.z+2,Xs=_h(),Xs.visible=!1,xt.add(Xs),O1(),F.beaten.forEach(i=>cx(it.findIndex(e=>e.boss===i))),Ax(),wh(),Rh(L.x,L.z)}function Lx(){Te("start").classList.add("hidden"),Te("hud").classList.remove("hidden"),Wr=!0,bi=!1,er(),$a(),Ch(0,!0),Xi()&&F.mis[0].i===0&&F.mis[0].p===0&&Xr("Drag to run!","Bump into rivals and follow the arrow")}async function aw(){await L0(i=>Te("loading").textContent=`Waking the dinosaurs\u2026 ${Math.round(i*100)}%`),kn&&await Vs([...tn.map(i=>i.skin),...Object.keys($n),...Object.keys(ml),...Object.keys(cs)]),Te("loading").classList.add("hidden"),gt.db.last&&gt.find(gt.db.last.p,gt.db.last.id)?Al(gt.db.last.p):vp(),kn||requestAnimationFrame(Cx),window.__game={info:Ks.info,stick:Gt,keys:Ln,stat:Ae,step:i=>{Wr&&Rx(i)},land:Mn,creatures:oi,pals:vn,pieces:_s,eggs:Za,spots:Vi,attackHit:vi,giveBoost:Pp,missionTarget:Sx,curMission:Xi,claim:Ip,missionEvent:js,needArea:Vr,moveTo:Rh,openGate:mx,hopTo:Dp,rematch:Mx,special:vx,sky:Ss,updateCamera:Ch,openMap:Ex,openPack:Il,openDress:Jn,openHome:Np,openGrow:Lp,openMenu:Pl,closePanel:Ja,boosts:Vt,get S(){return F},get leader(){return L},get paused(){return bi},start(i=1,e={}){F=bp(Object.assign(Sh(i),e)),Px(),Vr(L.area),Lx()}},window.__ready=!0,Trouble.clear()}aw().catch(i=>{Trouble.tell("Something went wrong while the game was starting.",i.message),console.error(i)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
