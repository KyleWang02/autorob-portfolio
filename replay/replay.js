/* RX-200 dance replay. three.js (MIT, see LICENSE-three.txt); RX-200 model by Trossen Robotics (BSD-3-Clause, see LICENSE-rx200.txt). */
(()=>{var Wo=0,Ta=1,Jo=2;var Da=1,er=2,Zt=3,cn=0,Mt=1,qt=2,dn=0,Gn=1,Qa=2,Ra=3,Fa=4,Ko=5,yn=100,Xo=101,jo=102,Zo=103,qo=104,$o=200,eA=201,tA=202,nA=203,Ds=204,Qs=205,iA=206,sA=207,rA=208,aA=209,oA=210,AA=211,cA=212,lA=213,hA=214,tr=0,nr=1,ir=2,On=3,sr=4,rr=5,ar=6,or=7,Ua=0,uA=1,dA=2,fn=0,fA=1,pA=2,gA=3,mA=4,BA=5,wA=6,EA=7;var Pa=300,Vn=301,Yn=302,Ar=303,cr=304,is=306,Rs=1e3,_n=1001,Fs=1002,Pt=1003,xA=1004;var ss=1005;var zt=1006,lr=1007;var Tn=1008;var Wt=1009,La=1010,Ha=1011,Mi=1012,hr=1013,Dn=1014,$t=1015,Ci=1016,ur=1017,dr=1018,vi=1020,Ga=35902,Oa=35899,Na=1021,ka=1022,Lt=1023,ui=1026,_i=1027,za=1028,fr=1029,Va=1030,pr=1031;var gr=1033,rs=33776,as=33777,os=33778,As=33779,mr=35840,Br=35841,wr=35842,Er=35843,xr=36196,Mr=37492,Cr=37496,vr=37808,_r=37809,yr=37810,Sr=37811,br=37812,Ir=37813,Tr=37814,Dr=37815,Qr=37816,Rr=37817,Fr=37818,Ur=37819,Pr=37820,Lr=37821,Hr=36492,Gr=36494,Or=36495,Nr=36283,kr=36284,zr=36285,Vr=36286;var Hi=2300,Us=2301,Ts=2302,Ma=2400,Ca=2401,va=2402;var MA=3200,CA=3201;var Ya=0,vA=1,pn="",bt="srgb",Nn="srgb-linear",Gi="linear",Xe="srgb";var Hn=7680;var _a=519,_A=512,yA=513,SA=514,Wa=515,bA=516,IA=517,TA=518,DA=519,ya=35044;var Ja="300 es",Nt=2e3,Oi=2001;var ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yo=1234567,Pi=Math.PI/180,di=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ft[i&255]+ft[i>>8&255]+ft[i>>16&255]+ft[i>>24&255]+"-"+ft[e&255]+ft[e>>8&255]+"-"+ft[e>>16&15|64]+ft[e>>24&255]+"-"+ft[t&63|128]+ft[t>>8&255]+"-"+ft[t>>16&255]+ft[t>>24&255]+ft[n&255]+ft[n>>8&255]+ft[n>>16&255]+ft[n>>24&255]).toLowerCase()}function Oe(i,e,t){return Math.max(e,Math.min(t,i))}function Ka(i,e){return(i%e+e)%e}function bc(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ic(i,e,t){return i!==e?(t-i)/(e-i):0}function Li(i,e,t){return(1-t)*i+t*e}function Tc(i,e,t,n){return Li(i,e,1-Math.exp(-t*n))}function Dc(i,e=1){return e-Math.abs(Ka(i,e*2)-e)}function Qc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fc(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Uc(i,e){return i+Math.random()*(e-i)}function Pc(i){return i*(.5-Math.random())}function Lc(i){i!==void 0&&(yo=i);let e=yo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hc(i){return i*Pi}function Gc(i){return i*di}function Oc(i){return(i&i-1)===0&&i!==0}function Nc(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zc(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),A=r((e+n)/2),l=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*l,c*u,c*d,o*A);break;case"YZY":i.set(c*d,o*l,c*u,o*A);break;case"ZXZ":i.set(c*u,c*d,o*l,o*A);break;case"XZX":i.set(o*l,c*m,c*f,o*A);break;case"YXY":i.set(c*f,o*l,c*m,o*A);break;case"ZYZ":i.set(c*m,c*f,o*l,o*A);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xa={DEG2RAD:Pi,RAD2DEG:di,generateUUID:yi,clamp:Oe,euclideanModulo:Ka,mapLinear:bc,inverseLerp:Ic,lerp:Li,damp:Tc,pingpong:Dc,smoothstep:Qc,smootherstep:Rc,randInt:Fc,randFloat:Uc,randFloatSpread:Pc,seededRandom:Lc,degToRad:Hc,radToDeg:Gc,isPowerOfTwo:Oc,ceilPowerOfTwo:Nc,floorPowerOfTwo:kc,setQuaternionFromProperEuler:zc,normalize:Et,denormalize:li},Ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],A=n[s+1],l=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],w=r[a+3];if(o===0){e[t+0]=c,e[t+1]=A,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=w;return}if(u!==w||c!==d||A!==f||l!==m){let p=1-o,h=c*d+A*f+l*m+u*w,y=h>=0?1:-1,_=1-h*h;if(_>Number.EPSILON){let I=Math.sqrt(_),S=Math.atan2(I,h*y);p=Math.sin(p*S)/I,o=Math.sin(o*S)/I}let C=o*y;if(c=c*p+d*C,A=A*p+f*C,l=l*p+m*C,u=u*p+w*C,p===1-o){let I=1/Math.sqrt(c*c+A*A+l*l+u*u);c*=I,A*=I,l*=I,u*=I}}e[t]=c,e[t+1]=A,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],A=n[s+2],l=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+l*u+c*f-A*d,e[t+1]=c*m+l*d+A*u-o*f,e[t+2]=A*m+l*f+o*d-c*u,e[t+3]=l*m-o*u-c*d-A*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,A=o(n/2),l=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*l*u+A*f*m,this._y=A*f*u-d*l*m,this._z=A*l*m+d*f*u,this._w=A*l*u-d*f*m;break;case"YXZ":this._x=d*l*u+A*f*m,this._y=A*f*u-d*l*m,this._z=A*l*m-d*f*u,this._w=A*l*u+d*f*m;break;case"ZXY":this._x=d*l*u-A*f*m,this._y=A*f*u+d*l*m,this._z=A*l*m+d*f*u,this._w=A*l*u-d*f*m;break;case"ZYX":this._x=d*l*u-A*f*m,this._y=A*f*u+d*l*m,this._z=A*l*m-d*f*u,this._w=A*l*u+d*f*m;break;case"YZX":this._x=d*l*u+A*f*m,this._y=A*f*u+d*l*m,this._z=A*l*m-d*f*u,this._w=A*l*u-d*f*m;break;case"XZY":this._x=d*l*u-A*f*m,this._y=A*f*u-d*l*m,this._z=A*l*m+d*f*u,this._w=A*l*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],A=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-A)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(l-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+A)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-A)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+A)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,A=t._z,l=t._w;return this._x=n*l+a*o+s*A-r*c,this._y=s*l+a*c+r*o-n*A,this._z=r*l+a*A+n*c-s*o,this._w=a*l-n*o-s*c-r*A,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let A=Math.sqrt(c),l=Math.atan2(A,o),u=Math.sin((1-t)*l)/A,d=Math.sin(t*l)/A;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(So.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(So.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,A=2*(a*s-o*n),l=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*A+a*u-o*l,this.y=n+c*l+o*A-r*u,this.z=s+c*u+r*l-a*A,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ea=new P,So=new hn,Fe=class i{constructor(e,t,n,s,r,a,o,c,A){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,A)}set(e,t,n,s,r,a,o,c,A){let l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],A=n[1],l=n[4],u=n[7],d=n[2],f=n[5],m=n[8],w=s[0],p=s[3],h=s[6],y=s[1],_=s[4],C=s[7],I=s[2],S=s[5],D=s[8];return r[0]=a*w+o*y+c*I,r[3]=a*p+o*_+c*S,r[6]=a*h+o*C+c*D,r[1]=A*w+l*y+u*I,r[4]=A*p+l*_+u*S,r[7]=A*h+l*C+u*D,r[2]=d*w+f*y+m*I,r[5]=d*p+f*_+m*S,r[8]=d*h+f*C+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],A=e[7],l=e[8];return t*a*l-t*o*A-n*r*l+n*o*c+s*r*A-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],A=e[7],l=e[8],u=l*a-o*A,d=o*c-l*r,f=A*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/m;return e[0]=u*w,e[1]=(s*A-l*n)*w,e[2]=(o*n-s*a)*w,e[3]=d*w,e[4]=(l*t-s*c)*w,e[5]=(s*r-o*t)*w,e[6]=f*w,e[7]=(n*c-A*t)*w,e[8]=(a*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),A=Math.sin(r);return this.set(n*c,n*A,-n*(c*a+A*o)+a+e,-s*A,s*c,-s*(-A*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ta.makeScale(e,t)),this}rotate(e){return this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ta=new Fe;function ja(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ni(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function QA(){let i=Ni("canvas");return i.style.display="block",i}var bo={};function fi(i){i in bo||(bo[i]=!0,console.warn(i))}function RA(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Io=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),To=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vc(){let i={enabled:!0,workingColorSpace:Nn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xe&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pn?Gi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nn]:{primaries:e,whitePoint:n,transfer:Gi,toXYZ:Io,fromXYZ:To,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:Xe,toXYZ:Io,fromXYZ:To,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var ze=Vc();function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qn,Ps=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qn===void 0&&(qn=Ni("canvas")),qn.width=e.width,qn.height=e.height;let s=qn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ni("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=An(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(An(t[n]/255)*255):t[n]=An(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yc=0,pi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(na(s[a].image)):r.push(na(s[a]))}else r=na(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function na(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ps.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wc=0,ia=new P,Tt=class i extends ln{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_n,s=_n,r=zt,a=Tn,o=Lt,c=Wt,A=i.DEFAULT_ANISOTROPY,l=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=yi(),this.name="",this.source=new pi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=A,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ia).x}get height(){return this.source.getSize(ia).y}get depth(){return this.source.getSize(ia).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Pa;Tt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,A=c[0],l=c[4],u=c[8],d=c[1],f=c[5],m=c[9],w=c[2],p=c[6],h=c[10];if(Math.abs(l-d)<.01&&Math.abs(u-w)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+w)<.1&&Math.abs(m+p)<.1&&Math.abs(A+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(A+1)/2,C=(f+1)/2,I=(h+1)/2,S=(l+d)/4,D=(u+w)/4,U=(m+p)/4;return _>C&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=D/n):C>I?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=S/s,r=U/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=D/r,s=U/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-w)*(u-w)+(d-l)*(d-l));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-w)/y,this.z=(d-l)/y,this.w=Math.acos((A+f+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ls=class extends ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Tt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Ls{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ki=class extends Tt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hs=class extends Tt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ht.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ht.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ht.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ht):Ht.fromBufferAttribute(r,a),Ht.applyMatrix4(e.matrixWorld),this.expandByPoint(Ht);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),us.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),us.copy(n.boundingBox)),us.applyMatrix4(e.matrixWorld),this.union(us)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ht),Ht.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qi),ds.subVectors(this.max,Qi),$n.subVectors(e.a,Qi),ei.subVectors(e.b,Qi),ti.subVectors(e.c,Qi),Bn.subVectors(ei,$n),wn.subVectors(ti,ei),Fn.subVectors($n,ti);let t=[0,-Bn.z,Bn.y,0,-wn.z,wn.y,0,-Fn.z,Fn.y,Bn.z,0,-Bn.x,wn.z,0,-wn.x,Fn.z,0,-Fn.x,-Bn.y,Bn.x,0,-wn.y,wn.x,0,-Fn.y,Fn.x,0];return!sa(t,$n,ei,ti,ds)||(t=[1,0,0,0,1,0,0,0,1],!sa(t,$n,ei,ti,ds))?!1:(fs.crossVectors(Bn,wn),t=[fs.x,fs.y,fs.z],sa(t,$n,ei,ti,ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ht).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ht).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nn=[new P,new P,new P,new P,new P,new P,new P,new P],Ht=new P,us=new Sn,$n=new P,ei=new P,ti=new P,Bn=new P,wn=new P,Fn=new P,Qi=new P,ds=new P,fs=new P,Un=new P;function sa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Un.fromArray(i,r);let o=s.x*Math.abs(Un.x)+s.y*Math.abs(Un.y)+s.z*Math.abs(Un.z),c=e.dot(Un),A=t.dot(Un),l=n.dot(Un);if(Math.max(-Math.max(c,A,l),Math.min(c,A,l))>o)return!1}return!0}var Jc=new Sn,Ri=new P,ra=new P,gi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jc.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ri.subVectors(e,this.center);let t=Ri.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ri,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ri.copy(e.center).add(ra)),this.expandByPoint(Ri.copy(e.center).sub(ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sn=new P,aa=new P,ps=new P,En=new P,oa=new P,gs=new P,Aa=new P,Gs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sn.copy(this.origin).addScaledVector(this.direction,t),sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){aa.copy(e).add(t).multiplyScalar(.5),ps.copy(t).sub(e).normalize(),En.copy(this.origin).sub(aa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ps),o=En.dot(this.direction),c=-En.dot(ps),A=En.lengthSq(),l=Math.abs(1-a*a),u,d,f,m;if(l>0)if(u=a*c-o,d=a*o-c,m=r*l,u>=0)if(d>=-m)if(d<=m){let w=1/l;u*=w,d*=w,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+A}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+A;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+A;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+A):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+A):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+A);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(aa).addScaledVector(ps,d),f}intersectSphere(e,t){sn.subVectors(e.center,this.origin);let n=sn.dot(this.direction),s=sn.dot(sn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,A=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return A>=0?(n=(e.min.x-d.x)*A,s=(e.max.x-d.x)*A):(n=(e.max.x-d.x)*A,s=(e.min.x-d.x)*A),l>=0?(r=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,sn)!==null}intersectTriangle(e,t,n,s,r){oa.subVectors(t,e),gs.subVectors(n,e),Aa.crossVectors(oa,gs);let a=this.direction.dot(Aa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;En.subVectors(this.origin,e);let c=o*this.direction.dot(gs.crossVectors(En,gs));if(c<0)return null;let A=o*this.direction.dot(oa.cross(En));if(A<0||c+A>a)return null;let l=-o*En.dot(Aa);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,a,o,c,A,l,u,d,f,m,w,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,A,l,u,d,f,m,w,p)}set(e,t,n,s,r,a,o,c,A,l,u,d,f,m,w,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=A,h[6]=l,h[10]=u,h[14]=d,h[3]=f,h[7]=m,h[11]=w,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ni.setFromMatrixColumn(e,0).length(),r=1/ni.setFromMatrixColumn(e,1).length(),a=1/ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),A=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*l,f=a*u,m=o*l,w=o*u;t[0]=c*l,t[4]=-c*u,t[8]=A,t[1]=f+m*A,t[5]=d-w*A,t[9]=-o*c,t[2]=w-d*A,t[6]=m+f*A,t[10]=a*c}else if(e.order==="YXZ"){let d=c*l,f=c*u,m=A*l,w=A*u;t[0]=d+w*o,t[4]=m*o-f,t[8]=a*A,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=f*o-m,t[6]=w+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*l,f=c*u,m=A*l,w=A*u;t[0]=d-w*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*l,t[9]=w-d*o,t[2]=-a*A,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*l,f=a*u,m=o*l,w=o*u;t[0]=c*l,t[4]=m*A-f,t[8]=d*A+w,t[1]=c*u,t[5]=w*A+d,t[9]=f*A-m,t[2]=-A,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*A,m=o*c,w=o*A;t[0]=c*l,t[4]=w-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-A*l,t[6]=f*u+m,t[10]=d-w*u}else if(e.order==="XZY"){let d=a*c,f=a*A,m=o*c,w=o*A;t[0]=c*l,t[4]=-u,t[8]=A*l,t[1]=d*u+w,t[5]=a*l,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*l,t[10]=w*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kc,e,Xc)}lookAt(e,t,n){let s=this.elements;return yt.subVectors(e,t),yt.lengthSq()===0&&(yt.z=1),yt.normalize(),xn.crossVectors(n,yt),xn.lengthSq()===0&&(Math.abs(n.z)===1?yt.x+=1e-4:yt.z+=1e-4,yt.normalize(),xn.crossVectors(n,yt)),xn.normalize(),ms.crossVectors(yt,xn),s[0]=xn.x,s[4]=ms.x,s[8]=yt.x,s[1]=xn.y,s[5]=ms.y,s[9]=yt.y,s[2]=xn.z,s[6]=ms.z,s[10]=yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],A=n[12],l=n[1],u=n[5],d=n[9],f=n[13],m=n[2],w=n[6],p=n[10],h=n[14],y=n[3],_=n[7],C=n[11],I=n[15],S=s[0],D=s[4],U=s[8],x=s[12],E=s[1],T=s[5],H=s[9],N=s[13],z=s[2],Y=s[6],W=s[10],ie=s[14],O=s[3],ae=s[7],he=s[11],Ee=s[15];return r[0]=a*S+o*E+c*z+A*O,r[4]=a*D+o*T+c*Y+A*ae,r[8]=a*U+o*H+c*W+A*he,r[12]=a*x+o*N+c*ie+A*Ee,r[1]=l*S+u*E+d*z+f*O,r[5]=l*D+u*T+d*Y+f*ae,r[9]=l*U+u*H+d*W+f*he,r[13]=l*x+u*N+d*ie+f*Ee,r[2]=m*S+w*E+p*z+h*O,r[6]=m*D+w*T+p*Y+h*ae,r[10]=m*U+w*H+p*W+h*he,r[14]=m*x+w*N+p*ie+h*Ee,r[3]=y*S+_*E+C*z+I*O,r[7]=y*D+_*T+C*Y+I*ae,r[11]=y*U+_*H+C*W+I*he,r[15]=y*x+_*N+C*ie+I*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],A=e[13],l=e[2],u=e[6],d=e[10],f=e[14],m=e[3],w=e[7],p=e[11],h=e[15];return m*(+r*c*u-s*A*u-r*o*d+n*A*d+s*o*f-n*c*f)+w*(+t*c*f-t*A*d+r*a*d-s*a*f+s*A*l-r*c*l)+p*(+t*A*u-t*o*f-r*a*u+n*a*f+r*o*l-n*A*l)+h*(-s*o*l-t*c*u+t*o*d+s*a*u-n*a*d+n*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],A=e[7],l=e[8],u=e[9],d=e[10],f=e[11],m=e[12],w=e[13],p=e[14],h=e[15],y=u*p*A-w*d*A+w*c*f-o*p*f-u*c*h+o*d*h,_=m*d*A-l*p*A-m*c*f+a*p*f+l*c*h-a*d*h,C=l*w*A-m*u*A+m*o*f-a*w*f-l*o*h+a*u*h,I=m*u*c-l*w*c-m*o*d+a*w*d+l*o*p-a*u*p,S=t*y+n*_+s*C+r*I;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/S;return e[0]=y*D,e[1]=(w*d*r-u*p*r-w*s*f+n*p*f+u*s*h-n*d*h)*D,e[2]=(o*p*r-w*c*r+w*s*A-n*p*A-o*s*h+n*c*h)*D,e[3]=(u*c*r-o*d*r-u*s*A+n*d*A+o*s*f-n*c*f)*D,e[4]=_*D,e[5]=(l*p*r-m*d*r+m*s*f-t*p*f-l*s*h+t*d*h)*D,e[6]=(m*c*r-a*p*r-m*s*A+t*p*A+a*s*h-t*c*h)*D,e[7]=(a*d*r-l*c*r+l*s*A-t*d*A-a*s*f+t*c*f)*D,e[8]=C*D,e[9]=(m*u*r-l*w*r-m*n*f+t*w*f+l*n*h-t*u*h)*D,e[10]=(a*w*r-m*o*r+m*n*A-t*w*A-a*n*h+t*o*h)*D,e[11]=(l*o*r-a*u*r-l*n*A+t*u*A+a*n*f-t*o*f)*D,e[12]=I*D,e[13]=(l*w*s-m*u*s+m*n*d-t*w*d-l*n*p+t*u*p)*D,e[14]=(m*o*s-a*w*s-m*n*c+t*w*c+a*n*p-t*o*p)*D,e[15]=(a*u*s-l*o*s+l*n*c-t*u*c-a*n*d+t*o*d)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,A=r*a,l=r*o;return this.set(A*a+n,A*o-s*c,A*c+s*o,0,A*o+s*c,l*o+n,l*c-s*a,0,A*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,A=r+r,l=a+a,u=o+o,d=r*A,f=r*l,m=r*u,w=a*l,p=a*u,h=o*u,y=c*A,_=c*l,C=c*u,I=n.x,S=n.y,D=n.z;return s[0]=(1-(w+h))*I,s[1]=(f+C)*I,s[2]=(m-_)*I,s[3]=0,s[4]=(f-C)*S,s[5]=(1-(d+h))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(m+_)*D,s[9]=(p-y)*D,s[10]=(1-(d+w))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ni.set(s[0],s[1],s[2]).length(),a=ni.set(s[4],s[5],s[6]).length(),o=ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gt.copy(this);let A=1/r,l=1/a,u=1/o;return Gt.elements[0]*=A,Gt.elements[1]*=A,Gt.elements[2]*=A,Gt.elements[4]*=l,Gt.elements[5]*=l,Gt.elements[6]*=l,Gt.elements[8]*=u,Gt.elements[9]*=u,Gt.elements[10]*=u,t.setFromRotationMatrix(Gt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Nt,c=!1){let A=this.elements,l=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,w;if(c)m=r/(a-r),w=a*r/(a-r);else if(o===Nt)m=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Oi)m=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return A[0]=l,A[4]=0,A[8]=d,A[12]=0,A[1]=0,A[5]=u,A[9]=f,A[13]=0,A[2]=0,A[6]=0,A[10]=m,A[14]=w,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Nt,c=!1){let A=this.elements,l=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,w;if(c)m=1/(a-r),w=a/(a-r);else if(o===Nt)m=-2/(a-r),w=-(a+r)/(a-r);else if(o===Oi)m=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return A[0]=l,A[4]=0,A[8]=0,A[12]=d,A[1]=0,A[5]=u,A[9]=0,A[13]=f,A[2]=0,A[6]=0,A[10]=m,A[14]=w,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ni=new P,Gt=new ct,Kc=new P(0,0,0),Xc=new P(1,1,1),xn=new P,ms=new P,yt=new P,Do=new ct,Qo=new hn,Vt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],A=s[5],l=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,A),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,A)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,A)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,A));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,A),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,A),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Do.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Do,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qo.setFromEuler(this),this.setFromQuaternion(Qo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER="XYZ";var zi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jc=0,Ro=new P,ii=new hn,rn=new ct,Bs=new P,Fi=new P,Zc=new P,qc=new hn,Fo=new P(1,0,0),Uo=new P(0,1,0),Po=new P(0,0,1),Lo={type:"added"},$c={type:"removed"},si={type:"childadded",child:null},ca={type:"childremoved",child:null},mt=class i extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Vt,n=new hn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Fe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(Fo,e)}rotateY(e){return this.rotateOnAxis(Uo,e)}rotateZ(e){return this.rotateOnAxis(Po,e)}translateOnAxis(e,t){return Ro.copy(e).applyQuaternion(this.quaternion),this.position.add(Ro.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fo,e)}translateY(e){return this.translateOnAxis(Uo,e)}translateZ(e){return this.translateOnAxis(Po,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bs.copy(e):Bs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Fi,Bs,this.up):rn.lookAt(Bs,Fi,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),ii.setFromRotationMatrix(rn),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lo),si.child=e,this.dispatchEvent(si),si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($c),ca.child=e,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lo),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,e,Zc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,qc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let A=0,l=c.length;A<l;A++){let u=c[A];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,A=this.material.length;c<A;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),A=a(e.textures),l=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),A.length>0&&(n.textures=A),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let A in o){let l=o[A];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};mt.DEFAULT_UP=new P(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ot=new P,an=new P,la=new P,on=new P,ri=new P,ai=new P,Ho=new P,ha=new P,ua=new P,da=new P,fa=new at,pa=new at,ga=new at,vn=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ot.subVectors(e,t),s.cross(Ot);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ot.subVectors(s,t),an.subVectors(n,t),la.subVectors(e,t);let a=Ot.dot(Ot),o=Ot.dot(an),c=Ot.dot(la),A=an.dot(an),l=an.dot(la),u=a*A-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(A*c-o*l)*d,m=(a*l-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,on)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,on.x),c.addScaledVector(a,on.y),c.addScaledVector(o,on.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return fa.setScalar(0),pa.setScalar(0),ga.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(pa,r.y),a.addScaledVector(ga,r.z),a}static isFrontFacing(e,t,n,s){return Ot.subVectors(n,t),an.subVectors(e,t),Ot.cross(an).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ot.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Ot.cross(an).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ri.subVectors(s,n),ai.subVectors(r,n),ha.subVectors(e,n);let c=ri.dot(ha),A=ai.dot(ha);if(c<=0&&A<=0)return t.copy(n);ua.subVectors(e,s);let l=ri.dot(ua),u=ai.dot(ua);if(l>=0&&u<=l)return t.copy(s);let d=c*u-l*A;if(d<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(n).addScaledVector(ri,a);da.subVectors(e,r);let f=ri.dot(da),m=ai.dot(da);if(m>=0&&f<=m)return t.copy(r);let w=f*A-c*m;if(w<=0&&A>=0&&m<=0)return o=A/(A-m),t.copy(n).addScaledVector(ai,o);let p=l*m-f*u;if(p<=0&&u-l>=0&&f-m>=0)return Ho.subVectors(r,s),o=(u-l)/(u-l+(f-m)),t.copy(s).addScaledVector(Ho,o);let h=1/(p+w+d);return a=w*h,o=d*h,t.copy(n).addScaledVector(ri,a).addScaledVector(ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},FA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},ws={h:0,s:0,l:0};function ma(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ze.workingColorSpace){if(e=Ka(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ma(a,r,e+1/3),this.g=ma(a,r,e),this.b=ma(a,r,e-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=FA[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=An(e.r),this.g=An(e.g),this.b=An(e.b),this}copyLinearToSRGB(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ze.workingToColorSpace(pt.copy(this),e),Math.round(Oe(pt.r*255,0,255))*65536+Math.round(Oe(pt.g*255,0,255))*256+Math.round(Oe(pt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.workingToColorSpace(pt.copy(this),t);let n=pt.r,s=pt.g,r=pt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,A,l=(o+a)/2;if(o===a)c=0,A=0;else{let u=a-o;switch(A=l<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=A,e.l=l,e}getRGB(e,t=ze.workingColorSpace){return ze.workingToColorSpace(pt.copy(this),t),e.r=pt.r,e.g=pt.g,e.b=pt.b,e}getStyle(e=bt){ze.workingToColorSpace(pt.copy(this),e);let t=pt.r,n=pt.g,s=pt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(ws);let n=Li(Mn.h,ws.h,t),s=Li(Mn.s,ws.s,t),r=Li(Mn.l,ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pt=new Ne;Ne.NAMES=FA;var el=0,un=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:el++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Gn,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ds,this.blendDst=Qs,this.blendEquation=yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=On,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_a,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hn,this.stencilZFail=Hn,this.stencilZPass=Hn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gn&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ds&&(n.blendSrc=this.blendSrc),this.blendDst!==Qs&&(n.blendDst=this.blendDst),this.blendEquation!==yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==On&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_a&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vi=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var lt=new P,Es=new Ye,tl=0,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ya,this.updateRanges=[],this.gpuType=$t,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Es.fromBufferAttribute(this,t),Es.applyMatrix3(e),this.setXY(t,Es.x,Es.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ya&&(e.usage=this.usage),e}};var Yi=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wi=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},nl=0,Ft=new ct,Ba=new mt,oi=new P,St=new Sn,Ui=new Sn,dt=new P,jt=class i extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nl++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ja(e)?Wi:Yi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ft.makeRotationFromQuaternion(e),this.applyMatrix4(Ft),this}rotateX(e){return Ft.makeRotationX(e),this.applyMatrix4(Ft),this}rotateY(e){return Ft.makeRotationY(e),this.applyMatrix4(Ft),this}rotateZ(e){return Ft.makeRotationZ(e),this.applyMatrix4(Ft),this}translate(e,t,n){return Ft.makeTranslation(e,t,n),this.applyMatrix4(Ft),this}scale(e,t,n){return Ft.makeScale(e,t,n),this.applyMatrix4(Ft),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];St.setFromBufferAttribute(r),this.morphTargetsRelative?(dt.addVectors(this.boundingBox.min,St.min),this.boundingBox.expandByPoint(dt),dt.addVectors(this.boundingBox.max,St.max),this.boundingBox.expandByPoint(dt)):(this.boundingBox.expandByPoint(St.min),this.boundingBox.expandByPoint(St.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(St.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ui.setFromBufferAttribute(o),this.morphTargetsRelative?(dt.addVectors(St.min,Ui.min),St.expandByPoint(dt),dt.addVectors(St.max,Ui.max),St.expandByPoint(dt)):(St.expandByPoint(Ui.min),St.expandByPoint(Ui.max))}St.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let A=0,l=o.count;A<l;A++)dt.fromBufferAttribute(o,A),c&&(oi.fromBufferAttribute(e,A),dt.add(oi)),s=Math.max(s,n.distanceToSquared(dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new P,c[U]=new P;let A=new P,l=new P,u=new P,d=new Ye,f=new Ye,m=new Ye,w=new P,p=new P;function h(U,x,E){A.fromBufferAttribute(n,U),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,E),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,x),m.fromBufferAttribute(r,E),l.sub(A),u.sub(A),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(w.copy(l).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),p.copy(u).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(T),o[U].add(w),o[x].add(w),o[E].add(w),c[U].add(p),c[x].add(p),c[E].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,x=y.length;U<x;++U){let E=y[U],T=E.start,H=E.count;for(let N=T,z=T+H;N<z;N+=3)h(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new P,C=new P,I=new P,S=new P;function D(U){I.fromBufferAttribute(s,U),S.copy(I);let x=o[U];_.copy(x),_.sub(I.multiplyScalar(I.dot(x))).normalize(),C.crossVectors(S,x);let T=C.dot(c[U])<0?-1:1;a.setXYZW(U,_.x,_.y,_.z,T)}for(let U=0,x=y.length;U<x;++U){let E=y[U],T=E.start,H=E.count;for(let N=T,z=T+H;N<z;N+=3)D(e.getX(N+0)),D(e.getX(N+1)),D(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,A=new P,l=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),w=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,p),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,w),A.fromBufferAttribute(n,p),o.add(l),c.add(l),A.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(p,A.x,A.y,A.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dt.fromBufferAttribute(e,t),dt.normalize(),e.setXYZ(t,dt.x,dt.y,dt.z)}toNonIndexed(){function e(o,c){let A=o.array,l=o.itemSize,u=o.normalized,d=new A.constructor(c.length*l),f=0,m=0;for(let w=0,p=c.length;w<p;w++){o.isInterleavedBufferAttribute?f=c[w]*o.data.stride+o.offset:f=c[w]*l;for(let h=0;h<l;h++)d[m++]=A[f++]}return new It(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],A=e(c,n);t.setAttribute(o,A)}let r=this.morphAttributes;for(let o in r){let c=[],A=r[o];for(let l=0,u=A.length;l<u;l++){let d=A[l],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let A=a[o];t.addGroup(A.start,A.count,A.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let A in c)c[A]!==void 0&&(e[A]=c[A]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let A=n[c];e.data.attributes[c]=A.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let A=this.morphAttributes[c],l=[];for(let u=0,d=A.length;u<d;u++){let f=A[u];l.push(f.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let A in s){let l=s[A];this.setAttribute(A,l.clone(t))}let r=e.morphAttributes;for(let A in r){let l=[],u=r[A];for(let d=0,f=u.length;d<f;d++)l.push(u[d].clone(t));this.morphAttributes[A]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let A=0,l=a.length;A<l;A++){let u=a[A];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Go=new ct,Pn=new Gs,xs=new gi,Oo=new P,Ms=new P,Cs=new P,vs=new P,wa=new P,_s=new P,No=new P,ys=new P,xt=class extends mt{constructor(e=new jt,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_s.set(0,0,0);for(let c=0,A=r.length;c<A;c++){let l=o[c],u=r[c];l!==0&&(wa.fromBufferAttribute(u,e),a?_s.addScaledVector(wa,l):_s.addScaledVector(wa.sub(t),l))}t.add(_s)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(r),Pn.copy(e.ray).recast(e.near),!(xs.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(xs,Oo)===null||Pn.origin.distanceToSquared(Oo)>(e.far-e.near)**2))&&(Go.copy(r).invert(),Pn.copy(e.ray).applyMatrix4(Go),!(n.boundingBox!==null&&Pn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,A=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,w=d.length;m<w;m++){let p=d[m],h=a[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let C=y,I=_;C<I;C+=3){let S=o.getX(C),D=o.getX(C+1),U=o.getX(C+2);s=Ss(this,h,e,n,A,l,u,S,D,U),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),w=Math.min(o.count,f.start+f.count);for(let p=m,h=w;p<h;p+=3){let y=o.getX(p),_=o.getX(p+1),C=o.getX(p+2);s=Ss(this,a,e,n,A,l,u,y,_,C),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,w=d.length;m<w;m++){let p=d[m],h=a[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let C=y,I=_;C<I;C+=3){let S=C,D=C+1,U=C+2;s=Ss(this,h,e,n,A,l,u,S,D,U),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),w=Math.min(c.count,f.start+f.count);for(let p=m,h=w;p<h;p+=3){let y=p,_=p+1,C=p+2;s=Ss(this,a,e,n,A,l,u,y,_,C),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function il(i,e,t,n,s,r,a,o){let c;if(e.side===Mt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===cn,o),c===null)return null;ys.copy(o),ys.applyMatrix4(i.matrixWorld);let A=t.ray.origin.distanceTo(ys);return A<t.near||A>t.far?null:{distance:A,point:ys.clone(),object:i}}function Ss(i,e,t,n,s,r,a,o,c,A){i.getVertexPosition(o,Ms),i.getVertexPosition(c,Cs),i.getVertexPosition(A,vs);let l=il(i,e,t,n,Ms,Cs,vs,No);if(l){let u=new P;vn.getBarycoord(No,Ms,Cs,vs,u),s&&(l.uv=vn.getInterpolatedAttribute(s,o,c,A,u,new Ye)),r&&(l.uv1=vn.getInterpolatedAttribute(r,o,c,A,u,new Ye)),a&&(l.normal=vn.getInterpolatedAttribute(a,o,c,A,u,new P),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a:o,b:c,c:A,normal:new P,materialIndex:0};vn.getNormal(Ms,Cs,vs,d.normal),l.face=d,l.barycoord=u}return l}var mi=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],A=[],l=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ut(A,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(u,2));function m(w,p,h,y,_,C,I,S,D,U,x){let E=C/D,T=I/U,H=C/2,N=I/2,z=S/2,Y=D+1,W=U+1,ie=0,O=0,ae=new P;for(let he=0;he<W;he++){let Ee=he*T-N;for(let Le=0;Le<Y;Le++){let je=Le*E-H;ae[w]=je*y,ae[p]=Ee*_,ae[h]=z,A.push(ae.x,ae.y,ae.z),ae[w]=0,ae[p]=0,ae[h]=S>0?1:-1,l.push(ae.x,ae.y,ae.z),u.push(Le/D),u.push(1-he/U),ie+=1}}for(let he=0;he<U;he++)for(let Ee=0;Ee<D;Ee++){let Le=d+Ee+Y*he,je=d+Ee+Y*(he+1),Ze=d+(Ee+1)+Y*(he+1),ke=d+(Ee+1)+Y*he;c.push(Le,je,ke),c.push(je,Ze,ke),O+=6}o.addGroup(f,O,x),f+=O,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wn(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=Wn(i[t]);for(let s in n)e[s]=n[s]}return e}function sl(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Za(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}var UA={clone:Wn,merge:Bt},rl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,al=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rl,this.fragmentShader=al,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wn(e.uniforms),this.uniformsGroups=sl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ji=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Nt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=new P,ko=new Ye,zo=new Ye,gt=class extends Ji{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=di*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return di*2*Math.atan(Math.tan(Pi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z)}getViewSize(e,t){return this.getViewBounds(e,ko,zo),t.subVectors(zo,ko)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pi*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,A=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/A,s*=a.width/c,n*=a.height/A}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ai=-90,ci=1,Os=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gt(Ai,ci,e,t);s.layers=this.layers,this.add(s);let r=new gt(Ai,ci,e,t);r.layers=this.layers,this.add(r);let a=new gt(Ai,ci,e,t);a.layers=this.layers,this.add(a);let o=new gt(Ai,ci,e,t);o.layers=this.layers,this.add(o);let c=new gt(Ai,ci,e,t);c.layers=this.layers,this.add(c);let A=new gt(Ai,ci,e,t);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let A of t)this.remove(A);if(e===Nt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let A of t)this.add(A),A.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,A,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,A),n.texture.generateMipmaps=w,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ki=class extends Tt{constructor(e=[],t=Vn,n,s,r,a,o,c,A,l){super(e,t,n,s,r,a,o,c,A,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ki(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Wn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mt,blending:dn});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===Tn&&(t.minFilter=zt),new Os(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},kt=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ol={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,A=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(A&&e.hand){a=!0;for(let w of e.hand.values()){let p=t.getJointPose(w,n),h=this._getHandJoint(A,w);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let l=A.joints["index-finger-tip"],u=A.joints["thumb-tip"],d=l.position.distanceTo(u.position),f=.02,m=.005;A.inputState.pinching&&d>f+m?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!A.inputState.pinching&&d<=f-m&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ol)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),A!==null&&(A.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Xi=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ea=new P,Al=new P,cl=new Fe,Kt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ea.subVectors(n,t).cross(Al.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ea),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cl.getNormalMatrix(e),s=this.coplanarPoint(Ea).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ln=new gi,ll=new Ye(.5,.5),bs=new P,wi=class{constructor(e=new Kt,t=new Kt,n=new Kt,s=new Kt,r=new Kt,a=new Kt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],A=r[3],l=r[4],u=r[5],d=r[6],f=r[7],m=r[8],w=r[9],p=r[10],h=r[11],y=r[12],_=r[13],C=r[14],I=r[15];if(s[0].setComponents(A-a,f-l,h-m,I-y).normalize(),s[1].setComponents(A+a,f+l,h+m,I+y).normalize(),s[2].setComponents(A+o,f+u,h+w,I+_).normalize(),s[3].setComponents(A-o,f-u,h-w,I-_).normalize(),n)s[4].setComponents(c,d,p,C).normalize(),s[5].setComponents(A-c,f-d,h-p,I-C).normalize();else if(s[4].setComponents(A-c,f-d,h-p,I-C).normalize(),t===Nt)s[5].setComponents(A+c,f+d,h+p,I+C).normalize();else if(t===Oi)s[5].setComponents(c,d,p,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ln.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ln.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ln)}intersectsSprite(e){Ln.center.set(0,0,0);let t=ll.distanceTo(e.center);return Ln.radius=.7071067811865476+t,Ln.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ln)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bs.x=s.normal.x>0?e.max.x:e.min.x,bs.y=s.normal.y>0?e.max.y:e.min.y,bs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ji=class extends Tt{constructor(e,t,n=Dn,s,r,a,o=Pt,c=Pt,A,l=ui,u=1){if(l!==ui&&l!==_i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,l,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zi=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var kn=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),A=o+1,l=c+1,u=e/o,d=t/c,f=[],m=[],w=[],p=[];for(let h=0;h<l;h++){let y=h*d-a;for(let _=0;_<A;_++){let C=_*u-r;m.push(C,-y,0),w.push(0,0,1),p.push(_/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){let _=y+A*h,C=y+A*(h+1),I=y+1+A*(h+1),S=y+1+A*h;f.push(_,C,S),f.push(C,I,S)}this.setIndex(f),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(w,3)),this.setAttribute("uv",new Ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qi=class extends un{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ne(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ei=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ks=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=MA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zs=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hl(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vs=class extends zn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ma,endingEnd:Ma}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ca:r=e,o=2*t-n;break;case va:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ca:a=e,c=2*n-t;break;case va:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let A=(n-t)*.5,l=this.valueSize;this._weightPrev=A/(t-o),this._weightNext=A/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,A=c-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),w=m*m,p=w*m,h=-d*p+2*d*w-d*m,y=(1+d)*p+(-1.5-2*d)*w+(-.5+d)*m+1,_=(-1-f)*p+(1.5+f)*w+.5*m,C=f*p-f*w;for(let I=0;I!==o;++I)r[I]=h*a[l+I]+y*a[A+I]+_*a[c+I]+C*a[u+I];return r}},Ys=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,A=c-o,l=(n-t)/(s-t),u=1-l;for(let d=0;d!==o;++d)r[d]=a[A+d]*u+a[c+d]*l;return r}},Ws=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ws(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ys(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vs(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hi:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case Ts:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hi;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return Ts}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&hl(s))for(let o=0,c=s.length;o!==c;++o){let A=s[o];if(isNaN(A)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,A),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ts,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,A=e[o],l=e[o+1];if(A!==l&&(o!==1||A!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let w=t[u+m];if(w!==t[d+m]||w!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,A=0;A!==n;++A)t[c+A]=t[o+A];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Dt.prototype.ValueTypeName="";Dt.prototype.TimeBufferType=Float32Array;Dt.prototype.ValueBufferType=Float32Array;Dt.prototype.DefaultInterpolation=Us;var bn=class extends Dt{constructor(e,t,n){super(e,t,n)}};bn.prototype.ValueTypeName="bool";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=Hi;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Dt{constructor(e,t,n,s){super(e,t,n,s)}};Js.prototype.ValueTypeName="color";var Ks=class extends Dt{constructor(e,t,n,s){super(e,t,n,s)}};Ks.prototype.ValueTypeName="number";var Xs=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),A=e*o;for(let l=A+o;A!==l;A+=4)hn.slerpFlat(r,0,a,A-o,a,A,c);return r}},$i=class extends Dt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xs(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends Dt{constructor(e,t,n){super(e,t,n)}};In.prototype.ValueTypeName="string";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=Hi;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends Dt{constructor(e,t,n,s){super(e,t,n,s)}};js.prototype.ValueTypeName="vector";var Zs=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,A=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return A.push(l,u),this},this.removeHandler=function(l){let u=A.indexOf(l);return u!==-1&&A.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=A.length;u<d;u+=2){let f=A[u],m=A[u+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},PA=new Zs,qs=class{constructor(e){this.manager=e!==void 0?e:PA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var es=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ts=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xa=new ct,Vo=new P,Yo=new P,Sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Wt,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vo),Yo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yo),t.updateMatrixWorld(),xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ns=class extends Ji{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,a=r+A*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ba=class extends Sa{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new ba}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $s=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qa="\\[\\]\\.:\\/",ul=new RegExp("["+qa+"]","g"),$a="[^"+qa+"]",dl="[^"+qa.replace("\\.","")+"]",fl=/((?:WC+[\/:])*)/.source.replace("WC",$a),pl=/(WCOD+)?/.source.replace("WCOD",dl),gl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$a),ml=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$a),Bl=new RegExp("^"+fl+pl+gl+ml+"$"),wl=["material","materials","bones","map"],Ia=class{constructor(e,t,n){let s=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},it=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ul,"")}static parseTrackName(e){let t=Bl.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wl.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let A=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===A){A=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(A!==void 0){if(e[A]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[A]}}let a=e[s];if(a===void 0){let A=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=Ia;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ap=new Float32Array(1);function eo(i,e,t,n){let s=El(n);switch(t){case Na:return i*e;case za:return i*e/s.components*s.byteLength;case fr:return i*e/s.components*s.byteLength;case Va:return i*e*2/s.components*s.byteLength;case pr:return i*e*2/s.components*s.byteLength;case ka:return i*e*3/s.components*s.byteLength;case Lt:return i*e*4/s.components*s.byteLength;case gr:return i*e*4/s.components*s.byteLength;case rs:case as:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case os:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Br:case Er:return Math.max(i,16)*Math.max(e,8)/4;case mr:case wr:return Math.max(i,8)*Math.max(e,8)/2;case xr:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _r:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case br:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ir:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Tr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ur:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hr:case Gr:case Or:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nr:case kr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zr:case Vr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function El(i){switch(i){case Wt:case La:return{byteLength:1,components:1};case Mi:case Ha:case Ci:return{byteLength:2,components:1};case ur:case dr:return{byteLength:2,components:4};case Dn:case hr:case $t:return{byteLength:4,components:1};case Ga:case Oa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ac(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ml(i){let e=new WeakMap;function t(o,c){let A=o.array,l=o.usage,u=A.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,A,l),o.onUploadCallback();let f;if(A instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&A instanceof Float16Array)f=i.HALF_FLOAT;else if(A instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(A instanceof Int16Array)f=i.SHORT;else if(A instanceof Uint32Array)f=i.UNSIGNED_INT;else if(A instanceof Int32Array)f=i.INT;else if(A instanceof Int8Array)f=i.BYTE;else if(A instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:d,type:f,bytesPerElement:A.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,A){let l=c.array,u=c.updateRanges;if(i.bindBuffer(A,o),u.length===0)i.bufferSubData(A,0,l);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],w=u[f];w.start<=m.start+m.count+1?m.count=Math.max(m.count,w.start+w.count-m.start):(++d,u[d]=w)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let w=u[f];i.bufferSubData(A,w.start*l.BYTES_PER_ELEMENT,l,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let A=e.get(o);if(A===void 0)e.set(o,t(o,c));else if(A.version<o.version){if(A.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,o,c),A.version=o.version}}return{get:s,remove:r,update:a}}var Cl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vl=`#ifdef USE_ALPHAHASH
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
#endif`,_l=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Il=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dl=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ql=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ul=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pl=`#ifdef USE_IRIDESCENCE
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
#endif`,Ll=`#ifdef USE_BUMPMAP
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
#endif`,Hl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ol=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yl=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wl=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Jl=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kl=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ql=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$l="gl_FragColor = linearToOutputTexel( gl_FragColor );",eh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,th=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ih=`#ifdef USE_ENVMAP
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
#endif`,sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ah=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ah=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ch=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,ph=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,xh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mh=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ch=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_h=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ih=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Th=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qh=`#if defined( USE_POINTS_UV )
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
#endif`,Rh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ph=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hh=`#ifdef USE_MORPHTARGETS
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
#endif`,Gh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yh=`#ifdef USE_NORMALMAP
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
#endif`,Wh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$h=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,su=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ru=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,au=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ou=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Au=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cu=`#ifdef USE_SKINNING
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
#endif`,lu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,du=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gu=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mu=`#ifdef USE_TRANSMISSION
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
#endif`,Bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cu=`uniform sampler2D t2D;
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
}`,vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_u=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Su=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bu=`#include <common>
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
}`,Iu=`#if DEPTH_PACKING == 3200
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
}`,Tu=`#define DISTANCE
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
}`,Du=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ru=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fu=`uniform float scale;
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
}`,Uu=`uniform vec3 diffuse;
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
}`,Pu=`#include <common>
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
}`,Lu=`uniform vec3 diffuse;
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
}`,Hu=`#define LAMBERT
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
}`,Gu=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ou=`#define MATCAP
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
}`,Nu=`#define MATCAP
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
}`,ku=`#define NORMAL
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
}`,zu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vu=`#define PHONG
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
}`,Yu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wu=`#define STANDARD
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
}`,Ju=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ku=`#define TOON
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
}`,Xu=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ju=`uniform float size;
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
}`,Zu=`uniform vec3 diffuse;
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
}`,qu=`#include <common>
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
}`,$u=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ed=`uniform float rotation;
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
}`,td=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Cl,alphahash_pars_fragment:vl,alphamap_fragment:_l,alphamap_pars_fragment:yl,alphatest_fragment:Sl,alphatest_pars_fragment:bl,aomap_fragment:Il,aomap_pars_fragment:Tl,batching_pars_vertex:Dl,batching_vertex:Ql,begin_vertex:Rl,beginnormal_vertex:Fl,bsdfs:Ul,iridescence_fragment:Pl,bumpmap_pars_fragment:Ll,clipping_planes_fragment:Hl,clipping_planes_pars_fragment:Gl,clipping_planes_pars_vertex:Ol,clipping_planes_vertex:Nl,color_fragment:kl,color_pars_fragment:zl,color_pars_vertex:Vl,color_vertex:Yl,common:Wl,cube_uv_reflection_fragment:Jl,defaultnormal_vertex:Kl,displacementmap_pars_vertex:Xl,displacementmap_vertex:jl,emissivemap_fragment:Zl,emissivemap_pars_fragment:ql,colorspace_fragment:$l,colorspace_pars_fragment:eh,envmap_fragment:th,envmap_common_pars_fragment:nh,envmap_pars_fragment:ih,envmap_pars_vertex:sh,envmap_physical_pars_fragment:ph,envmap_vertex:rh,fog_vertex:ah,fog_pars_vertex:oh,fog_fragment:Ah,fog_pars_fragment:ch,gradientmap_pars_fragment:lh,lightmap_pars_fragment:hh,lights_lambert_fragment:uh,lights_lambert_pars_fragment:dh,lights_pars_begin:fh,lights_toon_fragment:gh,lights_toon_pars_fragment:mh,lights_phong_fragment:Bh,lights_phong_pars_fragment:wh,lights_physical_fragment:Eh,lights_physical_pars_fragment:xh,lights_fragment_begin:Mh,lights_fragment_maps:Ch,lights_fragment_end:vh,logdepthbuf_fragment:_h,logdepthbuf_pars_fragment:yh,logdepthbuf_pars_vertex:Sh,logdepthbuf_vertex:bh,map_fragment:Ih,map_pars_fragment:Th,map_particle_fragment:Dh,map_particle_pars_fragment:Qh,metalnessmap_fragment:Rh,metalnessmap_pars_fragment:Fh,morphinstance_vertex:Uh,morphcolor_vertex:Ph,morphnormal_vertex:Lh,morphtarget_pars_vertex:Hh,morphtarget_vertex:Gh,normal_fragment_begin:Oh,normal_fragment_maps:Nh,normal_pars_fragment:kh,normal_pars_vertex:zh,normal_vertex:Vh,normalmap_pars_fragment:Yh,clearcoat_normal_fragment_begin:Wh,clearcoat_normal_fragment_maps:Jh,clearcoat_pars_fragment:Kh,iridescence_pars_fragment:Xh,opaque_fragment:jh,packing:Zh,premultiplied_alpha_fragment:qh,project_vertex:$h,dithering_fragment:eu,dithering_pars_fragment:tu,roughnessmap_fragment:nu,roughnessmap_pars_fragment:iu,shadowmap_pars_fragment:su,shadowmap_pars_vertex:ru,shadowmap_vertex:au,shadowmask_pars_fragment:ou,skinbase_vertex:Au,skinning_pars_vertex:cu,skinning_vertex:lu,skinnormal_vertex:hu,specularmap_fragment:uu,specularmap_pars_fragment:du,tonemapping_fragment:fu,tonemapping_pars_fragment:pu,transmission_fragment:gu,transmission_pars_fragment:mu,uv_pars_fragment:Bu,uv_pars_vertex:wu,uv_vertex:Eu,worldpos_vertex:xu,background_vert:Mu,background_frag:Cu,backgroundCube_vert:vu,backgroundCube_frag:_u,cube_vert:yu,cube_frag:Su,depth_vert:bu,depth_frag:Iu,distanceRGBA_vert:Tu,distanceRGBA_frag:Du,equirect_vert:Qu,equirect_frag:Ru,linedashed_vert:Fu,linedashed_frag:Uu,meshbasic_vert:Pu,meshbasic_frag:Lu,meshlambert_vert:Hu,meshlambert_frag:Gu,meshmatcap_vert:Ou,meshmatcap_frag:Nu,meshnormal_vert:ku,meshnormal_frag:zu,meshphong_vert:Vu,meshphong_frag:Yu,meshphysical_vert:Wu,meshphysical_frag:Ju,meshtoon_vert:Ku,meshtoon_frag:Xu,points_vert:ju,points_frag:Zu,shadow_vert:qu,shadow_frag:$u,sprite_vert:ed,sprite_frag:td},oe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},en={basic:{uniforms:Bt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Bt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Bt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Bt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Bt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Bt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Bt([oe.points,oe.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Bt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Bt([oe.common,oe.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Bt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Bt([oe.sprite,oe.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:Bt([oe.common,oe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:Bt([oe.lights,oe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};en.physical={uniforms:Bt([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Yr={r:0,b:0,g:0},Jn=new Vt,nd=new ct;function id(i,e,t,n,s,r,a){let o=new Ne(0),c=r===!0?0:1,A,l,u=null,d=0,f=null;function m(_){let C=_.isScene===!0?_.background:null;return C&&C.isTexture&&(C=(_.backgroundBlurriness>0?t:e).get(C)),C}function w(_){let C=!1,I=m(_);I===null?h(o,c):I&&I.isColor&&(h(I,1),C=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,C){let I=m(C);I&&(I.isCubeTexture||I.mapping===is)?(l===void 0&&(l=new xt(new mi(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Wn(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,D,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Jn.copy(C.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),l.material.uniforms.envMap.value=I,l.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nd.makeRotationFromEuler(Jn)),l.material.toneMapped=ze.getTransfer(I.colorSpace)!==Xe,(u!==I||d!==I.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):I&&I.isTexture&&(A===void 0&&(A=new xt(new kn(2,2),new Yt({name:"BackgroundMaterial",uniforms:Wn(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(A)),A.material.uniforms.t2D.value=I,A.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,A.material.toneMapped=ze.getTransfer(I.colorSpace)!==Xe,I.matrixAutoUpdate===!0&&I.updateMatrix(),A.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||d!==I.version||f!==i.toneMapping)&&(A.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),A.layers.enableAll(),_.unshift(A,A.geometry,A.material,0,0,null))}function h(_,C){_.getRGB(Yr,Za(i)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,C,a)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,C=1){o.set(_),c=C,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,h(o,c)},render:w,addToRenderList:p,dispose:y}}function sd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(E,T,H,N,z){let Y=!1,W=u(N,H,T);r!==W&&(r=W,A(r.object)),Y=f(E,N,H,z),Y&&m(E,N,H,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,C(E,T,H,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function A(E){return i.bindVertexArray(E)}function l(E){return i.deleteVertexArray(E)}function u(E,T,H){let N=H.wireframe===!0,z=n[E.id];z===void 0&&(z={},n[E.id]=z);let Y=z[T.id];Y===void 0&&(Y={},z[T.id]=Y);let W=Y[N];return W===void 0&&(W=d(c()),Y[N]=W),W}function d(E){let T=[],H=[],N=[];for(let z=0;z<t;z++)T[z]=0,H[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:H,attributeDivisors:N,object:E,attributes:{},index:null}}function f(E,T,H,N){let z=r.attributes,Y=T.attributes,W=0,ie=H.getAttributes();for(let O in ie)if(ie[O].location>=0){let he=z[O],Ee=Y[O];if(Ee===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(Ee=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(Ee=E.instanceColor)),he===void 0||he.attribute!==Ee||Ee&&he.data!==Ee.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function m(E,T,H,N){let z={},Y=T.attributes,W=0,ie=H.getAttributes();for(let O in ie)if(ie[O].location>=0){let he=Y[O];he===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(he=E.instanceColor));let Ee={};Ee.attribute=he,he&&he.data&&(Ee.data=he.data),z[O]=Ee,W++}r.attributes=z,r.attributesNum=W,r.index=N}function w(){let E=r.newAttributes;for(let T=0,H=E.length;T<H;T++)E[T]=0}function p(E){h(E,0)}function h(E,T){let H=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;H[E]=1,N[E]===0&&(i.enableVertexAttribArray(E),N[E]=1),z[E]!==T&&(i.vertexAttribDivisor(E,T),z[E]=T)}function y(){let E=r.newAttributes,T=r.enabledAttributes;for(let H=0,N=T.length;H<N;H++)T[H]!==E[H]&&(i.disableVertexAttribArray(H),T[H]=0)}function _(E,T,H,N,z,Y,W){W===!0?i.vertexAttribIPointer(E,T,H,z,Y):i.vertexAttribPointer(E,T,H,N,z,Y)}function C(E,T,H,N){w();let z=N.attributes,Y=H.getAttributes(),W=T.defaultAttributeValues;for(let ie in Y){let O=Y[ie];if(O.location>=0){let ae=z[ie];if(ae===void 0&&(ie==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),ie==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor)),ae!==void 0){let he=ae.normalized,Ee=ae.itemSize,Le=e.get(ae);if(Le===void 0)continue;let je=Le.buffer,Ze=Le.type,ke=Le.bytesPerElement,J=Ze===i.INT||Ze===i.UNSIGNED_INT||ae.gpuType===hr;if(ae.isInterleavedBufferAttribute){let K=ae.data,ue=K.stride,be=ae.offset;if(K.isInstancedInterleavedBuffer){for(let fe=0;fe<O.locationSize;fe++)h(O.location+fe,K.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let fe=0;fe<O.locationSize;fe++)p(O.location+fe);i.bindBuffer(i.ARRAY_BUFFER,je);for(let fe=0;fe<O.locationSize;fe++)_(O.location+fe,Ee/O.locationSize,Ze,he,ue*ke,(be+Ee/O.locationSize*fe)*ke,J)}else{if(ae.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)h(O.location+K,ae.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let K=0;K<O.locationSize;K++)p(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,je);for(let K=0;K<O.locationSize;K++)_(O.location+K,Ee/O.locationSize,Ze,he,Ee*ke,Ee/O.locationSize*K*ke,J)}}else if(W!==void 0){let he=W[ie];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(O.location,he);break;case 3:i.vertexAttrib3fv(O.location,he);break;case 4:i.vertexAttrib4fv(O.location,he);break;default:i.vertexAttrib1fv(O.location,he)}}}}y()}function I(){U();for(let E in n){let T=n[E];for(let H in T){let N=T[H];for(let z in N)l(N[z].object),delete N[z];delete T[H]}delete n[E]}}function S(E){if(n[E.id]===void 0)return;let T=n[E.id];for(let H in T){let N=T[H];for(let z in N)l(N[z].object),delete N[z];delete T[H]}delete n[E.id]}function D(E){for(let T in n){let H=n[T];if(H[E.id]===void 0)continue;let N=H[E.id];for(let z in N)l(N[z].object),delete N[z];delete H[E.id]}}function U(){x(),a=!0,r!==s&&(r=s,A(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:x,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfProgram:D,initAttributes:w,enableAttribute:p,disableUnusedAttributes:y}}function rd(i,e,t){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),t.update(l,n,1)}function a(A,l,u){u!==0&&(i.drawArraysInstanced(n,A,l,u),t.update(l,n,u))}function o(A,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,u);let f=0;for(let m=0;m<u;m++)f+=l[m];t.update(f,n,1)}function c(A,l,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<A.length;m++)a(A[m],l[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,A,0,l,0,d,0,u);let m=0;for(let w=0;w<u;w++)m+=l[w]*d[w];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ad(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Lt&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let U=D===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Wt&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==$t&&!U)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=t.precision!==void 0?t.precision:"highp",l=c(A);l!==A&&(console.warn("THREE.WebGLRenderer:",A,"not supported, using",l,"instead."),A=l);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:A,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:w,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:C,vertexTextures:I,maxSamples:S}}function od(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Kt,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=l(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,w=u.clipIntersection,p=u.clipShadows,h=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?l(null):A();else{let y=r?0:n,_=y*4,C=h.clippingState||null;c.value=C,C=l(m,d,_,f);for(let I=0;I!==_;++I)C[I]=t[I];h.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=y}};function A(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,d,f,m){let w=u!==null?u.length:0,p=null;if(w!==0){if(p=c.value,m!==!0||p===null){let h=f+w*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let _=0,C=f;_!==w;++_,C+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(p,C),p[C+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,p}}function Ad(i){let e=new WeakMap;function t(a,o){return o===Ar?a.mapping=Vn:o===cr&&(a.mapping=Yn),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ar||o===cr)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let A=new Ns(c.height);return A.fromEquirectangularTexture(i,a),e.set(a,A),a.addEventListener("dispose",s),t(A.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var bi=4,LA=[.125,.215,.35,.446,.526,.582],jn=20,to=new ns,HA=new Ne,no=null,io=0,so=0,ro=!1,Xn=(1+Math.sqrt(5))/2,Si=1/Xn,GA=[new P(-Xn,Si,0),new P(Xn,Si,0),new P(-Si,0,Xn),new P(Si,0,Xn),new P(0,Xn,-Si),new P(0,Xn,Si),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],cd=new P,Kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=cd}=r;no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kA(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=NA(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(no,io,so),this._renderer.xr.enabled=ro,e.scissorTest=!1,Wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vn||e.mapping===Yn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:Ci,format:Lt,colorSpace:Nn,depthBuffer:!1},s=OA(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=OA(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ld(r)),this._blurMaterial=hd(r,e,t)}return s}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,to)}_sceneToCubeUV(e,t,n,s,r){let c=new gt(90,1,t,n),A=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(HA),u.toneMapping=fn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let w=new Vi({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1}),p=new xt(new mi,w),h=!1,y=e.background;y?y.isColor&&(w.color.copy(y),e.background=null,h=!0):(w.color.copy(HA),h=!0);for(let _=0;_<6;_++){let C=_%3;C===0?(c.up.set(0,A[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[_],r.y,r.z)):C===1?(c.up.set(0,0,A[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[_],r.z)):(c.up.set(0,A[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[_]));let I=this._cubeSize;Wr(s,C*I,_>2?I:0,I,I),u.setRenderTarget(s),h&&u.render(p,c),u.render(e,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vn||e.mapping===Yn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kA()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=NA());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Wr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,to)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=GA[(s-r-1)%GA.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,A=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new xt(this._lodPlanes[s],A),d=A.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*jn-1),w=r/m,p=isFinite(r)?1+Math.floor(l*w):jn;p>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${jn}`);let h=[],y=0;for(let D=0;D<jn;++D){let U=D/w,x=Math.exp(-U*U/2);h.push(x),D===0?y+=x:D<p&&(y+=2*x)}for(let D=0;D<h.length;D++)h[D]=h[D]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let C=this._sizeLods[s],I=3*C*(s>_-bi?s-_+bi:0),S=4*(this._cubeSize-C);Wr(t,I,S,3*C,2*C),c.setRenderTarget(t),c.render(u,to)}};function ld(i){let e=[],t=[],n=[],s=i,r=i-bi+1+LA.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-bi?c=LA[a-i+bi-1]:a===0&&(c=0),n.push(c);let A=1/(o-2),l=-A,u=1+A,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,m=6,w=3,p=2,h=1,y=new Float32Array(w*m*f),_=new Float32Array(p*m*f),C=new Float32Array(h*m*f);for(let S=0;S<f;S++){let D=S%3*2/3-1,U=S>2?0:-1,x=[D,U,0,D+2/3,U,0,D+2/3,U+1,0,D,U,0,D+2/3,U+1,0,D,U+1,0];y.set(x,w*m*S),_.set(d,p*m*S);let E=[S,S,S,S,S,S];C.set(E,h*m*S)}let I=new jt;I.setAttribute("position",new It(y,w)),I.setAttribute("uv",new It(_,p)),I.setAttribute("faceIndex",new It(C,h)),e.push(I),s>bi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function OA(i,e,t){let n=new Xt(i,e,t);return n.texture.mapping=is,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hd(i,e,t){let n=new Float32Array(jn),s=new P(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function NA(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function kA(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function go(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ud(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,A=c===Ar||c===cr,l=c===Vn||c===Yn;if(A||l){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Kr(i)),u=A?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return A&&f&&f.height>0||l&&f&&s(f)?(t===null&&(t=new Kr(i)),u=A?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,A=6;for(let l=0;l<A;l++)o[l]!==void 0&&c++;return c===A}function r(o){let c=o.target;c.removeEventListener("dispose",r);let A=e.get(c);A!==void 0&&(e.delete(c),A.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function dd(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fd(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function A(u){let d=[],f=u.index,m=u.attributes.position,w=0;if(f!==null){let y=f.array;w=f.version;for(let _=0,C=y.length;_<C;_+=3){let I=y[_+0],S=y[_+1],D=y[_+2];d.push(I,S,S,D,D,I)}}else if(m!==void 0){let y=m.array;w=m.version;for(let _=0,C=y.length/3-1;_<C;_+=3){let I=_+0,S=_+1,D=_+2;d.push(I,S,S,D,D,I)}}else return;let p=new(ja(d)?Wi:Yi)(d,1);p.version=w;let h=r.get(u);h&&e.remove(h),r.set(u,p)}function l(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&A(u)}else A(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:l}}function pd(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function A(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function l(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let h=0;h<m;h++)p+=f[h];t.update(p,n,1)}function u(d,f,m,w){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)A(d[h]/a,f[h],w[h]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,w,0,m);let h=0;for(let y=0;y<m;y++)h+=f[y]*w[y];t.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=A,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function gd(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function md(i,e,t){let n=new WeakMap,s=new at;function r(a,o,c){let A=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,d=n.get(o);if(d===void 0||d.count!==u){let x=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),w===!0&&(_=3);let C=o.attributes.position.count*_,I=1;C>e.maxTextureSize&&(I=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let S=new Float32Array(C*I*4*u),D=new ki(S,C,I,u);D.type=$t,D.needsUpdate=!0;let U=_*4;for(let E=0;E<u;E++){let T=p[E],H=h[E],N=y[E],z=C*I*4*E;for(let Y=0;Y<T.count;Y++){let W=Y*U;f===!0&&(s.fromBufferAttribute(T,Y),S[z+W+0]=s.x,S[z+W+1]=s.y,S[z+W+2]=s.z,S[z+W+3]=0),m===!0&&(s.fromBufferAttribute(H,Y),S[z+W+4]=s.x,S[z+W+5]=s.y,S[z+W+6]=s.z,S[z+W+7]=0),w===!0&&(s.fromBufferAttribute(N,Y),S[z+W+8]=s.x,S[z+W+9]=s.y,S[z+W+10]=s.z,S[z+W+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new Ye(C,I)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let w=0;w<A.length;w++)f+=A[w];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",A)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Bd(i,e,t,n){let s=new WeakMap;function r(c){let A=n.render.frame,l=c.geometry,u=e.get(c,l);if(s.get(u)!==A&&(e.update(u),s.set(u,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==A&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,A))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==A&&(d.update(),s.set(d,A))}return u}function a(){s=new WeakMap}function o(c){let A=c.target;A.removeEventListener("dispose",o),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:r,dispose:a}}var oc=new Tt,zA=new ji(1,1),Ac=new ki,cc=new Hs,lc=new Ki,VA=[],YA=[],WA=new Float32Array(16),JA=new Float32Array(9),KA=new Float32Array(4);function Ti(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=VA[s];if(r===void 0&&(r=new Float32Array(s),VA[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jr(i,e){let t=YA[e];t===void 0&&(t=new Int32Array(e),YA[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ed(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;i.uniform2fv(this.addr,e),ut(t,e)}}function xd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ht(t,e))return;i.uniform3fv(this.addr,e),ut(t,e)}}function Md(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;i.uniform4fv(this.addr,e),ut(t,e)}}function Cd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ut(t,e)}else{if(ht(t,n))return;KA.set(n),i.uniformMatrix2fv(this.addr,!1,KA),ut(t,n)}}function vd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ut(t,e)}else{if(ht(t,n))return;JA.set(n),i.uniformMatrix3fv(this.addr,!1,JA),ut(t,n)}}function _d(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ut(t,e)}else{if(ht(t,n))return;WA.set(n),i.uniformMatrix4fv(this.addr,!1,WA),ut(t,n)}}function yd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;i.uniform2iv(this.addr,e),ut(t,e)}}function bd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;i.uniform3iv(this.addr,e),ut(t,e)}}function Id(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;i.uniform4iv(this.addr,e),ut(t,e)}}function Td(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;i.uniform2uiv(this.addr,e),ut(t,e)}}function Qd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;i.uniform3uiv(this.addr,e),ut(t,e)}}function Rd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;i.uniform4uiv(this.addr,e),ut(t,e)}}function Fd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zA.compareFunction=Wa,r=zA):r=oc,t.setTexture2D(e||r,s)}function Ud(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cc,s)}function Pd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||lc,s)}function Ld(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ac,s)}function Hd(i){switch(i){case 5126:return wd;case 35664:return Ed;case 35665:return xd;case 35666:return Md;case 35674:return Cd;case 35675:return vd;case 35676:return _d;case 5124:case 35670:return yd;case 35667:case 35671:return Sd;case 35668:case 35672:return bd;case 35669:case 35673:return Id;case 5125:return Td;case 36294:return Dd;case 36295:return Qd;case 36296:return Rd;case 35678:case 36198:case 36298:case 36306:case 35682:return Fd;case 35679:case 36299:case 36307:return Ud;case 35680:case 36300:case 36308:case 36293:return Pd;case 36289:case 36303:case 36311:case 36292:return Ld}}function Gd(i,e){i.uniform1fv(this.addr,e)}function Od(i,e){let t=Ti(e,this.size,2);i.uniform2fv(this.addr,t)}function Nd(i,e){let t=Ti(e,this.size,3);i.uniform3fv(this.addr,t)}function kd(i,e){let t=Ti(e,this.size,4);i.uniform4fv(this.addr,t)}function zd(i,e){let t=Ti(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vd(i,e){let t=Ti(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yd(i,e){let t=Ti(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wd(i,e){i.uniform1iv(this.addr,e)}function Jd(i,e){i.uniform2iv(this.addr,e)}function Kd(i,e){i.uniform3iv(this.addr,e)}function Xd(i,e){i.uniform4iv(this.addr,e)}function jd(i,e){i.uniform1uiv(this.addr,e)}function Zd(i,e){i.uniform2uiv(this.addr,e)}function qd(i,e){i.uniform3uiv(this.addr,e)}function $d(i,e){i.uniform4uiv(this.addr,e)}function ef(i,e,t){let n=this.cache,s=e.length,r=jr(t,s);ht(n,r)||(i.uniform1iv(this.addr,r),ut(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||oc,r[a])}function tf(i,e,t){let n=this.cache,s=e.length,r=jr(t,s);ht(n,r)||(i.uniform1iv(this.addr,r),ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cc,r[a])}function nf(i,e,t){let n=this.cache,s=e.length,r=jr(t,s);ht(n,r)||(i.uniform1iv(this.addr,r),ut(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||lc,r[a])}function sf(i,e,t){let n=this.cache,s=e.length,r=jr(t,s);ht(n,r)||(i.uniform1iv(this.addr,r),ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ac,r[a])}function rf(i){switch(i){case 5126:return Gd;case 35664:return Od;case 35665:return Nd;case 35666:return kd;case 35674:return zd;case 35675:return Vd;case 35676:return Yd;case 5124:case 35670:return Wd;case 35667:case 35671:return Jd;case 35668:case 35672:return Kd;case 35669:case 35673:return Xd;case 5125:return jd;case 36294:return Zd;case 36295:return qd;case 36296:return $d;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return nf;case 36289:case 36303:case 36311:case 36292:return sf}}var oo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hd(t.type)}},Ao=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rf(t.type)}},co=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ao=/(\w+)(\])?(\[|\.)?/g;function XA(i,e){i.seq.push(e),i.map[e.id]=e}function af(i,e,t){let n=i.name,s=n.length;for(ao.lastIndex=0;;){let r=ao.exec(n),a=ao.lastIndex,o=r[1],c=r[2]==="]",A=r[3];if(c&&(o=o|0),A===void 0||A==="["&&a+2===s){XA(t,A===void 0?new oo(o,i,e):new Ao(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new co(o),XA(t,u)),t=u}}}var Ii=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);af(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function jA(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var of=37297,Af=0;function cf(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ZA=new Fe;function lf(i){ze._getMatrix(ZA,ze.workingColorSpace,i);let e=`mat3( ${ZA.elements.map(t=>t.toFixed(4))} )`;switch(ze.getTransfer(i)){case Gi:return[e,"LinearTransferOETF"];case Xe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qA(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+cf(i.getShaderSource(e),o)}else return r}function hf(i,e){let t=lf(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uf(i,e){let t;switch(e){case fA:t="Linear";break;case pA:t="Reinhard";break;case gA:t="Cineon";break;case mA:t="ACESFilmic";break;case wA:t="AgX";break;case EA:t="Neutral";break;case BA:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jr=new P;function df(){ze.getLuminanceCoefficients(Jr);let i=Jr.x.toFixed(4),e=Jr.y.toFixed(4),t=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ff(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function pf(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gf(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cs(i){return i!==""}function $A(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ec(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mf=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(i){return i.replace(mf,wf)}var Bf=new Map;function wf(i,e){let t=Pe[e];if(t===void 0){let n=Bf.get(e);if(n!==void 0)t=Pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return lo(t)}var Ef=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tc(i){return i.replace(Ef,xf)}function xf(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Mf(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Da?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===er?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zt&&(e="SHADOWMAP_TYPE_VSM"),e}function Cf(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vn:case Yn:e="ENVMAP_TYPE_CUBE";break;case is:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vf(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Yn&&(e="ENVMAP_MODE_REFRACTION"),e}function _f(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ua:e="ENVMAP_BLENDING_MULTIPLY";break;case uA:e="ENVMAP_BLENDING_MIX";break;case dA:e="ENVMAP_BLENDING_ADD";break}return e}function yf(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sf(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Mf(t),A=Cf(t),l=vf(t),u=_f(t),d=yf(t),f=ff(t),m=pf(r),w=s.createProgram(),p,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(cs).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(cs).join(`
`),h.length>0&&(h+=`
`)):(p=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),h=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fn?"#define TONE_MAPPING":"",t.toneMapping!==fn?Pe.tonemapping_pars_fragment:"",t.toneMapping!==fn?uf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,hf("linearToOutputTexel",t.outputColorSpace),df(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),a=lo(a),a=$A(a,t),a=ec(a,t),o=lo(o),o=$A(o,t),o=ec(o,t),a=tc(a),o=tc(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let _=y+p+a,C=y+h+o,I=jA(s,s.VERTEX_SHADER,_),S=jA(s,s.FRAGMENT_SHADER,C);s.attachShader(w,I),s.attachShader(w,S),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function D(T){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(w)||"",N=s.getShaderInfoLog(I)||"",z=s.getShaderInfoLog(S)||"",Y=H.trim(),W=N.trim(),ie=z.trim(),O=!0,ae=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,I,S);else{let he=qA(s,I,"vertex"),Ee=qA(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+Y+`
`+he+`
`+Ee)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||ie==="")&&(ae=!1);ae&&(T.diagnostics={runnable:O,programLog:Y,vertexShader:{log:W,prefix:p},fragmentShader:{log:ie,prefix:h}})}s.deleteShader(I),s.deleteShader(S),U=new Ii(s,w),x=gf(s,w)}let U;this.getUniforms=function(){return U===void 0&&D(this),U};let x;this.getAttributes=function(){return x===void 0&&D(this),x};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(w,of)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Af++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=I,this.fragmentShader=S,this}var bf=0,ho=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uo(e),t.set(e,n)),n}},uo=class{constructor(e){this.id=bf++,this.code=e,this.usedTimes=0}};function If(i,e,t,n,s,r,a){let o=new zi,c=new ho,A=new Set,l=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(x){return A.add(x),x===0?"uv":`uv${x}`}function p(x,E,T,H,N){let z=H.fog,Y=N.geometry,W=x.isMeshStandardMaterial?H.environment:null,ie=(x.isMeshStandardMaterial?t:e).get(x.envMap||W),O=ie&&ie.mapping===is?ie.image.height:null,ae=m[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let he=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ee=he!==void 0?he.length:0,Le=0;Y.morphAttributes.position!==void 0&&(Le=1),Y.morphAttributes.normal!==void 0&&(Le=2),Y.morphAttributes.color!==void 0&&(Le=3);let je,Ze,ke,J;if(ae){let Ke=en[ae];je=Ke.vertexShader,Ze=Ke.fragmentShader}else je=x.vertexShader,Ze=x.fragmentShader,c.update(x),ke=c.getVertexShaderID(x),J=c.getFragmentShaderID(x);let K=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,fe=N.isBatchedMesh===!0,He=!!x.map,At=!!x.matcap,v=!!ie,et=!!x.aoMap,Qe=!!x.lightMap,ve=!!x.bumpMap,ge=!!x.normalMap,Z=!!x.displacementMap,$=!!x.emissiveMap,me=!!x.metalnessMap,We=!!x.roughnessMap,Je=x.anisotropy>0,M=x.clearcoat>0,g=x.dispersion>0,F=x.iridescence>0,V=x.sheen>0,j=x.transmission>0,k=Je&&!!x.anisotropyMap,_e=M&&!!x.clearcoatMap,se=M&&!!x.clearcoatNormalMap,xe=M&&!!x.clearcoatRoughnessMap,Me=F&&!!x.iridescenceMap,te=F&&!!x.iridescenceThicknessMap,le=V&&!!x.sheenColorMap,Te=V&&!!x.sheenRoughnessMap,Ce=!!x.specularMap,Ae=!!x.specularColorMap,Ue=!!x.specularIntensityMap,b=j&&!!x.transmissionMap,ne=j&&!!x.thicknessMap,re=!!x.gradientMap,pe=!!x.alphaMap,q=x.alphaTest>0,X=!!x.alphaHash,we=!!x.extensions,Re=fn;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=i.toneMapping);let tt={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:je,fragmentShader:Ze,defines:x.defines,customVertexShaderID:ke,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:fe,batchingColor:fe&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Nn,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:At,envMap:v,envMapMode:v&&ie.mapping,envMapCubeUVHeight:O,aoMap:et,lightMap:Qe,bumpMap:ve,normalMap:ge,displacementMap:d&&Z,emissiveMap:$,normalMapObjectSpace:ge&&x.normalMapType===vA,normalMapTangentSpace:ge&&x.normalMapType===Ya,metalnessMap:me,roughnessMap:We,anisotropy:Je,anisotropyMap:k,clearcoat:M,clearcoatMap:_e,clearcoatNormalMap:se,clearcoatRoughnessMap:xe,dispersion:g,iridescence:F,iridescenceMap:Me,iridescenceThicknessMap:te,sheen:V,sheenColorMap:le,sheenRoughnessMap:Te,specularMap:Ce,specularColorMap:Ae,specularIntensityMap:Ue,transmission:j,transmissionMap:b,thicknessMap:ne,gradientMap:re,opaque:x.transparent===!1&&x.blending===Gn&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:q,alphaHash:X,combine:x.combine,mapUv:He&&w(x.map.channel),aoMapUv:et&&w(x.aoMap.channel),lightMapUv:Qe&&w(x.lightMap.channel),bumpMapUv:ve&&w(x.bumpMap.channel),normalMapUv:ge&&w(x.normalMap.channel),displacementMapUv:Z&&w(x.displacementMap.channel),emissiveMapUv:$&&w(x.emissiveMap.channel),metalnessMapUv:me&&w(x.metalnessMap.channel),roughnessMapUv:We&&w(x.roughnessMap.channel),anisotropyMapUv:k&&w(x.anisotropyMap.channel),clearcoatMapUv:_e&&w(x.clearcoatMap.channel),clearcoatNormalMapUv:se&&w(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&w(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&w(x.iridescenceMap.channel),iridescenceThicknessMapUv:te&&w(x.iridescenceThicknessMap.channel),sheenColorMapUv:le&&w(x.sheenColorMap.channel),sheenRoughnessMapUv:Te&&w(x.sheenRoughnessMap.channel),specularMapUv:Ce&&w(x.specularMap.channel),specularColorMapUv:Ae&&w(x.specularColorMap.channel),specularIntensityMapUv:Ue&&w(x.specularIntensityMap.channel),transmissionMapUv:b&&w(x.transmissionMap.channel),thicknessMapUv:ne&&w(x.thicknessMap.channel),alphaMapUv:pe&&w(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ge||Je),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(He||pe),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:N.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Le,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&ze.getTransfer(x.map.colorSpace)===Xe,decodeVideoTextureEmissive:$&&x.emissiveMap.isVideoTexture===!0&&ze.getTransfer(x.emissiveMap.colorSpace)===Xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qt,flipSided:x.side===Mt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:we&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&x.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=A.has(1),tt.vertexUv2s=A.has(2),tt.vertexUv3s=A.has(3),A.clear(),tt}function h(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)E.push(T),E.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(y(E,x),_(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function y(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function _(x,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),x.push(o.mask)}function C(x){let E=m[x.type],T;if(E){let H=en[E];T=UA.clone(H.uniforms)}else T=x.uniforms;return T}function I(x,E){let T;for(let H=0,N=l.length;H<N;H++){let z=l[H];if(z.cacheKey===E){T=z,++T.usedTimes;break}}return T===void 0&&(T=new Sf(i,E,x,r),l.push(T)),T}function S(x){if(--x.usedTimes===0){let E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),x.destroy()}}function D(x){c.remove(x)}function U(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:C,acquireProgram:I,releaseProgram:S,releaseShaderCache:D,programs:l,dispose:U}}function Tf(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Df(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ic(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,m,w,p){let h=i[e];return h===void 0?(h={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:w,group:p},i[e]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=f,h.groupOrder=m,h.renderOrder=u.renderOrder,h.z=w,h.group=p),e++,h}function o(u,d,f,m,w,p){let h=a(u,d,f,m,w,p);f.transmission>0?n.push(h):f.transparent===!0?s.push(h):t.push(h)}function c(u,d,f,m,w,p){let h=a(u,d,f,m,w,p);f.transmission>0?n.unshift(h):f.transparent===!0?s.unshift(h):t.unshift(h)}function A(u,d){t.length>1&&t.sort(u||Df),n.length>1&&n.sort(d||ic),s.length>1&&s.sort(d||ic)}function l(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:l,sort:A}}function Qf(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sc,i.set(n,[a])):s>=r.length?(a=new sc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rf(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ne};break;case"SpotLight":t={position:new P,direction:new P,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Ff(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Uf=0;function Pf(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lf(i){let e=new Rf,t=Ff(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let A=0;A<9;A++)n.probe.push(new P);let s=new P,r=new ct,a=new ct;function o(A){let l=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,m=0,w=0,p=0,h=0,y=0,_=0,C=0,I=0,S=0,D=0;A.sort(Pf);for(let x=0,E=A.length;x<E;x++){let T=A[x],H=T.color,N=T.intensity,z=T.distance,Y=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)l+=H.r*N,u+=H.g*N,d+=H.b*N;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],N);D++}else if(T.isDirectionalLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ie=T.shadow,O=t.get(T);O.shadowIntensity=ie.intensity,O.shadowBias=ie.bias,O.shadowNormalBias=ie.normalBias,O.shadowRadius=ie.radius,O.shadowMapSize=ie.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=W,f++}else if(T.isSpotLight){let W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(H).multiplyScalar(N),W.distance=z,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[w]=W;let ie=T.shadow;if(T.map&&(n.spotLightMap[I]=T.map,I++,ie.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[w]=ie.matrix,T.castShadow){let O=t.get(T);O.shadowIntensity=ie.intensity,O.shadowBias=ie.bias,O.shadowNormalBias=ie.normalBias,O.shadowRadius=ie.radius,O.shadowMapSize=ie.mapSize,n.spotShadow[w]=O,n.spotShadowMap[w]=Y,C++}w++}else if(T.isRectAreaLight){let W=e.get(T);W.color.copy(H).multiplyScalar(N),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=W,p++}else if(T.isPointLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let ie=T.shadow,O=t.get(T);O.shadowIntensity=ie.intensity,O.shadowBias=ie.bias,O.shadowNormalBias=ie.normalBias,O.shadowRadius=ie.radius,O.shadowMapSize=ie.mapSize,O.shadowCameraNear=ie.camera.near,O.shadowCameraFar=ie.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=T.shadow.matrix,_++}n.point[m]=W,m++}else if(T.isHemisphereLight){let W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(N),W.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[h]=W,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==m||U.spotLength!==w||U.rectAreaLength!==p||U.hemiLength!==h||U.numDirectionalShadows!==y||U.numPointShadows!==_||U.numSpotShadows!==C||U.numSpotMaps!==I||U.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=w,n.rectArea.length=p,n.point.length=m,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=C+I-S,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=D,U.directionalLength=f,U.pointLength=m,U.spotLength=w,U.rectAreaLength=p,U.hemiLength=h,U.numDirectionalShadows=y,U.numPointShadows=_,U.numSpotShadows=C,U.numSpotMaps=I,U.numLightProbes=D,n.version=Uf++)}function c(A,l){let u=0,d=0,f=0,m=0,w=0,p=l.matrixWorldInverse;for(let h=0,y=A.length;h<y;h++){let _=A[h];if(_.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),u++}else if(_.isSpotLight){let C=n.spot[f];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let C=n.rectArea[m];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(_.width*.5,0,0),C.halfHeight.set(0,_.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let C=n.hemi[w];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(p),w++}}}return{setup:o,setupView:c,state:n}}function rc(i){let e=new Lf(i),t=[],n=[];function s(l){A.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function c(l){e.setupView(t,l)}let A={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:A,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Hf(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rc(i),e.set(s,[o])):r>=a.length?(o=new rc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Of=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Nf(i,e,t){let n=new wi,s=new Ye,r=new Ye,a=new at,o=new ks({depthPacking:CA}),c=new zs,A={},l=t.maxTextureSize,u={[cn]:Mt,[Mt]:cn,[qt]:qt},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Gf,fragmentShader:Of}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new jt;m.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new xt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let h=this.type;this.render=function(S,D,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let x=i.getRenderTarget(),E=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),H=i.state;H.setBlending(dn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=h!==Zt&&this.type===Zt,z=h===Zt&&this.type!==Zt;for(let Y=0,W=S.length;Y<W;Y++){let ie=S[Y],O=ie.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ae=O.getFrameExtents();if(s.multiply(ae),r.copy(O.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/ae.x),s.x=r.x*ae.x,O.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/ae.y),s.y=r.y*ae.y,O.mapSize.y=r.y)),O.map===null||N===!0||z===!0){let Ee=this.type!==Zt?{minFilter:Pt,magFilter:Pt}:{};O.map!==null&&O.map.dispose(),O.map=new Xt(s.x,s.y,Ee),O.map.texture.name=ie.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let he=O.getViewportCount();for(let Ee=0;Ee<he;Ee++){let Le=O.getViewport(Ee);a.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),H.viewport(a),O.updateMatrices(ie,Ee),n=O.getFrustum(),C(D,U,O.camera,ie,this.type)}O.isPointLightShadow!==!0&&this.type===Zt&&y(O,U),O.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(x,E,T)};function y(S,D){let U=e.update(w);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Xt(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(D,null,U,d,w,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(D,null,U,f,w,null)}function _(S,D,U,x){let E=null,T=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)E=T;else if(E=U.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let H=E.uuid,N=D.uuid,z=A[H];z===void 0&&(z={},A[H]=z);let Y=z[N];Y===void 0&&(Y=E.clone(),z[N]=Y,D.addEventListener("dispose",I)),E=Y}if(E.visible=D.visible,E.wireframe=D.wireframe,x===Zt?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:u[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=i.properties.get(E);H.light=U}return E}function C(S,D,U,x,E){if(S.visible===!1)return;if(S.layers.test(D.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Zt)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let N=e.update(S),z=S.material;if(Array.isArray(z)){let Y=N.groups;for(let W=0,ie=Y.length;W<ie;W++){let O=Y[W],ae=z[O.materialIndex];if(ae&&ae.visible){let he=_(S,ae,x,E);S.onBeforeShadow(i,S,D,U,N,he,O),i.renderBufferDirect(U,null,N,he,S,O),S.onAfterShadow(i,S,D,U,N,he,O)}}}else if(z.visible){let Y=_(S,z,x,E);S.onBeforeShadow(i,S,D,U,N,Y,null),i.renderBufferDirect(U,null,N,Y,S,null),S.onAfterShadow(i,S,D,U,N,Y,null)}}let H=S.children;for(let N=0,z=H.length;N<z;N++)C(H[N],D,U,x,E)}function I(S){S.target.removeEventListener("dispose",I);for(let U in A){let x=A[U],E=S.target.uuid;E in x&&(x[E].dispose(),delete x[E])}}}var kf={[tr]:nr,[ir]:ar,[sr]:or,[On]:rr,[nr]:tr,[ar]:ir,[or]:sr,[rr]:On};function zf(i,e){function t(){let b=!1,ne=new at,re=null,pe=new at(0,0,0,0);return{setMask:function(q){re!==q&&!b&&(i.colorMask(q,q,q,q),re=q)},setLocked:function(q){b=q},setClear:function(q,X,we,Re,tt){tt===!0&&(q*=Re,X*=Re,we*=Re),ne.set(q,X,we,Re),pe.equals(ne)===!1&&(i.clearColor(q,X,we,Re),pe.copy(ne))},reset:function(){b=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let b=!1,ne=!1,re=null,pe=null,q=null;return{setReversed:function(X){if(ne!==X){let we=e.get("EXT_clip_control");X?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ne=X;let Re=q;q=null,this.setClear(Re)}},getReversed:function(){return ne},setTest:function(X){X?K(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(X){re!==X&&!b&&(i.depthMask(X),re=X)},setFunc:function(X){if(ne&&(X=kf[X]),pe!==X){switch(X){case tr:i.depthFunc(i.NEVER);break;case nr:i.depthFunc(i.ALWAYS);break;case ir:i.depthFunc(i.LESS);break;case On:i.depthFunc(i.LEQUAL);break;case sr:i.depthFunc(i.EQUAL);break;case rr:i.depthFunc(i.GEQUAL);break;case ar:i.depthFunc(i.GREATER);break;case or:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=X}},setLocked:function(X){b=X},setClear:function(X){q!==X&&(ne&&(X=1-X),i.clearDepth(X),q=X)},reset:function(){b=!1,re=null,pe=null,q=null,ne=!1}}}function s(){let b=!1,ne=null,re=null,pe=null,q=null,X=null,we=null,Re=null,tt=null;return{setTest:function(Ke){b||(Ke?K(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Ke){ne!==Ke&&!b&&(i.stencilMask(Ke),ne=Ke)},setFunc:function(Ke,tn,Jt){(re!==Ke||pe!==tn||q!==Jt)&&(i.stencilFunc(Ke,tn,Jt),re=Ke,pe=tn,q=Jt)},setOp:function(Ke,tn,Jt){(X!==Ke||we!==tn||Re!==Jt)&&(i.stencilOp(Ke,tn,Jt),X=Ke,we=tn,Re=Jt)},setLocked:function(Ke){b=Ke},setClear:function(Ke){tt!==Ke&&(i.clearStencil(Ke),tt=Ke)},reset:function(){b=!1,ne=null,re=null,pe=null,q=null,X=null,we=null,Re=null,tt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,A=new WeakMap,l={},u={},d=new WeakMap,f=[],m=null,w=!1,p=null,h=null,y=null,_=null,C=null,I=null,S=null,D=new Ne(0,0,0),U=0,x=!1,E=null,T=null,H=null,N=null,z=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ie=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(O)[1]),W=ie>=1):O.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),W=ie>=2);let ae=null,he={},Ee=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),je=new at().fromArray(Ee),Ze=new at().fromArray(Le);function ke(b,ne,re,pe){let q=new Uint8Array(4),X=i.createTexture();i.bindTexture(b,X),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<re;we++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,q):i.texImage2D(ne+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,q);return X}let J={};J[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(On),ve(!1),ge(Ta),K(i.CULL_FACE),et(dn);function K(b){l[b]!==!0&&(i.enable(b),l[b]=!0)}function ue(b){l[b]!==!1&&(i.disable(b),l[b]=!1)}function be(b,ne){return u[b]!==ne?(i.bindFramebuffer(b,ne),u[b]=ne,b===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),b===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function fe(b,ne){let re=f,pe=!1;if(b){re=d.get(ne),re===void 0&&(re=[],d.set(ne,re));let q=b.textures;if(re.length!==q.length||re[0]!==i.COLOR_ATTACHMENT0){for(let X=0,we=q.length;X<we;X++)re[X]=i.COLOR_ATTACHMENT0+X;re.length=q.length,pe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,pe=!0);pe&&i.drawBuffers(re)}function He(b){return m!==b?(i.useProgram(b),m=b,!0):!1}let At={[yn]:i.FUNC_ADD,[Xo]:i.FUNC_SUBTRACT,[jo]:i.FUNC_REVERSE_SUBTRACT};At[Zo]=i.MIN,At[qo]=i.MAX;let v={[$o]:i.ZERO,[eA]:i.ONE,[tA]:i.SRC_COLOR,[Ds]:i.SRC_ALPHA,[oA]:i.SRC_ALPHA_SATURATE,[rA]:i.DST_COLOR,[iA]:i.DST_ALPHA,[nA]:i.ONE_MINUS_SRC_COLOR,[Qs]:i.ONE_MINUS_SRC_ALPHA,[aA]:i.ONE_MINUS_DST_COLOR,[sA]:i.ONE_MINUS_DST_ALPHA,[AA]:i.CONSTANT_COLOR,[cA]:i.ONE_MINUS_CONSTANT_COLOR,[lA]:i.CONSTANT_ALPHA,[hA]:i.ONE_MINUS_CONSTANT_ALPHA};function et(b,ne,re,pe,q,X,we,Re,tt,Ke){if(b===dn){w===!0&&(ue(i.BLEND),w=!1);return}if(w===!1&&(K(i.BLEND),w=!0),b!==Ko){if(b!==p||Ke!==x){if((h!==yn||C!==yn)&&(i.blendEquation(i.FUNC_ADD),h=yn,C=yn),Ke)switch(b){case Gn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qa:i.blendFunc(i.ONE,i.ONE);break;case Ra:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case Gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ra:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}y=null,_=null,I=null,S=null,D.set(0,0,0),U=0,p=b,x=Ke}return}q=q||ne,X=X||re,we=we||pe,(ne!==h||q!==C)&&(i.blendEquationSeparate(At[ne],At[q]),h=ne,C=q),(re!==y||pe!==_||X!==I||we!==S)&&(i.blendFuncSeparate(v[re],v[pe],v[X],v[we]),y=re,_=pe,I=X,S=we),(Re.equals(D)===!1||tt!==U)&&(i.blendColor(Re.r,Re.g,Re.b,tt),D.copy(Re),U=tt),p=b,x=!1}function Qe(b,ne){b.side===qt?ue(i.CULL_FACE):K(i.CULL_FACE);let re=b.side===Mt;ne&&(re=!re),ve(re),b.blending===Gn&&b.transparent===!1?et(dn):et(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);let pe=b.stencilWrite;o.setTest(pe),pe&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),$(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(b){E!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),E=b)}function ge(b){b!==Wo?(K(i.CULL_FACE),b!==T&&(b===Ta?i.cullFace(i.BACK):b===Jo?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),T=b}function Z(b){b!==H&&(W&&i.lineWidth(b),H=b)}function $(b,ne,re){b?(K(i.POLYGON_OFFSET_FILL),(N!==ne||z!==re)&&(i.polygonOffset(ne,re),N=ne,z=re)):ue(i.POLYGON_OFFSET_FILL)}function me(b){b?K(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function We(b){b===void 0&&(b=i.TEXTURE0+Y-1),ae!==b&&(i.activeTexture(b),ae=b)}function Je(b,ne,re){re===void 0&&(ae===null?re=i.TEXTURE0+Y-1:re=ae);let pe=he[re];pe===void 0&&(pe={type:void 0,texture:void 0},he[re]=pe),(pe.type!==b||pe.texture!==ne)&&(ae!==re&&(i.activeTexture(re),ae=re),i.bindTexture(b,ne||J[b]),pe.type=b,pe.texture=ne)}function M(){let b=he[ae];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function V(){try{i.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function j(){try{i.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function se(){try{i.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function xe(){try{i.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Me(){try{i.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function te(){try{i.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function le(b){je.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),je.copy(b))}function Te(b){Ze.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),Ze.copy(b))}function Ce(b,ne){let re=A.get(ne);re===void 0&&(re=new WeakMap,A.set(ne,re));let pe=re.get(b);pe===void 0&&(pe=i.getUniformBlockIndex(ne,b.name),re.set(b,pe))}function Ae(b,ne){let pe=A.get(ne).get(b);c.get(ne)!==pe&&(i.uniformBlockBinding(ne,pe,b.__bindingPointIndex),c.set(ne,pe))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},ae=null,he={},u={},d=new WeakMap,f=[],m=null,w=!1,p=null,h=null,y=null,_=null,C=null,I=null,S=null,D=new Ne(0,0,0),U=0,x=!1,E=null,T=null,H=null,N=null,z=null,je.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ue,bindFramebuffer:be,drawBuffers:fe,useProgram:He,setBlending:et,setMaterial:Qe,setFlipSided:ve,setCullFace:ge,setLineWidth:Z,setPolygonOffset:$,setScissorTest:me,activeTexture:We,bindTexture:Je,unbindTexture:M,compressedTexImage2D:g,compressedTexImage3D:F,texImage2D:Me,texImage3D:te,updateUBOMapping:Ce,uniformBlockBinding:Ae,texStorage2D:se,texStorage3D:xe,texSubImage2D:V,texSubImage3D:j,compressedTexSubImage2D:k,compressedTexSubImage3D:_e,scissor:le,viewport:Te,reset:Ue}}function Vf(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new Ye,l=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,g){return f?new OffscreenCanvas(M,g):Ni("canvas")}function w(M,g,F){let V=1,j=Je(M);if((j.width>F||j.height>F)&&(V=F/Math.max(j.width,j.height)),V<1)if(typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&M instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&M instanceof ImageBitmap||typeof VideoFrame!="undefined"&&M instanceof VideoFrame){let k=Math.floor(V*j.width),_e=Math.floor(V*j.height);u===void 0&&(u=m(k,_e));let se=g?m(k,_e):u;return se.width=k,se.height=_e,se.getContext("2d").drawImage(M,0,0,k,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+k+"x"+_e+")."),se}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),M;return M}function p(M){return M.generateMipmaps}function h(M){i.generateMipmap(M)}function y(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(M,g,F,V,j=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let k=g;if(g===i.RED&&(F===i.FLOAT&&(k=i.R32F),F===i.HALF_FLOAT&&(k=i.R16F),F===i.UNSIGNED_BYTE&&(k=i.R8)),g===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.R8UI),F===i.UNSIGNED_SHORT&&(k=i.R16UI),F===i.UNSIGNED_INT&&(k=i.R32UI),F===i.BYTE&&(k=i.R8I),F===i.SHORT&&(k=i.R16I),F===i.INT&&(k=i.R32I)),g===i.RG&&(F===i.FLOAT&&(k=i.RG32F),F===i.HALF_FLOAT&&(k=i.RG16F),F===i.UNSIGNED_BYTE&&(k=i.RG8)),g===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.RG8UI),F===i.UNSIGNED_SHORT&&(k=i.RG16UI),F===i.UNSIGNED_INT&&(k=i.RG32UI),F===i.BYTE&&(k=i.RG8I),F===i.SHORT&&(k=i.RG16I),F===i.INT&&(k=i.RG32I)),g===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.RGB8UI),F===i.UNSIGNED_SHORT&&(k=i.RGB16UI),F===i.UNSIGNED_INT&&(k=i.RGB32UI),F===i.BYTE&&(k=i.RGB8I),F===i.SHORT&&(k=i.RGB16I),F===i.INT&&(k=i.RGB32I)),g===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),F===i.UNSIGNED_INT&&(k=i.RGBA32UI),F===i.BYTE&&(k=i.RGBA8I),F===i.SHORT&&(k=i.RGBA16I),F===i.INT&&(k=i.RGBA32I)),g===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),g===i.RGBA){let _e=j?Gi:ze.getTransfer(V);F===i.FLOAT&&(k=i.RGBA32F),F===i.HALF_FLOAT&&(k=i.RGBA16F),F===i.UNSIGNED_BYTE&&(k=_e===Xe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function C(M,g){let F;return M?g===null||g===Dn||g===vi?F=i.DEPTH24_STENCIL8:g===$t?F=i.DEPTH32F_STENCIL8:g===Mi&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Dn||g===vi?F=i.DEPTH_COMPONENT24:g===$t?F=i.DEPTH_COMPONENT32F:g===Mi&&(F=i.DEPTH_COMPONENT16),F}function I(M,g){return p(M)===!0||M.isFramebufferTexture&&M.minFilter!==Pt&&M.minFilter!==zt?Math.log2(Math.max(g.width,g.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?g.mipmaps.length:1}function S(M){let g=M.target;g.removeEventListener("dispose",S),U(g),g.isVideoTexture&&l.delete(g)}function D(M){let g=M.target;g.removeEventListener("dispose",D),E(g)}function U(M){let g=n.get(M);if(g.__webglInit===void 0)return;let F=M.source,V=d.get(F);if(V){let j=V[g.__cacheKey];j.usedTimes--,j.usedTimes===0&&x(M),Object.keys(V).length===0&&d.delete(F)}n.remove(M)}function x(M){let g=n.get(M);i.deleteTexture(g.__webglTexture);let F=M.source,V=d.get(F);delete V[g.__cacheKey],a.memory.textures--}function E(M){let g=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(g.__webglFramebuffer[V]))for(let j=0;j<g.__webglFramebuffer[V].length;j++)i.deleteFramebuffer(g.__webglFramebuffer[V][j]);else i.deleteFramebuffer(g.__webglFramebuffer[V]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[V])}else{if(Array.isArray(g.__webglFramebuffer))for(let V=0;V<g.__webglFramebuffer.length;V++)i.deleteFramebuffer(g.__webglFramebuffer[V]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let V=0;V<g.__webglColorRenderbuffer.length;V++)g.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[V]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=M.textures;for(let V=0,j=F.length;V<j;V++){let k=n.get(F[V]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(F[V])}n.remove(M)}let T=0;function H(){T=0}function N(){let M=T;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),T+=1,M}function z(M){let g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function Y(M,g){let F=n.get(M);if(M.isVideoTexture&&me(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&F.__version!==M.version){let V=M.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(F,M,g);return}}else M.isExternalTexture&&(F.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+g)}function W(M,g){let F=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){J(F,M,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+g)}function ie(M,g){let F=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){J(F,M,g);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+g)}function O(M,g){let F=n.get(M);if(M.version>0&&F.__version!==M.version){K(F,M,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+g)}let ae={[Rs]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Fs]:i.MIRRORED_REPEAT},he={[Pt]:i.NEAREST,[xA]:i.NEAREST_MIPMAP_NEAREST,[ss]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[lr]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},Ee={[_A]:i.NEVER,[DA]:i.ALWAYS,[yA]:i.LESS,[Wa]:i.LEQUAL,[SA]:i.EQUAL,[TA]:i.GEQUAL,[bA]:i.GREATER,[IA]:i.NOTEQUAL};function Le(M,g){if(g.type===$t&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===zt||g.magFilter===lr||g.magFilter===ss||g.magFilter===Tn||g.minFilter===zt||g.minFilter===lr||g.minFilter===ss||g.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,ae[g.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,ae[g.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,ae[g.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,he[g.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,he[g.minFilter]),g.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Ee[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Pt||g.minFilter!==ss&&g.minFilter!==Tn||g.type===$t&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function je(M,g){let F=!1;M.__webglInit===void 0&&(M.__webglInit=!0,g.addEventListener("dispose",S));let V=g.source,j=d.get(V);j===void 0&&(j={},d.set(V,j));let k=z(g);if(k!==M.__cacheKey){j[k]===void 0&&(j[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[k].usedTimes++;let _e=j[M.__cacheKey];_e!==void 0&&(j[M.__cacheKey].usedTimes--,_e.usedTimes===0&&x(g)),M.__cacheKey=k,M.__webglTexture=j[k].texture}return F}function Ze(M,g,F){return Math.floor(Math.floor(M/F)/g)}function ke(M,g,F,V){let k=M.updateRanges;if(k.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,F,V,g.data);else{k.sort((te,le)=>te.start-le.start);let _e=0;for(let te=1;te<k.length;te++){let le=k[_e],Te=k[te],Ce=le.start+le.count,Ae=Ze(Te.start,g.width,4),Ue=Ze(le.start,g.width,4);Te.start<=Ce+1&&Ae===Ue&&Ze(Te.start+Te.count-1,g.width,4)===Ae?le.count=Math.max(le.count,Te.start+Te.count-le.start):(++_e,k[_e]=Te)}k.length=_e+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),xe=i.getParameter(i.UNPACK_SKIP_PIXELS),Me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let te=0,le=k.length;te<le;te++){let Te=k[te],Ce=Math.floor(Te.start/4),Ae=Math.ceil(Te.count/4),Ue=Ce%g.width,b=Math.floor(Ce/g.width),ne=Ae,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,b),t.texSubImage2D(i.TEXTURE_2D,0,Ue,b,ne,re,F,V,g.data)}M.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function J(M,g,F){let V=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(V=i.TEXTURE_3D);let j=je(M,g),k=g.source;t.bindTexture(V,M.__webglTexture,i.TEXTURE0+F);let _e=n.get(k);if(k.version!==_e.__version||j===!0){t.activeTexture(i.TEXTURE0+F);let se=ze.getPrimaries(ze.workingColorSpace),xe=g.colorSpace===pn?null:ze.getPrimaries(g.colorSpace),Me=g.colorSpace===pn||se===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let te=w(g.image,!1,s.maxTextureSize);te=We(g,te);let le=r.convert(g.format,g.colorSpace),Te=r.convert(g.type),Ce=_(g.internalFormat,le,Te,g.colorSpace,g.isVideoTexture);Le(V,g);let Ae,Ue=g.mipmaps,b=g.isVideoTexture!==!0,ne=_e.__version===void 0||j===!0,re=k.dataReady,pe=I(g,te);if(g.isDepthTexture)Ce=C(g.format===_i,g.type),ne&&(b?t.texStorage2D(i.TEXTURE_2D,1,Ce,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Ce,te.width,te.height,0,le,Te,null));else if(g.isDataTexture)if(Ue.length>0){b&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,Ce,Ue[0].width,Ue[0].height);for(let q=0,X=Ue.length;q<X;q++)Ae=Ue[q],b?re&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,le,Te,Ae.data):t.texImage2D(i.TEXTURE_2D,q,Ce,Ae.width,Ae.height,0,le,Te,Ae.data);g.generateMipmaps=!1}else b?(ne&&t.texStorage2D(i.TEXTURE_2D,pe,Ce,te.width,te.height),re&&ke(g,te,le,Te)):t.texImage2D(i.TEXTURE_2D,0,Ce,te.width,te.height,0,le,Te,te.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){b&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ce,Ue[0].width,Ue[0].height,te.depth);for(let q=0,X=Ue.length;q<X;q++)if(Ae=Ue[q],g.format!==Lt)if(le!==null)if(b){if(re)if(g.layerUpdates.size>0){let we=eo(Ae.width,Ae.height,g.format,g.type);for(let Re of g.layerUpdates){let tt=Ae.data.subarray(Re*we/Ae.data.BYTES_PER_ELEMENT,(Re+1)*we/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,Re,Ae.width,Ae.height,1,le,tt)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,te.depth,le,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ce,Ae.width,Ae.height,te.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,te.depth,le,Te,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ce,Ae.width,Ae.height,te.depth,0,le,Te,Ae.data)}else{b&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,Ce,Ue[0].width,Ue[0].height);for(let q=0,X=Ue.length;q<X;q++)Ae=Ue[q],g.format!==Lt?le!==null?b?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,le,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ce,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?re&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ae.width,Ae.height,le,Te,Ae.data):t.texImage2D(i.TEXTURE_2D,q,Ce,Ae.width,Ae.height,0,le,Te,Ae.data)}else if(g.isDataArrayTexture)if(b){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ce,te.width,te.height,te.depth),re)if(g.layerUpdates.size>0){let q=eo(te.width,te.height,g.format,g.type);for(let X of g.layerUpdates){let we=te.data.subarray(X*q/te.data.BYTES_PER_ELEMENT,(X+1)*q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,te.width,te.height,1,le,Te,we)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,le,Te,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,te.width,te.height,te.depth,0,le,Te,te.data);else if(g.isData3DTexture)b?(ne&&t.texStorage3D(i.TEXTURE_3D,pe,Ce,te.width,te.height,te.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,le,Te,te.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,te.width,te.height,te.depth,0,le,Te,te.data);else if(g.isFramebufferTexture){if(ne)if(b)t.texStorage2D(i.TEXTURE_2D,pe,Ce,te.width,te.height);else{let q=te.width,X=te.height;for(let we=0;we<pe;we++)t.texImage2D(i.TEXTURE_2D,we,Ce,q,X,0,le,Te,null),q>>=1,X>>=1}}else if(Ue.length>0){if(b&&ne){let q=Je(Ue[0]);t.texStorage2D(i.TEXTURE_2D,pe,Ce,q.width,q.height)}for(let q=0,X=Ue.length;q<X;q++)Ae=Ue[q],b?re&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,le,Te,Ae):t.texImage2D(i.TEXTURE_2D,q,Ce,le,Te,Ae);g.generateMipmaps=!1}else if(b){if(ne){let q=Je(te);t.texStorage2D(i.TEXTURE_2D,pe,Ce,q.width,q.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Te,te)}else t.texImage2D(i.TEXTURE_2D,0,Ce,le,Te,te);p(g)&&h(V),_e.__version=k.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function K(M,g,F){if(g.image.length!==6)return;let V=je(M,g),j=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+F);let k=n.get(j);if(j.version!==k.__version||V===!0){t.activeTexture(i.TEXTURE0+F);let _e=ze.getPrimaries(ze.workingColorSpace),se=g.colorSpace===pn?null:ze.getPrimaries(g.colorSpace),xe=g.colorSpace===pn||_e===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Me=g.isCompressedTexture||g.image[0].isCompressedTexture,te=g.image[0]&&g.image[0].isDataTexture,le=[];for(let X=0;X<6;X++)!Me&&!te?le[X]=w(g.image[X],!0,s.maxCubemapSize):le[X]=te?g.image[X].image:g.image[X],le[X]=We(g,le[X]);let Te=le[0],Ce=r.convert(g.format,g.colorSpace),Ae=r.convert(g.type),Ue=_(g.internalFormat,Ce,Ae,g.colorSpace),b=g.isVideoTexture!==!0,ne=k.__version===void 0||V===!0,re=j.dataReady,pe=I(g,Te);Le(i.TEXTURE_CUBE_MAP,g);let q;if(Me){b&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ue,Te.width,Te.height);for(let X=0;X<6;X++){q=le[X].mipmaps;for(let we=0;we<q.length;we++){let Re=q[we];g.format!==Lt?Ce!==null?b?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,we,0,0,Re.width,Re.height,Ce,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,we,Ue,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,we,0,0,Re.width,Re.height,Ce,Ae,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,we,Ue,Re.width,Re.height,0,Ce,Ae,Re.data)}}}else{if(q=g.mipmaps,b&&ne){q.length>0&&pe++;let X=Je(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ue,X.width,X.height)}for(let X=0;X<6;X++)if(te){b?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,le[X].width,le[X].height,Ce,Ae,le[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ue,le[X].width,le[X].height,0,Ce,Ae,le[X].data);for(let we=0;we<q.length;we++){let tt=q[we].image[X].image;b?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,we+1,0,0,tt.width,tt.height,Ce,Ae,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,we+1,Ue,tt.width,tt.height,0,Ce,Ae,tt.data)}}else{b?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ce,Ae,le[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ue,Ce,Ae,le[X]);for(let we=0;we<q.length;we++){let Re=q[we];b?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,we+1,0,0,Ce,Ae,Re.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,we+1,Ue,Ce,Ae,Re.image[X])}}}p(g)&&h(i.TEXTURE_CUBE_MAP),k.__version=j.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function ue(M,g,F,V,j,k){let _e=r.convert(F.format,F.colorSpace),se=r.convert(F.type),xe=_(F.internalFormat,_e,se,F.colorSpace),Me=n.get(g),te=n.get(F);if(te.__renderTarget=g,!Me.__hasExternalTextures){let le=Math.max(1,g.width>>k),Te=Math.max(1,g.height>>k);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,k,xe,le,Te,g.depth,0,_e,se,null):t.texImage2D(j,k,xe,le,Te,0,_e,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),$(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,j,te.__webglTexture,0,Z(g)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,j,te.__webglTexture,k),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(M,g,F){if(i.bindRenderbuffer(i.RENDERBUFFER,M),g.depthBuffer){let V=g.depthTexture,j=V&&V.isDepthTexture?V.type:null,k=C(g.stencilBuffer,j),_e=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=Z(g);$(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,k,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,k,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,k,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,M)}else{let V=g.textures;for(let j=0;j<V.length;j++){let k=V[j],_e=r.convert(k.format,k.colorSpace),se=r.convert(k.type),xe=_(k.internalFormat,_e,se,k.colorSpace),Me=Z(g);F&&$(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,xe,g.width,g.height):$(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,xe,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,xe,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(M,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(g.depthTexture);V.__renderTarget=g,(!V.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Y(g.depthTexture,0);let j=V.__webglTexture,k=Z(g);if(g.depthTexture.format===ui)$(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(g.depthTexture.format===_i)$(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function He(M){let g=n.get(M),F=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){let V=M.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),V){let j=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,V.removeEventListener("dispose",j)};V.addEventListener("dispose",j),g.__depthDisposeCallback=j}g.__boundDepthTexture=V}if(M.depthTexture&&!g.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let V=M.texture.mipmaps;V&&V.length>0?fe(g.__webglFramebuffer[0],M):fe(g.__webglFramebuffer,M)}else if(F){g.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[V]),g.__webglDepthbuffer[V]===void 0)g.__webglDepthbuffer[V]=i.createRenderbuffer(),be(g.__webglDepthbuffer[V],M,!1);else{let j=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=g.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,k)}}else{let V=M.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),be(g.__webglDepthbuffer,M,!1);else{let j=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,k)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(M,g,F){let V=n.get(M);g!==void 0&&ue(V.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&He(M)}function v(M){let g=M.texture,F=n.get(M),V=n.get(g);M.addEventListener("dispose",D);let j=M.textures,k=M.isWebGLCubeRenderTarget===!0,_e=j.length>1;if(_e||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=g.version,a.memory.textures++),k){F.__webglFramebuffer=[];for(let se=0;se<6;se++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[se]=[];for(let xe=0;xe<g.mipmaps.length;xe++)F.__webglFramebuffer[se][xe]=i.createFramebuffer()}else F.__webglFramebuffer[se]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let se=0;se<g.mipmaps.length;se++)F.__webglFramebuffer[se]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(_e)for(let se=0,xe=j.length;se<xe;se++){let Me=n.get(j[se]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&$(M)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let se=0;se<j.length;se++){let xe=j[se];F.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[se]);let Me=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),le=_(xe.internalFormat,Me,te,xe.colorSpace,M.isXRRenderTarget===!0),Te=Z(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,le,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,F.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),be(F.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Le(i.TEXTURE_CUBE_MAP,g);for(let se=0;se<6;se++)if(g.mipmaps&&g.mipmaps.length>0)for(let xe=0;xe<g.mipmaps.length;xe++)ue(F.__webglFramebuffer[se][xe],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe);else ue(F.__webglFramebuffer[se],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);p(g)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let se=0,xe=j.length;se<xe;se++){let Me=j[se],te=n.get(Me),le=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(le=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,te.__webglTexture),Le(le,Me),ue(F.__webglFramebuffer,M,Me,i.COLOR_ATTACHMENT0+se,le,0),p(Me)&&h(le)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(se=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,V.__webglTexture),Le(se,g),g.mipmaps&&g.mipmaps.length>0)for(let xe=0;xe<g.mipmaps.length;xe++)ue(F.__webglFramebuffer[xe],M,g,i.COLOR_ATTACHMENT0,se,xe);else ue(F.__webglFramebuffer,M,g,i.COLOR_ATTACHMENT0,se,0);p(g)&&h(se),t.unbindTexture()}M.depthBuffer&&He(M)}function et(M){let g=M.textures;for(let F=0,V=g.length;F<V;F++){let j=g[F];if(p(j)){let k=y(M),_e=n.get(j).__webglTexture;t.bindTexture(k,_e),h(k),t.unbindTexture()}}}let Qe=[],ve=[];function ge(M){if(M.samples>0){if($(M)===!1){let g=M.textures,F=M.width,V=M.height,j=i.COLOR_BUFFER_BIT,k=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(M),se=g.length>1;if(se)for(let Me=0;Me<g.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let xe=M.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Me=0;Me<g.length;Me++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);let te=n.get(g[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,F,V,0,0,F,V,j,i.NEAREST),c===!0&&(Qe.length=0,ve.length=0,Qe.push(i.COLOR_ATTACHMENT0+Me),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Qe.push(k),ve.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Me=0;Me<g.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);let te=n.get(g[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){let g=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Z(M){return Math.min(s.maxSamples,M.samples)}function $(M){let g=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function me(M){let g=a.render.frame;l.get(M)!==g&&(l.set(M,g),M.update())}function We(M,g){let F=M.colorSpace,V=M.format,j=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||F!==Nn&&F!==pn&&(ze.getTransfer(F)===Xe?(V!==Lt||j!==Wt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),g}function Je(M){return typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement?(A.width=M.naturalWidth||M.width,A.height=M.naturalHeight||M.height):typeof VideoFrame!="undefined"&&M instanceof VideoFrame?(A.width=M.displayWidth,A.height=M.displayHeight):(A.width=M.width,A.height=M.height),A}this.allocateTextureUnit=N,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=ie,this.setTextureCube=O,this.rebindTextures=At,this.setupRenderTarget=v,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=$}function Yf(i,e){function t(n,s=pn){let r,a=ze.getTransfer(s);if(n===Wt)return i.UNSIGNED_BYTE;if(n===ur)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ga)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===La)return i.BYTE;if(n===Ha)return i.SHORT;if(n===Mi)return i.UNSIGNED_SHORT;if(n===hr)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===$t)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===Na)return i.ALPHA;if(n===ka)return i.RGB;if(n===Lt)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===za)return i.RED;if(n===fr)return i.RED_INTEGER;if(n===Va)return i.RG;if(n===pr)return i.RG_INTEGER;if(n===gr)return i.RGBA_INTEGER;if(n===rs||n===as||n===os||n===As)if(a===Xe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===as)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===as)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===os)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mr||n===Br||n===wr||n===Er)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Br)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Er)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xr||n===Mr||n===Cr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xr||n===Mr)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vr||n===_r||n===yr||n===Sr||n===br||n===Ir||n===Tr||n===Dr||n===Qr||n===Rr||n===Fr||n===Ur||n===Pr||n===Lr)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_r)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===br)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ir)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ur)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lr)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hr||n===Gr||n===Or)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hr)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Or)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nr||n===kr||n===zr||n===Vr)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jf=`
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

}`,fo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:Wf,fragmentShader:Jf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},po=class extends ln{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,A=null,l=null,u=null,d=null,f=null,m=null,w=typeof XRWebGLBinding!="undefined",p=new fo,h={},y=t.getContextAttributes(),_=null,C=null,I=[],S=[],D=new Ye,U=null,x=new gt;x.viewport=new at;let E=new gt;E.viewport=new at;let T=[x,E],H=new $s,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let K=I[J];return K===void 0&&(K=new Bi,I[J]=K),K.getTargetRaySpace()},this.getControllerGrip=function(J){let K=I[J];return K===void 0&&(K=new Bi,I[J]=K),K.getGripSpace()},this.getHand=function(J){let K=I[J];return K===void 0&&(K=new Bi,I[J]=K),K.getHandSpace()};function Y(J){let K=S.indexOf(J.inputSource);if(K===-1)return;let ue=I[K];ue!==void 0&&(ue.update(J.inputSource,J.frame,A||a),ue.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ie);for(let J=0;J<I.length;J++){let K=S[J];K!==null&&(S[J]=null,I[J].disconnect(K))}N=null,z=null,p.reset();for(let J in h)delete h[J];e.setRenderTarget(_),f=null,d=null,u=null,s=null,C=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||a},this.setReferenceSpace=function(J){A=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(D),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,be=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=y.stencil?_i:ui,be=y.stencil?vi:Dn);let He={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new Xt(d.textureWidth,d.textureHeight,{format:Lt,type:Wt,depthTexture:new ji(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new Xt(f.framebufferWidth,f.framebufferHeight,{format:Lt,type:Wt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),A=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ie(J){for(let K=0;K<J.removed.length;K++){let ue=J.removed[K],be=S.indexOf(ue);be>=0&&(S[be]=null,I[be].disconnect(ue))}for(let K=0;K<J.added.length;K++){let ue=J.added[K],be=S.indexOf(ue);if(be===-1){for(let He=0;He<I.length;He++)if(He>=S.length){S.push(ue),be=He;break}else if(S[He]===null){S[He]=ue,be=He;break}if(be===-1)break}let fe=I[be];fe&&fe.connect(ue)}}let O=new P,ae=new P;function he(J,K,ue){O.setFromMatrixPosition(K.matrixWorld),ae.setFromMatrixPosition(ue.matrixWorld);let be=O.distanceTo(ae),fe=K.projectionMatrix.elements,He=ue.projectionMatrix.elements,At=fe[14]/(fe[10]-1),v=fe[14]/(fe[10]+1),et=(fe[9]+1)/fe[5],Qe=(fe[9]-1)/fe[5],ve=(fe[8]-1)/fe[0],ge=(He[8]+1)/He[0],Z=At*ve,$=At*ge,me=be/(-ve+ge),We=me*-ve;if(K.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(We),J.translateZ(me),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),fe[10]===-1)J.projectionMatrix.copy(K.projectionMatrix),J.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Je=At+me,M=v+me,g=Z-We,F=$+(be-We),V=et*v/M*Je,j=Qe*v/M*Je;J.projectionMatrix.makePerspective(g,F,V,j,Je,M),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Ee(J,K){K===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(K.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let K=J.near,ue=J.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(ue=p.depthFar)),H.near=E.near=x.near=K,H.far=E.far=x.far=ue,(N!==H.near||z!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),N=H.near,z=H.far),H.layers.mask=J.layers.mask|6,x.layers.mask=H.layers.mask&3,E.layers.mask=H.layers.mask&5;let be=J.parent,fe=H.cameras;Ee(H,be);for(let He=0;He<fe.length;He++)Ee(fe[He],be);fe.length===2?he(H,x,E):H.projectionMatrix.copy(x.projectionMatrix),Le(J,H,be)};function Le(J,K,ue){ue===null?J.matrix.copy(K.matrixWorld):(J.matrix.copy(ue.matrixWorld),J.matrix.invert(),J.matrix.multiply(K.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(K.projectionMatrix),J.projectionMatrixInverse.copy(K.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=di*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(J){return h[J]};let je=null;function Ze(J,K){if(l=K.getViewerPose(A||a),m=K,l!==null){let ue=l.views;f!==null&&(e.setRenderTargetFramebuffer(C,f.framebuffer),e.setRenderTarget(C));let be=!1;ue.length!==H.cameras.length&&(H.cameras.length=0,be=!0);for(let v=0;v<ue.length;v++){let et=ue[v],Qe=null;if(f!==null)Qe=f.getViewport(et);else{let ge=u.getViewSubImage(d,et);Qe=ge.viewport,v===0&&(e.setRenderTargetTextures(C,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(C))}let ve=T[v];ve===void 0&&(ve=new gt,ve.layers.enable(v),ve.viewport=new at,T[v]=ve),ve.matrix.fromArray(et.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(et.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),v===0&&(H.matrix.copy(ve.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),be===!0&&H.cameras.push(ve)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){u=n.getBinding();let v=u.getDepthInformation(ue[0]);v&&v.isValid&&v.texture&&p.init(v,s.renderState)}if(fe&&fe.includes("camera-access")&&w){e.state.unbindTexture(),u=n.getBinding();for(let v=0;v<ue.length;v++){let et=ue[v].camera;if(et){let Qe=h[et];Qe||(Qe=new Zi,h[et]=Qe);let ve=u.getCameraImage(et);Qe.sourceTexture=ve}}}}for(let ue=0;ue<I.length;ue++){let be=S[ue],fe=I[ue];be!==null&&fe!==void 0&&fe.update(be,K,A||a)}je&&je(J,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let ke=new ac;ke.setAnimationLoop(Ze),this.setAnimationLoop=function(J){je=J},this.dispose=function(){}}},Kn=new Vt,Kf=new ct;function Xf(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Za(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,y,_,C){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),u(p,h)):h.isMeshPhongMaterial?(r(p,h),l(p,h)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&f(p,h,C)):h.isMeshMatcapMaterial?(r(p,h),m(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),w(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,y,_):h.isSpriteMaterial?A(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Mt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Mt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let y=e.get(h),_=y.envMap,C=y.envMapRotation;_&&(p.envMap.value=_,Kn.copy(C),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),p.envMapRotation.value.setFromMatrix4(Kf.makeRotationFromEuler(Kn)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,y,_){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=_*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function A(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,y){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Mt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,h){h.matcap&&(p.matcap.value=h.matcap)}function w(p,h){let y=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jf(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let C=_.program;n.uniformBlockBinding(y,C)}function A(y,_){let C=s[y.id];C===void 0&&(m(y),C=l(y),s[y.id]=C,y.addEventListener("dispose",p));let I=_.program;n.updateUBOMapping(y,I);let S=e.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function l(y){let _=u();y.__bindingPointIndex=_;let C=i.createBuffer(),I=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,I,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,C),C}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],C=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,D=C.length;S<D;S++){let U=Array.isArray(C[S])?C[S]:[C[S]];for(let x=0,E=U.length;x<E;x++){let T=U[x];if(f(T,S,x,I)===!0){let H=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],z=0;for(let Y=0;Y<N.length;Y++){let W=N[Y],ie=w(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,H+z,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,z),z+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,C,I){let S=y.value,D=_+"_"+C;if(I[D]===void 0)return typeof S=="number"||typeof S=="boolean"?I[D]=S:I[D]=S.clone(),!0;{let U=I[D];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return I[D]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function m(y){let _=y.uniforms,C=0,I=16;for(let D=0,U=_.length;D<U;D++){let x=Array.isArray(_[D])?_[D]:[_[D]];for(let E=0,T=x.length;E<T;E++){let H=x[E],N=Array.isArray(H.value)?H.value:[H.value];for(let z=0,Y=N.length;z<Y;z++){let W=N[z],ie=w(W),O=C%I,ae=O%ie.boundary,he=O+ae;C+=ae,he!==0&&I-he<ie.storage&&(C+=I-he),H.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=C,C+=ie.storage}}}let S=C%I;return S>0&&(C+=I-S),y.__size=C,y.__cache={},this}function w(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let C=a.indexOf(_.__bindingPointIndex);a.splice(C,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function h(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:A,dispose:h}}var Xr=class{constructor(e={}){let{canvas:t=QA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:A=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),w=new Int32Array(4),p=null,h=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1;this._outputColorSpace=bt;let S=0,D=0,U=null,x=-1,E=null,T=new at,H=new at,N=null,z=new Ne(0),Y=0,W=t.width,ie=t.height,O=1,ae=null,he=null,Ee=new at(0,0,W,ie),Le=new at(0,0,W,ie),je=!1,Ze=new wi,ke=!1,J=!1,K=new ct,ue=new P,be=new at,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function At(){return U===null?O:1}let v=n;function et(B,Q){return t.getContext(B,Q)}try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:A,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",q,!1),v===null){let Q="webgl2";if(v=et(Q,B),v===null)throw et(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let Qe,ve,ge,Z,$,me,We,Je,M,g,F,V,j,k,_e,se,xe,Me,te,le,Te,Ce,Ae,Ue;function b(){Qe=new dd(v),Qe.init(),Ce=new Yf(v,Qe),ve=new ad(v,Qe,e,Ce),ge=new zf(v,Qe),ve.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),Z=new gd(v),$=new Tf,me=new Vf(v,Qe,ge,$,ve,Ce,Z),We=new Ad(C),Je=new ud(C),M=new Ml(v),Ae=new sd(v,M),g=new fd(v,M,Z,Ae),F=new Bd(v,g,M,Z),te=new md(v,ve,me),se=new od($),V=new If(C,We,Je,Qe,ve,Ae,se),j=new Xf(C,$),k=new Qf,_e=new Hf(Qe),Me=new id(C,We,Je,ge,F,f,c),xe=new Nf(C,F,ve),Ue=new jf(v,Z,ve,ge),le=new rd(v,Qe,Z),Te=new pd(v,Qe,Z),Z.programs=V.programs,C.capabilities=ve,C.extensions=Qe,C.properties=$,C.renderLists=k,C.shadowMap=xe,C.state=ge,C.info=Z}b();let ne=new po(C,v);this.xr=ne,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let B=Qe.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Qe.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(B){B!==void 0&&(O=B,this.setSize(W,ie,!1))},this.getSize=function(B){return B.set(W,ie)},this.setSize=function(B,Q,L=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=B,ie=Q,t.width=Math.floor(B*O),t.height=Math.floor(Q*O),L===!0&&(t.style.width=B+"px",t.style.height=Q+"px"),this.setViewport(0,0,B,Q)},this.getDrawingBufferSize=function(B){return B.set(W*O,ie*O).floor()},this.setDrawingBufferSize=function(B,Q,L){W=B,ie=Q,O=L,t.width=Math.floor(B*L),t.height=Math.floor(Q*L),this.setViewport(0,0,B,Q)},this.getCurrentViewport=function(B){return B.copy(T)},this.getViewport=function(B){return B.copy(Ee)},this.setViewport=function(B,Q,L,G){B.isVector4?Ee.set(B.x,B.y,B.z,B.w):Ee.set(B,Q,L,G),ge.viewport(T.copy(Ee).multiplyScalar(O).round())},this.getScissor=function(B){return B.copy(Le)},this.setScissor=function(B,Q,L,G){B.isVector4?Le.set(B.x,B.y,B.z,B.w):Le.set(B,Q,L,G),ge.scissor(H.copy(Le).multiplyScalar(O).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(B){ge.setScissorTest(je=B)},this.setOpaqueSort=function(B){ae=B},this.setTransparentSort=function(B){he=B},this.getClearColor=function(B){return B.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(B=!0,Q=!0,L=!0){let G=0;if(B){let R=!1;if(U!==null){let ee=U.texture.format;R=ee===gr||ee===pr||ee===fr}if(R){let ee=U.texture.type,ce=ee===Wt||ee===Dn||ee===Mi||ee===vi||ee===ur||ee===dr,Be=Me.getClearColor(),de=Me.getClearAlpha(),Ie=Be.r,De=Be.g,ye=Be.b;ce?(m[0]=Ie,m[1]=De,m[2]=ye,m[3]=de,v.clearBufferuiv(v.COLOR,0,m)):(w[0]=Ie,w[1]=De,w[2]=ye,w[3]=de,v.clearBufferiv(v.COLOR,0,w))}else G|=v.COLOR_BUFFER_BIT}Q&&(G|=v.DEPTH_BUFFER_BIT),L&&(G|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",q,!1),Me.dispose(),k.dispose(),_e.dispose(),$.dispose(),We.dispose(),Je.dispose(),F.dispose(),Ae.dispose(),Ue.dispose(),V.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Jt),ne.removeEventListener("sessionend",Eo),Qn.stop()};function re(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let B=Z.autoReset,Q=xe.enabled,L=xe.autoUpdate,G=xe.needsUpdate,R=xe.type;b(),Z.autoReset=B,xe.enabled=Q,xe.autoUpdate=L,xe.needsUpdate=G,xe.type=R}function q(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function X(B){let Q=B.target;Q.removeEventListener("dispose",X),we(Q)}function we(B){Re(B),$.remove(B)}function Re(B){let Q=$.get(B).programs;Q!==void 0&&(Q.forEach(function(L){V.releaseProgram(L)}),B.isShaderMaterial&&V.releaseShaderCache(B))}this.renderBufferDirect=function(B,Q,L,G,R,ee){Q===null&&(Q=fe);let ce=R.isMesh&&R.matrixWorld.determinant()<0,Be=Mc(B,Q,L,G,R);ge.setMaterial(G,ce);let de=L.index,Ie=1;if(G.wireframe===!0){if(de=g.getWireframeAttribute(L),de===void 0)return;Ie=2}let De=L.drawRange,ye=L.attributes.position,Ge=De.start*Ie,qe=(De.start+De.count)*Ie;ee!==null&&(Ge=Math.max(Ge,ee.start*Ie),qe=Math.min(qe,(ee.start+ee.count)*Ie)),de!==null?(Ge=Math.max(Ge,0),qe=Math.min(qe,de.count)):ye!=null&&(Ge=Math.max(Ge,0),qe=Math.min(qe,ye.count));let ot=qe-Ge;if(ot<0||ot===1/0)return;Ae.setup(R,G,Be,L,de);let nt,$e=le;if(de!==null&&(nt=M.get(de),$e=Te,$e.setIndex(nt)),R.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*At()),$e.setMode(v.LINES)):$e.setMode(v.TRIANGLES);else if(R.isLine){let Se=G.linewidth;Se===void 0&&(Se=1),ge.setLineWidth(Se*At()),R.isLineSegments?$e.setMode(v.LINES):R.isLineLoop?$e.setMode(v.LINE_LOOP):$e.setMode(v.LINE_STRIP)}else R.isPoints?$e.setMode(v.POINTS):R.isSprite&&$e.setMode(v.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))$e.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Se=R._multiDrawStarts,st=R._multiDrawCounts,Ve=R._multiDrawCount,vt=de?M.get(de).bytesPerElement:1,Zn=$.get(G).currentProgram.getUniforms();for(let _t=0;_t<Ve;_t++)Zn.setValue(v,"_gl_DrawID",_t),$e.render(Se[_t]/vt,st[_t])}else if(R.isInstancedMesh)$e.renderInstances(Ge,ot,R.count);else if(L.isInstancedBufferGeometry){let Se=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,st=Math.min(L.instanceCount,Se);$e.renderInstances(Ge,ot,st)}else $e.render(Ge,ot)};function tt(B,Q,L){B.transparent===!0&&B.side===qt&&B.forceSinglePass===!1?(B.side=Mt,B.needsUpdate=!0,hs(B,Q,L),B.side=cn,B.needsUpdate=!0,hs(B,Q,L),B.side=qt):hs(B,Q,L)}this.compile=function(B,Q,L=null){L===null&&(L=B),h=_e.get(L),h.init(Q),_.push(h),L.traverseVisible(function(R){R.isLight&&R.layers.test(Q.layers)&&(h.pushLight(R),R.castShadow&&h.pushShadow(R))}),B!==L&&B.traverseVisible(function(R){R.isLight&&R.layers.test(Q.layers)&&(h.pushLight(R),R.castShadow&&h.pushShadow(R))}),h.setupLights();let G=new Set;return B.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let ee=R.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){let Be=ee[ce];tt(Be,L,R),G.add(Be)}else tt(ee,L,R),G.add(ee)}),h=_.pop(),G},this.compileAsync=function(B,Q,L=null){let G=this.compile(B,Q,L);return new Promise(R=>{function ee(){if(G.forEach(function(ce){$.get(ce).currentProgram.isReady()&&G.delete(ce)}),G.size===0){R(B);return}setTimeout(ee,10)}Qe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ke=null;function tn(B){Ke&&Ke(B)}function Jt(){Qn.stop()}function Eo(){Qn.start()}let Qn=new ac;Qn.setAnimationLoop(tn),typeof self!="undefined"&&Qn.setContext(self),this.setAnimationLoop=function(B){Ke=B,ne.setAnimationLoop(B),B===null?Qn.stop():Qn.start()},ne.addEventListener("sessionstart",Jt),ne.addEventListener("sessionend",Eo),this.render=function(B,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(Q),Q=ne.getCamera()),B.isScene===!0&&B.onBeforeRender(C,B,Q,U),h=_e.get(B,_.length),h.init(Q),_.push(h),K.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Ze.setFromProjectionMatrix(K,Nt,Q.reversedDepth),J=this.localClippingEnabled,ke=se.init(this.clippingPlanes,J),p=k.get(B,y.length),p.init(),y.push(p),ne.enabled===!0&&ne.isPresenting===!0){let ee=C.xr.getDepthSensingMesh();ee!==null&&qr(ee,Q,-1/0,C.sortObjects)}qr(B,Q,0,C.sortObjects),p.finish(),C.sortObjects===!0&&p.sort(ae,he),He=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,He&&Me.addToRenderList(p,B),this.info.render.frame++,ke===!0&&se.beginShadows();let L=h.state.shadowsArray;xe.render(L,B,Q),ke===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=p.opaque,R=p.transmissive;if(h.setupLights(),Q.isArrayCamera){let ee=Q.cameras;if(R.length>0)for(let ce=0,Be=ee.length;ce<Be;ce++){let de=ee[ce];Mo(G,R,B,de)}He&&Me.render(B);for(let ce=0,Be=ee.length;ce<Be;ce++){let de=ee[ce];xo(p,B,de,de.viewport)}}else R.length>0&&Mo(G,R,B,Q),He&&Me.render(B),xo(p,B,Q);U!==null&&D===0&&(me.updateMultisampleRenderTarget(U),me.updateRenderTargetMipmap(U)),B.isScene===!0&&B.onAfterRender(C,B,Q),Ae.resetDefaultState(),x=-1,E=null,_.pop(),_.length>0?(h=_[_.length-1],ke===!0&&se.setGlobalState(C.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function qr(B,Q,L,G){if(B.visible===!1)return;if(B.layers.test(Q.layers)){if(B.isGroup)L=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(Q);else if(B.isLight)h.pushLight(B),B.castShadow&&h.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||Ze.intersectsSprite(B)){G&&be.setFromMatrixPosition(B.matrixWorld).applyMatrix4(K);let ce=F.update(B),Be=B.material;Be.visible&&p.push(B,ce,Be,L,be.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||Ze.intersectsObject(B))){let ce=F.update(B),Be=B.material;if(G&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),be.copy(B.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),be.copy(ce.boundingSphere.center)),be.applyMatrix4(B.matrixWorld).applyMatrix4(K)),Array.isArray(Be)){let de=ce.groups;for(let Ie=0,De=de.length;Ie<De;Ie++){let ye=de[Ie],Ge=Be[ye.materialIndex];Ge&&Ge.visible&&p.push(B,ce,Ge,L,be.z,ye)}}else Be.visible&&p.push(B,ce,Be,L,be.z,null)}}let ee=B.children;for(let ce=0,Be=ee.length;ce<Be;ce++)qr(ee[ce],Q,L,G)}function xo(B,Q,L,G){let R=B.opaque,ee=B.transmissive,ce=B.transparent;h.setupLightsView(L),ke===!0&&se.setGlobalState(C.clippingPlanes,L),G&&ge.viewport(T.copy(G)),R.length>0&&ls(R,Q,L),ee.length>0&&ls(ee,Q,L),ce.length>0&&ls(ce,Q,L),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Mo(B,Q,L,G){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[G.id]===void 0&&(h.state.transmissionRenderTarget[G.id]=new Xt(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?Ci:Wt,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));let ee=h.state.transmissionRenderTarget[G.id],ce=G.viewport||T;ee.setSize(ce.z*C.transmissionResolutionScale,ce.w*C.transmissionResolutionScale);let Be=C.getRenderTarget(),de=C.getActiveCubeFace(),Ie=C.getActiveMipmapLevel();C.setRenderTarget(ee),C.getClearColor(z),Y=C.getClearAlpha(),Y<1&&C.setClearColor(16777215,.5),C.clear(),He&&Me.render(L);let De=C.toneMapping;C.toneMapping=fn;let ye=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),h.setupLightsView(G),ke===!0&&se.setGlobalState(C.clippingPlanes,G),ls(B,L,G),me.updateMultisampleRenderTarget(ee),me.updateRenderTargetMipmap(ee),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let qe=0,ot=Q.length;qe<ot;qe++){let nt=Q[qe],$e=nt.object,Se=nt.geometry,st=nt.material,Ve=nt.group;if(st.side===qt&&$e.layers.test(G.layers)){let vt=st.side;st.side=Mt,st.needsUpdate=!0,Co($e,L,G,Se,st,Ve),st.side=vt,st.needsUpdate=!0,Ge=!0}}Ge===!0&&(me.updateMultisampleRenderTarget(ee),me.updateRenderTargetMipmap(ee))}C.setRenderTarget(Be,de,Ie),C.setClearColor(z,Y),ye!==void 0&&(G.viewport=ye),C.toneMapping=De}function ls(B,Q,L){let G=Q.isScene===!0?Q.overrideMaterial:null;for(let R=0,ee=B.length;R<ee;R++){let ce=B[R],Be=ce.object,de=ce.geometry,Ie=ce.group,De=ce.material;De.allowOverride===!0&&G!==null&&(De=G),Be.layers.test(L.layers)&&Co(Be,Q,L,de,De,Ie)}}function Co(B,Q,L,G,R,ee){B.onBeforeRender(C,Q,L,G,R,ee),B.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),R.onBeforeRender(C,Q,L,G,B,ee),R.transparent===!0&&R.side===qt&&R.forceSinglePass===!1?(R.side=Mt,R.needsUpdate=!0,C.renderBufferDirect(L,Q,G,R,B,ee),R.side=cn,R.needsUpdate=!0,C.renderBufferDirect(L,Q,G,R,B,ee),R.side=qt):C.renderBufferDirect(L,Q,G,R,B,ee),B.onAfterRender(C,Q,L,G,R,ee)}function hs(B,Q,L){Q.isScene!==!0&&(Q=fe);let G=$.get(B),R=h.state.lights,ee=h.state.shadowsArray,ce=R.state.version,Be=V.getParameters(B,R.state,ee,Q,L),de=V.getProgramCacheKey(Be),Ie=G.programs;G.environment=B.isMeshStandardMaterial?Q.environment:null,G.fog=Q.fog,G.envMap=(B.isMeshStandardMaterial?Je:We).get(B.envMap||G.environment),G.envMapRotation=G.environment!==null&&B.envMap===null?Q.environmentRotation:B.envMapRotation,Ie===void 0&&(B.addEventListener("dispose",X),Ie=new Map,G.programs=Ie);let De=Ie.get(de);if(De!==void 0){if(G.currentProgram===De&&G.lightsStateVersion===ce)return _o(B,Be),De}else Be.uniforms=V.getUniforms(B),B.onBeforeCompile(Be,C),De=V.acquireProgram(Be,de),Ie.set(de,De),G.uniforms=Be.uniforms;let ye=G.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(ye.clippingPlanes=se.uniform),_o(B,Be),G.needsLights=vc(B),G.lightsStateVersion=ce,G.needsLights&&(ye.ambientLightColor.value=R.state.ambient,ye.lightProbe.value=R.state.probe,ye.directionalLights.value=R.state.directional,ye.directionalLightShadows.value=R.state.directionalShadow,ye.spotLights.value=R.state.spot,ye.spotLightShadows.value=R.state.spotShadow,ye.rectAreaLights.value=R.state.rectArea,ye.ltc_1.value=R.state.rectAreaLTC1,ye.ltc_2.value=R.state.rectAreaLTC2,ye.pointLights.value=R.state.point,ye.pointLightShadows.value=R.state.pointShadow,ye.hemisphereLights.value=R.state.hemi,ye.directionalShadowMap.value=R.state.directionalShadowMap,ye.directionalShadowMatrix.value=R.state.directionalShadowMatrix,ye.spotShadowMap.value=R.state.spotShadowMap,ye.spotLightMatrix.value=R.state.spotLightMatrix,ye.spotLightMap.value=R.state.spotLightMap,ye.pointShadowMap.value=R.state.pointShadowMap,ye.pointShadowMatrix.value=R.state.pointShadowMatrix),G.currentProgram=De,G.uniformsList=null,De}function vo(B){if(B.uniformsList===null){let Q=B.currentProgram.getUniforms();B.uniformsList=Ii.seqWithValue(Q.seq,B.uniforms)}return B.uniformsList}function _o(B,Q){let L=$.get(B);L.outputColorSpace=Q.outputColorSpace,L.batching=Q.batching,L.batchingColor=Q.batchingColor,L.instancing=Q.instancing,L.instancingColor=Q.instancingColor,L.instancingMorph=Q.instancingMorph,L.skinning=Q.skinning,L.morphTargets=Q.morphTargets,L.morphNormals=Q.morphNormals,L.morphColors=Q.morphColors,L.morphTargetsCount=Q.morphTargetsCount,L.numClippingPlanes=Q.numClippingPlanes,L.numIntersection=Q.numClipIntersection,L.vertexAlphas=Q.vertexAlphas,L.vertexTangents=Q.vertexTangents,L.toneMapping=Q.toneMapping}function Mc(B,Q,L,G,R){Q.isScene!==!0&&(Q=fe),me.resetTextureUnits();let ee=Q.fog,ce=G.isMeshStandardMaterial?Q.environment:null,Be=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Nn,de=(G.isMeshStandardMaterial?Je:We).get(G.envMap||ce),Ie=G.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,De=!!L.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ye=!!L.morphAttributes.position,Ge=!!L.morphAttributes.normal,qe=!!L.morphAttributes.color,ot=fn;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ot=C.toneMapping);let nt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$e=nt!==void 0?nt.length:0,Se=$.get(G),st=h.state.lights;if(ke===!0&&(J===!0||B!==E)){let wt=B===E&&G.id===x;se.setState(G,B,wt)}let Ve=!1;G.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==st.state.version||Se.outputColorSpace!==Be||R.isBatchedMesh&&Se.batching===!1||!R.isBatchedMesh&&Se.batching===!0||R.isBatchedMesh&&Se.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Se.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Se.instancing===!1||!R.isInstancedMesh&&Se.instancing===!0||R.isSkinnedMesh&&Se.skinning===!1||!R.isSkinnedMesh&&Se.skinning===!0||R.isInstancedMesh&&Se.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Se.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Se.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Se.instancingMorph===!1&&R.morphTexture!==null||Se.envMap!==de||G.fog===!0&&Se.fog!==ee||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==se.numPlanes||Se.numIntersection!==se.numIntersection)||Se.vertexAlphas!==Ie||Se.vertexTangents!==De||Se.morphTargets!==ye||Se.morphNormals!==Ge||Se.morphColors!==qe||Se.toneMapping!==ot||Se.morphTargetsCount!==$e)&&(Ve=!0):(Ve=!0,Se.__version=G.version);let vt=Se.currentProgram;Ve===!0&&(vt=hs(G,Q,R));let Zn=!1,_t=!1,Di=!1,rt=vt.getUniforms(),Qt=Se.uniforms;if(ge.useProgram(vt.program)&&(Zn=!0,_t=!0,Di=!0),G.id!==x&&(x=G.id,_t=!0),Zn||E!==B){ge.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),rt.setValue(v,"projectionMatrix",B.projectionMatrix),rt.setValue(v,"viewMatrix",B.matrixWorldInverse);let Ct=rt.map.cameraPosition;Ct!==void 0&&Ct.setValue(v,ue.setFromMatrixPosition(B.matrixWorld)),ve.logarithmicDepthBuffer&&rt.setValue(v,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&rt.setValue(v,"isOrthographic",B.isOrthographicCamera===!0),E!==B&&(E=B,_t=!0,Di=!0)}if(R.isSkinnedMesh){rt.setOptional(v,R,"bindMatrix"),rt.setOptional(v,R,"bindMatrixInverse");let wt=R.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),rt.setValue(v,"boneTexture",wt.boneTexture,me))}R.isBatchedMesh&&(rt.setOptional(v,R,"batchingTexture"),rt.setValue(v,"batchingTexture",R._matricesTexture,me),rt.setOptional(v,R,"batchingIdTexture"),rt.setValue(v,"batchingIdTexture",R._indirectTexture,me),rt.setOptional(v,R,"batchingColorTexture"),R._colorsTexture!==null&&rt.setValue(v,"batchingColorTexture",R._colorsTexture,me));let Rt=L.morphAttributes;if((Rt.position!==void 0||Rt.normal!==void 0||Rt.color!==void 0)&&te.update(R,L,vt),(_t||Se.receiveShadow!==R.receiveShadow)&&(Se.receiveShadow=R.receiveShadow,rt.setValue(v,"receiveShadow",R.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Qt.envMap.value=de,Qt.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&Q.environment!==null&&(Qt.envMapIntensity.value=Q.environmentIntensity),_t&&(rt.setValue(v,"toneMappingExposure",C.toneMappingExposure),Se.needsLights&&Cc(Qt,Di),ee&&G.fog===!0&&j.refreshFogUniforms(Qt,ee),j.refreshMaterialUniforms(Qt,G,O,ie,h.state.transmissionRenderTarget[B.id]),Ii.upload(v,vo(Se),Qt,me)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ii.upload(v,vo(Se),Qt,me),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&rt.setValue(v,"center",R.center),rt.setValue(v,"modelViewMatrix",R.modelViewMatrix),rt.setValue(v,"normalMatrix",R.normalMatrix),rt.setValue(v,"modelMatrix",R.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let wt=G.uniformsGroups;for(let Ct=0,$r=wt.length;Ct<$r;Ct++){let Rn=wt[Ct];Ue.update(Rn,vt),Ue.bind(Rn,vt)}}return vt}function Cc(B,Q){B.ambientLightColor.needsUpdate=Q,B.lightProbe.needsUpdate=Q,B.directionalLights.needsUpdate=Q,B.directionalLightShadows.needsUpdate=Q,B.pointLights.needsUpdate=Q,B.pointLightShadows.needsUpdate=Q,B.spotLights.needsUpdate=Q,B.spotLightShadows.needsUpdate=Q,B.rectAreaLights.needsUpdate=Q,B.hemisphereLights.needsUpdate=Q}function vc(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(B,Q,L){let G=$.get(B);G.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),$.get(B.texture).__webglTexture=Q,$.get(B.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:L,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,Q){let L=$.get(B);L.__webglFramebuffer=Q,L.__useDefaultFramebuffer=Q===void 0};let _c=v.createFramebuffer();this.setRenderTarget=function(B,Q=0,L=0){U=B,S=Q,D=L;let G=!0,R=null,ee=!1,ce=!1;if(B){let de=$.get(B);if(de.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(v.FRAMEBUFFER,null),G=!1;else if(de.__webglFramebuffer===void 0)me.setupRenderTarget(B);else if(de.__hasExternalTextures)me.rebindTextures(B,$.get(B.texture).__webglTexture,$.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let ye=B.depthTexture;if(de.__boundDepthTexture!==ye){if(ye!==null&&$.has(ye)&&(B.width!==ye.image.width||B.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(B)}}let Ie=B.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ce=!0);let De=$.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(De[Q])?R=De[Q][L]:R=De[Q],ee=!0):B.samples>0&&me.useMultisampledRTT(B)===!1?R=$.get(B).__webglMultisampledFramebuffer:Array.isArray(De)?R=De[L]:R=De,T.copy(B.viewport),H.copy(B.scissor),N=B.scissorTest}else T.copy(Ee).multiplyScalar(O).floor(),H.copy(Le).multiplyScalar(O).floor(),N=je;if(L!==0&&(R=_c),ge.bindFramebuffer(v.FRAMEBUFFER,R)&&G&&ge.drawBuffers(B,R),ge.viewport(T),ge.scissor(H),ge.setScissorTest(N),ee){let de=$.get(B.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de.__webglTexture,L)}else if(ce){let de=Q;for(let Ie=0;Ie<B.textures.length;Ie++){let De=$.get(B.textures[Ie]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Ie,De.__webglTexture,L,de)}}else if(B!==null&&L!==0){let de=$.get(B.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,de.__webglTexture,L)}x=-1},this.readRenderTargetPixels=function(B,Q,L,G,R,ee,ce,Be=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=$.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ce!==void 0&&(de=de[ce]),de){ge.bindFramebuffer(v.FRAMEBUFFER,de);try{let Ie=B.textures[Be],De=Ie.format,ye=Ie.type;if(!ve.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=B.width-G&&L>=0&&L<=B.height-R&&(B.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Be),v.readPixels(Q,L,G,R,Ce.convert(De),Ce.convert(ye),ee))}finally{let Ie=U!==null?$.get(U).__webglFramebuffer:null;ge.bindFramebuffer(v.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(B,Q,L,G,R,ee,ce,Be=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=$.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ce!==void 0&&(de=de[ce]),de)if(Q>=0&&Q<=B.width-G&&L>=0&&L<=B.height-R){ge.bindFramebuffer(v.FRAMEBUFFER,de);let Ie=B.textures[Be],De=Ie.format,ye=Ie.type;if(!ve.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Ge),v.bufferData(v.PIXEL_PACK_BUFFER,ee.byteLength,v.STREAM_READ),B.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Be),v.readPixels(Q,L,G,R,Ce.convert(De),Ce.convert(ye),0);let qe=U!==null?$.get(U).__webglFramebuffer:null;ge.bindFramebuffer(v.FRAMEBUFFER,qe);let ot=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await RA(v,ot,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Ge),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,ee),v.deleteBuffer(Ge),v.deleteSync(ot),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,Q=null,L=0){let G=Math.pow(2,-L),R=Math.floor(B.image.width*G),ee=Math.floor(B.image.height*G),ce=Q!==null?Q.x:0,Be=Q!==null?Q.y:0;me.setTexture2D(B,0),v.copyTexSubImage2D(v.TEXTURE_2D,L,0,0,ce,Be,R,ee),ge.unbindTexture()};let yc=v.createFramebuffer(),Sc=v.createFramebuffer();this.copyTextureToTexture=function(B,Q,L=null,G=null,R=0,ee=null){ee===null&&(R!==0?(fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=R,R=0):ee=0);let ce,Be,de,Ie,De,ye,Ge,qe,ot,nt=B.isCompressedTexture?B.mipmaps[ee]:B.image;if(L!==null)ce=L.max.x-L.min.x,Be=L.max.y-L.min.y,de=L.isBox3?L.max.z-L.min.z:1,Ie=L.min.x,De=L.min.y,ye=L.isBox3?L.min.z:0;else{let Rt=Math.pow(2,-R);ce=Math.floor(nt.width*Rt),Be=Math.floor(nt.height*Rt),B.isDataArrayTexture?de=nt.depth:B.isData3DTexture?de=Math.floor(nt.depth*Rt):de=1,Ie=0,De=0,ye=0}G!==null?(Ge=G.x,qe=G.y,ot=G.z):(Ge=0,qe=0,ot=0);let $e=Ce.convert(Q.format),Se=Ce.convert(Q.type),st;Q.isData3DTexture?(me.setTexture3D(Q,0),st=v.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(me.setTexture2DArray(Q,0),st=v.TEXTURE_2D_ARRAY):(me.setTexture2D(Q,0),st=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,Q.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ve=v.getParameter(v.UNPACK_ROW_LENGTH),vt=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Zn=v.getParameter(v.UNPACK_SKIP_PIXELS),_t=v.getParameter(v.UNPACK_SKIP_ROWS),Di=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,nt.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,nt.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Ie),v.pixelStorei(v.UNPACK_SKIP_ROWS,De),v.pixelStorei(v.UNPACK_SKIP_IMAGES,ye);let rt=B.isDataArrayTexture||B.isData3DTexture,Qt=Q.isDataArrayTexture||Q.isData3DTexture;if(B.isDepthTexture){let Rt=$.get(B),wt=$.get(Q),Ct=$.get(Rt.__renderTarget),$r=$.get(wt.__renderTarget);ge.bindFramebuffer(v.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ge.bindFramebuffer(v.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let Rn=0;Rn<de;Rn++)rt&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,$.get(B).__webglTexture,R,ye+Rn),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,$.get(Q).__webglTexture,ee,ot+Rn)),v.blitFramebuffer(Ie,De,ce,Be,Ge,qe,ce,Be,v.DEPTH_BUFFER_BIT,v.NEAREST);ge.bindFramebuffer(v.READ_FRAMEBUFFER,null),ge.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(R!==0||B.isRenderTargetTexture||$.has(B)){let Rt=$.get(B),wt=$.get(Q);ge.bindFramebuffer(v.READ_FRAMEBUFFER,yc),ge.bindFramebuffer(v.DRAW_FRAMEBUFFER,Sc);for(let Ct=0;Ct<de;Ct++)rt?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Rt.__webglTexture,R,ye+Ct):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Rt.__webglTexture,R),Qt?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,wt.__webglTexture,ee,ot+Ct):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,wt.__webglTexture,ee),R!==0?v.blitFramebuffer(Ie,De,ce,Be,Ge,qe,ce,Be,v.COLOR_BUFFER_BIT,v.NEAREST):Qt?v.copyTexSubImage3D(st,ee,Ge,qe,ot+Ct,Ie,De,ce,Be):v.copyTexSubImage2D(st,ee,Ge,qe,Ie,De,ce,Be);ge.bindFramebuffer(v.READ_FRAMEBUFFER,null),ge.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Qt?B.isDataTexture||B.isData3DTexture?v.texSubImage3D(st,ee,Ge,qe,ot,ce,Be,de,$e,Se,nt.data):Q.isCompressedArrayTexture?v.compressedTexSubImage3D(st,ee,Ge,qe,ot,ce,Be,de,$e,nt.data):v.texSubImage3D(st,ee,Ge,qe,ot,ce,Be,de,$e,Se,nt):B.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,ee,Ge,qe,ce,Be,$e,Se,nt.data):B.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,ee,Ge,qe,nt.width,nt.height,$e,nt.data):v.texSubImage2D(v.TEXTURE_2D,ee,Ge,qe,ce,Be,$e,Se,nt);v.pixelStorei(v.UNPACK_ROW_LENGTH,Ve),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,vt),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Zn),v.pixelStorei(v.UNPACK_SKIP_ROWS,_t),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Di),ee===0&&Q.generateMipmaps&&v.generateMipmap(st),ge.unbindTexture()},this.initRenderTarget=function(B){$.get(B).__webglFramebuffer===void 0&&me.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?me.setTextureCube(B,0):B.isData3DTexture?me.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?me.setTexture2DArray(B,0):me.setTexture2D(B,0),ge.unbindTexture()},this.resetState=function(){S=0,D=0,U=null,ge.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=ze._getUnpackColorSpace()}};var hc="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",mo=[[0,"Unfolding"],[7.88,"Ready"],[8.64,"Groove"],[13.26,"Disco point"],[20.7,"Body wave"],[26.28,"Twist"],[31.21,"Hand up"],[32.82,"Wind back"],[33.32,"High five!"],[36.54,"Back to Ready"],[37.75,"Ready"],[38.29,"Into the cradle"]],uc="rx200/base_link",dc=[{name:"waist",type:"revolute",parent:"rx200/base_link",child:"rx200/shoulder_link",xyz:[0,0,.06566],rpy:[0,0,0],axis:[0,0,1]},{name:"shoulder",type:"revolute",parent:"rx200/shoulder_link",child:"rx200/upper_arm_link",xyz:[0,0,.03891],rpy:[0,0,0],axis:[0,1,0]},{name:"elbow",type:"revolute",parent:"rx200/upper_arm_link",child:"rx200/forearm_link",xyz:[.05,0,.2],rpy:[0,0,0],axis:[0,1,0]},{name:"wrist_angle",type:"revolute",parent:"rx200/forearm_link",child:"rx200/wrist_link",xyz:[.2,0,0],rpy:[0,0,0],axis:[0,1,0]},{name:"wrist_rotate",type:"revolute",parent:"rx200/wrist_link",child:"rx200/gripper_link",xyz:[.065,0,0],rpy:[0,0,0],axis:[1,0,0]},{name:"ee_arm",type:"fixed",parent:"rx200/gripper_link",child:"rx200/ee_arm_link",xyz:[.043,0,0],rpy:[0,0,0],axis:[1,0,0]},{name:"gripper",type:"continuous",parent:"rx200/ee_arm_link",child:"rx200/gripper_prop_link",xyz:[.0055,0,0],rpy:[0,0,0],axis:[1,0,0]},{name:"gripper_bar",type:"fixed",parent:"rx200/ee_arm_link",child:"rx200/gripper_bar_link",xyz:[0,0,0],rpy:[0,0,0],axis:[1,0,0]},{name:"ee_bar",type:"fixed",parent:"rx200/gripper_bar_link",child:"rx200/fingers_link",xyz:[.023,0,0],rpy:[0,0,0],axis:[1,0,0]},{name:"left_finger",type:"prismatic",parent:"rx200/fingers_link",child:"rx200/left_finger_link",xyz:[0,0,0],rpy:[0,0,0],axis:[0,1,0]},{name:"right_finger",type:"prismatic",parent:"rx200/fingers_link",child:"rx200/right_finger_link",xyz:[0,0,0],rpy:[0,0,0],axis:[0,1,0]},{name:"ee_gripper",type:"fixed",parent:"rx200/fingers_link",child:"rx200/ee_gripper_link",xyz:[.027575,0,0],rpy:[0,0,0],axis:[1,0,0]}],fc=[{link:"rx200/base_link",mesh:"rx200_1_base.stl",scale:[.001,.001,.001],xyz:[0,0,0],rpy:[0,0,-1.5707963267948966]},{link:"rx200/shoulder_link",mesh:"rx200_2_shoulder.stl",scale:[.001,.001,.001],xyz:[0,0,.0015],rpy:[0,0,-1.5707963267948966]},{link:"rx200/upper_arm_link",mesh:"rx200_3_upper_arm.stl",scale:[.001,.001,.001],xyz:[0,0,0],rpy:[0,0,1.5707963267948966]},{link:"rx200/forearm_link",mesh:"rx200_4_forearm.stl",scale:[.001,.001,.001],xyz:[0,0,0],rpy:[0,0,1.5707963267948966]},{link:"rx200/wrist_link",mesh:"rx200_5_wrist.stl",scale:[.001,.001,.001],xyz:[0,0,0],rpy:[0,0,1.5707963267948966]},{link:"rx200/gripper_link",mesh:"rx200_6_gripper.stl",scale:[.001,.001,.001],xyz:[-.02,0,0],rpy:[0,0,1.5707963267948966]},{link:"rx200/gripper_prop_link",mesh:"rx200_7_gripper_prop.stl",scale:[.001,.001,.001],xyz:[-.0685,0,0],rpy:[0,0,1.5707963267948966]},{link:"rx200/gripper_bar_link",mesh:"rx200_8_gripper_bar.stl",scale:[.001,.001,.001],xyz:[-.063,0,0],rpy:[0,0,1.5707963267948966]},{link:"rx200/left_finger_link",mesh:"rx200_9_gripper_finger.stl",scale:[.001,.001,.001],xyz:[0,.005,0],rpy:[3.141592653589793,3.141592653589793,0]},{link:"rx200/right_finger_link",mesh:"rx200_9_gripper_finger.stl",scale:[.001,.001,.001],xyz:[0,-.005,0],rpy:[0,3.141592653589793,0]}],Bo={"rx200_1_base.stl":{off:0,nv:2011,nt:4010,lo:[-76.536,-172,-0],hi:[76.533,76.536,65]},"rx200_2_shoulder.stl":{off:36126,nv:718,nt:1412,lo:[-63.5862,-63.3752,-4.5],hi:[63.2794,63.481,48]},"rx200_3_upper_arm.stl":{off:48906,nv:436,nt:872,lo:[-23.4,-61.25,-14.45],hi:[21.1,14.45,218.011]},"rx200_4_forearm.stl":{off:56754,nv:488,nt:972,lo:[-23,-211.25,-18.45],hi:[23,3.7402,18.45]},"rx200_5_wrist.stl":{off:65514,nv:574,nt:1152,lo:[-22,-65,-20],hi:[22,3.4492,35.25]},"rx200_6_gripper.stl":{off:75870,nv:178,nt:352,lo:[-19.9907,-63,-20],hi:[19.9907,-20,35.25]},"rx200_7_gripper_prop.stl":{off:79050,nv:228,nt:452,lo:[-10.2496,-71,-18.245],hi:[10.2496,-66,18.245]},"rx200_8_gripper_bar.stl":{off:83130,nv:426,nt:732,lo:[-51.7441,-91,-14],hi:[51.7441,-63,35.25]},"rx200_9_gripper_finger.stl":{off:90078,nv:222,nt:444,lo:[-43.15,-.0471,-14.5],hi:[12.15,16,14.5]}},pc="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4jlv1HIjDDqm1HIjIDri1HIjHTof1XIjAzpa1XIjDzhF03Ijtjcb03IjTzcB03Ij4Db40nIjcjYB03IjCjYb03IjvSQUzHIj9CEoyHIjnR8gxHIjuh0BwHIjThzRu3IjWhuTt3Ij4BpOs3Ij4BoGr3IjWhvAqnIjThyDpnIjuh1SonIjnR8znnIj9CErmnIjvSQ/lnIj9SdzknIjlivNjnIjCjY4j3IjcjZSj3Ij4DZbj3IjTzdSj3Ijtjc4j3IjDzgOj3IjKzzLhXIj1j1QhXIjpT8VhXIjfUEehXIjRUNphXIjYclB4RusTMse4BusKs303husysrO397Jpsyl3t7JF8tp363n8M843K3nXcN85BusacVx4xusa8dd4hus8sQa497J8MYI4t7J6MVm4q3nJL975husRsGA5Rus1sAm5d7J6cIk5N7Jhrg76RusxLpZ6Bus+bxu5xusX7r6597JkLwR597Jobqy563nacAq5a3nl7Gq6xus77Pj6husP7YU6huslrOA6t7J4rWy6d7JlbT96a3n0Kwc7RusN69o7Bus5q4C7N7JQrFG697JcaX/7hus7ado7husYqrH7RusqKf/7d7JGapf7d7J0afM7a3nTa4G7K3n3p2L8BusaaAR8Bus8KKN7xusMqCl797JtKIi797JJqFN763nuJhh8RusTZv78BusHpuN8N7Jqp0e8N7J5JBV8husg5MO8husH5a98RusYpOf8d7J+ZVO8d7JaJN48a3nVpqG8K3n94jt8husnovF8husQo6S8husiotU8t7JKY4i8t7JZIwf8q3np4Mf8xusUIYL8xusRYaa8t7J6Ih88t7JrHsb8xusVX4n8xus/oAo8xusWH618t7J/YC38t7JUYV98q3noYOu8t7Jt3O58husXXbk8husBHkF8xusbXZz8t7JEHmU8t7JIndX8q3nOX6P8q3ncm5E8husE3GE8husLXEU8t7JzHNJ8t7JoGZI8RusOGmn8Rus02v78RusX2k48d7J9muL8d7JFXDV8a3nkG7V8d7J8l7x7xusfWFt8BusDGTg8BussWEB8N7JPGRz8N7JO2Lz763nG2kI8a3n7Vna7husbVxr7xusqlwA797JK1+F797Jk1Lw7BusAFWd7Rusc1dB7husSlU17d7JuVfY7d7JfVuV7q3nLlpx7t7Jekuw6hus0E156xusLlA57BusJk4V697JgFDU697Jhk4K663n6VTy7K3n50YD6RusLEne6Rusi0l96d7J1EtO6t7JUEA95huseUIz5xusrEQf6Bus40LW5t7JEUXB597JW0jg6K3nSUej6N7JEzos4xusHTw65BusMT5A5RuskTzi497Joj7m5N7JzDzP463ncEJ25q3nITb54BusEzgW4husjzjC4d7JizrW4t7JjjB03RusXjKo3husOTTU3xus4zJa3t7JuzSE397JdDfu4K3noDan4N7JbCux2RusFS352husyy463BuspC2x2t7JVy/w297JbzLX3a3nFzEo3d7JQygO1xus0ylk2Bus/Str2d7J7SPt0husUCVT1Buswiaz1Rus7CUX1N7JXCd11d7JdSkT163n2SjN1t7JZiog2N7JGSCdzhusUSES0BuslyKC0Rus8yHdz97JOCNL0d7JiiVu063niySz0t7J2B2lyxus8R4jzRuslx/zzN7JviBqzt7JBiKiz63n6hoSxxus1BucyBuszhwiyhusgBx0yN7JeB33yd7J7h6zy63ngB53y97JjBhgwhusRhn0wxusEBqFxRus9hnUw97Jvxpixd7JRRymx63nmBvsxt7JShcxvxus4xfKwBuslRivwN7JPhlDwt7JDhp/w63n4hVauhusSRb5uxuswRaWvRus/xbmu97JdheBvd7JSxhDv63n/RcZv97JERV2tRusRhUZtxusixW6uBus/RUOt97JQhatuN7J/xb2uq3nmBZKut7J2hQwshus7RTTsxuspRXPs97JyBVvtd7JKxaftq3nBhVGrRus5xTprhus2BSMsBusnhXtrt7JkBWNsN7J0BVBsq3nkhUust7JyxVhqBuseBUCqhusNxWjqxusLxYOqt7J7hWtq97J7hXjra3nvhVMrd7JohYlpRusLhbCphus4xbUpt7JgRZwqN7JhhaIqa3nYBhZoBusuxfwoRusJheJoxusbhgKot7J2hego97Jlhc1pa3nVhc5pd7Jshqkmxus3BkznRusFhnEnhusixpVnd7Jxxnknt7JHhnwoK3nEhl1oN7JjhySmBusmBsZmhusRRxBmt7JYBvJm97JGxu+nK3nzh8VlBusqR6QlRuslB0PlxusUB+/ld7JPR48l97Jix2kmK3nOR28mN7JliPAjxusRCItkRusAiGekhus5SJkkd7JpSHTkt7JbSCllK3ncyBHlN7JZSb4jBus9iRZjhuskiWVjt7JNCT6j97JuyPHkK3nBCv2iBusbClGihus4SecixusACqIit7JeCjci97JcycNja3n/iY2jd7JHDAthRusXS5phhusqiyshxus6S6zht7JOS3zh97JkCt+ia3nlis7id7JwTPKghus6TH4gxusbzJFhN7JpTB4hd7JDjAbhq3nkjlsfxusljeDgBuspjWjgRusEzjXgN7JJjb0gd7J5zTqgq3nRDQZg97Jxz9VfBusqz1UfRusmTtcfhusHT6tfd7JDzyzft7JFjruf63nCzrBf97JHkRvehus7kFdexusWEK6e97JNkCvfN7JlT8pfa3n5krXdxusmkireBusWEaIeRus+UgMed7Ju0boed7JXUWheq3nhUTMet7J+VGQdRuslk9JdhusOk0Ldxus6U+udt7JkU1vd97JaUtXeK3nQUs5eN7J1lY7dBusZFThdBusr1RIdd7JSFL3dd7JsFFNdq3nUF6DchuszFsMcxusTlmecxusClx2c97JkFkIdN7JLViHdK3nHFejdN7J+2UkcRusaGOPcRus2mAEchusmWP8cd7JD2Fwct7J114Hc63nil7vct7JLGttcBuskWjDcBusumgycd7JJ2aScd7Jp2XNca3nDnOmbxusa3Debxusym0gcBushXBOcN7J6W2QcN7JlmzccK3nUGvccN7JAns9bxusWnhWbxuss3V5bxusZ3jHb97JxXXqb97JmnM0cK3nJHMXcN7JVIArbxusq30vbxusr32gb97JCnuub97JrHrXb63nTohebxuspoVCbxus/YIxbxusnIWzb97J+IKjb97JxYHEb63nU4Ccb97JPJDubxusmY2zbxus9IqDbxusgo0kcN7J4Yr0b97J3Ij8b63nP4jOb97JeZWBcBus3JIycBusu5KicN7JIJBecN7J6I9/cK3nOp2rcRusqJo+cRusEpjbcBusepqscd7J6ZdJcd7J45ZLca3nVJXwcN7J0qQwcxusT6Kkchusx58jchusFKIQc97JkJ+Pct7Jw51hcq3nCJ0Yct7JxaljdBusTqfFcxusC6cudN7JlaSac97JgaS+c63nALF5dhusnq6+dRusNawMdRusTq4kdt7J6atzdd7JFatida3nfanMdN7J9bfieBusrLULeBusWrM9dxusT7VteN7JArOhd97JeLFKd63nrLDedt7JbbypehusNbrBeRus0bkget7JlbdCed7Jo7d0ea3n2MKVfRusvsCUfBusmr6aexusT8DufN7JL772e97Jjr3ee63nBbwHe97J5MjKgBus68axfxus58SffhuscsYGgN7JccT2ft7JMsOEfq3nZcLufd7JtMwUgxus0srsgRusUso9gt7JZ8gdgd7Jishlga3nD9K5hhusUtB7hRusic5EhBusyc/Ghd7JAs6RhN7Jj818hK3nMMxjg97JYdVJiRusv9P+hxusL9NFiN7JgtECh97JO9LGh63n9tlPjRusfdjyixus9tabihus5dcyjN7JYdbdit7JidZAi63nC96JkRusvtwbkBusYduzjhusHtxUkN7JxNrujt7JdNrljq3nXNmNjd7Je+BzlBusS9/7khusp94vk97Jat2/kd7J992xkq3nruP0mBusreJvlxusm+HvlRusA+Kbl97J9OAelt7JEOGglq3nVeaXnRusg+UInBusoOR7mhus1OQsnN7J8+Oimt7JueOumq3nA+Mdmd7JyOe+oBusF+cpnxusZuZIn97JpeW4nd7J8OXVnq3ne+mMpRus+ujwoxusauhWohusRugGpN7Jtudvot7Js+cRo63nl+pqqhusSerJqBus6ukqpxusk+nXqN7JNOk7p97J/+hdp63nAeuurRus1OoMrBusHeoVrN7J4Ol2qt7J0+m0q63nIeuZshusJ+v1sBusHOtSrxusb+r2sN7JZOpVr97JLuoSsK3nqOqBtxus4erftRusCes8tBusKurXtd7JUuo3tN7JEOpxtK3nBOrCuhusXuoiuRusqOkUud7J8el2t97JeOnMuK3nj+iXvxusHOn9vRusmOlgvBusaOjnvd7J4+hNvN7JaOgeva3nh+ZYxBusRefFwhus8ucwwRusk+anwt7JQOcUwd7J4OZjwa3n2uR1xxusueXoxRusCuXFxd7J1+U3xN7J4+SVxa3n4eEFzBus7+KDyhus7OP+yBusReJYyt7JQePVyN7JcuKwya3nXd5u0BusmN/6zhusxOCCzRus9N7Hzt7JHuBRzd7Jkd+vza3nuttH0xusEt3d0Rusc9yl0d7Ju9050N7JQ9yN0a3nWddj1xus3dgK1husUtqs1BusRNjL1d7Jt9lv1N7Ji9hG1a3nfNJJ2xusKNQD2husx9W22BusmNO92d7JNNVz2N7JbtTW2K3n/c7C3Rusw9CJ3BusONA/3N7J79EB297Jdc513d7Jwy2N2q3nvUDi5d7J4VKJ7N7Jy2ba8N7JtHuq8t7Jjpjz8N7Jg6y17N7JuL4g5t7JztSOid7J1d+klN7JFufaoN7Jxuigpd7JSeq0rd7JaeqWst7JTumyut7J3Od/v97JLeRPx97JOeHXy97JHNsN097Jw9Yi197J48jv4N7JJbja6N7JMaWV7t7Jx5Dm8d7J6MVm4v//F8tp3///8M843P//btTW2P//i9hG1f//Q9yN0f//kd+vzf//cuKwyf//4+SVxf//4OZjwf//aOgevf//eOnMuP//EOpxtP//LuoSsP//0+m0q////+hdp///s+cRo///8OXVnv//ueOumv//EOGglv//992xkv//dNrljv//idZAi///O9LGh///j818hP//ishlgf//MsOEfv//jr3ee///o7d0ef//eLFKd///Fatidf//gaS+c///w51hcv//45ZLcf//6I9/cP//3Ij8b///xYHEb///rHrXb///mnM0cP//lmzccP//p2XNcf//114Hc///LViHdP//sFFNdv//aUtXeP//XUWhev//lT8pff//Fjruf///5zTqgv//DjAbhv//kCt+if//cycNjf//uyPHkP//bSCllP//ix2kmP//Gxu+nP//HhnwoP//lhc1pf//hhaIqf//7hXjrf//0BVBsv//Kxaftv///xb2uv//SxhDv///Dhp/w///RRymx///7h6zy///BiKiz///iiVu0///dSkT1///wy2N2v//bzLX3f//dDfu4P//zDzP4///cEJ25v//W0jg6P//hk4K6///6VTy7P//fVuV7v//O2Lz7///G2kI8f//FXDV8f//IndX8v//OX6P8v//UYV98v//ZIwf8v//aJN48f//VpqG8P//JqFN7///0afM7f//Ta4G7P//lbT96f//obqy5///acAq5f//i8c63f//fsIi4P//Ir3R4v//fbdF5f//lrF75///dKtw6f//HaUi6///m56P7P//9Je17f//MJGT7v//WIon7///c4Nx7///i3xx7///pnUn7///zm6T7v//Cmi17f//Y2GP7P//4Foi6///ilRw6f//aE575///gUhF5f//3ELR4v//gD0i4P//czg63f//vDMe2v//YC/R1v//ZCtX0///zSe0z///nyTty///3iEGyP//jh8ExP//sR3rv///SRzAu///WBuJt///3xpKs///3xoJr///WBvKqv//SRyTpv//sR1pov//jh9Qnv//3iFNmv//nyRmlv//zSefkv//ZCv8jv//YC+Ci///vDM1iP//czgZhf//gD0ygv//3EKCf///gUgOff//aE7Yev//ilTjeP//4Foxd///Y2HEdf//CmiedP//zm7Bc///pnUsc///i3zicv//c4Picv//WIosc///MJHBc///9JeedP//m57Edf//HaUxd///dKvjeP//lrHYev//fbcOff//Ir2Cf///fsIygv//i8cZhf//Qsw1iP//ntCCi///mtT8jv//Mdifkv//X9tmlv//H95Nmv//cOBQnv//TeJpov//teOTpv//puTKqv//HuUJr///HuVKs///puSJt///tePAu///TeLrv///cOAExP//H94GyP//X9vty///Mdi0z///mtRX0///ntDR1v//Qswe2v//RUNphTMzfUEehTMzpT8VhTMz1j1QhTMzWT1HgjMzKzzLhTMzczgZhTMzuDp/hjMzkzljhzMz3jMeiDMzzDhriDMzni9QizMzbDiIiTMzejiqijMzsjUOjzMz9DjDizMz1DnDjDMzCjY4jzMzAzr5jDMzcjZSjzMzHTo0jTMz4DZbjzMzDzgOjzMzTzdSjzMztjc4jzMzpDkVjjMzIDpxjTMzDDqtjTMz4jnljTMzYLft3jMzdL2r4jMzCjYb0zMz1DmQ1TMzsjVF0zMz9DiQ1jMzejip1zMzAzpa1TMzcjYB0zMzHTof1TMz4Db40jMzDzhF0zMzTzcB0zMztjcb0zMzpDk/1DMzIDri1DMzDDqm1DMz4jlv1DMzni8D1zMzbDjM2DMzzDjp2TMz3jM22jMzkznw2jMzczg63TMzuDrU2zMzKzyI3DMzWT0N4DMz1j0D3TMzikKr4jMzpT8+3TMzfUE23TMzRUPr3DMzmUlS3jMz5ERh3DMzPEVE3DMzI0nK3TMznEU03DMzCUd+3DMz/0Uy3DMzYUY+3DMzu0ZY3DMzWUny3TMzgEkg3jMzYLd43TMzHLeu3TMz8bbu3TMz47Yy3jMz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XABbAF0AXABdAF4AXgBdAF8AXgBfAGAAYABfAGEAYABhAGIAYgBhAGMAYgBjAGQAZABjAGUAZABlAGYAZgBlAGcAZgBnAGgAaABnAGkAaABpAGoAagBpAGsAagBrAGwAbABrAG0AbABtAG4AbgBtAG8AbgBvAHAAcABvAHEAcABxAHIAcgBxAHMAcgBzAHQAdABzAHUAdAB1AHYAdgB1AHcAdgB3AHgAeQBRAHoAegBRAFIAegBSAFQAegBUAHsAewBUAFYAewBWAFgAWABaAHsAewBaAHwAfABaAFwAfABcAF4AXgBgAHwAfABgAH0AfQBgAGIAfQBiAGQAZABmAH0AfQBmAGgAfQBoAH4AfgBoAGoAfgBqAGwAbABuAH4AfgBuAHAAeQB6AH8AfwB6AIAAfwCAAIEAgQCAAIIAggCAAIMAgwCAAIQAgwCEAIUAhQCEAIYAhgCEAIcAhwCEAIgAhwCIAIkAiQCIAIoAigCIAIsAiwCIAIwAiwCMAI0AjQCMAI4AjgCMAI8AjwCMAJAAkACMAJEAUwApAJIAkgApACoAkgAqACwAkgAsAJMAkwAsAC4AkwAuADAAMAAyAJMAkwAyAJQAlAAyADQAlAA0ADYANgA4AJQAlAA4AJUAlQA4ADoAlQA6ADwAPAA+AJUAlQA+AEAAlQBAAJYAlgBAAEIAlgBCAEQARABGAJYAlgBGAEgAUwCSAFUAVQCSAJcAVQCXAFcAVwCXAFkAWQCXAFsAWwCXAJgAWwCYAF0AXQCYAF8AXwCYAGEAYQCYAJkAYQCZAGMAYwCZAGUAZQCZAGcAZwCZAJoAZwCaAGkAaQCaAGsAawCaAG0AbQCaAG8AbwCaAHEAKwAAAJsAmwAAAAIAmwACAAQAmwAEAJwAnAAEAAYAnAAGAAgACAAKAJwAnAAKAJ0AnQAKAAwAnQAMAA4ADgAQAJ0AnQAQAJ4AngAQABIAngASABQAFAAWAJ4AngAWABgAngAYAJ8AnwAYABoAnwAaABwAHAAeAJ8AnwAeACAAKwCbAC0ALQCbAKAALQCgAC8ALwCgADEAMQCgADMAMwCgAKEAMwChADUANQChADcANwChADkAOQChAKIAOQCiADsAOwCiAD0APQCiAD8APwCiAKMAPwCjAEEAQQCjAEMAQwCjAEUARQCjAEcARwCjAEkAAwABAKQApAABAKUApAClAKYApACmAKcApwCmAKgApwCoAKkAqQCqAKcApwCqAKsAqwCqAKwAqwCsAK0ArQCuAKsAqwCuAK8ArwCuALAArwCwALEAsQCyAK8ArwCyALMArwCzALQAtACzALUAtAC1ALYAtgC3ALQAtAC3ALgAAwCkAAUABQCkALkABQC5AAcABwC5AAkACQC5AAsACwC5ALoACwC6AA0ADQC6AA8ADwC6ABEAEQC6ALsAEQC7ABMAEwC7ABUAFQC7ABcAFwC7ALwAFwC8ABkAGQC8ABsAGwC8AB0AHQC8AB8AHwC8ACEAvQC+AL8AvwC+AMAAwQDCAMMAwwDCAMQAxQDGAMcAxwDGAMgAxwDIAMkAyQDIAMoAyQDKAMsAywDKAMwAywDMAM0AzQDMAM4AzQDOAM8AzwDOANAA0ADOANEA0ADRANIA0gDRANMA0wDRANQA0wDUANUA1QDUANYA1QDWANcA1wDWANgA2ADWANkA2ADZANoA2gDZANsA2gDbANwA3ADbAN0A3QDbAN4A3gDbAN8A3gDfAOAA4ADfAOEA4QDfAOIA4QDiAOMA4wDiAOQA4wDkAOUA5QDkAOYA5gDkAOcA3wDoAOIA4gDoAOkAxwDJAOoA6gDJAOsA6gDrAOwA7ADtAOoA7gDvAM4AzgDvANEA8ADxAOIA4gDxAOQA8gDzANsA2wDzAN8A4ADhAPQA9ADhAPUA9QDhAOMA9QDjAPYA9gDjAPcA9wDjAOUA9wDlAPgA+ADlAOYA+ADmAOcA+ADnAPkA+QDnAOQA+QDkAPEA8ADiAPoA+gDiAOkA+gDpAPsA+wDpAOgA+wDoAPMA8wDoAN8AzQDPAPwA/ADPAP0A/QDPANAA/QDQAP4A/gDQANIA/gDSAP8A/wDSANMA/wDTAAABAAHTANUAAAHVAAEBAQHVANcAAQHXAAIBAgHXANgAAgHYAAMBAwHYANoAAwHaAAQBBAHaANwABAHcAAUBBQHcAN0ABQHdAAYBBgHdAN4ABgHeAAcBBwHeAOAABwHgAPQA6gDtAAgBCAHtAAkBCQHtAOwACQHsAAoBCgHsAAsBCwHsAOsACwHrAAwBDAHrAMkADAHJAMsADAHLAA0BDQHLAM0ADQHNAPwAxwDqAA4BDgHqAAgB7gDOAA8BDwHOAMwADwHMABABEAHMAMoAEAHKABEBEQHKAMgAEQHIABIBEgHIAMYAEgHGABMBEwHGAMUAEwHFAA4BDgHFAMcAFAEVARYBFgEVARcBFwEVARgBFwEYARkBGQEYARoBGgEYARsBGgEbARwBHAEbAR0BHAEdAR4BHAEeAR8BHwEeASABHwEgASEBIgEhASMBIwEhASABIgEjASQBJAEjASUBJAElASYBJgElAScBJgEnASgBKAEnASkBKAEpASoBKgEpASsBKgErASwBLAErAS0BLAEtAb8AvwAtAb0AwQDDAC4BLgHDAC8BLgEvATABMAEvATEBMAExATIBMgExATMBMgEzATQBNAEzATUBNAE1ATYBNgE1ATcBNgE3ATgBOAE3ATkBOgE4ATsBOwE4ATkBOwE8AToBOgE8AT0BPQE8AT4BPQE+AT8BPwE+AUABQAE+AUEBQAFBAUIBQgFBAUMBQgFDAUQBQgFEAUUBRQFEAUYBRQFGAUcBSAFJAUoBSgFJAbgASgG4AEsBSwG4ALcASwG3AEwBTAG3ALYATAG2AE0BTQG2ALUATQG1AE4BTgG1ALMATgGzAE8BTwGzALIATwGyAFABUAGyALEAUAGxAFEBUQGxALAAUQGwAFIBUgGwAK4AUgGuAFMBUwGuAK0AUwGtAFQBVAGtAKwAVAGsAFUBVQGsAKoAVQGqAFYBVgGqAKkAVgGpAFcBVwGpAKgAVwGoAFgBWAGoAKYAWAGmAFkBWQGmAKUAWQGlAFoBWgGlAAEASQFIAVsBWwFIAVwBWwFcAV0BXQFcAV4BXQFeAV8BYAFhAWIBYgFhAWMBYgFjAWQBZAFjAWUBZAFlAWYBZgFlAWcBZgFnAWgBaAFnAWkBaAFpAWoBYQFgAWsBawFgAWwBawFsAW0BbQFsAW4BbQFuAW8BbwFuAXABbwFwAXEBcQFwAXIBcQFyAXMBcwFyAXQBcwF0AXUBdQF0AXYBdQF2AXcBdwF2AXgBdwF4AXkBeQF4AXoBeQF6AXsBewF6AXwBewF8AX0BfQF8AX4BfQF+AX8BfwF+AYABfwGAAYEBgQGAAYIBgQGCAYMBgwGCAYQBgwGEAYUBhQGEAYYBhQGGAYcBhwGGAVoBiAGJAYoBigGJAYsBigGLAYwBjAGLAY0BjAGNAY4BjgGNAY8BjgGPAZABkAGPAZEBkAGRAZIBiQGIAZMBkwGIAZQBkwGUAZUBlQGUAZYBlQGWAZcBlwGWAZgBlwGYAZkBmQGYAZoBmQGaAZsBmwGaAZwBmwGcAZ0BnQGcAZ4BnQGeAZ8BnwGeAaABnwGgAaEBoQGgAaIBoQGiAaMBowGiAaQBowGkAaUBpQGkAaYBpQGmAacBpwGmAagBpwGoAakBqQGoAaoBqQGqAasBqwGqAawBqwGsAa0BrQGsAa4BrQGuAa8BrwGuAYcBsAGxAbIBsgGxAbMBsgGzAbQBtAGzAbUBtAG1AbYBtgG1AbcBtgG3AbgBuAG3AbkBuAG5AboBsQGwAbsBuwGwAbwBuwG8Ab0BvQG8Ab4BvQG+Ab8BvwG+AcABvwHAAcEBwQHAAcIBwQHCAcMBwwHCAcQBwwHEAcUBxQHEAcYBxQHGAccBxwHGAcgBxwHIAckByQHIAcoByQHKAcsBywHKAcwBywHMAc0BzQHMAc4BzQHOAc8BzwHOAdABzwHQAdEB0QHQAdIB0QHSAdMB0wHSAdQB0wHUAdUB1QHUAdYB1QHWAdcB1wHWAa8B2AGQANkB2QGQAJEA2QGRANoB2gGRANsB2gHbAdwB3AHbAd0B3AHdAd4B3gHdAd8B3gHfAeABkADYAY8AjwDYAeEBjwDhAY4AjgDhAeIBjgDiAY0AjQDiAeMBjQDjAYsAiwDjAeQBiwDkAYoAigDkAeUBigDlAYkAiQDlAeYBiQDmAYcAhwDmAecBhwDnAYYAhgDnAegBhgDoAYUAhQDoAekBhQDpAYMAgwDpAeoBgwDqAYIAggDqAesBggDrAYEAgQDrAewBgQDsAX8AfwDsAe0BfwDtAXkAeQDtAe4BeQDuAVEAUQDuAdcBswGxAe8B7wGxAbsB7wG7Ab0BvQG/Ae8B7wG/AfAB8AG/AcEB8AHBAcMBwwHFAfAB8AHFAccB8AHHAfEB8QHHAckB8QHJAcsBywHNAfEB8QHNAfIB8gHNAc8B8gHPAdEB0QHTAfIB8gHTAfMB8wHTAdUB8wHVAdcB1wHuAfMB8wHuAe0B8wHtAfQB9AHtAewB9AHsAesB6wHqAfQB9AHqAfUB9QHqAekB9QHpAegB6AHnAfUB9QHnAfYB9gHnAeYB9gHmAeUB5QHkAfYB9gHkAfcB9wHkAeMB9wHjAeIB4gHhAfcB9wHhAdgB9wHYAdkBiwGJAfgB+AGJAZMB+AGTAZUBlQGXAfgB+AGXAZkB+AGZAfkB+QGZAZsB+QGbAZ0BnQGfAfkB+QGfAfoB+gGfAaEB+gGhAaMBowGlAfoB+gGlAfsB+wGlAacB+wGnAakBqQGrAfsB+wGrAfwB/AGrAa0B/AGtAa8BrwHWAfwB/AHWAdQB/AHUAf0B/QHUAdIB/QHSAdAB0AHOAf0B/QHOAf4B/gHOAcwB/gHMAcoBygHIAf4B/gHIAf8B/wHIAcYB/wHGAcQBxAHCAf8B/wHCAQACAALCAcABAALAAb4BvgG8AQACAAK8AbABAAKwAbIBYwFhAQECAQJhAWsBAQJrAW0BbQFvAQECAQJvAXEBAQJxAQICAgJxAXMBAgJzAXUBdQF3AQICAgJ3AQMCAwJ3AXkBAwJ5AXsBewF9AQMCAwJ9AQQCBAJ9AX8BBAJ/AYEBgQGDAQQCBAKDAQUCBQKDAYUBBQKFAYcBhwGuAQUCBQKuAawBBQKsAQYCBgKsAaoBBgKqAagBqAGmAQYCBgKmAQcCBwKmAaQBBwKkAaIBogGgAQcCBwKgAQgCCAKgAZ4BCAKeAZwBnAGaAQgCCAKaAZgBCAKYAQkCCQKYAZYBCQKWAZQBlAGIAQkCCQKIAYoBSgFLAQoCCgJLAUwBCgJMAU0BTQFOAQoCCgJOAU8BCgJPAQsCCwJPAVABCwJQAVEBUQFSAQsCCwJSAQwCDAJSAVMBDAJTAVQBVAFVAQwCDAJVAQ0CDQJVAVYBDQJWAVcBVwFYAQ0CDQJYAQ4CDgJYAVkBDgJZAVoBWgGGAQ4CDgKGAYQBDgKEAQ8CDwKEAYIBDwKCAYABgAF+AQ8CDwJ+ARACEAJ+AXwBEAJ8AXoBegF4ARACEAJ4ARECEQJ4AXYBEQJ2AXQBdAFyARECEQJyAXABEQJwARICEgJwAW4BEgJuAWwBbAFgARICEgJgAWIBXQFfARMCEwJfAV4BEwJeAVwBEwJcARQCFAJcAUgBFAJIAUoBFAJKARUCFQJKAQoCFQIKAhYCFgIKAgsCFgILAgwCFgIMAhcCFwIMAg0CFwINAhgCGAINAg4CGAIOAhkCGQIOAg8CGQIPAhoCGgIPAhACGgIQAhsCGwIQAhECGwIRAhwCHAIRAhICHAISAh0CHQISAmIBHQJiAR4CHgJiAWQBHgJkAWYBZgFoAR4CHgJoAR8CHwJoAWoBHwJqAWkBaQFnAR8CHwJnASACIAJnAWUBIAJlAWMBYwEBAiACIAIBAiECIQIBAgICIQICAiICIgICAgMCIgIDAiMCIwIDAgQCIwIEAiQCJAIEAgUCJAIFAiUCJQIFAgYCJQIGAiYCJgIGAgcCJgIHAicCJwIHAggCJwIIAigCKAIIAgkCKAIJAikCKQIJAooBKQKKASoCKgKKAYwBKgKMAY4BjgGQASoCKgKQASsCKwKQAZIBKwKSAZEBkQGPASsCKwKPAY0BKwKNASwCLAKNAYsBLAKLAfgBLAL4AS0CLQL4AfkBLQL5AS4CLgL5AfoBLgL6AS8CLwL6AfsBLwL7ATACMAL7AfwBMAL8ATECMQL8Af0BMQL9ATICMgL9Af4BMgL+ATMCMwL+Af8BMwL/ATQCNAL/AQACNAIAAjUCNQIAArIBNQKyATYCNgKyAbQBNgK0AbYBtgG4ATYCNgK4AboBNgK6ATcCNwK6AbkBNwK5AbcBtwG1ATcCNwK1ATgCOAK1AbMBOAKzAe8BOALvATkCOQLvAfABOQLwAToCOgLwAfEBOgLxATsCOwLxAfIBOwLyATwCPALyAfMBPALzAT0CPQLzAfQBPQL0AT4CPgL0AfUBPgL1AT8CPwL1AfYBPwL2AUACQAL2AfcBQAL3AUECQQL3AdkBQQLZAdoBQQLaAUICQgLaAdwBQgLcAd4B3gHgAUICQgLgAUMCQwLgAd8BQwLfAd0B3QHbAUMCQwLbAZEAQwKRAEQCRAKRAIwARAKMAEUCRQKMAIgARQKIAEYCRgKIAIQARgKEAEcCRwKEAIAARwKAAEgCSAKAAHoASAJ6AEkCSQJ6AHsASQJ7AEoCSgJ7AHwASgJ8AEsCSwJ8AH0ASwJ9AEwCTAJ9AH4ATAJ+AE0CTQJ+AHAATQJwAHIATQJyAE4CTgJyAHQATgJ0AHYAdgB4AE4CTgJ4AE8CTwJ4AHcATwJ3AHUAdQBzAE8CTwJzAHEATwJxAFACUAJxAJoAUAKaAFECUQKaAJkAUQKZAFICUgKZAJgAUgKYAFMCUwKYAJcAUwKXAFQCVAKXAJIAVAKSAFUCVQKSAJMAVQKTAFYCVgKTAJQAVgKUAFcCVwKUAJUAVwKVAFgCWAKVAJYAWAKWAFkCWQKWAEgAWQJIAEoASgBMAFkCWQJMAFoCWgJMAE4AWgJOAFAAUABPAFoCWgJPAFsCWwJPAE0AWwJNAEsASwBJAFsCWwJJAFwCXAJJAKMAXAKjAF0CXQKjAKIAXQKiAF4CXgKiAKEAXgKhAF8CXwKhAKAAXwKgAGACYAKgAJsAYAKbAGECYQKbAJwAYQKcAGICYgKcAJ0AYgKdAGMCYwKdAJ4AYwKeAGQCZAKeAJ8AZAKfAGUCZQKfACAAZQIgACIAIgAkAGUCZQIkAGYCZgIkACYAZgImACgAKAAnAGYCZgInAGcCZwInACUAZwIlACMAIwAhAGcCZwIhAGgCaAIhALwAaAK8AGkCaQK8ALsAaQK7AGoCagK7ALoAagK6AGsCawK6ALkAawK5AGwCbAK5AKQAbAKkAG0CbQKkAKcAbQKnAG4CbgKnAKsAbgKrAG8CbwKrAK8AbwKvALQAbwK0AHACcAK0ALgAcAK4AHECcQK4AEkBcQJJAVsBcQJbARMCEwJbAV0BcgLBAEcBRwHBADoBRwE6AT0BwQByAsIAwgByAnMCwgBzAnQCdAJ1AsIAwgB1AnYCwgB2AncCwgB3AngCeAJ3AnkCeAJ5AnoCegJ7AngCeAJ7AnwCeAJ8An0CeAJ9An4CfgJ9An8CfgJ/AoACgAJ/AoECgAKBAoICggKDAoACgAKDAoQCgAKEAoUCgAKGAn4CfgKGAocChwKGAogChwKIAokCiQKKAocChwKKAosCjAJaAXgCeAJaAQEAeAIBAMIAwgABAI0CjQIBAI4CjgIBAI8CjwIBAJACkAIBAJECkQIBAJICkgIBAJMCkwIBAJQClAIBAJUClQIBAAAAlQIAAJYClgIAAJcClwIAAJgCmAIAAJkCmQIAAJoCmgIAAJsCmwIAAJwCnAIAAJ0CnQIAAJ4CngIAAPIA8gAAACkA8gApAO8A7wApAJ8CnwIpAKACoAIpAKECoQIpAKICogIpAKMCowIpAKQCpAIpAKUCpQIpAKYCpgIpAKcCpwIpAFEApwJRAKgCqAJRAKkCqQJRAKoCqgJRAKsCqwJRAKwCrAJRAK0CrQJRAK4CrgJRAK8CrwJRALACsAJRAMAAwABRALECwACxArICsgKxArMCswKxArQCtAKxArUCtQKxArYCtgKxArcCtwKxArgCtwK4ArkCuQK4AroCuQK6ArsCuwK6ArwCvAK6Ar0CvQK6Ar4CvgK6Ar8CjALAAloBWgHAAsECWgHBAsICwgLDAloBWgHDAsQCWgHEAsUCxQLGAloBWgHGAscCWgHHAsgCWgHIAocBhwHIAskChwHJAsoCygLLAocBhwHLAswChwHMAs0CzQLOAocBhwHOAs8ChwHPAtAC0ALRAocBhwHRAtIChwHSAq8BrwHSAtMCrwHTAtQC1QLWAtEC0QLWAtcC0QLXAtgC2QLaAtUC1QLaAtsC1QLbAtYC1gLbAtwC3ALbAt0C3ALdAt4C3gLfAtwC3ALfAuAC3ALgAuEC4QLiAtwC2ALjAtEC0QLjAuQC0QLkAuUC0QLlAtIC0gLlAuYC0gLmAucC5wLoAtIC0gLoAukC0gLpAuoC0gLqAusC6wLqAuwC6wLsAu0C7QLsAu4C7gLsAu8C7wLsAvAC8ALsAvEC8QLsAvIC7QLzAusC6wLzAvQC6wL0AvUC9QL2AusC6wL2AvcC6wL3AvgC1AL5Aq8BrwH5AvoCrwH6AvsC+wL8Aq8BrwH8Av0CrwH9Av4C/gL/Aq8BrwH/AtcB1wH/AgAD1wEAAwEDAQMCA9cB1wECAwMD1wEDAwQDBAMFA9cB1wEFAwYD1wEGAwcDBwMIA9cB1wEIA7EC1wGxAlEACQMKA7gCuAIKAwsDuAILAwwDDAMNA7gCuAINAw4DuAIOA7oCsgIPA8AAwAAPAxADwAAQAxEDEQMSA8AAwAASAxMDwAATA78AvwATAxYBvwAWASEBIQEWAR8BHwEWARwBHAEWARoBGgEWARkBGQEWARcBIQEiAb8AvwAiASwBLAEiASoBKgEiASgBKAEiASYBJgEiASQB7gD9AO8A7wD9AP4A7wD+AP8ADwEOAe4A7gAOAQgB7gAIAfwA/AAIAQ0BDQEIAQwBDAEIAQsBCwEIAQoBCgEIAQkBDwEQAQ4BDgEQAREBDgERARIBEgETAQ4B/AD9AO4A/wAAAe8A7wAAAQEB7wABAQIB7wACAfIA8gACAQMB8gADAQQBBAEFAfIA8gAFAQYB8gAGAQcB9ADwAAcBBwHwAPMABwHzAPIA8AD0APEA8QD0APUA8QD1APYA9gD3APEA8QD3APgA8QD4APkA+gD7APAA8AD7APMAOgHBADgBOAHBAC4BOAEuATABMAEyATgBOAEyATQBOAE0ATYBPQE/AUcBRwE/AUABRwFAAUIBQgFFAUcBFAIUAxMCEwIUAxUDEwIVAxYDFgMVAxcDFgMXAxgDGAMXAxkDGAMZAxoDFQIbAxQCFAIbAxwDFAIcAx0DHQMcAx4DHQMeAx8DHwMeAyADHwMgAxkDFgIhAxUCFQIhAyIDFQIiAxsDGwMiAyMDGwMjAyQDJAMjAyADJAMgAx4DFwIlAxYCFgIlAyYDFgImAycDJwMmAygDJwMoAykDKQMoAyoDKQMqAysDGAIsAxcCFwIsAy0DFwItAy4DLgMtAy8DLgMvAzADMAMvAzEDMAMxAyoDGQIyAxgCGAIyAzMDGAIzAywDLAMzAzQDLAM0AzUDNQM0AzEDNQMxAy8DGgI2AxkCGQI2AzcDGQI3AzgDOAM3AzkDOAM5AzoDOgM5AzsDOgM7AzwDGwI9AxoCGgI9Az4DGgI+Az8DPwM+A0ADPwNAA0EDQQNAA0IDQQNCAzsDHAJDAxsCGwJDA0QDGwJEAz0DPQNEA0UDPQNFA0YDRgNFA0IDRgNCA0ADHQJHAxwCHAJHA0gDHAJIA0kDSQNIA0oDSQNKA0sDSwNKA0wDSwNMA00DHgJOAx0CHQJOA08DHQJPA1ADUANPA1EDUANRA1IDUgNRA1MDUgNTA0wDHwJUAx4CHgJUA1UDHgJVA04DTgNVA1YDTgNWA1cDVwNWA1MDVwNTA1EDIAJYAx8CHwJYA1kDHwJZA1oDWgNZA1sDWgNbA1wDXANbA10DXANdA14DXgNdA1YDXgNWA1UDIQJfAyACIAJfA2ADIAJgA2EDYQNgA2IDYQNiA2MDYwNiA2QDYwNkA2UDIgJmAyECIQJmA2cDIQJnA18DXwNnA2gDXwNoA2kDaQNoA2QDaQNkA2IDIwJqAyICIgJqA2sDIgJrA2wDbANrA20DbANtA24DbgNtA28DbgNvA3ADcANvA2gDcANoA2cDJAJxAyMCIwJxA3IDIwJyA3MDcwNyA3QDcwN0A3UDdQN0A3YDdQN2A3cDJQJ4AyQCJAJ4A3kDJAJ5A3EDcQN5A3oDcQN6A3sDewN6A3YDewN2A3QDJgJ8AyUCJQJ8A30DJQJ9A34DfgN9A38DfgN/A4ADgAN/A4EDgAOBA4IDggOBA3oDggN6A3kDJwKDAyYCJgKDA4QDJgKEA4UDhQOEA4YDhQOGA4cDhwOGA4gDhwOIA4kDKAKKAycCJwKKA4sDJwKLA4MDgwOLA4wDgwOMA40DjQOMA4gDjQOIA4YDKQKOAygCKAKOA48DKAKPA5ADkAOPA5EDkAORA5IDkgORA5MDkgOTA5QDlAOTA4wDlAOMA4sDKgKVAykCKQKVA5YDKQKWA5cDlwOWA5gDlwOYA5kDmQOYA5oDmQOaA5sDKwKcAyoCKgKcA50DKgKdA5UDlQOdA54DlQOeA58DnwOeA5oDnwOaA5gDLAKgAysCKwKgA6EDKwKhA6IDogOhA6MDogOjA6QDpAOjA6UDpAOlA6YDpgOlA54DpgOeA50DLQKnAywCLAKnA6gDLAKoA6kDqQOoA6oDqQOqA6sDqwOqA6wDqwOsA60DrQOsA6MDrQOjA6EDLgKuAy0CLQKuA68DLQKvA6cDpwOvA7ADpwOwA6gDqAOwA6oDLwKxAy4CLgKxA7IDLgKyA7MDswOyA7QDswO0A7UDtQO0A7YDtQO2A7cDtwO2A7gDtwO4A68DrwO4A7ADMAK5Ay8CLwK5A7oDLwK6A7sDuwO6A7wDuwO8A70DvQO8A74DvQO+A78DvwO+A7QDvwO0A7IDMQLAAzACMALAA8EDMALBA7kDuQPBA8IDuQPCA8MDwwPCA8QDwwPEA7wDvAPEA74DMgLFAzECMQLFA8YDMQLGA8cDxwPGA8gDxwPIA8kDyQPIA8oDyQPKA8sDywPKA8IDywPCA8EDMwLMAzICMgLMA80DMgLNA84DzgPNA88DzgPPA9AD0APPA9ED0APRA9ID0gPRA8gD0gPIA8YDNALTAzMCMwLTA9QDMwLUA8wDzAPUA9UDzAPVA9YD1gPVA9cD1gPXA88DzwPXA9EDNQLYAzQCNALYA9kDNALZA9oD2gPZA9sD2gPbA9wD3APbA90D3APdA94D3gPdA9UD3gPVA9QDNgLfAzUCNQLfA+ADNQLgA+ED4QPgA+ID4QPiA+MD4wPiA+QD4wPkA+UD5QPkA9sD5QPbA9kDNwLmAzYCNgLmA+cDNgLnA98D3wPnA+gD3wPoA+kD6QPoA+oD6QPqA+ID4gPqA+QDOALrAzcCNwLrA+wDNwLsA+0D7QPsA+4D7QPuA+8D7wPuA/AD7wPwA/ED8QPwA+gD8QPoA+cDOQLyAzgCOALyA/MDOALzA/QD9APzA/UD9AP1A/YD9gP1A/cD9gP3A/gD+AP3A+4D+APuA+wDOgL5AzkCOQL5A/oDOQL6A/ID8gP6A/sD8gP7A/wD/AP7A/0D/AP9A/UD9QP9A/cDOwL+AzoCOgL+A/8DOgL/AwAEAAT/AwEEAAQBBAIEAgQBBAMEAgQDBAQEBAQDBP0DBAT9A/sDPAIFBDsCOwIFBAYEOwIGBAcEBwQGBAgEBwQIBAkECQQIBAoECQQKBAsECwQKBAEECwQBBP8DPQIMBDwCPAIMBA0EPAINBAUEBQQNBA4EBQQOBA8EDwQOBBAEDwQQBAgECAQQBAoEPgIRBD0CPQIRBBIEPQISBBMEEwQSBBQEEwQUBBUEFQQUBBYEFQQWBBcEFwQWBBAEFwQQBA4EPwIYBD4CPgIYBBkEPgIZBBoEGgQZBBsEGgQbBBwEHAQbBB0EHAQdBB4EHgQdBBQEHgQUBBIEQAIfBD8CPwIfBCAEPwIgBBgEGAQgBCEEGAQhBCIEIgQhBCMEIgQjBBsEGwQjBB0EQQIkBEACQAIkBCUEQAIlBCYEJgQlBCcEJgQnBCgEKAQnBCkEKAQpBCoEKgQpBCMEKgQjBCEEQgIrBEECQQIrBCwEQQIsBC0ELQQsBC4ELQQuBC8ELwQuBDAELwQwBDEEMQQwBCcEMQQnBCUEQwIyBEICQgIyBDMEQgIzBCsEKwQzBDQEKwQ0BDUENQQ0BDYENQQ2BC4ELgQ2BDAERAI3BEMCQwI3BDgEQwI4BDkEOQQ4BDoEOQQ6BDsEOwQ6BDwEOwQ8BD0EPQQ8BDYEPQQ2BDQERQI+BEQCRAI+BD8ERAI/BEAEQAQ/BEEEQARBBEIEQgRBBEMEQgRDBEQERARDBDoERAQ6BDgERgJFBEUCRQJFBEYERQJGBD4EPgRGBEcEPgRHBEgESARHBEkESARJBEEEQQRJBEMERwJKBEYCRgJKBEsERgJLBEwETARLBE0ETARNBE4ETgRNBE8ETgRPBFAEUARPBEkEUARJBEcESAJRBEcCRwJRBFIERwJSBFMEUwRSBFQEUwRUBFUEVQRUBFYEVQRWBFcEVwRWBE8EVwRPBE0ESQJYBEgCSAJYBFkESAJZBFEEUQRZBFoEUQRaBFsEWwRaBFwEWwRcBFQEVARcBFYESgJdBEkCSQJdBF4ESQJeBF8EXwReBGAEXwRgBGEEYQRgBGIEYQRiBGMEYwRiBFwEYwRcBFoESwJkBEoCSgJkBGUESgJlBGYEZgRlBGcEZgRnBGgEaARnBGkEaARpBGoEagRpBGIEagRiBGAETAJrBEsCSwJrBGwESwJsBGQEZARsBG0EZARtBG4EbgRtBG8EbgRvBGcEZwRvBGkETQJwBEwCTAJwBHEETAJxBHIEcgRxBHMEcgRzBHQEdARzBHUEdAR1BHYEdgR1BG8EdgRvBG0ETgJ3BE0CTQJ3BHgETQJ4BHkEeQR4BHoEeQR6BHsEewR6BHwEewR8BH0EfQR8BHUEfQR1BHMETwJ+BE4CTgJ+BH8ETgJ/BHcEdwR/BIAEdwSABIEEgQSABIIEgQSCBHoEegSCBHwEUAKDBE8CTwKDBIQETwKEBIUEhQSEBIYEhQSGBIcEhwSGBIgEhwSIBIkEiQSIBIIEiQSCBIAEUQKKBFACUAKKBIsEUAKLBIwEjASLBI0EjASNBI4EjgSNBI8EjgSPBJAEkASPBIgEkASIBIYEUgKRBFECUQKRBJIEUQKSBIoEigSSBJMEigSTBJQElASTBJUElASVBI0EjQSVBI8EUwKWBFICUgKWBJcEUgKXBJgEmASXBJkEmASZBJoEmgSZBJsEmgSbBJwEnASbBJUEnASVBJMEVAKdBFMCUwKdBJ4EUwKeBJ8EnwSeBKAEnwSgBKEEoQSgBKIEoQSiBKMEowSiBJsEowSbBJkEVQKkBFQCVAKkBKUEVAKlBJ0EnQSlBKYEnQSmBKcEpwSmBKgEpwSoBKIEVgKpBFUCVQKpBKoEVQKqBKsEqwSqBKwEqwSsBK0ErQSsBK4ErQSuBK8ErwSuBKgErwSoBKYEVwKwBFYCVgKwBLEEVgKxBLIEsgSxBLMEsgSzBLQEtASzBLUEtAS1BLYEtgS1BK4EtgSuBKwEWAK3BFcCVwK3BLgEVwK4BLAEsAS4BLkEsAS5BLoEugS5BLsEugS7BLUEWQK8BFgCWAK8BL0EWAK9BL4EvgS9BL8EvgS/BMAEwAS/BMEEwATBBMIEwgTBBLsEwgS7BLkEWgLDBFkCWQLDBMQEWQLEBMUExQTEBMYExQTGBMcExwTGBMgExwTIBMkEyQTIBMEEyQTBBL8EWwLKBFoCWgLKBMsEWgLLBMMEwwTLBMwEwwTMBM0EzQTMBM4EzQTOBMgEXALPBFsCWwLPBNAEWwLQBNEE0QTQBNIE0QTSBNME0wTSBNQE0wTUBNUE1QTUBM4E1QTOBMwEXQLWBFwCXALWBNcEXALXBM8EzwTXBNgEzwTYBNkE2QTYBNoE2QTaBNQEXgLbBF0CXQLbBNwEXQLcBN0E3QTcBN4E3QTeBN8E3wTeBOAE3wTgBNoEXwLhBF4CXgLhBOIEXgLiBOME4wTiBOQE4wTkBOUE5QTkBOYE5QTmBOcE5wTmBOAE5wTgBN4EYALoBF8CXwLoBOkEXwLpBOEE4QTpBOoE4QTqBOsE6wTqBOwE6wTsBOYEYQLtBGACYALtBO4EYALuBO8E7wTuBPAE7wTwBPEE8QTwBPIE8QTyBOwEYgLzBGECYQLzBPQEYQL0BPUE9QT0BPYE9QT2BPcE9wT2BPgE9wT4BPkE+QT4BPIE+QTyBPAEYwL6BGICYgL6BPsEYgL7BPME8wT7BPwE8wT8BP0E/QT8BP4E/QT+BPgEZAL/BGMCYwL/BAAFYwIABQEFAQUABQIFAQUCBQMFAwUCBQQFAwUEBf4EZQIFBWQCZAIFBQYFZAIGBQcFBwUGBQgFBwUIBQkFCQUIBQoFCQUKBQQFZgILBWUCZQILBQwFZQIMBQUFBQUMBQ0FBQUNBQ4FDgUNBQ8FDgUPBQoFZwIQBWYCZgIQBREFZgIRBRIFEgURBRMFEgUTBRQFFAUTBRUFFAUVBQ8FaAIWBWcCZwIWBRcFZwIXBRgFGAUXBRkFGAUZBRoFGgUZBRsFGgUbBRUFaQIcBWgCaAIcBR0FaAIdBRYFFgUdBR4FFgUeBR8FHwUeBSAFHwUgBRsFagIhBWkCaQIhBSIFaQIiBSMFIwUiBSQFIwUkBSUFJQUkBSYFJQUmBSAFawInBWoCagInBSgFagIoBSkFKQUoBSoFKQUqBSsFKwUqBSwFKwUsBSYFbAItBWsCawItBS4FawIuBScFJwUuBS8FJwUvBTAFMAUvBTEFMAUxBSwFbQIyBWwCbAIyBTMFbAIzBTQFNAUzBTUFNAU1BTYFNgU1BTcFNgU3BTEFbgI4BW0CbQI4BTkFbQI5BToFOgU5BTsFOgU7BTwFPAU7BT0FPAU9BTcFbwI+BW4CbgI+BT8FbgI/BTgFOAU/BUAFOAVABUEFQQVABUIFQQVCBT0FcAJDBW8CbwJDBUQFbwJEBUUFRQVEBUYFRQVGBUcFRwVGBUgFRwVIBUIFcQJJBXACcAJJBUoFcAJKBUsFSwVKBUwFSwVMBU0FTQVMBU4FTQVOBUgFEwJPBXECcQJPBVAFcQJQBUkFSQVQBVEFSQVRBVIFUgVRBU4FUgVOBUwFTgVRBRoDGgNRBVMFGgNTBRgDGANTBU8FGANPBRYDFgNPBRMCQwQ8BDoEMAQpBCcEHQQWBBQECgQDBAEE9wPwA+4D8APqA+gD5APdA9sD3QPXA9UD0QPKA8gDygPEA8IDvgO2A7QDtgNUBbgDuANUBbADsANUBaoDqgNUBawDrAOlA6MDpQOaA54DkwORA5sDmwORA1UFmwNVBZkDmQNVBY4DmQOOA5cDlwOOAykCkwOIA4wDgQN/A4kDiQN/A1YFiQNWBYcDhwNWBXwDhwN8A4UDhQN8AyYCgQN2A3oDbwNtA3cDdwNtA1cFdwNXBXUDdQNXBWoDdQNqA3MDcwNqAyMCbwNkA2gDXQNbA2UDZQNbA1gFZQNYBWMDYwNYBVgDYwNYA2EDYQNYAyACXQNTA1YDQgNFA00DTQNFA1kFTQNZBUsDSwNZBUMDSwNDA0kDSQNDAxwCMQM0AzwDPAM0A1oFPANaBToDOgNaBTIDOgMyAzgDOAMyAxkCIAMjAysDKwMjA1sFKwNbBSkDKQNbBSEDKQMhAycDJwMhAxYCogOkA5wDnAOkA6YDnAOmA50DLAKpA6ADoAOpA6sDoAOrA60DLgKzA64DrgOzA7UDrgO1A7cDLwK7A7EDsQO7A70DsQO9A78DMQLHA8ADwAPHA8kDwAPJA8sDMgLOA8UDxQPOA9ADxQPQA9IDNALaA9MD0wPaA9wD0wPcA94DNQLhA9gD2APhA+MD2APjA+UDNwLtA+YD5gPtA+8D5gPvA/EDOAL0A+sD6wP0A/YD6wP2A/gDOgIABPkD+QMABAIE+QMCBAQEOwIHBP4D/gMHBAkE/gMJBAsEPQITBAwEDAQTBBUEDAQVBBcEPgIaBBEEEQQaBBwEEQQcBB4EQAImBB8EHwQmBCgEHwQoBCoEQQItBCQEJAQtBC8EJAQvBDEEQwI5BDIEMgQ5BDsEMgQ7BD0ERAJABDcENwRABEIENwRCBEQERgJMBEUERQRMBE4ERQROBFAERwJTBEoESgRTBFUESgRVBFcESQJfBFgEWARfBGEEWARhBGMESgJmBF0EXQRmBGgEXQRoBGoETAJyBGsEawRyBHQEawR0BHYETQJ5BHAEcAR5BHsEcAR7BH0ETwKFBH4EfgSFBIcEfgSHBIkEUAKMBIMEgwSMBI4EgwSOBJAEUgKYBJEEkQSYBJoEkQSaBJwEpwSiBKAEUwKfBJYElgSfBKEElgShBKMEVQKrBKQEpASrBK0EpAStBK8EugS1BLMEVgKyBKkEqQSyBLQEqQS0BLYEWAK+BLcEtwS+BMAEtwTABMIEzQTIBMYEWQLFBLwEvATFBMcEvATHBMkE2QTUBNIEWwLRBMoEygTRBNMEygTTBNUE2gTYBFwFXAXYBNcEXAXXBNYEXQLdBNYE1gTdBN8E1gTfBFwFXAXfBNoE6wTmBOQEXgLjBNsE2wTjBOUE2wTlBOcE7ATqBF0FXQXqBOkEXQXpBOgEYALvBOgE6ATvBPEE6ATxBF0FXQXxBOwE/QT4BPYEYQL1BO0E7QT1BPcE7QT3BPkE/gT8BF4FXgX8BPsEXgX7BPoEYwIBBfoE+gQBBQMF+gQDBV4FXgUDBf4EBAUCBV8FXwUCBQAFXwUABf8EZAIHBf8E/wQHBQkF/wQJBV8FXwUJBQQFCgUIBQ4FDgUIBQYFDgUGBQUFDwUNBWAFYAUNBQwFYAUMBQsFZgISBQsFCwUSBRQFCwUUBWAFYAUUBQ8FFQUTBWEFYQUTBREFYQURBRAFZwIYBRAFEAUYBRoFEAUaBWEFYQUaBRUFGwUZBR8FHwUZBRcFHwUXBRYFIAUeBWIFYgUeBR0FYgUdBRwFaQIjBRwFHAUjBSUFHAUlBWIFYgUlBSAFJgUkBWMFYwUkBSIFYwUiBSEFagIpBSEFIQUpBSsFIQUrBWMFYwUrBSYFLAUqBTAFMAUqBSgFMAUoBScFMQUvBWQFZAUvBS4FZAUuBS0FbAI0BS0FLQU0BTYFLQU2BWQFZAU2BTEFNwU1BWUFZQU1BTMFZQUzBTIFbQI6BTIFMgU6BTwFMgU8BWUFZQU8BTcFPQU7BUEFQQU7BTkFQQU5BTgFQgVABWYFZgVABT8FZgU/BT4FbwJFBT4FPgVFBUcFPgVHBWYFZgVHBUIFSAVGBWcFZwVGBUQFZwVEBUMFcAJLBUMFQwVLBU0FQwVNBWcFZwVNBUgFGQMXA2gFaAUXAxUDaAUVAxQDFAIdAxQDFAMdAx8DFAMfA2gFaAUfAxkDKgMoA2kFaQUoAyYDaQUmAyUDFwIuAyUDJQMuAzADJQMwA2kFaQUwAyoDOwM5A2oFagU5AzcDagU3AzYDGgI/AzYDNgM/A0EDNgNBA2oFagVBAzsDTANKA2sFawVKA0gDawVIA0cDHQJQA0cDRwNQA1IDRwNSA2sFawVSA0wDHwJaA1QDVANaA1wDVANcA14DIgJsA2YDZgNsA24DZgNuA3ADJQJ+A3gDeAN+A4ADeAOAA4IDKAKQA4oDigOQA5IDigOSA5QDJAMeAxwDGwMkAxwDIwMiA1sFWwUiAyEDNQMvAy0DLAM1Ay0DNAMzA1oFWgUzAzIDRgNAAz4DPQNGAz4DRQNEA1kFWQVEA0MDVwNRA08DTgNXA08DVANeA1UDWAVbA1kDWANYBVkDaQNiA2ADXwNpA2ADZgNwA2cDVwVtA2sDagNXBWsDewN0A3IDcQN7A3IDeAOCA3kDVgV/A30DfANWBX0DjQOGA4QDgwONA4QDigOUA4sDVQWRA48DjgNVBY8DnwOYA5YDlQOfA5YDoAOtA6EDnAMrAqIDrgO3A68DsQO/A7IDwwO8A7oDuQPDA7oDwAPLA8EDxQPSA8YD1gPPA80DzAPWA80D0wPeA9QD2APlA9kD6QPiA+AD3wPpA+AD5gPxA+cD6wP4A+wD/AP1A/MD8gP8A/MDBAT7A/oD+QMEBPoD/gMLBP8DDwQIBAYEBQQPBAYEFwQOBA0EDAQXBA0EEQQeBBIEIgQbBBkEGAQiBBkEKgQhBCAEHwQqBCAEJAQxBCUENQQuBCwEKwQ1BCwEPQQ0BDMEMgQ9BDMENwREBDgESARBBD8EPgRIBD8EUARHBEYERQRQBEYEVwRNBEsESgRXBEsEWwRUBFIEUQRbBFIEYwRaBFkEWARjBFkEagRgBF4EXQRqBF4EbgRnBGUEZARuBGUEdgRtBGwEawR2BGwEfQRzBHEEcAR9BHEEgQR6BHgEdwSBBHgEiQSABH8EfgSJBH8EkASGBIQEgwSQBIQElASNBIsEigSUBIsEnASTBJIEkQScBJIEowSZBJcElgSjBJcEpwSgBJ0EnQSgBJ4ErwSmBKUEpASvBKUEtgSsBKoEqQS2BKoEugSzBLEEsAS6BLEEwgS5BLgEtwTCBLgEyQS/BL0EvATJBL0EzQTGBMQEwwTNBMQE1QTMBMsEygTVBMsE2QTSBNAEzwTZBNAE5wTeBNwE2wTnBNwE6wTkBOIE4QTrBOIE+QTwBO4E7QT5BO4E/QT2BPQE8wT9BPQEUgVMBUoFSQVSBUoFUQVQBVMFUwVQBU8FIANsBRkDGQNsBW0FGQNtBRoDGgNtBW4FGgNuBU4FTgVuBW8FTgVvBUgFSAVvBXAFSAVwBUIFQgVwBXEFQgVxBT0FPQVxBXIFPQVyBTcFNwVyBXMFNwVzBTEFMQVzBXQFMQV0BSwFLAV0BXUFLAV1BSYFJgV1BXYFJgV2BSAFIAV2BXcFIAV3BRsFGwV3BXgFGwV4BRUFFQV4BXkFFQV5BQ8FDwV5BXoFDwV6BQoFCgV6BXsFCgV7BQQFBAV7BXwFBAV8Bf4E/gR8BX0F/gR9BfgE+AR9BX4F+AR+BfIE8gR+BX8F8gR/BewE7AR/BYAF7ASABeYE5gSABYEF5gSBBeAE4ASBBYIF4ASCBdoE2gSCBYMF2gSDBdQE1ASDBYQF1ASEBc4EzgSEBYUFzgSFBcgEyASFBYYFyASGBcEEwQSGBYcFwQSHBbsEuwSHBYgFuwSIBbUEtQSIBYkFtQSJBa4ErgSJBYoFrgSKBagEqASKBYsFqASLBaIEogSLBYwFogSMBZsEmwSMBY0FmwSNBZUElQSNBY4FlQSOBY8EjwSOBY8FjwSPBYgEiASPBZAFiASQBYIEggSQBZEFggSRBXwEfASRBZIFfASSBXUEdQSSBZMFdQSTBW8EbwSTBZQFbwSUBWkEaQSUBZUFaQSVBWIEYgSVBZYFYgSWBVwEXASWBZcFXASXBVYEVgSXBZgFVgSYBU8ETwSYBZkFTwSZBUkESQSZBZoFSQSaBUMEQwSaBZsFQwSbBTwEPASbBZwFPAScBTYENgScBZ0FNgSdBTAEMASdBZ4FMASeBSkEKQSeBZ8FKQSfBSMEIwSfBaAFIwSgBR0EHQSgBaEFHQShBRYEFgShBaIFFgSiBRAEEASiBaMFEASjBQoECgSjBaQFCgSkBQMEAwSkBaUFAwSlBf0D/QOlBaYF/QOmBfcD9wOmBacF9wOnBfAD8AOnBagF8AOoBeoD6gOoBakF6gOpBeQD5AOpBaoF5AOqBd0D3QOqBasF3QOrBdcD1wOrBawF1wOsBdED0QOsBa0F0QOtBcoDygOtBa4FygOuBcQDxAOuBa8FxAOvBb4DvgOvBbAFvgOwBbYDtgOwBbEFtgOxBVQFVAWxBbIFVAWyBawDrAOyBbMFrAOzBaUDpQOzBbQFpQO0BZoDmgO0BbUFmgO1BZsDmwO1BbYFmwO2BZMDkwO2BbcFkwO3BYgDiAO3BbgFiAO4BYkDiQO4BbkFiQO5BYEDgQO5BboFgQO6BXYDdgO6BbsFdgO7BXcDdwO7BbwFdwO8BW8DbwO8Bb0FbwO9BWQDZAO9Bb4FZAO+BWUDZQO+Bb8FZQO/BV0DXQO/BcAFXQPABVMDUwPABcEFUwPBBUwDTAPBBcIFTAPCBU0DTQPCBcMFTQPDBUIDQgPDBcQFQgPEBTsDOwPEBcUFOwPFBTwDPAPFBcYFPAPGBTEDMQPGBccFMQPHBSoDKgPHBcgFKgPIBSsDKwPIBckFKwPJBSADIAPJBWwFbgVtBcoFygVtBWwFygVsBcsFywVsBckFywXJBcwFzAXJBcgFzAXIBc0FzQXIBccFzQXHBc4FzgXHBcYFzgXGBc8FzwXGBcUFzwXFBdAF0AXFBcQF0AXEBdEF0QXEBcMF0QXDBdIF0gXDBcIF0gXCBdMF0wXCBcEF0wXBBdQF1AXBBcAF1AXABdUF1QXABb8F1QW/BdYF1gW/Bb4F1gW+BdcF1wW+Bb0F1wW9BdgF2AW9BbwF2AW8BdkF2QW8BbsF2QW7BdoF2gW7BboF2gW6BdsF2wW6BbkF2wW5BdwF3AW5BbgF3AW4Bd0F3QW4BbcF3QW3Bd4F3gW3BbYF3gW2Bd8F3wW2BbUF3wW1BeAF4AW1BbQF4AW0BeEF4QW0BbMF4QWzBeIF4gWzBbIF4gWyBeMF4wWyBbEF4wWxBeQF5AWxBbAF5AWwBeUF5QWwBa8F5QWvBeYF5gWvBa4F5gWuBecF5wWuBa0F5wWtBegF6AWtBawF6AWsBekF6QWsBasF6QWrBeoF6gWrBaoF6gWqBesF6wWqBakF6wWpBewF7AWpBagF7AWoBe0F7QWoBacF7QWnBe4F7gWnBaYF7gWmBe8F7wWmBaUF7wWlBfAF8AWlBaQF8AWkBfEF8QWkBaMF8QWjBfIF8gWjBaIF8gWiBfMF8wWiBaEF8wWhBfQF9AWhBaAF9AWgBfUF9QWgBZ8F9QWfBfYF9gWfBZ4F9gWeBfcF9wWeBZ0F9wWdBfgF+AWdBZwF+AWcBZsF+AWbBfkF+QWbBZoF+QWaBfoF+gWaBZkF+gWZBfsF+wWZBZgF+wWYBfwF/AWYBZcF/AWXBf0F/QWXBZYF/QWWBf4F/gWWBZUF/gWVBf8F/wWVBZQF/wWUBQAGAAaUBZMFAAaTBQEGAQaTBZIFAQaSBQIGAgaSBZEFAgaRBQMGAwaRBZAFAwaQBQQGBAaQBY8FBAaPBQUGBQaPBY4FBQaOBQYGBgaOBY0FBgaNBQcGBwaNBYwFBwaMBQgGCAaMBYsFCAaLBQkGCQaLBYoFCQaKBQoGCgaKBYkFCgaJBQsGCwaJBYgFCwaIBQwGDAaIBYcFDAaHBQ0GDQaHBYYFDQaGBQ4GDgaGBYUFDgaFBQ8GDwaFBYQFDwaEBRAGEAaEBYMFEAaDBREGEQaDBYIFEQaCBRIGEgaCBYEFEgaBBRMGEwaBBYAFEwaABRQGFAaABX8FFAZ/BRUGFQZ/BX4FFQZ+BRYGFgZ+BX0FFgZ9BRcGFwZ9BXwFFwZ8BRgGGAZ8BXsFGAZ7BRkGGQZ7BXoFGQZ6BRoGGgZ6BXkFGgZ5BRsGGwZ5BXgFGwZ4BRwGHAZ4BXcFHAZ3BR0GHQZ3BXYFHQZ2BR4GHgZ2BXUFHgZ1BR8GHwZ1BXQFHwZ0BSAGIAZ0BXMFIAZzBSEGIQZzBXIFIQZyBSIGIgZyBXEFIgZxBSMGIwZxBXAFIwZwBSQGJAZwBW8FJAZvBSUGJQZvBW4FJQZuBcoFJga9ABQBFAG9AC0BFAEtARUBFQEtASsBFQErARgBGAErASkBGAEpASMBIwEpAScBIwEnASUBJgYnBr0AvQAnBr4AvgAnBigGvgAoBikGvgApBioGKgYpBisGKgYrBiwGLAYrBi0GLAYtBi4GLAYuBi8GLwYuBjAGLwYwBjEGMQYwBjIGMQYyBjMGMQYzBjQGNAYzBjUGNAY1BjYGNAY2BjcGNwY2BjgGNwY4BjkGOQY4BjoGOQY6BjsGOwY6BjwGOwY8Bj0GPQY8Bj4GPAY6Bj8GPwY6BkAGPwZABkEGQQZCBj8GIwEgARgBGAEgARsBGwEgAR0BHQEgAR4BFgETAxQBFAETAyYGJgYTAxIDJgYSAycGJwYSAxEDJwYRAygGKAYRAxADKAYQAykGKQYQAw8DKQYPAysGKwYPA7ICKwayAi0GLQayArMCLQazAi4GLgazArQCLga0AjAGMAa0ArUCMAa1AjIGMga1ArYCMga2AjMGMwa2ArcCMwa3AjUGNQa3ArkCNQa5AjYGuAKxAjQGNAaxAjEGQwZEBn4CfgJEBngCRQZGBkcGRwZGBkgGRwZIBkkGRgZFBkoGSgZFBksGSgZLBkwGTAZLBk0GTAZNBk4GTgZNBk8GTgZPBlAGTgZRBkwGTAZRBlIGUgZRBlMGUwZRBlQGRwZJBlUGVQZJBlYGVQZWBlcGVQZXBlgGWAZXBlkGWAZZBloGWgZZBlsGWgZbBlwGWgZcBl0GXQZcBl4GXQZeBl8GXwZeBmAGXwZgBmEGYQZiBl8GXwZiBmMGYwZiBmQGYwZkBmUGYwZlBmYGZgZlBmcGZgZnBmgGaAZnBmkGaAZpBmoGagZrBmgGbAZtBmYGZgZtBmMGRwZVBusC6wJVBtICZgZoBtsC2wJoBt0C1QLRAmMGYwbRAl8GaAZrBt0C3QJrBt4C3gJrBmoG3gJqBt8C3wJqBuAC4AJqBmkG4AJpBuEC4QJpBmcG4QJnBmUG4QJlBuIC4gJlBmQG4gJkBtwC1QJjBtkC2QJjBm0G2QJtBtoC2gJtBmwG2gJsBtsC2wJsBmYG7ALqAkYGRgbqAkgGSAbqAukCSAbpAkkGSQbpAugCSQboAlYGVgboAucCVgbnAlcGVwbnAuYCVwbmAlkGWQbmAuUCWQblAlsGWwblAuQCWwbkAlwGXAbkAuMCXAbjAl4GXgbjAtgCXgbYAmAGYAbYAtcCYAbXAmEGYQbXAtYCYQbWAmIGYgbWAtwCYgbcAmQGRgZKBuwC7AJKBvIC8gJKBkwG8gJMBvEC8QJMBvAC8AJMBlIG8AJSBu8C7wJSBlMG7wJTBlQG7wJUBu4C7gJUBlEG7gJRBu0C8wLtAk4GTgbtAlEG8wJOBvQC9AJOBlAG9AJQBvUC9QJQBk8G9QJPBvYC9gJPBk0G9gJNBvcC9wJNBksG9wJLBvgC+AJLBkUG+AJFBusC6wJFBkcGPwZCBroCugJCBr8CvwJCBkEGvwJBBr4CvgJBBr0CvQJBBkAGvQJABrwCvAJABjoGvAI6BjgGvAI4BrsCuwI4BjYGuwI2BrkCPAY/Bg4DDgM/BroCuAI0BgkDCQM0BjcGCQM3BgoDCgM3BjkGCgM5BgsDCwM5BjsGCwM7BgwDDAM7Bj0GDAM9Bg0DDQM9Bj4GDQM+Bg4DDgM+BjwGhgJuBogCiAJuBm8GiAJvBokCiQJvBnAGiQJwBooCigJwBnEGigJxBosCiwJxBnIGiwJyBocChwJyBnMGhwJzBn4CfgJzBkMGdAZuBoACgAJuBoYCdQZ2Bn8CfwJ2BoECgQJ2BncGgQJ3BoICggJ3BoMCgwJ3BngGgwJ4BoQChAJ4BnkGhAJ5BnoGhAJ6BoUChQJ6BnQGhQJ0BoACywV7BsoFygV7BnwGygV8Bn0GewbLBUQGRAbLBcwFRAbMBXgCeALMBYwCjALMBc0FjALNBcACwALNBc4FwALOBcECwQLOBc8FwQLPBcICwgLPBdAFwgLQBcMCwwLQBdEFwwLRBcQCxALRBdIFxALSBcUCxQLSBdMFxQLTBcYCxgLTBdQFxgLUBccCxwLUBdUFxwLVBdYFxwLWBcgCyALWBdcFyALXBckCyQLXBdgFyQLYBcoCygLYBdkFygLZBcsCywLZBdoFywLaBcwCzALaBdsFzALbBc0CzQLbBdwFzQLcBc4CzgLcBd0FzgLdBc8CzwLdBd4FzwLeBdAC0ALeBd8F0ALfBdEC0QLfBV8GXwbfBeAFXwbgBV0GXQbgBeEFXQbhBVoGWgbhBVgGWAbhBeIFWAbiBVUGVQbiBeMFVQbjBdIC0gLjBdMC0wLjBeQF0wLkBdQC1ALkBeUF1ALlBfkC+QLlBeYF+QLmBfoC+gLmBecF+gLnBfsC+wLnBegF+wLoBfwC/ALoBekF/ALpBf0C/QLpBeoF/QLqBf4C/gLqBesF/gLrBf8C/wLrBewF/wLsBe0F/wLtBQADAAPtBe4FAAPuBQEDAQPuBe8FAQPvBQIDAgPvBfAFAgPwBQMDAwPwBfEFAwPxBQQDBAPxBfIFBAPyBQUDBQPyBfMFBQPzBQYDBgPzBfQFBgP0BQcDBwP0BfUFBwP1BQgDCAP1BfYFCAP2BbECsQL2BTEGMQb2BfcFMQb3BS8GLwb3BfgFLwb4BSwGLAb4BSoGKgb4BfkFKgb5Bb4AvgD5BfoFvgD6BcAAwAD6BbACsAL6BfsFsAL7Ba8CrwL7BfwFrwL8Ba4CrgL8Bf0FrgL9Ba0CrQL9Bf4FrQL+BawCrAL+Bf8FrAL/BasCqwL/BQAGqwIABqoCqgIABgEGqgIBBqkCqQIBBgIGqQICBqgCqAICBgMGqAIDBqcCpwIDBgQGpwIEBgUGpwIFBqYCpgIFBgYGpgIGBqUCpQIGBgcGpQIHBqQCpAIHBggGpAIIBqMCowIIBgkGowIJBqICogIJBgoGogIKBqECoQIKBgsGoQILBqACoAILBgwGoAIMBp8CnwIMBg0GnwINBu8A7wANBtEA0QANBg4G0QAOBtQA1AAOBg8G1AAPBtYA1gAPBtkA2QAPBhAG2QAQBtsA2wAQBhEG2wARBvIA8gARBp4CngIRBhIGngISBp0CnQISBhMGnQITBpwCnAITBhQGnAIUBpsCmwIUBhUGmwIVBpoCmgIVBhYGmgIWBpkCmQIWBhcGmQIXBpgCmAIXBhgGmAIYBpcClwIYBhkGlwIZBpYClgIZBhoGlgIaBhsGlgIbBpUClQIbBhwGlQIcBpQClAIcBh0GlAIdBpMCkwIdBh4GkwIeBpICkgIeBh8GkgIfBpECkQIfBiAGkQIgBpACkAIgBiEGkAIhBo8CjwIhBiIGjwIiBo4CjgIiBiMGjgIjBo0CjQIjBiQGjQIkBsIAwgAkBsQAxAAkBiUGxAAlBn0GfQYlBsoFfQZ+BsQAxAB+Bn8GxAB/BoAGfgZ9BoEGgQZ9BnwGgQZ8BoIGggZ8BoMGgwZ8BnsGgwZ7BoQGhAZ7BkQGhAZEBoUGhQZEBoYGhgZEBkMGhgZDBocGhwZDBnUGdQZDBnMGdQZzBnYGdgZzBnIGdgZyBncGdwZyBnEGdwZxBm4GbgZxBnAGbgZwBm8GbgZ0BncGdwZ0BngGeAZ0BnkGeQZ0BnoGxACABsMAwwCABogGwwCIBkYBwwBGAS8BLwFGAUQBLwFEATEBMQFEAUMBMQFDATMBMwFDATkBMwE5ATUBNQE5ATcBOQFDATsBOwFDAUEBOwFBAT4BPgE8ATsBRgGIBkcBRwGIBnICcgKIBoAGcgKABnMCcwKABn8GcwJ/BnQCdAJ/Bn4GdAJ+BnUCdQJ+BoEGdQKBBnYCdgKBBoIGdgKCBncCdwKCBoMGdwKDBnkCeQKDBoQGeQKEBnoCegKEBoUGegKFBnsCewKFBoYGewKGBnwCfAKGBocGfAKHBn0CfQKHBnUGfQJ1Bn8CiQaKBosGiwaKBowGiwaMBo0GjQaMBo4GjQaOBo8GjwaOBpAGjwaQBpEGkQaQBpIGkQaSBpMGkwaSBpQGkwaUBpUGlQaUBpYGlQaWBpcGlwaWBpgGlwaYBpkGmQaYBpoGmQaaBpsGmwaaBpwGmwacBp0GnQacBp4GnQaeBp8GnwaeBqAGnwagBqEGoQagBqIGoQaiBqMGowaiBqQGowakBqUGpQakBqYGpQamBqcGpwamBqgGpwaoBqkGqQaoBqoGqQaqBqsGqwaqBqwGqwasBq0GrQasBq4GrQauBq8GrwauBrAGrwawBrEGsQawBrIGsQayBrMGswayBrQGswa0BrUGtQa0BrYGtQa2BrcGtwa2BrgGtwa4BrkGuQa4BroGuQa6BrsGuwa6BrwGuwa8Br0GvQa8Br4GvQa+Br8Gvwa+BsAGvwbABsEGwQbABsIGwQbCBsMGwwbCBsQGwwbEBsUGxQbEBsYGxQbGBscGxwbGBsgGxwbIBskGyQbIBsoGyQbKBssGywbKBswGywbMBs0GzQbMBs4GzQbOBs8GzwbOBtAGzwbQBtEG0QbQBtIG0QbSBtMG0wbSBtQG0wbUBtUG1QbUBtYG1QbWBtcG1wbWBtgG1wbYBtkG2QbYBtoG2QbaBtsG2wbaBtwG2wbcBt0G3QbcBt4G3QbeBt8G3wbeBuAG3wbgBuEG4QbgBuIG4QbiBuMG4wbiBuQG4wbkBuUG5QbkBuYG5QbmBucG5wbmBugG5wboBukG6QboBuoG6QbqBusG6wbqBuwG6wbsBu0G7QbsBu4G7QbuBu8G7wbuBvAG7wbwBvEG8QbwBvIG8QbyBvMG8wbyBvQG8wb0BvUG9Qb0BvYG9Qb2BvcG9wb2BvgG9wb4BvkG+Qb4BvoG+Qb6BvsG+wb6BvwG+wb8Bv0G/Qb8Bv4G/Qb+Bv8G/wb+BgAH/wYABwEHAQcABwIHAQcCBwMHAwcCBwQHAwcEBwUHBQcEBwYHBQcGBwcHBwcGBwgHBwcIBwkHCQcIBwoHCQcKBwsHCwcKBwwHCwcMBw0HDQcMBw4HDQcOBw8HDwcOBxAHDwcQBxEHEQcQBxIHEQcSBxMHEwcSBxQHEwcUBxUHFQcUBxYHFQcWBxcHFwcWBxgHFwcYBxkHGQcYBxoHGQcaBxsHGwcaBxwHGwccBx0HHQccBx4HHQceBx8HHwceByAHHwcgByEHIQcgByIHIQciByMHIwciByQHIwckByUHJQckByYHJQcmBycHJwcmBygHJwcoBykHKQcoByoHKQcqBysHKwcqBywHKwcsBy0HLQcsBy4HLQcuBy8HLwcuBzAHLwcwBzEHMQcwBzIHMQcyBzMHMwcyBzQHMwc0BzUHNQc0BzYHNQc2BzcHNwc2BzgHNwc4BzkHOQc4BzoHOQc6BzsHOwc6BzwHOwc8Bz0HPQc8Bz4HPQc+B4kGiQY+B4oGjQblBosGiwblBucGiwbnBokGiQbnBukGiQbpBj0HPQfpBusGPQfrBjsHOwfrBu0GOwftBjkHOQftBu8GOQfvBjcHNwfvBvEGNwfxBjUHNQfxBvMGNQfzBjMHMwfzBvUGMwf1BjEHMQf1BvcGMQf3Bi8HLwf3BvkGLwf5Bi0HLQf5BvsGLQf7BisHKwf7Bv0GKwf9BikHKQf9Bv8GKQf/BicHJwf/BgEHJwcBByUHJQcBBwMHJQcDByMHIwcDBwUHIwcFByEHIQcFBwcHIQcHBx8HHwcHBwkHHwcJBx0HHQcJBwsHHQcLBxsHGwcLBw0HGwcNBxkHGQcNBw8HGQcPBxcHFwcPBxEHFwcRBxUHFQcRBxMH5QaNBuMG4waNBo8G4waPBuEG4QaPBpEG4QaRBt8G3waRBpMG3waTBt0G3QaTBpUG3QaVBtsG2waVBpcG2waXBtkG2QaXBpkG2QaZBtcG1waZBpsG1wabBtUG1QabBp0G1QadBtMG0wadBp8G0wafBtEG0QafBqEG0QahBs8GzwahBqMGzwajBs0GzQajBqUGzQalBssGywalBqcGywanBskGyQanBqkGyQapBscGxwapBqsGxwarBsUGxQarBq0GxQatBsMGwwatBq8GwwavBsEGwQavBrEGwQaxBr8GvwaxBrMGvwazBr0GvQazBrUGvQa1BrsGuwa1BrcGuwa3BrkGPgfmBooGigbmBuQGigbkBowGjAbkBuIGjAbiBo4GjgbiBuAGjgbgBpAGkAbgBt4GkAbeBpIGkgbeBtwGkgbcBpQGlAbcBtoGlAbaBpYGlgbaBtgGlgbYBpgGmAbYBtYGmAbWBpoGmgbWBtQGmgbUBpwGnAbUBtIGnAbSBp4GngbSBtAGngbQBqAGoAbQBs4GoAbOBqIGogbOBswGogbMBqQGpAbMBsoGpAbKBqYGpgbKBsgGpgbIBqgGqAbIBsYGqAbGBqoGqgbGBsQGqgbEBqwGrAbEBsIGrAbCBq4GrgbCBsAGrgbABrAGsAbABr4GsAa+BrIGsga+BrwGsga8BrQGtAa8BroGtAa6BrYGtga6BrgG5gY+B+gG6AY+BzwH6AY8B+oG6gY8BzoH6gY6B+wG7AY6BzgH7AY4B+4G7gY4BzYH7gY2B/AG8AY2BzQH8AY0B/IG8gY0BzIH8gYyB/QG9AYyBzAH9AYwB/YG9gYwBy4H9gYuB/gG+AYuBywH+AYsB/oG+gYsByoH+gYqB/wG/AYqBygH/AYoB/4G/gYoByYH/gYmBwAHAAcmByQHAAckBwIHAgckByIHAgciBwQHBAciByAHBAcgBwYHBgcgBx4HBgceBwgHCAceBxwHCAccBwoHCgccBxoHCgcaBwwHDAcaBxgHDAcYBw4HDgcYBxYHDgcWBxAHEAcWBxQHEAcUBxIHPwdAB0EHQQdAB0IHQwdEB0UHRQdEB0YHRQdGB0cHRwdGB0gHRwdIB0kHSQdIB0oHSQdKB0sHSwdKB0EHSwdBB0wHTAdBB00HTAdNB04HTgdNB08HTgdPB1AHUAdPB1EHUAdRB1IHUgdRB1MHUgdTB1QHVAdTB1UHVAdVB1YHVgdVB1cHVwdVB1gHVwdYB1kHWQdYB0EHQQdYB1oHQQdaB00HTQdaB08HRAdDB1sHWwdDB1wHWwdcB10HXQdcB14HXQdeB18HXwdeB2AHXwdgB2EHYQdgB0gHYQdIB0YHPwdBB14HXgdBB2AHVgdSB1QHUAdSB2IHYgdSB0UHYgdFB2MHYwdFB0cHYwdHB0kHYQdGB0QHTgdQB2IHYgdjB2QHZAdjB0kHZAdJB0sHUwdRB2UHZQdRB08HZQdPB1oHXwdhB1sHWwdhB0QHXQdfB1sHSgdIB2AHTAdOB2QHZAdOB2IHTAdkB0sHWAdVB2UHZQdVB1MHWAdlB1oHQQdKB2AHZgdFB2cHZwdFB1IHaAdpB2oHagdpB2sHagdrB2wHbAdrB20HbAdtB2YHZgdnB2wHbAdnB24HbAduB2oHagduB28HagdvB2gHcAdpB3EHcQdpB2gHcgdzB3QHdAdzB3UHdAd1B3YHdgd1B3cHdgd3B3gHeAd3B3kHeAd5B3oHegd5B3sHegd7B3wHfAd7B30HfAd9B3AHcAdxB3wHfAdxB34HfAd+B3oHegd+B38Hegd/B3gHeAd/B4AHeAeAB3YHdgeAB4EHdgeBB3QHdAeBB4IHdAeCB3IHgwdzB4QHhAdzB3IHhQeGB4cHhweGB4gHhweIB4kHiQeIB4oHiQeKB4sHiweKB4wHiweMB40HjQeMB44HjQeOB48HjweOB5AHjweQB4MHgweEB48HjweEB5EHjweRB40HjQeRB5IHjQeSB4sHiweSB5MHiweTB4kHiQeTB5QHiQeUB4cHhweUB5UHhweVB4UHlgeGB5cHlweGB4UHmAeZB5oHmgeZB5sHmgebB5wHnAebB50HnAedB5YHlgeXB5wHnAeXB54HnAeeB5oHmgeeB58HmgefB5gHoAeZB6EHoQeZB5gHogejB0AHQAejB6QHQAekB6UHpQekB6YHpQemB6cHpwemB6gHpweoB6kHqQeoB6EHqQehB6oHqgehB6sHqgerB6wHrAerB60HrAetB64HrgetB68HrgevB0IHQgevB7AHQgewB7EHsQewB7IHsQeyB7MHsweyB7QHtAeyB7UHtAe1B7YHtge1B6EHoQe1B7cHoQe3B6sHqwe3B60HoweiB7gHuAeiB7kHuAe5B7oHuge5B7sHuge7B7wHvAe7B70HvAe9B74Hvge9B6YHvgemB6QHoAehB7sHuwehB70HswdCB7EHrgdCB78HvwdCB0AHvwdAB8AHwAdAB6UHwAelB6cHvgekB6MHrAeuB78HvwfAB8EHwQfAB6cHwQenB6kHsAevB8IHwgevB60HwgetB7cHvAe+B7gHuAe+B6MHuge8B7gHqAemB70HqgesB8EHwQesB78HqgfBB6kHtQeyB8IHwgeyB7AHtQfCB7cHoQeoB70Huwe5B6AHoAe5B6IHoAeiB0AHPweWB0AHQAeWB5kHQAeZB6AHXgdFBz8HPwdFB2YHPwdmB2kHaQdmB20HaQdtB2sHXgdcB0UHRQdcB0MHcAdzB2kHaQdzB4MHaQeDBz8HPweDB5YHfQd7B3AHcAd7B3kHcAd5B3cHdwd1B3AHcAd1B3MHlgeDB4YHhgeDB5AHhgeQB44HjgeMB4YHhgeMB4oHhgeKB4gHnQebB5YHlgebB5kHswehB0IHQgehB5gHQgeYB5cHlweYB58HlwefB54Hswe0B6EHoQe0B7YHhQeEB5cHlweEB3IHlwdyB0IHQgdyB2gHQgdoB0EHQQdoB2cHQQdnB1IHlQeUB4UHhQeUB5MHhQeTB5IHkgeRB4UHhQeRB4QHaAdyB3EHcQdyB4IHcQeCB4EHgQeAB3EHcQeAB38HcQd/B34HbwduB2gHaAduB2cHVgdXB1IHUgdXB1kHUgdZB0EHwwfEB8UHxQfEB8YHxwfDB8gHyAfDB8UHyQfHB8oHygfHB8gHywfJB8wHzAfJB8oHzQfLB84HzgfLB8wHzwfNB9AH0AfNB84H0QfPB9IH0gfPB9AH0wfRB9QH1AfRB9IH1QfTB9YH1gfTB9QH1wfVB9gH2AfVB9YH2QfXB9oH2gfXB9gHxAfZB8YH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DAALAA0ADAANAA4ADgANAA8ADgAPABAAEAAPABEAEAARABIAEgARABMAEgATABQAFAATABUAFAAVABYAFgAVABcAFgAXABgAGAAXABkAGAAZABoAGgAZABsAGgAbABwAHAAbAB0AHAAdAB4AHgAdAB8AHgAfACAAIAAfACEAIAAhACIAIgAhACMAIgAjACQAJAAjACUAJAAlACYAJgAlACcAJgAnACgAKAAnACkAKAApACoAKgApACsAKgArACwALAArAC0ALAAtAC4ALgAtAC8ALgAvADAAMAAvADEAMAAxADIAMgAxADMAMgAzADQANAAzADUANAA1ADYANgA1ADcANgA3ADgAOAA3ADkAAQAAADoAOgAAADsAOgA7ADwAPAA7AD0APAA9AD4APgA9AD8APgA/AEAAQAA/AEEAQABBAEIAQgBBAEMAQgBDAEQARABDAEUARABFAEYARgBFAEcARgBHAEgASABHAEkASABJAEoASgBJAEsASgBLAEwATABLAE0ATABNAE4ATgBNAE8ATgBPAFAAUABPAFEAUABRAFIAUgBRAFMAUgBTAFQAVABTAFUAVABVAFYAVgBVAFcAVgBXAFgAWABXAFkAWABZAFoAWgBZAFsAWgBbAFwAXABbAF0AXABdAF4AXgBdAF8AXgBfAGAAYABfAGEAYABhAGIAYgBhAGMAYgBjAGQAZABjAGUAZABlAGYAZgBlAGcAZgBnAGgAaABnAGkAaABpAGoAagBpAGsAagBrAGwAbABrAG0ABABuAAIAAgBuAG8AAgBvAAAAAABvAHAAAABwADsAOwBwAHEAOwBxAD0APQBxAHIAPQByAD8APwByAHMAPwBzAEEAQQBzAHQAQQB0AEMAQwB0AHUAQwB1AEUARQB1AHYARQB2AEcARwB2AHcARwB3AEkASQB3AHgASQB4AEsASwB4AHkASwB5AE0ATQB5AHoATQB6AE8ATwB6AHsATwB7AFEAUQB7AHwAUQB8AFMAUwB8AH0AUwB9AFUAVQB9AH4AVQB+AFcAVwB+AH8AVwB/AFkAWQB/AIAAWQCAAFsAWwCAAIEAWwCBAF0AXQCBAIIAXQCCAF8AXwCCAIMAXwCDAGEAYQCDAIQAYQCEAGMAYwCEAIUAYwCFAGUAZQCFAIYAZQCGAGcAZwCGAIcAZwCHAGkAaQCHAIgAaQCIAGsAawCIAIkAawCJAG0AbQCJAIoAbQCKAGwAbACKAIsAbACLAGoAagCLAIwAagCMAGgAaACMAI0AaACNAGYAZgCNAI4AZgCOAGQAZACOAI8AZACPAGIAYgCPAJAAYgCQAGAAYACQAJEAYACRAF4AXgCRAJIAXgCSAFwAXACSAJMAXACTAFoAWgCTAJQAWgCUAFgAWACUAJUAWACVAFYAVgCVAJYAVgCWAFQAVACWAJcAVACXAFIAUgCXAJgAUgCYAFAAUACYAJkAUACZAE4ATgCZAJoATgCaAEwATACaAJsATACbAEoASgCbAJwASgCcAEgASACcAJ0ASACdAEYARgCdAJ4ARgCeAEQARACeAJ8ARACfAEIAQgCfAKAAQgCgAEAAQACgAKEAQAChAD4APgChAKIAPgCiADwAPACiAKMAPACjADoAOgCjAKQAOgCkAAEAAQCkAKUAAQClAAMAAwClAKYAAwCmAAUABQCmAKcABQCnAAcABwCnAKgABwCoAAkACQCoAKkACQCpAAsACwCpAKoACwCqAA0ADQCqAKsADQCrAA8ADwCrAKwADwCsABEAEQCsAK0AEQCtABMAEwCtAK4AEwCuABUAFQCuAK8AFQCvABcAFwCvALAAFwCwABkAGQCwALEAGQCxABsAGwCxALIAGwCyAB0AHQCyALMAHQCzAB8AHwCzALQAHwC0ACEAIQC0ALUAIQC1ACMAIwC1ALYAIwC2ACUAJQC2ALcAJQC3ACcAJwC3ALgAJwC4ACkAKQC4ALkAKQC5ACsAKwC5ALoAKwC6AC0ALQC6ALsALQC7AC8ALwC7ALwALwC8ADEAMQC8AL0AMQC9ADMAMwC9AL4AMwC+ADUANQC+AL8ANQC/ADcANwC/AMAANwDAADkAOQDAAMEAOQDBADgAOADBAMIAOADCADYANgDCAMMANgDDADQANADDAMQANADEADIAMgDEAMUAMgDFADAAMADFAMYAMADGAC4ALgDGAMcALgDHACwALADHAMgALADIACoAKgDIAMkAKgDJACgAKADJAMoAKADKACYAJgDKAMsAJgDLACQAJADLAMwAJADMACIAIgDMAM0AIgDNACAAIADNAM4AIADOAB4AHgDOAM8AHgDPABwAHADPANAAHADQABoAGgDQANEAGgDRABgAGADRANIAGADSABYAFgDSANMAFgDTABQAFADTANQAFADUABIAEgDUANUAEgDVABAAEADVANYAEADWAA4ADgDWANcADgDXAAwADADXANgADADYAAoACgDYANkACgDZAAgACADZANoACADaAAYABgDaANsABgDbAAQABADbAG4AbgCnAG8AbwCnAKYAbwCmAHAAcACmAKUAcAClAHEAcQClAKQAcQCkAHIAcgCkAKMAcgCjAHMAcwCjAKIAcwCiAHQAdACiAKEAdAChAHUAdQChAKAAdQCgAHYAdgCgAJ8AdgCfAHcAdwCfAJ4AdwCeAHgAeACeAJ0AeACdAHkAeQCdAJwAeQCcAHoAegCcAJsAegCbAHsAewCbAJoAewCaAHwAfACaAJkAfACZAH0AfQCZAJgAfQCYAH4AfgCYAJcAfgCXAH8AfwCXAJYAfwCWAIAAgACWAJUAgACVAIEAgQCVAJQAgQCUAIIAggCUAJMAggCTAIMAgwCTAJIAgwCSAIQAhACSAJEAhACRAIUAhQCRAJAAhQCQAIYAhgCQAI8AhgCPAIcAhwCPAI4AhwCOAIgAiACOAI0AiACNAIkAiQCNAIwAiQCMAIoAigCMAIsApwBuAKgAqABuANsAqADbAKkAqQDbANoAqQDaAKoAqgDaANkAqgDZAKsAqwDZANgAqwDYAKwArADYANcArADXAK0ArQDXANYArQDWAK4ArgDWANUArgDVAK8ArwDVANQArwDUALAAsADUANMAsADTALEAsQDTANIAsQDSALIAsgDSANEAsgDRALMAswDRANAAswDQALQAtADQAM8AtADPALUAtQDPAM4AtQDOALYAtgDOAM0AtgDNALcAtwDNAMwAtwDMALgAuADMAMsAuADLALkAuQDLAMoAuQDKALoAugDKAMkAugDJALsAuwDJAMgAuwDIALwAvADIAMcAvADHAL0AvQDHAMYAvQDGAL4AvgDGAMUAvgDFAL8AvwDFAMQAvwDEAMAAwADEAMMAwADDAMEAwQDDAMIA3ADdAN4A3gDdAN8A3gDfAOAA4ADfAOEA4ADhAOIA4gDhAOMA4gDjAOQA5ADjAOUA5ADlAOYA5gDlAOcA5gDnAOgA6ADnAOkA6ADpAOoA6gDpAOsA6gDrAOwA7ADrAO0A7ADtAO4A7gDtAO8A7gDvAPAA8ADvAPEA8ADxAPIA8gDxAPMA8gDzAPQA9ADzAPUA9AD1APYA9gD1APcA9gD3APgA+AD3APkA+AD5APoA+gD5APsA+gD7APwA/AD7AP0A/AD9AP4A/gD9AP8A/gD/AAABAAH/AAEBAAEBAQIBAgEBAQMBAgEDAQQBBAEDAQUBBAEFAQYBBgEFAQcBBgEHAQgBCAEHAQkBCAEJAQoBCgEJAQsBCgELAQwBDAELAQ0BDAENAQ4BDgENAQ8BDgEPARABEAEPAREBEAERARIBEgERARMBEgETARQBFAETARUBFAEVARYBFgEVARcBFgEXARgBGAEXARkBGAEZARoBGgEZARsBGgEbARwBHAEbAR0BHAEdAR4BHgEdAR8BHgEfASABIAEfASEBIAEhASIBIgEhASMBIgEjASQBJAEjASUBJAElASYBJgElAScBJgEnASgBKAEnASkBKAEpASoBKgEpASsBKgErASwBLAErAS0BLAEtAS4BLgEtAS8BLgEvATABMAEvATEBMAExATIBMgExATMBMgEzATQBNAEzATUBNAE1ATYBNgE1ATcBNgE3ATgBOAE3ATkBOAE5AToBOgE5ATsBOgE7ATwBPAE7AT0BPAE9AT4BPgE9AT8BPgE/AUABQAE/AUEBQAFBAUIBQgFBAUMBQgFDAUQBRAFDAUUBRAFFAUYBRgFFAUcBRgFHAUgBSAFHAUkBSAFJAUoBSgFJAUsBSgFLAUwBTAFLAU0BTAFNAU4BTgFNAU8BTgFPAVABUAFPAVEBUAFRAVIBUgFRAVMBUgFTAVQBVAFTAVUBVAFVAVYBVgFVAVcBVgFXAVgBWAFXAVkBWAFZAVoBWgFZAVsBWgFbAVwBXAFbAV0BXAFdAV4BXgFdAV8BXgFfAWABYAFfAWEBYAFhAWIBYgFhAWMBYgFjAWQBZAFjAWUBZAFlAWYBZgFlAWcBZgFnAWgBaAFnAWkBaAFpAWoBagFpAWsBagFrAWwBbAFrAW0BbAFtAW4BbgFtAW8BbgFvAXABcAFvAXEBcAFxAXIBcgFxAXMBcgFzAXQBdAFzAXUBdAF1AXYBdgF1AXcBdgF3AXgBeAF3AXkBeAF5AXoBegF5AXsBegF7AXwBfAF7AX0BfAF9AX4BfgF9AX8BfgF/AYABgAF/AYEBgAGBAYIBggGBAYMBggGDAYQBhAGDAYUBhAGFAYYBhgGFAYcBhgGHAYgBiAGHAYkBiAGJAYoBigGJAYsBigGLAYwBjAGLAY0BjAGNAY4BjgGNAY8BjgGPAZABkAGPAZEBkAGRAZIBkgGRAZMBkgGTAZQBlAGTAZUBlAGVAZYBlgGVAZcBlgGXAZgBmAGXAZkBmAGZAZoBmgGZAZsBmgGbAZwBnAGbAZ0BnAGdAZ4BngGdAZ8BngGfAaABoAGfAaEBoAGhAaIBogGhAaMBogGjAaQBpAGjAaUBpAGlAaYBpgGlAacBpgGnAagBqAGnAakBqAGpAaoBqgGpAasBqgGrAawBrAGrAa0BrAGtAa4BrgGtAa8BrgGvAbABsAGvAbEBsAGxAbIBsgGxAbMBsgGzAbQBtAGzAbUBtAG1AbYBtgG1AbcBtgG3AbgBuAG3AbkBuAG5AboBugG5AbsBugG7AbwBvAG7Ab0BvAG9Ab4BvgG9Ab8BvgG/AcABwAG/AcEBwAHBAcIBwgHBAcMBwgHDAcQBxAHDAcUBxAHFAcYBxgHFAccBxgHHAcgByAHHAckByAHJAcoBygHJAcsBygHLAcwBzAHLAc0BzAHNAc4BzgHNAc8BzgHPAdAB0AHPAdEB0AHRAdIB0gHRAdMB0gHTAdQB1AHTAdUB1AHVAdYB1gHVAdcB1gHXAdgB2AHXAdkB2AHZAdoB2gHZAdsB2gHbAdwB3AHbAd0B3AHdAdwA3ADdAd0A4ABeAd4A3gBeAWAB3gBgAdwA3ABgAWIB3ABiAdwB3AFiAWQB3AFkAdoB2gFkAWYB2gFmAdgB2AFmAWgB2AFoAdYB1gFoAWoB1gFqAdQB1AFqAWwB1AFsAdIB0gFsAW4B0gFuAdAB0AFuAXAB0AFwAc4BzgFwAXIBzgFyAcwBzAFyAXQBzAF0AcoBygF0AXYBygF2AcgByAF2AXgByAF4AcYBxgF4AXoBxgF6AcQBxAF6AXwBxAF8AcIBwgF8AX4BwgF+AcABwAF+AYABwAGAAb4BvgGAAYIBvgGCAbwBvAGCAYQBvAGEAboBugGEAYYBugGGAbgBuAGGAYgBuAGIAbYBtgGIAYoBtgGKAbQBtAGKAYwBtAGMAbIBsgGMAY4BsgGOAbABsAGOAZABsAGQAa4BrgGQAZIBrgGSAawBrAGSAZQBrAGUAaoBqgGUAZYBqgGWAagBqAGWAZgBqAGYAaYBpgGYAZoBpgGaAaQBpAGaAZwBpAGcAaIBogGcAZ4BogGeAaABXgHgAFwBXAHgAOIAXAHiAFoBWgHiAOQAWgHkAFgBWAHkAOYAWAHmAFYBVgHmAOgAVgHoAFQBVAHoAOoAVAHqAFIBUgHqAOwAUgHsAFABUAHsAO4AUAHuAE4BTgHuAPAATgHwAEwBTAHwAPIATAHyAEoBSgHyAPQASgH0AEgBSAH0APYASAH2AEYBRgH2APgARgH4AEQBRAH4APoARAH6AEIBQgH6APwAQgH8AEABQAH8AP4AQAH+AD4BPgH+AAABPgEAATwBPAEAAQIBPAECAToBOgECAQQBOgEEATgBOAEEAQYBOAEGATYBNgEGAQgBNgEIATQBNAEIAQoBNAEKATIBMgEKAQwBMgEMATABMAEMAQ4BMAEOAS4BLgEOARABLgEQASwBLAEQARIBLAESASoBKgESARQBKgEUASgBKAEUARYBKAEWASYBJgEWARgBJgEYASQBJAEYARoBJAEaASIBIgEaARwBIgEcASABIAEcAR4B3QFfAd0A3QBfAV0B3QBdAd8A3wBdAVsB3wBbAeEA4QBbAVkB4QBZAeMA4wBZAVcB4wBXAeUA5QBXAVUB5QBVAecA5wBVAVMB5wBTAekA6QBTAVEB6QBRAesA6wBRAU8B6wBPAe0A7QBPAU0B7QBNAe8A7wBNAUsB7wBLAfEA8QBLAUkB8QBJAfMA8wBJAUcB8wBHAfUA9QBHAUUB9QBFAfcA9wBFAUMB9wBDAfkA+QBDAUEB+QBBAfsA+wBBAT8B+wA/Af0A/QA/AT0B/QA9Af8A/wA9ATsB/wA7AQEBAQE7ATkBAQE5AQMBAwE5ATcBAwE3AQUBBQE3ATUBBQE1AQcBBwE1ATMBBwEzAQkBCQEzATEBCQExAQsBCwExAS8BCwEvAQ0BDQEvAS0BDQEtAQ8BDwEtASsBDwErAREBEQErASkBEQEpARMBEwEpAScBEwEnARUBFQEnASUBFQElARcBFwElASMBFwEjARkBGQEjASEBGQEhARsBGwEhAR8BGwEfAR0BXwHdAWEBYQHdAdsBYQHbAWMBYwHbAdkBYwHZAWUBZQHZAdcBZQHXAWcBZwHXAdUBZwHVAWkBaQHVAdMBaQHTAWsBawHTAdEBawHRAW0BbQHRAc8BbQHPAW8BbwHPAc0BbwHNAXEBcQHNAcsBcQHLAXMBcwHLAckBcwHJAXUBdQHJAccBdQHHAXcBdwHHAcUBdwHFAXkBeQHFAcMBeQHDAXsBewHDAcEBewHBAX0BfQHBAb8BfQG/AX8BfwG/Ab0BfwG9AYEBgQG9AbsBgQG7AYMBgwG7AbkBgwG5AYUBhQG5AbcBhQG3AYcBhwG3AbUBhwG1AYkBiQG1AbMBiQGzAYsBiwGzAbEBiwGxAY0BjQGxAa8BjQGvAY8BjwGvAa0BjwGtAZEBkQGtAasBkQGrAZMBkwGrAakBkwGpAZUBlQGpAacBlQGnAZcBlwGnAaUBlwGlAZkBmQGlAaMBmQGjAZsBmwGjAaEBmwGhAZ0BnQGhAZ8B3gHfAeAB4AHfAeEB4gHeAeMB4wHeAeAB5AHiAeUB5QHiAeMB5gHkAecB5wHkAeUB6AHmAekB6QHmAecB6gHoAesB6wHoAekB7AHqAe0B7QHqAesB3wHsAeEB4QHsAe0B3wHkAewB7AHkAeYB7AHmAeoB6gHmAegB3gHiAd8B3wHiAeQB7QHnAeEB4QHnAeUB4QHlAeAB4AHlAeMB6wHpAe0B7QHpAecB7gHvAfAB8AHvAfEB8gHuAfMB8wHuAfAB9AHyAfUB9QHyAfMB9gH0AfcB9wH0AfUB+AH2AfkB+QH2AfcB+gH4AfsB+wH4AfkB/AH6Af0B/QH6AfsB7wH8AfEB8QH8Af0B/AHvAfoB+gHvAe4B+gHuAfgB+AHuAfIB+AHyAfYB9gHyAfQB8QH9AfAB8AH9AfsB8AH7AfMB8wH7AfkB8wH5AfUB9QH5AfcB/gH/AQACAAL/AQECAAIBAgICAgIBAgMCAgIDAgQCBAIDAgUCBAIFAgYCBgIFAgcCBgIHAggCCAIHAgkCCAIJAgoCCgIJAgsCCgILAgwCDAILAg0CDAINAg4CDgINAg8CDgIPAhACEAIPAhECEAIRAhICEgIRAhMCEgITAhQCFAITAhUCFAIVAhYCFgIVAhcCFgIXAhgCGAIXAhkCGAIZAhoCGgIZAhsCGgIbAhwCHAIbAh0CHAIdAh4CHgIdAh8CHgIfAiACIAIfAiECIAIhAiICIgIhAiMCIgIjAiQCJAIjAiUCJAIlAiYCJgIlAicCJgInAigCKAInAikCKAIpAioCKgIpAisCKgIrAiwCLAIrAi0CLAItAi4CLgItAi8CLgIvAjACMAIvAjECMAIxAjICMgIxAjMCMgIzAjQCNAIzAjUCNAI1AjYCNgI1AjcCNgI3AjgCOAI3AjkCOAI5AjoCOgI5AjsCOgI7AjwCPAI7Aj0CPAI9Aj4CPgI9Aj8CPgI/AkACQAI/AkECQAJBAkICQgJBAkMCQgJDAkQCRAJDAkUCRAJFAkYCRgJFAkcCRgJHAkgCSAJHAkkCSAJJAkoCSgJJAksCSgJLAkwCTAJLAk0CTAJNAk4CTgJNAk8CTgJPAlACUAJPAlECUAJRAlICUgJRAlMCUgJTAlQCVAJTAlUCVAJVAlYCVgJVAlcCVgJXAlgCWAJXAlkCWAJZAloCWgJZAlsCWgJbAlwCXAJbAl0CXAJdAl4CXgJdAl8CXgJfAmACYAJfAmECYAJhAmICYgJhAmMCYgJjAmQCZAJjAmUCZAJlAv4B/gFlAv8B/wE3AgECAQI3AjUCAQI1AgMCAwI1AjMCAwIzAgUCBQIzAjECBQIxAgcCBwIxAi8CBwIvAgkCCQIvAi0CCQItAgsCCwItAisCCwIrAg0CDQIrAikCDQIpAg8CDwIpAicCDwInAhECEQInAiUCEQIlAhMCEwIlAiMCEwIjAhUCFQIjAiECFQIhAhcCFwIhAh8CFwIfAhkCGQIfAh0CGQIdAhsCNwL/ATkCOQL/AWUCOQJlAjsCOwJlAmMCOwJjAj0CPQJjAmECPQJhAj8CPwJhAl8CPwJfAkECQQJfAl0CQQJdAkMCQwJdAlsCQwJbAkUCRQJbAlkCRQJZAkcCRwJZAlcCRwJXAkkCSQJXAlUCSQJVAksCSwJVAlMCSwJTAk0CTQJTAlECTQJRAk8CAgIyAgACAAIyAjQCAAI0Av4B/gE0AjYC/gE2AmQCZAI2AjgCZAI4AmICYgI4AjoCYgI6AmACYAI6AjwCYAI8Al4CXgI8Aj4CXgI+AlwCXAI+AkACXAJAAloCWgJAAkICWgJCAlgCWAJCAkQCWAJEAlYCVgJEAkYCVgJGAlQCVAJGAkgCVAJIAlICUgJIAkoCUgJKAlACUAJKAkwCUAJMAk4CMgICAjACMAICAgQCMAIEAi4CLgIEAgYCLgIGAiwCLAIGAggCLAIIAioCKgIIAgoCKgIKAigCKAIKAgwCKAIMAiYCJgIMAg4CJgIOAiQCJAIOAhACJAIQAiICIgIQAhICIgISAiACIAISAhQCIAIUAh4CHgIUAhYCHgIWAhwCHAIWAhgCHAIYAhoCZgJnAmgCaAJnAmkCaAJpAmoCagJpAmsCagJrAmwCbAJrAm0CbAJtAm4CbgJtAm8CbgJvAnACcAJvAnECcAJxAnICcgJxAnMCcgJzAnQCdAJzAnUCdAJ1AnYCdgJ1AncCdgJ3AngCeAJ3AnkCeAJ5AnoCegJ5AnsCegJ7AnwCfAJ7An0CfAJ9An4CfgJ9An8CfgJ/AoACgAJ/AoECgAKBAoICggKBAoMCggKDAoQChAKDAoUChAKFAoYChgKFAocChgKHAogCiAKHAokCiAKJAooCigKJAosCigKLAowCjAKLAo0CjAKNAo4CjgKNAo8CjgKPApACkAKPApECkAKRApICkgKRApMCkgKTApQClAKTApUClAKVApYClgKVApcClgKXApgCmAKXApkCmAKZApoCmgKZApsCmgKbApwCnAKbAp0CnAKdAp4CngKdAp8CngKfAqACoAKfAqECoAKhAqICogKhAqMCogKjAqQCpAKjAqUCpAKlAqYCpgKlAqcCpgKnAqgCqAKnAqkCqAKpAqoCqgKpAqsCqgKrAqwCrAKrAq0CrAKtAq4CrgKtAq8CrgKvArACsAKvArECsAKxArICsgKxArMCsgKzArQCtAKzArUCtAK1ArYCtgK1ArcCtgK3ArgCuAK3ArkCuAK5AroCugK5ArsCugK7ArwCvAK7Ar0CvAK9Ar4CvgK9Ar8CvgK/AsACwAK/AsECwALBAsICwgLBAsMCwgLDAsQCxALDAsUCxALFAsYCxgLFAscCxgLHAsgCyALHAskCyALJAsoCygLJAssCygLLAswCzALLAs0CzALNAmYCZgLNAmcCZwKfAmkCaQKfAp0CaQKdAmsCawKdApsCawKbAm0CbQKbApkCbQKZAm8CbwKZApcCbwKXAnECcQKXApUCcQKVAnMCcwKVApMCcwKTAnUCdQKTApECdQKRAncCdwKRAo8CdwKPAnkCeQKPAo0CeQKNAnsCewKNAosCewKLAn0CfQKLAokCfQKJAn8CfwKJAocCfwKHAoECgQKHAoUCgQKFAoMCnwJnAqECoQJnAs0CoQLNAqMCowLNAssCowLLAqUCpQLLAskCpQLJAqcCpwLJAscCpwLHAqkCqQLHAsUCqQLFAqsCqwLFAsMCqwLDAq0CrQLDAsECrQLBAq8CrwLBAr8CrwK/ArECsQK/Ar0CsQK9ArMCswK9ArsCswK7ArUCtQK7ArkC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ve7Q/sjsfR4P9sHxve4P9sHxfR41tFP+ve41tFP+Ow138AnEOw2r9GfFOw2r9ObrOw2a7lnvOw0+sEH7Ow31n7H8Ow1QhrH8Ow0dglP7Ow0dghjbfR73d6raOw1zhr/VfR76fH3UOw3ooQLGOw1VrAnEFk1QrbvAFk3z8LvAJMDz8LvAJMBQrbvAve76fH3Uve73d6ra//938AnE//+r9GfF//+r9Obr//+a7lnv//8+sEH7///1n7H8//9QhrH8//8dglP7//8dghjb//9zhr/V///ooQLG//9VrAnEAAABAAIAAgABAAMAAgADAAQABQAGAAAAAAAGAAcAAAAHAAEACAAJAAUABQAJAAoABQAKAAsACQAIAAQABAAIAAIACwAGAAUADAANAA4ADgANAA8ADgAPABAAEAAPABEAEAARABIAEgARABMAEgATABQAFAATABUAFAAVABYAFgAVABcAFgAXABgAGAAXABkAGQAXABoAGQAaABsAGwAaABwAGwAcAB0AHQAcAB4AHQAeAB8AHQAfACAAIAAfACEAIAAhACIAIAAiACMAIwAiACQAIwAkACUAJQAkACYAJQAmACcAJwAmACgAKAAmACkAKAApACoAKgApACsAKgArACwALAArAC0ALAAtAC4ALgAtAAwALgAMAA4AAAAvAB0AHQAvABsALwAwABsAGwAwABkABQAgADEAMQAgACMAMQAjADIAMgAjACUAMgAlADMAMwAlACcAMwAnADQANAAnACgANAAoADUANQAoACoANQAqADYANgAqACwANgAsADcANwAsAC4ANwAuADgAOAAuAA4AOAAOADkAOQAOADoAOgAOABAAOgAQADsAOwAQABIAOwASADwAPAASABQAPAAUAD0APQAUABYAPQAWAD4APgAWABgAPgAYAD8APwAYABkAPwAZADAABQAAACAAIAAAAB0AMQBAAAUABQBAAAgAQQBAADIAMgBAADEAQgBDADAAMABDAD8APwBDAEQAPwBEAD4APgBEAEUAPgBFAD0APQBFAEYAPQBGADwAPABGAEcAPABHADsAOwBHAEgAOwBIADoAOgBIAEkAOgBJADkAOQBJAEoAOQBKADgAOABKAEsAOABLADcANwBLAEwANwBMADYANgBMAE0ANgBNADUANQBNAE4ANQBOADQANABOAE8ANABPADMAMwBPADIAMgBPAEEAUABRAFIAUgBRAFMAUgBTAFQAVABTAFUAVABVAFYAVgBVAFcAVgBXAFgAWABXAFkAWABZAFoAWgBZAFsAWgBbAFwAXABbAF0AXQBbAF4AXQBeAF8AXwBeAGAAXwBgAGEAYQBgAGIAYQBiAGMAYQBjAGQAZABjAGUAZABlAGYAZABmAGcAZwBmAGgAZwBoAGkAaQBoAGoAaQBqAGsAawBqAGwAbABqAG0AbABtAG4AbgBtAG8AbgBvAHAAcABvAHEAcABxAHIAcgBxAFAAcgBQAFIAAAACAC8ALwACAHMAcwBCAC8ALwBCADAAAgBkAHMAcwBkAGcAcwBnAEIAQgBnAGkADABRAA0ADQBRAFAADQBQAA8ADwBQAHEADwBxABEAEQBxAG8AEQBvABMAEwBvAG0AEwBtABUAFQBtAGoAFQBqABcAFwBqAGgAFwBoABoAGgBoAGYAGgBmABwAHABmAGUAHABlAB4AHgBlAGMAHgBjAB8AHwBjAGIAHwBiACEAIQBiAGAAIQBgACIAIgBgAF4AIgBeACQAJABeAFsAJABbACYAJgBbAFkAJgBZACkAKQBZAFcAKQBXACsAKwBXAFUAKwBVAC0ALQBVAFMALQBTAAwADABTAFEACABAAGEAYQBAAF8AQABBAF8AXwBBAF0AQgBpAEMAQwBpAGsAQwBrAEQARABrAGwARABsAEUARQBsAG4ARQBuAEYARgBuAHAARgBwAEcARwBwAHIARwByAEgASAByAFIASABSAEkASQBSAEoASgBSAFQASgBUAEsASwBUAFYASwBWAEwATABWAFgATABYAE0ATQBYAFoATQBaAE4ATgBaAFwATgBcAE8ATwBcAF0ATwBdAEEAAgAIAGQAZAAIAGEAdAB1AHYAdgB1AHcAdgB3AHgAeAB3AHkAeAB5AHoAegB5AHsAegB7AHwAdQB0AH0AfQB0AH4AfQB+AH8AeACAAHYAdgCAAIEAdgCBAHQAdACBAIIAdACCAH4AfgCCAIMAfgCDAH8AfwCDAIQAfwCEAH0AfQCEAIUAfQCFAHUAdQCFAIYAdQCGAHcAdwCGAIcAdwCHAHkAeQCHAIgAeQCIAHsAewCIAIkAewCJAHwAfACJAIoAfACKAHoAegCKAIsAegCLAHgAeACLAIAAgACMAIEAgQCMAI0AgQCNAIIAggCNAI4AggCOAIMAgwCOAI8AgwCPAIQAhACPAJAAhACQAIUAhQCQAJEAhQCRAIYAhgCRAJIAhgCSAIcAhwCSAJMAhwCTAIgAiACTAJQAiACUAIkAiQCUAJUAiQCVAIoAigCVAJYAigCWAIsAiwCWAJcAiwCXAIAAgACXAIwAmACZAJYAlgCZAJoAlgCaAJcAlwCaAJsAlwCbAIwAjACbAJwAjACcAI0AjQCcAJ0AjQCdAI4AjgCdAJ4AjgCeAI8AjwCeAJ8AjwCfAJAAkACfAKAAkACgAKEAkAChAJEAkQChAKIAkQCiAJIAkgCiAKMAkgCjAJMAkwCjAKQAkwCkAJQAlACkAKUAlAClAJUAlQClAJgAlQCYAJYAmACmAJkAmQCmAKcAmQCnAKgApgCYAKkAqQCYAKUAqQClAKoAqgClAKQAqgCkAKsAqwCkAKMAqwCjAKwArACjAKIArACiAK0ArQCiAKEArQChAK4ArgChAKAArgCgAK8ArwCgAJ8ArwCfALAAsACfAJ4AsACeALEAsQCeAJ0AsQCdALIAsgCdAJwAsgCcALMAswCcAJsAswCbALQAtACbAJoAtACaAKgAqACaAJkApgC1AKcApwC1ALYApwC2AKgAqAC2ALcAqAC3ALgApgCpALUAtQCpALkAuQCpAKoAuQCqALoAugCqAKsAugCrALsAuwCrAKwAuwCsALwAvACsAK0AvACtAL0AvQCtAK4AvQCuAL4AvgCuAK8AvgCvAL8AvwCvALAAvwCwAMAAwACwALEAwACxAMEAwQCxALIAwQCyAMIAwgCyALMAwgCzAMMAwwCzALQAwwC0ALgAuAC0AKgAxADFALYAtgDFAMYAtgDGALcAtwDGAMcAtwDHALgAuADHAMgAuADIAMkAuADJAMMAwwDJAMoAwwDKAMIAwgDKAMsAwgDLAMwAwgDMAMEAwQDMAM0AwQDNAMAAwADNAM4AwADOAM8AwADPAL8AvwDPANAAvwDQAL4AvgDQANEAvgDRAL0AvQDRANIAvQDSANMAvQDTALwAvADTANQAvADUALsAuwDUANUAuwDVANYAuwDWALoAugDWANcAugDXALkAuQDXANgAuQDYANkAuQDZALUAtQDZAMQAtQDEALYAxADaAMUAxQDaANsAxQDbANwA2gDEAN0A3QDEANkA3QDZAN4A3gDZANgA3gDYAN8A3wDYANcA3wDXAOAA4ADXANYA4ADWAOEA4QDWANUA4QDVAOIA4gDVANQA4gDUAOMA4wDUANMA4wDTAOQA5ADTANIA5ADSAOUA5QDSANEA5QDRAOYA5gDRANAA5gDQAOcA5wDQAM8A5wDPAOgA6ADPAM4A6ADOAOkA6QDOAM0A6QDNAOoA6gDNAMwA6gDMAOsA6wDMAMsA6wDLAOwA7ADLAMoA7ADKAO0A7QDKAMkA7QDJAO4A7gDJAMgA7gDIAO8A7wDIAMcA7wDHAPAA8ADHAMYA8ADGANwA3ADGAMUA2gDxANsA2wDxAPIA2wDyANwA3ADyAPMA3ADzAPQA2gDdAPEA8QDdAPUA9QDdAN4A9QDeAPYA9gDeAN8A9gDfAPcA9wDfAOAA9wDgAPgA+ADgAOEA+ADhAPkA+QDhAOIA+QDiAPoA+gDiAOMA+gDjAPsA+wDjAOQA+wDkAPwA/ADkAOUA/ADlAP0A/QDlAOYA/QDmAP4A/gDmAOcA/gDnAP8A/wDnAOgA/wDoAAABAAHoAOkAAAHpAAEBAQHpAOoAAQHqAAIBAgHqAOsAAgHrAAMBAwHrAOwAAwHsAAQBBAHsAO0ABAHtAAUBBQHtAO4ABQHuAAYBBgHuAO8ABgHvAAcBBwHvAPAABwHwAPQA9ADwANwACAEJAQoBCgEJAQsBCgELAQwBDAELAQ0BDAENAQ4BDgENAQ8BDgEPARABEAEPAREBEAERARIBEgERARMBEgETARQBFAETARUBCQEIARYBFgEIARcBFgEXARgBGAEXARkBGAEZARoBGgEZARsBGgEbARwBHAEbAR0BHgEfASABIAEfASEBIgEjASQBJAEjASUBJgEnASgBKAEnASkBJgEoASoBKgEoASsBLAEtAS4BLgEtASsBLwEqAS0BLQEqASsBKgEvATABMAEvATEBMQEiATABMAEiASQBMgEzATQBNAEzATUBNgEzATcBNwEzATIBNgE4ATMBMwE4ATUBOQE6AQsBCwE6ATsBCwE7AQ0BDQE7ATwBDQE8AQ8BDwE8AT0BDwE9AREBEQE9AT4BEQE+ARMBEwE+AT8BEwE/ARUBFQE/AUABFQFAARQBFAFAAUEBFAFBARIBEgFBAUIBEgFCARABEAFCAUMBEAFDAQ4BDgFDAUQBDgFEAQwBDAFEAUUBDAFFAQoBCgFFAUYBCgFGAQgBCAFGAUcBCAFHARcBFwFHAUgBFwFIARkBGQFIAUkBGQFJARsBGwFJAUoBGwFKAR0BHQFKAUsBHQFLARwBHAFLAUwBHAFMARoBGgFMAU0BGgFNARgBGAFNAU4BGAFOARYBFgFOAU8BFgFPAQkBCQFPATkBCQE5AQsBUAFFAVEBUQFFAUQBUQFEAVIBUgFEAUMBUgFDAVMBUwFDAUIBUwFCAVQBVAFCAUEBVAFBAVUBVQFBAUABVQFAAVYBVgFAAT8BVgE/AVcBVwE/AT4BVwE+AVgBWAE+AT0BWAE9AVkBWQE9ATwBWQE8AVoBWgE8ATsBWgE7AVsBWwE7AToBWwE6AVwBXAE6ATkBXAE5AV0BXQE5AU8BXQFPAV4BXgFPAU4BXgFOAV8BXwFOAU0BXwFNAWABYAFNAUwBYAFMAWEBYQFMAUsBYQFLAWIBYgFLAUoBYgFKAWMBYwFKAUkBYwFJAWQBZAFJAUgBZAFIAWUBZQFIAUcBZQFHAWYBZgFHAUYBZgFGAVABUAFGAUUBZwFoAWkBaQFoAWoBIQEfAWoBagEfAWkBawFsAWoBagFsASEBIQFsASUBJQFsASYBJQEmASQBJAEmASoBJAEqATABJQEgASEBJgFsAScBJwFsAW0BbQFsAW4BbgFsAWsBbwFuAXABcAFuAWsBcQFwAXIBcgFwAWgBcgFoAXMBcwFoAXQBcAFrAWgBaAFrAWoBdQFxAXYBdgFxAXIBUgEeAVEBUQEeATYBUQE2AVABUAE2ATcBUAE3AWYBZgE3ATEBZgExAWUBZQExAS8BZQEvAWQBZAEvAWMBYwEvAS0BYwEtAWIBYgEtAWEBYQEtASwBYQEsAWABYAEsAV8BXwEsAV4BXgEsAXcBXgF3AV0BXQF3AVwBXAF3AXgBXAF4AXUBHgFSAR8BHwFSAVMBHwFTAVQBHwFUAWkBaQFUAVUBaQFVAVYBaQFWAWcBZwFWAVcBZwFXAVgBWAFZAWcBZwFZAXYBZwF2AXMBWQFaAXYBdgFaAVsBdgFbAXUBdQFbAVwBeQF6ASwBLAF6AXcBcwF0AWcBNwEyAXsBewEyATQBOAF7ATUBNQF7ATQBHgEgASMBIwEgASUBfAF4AX0BfQF4AXcBfAF9AX4BfgF9AS4BfgEuASgBKAEuASsBegF5AX0BfQF5AS4BfwF+ASkBKQF+ASgB8QAnAfIA8gAnAW0B8gBtAfMA8wBtAfQA9ABtAQcBBwFtAQYBBgFtAW4BBgFuAQUBBQFuAQQBBAFuAW8BBAFvAQMBAwFvAQIBAgFvAQEBAQFvAQABAAFvAf8A/wBvAX8B/wB/Af4A/gB/Af0A/QB/AfwA/AB/AfsA+wB/AfoA+gB/AfkA+QB/ASkB+QApAfgA+AApAfcA9wApAScB9wAnAfYA9gAnAfUA9QAnAfEAgAGBAYIBggGBAYMBhAGFAYYBhgGFAYcBiAGJAYUBhQGJAYcBigGLAYwBjAGLAY0BigGOAYsBiwGOAY8BkAGRAY4BjgGRAY8BkAGSAZEBkQGSAZMBkgGEAZMBkwGEAYYBjAGUAYoBigGUAZUBigGVAY4BjgGVAZYBjgGWAZABkAGWAZcBkgGQAZgBmAGQAZcBhAGSAZkBmQGSAZgBhQGEAZoBmgGEAZkBhQGaAYgBiAGaAZsBnAGdAZsBmwGdAYgBngGfAZwBnAGfAZ0BoAGCAZ4BngGCAZ8BoAGhAYIBggGhAYABoQGUAYABgAGUAYwBogGMAaMBowGMAY0BowGNAaQBpAGNAaUBpQGNAYEBpQGBAaIBogGBAYABogGAAYwBlQGUAZYBlgGUAaEBlgGhAZcBlwGhAZ4BlwGeAZgBmAGeAZwBmAGcAZkBmQGcAZsBmQGbAZoBoQGgAZ4BnwGmAZ0BnQGmAacBnwGCAaYBpgGCAYMBjQGLAagBqAGLAakBiwGPAakBqQGPAaoBjwGRAaoBqgGRAasBkwGsAZEBkQGsAasBhgGtAZMBkwGtAawBhwGuAYYBhgGuAa0BhwGJAa4BrgGJAa8BsAGvAacBpwGvAYkBsQGwAaYBpgGwAacBsgGxAYMBgwGxAaYBsgGDAbMBswGDAYEBswGBAagBqAGBAY0BqAGqAbMBswGqAasBswGrAbEBsQGrAawBsQGsAbABsAGsAa0BsAGtAa8BrwGtAa4BqAGpAaoBsQGyAbMBCgCkAQsACwCkAaUBCwClAQYABgClAQcAowGkAQkACQCkAQoANgEeATgBOAEeASMBOAEjASIBOAEiAXsBewEiATEBewExATcBnQFvAYgBiAFvAXABiAFwAYkBiQFwAXEBiQFxAXUBpwF+AZ0BnQF+AX8BnQF/AW8BiQF4AacBpwF4AXwBpwF8AX4BdQF4AYkBdgFyAXMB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AACY9g10AAAv9v9/AACgvdDGAACY9vKLAADB9xOWAAAbv2/PAAB++decAACW/5qxAACL+zifAADE/hmoAABT/Y2hZAH//2C5ZAH+/7i5ZAH9/xG6ZAHB/9uuZAHQ/selZAFT/aWfZAGL+3ydZAGb+T2bZAH399mUZAHe9kiLZAF79v9/ZAHe9rd0ZAH39yZrZAGb+cJkZAGL+4NiZAHB/yRRZAHQ/jhaZAFT/VlgshCgvcAbQQz7+7besw7N+sLhMRCN+Z/jshBE+D/kshANupAwshANum/PshCgvT/k/3+P38Ab/3+P3z/kwVxV5LYpPqNV5LYpwVyl5oupPqOl5oupPqNV5EnWwVxV5EnWPqOl5nRWwVyl5nRWAAABAAIAAgABAAMAAgADAAQABAADAAUABAAFAAYABgAFAAcABwAFAAgABwAIAAkACQAIAAAAAAAIAAEACgALAAwADAALAA0ADAANAA4ADgANAA8ADgAPABAAEAAPABEAEAARABIAEgARABMAEgATABQAEgAUABUAFQAUABYAFQAWABcAFwAWAAoAFwAKAAwAGAAZABUAFQAZABIAGgAbABIAEgAbABAAEAAbABwAEAAcAA4AHQAeABoAGgAeABsAGwAeAB8AGwAfABwAAAACACAAIAACACEAIQACAAQAIQAEACIAHQAgAB4AHgAgACEAHgAhAB8AHwAhACIACQAAACMAIwAAACQAAAAgACQAJAAgACUAHQAmACAAIAAmACUAGgAnAB0AHQAnACYAEgAZABoAGgAZACcAFQAXACgAKAAXACkAKQAXAAwAKQAMACoAKwAoACwALAAoACkALAApAC0ALQApACoALgAvAAkACQAvAAcABwAvADAABwAwAAYAKwAsAC4ALgAsAC8ALwAsAC0ALwAtADAACQAjAC4ALgAjADEAKwAuADIAMgAuADEAKAArADMAMwArADIAFQAoABgAGAAoADMAMQAjADIAMgAjACQAMgAkACYAJgAkACUAJwAZACYAJgAZABgAJgAYADIAMgAYADMANAA1AA4ADgA1AAwABAAGADYANgAGADcABAA2ACIAIgA2ADgAHwAiADkAOQAiADgAHAAfADoAOgAfADkADgAcADQANAAcADoABgAwADcANwAwADsALQA8ADAAMAA8ADsAKgA9AC0ALQA9ADwADAA1ACoAKgA1AD0AOAA2ADkAOQA2ADcAOQA3ADwAPAA3ADsAPQA1ADwAPAA1ADQAPAA0ADkAOQA0ADoAPgA/AEAAQAA/AEEAQQA/AEIAQQBCAEMAQwBCAEQAQwBEAEUARQBEAEYARQBGAEcARwBGAEgARwBIAEkASQBIAEoASQBKAEsASwBKAEwASwBMAE0ATQBMAE4ATQBOAE8ATwBOAFAATwBQAFEAUQBQAFIAUQBSAFMAUwBSAFQAUwBUAFUAVgBHAFcAVwBHAEkAVwBJAFgAWABJAEsAWABLAFkAWQBLAE0AWQBNAFoAWgBNAE8AWgBPAFsAWwBPAFEAWwBRAFwAXABRAFMAXABTAF0AXQBTAFUAXQBVAF4AXgBVAFQAXgBUAF8AXwBUAFIAXwBSAGAAYABSAFAAYABQAGEAYQBQAE4AYQBOAGIAYgBOAEwAYgBMAGMAYwBMAEoAYwBKAGQAZABKAEgAZABIAGUAZQBIAEYAZQBGAGYAZgBGAEQAZgBEAGcAZwBEAEIAZwBCAGgAaABCAD8AaAA/AGkAaQA/AD4AaQA+AGoAagA+AEAAagBAAGsAawBAAEEAawBBAGwAbABBAEMAbABDAG0AbQBDAEUAbQBFAFYAVgBFAEcACwAKAG4AbgAKAG8AcABxAG8AbwBxAG4AcgBzAHQAdABzAHUAdQBzAG8AbwBzAHAAdgBzAHcAdwBzAHIAEwARAHgAeAARAHkAdgB3AHkAeQB3AHgAdgB5AHoAegB5AHsAewB8AHoAegB8AH0AfQBxAHoAegBxAHAAeAB+ABMAEwB+AH8AEwB/AIAAdwCBAHgAeACBAIIAeACCAIMAcgCEAHcAdwCEAIUAdwCFAIYAdACHAHIAcgCHAIgAcgCIAIkAFACKAHQAdACKAIsAdACLAIwAEwCNABQAFACNAI4AFACOAI8AhgCQAHcAdwCQAIEAgwB+AHgAgACRABMAEwCRAJIAEwCSAI0AjwCTABQAFACTAJQAFACUAIoAjACHAHQAiQCVAHIAcgCVAIQAVgBXAG4AbgBXAFgAbgBYAAsACwBYAFkACwBZAFoAWgBbAAsACwBbAFwACwBcAF0ACwBdAA0ADQBdAF4ADQBeAF8AXwBgAA0ADQBgAGEADQBhAGIADQBiAHwAfABiAGMAfABjAGQAZABlAHwAfABlAH0AfQBlAGYAfQBmAGcAZwBoAH0AfQBoAGkAfQBpAHEAcQBpAGoAcQBqAGsAawBsAHEAcQBsAG0AcQBtAG4AbgBtAFYADQB8AA8ADwB8AHsAlgCXAJgAmACXAJkAmACZAJoAmgCZAJsAmgCbAJwAnACbAJ0AnACdAJ4AngCdAJ8AngCfAKAAoACfAKEAoAChAKIAogChAKMAogCjAKQAlwCWAKUApQCWAKYApQCmAKcApwCmAKgApwCoAKkAqQCoAKoAqQCqAKsAqwCqAKwAqwCsAK0AmgCFAJgAmACFAIQAmACEAJYAlgCEAJUAlgCVAKYApgCVAIkApgCJAKgAqACJAIgAqACIAKoAqgCIAIcAqgCHAKwArACHAIwArACMAK0ArQCMAIsArQCLAKsAqwCLAIoAqwCKAKkAqQCKAJQAqQCUAKcApwCUAJMApwCTAKUApQCTAI8ApQCPAJcAlwCPAI4AlwCOAJkAmQCOAI0AmQCNAJsAmwCNAJIAmwCSAJ0AnQCSAJEAnQCRAJ8AnwCRAIAAnwCAAKEAoQCAAH8AoQB/AKMAowB/AH4AowB+AKQApAB+AIMApACDAKIAogCDAIIAogCCAKAAoACCAIEAoACBAJ4AngCBAJAAngCQAJwAnACQAIYAnACGAJoAmgCGAIUAcwB2AHAAcAB2AHoAFgB1AAoACgB1AG8AdQAWAHQAdAAWABQAeQARAHsAewARAA8ArgCvAAUABQCvAAgArwCwAAgACACwAAEAAwCxAAUABQCxAK4AAQCwAAMAAwCwALEAsgCzALQAtACzALUAtAC1ALYAtgC3ALQAtAC3ALgAtAC4ALkAuQC6ALQAtAC6ALsAtAC7ALwAugC9ALsAuwC9AL4AvgC9AL8AvgC/AMAAvgDAAMEAwQDAAMIAwQDCAMMAwwDCAMQAwwDEAMUAwwDFAMYAxgDFAMcAxgDHAMgAyADHAMkAyADJAMoAygDLAMgAyADLAMwAyADMAM0AzQDOAMgAyADOAM8AxgDIANAA0ADIANEA0ADRANIA0ADSANMA0wDSANQA0wDUANUA0wDVANYA1gDVANcA1gDXANgA2ADXANkA2gDbALwAvADbANwAvADcALQA3QDeANoA2gDeAN8A2gDfANsA3gDdAOAA4ADdAOEA4ADhAOIA4wDkAOUA5QDkAOYA5QDmAOcA5wDmAOgA6ADmAOkA4wDqAOsA6wDqAOwA6wDsAOkA6QDsAO0A7QDsAO4A7QDuAO8A7wDuAPAA7wDwAPEA7ADwAO4A8gDzAPEA8QDzAPQA8QD0APUA9gD3APIA8gD3APgA8gD4APMA+QD6APYA9gD6APcA8QD1AO8A7wD1AO0A6QDmAOsA6wDmAOQA6wDkAOMA+wDyAOAA4ADyAPEA4ADxAN4A3gDxAPAA3gDwAN8A3wDwAOwA3wDsAOoA3wDqANsA2wDqAPwA2wD8ANwA3AD8AP0A3AD9AP4A/wC0AP4A/gC0ANwAAAEBAeAA4AABAfsA+QD2AAABAAH2AAEBAQH2APsA+wD2APIAAgEDAQQBBAEDAQUBBQEDAQYBBgEDAQcBBgEHAQgBCQEKAQsBCwEKAQwBCwEMAQ0BDQEMAQ4BDQEOAQ8BEAERAQkBCQERARIBCQESARMBEQEQARQBFAEQARUBFAEVARYBFgEVAQIBAgEVARcBAgEXAQMBAwEXAQcBBwEXAQgBCAEXARgBCAEYARkBGQEYARUBFQEYARcBFgESARQBFAESAREBEwEKAQkBDwEaAQ0B5wDoAOUA5QDoAOkA5QDpAO0A7QD1AOUA5QD1APQA5QD0APMA5QDzABsBGwHzABwBGwEcAR0BHQEcAR4BHQEeAR8BGwEgAeUA5QAgASEBIQEgASIBIgEgASMBIgEjASQBIgEkASUBJQEkASYBJQEmAScBKAEGAScBJwEGASkBJwEpASUBKgErASgBKAErAQoBKAEKAQYBBgEKARMBBgETARIBLAEtASoBKgEtASsBEgEWAQYBBgEWAQIBBgECAQQBBAEFAQYBCwENAS4BLgENAS8BLwENATABMAENARoBMQEyASoBKgEyASwBLAEyATMBLAEzAS0BLQEzATQBLQE0ASsBKwE0ATABKwEwARoBGgEPASsBKwEPAQ4BKwEOAQwBDAEKASsBMQEqATUBNQEqASgBNQEoATYBNgEoAScBNgEnATcBNwEnASYBNwEmATgBOAEmASQBOAEkATkBOQEkASMBOQEjAToBOgEjASABOgEgATsBOwEgARsBOwEbATwBPAEbAR0BPAEdAT0BPQEdAR8BPQEfAT4BPgEfAR4BPgEeAT8BPwEeARwBPwEcAQABAAEcAfkA+QAcAfoA+gAcAfcA9wAcAfgA+AAcAfMA4wAhAeoA6gAhAUAB6gBAAfwA/ABAAf0A/QBAAf8A/QD/AP4A4wDlACEB2gA8Ad0A3QA8AT0B3QA9AT4B3QA+AeEA4QA+AT8B4QA/AeIA4gA/AQAB4gAAAeAA0wAxAdAA0AAxATUB0AA1AcYAxgA1ATYBxgA2AcMAwwA2ATcBwwA3AcEAwQA3ATgBwQA4Ab4AvgA4ATkBvgA5AbsAuwA5AToBuwA6AbwAvAA6ATsBvAA7AdoA2gA7ATwBMAE0AdcA1wA0AdkA2QA0ATMB2QAzAdgA2AAzATIB2AAyAdYA1gAyAdMA0wAyATEBFQHUABkBGQHUANIAGQHSAEEBQQHSANEAQQHRAEIBQgHRAEMBQwHRAMgAQwHIAEQBFQEQAdQA1AAQAdUA1QAQAQkB1QAJAdcA1wAJAQsB1wALAS4BLgEvAdcA1wAvATABIQEiAUABQAEiAUUBRgFFASUBJQFFASIBKQFHASUBJQFHAUYBBgEIASkBKQEIARkBKQEZAUcBRwEZAUEBRwFBAUIBQwFEAUIBQgFEAUcBSAFJAUoBSgFJAUsBSgFLAUwBTAFNAUoBTgFPAUoBSgFPAVABSgFQAVEBUQFQAVIBUgFQAVMBUgFTAVQBVAFTAVUBVQFTAVYBVQFWAVcBVwFWAVgBVwFYAVkBWQFYAVoBWgFYAVsBWgFbAVwBXAFbAV0BXAFdAV4BXgFdAV8BXwFdAWABYAFdAWEBYQFdAWIBYgFdAWMBYwFdAWQBTgFlAU8BTwFlAWYBZgFlAWcBZgFnAWgBZgFoAWkBaQFoAWoBaQFqAWsBawFqAWwBWwFtAV0BXQFtAW4BbgFtAW8BbwFtAXABbwFwAXEBcQFwAXIBcgFwAXMBcgFzAXQBdAFzAXUBdAF1AXYBUQF3AUoBSgF3AXgBSgF4AUgBeQF6AXsBewF6AXwBfAF6AX0BfQF6AX4BfQF+AX8BgAGBAYIBggGBAYMBggGDAYQBhQGGAYABgAGGAYcBgAGHAYEBhgGFAYgBiAGFAYkBiAGJAYoBigGJAXkBeQGJAYsBeQGLAXoBegGLAX4BfgGLAX8BfwGLAYwBjAGLAYkBigGNAYgBiAGNAYYBjQGHAYYBggGEAY4BjgGEAY8BjgGPAZABiQFnAYwBjAFnAWUBjAFlAZEBkQFlAU4BkQFOAZIBkgFOAZMBkwFOAUoBkwFKAZQBiQGFAWcBZwGFAWgBaAGFAYABaAGAAWoBagGAAYIBagGCAZUBlQGWAWoBagGWAZcBggGOAZUBlQGOAZYBlgGOAZcBlwGOAZABmAGZAZoBmgGZAZsBmgGbAZwBnAGbAZ0BnQGbAZ4BmAGfAaABoAGfAaEBoAGhAaIBogGhAaMBogGjAZ4BngGjAaQBpAGjAaUBpQGjAaYBpQGmAacBpwGmAagBqAGmAaMBqAGjAaEBqQGqAacBpwGqAasBpwGrAaUBqgGpAawBrAGpAa0BrAGtAa4BrgGtAa8BrwGtAbABngGbAaIBogGbAZkBogGZAZgBogGYAaABigF5AX0BfQF5AXsBfQF7AXwBsQGyAX0BfQGyAbMBfQGzAYEBgQGzAbQBtAGzAbUBtAG1AbYBtgG1AbcBsQG4AbIBsgG4AbkBuQG4AboBugG4AbsBugG7AbwBvAG7Ab0BvQG7Ab4BvQG+AZoBnAGdAZoBmgGdAZ4BmgGeAaQBpAGlAZoBmgGlAasBmgGrAaoBmgGqAb8BvwGqAcABvwHAAcEBwQHAAcIBwQHCAcMBvwG9AZoBgQGHAX0BfQGHAY0BfQGNAYoBsAGtAcQBxAGtAcUBxQGtAcYBxgGtAakBsAHEAcABwAHEAccBwAHHAcIBwgHHAcgBwgHIAcMBwwHIAckBwwHJAcEBwQHJAcoBqgGsAcABwAGsAa4BwAGuAa8BrwGwAcABwQHKAb8BvwHKAcsBvwHLAb0BvQHLAcwBvQHMAbwBvAHMAc0BvAHNAboBugHNAc4BugHOAbkBuQHOAc8BuQHPAbIBsgHPAdABsgHQAbMBswHQAdEBswHRAbUBtQHRAdIBgQG0AYMBgwG0AYQBhAG0AY8BjwG0AZABkAG0AZcBlwG0AdMB0wG0AbYB0wG2AdQB1AG2AbcB1AG3AdUB1QG3AbUB1QG1AdIBfQF/AbEBsQF/AYwBsQGMAdYB1gGMAZEB1gGRAZIBkwGUAZIBkgGUAdYBlwHTAWoBagHTAWwBbAHTAdQBbAHUAWsBawHUAdUBawHVAWkBaQHVAWYBZgHVAdIBZgHSAU8BTwHSAdEBTwHRAVABUAHRAdABUAHQAVMBUwHQAc8BUwHPAVYBVgHPAc4BVgHOAVgBWAHOAc0BWAHNAVsBWwHNAcwBWwHMAW0BbQHMAcsBbQHLAXABcAHLAcoBcAHKAXMBcwHKAckBcwHJAcgBcwHIAXUBdQHIAccBdQHHAXYBdgHHAcQBdgHEAXQBxgGpAXQBdAGpAacBdAGnAXIBcgGnAagBcgGoAXEBcQGoAaEBcQGhAZ8BcQGfAW8BbwGfAdcBbwHXAW4BbgHXAdgBbgHYAdkB2gFdAdkB2QFdAW4BxAHFAXQBdAHFAcYBsQHWAbgBuAHWAdsB2wHcAbgBuAHcAbsBvgG7Ad0B3QG7AdwBmgG+AZgBmAG+AZ8BnwG+Ad0BnwHdAdcB1wHdAdgB2AHdAdoB2AHaAdkB3AFGAd0B3QFGAUcBrgBFAa8ArwBFAUYBrwBGAbAAsABGAbEAsQBGAdwBsQDcAa4ArgDcAdsBrgDbAUUB1gFAAdsB2wFAAUUB3gHWAU0BTQHWAZQBTQGUAUoB1gHeAUABQAHeAbIAQAGyAP8A/wCyALQAzABhAc0AzQBhAWIBzQBiAWMBZAHfAWMBYwHfAc4AYwHOAM0A3wHPAM4ASQG2AEsBSwG2ALUASwG1ALMAsgDeAbMAswDeAUwBswBMAUsB3gFNAUwBdwG5AHgBeAG5AOABeAHgAUgBSAHgAUkBSQHgAeEBSQHhAbYAtgDhAbcAtwDhAbgAuADhAbkAuQDhAeABWgFcAeIB4gFcAccA4gHHAOMB4wHHAMUA4wHFAFkBWQHFAMQAWQHEAMIAwgBXAVkB4wFZAeIB4gFZAVoBVQFXAcAAwABXAcIAyQBeAcoAygBeAeQBygDkAcsAywDkAcwAzADkAeUBzADlAWEBYQHlAWABYAHlAV8BXwHlAV4BXgHlAeQBvQC6AOYB5gG6AFEB5gFRAecB5wFRAVIB5wFSAb8AvwBSAVQBvwBUAVUBVQHAAL8A5wG/AOYB5gG/AL0AdwFRAbkAuQBRAboAXAFeAccAxwBeAckARwHfAd0B3QHfAWQB3QFkAdoB2gFkAV0B3wFHAc8AzwBHAUQBzwBEAcgAsTmjhmUqTsajhiX+TsajhmUqlNCjhvb1lNCjhpQyay+jhpQyay+jhvb1sTmjhiX+6NIraLPi6NK4aGfe6NIkhbv26NK4aDRv6NIkhc8x6NIraOhq6NKTZghn6NIYZPVj6NL3YPth6NKAXU1h6NKfME1h6NL6CM8x6NInLfth6NIGKvVj6NKLJwhn6NLzJehq6NJmJTRv6NL6CLv26NJmJWfe6NLzJbPi6NKLJ5Pm6NIGKqbp6NInLaDr6NKfME7s6NKAXU7s6NL3YKDr6NIYZKbp6NKTZpPmFy0khc8xFy24aDRvFy0khbv2Fy24aGfeFy0raLPiFy36CM8xFy2fME1hFy2AXU1hFy33YPthFy36CLv2Fy1mJTRvFy3zJehqFy2LJwhnFy2fME7sFy0nLaDrFy0GKqbpFy2TZpPmFy0YZKbpFy33YKDrFy2AXU7sFy2LJ5PmFy3zJbPiFy1mJWfeFy0GKvVjFy0nLfthFy0YZPVjFy2TZghnFy0raOhqRcckhf//ujgkhf//Rcf6CP//ujj6CP//ujgkhYsoRcckhYsoujj6CIsoRcf6CIsoTsZ7ByX+sTl7ByX+lNB7B5QylNB7B4WflNB7B/b1ay97B/b1ay97B4Wfay97B5QysTl7B2UqTsZ7B2Uq1Tl7B5imN0V7B6WsalF7B5axQV57B1u1kGt7B+W3KHl7By2514Z7By25b5R7B+W3vqF7B1u1la57B5axyLp7B6WsKsZ7B5imkyV7B/6WJR17B42NQhZ7B1mDBhF7B4p4hg17B0xt0At7B8th6wt7BzZW1w17B7pKihF7B4Y/+BZ7B8c0Ch57B6cqpCZ7B1AhozB7B+YY4Dt7B4sRLUh7B1wLWlV7B3MGMWN7B+MCe3F7B7kAAIB7BwAAhI57B7kAzpx7B+MCpap7B3MG0rd7B1wLH8R7B4sRXM97B+YYW9l7B1Ah9eF7B6cqB+l7B8c0de57B4Y/KPJ7B7pKFPR7BzZWL/R7B8thefJ7B0xt+e57B4p4vel7B1mD2uJ7B42NbNp7B/6WhQwAAEhRJPQAAPdWowsAAKtcJPQAAF9ihQwAAA5oYfIAALJtJw8AAEVz4u4AAMN4fhMAACV+tekAAGaDexkAAIKI7uIAAHSNBiEAADaSp9oAAMSWASoAABmbANEAADKfSjQAAAqjH8YAAJ+muT8AAOupLroAAOysIkwAAJ+vW60AAAKyU1kAABK02J8AAM21G2cAADG32ZEAAD24Q3UAAPG4lYMAAEu5YfIAAKRLJw8AABFG4u4AAJNAfhMAADE7tekAAPA1exkAANQw7uIAAOIrBiEAACEnp9oAAJMiASoAAD0eANEAACQaSjQAAEwWH8YAALgSuT8AAGsPLroAAGoMIkwAALcJW60AAFQHU1kAAEUF2J8AAIoDG2cAACUC2ZEAABkBQ3UAAGUAlYMAAAsA//+fME7s//8nLaDr//8GKqbp//+LJ5Pm///zJbPi//9mJWfeAABmJWfeAADzJbPiAACLJ5PmAAAGKqbpAAAnLaDrAACfME7s//9mJTRvAABmJTRv///XJVlr//8gJ8xn//8oKdNk///FK6tii+7FK6tii+5TLephi+70LnVhi+6fME1h//+AXU7sAACAXU7si+6AXU1hi+64aGfei+5/aCrhi+7VZ9Hji+7CZkDm///CZkDm///3ZMfo//+8YrPq//8yYObrAAAyYObrAAC8YrPqAAD3ZMfoAADCZkDmdBHCZkDmdBHVZ9HjdBF/aCrhdBG4aGfei+73YPthi+4YZPVji+6TZghni+4raOhqi+64aDRvi+5sMOhfi+4SNSVdi+64OWFai+4gTZdPi+70YApGi+4+gGxoi+7HgqJmi+4mdcE9i+6picI2i+5CpvpXi+5unhExi+4nqYZXi+5ps7Msi+74q3pYi+6LyKopi+5GrrJai+5h4khSi+7m4FVXi+64r9Zdi+5m4Ktci+5FswZri+7m4AFii+5i4g5ni+6is5xui+7D5Ixri+7dshlyi+6C2FiUi+5Cy3mXi+4TsfR0i+6Krr92i+50fkdri+6vfcRui+4Mflpyi+6ZgYp/i+4Lg66Ci+7IgkXCi+5ZheaEi+6yjXS4i+4qiNqFi+4pmaivi+4Pi2aFi+4epeuni+5/sUmhi+4Nct/Ui+56eAzNi+4ibErdi+47vsubi+7n5WySi+6r6+5xi+7q5z1vi+7S73pzi+5h87iRi+6m/3SFi+5w/l6Ji+5y/MGMi+7Q+WOPi+649hSRi+7//0mBi+4m9Mxzi+5U//B8i+6X/RJ5i+72+hN2i+6090J0i+7D5MtNi+7q5xpKi+7G3fgni+6q62lHi+7S79xFi+4m9IpFi+7+/w04i+6j/9Yzi+4L854ni+5m/uMvi+5e/Hssi+609xRFi+71+kNDi+6X/URAi+5U/2Y8i+6v+dspi+6J9jIoi+4U854ni+4d854ni+4m854n//+4r9Zd//9FswZr//9CpvpX//8nqYZX///4q3pY//9GrrJa///HgqJm//8Mflpy//+vfcRu//90fkdr//8+gGxo//+ZgYp///8Pi2aF//8qiNqF//9ZheaE//8Lg66C//+Krr92//+is5xu///dshly//8TsfR0//9h87iR//+49hSR///Q+WOP//9y/MGM//9w/l6J//+m/3SF/////0mB//96eAzN///IgkXC//+yjXS4//8pmaiv//8epeun//9/sUmh//87vsub//9Cy3mX//+C2FiU///n5WyS//8ibErd//8Nct/U//+4OWFa//8SNSVd//9sMOhf//8L854n///G3fgn//+LyKop//9ps7Ms//9unhEx//+picI2//8mdcE9///0YApG//8gTZdP//8m854n//8d854n//8U854n///+/w04//+j/9Yz//9m/uMv//9e/Hss//+v+dsp//+J9jIo//8m9IpF//+09xRF///1+kND//+X/URA//9U/2Y8//8m9Mxz///S73pz//+r6+5x///q5z1v///D5Ixr//9i4g5n///m4AFi//9m4Ktc///m4FVX//9h4khS///D5MtN///q5xpK//+q62lH///S79xF//9U//B8//+X/RJ5///2+hN2//+090J0dBGAXU1hdBGfME1hdBG4aDRvdBEraOhqdBGTZghndBEYZPVjdBH3YPthdBETsfR0dBFCy3mXdBGKrr92dBE7vsubdBF/sUmhdBHdshlydBGC2FiUdBHD5IxrdBHq5z1vdBGis5xudBFi4g5ndBFFswZrdBHm4AFidBFm4KtcdBG4r9ZddBHm4FVXdBFGrrJadBFh4khSdBGLyKopdBHD5MtNdBHq5xpKdBHG3fgndBGq62lHdBHS79xFdBEL854ndBGj/9YzdBFm/uMvdBFe/HssdBGv+dspdBGJ9jIodBEU854ndBEd854ndBH4q3pYdBFps7MsdBEnqYZXdBFunhExdBFCpvpXdBGpicI2dBHHgqJmdBEmdcE9dBH0YApGdBE+gGxodBF0fkdrdBGvfcRudBEMflpydBGZgYp/dBELg66CdBHIgkXCdBF6eAzNdBFZheaEdBGyjXS4dBEqiNqFdBEpmaivdBEPi2aFdBEepeundBEibErddBENct/UdBEgTZdPdBG4OWFadBESNSVddBFsMOhfdBH0LnVhdBFTLephdBHFK6tidBEm854ndBH+/w04dBEm9IpFdBFU/2Y8dBGX/URAdBH1+kNDdBG09xRFdBGr6+5xdBHn5WySdBHS73pzdBFh87iRdBGm/3SFdBFw/l6JdBH//0mBdBEm9MxzdBFU//B8dBGX/RJ5dBH2+hN2dBG090J0dBFy/MGMdBHQ+WOPdBG49hSRAAB6eAzNAAALg66CAACZgYp/AAAibErdAAANct/UAADIgkXCAABZheaEAACyjXS4AAAqiNqFAAApmaivAAAPi2aFAAAepeunAAB/sUmhAACKrr92AAA7vsubAABCy3mXAACC2FiUAADdshlyAAATsfR0AADn5WySAACr6+5xAADq5z1vAADD5IxrAADS73pzAABh87iRAACm/3SFAABw/l6JAABy/MGMAADQ+WOPAAC49hSRAAD//0mBAAAm9MxzAABU//B8AACX/RJ5AAD2+hN2AAC090J0AABi4g5nAACis5xuAABFswZrAADm4AFiAABm4KtcAAC4r9ZdAADm4FVXAABGrrJaAABh4khSAACLyKopAADD5MtNAADq5xpKAADG3fgnAACq62lHAADS79xFAAAm9IpFAAD+/w04AACj/9YzAAAL854nAABm/uMvAABe/HssAAC09xRFAAD1+kNDAACX/URAAABU/2Y8AACv+dspAACJ9jIoAAAU854nAAAd854nAAAm854nAAD4q3pYAABps7MsAAAnqYZXAABunhExAABCpvpXAACpicI2AADHgqJmAAAmdcE9AAD0YApGAAAgTZdPAAB0fkdrAAA+gGxoAACvfcRuAAC4OWFaAAAMflpyAAASNSVdAABsMOhfAADXJVlrAADFK6tiAAAgJ8xnAAAoKdNkAAABAAIAAgABAAMAAgADAAQABQAGAAAAAAAGAAcAAAAHAAEACAAJAAoACgAJAAsACgALAAwADAALAA0ADAANAA4ADgAPAAwADAAPABAADAAQABEAEQASAAwADAASABMAEwASABQAEwAUABUAFQAWABMAEwAWABcAEwAXABgAEwAYABkAGQAYABoAGQAaABsAGwAcABkAGQAcAB0AGQAdAB4AHgAfABkAGQAfAAoACgAfACAACgAgACEAIQAiAAoACgAiACMACgAjAAgAJAAlACYAJgAlACcAJgAnACgAKQAqACQAJAAqACsAJAArACwALQAuACkAKQAuAC8AKQAvADAAJgAxAC0ALQAxADIALQAyADMAKAA0ACYAJgA0ADUAJgA1ADYANgA3ACYAJgA3ADEAMwA4AC0ALQA4ADkALQA5ADoAOgAuAC0AMAA7ACkAKQA7ADwAKQA8ACoALAA9ACQAJAA9AD4AJAA+AD8APwAlACQAQABBAEIAQgBBAEMARABFAEYARgBFAEcAQgBDAEgASABDAEkASgATAEsASwATABkASwAZAEwAQgBIABkAGQBIAEwACgBAABkAGQBAAEIAAQBAAAMAAwBAAAoAAQAHAEAAQAAHAEEABgAmAAcABwAmAEEAQQAmAEMAQwAmAC0ALQBNAEMAQwBNAEkATQAtAE4ATgAtACkATgApAE8ARgBQACkAKQBQAE8AJAAmAAUABQAmAAYAAABEAAUABQBEACQAJABEACkAKQBEAEYAAAACAEQARAACAEUABAADAAwADAADAAoARQACAAwADAACAAQARQAMAEcARwAMABMAEwBKAEcARwBKAFEAUQBQAEcARwBQAEYATgBSAE0ATQBSAFMATQBTAFQAVABVAE0ATQBVAFYATQBWAFcATQBXAEkASQBXAFgASQBYAEgASABYAEwATABYAFkATABZAFoAWgBbAEwATABbAFwATABcAF0AXQBLAEwATgBPAF4AXgBPAF8AXwBPAGAAYABPAGEAYQBPAGIAYgBPAGMAYwBPAGQAZABPAGUAZQBPAGYAZgBPAGcAZwBPAGgAaABPAFAAaABQAGkAaQBQAGoAagBQAGsAawBQAGwAbABQAG0AbQBQAG4AbgBQAG8AbwBQAHAAcABQAFEAcABRAHEAcQBRAHIAcgBRAHMAcwBRAHQAdABRAHUAdQBRAHYAdgBRAHcAdwBRAHgAeABRAEoAeABKAHkAeQBKAHoAegBKAHsAewBKAHwAfABKAH0AfQBKAH4AfgBKAH8AfwBKAIAAgABKAIEAgQBKAIIAggBKAEsAgwCEAIUAhQCEAIYAhQCGAIcAhwCGAIgAhwCIAIkAiQCIAIoAiQCKAIsAiwCKAIwAiwCMAI0AjQCMAI4AjQCOAI8AjwCOAJAAjwCQAJEAkQCQAJIAkQCSAJMAkwCSAJQAkwCUAJUAlQCUAJYAlQCWAJcAlwCWAJgAlwCYAJkAmQCYAJoAmQCaAJsAmwCaAJwAmwCcAJ0AnQCcAJ4AhACDAJ8AnwCDAKAAnwCgAKEAoQCgAKIAoQCiAKMAowCiAKQAowCkAKUApQCkAKYApQCmAKcApwCmAKgApwCoAKkAqQCoAKoAqQCqAKsAqwCqAKwAqwCsAK0ArQCsAK4ArQCuAK8ArwCuALAArwCwALEAsQCwALIAsQCyALMAswCyALQAswC0ALUAhwBjAIUAhQBjAGQAhQBkAIMAgwBkAGUAgwBlAKAAoABlAGYAoABmAKIAogBmAGcAogBnAKQApABnAGgApABoAKYApgBoAGkApgBpAKgAqABpAGoAqABqAKoAqgBqAGsAqgBrAKwArABrAGwArABsAK4ArgBsAG0ArgBtALAAsABtAG4AsABuALIAsgBuAG8AsgBvALQAtABvAHAAtABwALUAtQBwAHEAtQBxALMAswBxAHIAswByALEAsQByAHMAsQBzAK8ArwBzAHQArwB0AK0ArQB0AHUArQB1AKsAqwB1AHYAqwB2AKkAqQB2AHcAqQB3AKcApwB3AHgApwB4AKUApQB4AHkApQB5AKMAowB5AHoAowB6AKEAoQB6AHsAoQB7AJ8AnwB7AHwAnwB8AIQAhAB8AH0AhAB9AIYAhgB9AH4AhgB+AIgAiAB+AH8AiAB/AIoAigB/AIAAigCAAIwAjACAAI4AjgCAAIEAjgCBAJAAkACBAIIAkACCAJIAkgCCAEsAkgBLAJQAlABLAF0AlABdAFwAYwCHAGIAYgCHAIkAYgCJAGEAYQCJAIsAYQCLAGAAYACLAI0AYACNAF8AXwCNAI8AXwCPAF4AXgCPAJEAXgCRAE4ATgCRAJMATgCTAFIAUgCTAJUAUgCVAFMAUwCVAJcAUwCXAFQAVACXAJkAVACZAFUAVQCZAJsAVQCbAFYAVgCbAJ0AVgCdAFcAVwCdAJ4AVwCeAFgAWACeAJwAWACcAFkAWQCcAJoAWQCaAFoAWgCaAJgAWgCYAFsAWwCYAJYAWwCWAFwAXACWAJQAtgAfALcAtwAfAB4AtwAeALgAuAAeAB0AuAAdALkAuQAdABwAuQAcALoAugAcABsAugAbALsAuwAbABoAvAA6AL0AvQA6ADkAvQA5AL4AvgA5ADgAvgA4AL8AvwA4ADMAvwAzAMAAwAAzADIAwAAyAMEAwQAyADEAGgAYALsAuwAYAMIALgA6AMMAwwA6ALwAwgAYAMQAxAAYABcAxAAXAMUAxQAXABYAxQAWAMYAxgAWABUAxgAVAMcAxwAVAMgAyAAVABQAyAAUAMkAyQAUAMoAygAUABIAygASAMsAIAAfAMwAzAAfALYAMQA3AMEAwQA3AM0AEgARAMsAywARAM4AzwAJANAA0AAJAAgA0AAIANEA0QAIACMA0QAjANIA0gAjANMA0wAjANQA1AAjACIA1AAiANUA1QAiACEA1QAhANYA1gAhACAA1gAgAMwAzQA3ANcA1wA3ADYA1wA2ANgA2AA2ADUA2AA1ANkA2QA1ADQA2QA0ANoA2gA0ANsA2wA0ANwA3AA0ACgA3AAoAN0A3QAoACcA3QAnAN4AzgARAN8A3wARABAA3wAQAOAA4AAQAA8A4AAPAOEA4QAPAA4A4QAOAOIA4gAOAA0A4gANAOMA4wANAAsACwAJAOMA4wAJAM8AyADJAOQA5ADJAMoA5ADKAMsA5ADLAOUA5QDLAM4A5QDOAOYA5gDOAOcA5wDOAOgA6ADOAN8A6ADfAOAA4QDpAOAA4ADpAOoA4ADqAOgA6ADqAOsA6wDqAOwA7ADqAO0A7ADtAO4A7gDtAO8A7gDvAPAA8ADvAPEA8ADxAPIA8gDxAPMA8gDzAPQA9ADzAPUA9QDzAPYA9QD2APcA9wD2APgA9wD4APkA+QD4APoA+gD4APsA+gD7APwA/AD7AP0A/AD9AP4A/gD9AP8A/wD9AAAB/wAAAQEB6QDhAAIBAgHhAOIAAgHiAAMBAwHiAOMAAwHjAAQBBAHjAAUBBQHjAAYBBgHjAAcBBgEHAQgBCAEHAQkBCAEJAQoBCgEJAQsBCgELAQwBDAELAQ0BDAENAQ4BzwAPAeMA4wAPARAB4wAQAQcBDwHPABEBEQHPANAAEQHQANEA0QDSABEBDAEOAQEBAQEOARIBAQESAf8AEwEUAf4A/gAUARUB/gAVAfwAFAETARYBFgETARcBFgEXARgBGAEXARkBGQEXARoBGgEXARsBGwEXARwBGAEdARYBFgEdAR4BHgEdAR8BHgEfASABIAEhAR4BHgEhASIB9AAjAfIA8gAjASQB8gAkASUBJQEkASYBJQEmAScBKAEpAScBJwEpASoBJwEqASsBKwEqASwBKwEsAS0BLgEvASgBKAEvATABKAEwATEBMQEpASgBLQEyASsBKwEyATMBKwEzATQBNAEzATUBNQEzATYBKwElAScBNwE4AfYA9gA4AfgA7QA5Ae8A7wA5AToB7wA6AfEA8QA6ATsB8QA7AfMA8wA7ATwB8wA8AfYA9gA8ATcBPQE5AeoA6gA5Ae0ABAE+AQMBAwE+AT8BAwE/AQIBAgE/AUABAgFAAekA6QBAAUEB6QBBAeoA6gBBAT0BQgE+AQUBBQE+AQQBDAFDAQoBCgFDAUQBCgFEAQgBCAFEAUUBCAFFAQYBBgFFAUYBBgFGAQUBBQFGAUIBRwFDAQEBAQFDAQwB+AA4AfsA+wA4AUgB+wBIAf0A/QBIAUkB/QBJAQABAAFJAUoBAAFKAQEBAQFKAUcBSwFMARcBFwFMARwBHAFMAU0BHAFNARsBGwFNAU4BGwFOARoBGgFOAU8BGgFPARkBGQFPARgBGAFPAVABGAFQAVEBUQEdARgBUgFTARABEAFTAQcBBwFTAVQBBwFUAQkBCQFUAVUBCQFVAQsBCwFVAQ0BDQFVAVYBDQFWAVcBDQFXAQ4BDgFXAVgBDgFYARIBEgFYAVkBEgFZAf8A/wBZAVoB/wBaAf4A/gBaAVsB/gBbARMBEwFbAUsBEwFLARcB0gDTABEBEQHTAFwBEQFcAV0BEQFdAQ8BDwFdAVIBDwFSARAB5gBeAeUA5QBeAV8B5QBfAeQA5ABfAWAB5ABgAcgAyABgAccAYQFiASsBKwFiASUBJQFiAWMBJQFjAfIA8gBjAWQB8gBkAfAA8ABkAWUB8ABlAe4A7gBlAWYB7gBmAewA7ABmAWcB7ABnAesA6wBnAWgB6wBoAegA6ABoAWkB6ABpAecA5wBpAV4B5wBeAeYANgFqATUBNQFqAWsBNQFrATQBNAFrAWwBNAFsASsBKwFsAWEBbQFuASkBKQFuASoBKgFuAW8BKgFvASwBLAFvAXABLAFwAS0BLQFwAXEBLQFxATIBMgFxATMBMwFxAXIBMwFyAWoBagE2ATMBcwF0ASgBKAF0AS4BLgF0AXUBLgF1AS8BLwF1AXYBLwF2ATABMAF2AXcBMAF3ATEBMQF3AW0BMQFtASkBeAF5AR4BHgF5ARYBFgF5AXoBFgF6ARQBFAF6AXsBFAF7ARUBFQF7AXwBFQF8AfwA/AB8AX0B/AB9AfoA+gB9AX4B+gB+AfkA+QB+AX8B+QB/AfcA9wB/AfUA9QB/AYAB9QCAAYEB9QCBAfQA9ACBAYIB9ACCASMBIwGCAYMBIwGDASQBJAGDAYQBJAGEASYBJgGEAYUBJgGFAScBJwGFAXMBJwFzASgBUQGGAR0BHQGGAR8BHwGGAYcBHwGHASABIAGHAYgBIAGIASEBIQGIAYkBIQGJASIBIgGJAXgBIgF4AR4BSgFZAUcBRwFZAVgBRwFYAVcBSgFJAVkBWQFJAVoBWgFJAXwBWgF8AXsBSQFIAXwBfAFIAX0BfQFIATgBfQE4AX4BfgE4AX8BfwE4ATcBfwE3AYABgAE3ATwBgAE8AYEBgQE8AWMBgQFjAYIBggFjAYMBgwFjAWIBgwFiAYQBhAFiAYUBhQFiAWEBhQFhAW4BbgFhAW8BbwFhAXABcAFhAXEBcQFhAXIBcgFhAWwBcgFsAWsBPAE7AWMBYwE7AWQBZAE7AToBZAE6AWUBZQE6ATkBZQE5AWYBZgE5AT0BZgE9AWcBZwE9AWgBaAE9AUEBaAFBAUABaAFAAWkBaQFAAT8BaQE/AV4BXgE/AT4BXgE+AV8BXwE+AcIAXwHCAGABYAHCAMQAYAHEAMcAxwDEAMUAxwDFAMYAPgFCAcIAwgBCAUYBwgBGAVIBUgFGAVMBUwFGAUUBUwFFAVQBVAFFAUQBVAFEAVUBVQFEAUMBVQFDAVYBVgFDAVcBVwFDAUcBXAHTAMwAzADTANQAzADUANUA1QDWAMwAXAHMALsAuwDMALYAuwC2ALoAugC2ALkAuQC2ALgAuAC2ALcAwgBSAbsAuwBSAV0BuwBdAVwBawFqAXIBbgFtAYUBhQFtAXMBcwFtAXcBcwF3AXYBdgF1AXMBcwF1AXQBewF6AVoBWgF6AVsBWwF6AXkBWwF5AUsBSwF5AVABSwFQAU8BUAF5AVEBUQF5AXgBUQF4AYYBhgF4AYcBhwF4AYgBiAF4AYkBTwFOAUsBSwFOAU0BSwFNAUwBKwAqAIoBigEqAIsBJwAlAN4A3gAlAIwBjAElAI0BjQElAD8AjQE/AI4BjgE/AD4AjgE+AI8BjwE+AD0AjwE9AJABkAE9ACwAkAEsAIoBigEsACsAkQGSAZMBkwGSAZQBkwGUAZUBkQGWAZIBkgGWAZcBlwGWAZgBlwGYAZkBlgGaAZgBmAGaAZsBmwGaAZwBmwGcAZ0BnQGcAZ4BngGcAZ8BngGfAaABoAGfAaEBoAGhAaIBogGhAaMBogGjAaQBpAGjAaUBpQGjAaYBpQGmAacBpwGmAagBqAGmAakBqAGpAaoBqgGpAasBqwGpAawBrAGpAa0BrQGpAa4BrgGpAa8BrgGvAbABoQGxAaMBowGxAbIBsgGxAbMBsgGzAbQBtAGzAbUBtAG1AbYBtgG1AbcBtgG3AbgBuAG3AbkBuQG3AY8BuQGPAZABtwG6AY8BjwG6AY4BjgG6AbsBjgG7AY0BjQG7AbwBjQG8AYwBjAG8Ab0BjAG9Ab4BvgG/AYwBjAG/AcABjAHAAcEBvwHCAcABwAHCAcMBwwHCAcQBwwHEAcUBxQHEAcYBxQHGAccBxwHGAZUBlQHGAZMB2wDcAMgByAHcAN0AyAHdAN4AyAHeAMkByQHeAIwByQGMAcEBkAGKAbkBuQGKAcoBygGKAcsBywGKAcwBzAGKAYsBzAGLAc0BzQGLAc4BzQHOAc8BzwHQAc0BsAHRAa4BqgHSAagBqAHSAdMB0wHSAdQB0wHUAdUB1QHWAdMB0wHWAdcBmQHYAZcBlwHYAdkB2QHYAdoB2QHaAdsB2wHaAdwB2wHcAd0B3AHaAd4B3gHaAd8B3gHfAeAB4AHfAeEB4QHfAeIB4gHfAeMB3QHkAdsB2wHkAeUB2wHlAeYBvADnAcMAwwDnAegBwwDoAekBvQDBALwAvADBAM0AvADNAOoB6gHNANoA2gDNANkA2QDNANgA2ADNANcAvQC+AMEAwQC+AL8AwQC/AMAA6gHrAbwAvADrAecB5wHsAegB6AHsAe0B7QHsAe4B7QHuAe8B7wHuAfAB7wHwAfEB8QHwAfIB8QHyAfMB8QHzAfQB9AHzAfUB9AH1AfYB9wH4AfYB9gH4AfkB9gH5AfQB+gH7AfcB9wH7AfwB9wH8Af0B+wH6Af4B/gH6Af8B/gH/AQACAAL/AQECAQL/AQICAgL/AQMCAwL/AQQCAAIFAv4B/gEFAgYCBgIFAgcCBgIHAggCCAIJAgYCBgIJAgoCCwIMAv0B/QEMAvgB/QH4AfcBDAILAg0CDQILAg4CDQIOAg8CDQIPAhACEAIPAhECEAIRAhICEgIRAhMCEgITAhQCFAITAhUCFAIVAhYCFAIWAhcCFwIWAhgCFwIYAhkCGgIbAhkCGQIbAhwCGQIcAh0CHQIcAh4CHQIeAh8CIAIhAhoCGgIhAiICGgIiAiMCIwIbAhoCHwIkAh0CHQIkAiUCHQIlAiYCJgIlAicCJwIlAigCHQIXAhkCEgIUAikCKQIUAioCKQIqAisCKwIqAiwCKwIsAi0CLQIsAi4CLQIuAi8CLwIuAjACLwIwAjECMgIzAjECMQIzAjQCMQI0Ai8CMwIyAjUCNQIyAjYCNQI2AjcCNwI2AjgCNwI4AsMAwwA4AjkCwwA5AjoCOgI5AjsCOgI7AjwCPAI7Aj0C6QE3AsMAnwGcARACEAKcAQ0CLQK1ASsCKwK1AbMBKwKzASkCKQKzAbEBKQKxARICEgKxAaEBEgKhARACEAKhAZ8BtwG1AS8CLwK1AS0CNwK9ATUCNQK9AbwBNQK8ATMCMwK8AbsBMwK7ATQCNAK7AboBNAK6AS8CLwK6AbcBvgG9AekB6QG9ATcC8QHGAe8B7wHGAcQB7wHEAe0B7QHEAcIB7QHCAegB6AHCAb8B6AG/AekB6QG/Ab4BkwHGAfQB9AHGAfEBDQKcAQwCDAKcAZoBDAKaAfgB+AGaAZYB+AGWAfkB+QGWAZEB+QGRAfQB9AGRAZMB2wHmAf8B/wHmAQQCBALmAeUBBALlAQMCAwLlAeQBAwLkAQICAgLkAd0BAgLdAQECAQLdAQACAALdAdwBAALcAd4B3gEFAgACwQHAAecB5wHAAewB7AHAAcMB7AHDAe4B7gHDAcUB7gHFAfAB8AHFAfIB8gHFAccB8gHHAZUB8gGVAfMB8wGVAZQB8wGUAfUB9QGUAZIB9QGSAfYB9gGSAZcB9gGXAfcB9wGXAdkB9wHZAfoB+gHZAdsB+gHbAf8B2gDbAOoB6gHbAMgB6gHIAckB6gHJAesB6wHJAcEB6wHBAecBiwEqAM4BzgEqADwAzgE8AM8BzwE8ANAB0AE8ADsA0AE7ADsCOwI7AD0CPQI7ADAAPQIwADwCPAIwAC8APAIvADoCOgIvAC4AOgIuAMMANgLLATgCOALLAcwBOALMATkCOQLMAc0BOQLNATsCOwLNAdABqQGmAR0CHQKmARcCFwKmAaMBFwKjARQCFAKjAbIBFAKyASoCKgKyAbQBKgK0ASwCLAK0AbYBLAK2AS4CLgK2AbgBLgK4ATACMAK4AbkBMAK5ATECMQK5AcoBMQLKATICMgLKAcsBMgLLATYCKALRAScCJwLRAbABJwKwASYCJgKwAa8BJgKvAR0CHQKvAakB0gGqARsCGwKqARwCHAKqAasBHAKrAR4CHgKrAawBHgKsAR8CHwKsAa0BHwKtASQCJAKtASUCJQKtAa4BJQKuAdEB0QEoAiUC0wHXARoCGgLXASACIALXAdYBIALWASECIQLWAdUBIQLVASICIgLVAdQBIgLUASMCIwLUAdIBIwLSARsC3wHaAQYCBgLaAf4B/gHaAdgB/gHYAfsB+wHYAZkB+wGZAfwB/AGZAZgB/AGYAf0B/QGYAZsB/QGbAQsCCwKbAZ0BCwKdAQ4CDgKdAZ4BDgKeAQ8CDwKeARECEQKeAaABEQKgAaIBEQKiARMCEwKiAaQBEwKkARUCFQKkAaUBFQKlARYCFgKlAacBFgKnARgCGAKnAagBGAKoARkCGQKoAdMBGQLTARoC3gHgAQUCBQLgAQcCBwLgAeEBBwLhAQgCCALhAeIBCALiAQkCCQLiAeMBCQLjAQoCCgLjAd8BCgLfAQYCwiQAAM8xkDEAAIsowiQAALv2b84AAIsokDEAAP//PdsAAM8xPdsAALv2b84AAP//k0kj7v//kDEj7v//b84j7v//bLYj7v//bLb/////k0n/////wiQj7rv2Pdsj7rv2wiQj7lvlkTkj7lvlwiT//1vlkTn//1vlbLYj7vDwbLb///Dwk0kj7vDwk0n///DwPTsj7mvlfEkj7rrvkkEj7ujmFEAj7lvmOUkj7ofuykgj7lztMUgj7jrsgz4j7uzl5Twj7pvlbkcj7iXrhEYj7iHqdkUj7jDpR0Qj7lTo+kIj7pHnkDEj7osob84j7osog7b//7rvg7Yj7rrvxrb//4fuxrYj7ofuNbf//1ztNbcj7lztzrf//zrszrcj7jrskbj//yXrkbgj7iXre7n//yHqe7kj7iHqibr//zDpiboj7jDpuLv//1TouLsj7lToBb3//5HnBb0j7pHnbb7//+jmbb4j7ujm67///1vm678j7lvmfMH//+zlfMEj7uzlGsP//5vlGsMj7pvlwsT//2vlwsQj7mvlbsb//1vlbsYj7lvlPTv//2vl5Tz//5vlgz7//+zlFED//1vmkkH//+jm+kL//5HnR0T//1TodkX//zDphEb//yHqbkf//yXrMUj//zrsykj//1ztOUn//4fufEn//7rvPdsj7lvlwiQj7s8xPdv//1vlW3L//4cA3WT//xsCwiT//7Gdr1f//7YE90r//1II2T7//+QMeDP//14SNez//zqOS+T//0mWPdv//7Gd4/L//5mFQvj//4J8Q/z//w5z2v7//1hp/////35fr////5tV6/3//81Lt/r//zFCH/b//+E4LfD///kv9ej//5Qni+D//8ofCNf//7EYh8z//14SJsH//+QMCLX//1IIUKj//7YEIpv//xsC9yj//7EYdB///8ofChf//5QnpI3//4cAAID//wAA0g////kv4An//+E4SAX//zFCyhP//zqOUAD//5tVHA3//5mFAAD//35fJQH//1hpvAP//w5zvQf//4J8FAL//81LtBv//0mWPdsj7rGdS+Qj7kmWNewj7jqO4/Ij7pmFQvgj7oJ8Q/wj7g5z2v4j7lhp//8j7n5fr/8j7ptV6/0j7s1Lt/oj7jFCH/Yj7uE4LfAj7vkv9egj7pQni+Aj7sofCNcj7rEYh8wj7l4SJsEj7uQMCLUj7lIIUKgj7rYEIpsj7hsCpI0j7ocAAIAj7gAAW3Ij7ocA3WQj7hsCr1cj7rYE90oj7lII2T4j7uQMeDMj7l4S9ygj7rEYdB8j7sofChcj7pQn0g8j7vkv4Akj7uE4SAUj7jFCFAIj7s1LUAAj7ptVAAAj7n5fJQEj7lhpvAMj7g5zvQcj7oJ8HA0j7pmFyhMj7jqOtBsj7kmWwiQj7rGdPdsj7s8xAAABAAIAAQADAAIAAgADAAQABQAGAAMABgAHAAMAAwAHAAQACAAJAAQABwAKAAsADAANAAsADQAIAAsACwAIAAcACAAEAAcACQAOAAQADgACAAQADwAKAAYACgAHAAYAEAARABIAEQATABIACwAUAAwAFAAVAAwAFgAIABcACAANABcAEAAOABEADgAJABEAEQAJABgACAAWAAkAFgAZAAkAGgAbAAkAGQAcAAkAHAAdAAkACQAdAB4AGwAfAAkAHwAgAAkACQAgABgAHgAhAAkAIQAiAAkACQAiACMAIwAkAAkAJAAlAAkACQAlABoAJgAnAAEAJwADAAEAFQAUACgAFAApACgAKAApACoAKQArACoAKgArACwAKwAtACwALAAtAC4ALQAvAC4ALgAvADAALwAxADAAMAAxADIAMQAzADIAMgAzADQAMwA1ADQANAA1ADYANQA3ADYANgA3ADgANwA5ADgAOAA5ADoAOQA7ADoAOgA7ADwAOwA9ADwAPAA9AD4APQA/AD4APgA/AEAAPwBBAEAAQABBAEIAQQBDAEIAQgBDAEQAQwBFAEQAEwARAEYAEQAYAEYARgAYAEcAGAAgAEcARwAgAEgAIAAfAEgASAAfAEkAHwAbAEkASQAbAEoAGwAaAEoASgAaAEsAGgAlAEsASwAlAEwAJQAkAEwATAAkAE0AJAAjAE0ATQAjAE4AIwAiAE4ATgAiAE8AIgAhAE8ATwAhAFAAIQAeAFAAUAAeAFEAHgAdAFEAUQAdAFIAHQAcAFIAUgAcAFMAHAAZAFMAUwAZABcAGQAWABcAFAALAAoADwBUAAoAVABFAAoARQBDAAoAQwBBAAoACgBBAD8APwA9AAoAPQA7AAoACgA7ADkAOQA3AAoANwA1AAoACgA1ADMAMwAxAAoAMQAvAAoACgAvAC0ALQArAAoAKwApAAoACgApABQAVQAmAAAAJgABAAAARQBUAEQAVABWAEQAVwBYAFkAWABaAFkAWgBbAFkAWwBcAFkAWQBcAF0AXgBZAF8AWQBgAF8AXgBhAFkAYQBiAFkAWQBiAGMAYwBkAFkAZABlAFkAWQBlAGYAZgBnAFkAZwBoAFkAWQBoAGkAaQBqAFkAagBrAFkAWQBrAGwARgBZABMAWQASABMASgBLAGAAbABtAFkAbQBuAFkAWQBuAG8AbwBwAFkAcABxAFkAWQBxAHIAXQBzAFkAcwB0AFkAWQB0AHUAYAA4ADoAQABCAGAAQgBEAGAAYABEAFYAcgB2AFkAdgB3AFkAWQB3AFcAdQB4AFkAeAB5AFkAWQB5AHoASwBMAGAATABNAGAAYABNAE4ATgBPAGAATwBQAGAAYABQADgAewB8AH0AfAB+AH0AfgB/AH0AfwCAAH0AfQCAAIEAegCCAFkAggB8AFkAWQB8AIMAfAB7AIMARgBHAFkARwBIAFkAWQBIAGAASABJAGAAYABJAEoAOgA8AGAAPAA+AGAAYAA+AEAALgAwAFIAMAAyAFIAUgAyADQAUABRADgAUQBSADgAOABSADYAUgA0ADYAFwANAAwADAAVABcAFQAoABcAFwAoAFMAKAAqAFMAUwAqAFIAKgAsAFIAUgAsAC4AYACEAIUAYACFAF8AhQCGAF8AXwCGAF4AhgCHAF4AXgCHAGEAhwCIAGEAYQCIAGIAiACJAGIAYgCJAGMAiQCKAGMAYwCKAGQAigCLAGQAZACLAGUAiwCMAGUAZQCMAGYAjACNAGYAZgCNAGcAjQCOAGcAZwCOAGgAjgCPAGgAaACPAGkAjwCQAGkAaQCQAGoAkACRAGoAagCRAGsAkQCSAGsAawCSAGwAkgCTAGwAbACTAG0AkwCUAG0AbQCUAG4AlACVAG4AbgCVAG8AlQCWAG8AbwCWAHAAlgCXAHAAcACXAHEAlwCYAHEAcQCYAHIAmACZAHIAcgCZAHYAmQCaAHYAdgCaAHcAmgCbAHcAdwCbAFcAmwCcAFcAVwCcAFgAnACdAFgAWACdAFoAnQCeAFoAWgCeAFsAngCfAFsAWwCfAFwAnwCgAFwAXACgAF0AoAChAF0AXQChAHMAoQCiAHMAcwCiAHQAogCjAHQAdACjAHUAowCkAHUAdQCkAHgApAClAHgAeAClAHkApQCmAHkAeQCmAHoApgCnAHoAegCnAIIApwCoAIIAggCoAHwAqACpAHwAfACpAH4AqQCqAH4AfgCqAH8AqgCrAH8AfwCrAIAAqwCsAIAAgACsAIEArACtAIEAgQCtAH0ArQCuAH0AfQCuAHsArgCvAHsAewCvAIMArwCwAIMAgwCwAFkAAgAOAAAADgAQAAAAVQAAALAAAAAQALAAsAAQAFkAEAASAFkAkACPALEAjwCOALEAsQCOAI0AjQCMALEAjACLALEAsQCLAIoAigCJALEAiQCIALEAsQCIAIcAhwCGALEAhgCFALEAsQCFAIQAkACxAJEAsQAnAJEAkQAnAJIAowCiAFUAogAmAFUAnAAnAJ0AJwCeAJ0AqQCoAFUAqACnAFUAVQCnAKYApgClAFUApQCkAFUAVQCkAKMAogChACYAoQCgACYAJgCgACcAoACfACcAJwCfAJ4AlgCVACcAVQCwAK8ArwCuAFUArgCtAFUAVQCtAKwAnACbACcAmwCaACcAJwCaAJkAlQCUACcAlACTACcAJwCTAJIArACrAFUAqwCqAFUAVQCqAKkAmQCYACcAmACXACcAJwCXAJYAVAAPAAYABQCxAIQAYABWAIQAVgBUAIQAhABUAAUAVAAGAAUAJwCxAAMAsQAFAAMAfQv//8id8xH//7mkBaD//5/Ftxn//zyraqH//+jHm0///3XuJ6P//x7KFLr//xTAJsb//ya8agb//3uWg/T//zliDe7//0Zb5F///2M6SOb//8NUcV7///03ZLD//4oRnVz//6012UX///A/yjn//99Dl/n//4Zpjy7//4VImlL//8M8Ua3//0DD1uT//0us0ez//92lTCT//9RNIBv//7tTJhP//ylaeAz//wlhKAf//0hoSAP//89vY9H//4C3qNv//zKygvP///ye0/j//72Xtfz//zaQE7X//zfiE7X//5nhclX//wn01rT//93e4wD//4d3AAD//1l/ogD//y2HXf///9Z4OP3//xdxyAL//+uOG////32I/////6qAULH//+vWPq///3DUILT//yfc8rL//3/ZwKz//xbS3Kn//+HPQVL//1bxnKf//z7OOaX//zzMVGf//2IDYGL//wsFjar///YLwVD//48rP1P//+ktI1b//x4wvq3//6kO4lf//18xbFr//3czJFn//4b2S13//8b422H//8L6cnH//+P+Enf//5v/7Er//2YeKUv//yIh30v//9gj07P//6bowrT//3PlkoL/////zXz///r/RrL//8XrT4j//6r/8o3///z+tKL//zkHJJ7//z0Fk2z//wkCDU3//4Amr07//xQpxmb//3P8/mv//9X9bJP///b9q5j//538n53///T626b//3kJsHf//1UADXL//wMBAZT//yoCOZn//4wDjY7//xwB7Yj//2QAbX3//wAAMoP//wUAxV3///4Gkln//zcJ01X//64LuU3//zoULEz//1kXOqL//wH5bab//8j2IrD//8fuLKr//1H0a63//6TxPUv//4wa7Er//8gdlFL//1sO3k///zgRE7UAAJnhE7UAADfi3KkAAOHPwKwAABbSPq8AAHDUULEAAOvW8rIAAH/ZILQAACfc1rQAAN3enKcAAD7O4lcAAF8xI1YAAB4w5F8AAGM6cV4AAP03nVwAAK01bFoAAHczm08AAHXutxkAADyr8xEAALmkfQsAAMidagYAAHuWyAIAAOuOogAAAC2HAAAAAFl/4wAAAId3SAMAAM9vKAcAAEhoeAwAAAlhJhMAAClaIBsAALtTTCQAANRNjy4AAIVIyjkAAN9D2UUAAPA/mlIAAMM8wrQAAHPl07MAAKboRrIAAMXrIrAAAMfua60AAKTxLKoAAFH0baYAAMj2OqIAAAH5n50AAPT6q5gAAJ38bJMAAPb98o0AAPz+T4gAAKr/koIAAP//zXwAAPr/EncAAJv/cnEAAOP+/msAANX9xmYAAHP822EAAML6S10AAMb4JFkAAIb2clUAAAn0QVIAAFbx7EoAAMgdPUsAAIwaLEwAAFkXuU0AADoU3k8AADgRlFIAAFsO01UAAK4LklkAADcJxV0AAP4GYGIAAAsFVGcAAGIDk2wAAAkCDXIAAAMBsHcAAFUAbX0AAAAAMoMAAAUA7YgAAGQAjY4AABwBAZQAACoCOZkAAIwDJJ4AAD0FtKIAADkH26YAAHkJjaoAAPYLvq0AAKkOZLAAAIoRSOYAAMNUDe4AAEZbg/QAADlil/kAAIZpOP0AABdxXf8AANZ4//8AAKqAG/8AAH2ItfwAADaQ0/gAAL2XgvMAAPye0ewAAN2l1uQAAEusqNsAADKyY9EAAIC3JsYAACa8FLoAABTAUa0AAEDDBaAAAJ/FP1MAAOktwVAAAI8rr04AABQpDU0AAIAm30sAANgjKUsAACIh7EoAAGYeaqEAAOjHJ6MAAB7KOaUAADzMAAABAAIAAQADAAIAAgADAAQAAwAFAAQABAAFAAYABwAIAAkACgALAAwACwANAAwADAANAA4ADQAPAA4ADgAPABAAEQASABMAEgAUABMACgAMABMADAAVABMAEwAVABEAAAACAAkAAgAWAAkACQAWAAcACQAXABgAFAAZABMAGQAaABMAEwAaABsAGwAcABMAHAAdABMAEwAdAB4ACAAfAAkAHwAgAAkACQAgABcAGAAhAAkAIQAiAAkACQAiACMAJAAlACYAJQAnACYAHgAoABMAKAApABMAEwApACoAKwAsAAkALAATAAkACQATAC0AEwAqAC0AIwAuAAkALgAvAAkACQAvACsAJgAwADEAJwAyACYAMgAzACYAJgAzADAAMQA0ACYANAA1ACYAJgA1ADYANQA3ADYANgA3AAUANwA4AAUABQA4AAYAOQA6ADsAPAA9ADsAPQA+ADsAOwA+AD8APgBAAD8APwBAAA8AQABBAA8ADwBBABAAJgBCACQAQgBDACQAJABDAEQAJABFAEYARwBIADsASABJADsASgBLAEwASwAkAEwATAAkAE0AJABGAE0ASgBMAE4ATABPAE4ATgBPAFAAUQBSAFMASQBUADsAVABVADsAOwBVADwARABWACQAVgBXACQAJABXAEUAUABYAE4AWABZAE4ATgBZAFoAOQA7AFMAOwBbAFMAUwBbAFEAXABdAF4AXQBTAF4AXgBTAF8AUwBSAF8AXgBgAFwAYABhAFwAXABhAGIAYQBjAGIAOgBkADsAZABlADsAOwBlAGYAOwBnAGgAWgBpAE4AaQBqAE4ATgBqAGsAagBsAGsAawBsAG0AaABuADsAbgBvADsAOwBvAEcAZgBwADsAcABxADsAOwBxAGcAJQAkAHIAJABzAHIAdAA1ADQAdAA0AHUANAAxAHUAdQAxAHYAMQAwAHYAdgAwAHcAMAAzAHcAdwAzAHgAMwAyAHgAeAAyAHkAMgAnAHkAeQAnAHoAJwAlAHoAegAlAHIAewA3AHQANwA1AHQAfABAAH0AQAA+AH0AfgAMAH8ADAAOAH8AfwAOAIAADgAQAIAAgAAQAIEAEABBAIEAgQBBAHwAQQBAAHwAggAFAIMABQADAIMAgwADAAEAgwABAIQAAQAAAIQAhAAAAIUAAAAJAIUAhQAJAIYACQAtAIYAhgAtAIcALQAqAIcAhwAqAIgAKgApAIgAiAApAIkAKQAoAIkAiQAoAIoAKAAeAIoAigAeAIsAHgAdAIsAiwAdAIwAHQAcAIwAjAAcAI0AHAAbAI0AjQAbAI4AGwAaAI4AjgAaAI8AGgAZAI8AjwAZAJAAGQAUAJAAkAAUAJEAFAASAJEAkQASAJIAEgARAJIAkgARAJMAEQAVAJMAkwAVAJQAFQAMAJQAlAAMAH4AcwAkAEsAcwBLAJUASwBKAJUAlQBKAJYASgBOAJYAlgBOAJcATgBrAJcAlwBrAJgAawBtAJgAmABtAJkAbQBsAJkAmQBsAJoAbABqAJoAmgBqAJsAagBpAJsAmwBpAJwAaQBaAJwAnABaAJ0AWgBZAJ0AnQBZAJ4AWQBYAJ4AngBYAJ8AWABQAJ8AnwBQAKAAUABPAKAAoABPAKEATwBMAKEAoQBMAKIATABNAKIAogBNAKMATQBGAKMAowBGAKQARgBFAKQApABFAKUARQBXAKUApQBXAKYAVwBWAKYApgBWAKcAVgBEAKcApwBEAKgARABDAKgAqABDAKkAQwBCAKkAqQBCAKoAQgAmAKoAqgAmAKsAJgA2AKsAqwA2AKwANgAFAKwArAAFAIIArQBvAG4ArQBuAK4AbgBoAK4ArgBoAK8AaABnAK8ArwBnALAAZwBxALAAsABxALEAcQBwALEAsQBwALIAcABmALIAsgBmALMAZgBlALMAswBlALQAZQBkALQAtABkALUAZAA6ALUAtQA6ALYAOgA5ALYAtgA5ALcAOQBTALcAtwBTALgAUwBdALgAuABdALkAXQBcALkAuQBcALoAXABiALoAugBiALsAYgBjALsAuwBjALwAYwBhALwAvABhAL0AYQBgAL0AvQBgAL4AYABeAL4AvgBeAL8AXgBfAL8AvwBfAMAAXwBSAMAAwABSAMEAUgBRAMEAwQBRAMIAUQBbAMIAwgBbAMMAWwA7AMMAwwA7AMQAOwA/AMQAxAA/AMUAPwAPAMUAxQAPAMYAxwANAAsAxwALAMgACwAKAMgAyAAKAMkACgATAMkAyQATAMoAEwAsAMoAygAsAMsALAArAMsAywArAMwAKwAvAMwAzAAvAM0ALwAuAM0AzQAuAM4ALgAjAM4AzgAjAM8AIwAiAM8AzwAiANAAIgAhANAA0AAhANEAIQAYANEA0QAYANIAGAAXANIA0gAXANMAFwAgANMA0wAgANQAIAAfANQA1AAfANUAHwAIANUA1QAIANYACAAHANYA1gAHANcABwAWANcA1wAWANgAFgACANgA2AACANkAfQA+AD0AfQA9ANoAPQA8ANoA2gA8ANsAPABVANsA2wBVANwAVQBUANwA3ABUAN0AVABJAN0A3QBJAN4ASQBIAN4A3gBIAN8ASABHAN8A3wBHAOAAxgAPAMcADwANAMcAgwDZAIIA2QDhAIIAxwB+AMYAfgB/AMYAzACGAMsAhgDKAMsAhgCHAMoAhwCIAMoAygCIAIkA0gDTAIYAgwCEANkAhACFANkA2QCFANgAhQCGANgA2ACGANcAhgDWANcAiQCKAMoAigCLAMoAygCLAIwAzADNAIYAzQDOAIYAhgDOAM8AzwDQAIYA0ADRAIYAhgDRANIA0wDUAIYA1ADVAIYAhgDVANYAjACNAMoAjQCOAMoAygCOAI8AegByAKsAcgBzAKsAqwBzAKoAjwCQAMoAkACRAMoAygCRAJIAdgB3AKsA2wDcAMQAdgCrAHUAxwDIAH4AyADJAH4AfgDJAJQAyQDKAJQAlADKAJMAygCSAJMA2wDEANoAuwC8AK0A4QDiAIIA4gDjAIIAggDjAKwA4wB7AKwArAB7AKsAewB0AKsAqwB0AHUAdwB4AKsAeAB5AKsAqwB5AHoAfwCAAMYAgACBAMYAxgCBAMUAgQB8AMUAxQB8AMQAfAB9AMQAxAB9ANoA3ADdAMQA3QDeAMQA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Pvb//9sppPX//4EpCPX//0IpTZ7//0sONJr//6QNWwr//4EpwQn//9sp6wn///Vn9wr//0Ipmwj//98qhAX//zpi4Qb//3hkLAn//1AqWwj//2NmHgf//7wsvAX//+wueAT//2kxVgP//ys0WwL//ys3RQT//7FfKgP//+RciQH//2A64QD//789ygD//zlTWAD//7RPFAD//xtMagH//55WNQL//9tZAAD//3hIZwD//z9BHAD//9ZEAAABAAIAAQADAAIABAAFAAYABQAHAAYABwAFAAIABQAAAAIABgAHAAMABwACAAMAAwAIAAkACgADAAsAAwAMAAsADQAOAAYACgAPAAMADwAQAAMAAwAQABEAEQASAAMAEgATAAMAAwATABQABgAVABYACQAXAAMAFwAYAAMAAwAYABkAGQAaAAMAGgAbAAMAAwAbABwAFAAdAAMAHQAeAAMAAwAeAAYAHgAfAAYABgAfAA0ADgAgAAYAIAAhAAYABgAhACIAIgAjAAYAIwAkAAYABgAkACUAJgAnAAQAJwAoAAQABAApACoAKwAsAC0ALAAuAC0ALQAuAC8AHAAwAAMAMAAxAAMAAwAxADIAMgAzAAMAMwA0AAMAAwA0ADUAJQA2AAYANgA3AAYABgA3ABUAFgA4AAYAOAA5AAYABgA5ADoAKAA7AAQAOwA8AAQABAA8ACkAKgA9AAQAPQA+AAQABAA+AD8ACAADAEAAAwABAEAAQAABAEEAQgABAEMAAQBEAEMARQBGAEIAAQBHAEgASQBKAAEASgBLAAEAOgBMAAYATABNAAYABgBNAAQATQBOAAQABABOACYAPwBPAAQATwBQAAQABABQAFEAUQBSAAQAUgBTAAQABABTAAEAUwBUAAEAAQBUAFUAVQBWAAEAVgBXAAEAAQBXAEQASwBYAAEAWABZAAEAAQBZAEEADABaAFsAXABdAF4AXQBfAF4AKwAtAEIALQBgAEIAQgBgAEUAYQBiAAEAYgBjAAEAAQBjAGQANQBlAAMAZQBmAAMAAwBmAAwAZgBnAAwADABnAFoAWwBoAAwAaABpAAwADABpAGoAagBrAAwAawBsAAwADABsAG0AbQBuAAwAbgBvAAwADABvAFwAbwBwAFwAXABwAF0AcQByAC4AcgBzAC4ALgBzAC8ARgB0AEIAdAB1AEIAQgB1AAEAdQB2AAEAAQB2AEcAZAB3AAEAdwB4AAEAAQB4AEkAXwBdAC4AXQB5AC4ALgB5AHEASAB6AAEAegB7AAEAAQB7AGEAQAB8AAgAfAB9AAgACAB9AAkAfQB+AAkACQB+ABcAfgB/ABcAFwB/ABgAfwCAABgAGACAABkAgACBABkAGQCBABoAgQCCABoAGgCCABsAggCDABsAGwCDABwAgwCEABwAHACEADAAhACFADAAMACFADEAhQCGADEAMQCGADIAhgCHADIAMgCHADMAhwCIADMAMwCIADQAiACJADQANACJADUAiQCKADUANQCKAGUAigCLAGUAZQCLAGYAiwCMAGYAZgCMAGcAjACNAGcAZwCNAFoAjQCOAFoAWgCOAFsAjgCPAFsAWwCPAGgAjwCQAGgAaACQAGkAkACRAGkAaQCRAGoAkQCSAGoAagCSAGsAkgCTAGsAawCTAGwAkwCUAGwAbACUAG0AlACVAG0AbQCVAG4AlQCWAG4AbgCWAG8AlgCXAG8AbwCXAHAAlwCYAHAAcACYAF0AmACZAF0AXQCZAHkAmQCaAHkAeQCaAHEAmgCbAHEAcQCbAHIAmwCcAHIAcgCcAHMAnACdAHMAcwCdAC8AnQCeAC8ALwCeAC0AngCfAC0ALQCfAGAAnwCgAGAAYACgAEUAoAChAEUARQChAEYAoQCiAEYARgCiAHQAogCjAHQAdACjAHUAowCkAHUAdQCkAHYApAClAHYAdgClAEcApQCmAEcARwCmAEgApgCnAEgASACnAHoApwCoAHoAegCoAHsAqACpAHsAewCpAGEAqQCqAGEAYQCqAGIAqgCrAGIAYgCrAGMAqwCsAGMAYwCsAGQArACtAGQAZACtAHcArQCuAHcAdwCuAHgArgCvAHgAeACvAEkArwCwAEkASQCwAEoAsACxAEoASgCxAEsAsQCyAEsASwCyAFgAsgCzAFgAWACzAFkAswC0AFkAWQC0AEEAtAC1AEEAQQC1AEAAtQB8AEAAXAC2AAwAtgC3AAwADAC3AAsAtwC4AAsACwC4AAoAuAC5AAoACgC5AA8AuQC6AA8ADwC6ABAAugC7ABAAEAC7ABEAuwC8ABEAEQC8ABIAvAC9ABIAEgC9ABMAvQC+ABMAEwC+ABQAvgC/ABQAFAC/AB0AvwDAAB0AHQDAAB4AwADBAB4AHgDBAB8AwQDCAB8AHwDCAA0AwgDDAA0ADQDDAA4AwwDEAA4ADgDEACAAxADFACAAIADFACEAxQDGACEAIQDGACIAxgDHACIAIgDHACMAxwDIACMAIwDIACQAyADJACQAJADJACUAyQDKACUAJQDKADYAygDLADYANgDLADcAywDMADcANwDMABUAzADNABUAFQDNABYAzQDOABYAFgDOADgAzgDPADgAOADPADkAzwDQADkAOQDQADoA0ADRADoAOgDRAEwA0QDSAEwATADSAE0A0gDTAE0ATQDTAE4A0wDUAE4ATgDUACYA1ADVACYAJgDVACcA1QDWACcAJwDWACgA1gDXACgAKADXADsA1wDYADsAOwDYADwA2ADZADwAPADZACkA2QDaACkAKQDaACoA2gDbACoAKgDbAD0A2wDcAD0APQDcAD4A3ADdAD4APgDdAD8A3QDeAD8APwDeAE8A3gDfAE8ATwDfAFAA3wDgAFAAUADgAFEA4ADhAFEAUQDhAFIA4QDiAFIAUgDiAFMA4gDjAFMAUwDjAFQA4wDkAFQAVADkAFUA5ADlAFUAVQDlAFYA5QDmAFYAVgDmAFcA5gDnAFcAVwDnAEQA5wDoAEQARADoAEMA6ADpAEMAQwDpAEIA6QDqAEIAQgDqACsA6gDrACsAKwDrACwA6wDsACwALADsAC4A7ADtAC4ALgDtAF8A7QDuAF8AXwDuAF4A7gDvAF4AXgDvAFwA7wC2AFwABQAEAAAABAABAAAA8ADxAPIA8wD0APUA9gD3APgA9AD5APUA+QD6APUA9QD6APsA+gD8APsA+wD8AP0A/AD+AP0A/QD+AP8A8gDxAPgA8QAAAfgA+AAAAfYAAQECAQMBAgEEAQMBBQEGAQcBBgEIAQcBBwEIAQIBCAEJAQIBAgEJAQQB/wD+AAcB/gAKAQcBBwEKAQsB8wD1AAwB9QD4AAwBDAH4AA0B9wAOAfgADgEPAfgA+AAPAQ0BEAERAfIAEQESAfIA8gASAfAAEwEUARUBFgEXARgBGQEaAQcBGgEbAQcBBwEbARwB8gAdARABHQEeARABEAEeAR8BHgETAR8BHwETASABEwEVASABAQEhAQIBIQEWAQIBAgEWASIBFgEYASIBCwEjAQcBIwEkAQcBBwEkASUBHAEmAQcBJgEnAQcBBwEnASgBKQEqASgBKgErASgBKAErAQcBKwEsAQcBBwEsAQUBJQEtAQcBLQEuAQcBBwEuAS8BLwEwAQcBMAExAQcBBwExARkBMgEzATQBMwE1ATQBNQE2ATQBNAE2ATcBKQEoATgBKAE5ATgBOAE5AToBFAETATQBEwE7ATQBNAE7ATIBNwE8ATQBPAE9ATQBNAE9AT4BPgE/ATQBPwFAATQBNAFAAUEBQgFDAUQBQQFFATQBRQFGATQBNAFGAUcBRgFIAUcBQgFEAUYBRAFJAUYBRgFJAUgBSgFLAToBSwFMAToBOgFMATgBTQEeAU4BHgEdAU4BTgEdAU8BHQHyAE8BTwHyAFAB8gD4AFABUAH4AFEB+AD1AFEBUQH1AFIB9QD7AFIBUgH7AFMB+wD9AFMBUwH9AFQB/QD/AFQBVAH/AFUB/wAHAVUBVQEHAVYBBwECAVYBVgECAVcBAgEiAVcBWAEYAVkBGAEXAVkBWgEWAVsBFgEhAVsBWwEhAVwBIQEBAVwBXAEBAV0BAQEDAV0BXQEDAV4BAwEEAV4BXgEEAV8BBAEJAV8BXwEJAWABCQEIAWABYAEIAWEBCAEGAWEBYQEGAWIBBgEFAWIBYgEFAWMBBQEsAWMBYwEsAWQBLAErAWQBVwEiAVgBIgEYAVgBZQHxAGYB8QDwAGYBZgHwAGcB8AASAWcBZwESAWgBEgERAWgBaAERAWkBEQEQAWkBWQEXAVoBFwEWAVoBagHzAAwBagEMAWsBDAENAWsBawENAWwBDQEPAWwBbAEPAW0BDwEOAW0BbQEOAW4BDgH3AG4BbgH3AG8B9wD2AG8BbwH2AHAB9gAAAXABcAEAAXEBAAHxAHEBcQHxAGUBKwEqAWQBKgFyAWQBcgEqASkBcgEpAXMBKQE4AXMBcwE4AXQBOAFMAXQBdAFMAXUBTAFLAXUBdQFLAXYBSwFKAXYBdgFKAXcBSgE6AXcBdwE6AXgBOgE5AXgBeAE5AXkBOQEoAXkBeQEoAXoBKAEnAXoBegEnAXsBJwEmAXsBewEmAXwBJgEcAXwBfAEcAX0BHAEbAX0BfQEbAX4BGwEaAX4BfgEaAX8BGgEZAX8BfwEZAYABGQExAYABgAExAYEBMQEwAYEBgQEwAYIBMAEvAYIBggEvAYMBLwEuAYMBgwEuAYQBLgEtAYQBhAEtAYUBLQElAYUBhQElAYYBJQEkAYYBhgEkAYcBhwGIAVUBhwFVAYYBTwFlAWYBVQFhAWIBVgFcAV0BZQFPAXEBTwFQAXEBcQFQAXABiQGKAVEBiAGLAVUBiwGMAVUBVQGMAVQBjAGNAVQBVAGNAVMBXQFeAVYBXgFfAVYBVgFfAVUBXwFgAVUBVQFgAWEBUwGNAVIBjQGOAVIBUgGOAVEBjgGPAVEBUQGPAYkBkAGRAZIBZgFnAU8BZwFoAU8BTwFoAU4BaAFpAU4BTgFpAU0BbQFuAVABbgFvAVABUAFvAXABegF7AVUBewF8AVUBVQF8AX0BfQF+AVUBfgF/AVUBVQF/AYABWAFZAVcBWQFaAVcBVwFaAVYBWgFbAVYBVgFbAVwBTQFpAZIBaQGTAZIBkgGTAZABigFqAVEBagFrAVEBUQFrAVABawFsAVABUAFsAW0BgAGBAVUBgQGCAVUBVQGCAYMBgwGEAVUBhAGFAVUBVQGFAYYBYgFjAVUBYwFkAVUBVQFkAXoBZAFyAXoBegFyAXkBlAGVAZYBkQGXAZIBlwGUAZIBkgGUAZgBlAGWAZgBlAGZAZUBmQGaAZUBlQGaAZsBcwF0AXIBdAF1AXIBcgF1AXYBdgF3AXIBdwF4AXIBcgF4AXkBmwGcAZUBnAGdAZUBlQGdAZ4BngGdAZ8BnQGgAZ8BnwGgAaEBogGhAaMBoQGkAaMBogGlAaEBpQGmAaEBoQGmAZ8BpAGhAacBoQGoAacBpwGoAakBhwEkASMBhwEjAYgBIwELAYgBiAELAYsBCwEKAYsBiwEKAYwBCgH+AIwBjAH+AI0B/gD8AI0B/ACOAY0BjgH8AI8B/AD6AI8BjwH6AIkB+gD5AIkBiQH5AIoB+QD0AIoBigH0AGoB9ADzAGoBEAEfAWkBHwGTAWkBkwEfASABkwEgAZABIAEVAZABkAEVAZEBFQEUAZEBkQEUAZcBFAE0AZcBlwE0AZQBlAE0AUcBlAFHAZkBRwFIAZkBmQFIAZoBSAFJAZoBmgFJAZsBSQFEAZsBmwFEAZwBRAFDAZwBnAFDAZ0BQwFCAZ0BnQFCAaABQgFGAaABoAFGAaEBRgFFAaEBoQFFAagBRQFBAagBqAFBAakBQQFAAakBqQFAAacBQAE/AacBpwE/AaQBPwE+AaQBpAE+AaMBPgE9AaMBowE9AaIBPQE8AaIBogE8AaUBPAE3AaUBpQE3AaYBNwE2AaYBpgE2AZ8BNgE1AZ8BnwE1AZ4BNQEzAZ4BngEzAZUBMwEyAZUBlQEyAZYBMgE7AZYBlgE7AZgBOwETAZgBmAETAZIBEwEeAZIBHgFNAZIBuKLBRMCUi5vBRMCUuKLET6CVi5vET6CVuKLGWsCUi5vGWsCUuKLlZDGSi5vlZDGSuKJNbSmOi5tNbSmOuKJRc/uIi5tRc/uIuKJzdhODi5tzdhODuKJzdux8i5tzdux8uKJRcwR3i5tRcwR3uKJNbdZxi5tNbdZxuKLlZM5ti5vlZM5tuKLGWj9ri5vGWj9ruKLET19qi5vET19quKLBRD9ri5vBRD9ruKKiOs5ti5uiOs5tuKI6MtZxi5s6MtZxuKI2LAR3i5s2LAR3uKIUKex8i5sUKex8uKIUKRODi5sUKRODuKI2LPuIi5s2LPuIuKI6MimOi5s6MimOuKKiOjGSi5uiOjGSM5CTj8q9M5CTjyOsM5AdEMq9M5CTj9xTM5AdEDVCM5CTjzVCM5BX3yOsM5BX39xTM5D0DxZCM5D0D+m95t5X3wAAjNBX37kn5t5X39xTHtBX3+gs3s5X35UxM5BX3wAACMVX38YXwMdX3/QWeMpX38YX4wNX3wgPr31X39xT9b5X37knY79X3+gsm7BX39xTo8BX35UxlcJX30s1CMVX3603wMdX3384eMpX36037MxX30s1AABX3y0Vr31X3yOsAABX39Lq4wNX3/fwM5BX3///9b5X30bYY79X3xfT5t5X3///CMVX3znolcJX39flo8BX3yLi5t5X3yOsjNBX30bYHtBX33Xd3s5X3yLim7BX3yOswMdX34DHeMpX31LI7MxX37TKo8BX32rO7MxX39fleMpX3znowMdX3wvpY79X33XdlcJX37TKCMVX31LI3s5X32rOHtBX3xfTY79X34oio8BX390dlcJX3yga7MxX3yga3s5X390dHtBX34oi5t6Hn9xT5t6HnwAAr+SHnwAAe+2Hn8YQxvKHn/NWxvKHnwyp//+Hnwyp5t6HnyOse+2Hnznvr+SHn///5t6Hn/////+Hn/NW5t4AACOsm7AAACOsm7AAANxT5t4AANxTHtD//+gsjND//7knHtD//4oi3s7//5Ux7Mz//0s1eMr//603wMf//384CMX//603lcL//0s1o8D//5UxY7///+gs9b7//7knY7///4oio8D//90dlcL//ygaCMX//8YXwMf///QWeMr//8YX7Mz//yga3s7//90dHtD//3XdjND//0bYHtD//xfT3s7//yLi7Mz//9fleMr//znowMf//wvpCMX//znolcL//9flo8D//yLiY7///3Xd9b7//0bYY7///xfTo8D//2rOlcL//7TKCMX//1LIwMf//4DHeMr//1LI7Mz//7TK3s7//2rOOhlpYNI49Q2TjwY6thbdUUIw9weTj9QxUoaoBlokm4TtF0wttxbZUUAwpYQKGF8tM5AAACo21JQAANdAtxbZUR4jtRbkURkjAADqsIgl9weTjyvOAADqsHfatRbkUebcthbdUb3PtxbZUb/PtxbZUeHcpYSTj18t1JQAACi/9Q2Tj/nFOhlpYC3Hm4TtF7PSUoaoBqXbM5AAANXJpYQKGKDSM5AAAOXpr32Tj9xTr32TjyOspYSTj6DSM5CiKP///xxAdqfzi5sAAETvi5vCHv///xxAdlgMM5CiKAAAM5AAABoWi5vCHgAAi5sAALsQxvIAAAype+0AADnvde0AAETvde0AALsQe+0AAMYQxvIAAPNW//8AAPNW//8AAAyp//+Tjx9OHPKTjx9O//+Tj+Cx///0Dx9O///0D+CxHPKTj+CxHPL0Dx9OHPL0D+Cxr+TCHv//r+TCHgAAAAABAAIAAgABAAMAAgADAAQABAADAAUABAAFAAYABgAFAAcABgAHAAgACAAHAAkACAAJAAoACgAJAAsACgALAAwADAALAA0ADAANAA4ADgANAA8ADgAPABAAEAAPABEAEAARABIAEgARABMAEgATABQAFAATABUAFAAVABYAFgAVABcAFgAXABgAGAAXABkAGAAZABoAGgAZABsAGgAbABwAHAAbAB0AHAAdAB4AHgAdAB8AHgAfACAAIAAfACEAIAAhACIAIgAhACMAIgAjACQAJAAjACUAJAAlACYAJgAlACcAJgAnACgAKAAnACkAKAApACoAKgApACsAKgArAAAAAAArAAEAAQAbAAMAAwAbABkAAwAZAAUABQAZABcABQAXAAcABwAXABUABwAVAAkACQAVABMACQATAAsACwATABEACwARAA0ADQARAA8AGwABAB0AHQABACsAHQArAB8AHwArACkAHwApACEAIQApACcAIQAnACMAIwAnACUABAAWAAIAAgAWABgAAgAYAAAAAAAYABoAAAAaACoAKgAaABwAKgAcACgAKAAcAB4AKAAeACYAJgAeACAAJgAgACQAJAAgACIAFgAEABQAFAAEAAYAFAAGABIAEgAGAAgAEgAIABAAEAAIAAoAEAAKAA4ADgAKAAwALAAtAC4ALgAtAC8ALgAvADAAMAAvADEAMgAzAC0ALQAzAC8ANAA1ADAAMAA1AC4ANgA3ADgAOAA3ADkAOAA5ADoAOwA8ADYANgA8AD0ANgA9AD4APwBAADsAOwBAADMAOwAzAEEAQQAzAEIAQgAzAEMAQgBDAEQARABDAEUARQBDAEYARgBDAEcARwBDADgARwA4AEgASAA4AEkASQA4ADoAPwBKAEAAQABKAEsASwBKAEwASwBMAE0ATQBOAEsASwBOADIAMgBOAE8AMgBPAFAAUQBSAE4ATgBSAFMATgBTAFQAVQBWAFEAUQBWAFcAUQBXAFgAWQBaAFUAVQBaAFsAVQBbAFwAQwAyAFkAWQAyAFAAWQBQAF0AWABeAFEAUQBeAF8AUQBfAGAAYABSAFEAVABhAE4ATgBhAE8AXQBiAFkAWQBiAGMAWQBjAFoAXABkAFUAVQBkAGUAVQBlAFYAQQBmADsAOwBmAGcAOwBnAGgAaAA8ADsAPgBpADYANgBpAGoANgBqAGsAawA3ADYAMwAyAEMAbABtADgAOABtADYAbQBsAG4AbgBsAG8AbwBsAHAAcABsAHEAcABxAHIAbABzAHEAcQBzAHQAdABzAHUAdQBzAHYAcgB3AHAAeAB5AHMAcwB5AFkAcwBZAFUAeQB6AFkAWQB6AEMAOABDAGwAbABDAHoAbAB6AHsAcwBsAHgAeABsAHsAfAA5AH0AfQA5ADcAfQA3AH4AfgA3AGsAfgBrAGoAfAB/ADkAOQB/ADoAOgB/AIAAOgCAAEkASQCAAIEASQCBAEgASACBAIIASACCAEcARwCCAIMARwCDAEYARgCDAIQARgCEAEUARQCEAIUARQCFAEQARACFAIYARACGAEIAQgCGAIcAQgCHAEEAQQCHAIgAQQCIAGYAZgCIAIkAZgCJAGcAZwCJAIoAZwCKAGgAaACKAIsAaACLADwAPACLAIwAPACMAD0APQCMAI0APQCNAD4APgCNAI4APgCOAGkAaQCOAI8AaQCPAGoAagCPAH4AfgCIAH0AfQCIAIcAfQCHAHwAfACHAIYAfACGAH8AfwCGAIUAfwCFAIAAgACFAIQAgACEAIEAgQCEAIMAgQCDAIIAiAB+AIkAiQB+AI8AiQCPAIoAigCPAI4AigCOAIsAiwCOAI0AiwCNAIwAkABXAJEAkQBXAFYAkQBWAJIAkgBWAGUAkgBlAGQAkACTAFcAVwCTAFgAWACTAJQAWACUAF4AXgCUAJUAXgCVAF8AXwCVAJYAXwCWAGAAYACWAJcAYACXAFIAUgCXAJgAUgCYAFMAUwCYAJkAUwCZAFQAVACZAJoAVACaAGEAYQCaAJsAYQCbAE8ATwCbAJwATwCcAFAAUACcAJ0AUACdAF0AXQCdAJ4AXQCeAGIAYgCeAJ8AYgCfAGMAYwCfAKAAYwCgAFoAWgCgAKEAWgChAFsAWwChAKIAWwCiAFwAXACiAKMAXACjAGQAZACjAJIAkgCcAJEAkQCcAJsAkQCbAJAAkACbAJoAkACaAJMAkwCaAJkAkwCZAJQAlACZAJgAlACYAJUAlQCYAJcAlQCXAJYAnACSAJ0AnQCSAKMAnQCjAJ4AngCjAKIAngCiAJ8AnwCiAKEAnwChAKAApAClAKYApgClAKcAqACpAKoAqgCpAKsAqgCrAKQApACmAKoAqQCoADQANACoAKwANACsAK0ANAAwAKkArgCqAK8ArwCqAKYArwCmAKcArwCnALAAsACnALEAsACxALIAsgCxALMAswCxALQAswC0ALUAtQC2ALMApQCkALcAtwCkAKsAqQAwAKsAqwAwADEAqwAxALcArQC4ADQANAC4ADUAsQC5ALQAtAC5ALoALgA1ALsAuwA1ALwAvAA1AL0AvQA1ALgAtAC6ALUAtQC6AL4AtQC+ALsAuwC8ALUAtQC8ALYAtgC8AL8AvwC8AL0AwAAvAEAAQAAvADMALQAsAMEAwQAsAMIAwQDCALkAsQCnALkAuQCnAKUAuQClAMEAwQClAMAAwAClALcAwAC3ADEAMQAvAMAALQDBADIAMgDBAEsAwQDAAEsASwDAAEAAuwC+AC4ALgC+ACwALAC+AMIAvwDDALYAtgDDAMQAtgDEALMAxQDGAL8AvwDGAMMAxABNALMAswBNALIAsgBNAEwATABKALIAsgBKALAATQDEAE4ATgDEAMMAxwCvAD8APwCvALAAPwCwAEoArwDHAK4ArgDHAMgArgDIAMkAyQDIAMoAyQDKAMsAyADHADsAOwDHAD8AuQDCALoAugDCAL4AqgCuAKgAqACuAMkAqADJAKwAVQBRAHMAcwBRAHYAewDMAHgAeADMAM0AeADNAM4AegDPAHsAewDPANAAewDQANEAeQC4AHoAegC4AK0AegCtAMsAywCtAKwAywCsAMkAeADOAHkAeQDOAMUAeQDFALgAuADFAL0AvQDFAL8AewDRAMwAzADRANIAzADSANMAywDPAHoAdwDUAHAAcADUANUAdwByANQA1AByANYA1ADWANcA1wDWANgA1wDYANIA0gDYANMAcgBxANYA1gBxANkA0gDRANcA1wDRANoA0wDYAMwAzADYANsA0QDQANoA2gDQAG8A2gBvANUA1QBvAHAAcQB0ANkA2QB0ANsA2wB0AM0A2wDNAMwAdQDcAHQAdADcAM4AdADOAM0AzgDcAMUAxQDcAMYA0ADPAG8AbwDPAN0AbwDdAG4AbgDdAG0AbQDdAMoAbQDKADsAOwDKAMgAOwA2AG0AzwDLAN0A3QDLAMoAdQB2ANwA3AB2AMYAxgB2AE4AxgBOAMMAdgBRAE4A1ADXANUA1QDXANoA2QDbANYA1gDbANgA";function gc(i,e){let t={[i]:new kt},n={};for(let r of e){let a=new kt,o=new kt;a.position.fromArray(r.xyz),a.rotation.set(r.rpy[0],r.rpy[1],r.rpy[2],"ZYX"),t[r.parent].add(a),a.add(o),t[r.child]=o,r.type!=="fixed"&&(n[r.name]={g:o,type:r.type,axis:r.axis})}function s(r){for(let a in n){let o=n[a],c=r[a]||0,A=o.axis;o.type==="prismatic"?o.g.position.set(A[0]*c,A[1]*c,A[2]*c):o.g.quaternion.set(A[0]*Math.sin(c/2),A[1]*Math.sin(c/2),A[2]*Math.sin(c/2),Math.cos(c/2))}}return{group:t[i],links:t,set:s}}var wc=["waist","shoulder","elbow","wrist_angle","wrist_rotate"],qf={gripper:0,left_finger:.026,right_finger:-.026},wo=33.45-19.22,mc=document.currentScript&&document.currentScript.src,$f=mc?new URL("poster.jpg",mc).href:"replay/poster.jpg",ep=`
.arm-replay{font:inherit;color:var(--ink,#1c1f22)}
.arm-replay .ar-stage{position:relative;width:100%;aspect-ratio:16/9;min-height:250px;background:var(--paper,#fcfcfb);overflow:hidden}
.arm-replay .ar-stage img,.arm-replay .ar-stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.arm-replay .ar-stage img{object-fit:cover}
.arm-replay canvas{touch-action:pan-y;cursor:grab;outline:none}
.arm-replay canvas:active{cursor:grabbing}
.arm-replay canvas:focus-visible{outline:2px solid var(--link,#1c4f8f);outline-offset:-2px}
.arm-replay .ar-msg{position:absolute;left:0;bottom:0;margin:0;padding:.5em .75em;background:var(--paper,#fcfcfb);color:var(--muted,#5f666c);font-size:.9em}
.arm-replay .ar-bar{display:flex;flex-wrap:wrap;align-items:center;gap:.4em 1em;padding:.6em 0;border-top:1px solid var(--line,#dfe2e3)}
.arm-replay button{font:inherit;color:var(--ink,#1c1f22);background:transparent;border:1px solid var(--line,#dfe2e3);border-radius:2px;padding:.2em .9em;min-width:5em;min-height:2.2em;cursor:pointer}
.arm-replay button:hover{border-color:var(--muted,#5f666c)}
.arm-replay input[type=range]{flex:1 1 10em;min-width:8em;margin:0;accent-color:var(--link,#1c4f8f);min-height:2.2em}
.arm-replay button:focus-visible,.arm-replay input:focus-visible{outline:2px solid var(--link,#1c4f8f);outline-offset:2px}
.arm-replay button:disabled,.arm-replay input:disabled{opacity:.5;cursor:default}
.arm-replay .ar-time{color:var(--muted,#5f666c);font-variant-numeric:tabular-nums}
.arm-replay .ar-move{min-width:7em}
`;function gn(i,e,t){let n=document.createElement(i);for(let s in e)s==="text"?n.textContent=e[s]:n.setAttribute(s,e[s]);return t&&t.appendChild(n),n}function Ec(){let i=atob(hc),e=new Uint8Array(i.length);for(let r=0;r<i.length;r++)e[r]=i.charCodeAt(r);let t=new DataView(e.buffer),n=new Float64Array(216),s=wc.map(()=>new Float64Array(216));for(let r=0;r<216;r++)n[r]=t.getUint16(2*r,!0)/100;for(let r=0;r<216;r++)for(let a=0;a<5;a++)s[a][r]=t.getInt16(432+2*(5*r+a),!0)/1e3;return{t:n,q:s}}function tp(i,e){let t=i.length,n=new Float64Array(t-1),s=new Float64Array(t);for(let r=0;r<t-1;r++)n[r]=(e[r+1]-e[r])/(i[r+1]-i[r]);s[0]=n[0],s[t-1]=n[t-2];for(let r=1;r<t-1;r++){if(n[r-1]*n[r]<=0){s[r]=0;continue}let a=i[r]-i[r-1],o=i[r+1]-i[r],c=2*o+a,A=o+2*a;s[r]=(c+A)/(c/n[r-1]+A/n[r])}return(r,a)=>{let o=i[r+1]-i[r],c=a*a,A=c*a;return(2*A-3*c+1)*e[r]+(A-2*c+a)*o*s[r]+(-2*A+3*c)*e[r+1]+(A-c)*o*s[r+1]}}function np(){let i=atob(pc),e=new Uint8Array(i.length);for(let n=0;n<i.length;n++)e[n]=i.charCodeAt(n);let t={};for(let n in Bo){let{off:s,nv:r,nt:a,lo:o,hi:c}=Bo[n],A=new Uint16Array(e.buffer,s,3*r),l=new Uint16Array(e.buffer,s+6*r,3*a),u=new Float32Array(9*a);for(let f=0;f<3*a;f++)for(let m=0;m<3;m++)u[3*f+m]=o[m]+A[3*l[f]+m]/65535*(c[m]-o[m]);let d=new jt;d.setAttribute("position",new Ut(u,3)),d.computeVertexNormals(),t[n]=d}return t}function xc(i){let e=mo[0][1];for(let[t,n]of mo)i+1e-6>=t&&(e=n);return e}function Zr(i){let e=Math.floor(i/60),t=i-60*e;return e+":"+(t<10?"0":"")+t.toFixed(1)}function ip(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function sp(i){document.getElementById("arm-replay-style")||gn("style",{id:"arm-replay-style",text:ep},document.head),i.classList.add("arm-replay"),i.textContent="";let e=gn("div",{class:"ar-stage"},i),t=gn("img",{src:$f,alt:"The RX-200 model in the first Disco point pose",decoding:"sync"},e),n=gn("div",{class:"ar-bar"},i),s=gn("button",{type:"button",disabled:""},n);s.textContent="Play";let r=gn("input",{type:"range",min:0,step:.1,value:0,disabled:"","aria-label":"Replay time"},n),a=gn("span",{class:"ar-time"},n),o=gn("span",{class:"ar-move"},n),{t:c}=Ec();a.textContent=Zr(wo)+" / "+Zr(c[215]),o.textContent=xc(wo);let A=!1,l=new IntersectionObserver(u=>{A||!u.some(d=>d.isIntersecting)||(A=!0,l.disconnect(),setTimeout(()=>rp(i,e,t,s,r,a,o),0))},{rootMargin:"300px 0px"});l.observe(i)}function rp(i,e,t,n,s,r,a){if(!ip()){gn("p",{class:"ar-msg",text:"This 3D replay needs WebGL, which this browser has turned off."},e),n.parentNode.style.display="none";return}let{t:o,q:c}=Ec(),A=c.map(Z=>tp(o,Z)),l=o[215];function u(Z){Z=Math.min(Math.max(Z,0),l);let $=0,me=215;for(;me-$>1;){let M=$+me>>1;o[M]<=Z?$=M:me=M}let We=(Z-o[$])/(o[$+1]-o[$]),Je=Object.assign({},qf);return wc.forEach((M,g)=>{Je[M]=A[g]($,We)}),Je}let d=new Xr({antialias:!0,alpha:!0});d.setClearColor(0,0),d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.shadowMap.enabled=!0,d.shadowMap.type=er;let f=d.domElement;f.setAttribute("tabindex","0"),f.setAttribute("role","img"),f.setAttribute("aria-label","3D model of the RX-200 replaying the measured joint angles. Drag, or use the arrow keys, to turn the view.");let m=new Xi,w=new gt(30,16/9,.01,20);w.up.set(0,0,1),m.add(new ts(16777215,14275784,1.9));let p=new xi(16777215,2.4);p.position.set(1.2,-1,2.2),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-.7,right:.7,top:.7,bottom:-.7,near:.1,far:6}),p.shadow.bias=-4e-4,m.add(p);let h=new xi(16774112,.8);h.position.set(-1,1.2,1),m.add(h);let y=new xt(new kn(6,6),new qi({opacity:.12}));y.receiveShadow=!0,y.position.z=-.001,m.add(y);let _=np(),C=new Ei({color:3685699,roughness:.55,metalness:.15}),I=new Ei({color:4870230,roughness:.45,metalness:.2}),S=gc(uc,dc),D={};m.add(S.group);for(let Z of fc){let $=S.links[Z.link],me=new xt(_[Z.mesh],/gripper|finger|bar/.test(Z.mesh)?I:C);me.scale.set(Z.scale[0],Z.scale[1],Z.scale[2]),me.position.set(Z.xyz[0],Z.xyz[1],Z.xyz[2]),me.rotation.set(Z.rpy[0],Z.rpy[1],Z.rpy[2],"ZYX"),me.castShadow=me.receiveShadow=!0,$.add(me),D[Z.link]=me}function U(Z){S.set(u(Z))}let x=[],E=[1/0,1/0,1/0],T=[-1/0,-1/0,-1/0];for(let Z=0;Z<216;Z+=2){U(o[Z]),m.updateMatrixWorld(!0);for(let $ in D){let me=D[$];me.geometry.boundingBox||me.geometry.computeBoundingBox();let We=me.geometry.boundingBox;for(let Je=0;Je<8;Je++){let M=new P(Je&1?We.max.x:We.min.x,Je&2?We.max.y:We.min.y,Je&4?We.max.z:We.min.z).applyMatrix4(me.matrixWorld);x.push(M);for(let g=0;g<3;g++)E[g]=Math.min(E[g],M.getComponent(g)),T[g]=Math.max(T[g],M.getComponent(g))}}}let H={lo:E,hi:T},N=new P(1.2,-.44,.4).normalize(),z=Math.atan2(N.y,N.x),Y=Math.asin(N.z),W=z,ie=Y,O=new P((H.lo[0]+H.hi[0])/2,(H.lo[1]+H.hi[1])/2,(H.lo[2]+H.hi[2])/2),ae=1.5,he=new P;function Ee(){he.set(Math.cos(Y)*Math.cos(z),Math.cos(Y)*Math.sin(z),Math.sin(Y)),w.position.copy(O).addScaledVector(he,ae),w.lookAt(O),w.updateMatrixWorld()}function Le(Z){ae=Z,Ee();let $=new P;return x.every(me=>($.copy(me).project(w),Math.abs($.x)<=.96&&Math.abs($.y)<=.94&&$.z<1))}function je(){let Z=.3,$=10;for(let me=0;me<30;me++){let We=(Z+$)/2;Le(We)?$=We:Z=We}ae=$,Ee()}let Ze=0,ke=0;function J(){let Z=e.clientWidth,$=e.clientHeight;!Z||!$||Z===Ze&&$===ke||(Ze=Z,ke=$,d.setSize(Z,$,!1),w.aspect=Z/$,w.updateProjectionMatrix(),je(),v())}let K=wo,ue=!1,be=!0,fe=0,He=!1;function At(){U(K),s.value=K.toFixed(2),r.textContent=Zr(K)+" / "+Zr(l),a.textContent=xc(K),n.textContent=ue?"Pause":"Play"}function v(){He||(He=!0,requestAnimationFrame(et))}function et(Z){He=!1,ue&&be&&!document.hidden?(fe&&(K=Math.min(l,K+(Z-fe)/1e3)),fe=Z,K>=l&&(ue=!1),At(),ue&&v()):fe=0,d.render(m,w)}function Qe(Z){Z&&K>=l-.1&&(K=0),ue=Z,fe=0,At(),v()}n.addEventListener("click",()=>Qe(!ue)),s.max=l.toFixed(2),s.addEventListener("input",()=>{K=+s.value,fe=0,At(),v()});let ve=null;f.addEventListener("pointerdown",Z=>{Z.button===0&&(ve={x:Z.clientX,y:Z.clientY,id:Z.pointerId},f.setPointerCapture(Z.pointerId))}),f.addEventListener("pointermove",Z=>{if(!ve||Z.pointerId!==ve.id)return;let $=4/Math.max(Ze,300);z-=(Z.clientX-ve.x)*$,Z.pointerType==="mouse"&&(Y=Xa.clamp(Y+(Z.clientY-ve.y)*$,.03,1.35)),ve.x=Z.clientX,ve.y=Z.clientY,Ee(),v()});let ge=()=>{ve=null};f.addEventListener("pointerup",ge),f.addEventListener("pointercancel",ge),f.addEventListener("keydown",Z=>{if(Z.key==="ArrowLeft")z+=.12;else if(Z.key==="ArrowRight")z-=.12;else if(Z.key==="ArrowUp")Y=Math.min(1.35,Y+.12);else if(Z.key==="ArrowDown")Y=Math.max(.03,Y-.12);else if(Z.key==="Home")z=W,Y=ie;else return;Z.preventDefault(),Ee(),v()}),new IntersectionObserver(Z=>{be=Z[Z.length-1].isIntersecting,be&&v()}).observe(e),document.addEventListener("visibilitychange",()=>{fe=0,document.hidden||v()}),window.ResizeObserver?new ResizeObserver(J).observe(e):window.addEventListener("resize",J),e.appendChild(f),J(),At(),d.render(m,w),t.remove(),n.disabled=!1,s.disabled=!1}function Bc(){let i=document.getElementById("arm-replay");i&&!i.dataset.armReplay&&(i.dataset.armReplay="1",sp(i))}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Bc):Bc();})();
