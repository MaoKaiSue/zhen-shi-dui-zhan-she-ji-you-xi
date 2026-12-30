import{a,n,e,t,i}from"./main-ebqz67pp.js";var na=1;var Fs=2;var ia=4;var sa="srgb";class yn{addEventListener(s,r){if(this._listeners===void 0)this._listeners={};let o=this._listeners;if(o[s]===void 0)o[s]=[];if(o[s].indexOf(r)===-1)o[s].push(r)}hasEventListener(s,r){if(this._listeners===void 0)return!1;let o=this._listeners;return o[s]!==void 0&&o[s].indexOf(r)!==-1}removeEventListener(s,r){if(this._listeners===void 0)return;let l=this._listeners[s];if(l!==void 0){let c=l.indexOf(r);if(c!==-1)l.splice(c,1)}}dispatchEvent(s){if(this._listeners===void 0)return;let o=this._listeners[s.type];if(o!==void 0){s.target=this;let l=o.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,s);s.target=null}}}var Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ss=Math.PI/180,Us=180/Math.PI;function oi(){let s=Math.random()*4294967295|0,r=Math.random()*4294967295|0,o=Math.random()*4294967295|0,l=Math.random()*4294967295|0;return(Me[s&255]+Me[s>>8&255]+Me[s>>16&255]+Me[s>>24&255]+"-"+Me[r&255]+Me[r>>8&255]+"-"+Me[r>>16&15|64]+Me[r>>24&255]+"-"+Me[o&63|128]+Me[o>>8&255]+"-"+Me[o>>16&255]+Me[o>>24&255]+Me[l&255]+Me[l>>8&255]+Me[l>>16&255]+Me[l>>24&255]).toLowerCase()}function ge(s,r,o){return Math.max(r,Math.min(o,s))}function io(s,r){return(s%r+r)%r}function rs(s,r,o){return(1-o)*s+o*r}function ur(s){return(s&s-1)===0&&s!==0}function Ds(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Kn(s,r){switch(r.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw Error("Invalid component type.")}}function Te(s,r){switch(r.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw Error("Invalid component type.")}}class ft{constructor(s=0,r=0){ft.prototype.isVector2=!0,this.x=s,this.y=r}get width(){return this.x}set width(s){this.x=s}get height(){return this.y}set height(s){this.y=s}set(s,r){return this.x=s,this.y=r,this}setScalar(s){return this.x=s,this.y=s,this}setX(s){return this.x=s,this}setY(s){return this.y=s,this}setComponent(s,r){switch(s){case 0:this.x=r;break;case 1:this.y=r;break;default:throw Error("index is out of range: "+s)}return this}getComponent(s){switch(s){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+s)}}clone(){return new this.constructor(this.x,this.y)}copy(s){return this.x=s.x,this.y=s.y,this}add(s){return this.x+=s.x,this.y+=s.y,this}addScalar(s){return this.x+=s,this.y+=s,this}addVectors(s,r){return this.x=s.x+r.x,this.y=s.y+r.y,this}addScaledVector(s,r){return this.x+=s.x*r,this.y+=s.y*r,this}sub(s){return this.x-=s.x,this.y-=s.y,this}subScalar(s){return this.x-=s,this.y-=s,this}subVectors(s,r){return this.x=s.x-r.x,this.y=s.y-r.y,this}multiply(s){return this.x*=s.x,this.y*=s.y,this}multiplyScalar(s){return this.x*=s,this.y*=s,this}divide(s){return this.x/=s.x,this.y/=s.y,this}divideScalar(s){return this.multiplyScalar(1/s)}applyMatrix3(s){let r=this.x,o=this.y,l=s.elements;return this.x=l[0]*r+l[3]*o+l[6],this.y=l[1]*r+l[4]*o+l[7],this}min(s){return this.x=Math.min(this.x,s.x),this.y=Math.min(this.y,s.y),this}max(s){return this.x=Math.max(this.x,s.x),this.y=Math.max(this.y,s.y),this}clamp(s,r){return this.x=Math.max(s.x,Math.min(r.x,this.x)),this.y=Math.max(s.y,Math.min(r.y,this.y)),this}clampScalar(s,r){return this.x=Math.max(s,Math.min(r,this.x)),this.y=Math.max(s,Math.min(r,this.y)),this}clampLength(s,r){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(s,Math.min(r,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(s){return this.x*s.x+this.y*s.y}cross(s){return this.x*s.y-this.y*s.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(s){let r=Math.sqrt(this.lengthSq()*s.lengthSq());if(r===0)return Math.PI/2;let o=this.dot(s)/r;return Math.acos(ge(o,-1,1))}distanceTo(s){return Math.sqrt(this.distanceToSquared(s))}distanceToSquared(s){let r=this.x-s.x,o=this.y-s.y;return r*r+o*o}manhattanDistanceTo(s){return Math.abs(this.x-s.x)+Math.abs(this.y-s.y)}setLength(s){return this.normalize().multiplyScalar(s)}lerp(s,r){return this.x+=(s.x-this.x)*r,this.y+=(s.y-this.y)*r,this}lerpVectors(s,r,o){return this.x=s.x+(r.x-s.x)*o,this.y=s.y+(r.y-s.y)*o,this}equals(s){return s.x===this.x&&s.y===this.y}fromArray(s,r=0){return this.x=s[r],this.y=s[r+1],this}toArray(s=[],r=0){return s[r]=this.x,s[r+1]=this.y,s}fromBufferAttribute(s,r){return this.x=s.getX(r),this.y=s.getY(r),this}rotateAround(s,r){let o=Math.cos(r),l=Math.sin(r),c=this.x-s.x,h=this.y-s.y;return this.x=c*o-h*l+s.x,this.y=c*l+h*o+s.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(s,r,o,l,c,h,d,u,f){if(Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],s!==void 0)this.set(s,r,o,l,c,h,d,u,f)}set(s,r,o,l,c,h,d,u,f){let p=this.elements;return p[0]=s,p[1]=l,p[2]=d,p[3]=r,p[4]=c,p[5]=u,p[6]=o,p[7]=h,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(s){let r=this.elements,o=s.elements;return r[0]=o[0],r[1]=o[1],r[2]=o[2],r[3]=o[3],r[4]=o[4],r[5]=o[5],r[6]=o[6],r[7]=o[7],r[8]=o[8],this}extractBasis(s,r,o){return s.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(s){let r=s.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(s){return this.multiplyMatrices(this,s)}premultiply(s){return this.multiplyMatrices(s,this)}multiplyMatrices(s,r){let o=s.elements,l=r.elements,c=this.elements,h=o[0],d=o[3],u=o[6],f=o[1],p=o[4],m=o[7],g=o[2],_=o[5],y=o[8],S=l[0],E=l[3],x=l[6],v=l[1],A=l[4],w=l[7],I=l[2],O=l[5],L=l[8];return c[0]=h*S+d*v+u*I,c[3]=h*E+d*A+u*O,c[6]=h*x+d*w+u*L,c[1]=f*S+p*v+m*I,c[4]=f*E+p*A+m*O,c[7]=f*x+p*w+m*L,c[2]=g*S+_*v+y*I,c[5]=g*E+_*A+y*O,c[8]=g*x+_*w+y*L,this}multiplyScalar(s){let r=this.elements;return r[0]*=s,r[3]*=s,r[6]*=s,r[1]*=s,r[4]*=s,r[7]*=s,r[2]*=s,r[5]*=s,r[8]*=s,this}determinant(){let s=this.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8];return r*h*p-r*d*f-o*c*p+o*d*u+l*c*f-l*h*u}invert(){let s=this.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],m=p*h-d*f,g=d*u-p*c,_=f*c-h*u,y=r*m+o*g+l*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return s[0]=m*S,s[1]=(l*f-p*o)*S,s[2]=(d*o-l*h)*S,s[3]=g*S,s[4]=(p*r-l*u)*S,s[5]=(l*c-d*r)*S,s[6]=_*S,s[7]=(o*u-f*r)*S,s[8]=(h*r-o*c)*S,this}transpose(){let s,r=this.elements;return s=r[1],r[1]=r[3],r[3]=s,s=r[2],r[2]=r[6],r[6]=s,s=r[5],r[5]=r[7],r[7]=s,this}getNormalMatrix(s){return this.setFromMatrix4(s).invert().transpose()}transposeIntoArray(s){let r=this.elements;return s[0]=r[0],s[1]=r[3],s[2]=r[6],s[3]=r[1],s[4]=r[4],s[5]=r[7],s[6]=r[2],s[7]=r[5],s[8]=r[8],this}setUvTransform(s,r,o,l,c,h,d){let u=Math.cos(c),f=Math.sin(c);return this.set(o*u,o*f,-o*(u*h+f*d)+h+s,-l*f,l*u,-l*(-f*h+u*d)+d+r,0,0,1),this}scale(s,r){return this.premultiply(as.makeScale(s,r)),this}rotate(s){return this.premultiply(as.makeRotation(-s)),this}translate(s,r){return this.premultiply(as.makeTranslation(s,r)),this}makeTranslation(s,r){if(s.isVector2)this.set(1,0,s.x,0,1,s.y,0,0,1);else this.set(1,0,s,0,1,r,0,0,1);return this}makeRotation(s){let r=Math.cos(s),o=Math.sin(s);return this.set(r,-o,0,o,r,0,0,0,1),this}makeScale(s,r){return this.set(s,0,0,0,r,0,0,0,1),this}equals(s){let r=this.elements,o=s.elements;for(let l=0;l<9;l++)if(r[l]!==o[l])return!1;return!0}fromArray(s,r=0){for(let o=0;o<9;o++)this.elements[o]=s[o+r];return this}toArray(s=[],r=0){let o=this.elements;return s[r]=o[0],s[r+1]=o[1],s[r+2]=o[2],s[r+3]=o[3],s[r+4]=o[4],s[r+5]=o[5],s[r+6]=o[6],s[r+7]=o[7],s[r+8]=o[8],s}clone(){return new this.constructor().fromArray(this.elements)}}var as=new Gt;function ra(s){for(let r=s.length-1;r>=0;--r)if(s[r]>=65535)return!0;return!1}function Hi(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function so(){let s=Hi("canvas");return s.style.display="block",s}var dr={};function Hn(s){if(s in dr)return;dr[s]=!0,console.warn(s)}var fr=new Gt().set(0.8224621,0.177538,0,0.0331941,0.9668058,0,0.0170827,0.0723974,0.9105199),pr=new Gt().set(1.2249401,-0.2249404,0,-0.0420569,1.0420571,0,-0.0196376,-0.0786361,1.0982735),_i={["srgb-linear"]:{transfer:"linear",primaries:"rec709",toReference:(s)=>s,fromReference:(s)=>s},["srgb"]:{transfer:"srgb",primaries:"rec709",toReference:(s)=>s.convertSRGBToLinear(),fromReference:(s)=>s.convertLinearToSRGB()},["display-p3-linear"]:{transfer:"linear",primaries:"p3",toReference:(s)=>s.applyMatrix3(pr),fromReference:(s)=>s.applyMatrix3(fr)},["display-p3"]:{transfer:"srgb",primaries:"p3",toReference:(s)=>s.convertSRGBToLinear().applyMatrix3(pr),fromReference:(s)=>s.applyMatrix3(fr).convertLinearToSRGB()}},ro=new Set(["srgb-linear","display-p3-linear"]),Qt={enabled:!0,_workingColorSpace:"srgb-linear",get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!ro.has(s))throw Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;let l=_i[r].toReference,c=_i[o].fromReference;return c(l(s))},fromWorkingColorSpace:function(s,r){return this.convert(s,this._workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this._workingColorSpace)},getPrimaries:function(s){return _i[s].primaries},getTransfer:function(s){if(s==="")return"linear";return _i[s].transfer}};function kn(s){return s<0.04045?s*0.0773993808:Math.pow(s*0.9478672986+0.0521327014,2.4)}function os(s){return s<0.0031308?s*12.92:1.055*Math.pow(s,0.41666)-0.055}var En;class Os{static getDataURL(s){if(/^data:/i.test(s.src))return s.src;if(typeof HTMLCanvasElement>"u")return s.src;let r;if(s instanceof HTMLCanvasElement)r=s;else{if(En===void 0)En=Hi("canvas");En.width=s.width,En.height=s.height;let o=En.getContext("2d");if(s instanceof ImageData)o.putImageData(s,0,0);else o.drawImage(s,0,0,s.width,s.height);r=En}if(r.width>2048||r.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",s),r.toDataURL("image/jpeg",0.6);else return r.toDataURL("image/png")}static sRGBToLinear(s){if(typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap){let r=Hi("canvas");r.width=s.width,r.height=s.height;let o=r.getContext("2d");o.drawImage(s,0,0,s.width,s.height);let l=o.getImageData(0,0,s.width,s.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=kn(c[h]/255)*255;return o.putImageData(l,0,0),r}else if(s.data){let r=s.data.slice(0);for(let o=0;o<r.length;o++)if(r instanceof Uint8Array||r instanceof Uint8ClampedArray)r[o]=Math.floor(kn(r[o]/255)*255);else r[o]=kn(r[o]);return{data:r,width:s.width,height:s.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),s}}var ao=0;class Bs{constructor(s=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=oi(),this.data=s,this.dataReady=!0,this.version=0}set needsUpdate(s){if(s===!0)this.version++}toJSON(s){let r=s===void 0||typeof s==="string";if(!r&&s.images[this.uuid]!==void 0)return s.images[this.uuid];let o={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)if(l[h].isDataTexture)c.push(ls(l[h].image));else c.push(ls(l[h]))}else c=ls(l);o.url=c}if(!r)s.images[this.uuid]=o;return o}}function ls(s){if(typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap)return Os.getDataURL(s);else if(s.data)return{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var oo=0;class we extends yn{constructor(s=we.DEFAULT_IMAGE,r=we.DEFAULT_MAPPING,o=1001,l=1001,c=1006,h=1008,d=1023,u=1009,f=we.DEFAULT_ANISOTROPY,p=""){super();if(this.isTexture=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=oi(),this.name="",this.source=new Bs(s),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=o,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=f,this.format=d,this.internalFormat=null,this.type=u,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof p==="string")this.colorSpace=p;else Hn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=p===3001?"srgb":"";this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(s=null){this.source.data=s}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(s){return this.name=s.name,this.source=s.source,this.mipmaps=s.mipmaps.slice(0),this.mapping=s.mapping,this.channel=s.channel,this.wrapS=s.wrapS,this.wrapT=s.wrapT,this.magFilter=s.magFilter,this.minFilter=s.minFilter,this.anisotropy=s.anisotropy,this.format=s.format,this.internalFormat=s.internalFormat,this.type=s.type,this.offset.copy(s.offset),this.repeat.copy(s.repeat),this.center.copy(s.center),this.rotation=s.rotation,this.matrixAutoUpdate=s.matrixAutoUpdate,this.matrix.copy(s.matrix),this.generateMipmaps=s.generateMipmaps,this.premultiplyAlpha=s.premultiplyAlpha,this.flipY=s.flipY,this.unpackAlignment=s.unpackAlignment,this.colorSpace=s.colorSpace,this.userData=JSON.parse(JSON.stringify(s.userData)),this.needsUpdate=!0,this}toJSON(s){let r=s===void 0||typeof s==="string";if(!r&&s.textures[this.uuid]!==void 0)return s.textures[this.uuid];let o={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(s).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)o.userData=this.userData;if(!r)s.textures[this.uuid]=o;return o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(s){if(this.mapping!==300)return s;if(s.applyMatrix3(this.matrix),s.x<0||s.x>1)switch(this.wrapS){case 1000:s.x=s.x-Math.floor(s.x);break;case 1001:s.x=s.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(s.x)%2)===1)s.x=Math.ceil(s.x)-s.x;else s.x=s.x-Math.floor(s.x);break}if(s.y<0||s.y>1)switch(this.wrapT){case 1000:s.y=s.y-Math.floor(s.y);break;case 1001:s.y=s.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(s.y)%2)===1)s.y=Math.ceil(s.y)-s.y;else s.y=s.y-Math.floor(s.y);break}if(this.flipY)s.y=1-s.y;return s}set needsUpdate(s){if(s===!0)this.version++,this.source.needsUpdate=!0}get encoding(){return Hn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace==="srgb"?3001:3000}set encoding(s){Hn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=s===3001?"srgb":""}}we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=300;we.DEFAULT_ANISOTROPY=1;class ie{constructor(s=0,r=0,o=0,l=1){ie.prototype.isVector4=!0,this.x=s,this.y=r,this.z=o,this.w=l}get width(){return this.z}set width(s){this.z=s}get height(){return this.w}set height(s){this.w=s}set(s,r,o,l){return this.x=s,this.y=r,this.z=o,this.w=l,this}setScalar(s){return this.x=s,this.y=s,this.z=s,this.w=s,this}setX(s){return this.x=s,this}setY(s){return this.y=s,this}setZ(s){return this.z=s,this}setW(s){return this.w=s,this}setComponent(s,r){switch(s){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw Error("index is out of range: "+s)}return this}getComponent(s){switch(s){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+s)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(s){return this.x=s.x,this.y=s.y,this.z=s.z,this.w=s.w!==void 0?s.w:1,this}add(s){return this.x+=s.x,this.y+=s.y,this.z+=s.z,this.w+=s.w,this}addScalar(s){return this.x+=s,this.y+=s,this.z+=s,this.w+=s,this}addVectors(s,r){return this.x=s.x+r.x,this.y=s.y+r.y,this.z=s.z+r.z,this.w=s.w+r.w,this}addScaledVector(s,r){return this.x+=s.x*r,this.y+=s.y*r,this.z+=s.z*r,this.w+=s.w*r,this}sub(s){return this.x-=s.x,this.y-=s.y,this.z-=s.z,this.w-=s.w,this}subScalar(s){return this.x-=s,this.y-=s,this.z-=s,this.w-=s,this}subVectors(s,r){return this.x=s.x-r.x,this.y=s.y-r.y,this.z=s.z-r.z,this.w=s.w-r.w,this}multiply(s){return this.x*=s.x,this.y*=s.y,this.z*=s.z,this.w*=s.w,this}multiplyScalar(s){return this.x*=s,this.y*=s,this.z*=s,this.w*=s,this}applyMatrix4(s){let r=this.x,o=this.y,l=this.z,c=this.w,h=s.elements;return this.x=h[0]*r+h[4]*o+h[8]*l+h[12]*c,this.y=h[1]*r+h[5]*o+h[9]*l+h[13]*c,this.z=h[2]*r+h[6]*o+h[10]*l+h[14]*c,this.w=h[3]*r+h[7]*o+h[11]*l+h[15]*c,this}divideScalar(s){return this.multiplyScalar(1/s)}setAxisAngleFromQuaternion(s){this.w=2*Math.acos(s.w);let r=Math.sqrt(1-s.w*s.w);if(r<0.0001)this.x=1,this.y=0,this.z=0;else this.x=s.x/r,this.y=s.y/r,this.z=s.z/r;return this}setAxisAngleFromRotationMatrix(s){let r,o,l,c,h=0.01,d=0.1,u=s.elements,f=u[0],p=u[4],m=u[8],g=u[1],_=u[5],y=u[9],S=u[2],E=u[6],x=u[10];if(Math.abs(p-g)<0.01&&Math.abs(m-S)<0.01&&Math.abs(y-E)<0.01){if(Math.abs(p+g)<0.1&&Math.abs(m+S)<0.1&&Math.abs(y+E)<0.1&&Math.abs(f+_+x-3)<0.1)return this.set(1,0,0,0),this;r=Math.PI;let A=(f+1)/2,w=(_+1)/2,I=(x+1)/2,O=(p+g)/4,L=(m+S)/4,F=(y+E)/4;if(A>w&&A>I)if(A<0.01)o=0,l=0.707106781,c=0.707106781;else o=Math.sqrt(A),l=O/o,c=L/o;else if(w>I)if(w<0.01)o=0.707106781,l=0,c=0.707106781;else l=Math.sqrt(w),o=O/l,c=F/l;else if(I<0.01)o=0.707106781,l=0.707106781,c=0;else c=Math.sqrt(I),o=L/c,l=F/c;return this.set(o,l,c,r),this}let v=Math.sqrt((E-y)*(E-y)+(m-S)*(m-S)+(g-p)*(g-p));if(Math.abs(v)<0.001)v=1;return this.x=(E-y)/v,this.y=(m-S)/v,this.z=(g-p)/v,this.w=Math.acos((f+_+x-1)/2),this}min(s){return this.x=Math.min(this.x,s.x),this.y=Math.min(this.y,s.y),this.z=Math.min(this.z,s.z),this.w=Math.min(this.w,s.w),this}max(s){return this.x=Math.max(this.x,s.x),this.y=Math.max(this.y,s.y),this.z=Math.max(this.z,s.z),this.w=Math.max(this.w,s.w),this}clamp(s,r){return this.x=Math.max(s.x,Math.min(r.x,this.x)),this.y=Math.max(s.y,Math.min(r.y,this.y)),this.z=Math.max(s.z,Math.min(r.z,this.z)),this.w=Math.max(s.w,Math.min(r.w,this.w)),this}clampScalar(s,r){return this.x=Math.max(s,Math.min(r,this.x)),this.y=Math.max(s,Math.min(r,this.y)),this.z=Math.max(s,Math.min(r,this.z)),this.w=Math.max(s,Math.min(r,this.w)),this}clampLength(s,r){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(s,Math.min(r,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(s){return this.x*s.x+this.y*s.y+this.z*s.z+this.w*s.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(s){return this.normalize().multiplyScalar(s)}lerp(s,r){return this.x+=(s.x-this.x)*r,this.y+=(s.y-this.y)*r,this.z+=(s.z-this.z)*r,this.w+=(s.w-this.w)*r,this}lerpVectors(s,r,o){return this.x=s.x+(r.x-s.x)*o,this.y=s.y+(r.y-s.y)*o,this.z=s.z+(r.z-s.z)*o,this.w=s.w+(r.w-s.w)*o,this}equals(s){return s.x===this.x&&s.y===this.y&&s.z===this.z&&s.w===this.w}fromArray(s,r=0){return this.x=s[r],this.y=s[r+1],this.z=s[r+2],this.w=s[r+3],this}toArray(s=[],r=0){return s[r]=this.x,s[r+1]=this.y,s[r+2]=this.z,s[r+3]=this.w,s}fromBufferAttribute(s,r){return this.x=s.getX(r),this.y=s.getY(r),this.z=s.getZ(r),this.w=s.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class aa extends yn{constructor(s=1,r=1,o={}){super();this.isRenderTarget=!0,this.width=s,this.height=r,this.depth=1,this.scissor=new ie(0,0,s,r),this.scissorTest=!1,this.viewport=new ie(0,0,s,r);let l={width:s,height:r,depth:1};if(o.encoding!==void 0)Hn("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),o.colorSpace=o.encoding===3001?"srgb":"";o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},o),this.texture=new we(l,o.mapping,o.wrapS,o.wrapT,o.magFilter,o.minFilter,o.format,o.type,o.anisotropy,o.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=o.generateMipmaps,this.texture.internalFormat=o.internalFormat,this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.depthTexture=o.depthTexture,this.samples=o.samples}setSize(s,r,o=1){if(this.width!==s||this.height!==r||this.depth!==o)this.width=s,this.height=r,this.depth=o,this.texture.image.width=s,this.texture.image.height=r,this.texture.image.depth=o,this.dispose();this.viewport.set(0,0,s,r),this.scissor.set(0,0,s,r)}clone(){return new this.constructor().copy(this)}copy(s){this.width=s.width,this.height=s.height,this.depth=s.depth,this.scissor.copy(s.scissor),this.scissorTest=s.scissorTest,this.viewport.copy(s.viewport),this.texture=s.texture.clone(),this.texture.isRenderTargetTexture=!0;let r=Object.assign({},s.texture.image);if(this.texture.source=new Bs(r),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,s.depthTexture!==null)this.depthTexture=s.depthTexture.clone();return this.samples=s.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends aa{constructor(s=1,r=1,o={}){super(s,r,o);this.isWebGLRenderTarget=!0}}class zs extends we{constructor(s=null,r=1,o=1,l=1){super(null);this.isDataArrayTexture=!0,this.image={data:s,width:r,height:o,depth:l},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oa extends we{constructor(s=null,r=1,o=1,l=1){super(null);this.isData3DTexture=!0,this.image={data:s,width:r,height:o,depth:l},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mn{constructor(s=0,r=0,o=0,l=1){this.isQuaternion=!0,this._x=s,this._y=r,this._z=o,this._w=l}static slerpFlat(s,r,o,l,c,h,d){let u=o[l+0],f=o[l+1],p=o[l+2],m=o[l+3],g=c[h+0],_=c[h+1],y=c[h+2],S=c[h+3];if(d===0){s[r+0]=u,s[r+1]=f,s[r+2]=p,s[r+3]=m;return}if(d===1){s[r+0]=g,s[r+1]=_,s[r+2]=y,s[r+3]=S;return}if(m!==S||u!==g||f!==_||p!==y){let E=1-d,x=u*g+f*_+p*y+m*S,v=x>=0?1:-1,A=1-x*x;if(A>Number.EPSILON){let I=Math.sqrt(A),O=Math.atan2(I,x*v);E=Math.sin(E*O)/I,d=Math.sin(d*O)/I}let w=d*v;if(u=u*E+g*w,f=f*E+_*w,p=p*E+y*w,m=m*E+S*w,E===1-d){let I=1/Math.sqrt(u*u+f*f+p*p+m*m);u*=I,f*=I,p*=I,m*=I}}s[r]=u,s[r+1]=f,s[r+2]=p,s[r+3]=m}static multiplyQuaternionsFlat(s,r,o,l,c,h){let d=o[l],u=o[l+1],f=o[l+2],p=o[l+3],m=c[h],g=c[h+1],_=c[h+2],y=c[h+3];return s[r]=d*y+p*m+u*_-f*g,s[r+1]=u*y+p*g+f*m-d*_,s[r+2]=f*y+p*_+d*g-u*m,s[r+3]=p*y-d*m-u*g-f*_,s}get x(){return this._x}set x(s){this._x=s,this._onChangeCallback()}get y(){return this._y}set y(s){this._y=s,this._onChangeCallback()}get z(){return this._z}set z(s){this._z=s,this._onChangeCallback()}get w(){return this._w}set w(s){this._w=s,this._onChangeCallback()}set(s,r,o,l){return this._x=s,this._y=r,this._z=o,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(s){return this._x=s.x,this._y=s.y,this._z=s.z,this._w=s.w,this._onChangeCallback(),this}setFromEuler(s,r=!0){let{_x:o,_y:l,_z:c,_order:h}=s,{cos:d,sin:u}=Math,f=d(o/2),p=d(l/2),m=d(c/2),g=u(o/2),_=u(l/2),y=u(c/2);switch(h){case"XYZ":this._x=g*p*m+f*_*y,this._y=f*_*m-g*p*y,this._z=f*p*y+g*_*m,this._w=f*p*m-g*_*y;break;case"YXZ":this._x=g*p*m+f*_*y,this._y=f*_*m-g*p*y,this._z=f*p*y-g*_*m,this._w=f*p*m+g*_*y;break;case"ZXY":this._x=g*p*m-f*_*y,this._y=f*_*m+g*p*y,this._z=f*p*y+g*_*m,this._w=f*p*m-g*_*y;break;case"ZYX":this._x=g*p*m-f*_*y,this._y=f*_*m+g*p*y,this._z=f*p*y-g*_*m,this._w=f*p*m+g*_*y;break;case"YZX":this._x=g*p*m+f*_*y,this._y=f*_*m+g*p*y,this._z=f*p*y-g*_*m,this._w=f*p*m-g*_*y;break;case"XZY":this._x=g*p*m-f*_*y,this._y=f*_*m-g*p*y,this._z=f*p*y+g*_*m,this._w=f*p*m+g*_*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}if(r===!0)this._onChangeCallback();return this}setFromAxisAngle(s,r){let o=r/2,l=Math.sin(o);return this._x=s.x*l,this._y=s.y*l,this._z=s.z*l,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(s){let r=s.elements,o=r[0],l=r[4],c=r[8],h=r[1],d=r[5],u=r[9],f=r[2],p=r[6],m=r[10],g=o+d+m;if(g>0){let _=0.5/Math.sqrt(g+1);this._w=0.25/_,this._x=(p-u)*_,this._y=(c-f)*_,this._z=(h-l)*_}else if(o>d&&o>m){let _=2*Math.sqrt(1+o-d-m);this._w=(p-u)/_,this._x=0.25*_,this._y=(l+h)/_,this._z=(c+f)/_}else if(d>m){let _=2*Math.sqrt(1+d-o-m);this._w=(c-f)/_,this._x=(l+h)/_,this._y=0.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+m-o-d);this._w=(h-l)/_,this._x=(c+f)/_,this._y=(u+p)/_,this._z=0.25*_}return this._onChangeCallback(),this}setFromUnitVectors(s,r){let o=s.dot(r)+1;if(o<Number.EPSILON)if(o=0,Math.abs(s.x)>Math.abs(s.z))this._x=-s.y,this._y=s.x,this._z=0,this._w=o;else this._x=0,this._y=-s.z,this._z=s.y,this._w=o;else this._x=s.y*r.z-s.z*r.y,this._y=s.z*r.x-s.x*r.z,this._z=s.x*r.y-s.y*r.x,this._w=o;return this.normalize()}angleTo(s){return 2*Math.acos(Math.abs(ge(this.dot(s),-1,1)))}rotateTowards(s,r){let o=this.angleTo(s);if(o===0)return this;let l=Math.min(1,r/o);return this.slerp(s,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(s){return this._x*s._x+this._y*s._y+this._z*s._z+this._w*s._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let s=this.length();if(s===0)this._x=0,this._y=0,this._z=0,this._w=1;else s=1/s,this._x=this._x*s,this._y=this._y*s,this._z=this._z*s,this._w=this._w*s;return this._onChangeCallback(),this}multiply(s){return this.multiplyQuaternions(this,s)}premultiply(s){return this.multiplyQuaternions(s,this)}multiplyQuaternions(s,r){let{_x:o,_y:l,_z:c,_w:h}=s,{_x:d,_y:u,_z:f,_w:p}=r;return this._x=o*p+h*d+l*f-c*u,this._y=l*p+h*u+c*d-o*f,this._z=c*p+h*f+o*u-l*d,this._w=h*p-o*d-l*u-c*f,this._onChangeCallback(),this}slerp(s,r){if(r===0)return this;if(r===1)return this.copy(s);let o=this._x,l=this._y,c=this._z,h=this._w,d=h*s._w+o*s._x+l*s._y+c*s._z;if(d<0)this._w=-s._w,this._x=-s._x,this._y=-s._y,this._z=-s._z,d=-d;else this.copy(s);if(d>=1)return this._w=h,this._x=o,this._y=l,this._z=c,this;let u=1-d*d;if(u<=Number.EPSILON){let _=1-r;return this._w=_*h+r*this._w,this._x=_*o+r*this._x,this._y=_*l+r*this._y,this._z=_*c+r*this._z,this.normalize(),this}let f=Math.sqrt(u),p=Math.atan2(f,d),m=Math.sin((1-r)*p)/f,g=Math.sin(r*p)/f;return this._w=h*m+this._w*g,this._x=o*m+this._x*g,this._y=l*m+this._y*g,this._z=c*m+this._z*g,this._onChangeCallback(),this}slerpQuaternions(s,r,o){return this.copy(s).slerp(r,o)}random(){let s=Math.random(),r=Math.sqrt(1-s),o=Math.sqrt(s),l=2*Math.PI*Math.random(),c=2*Math.PI*Math.random();return this.set(r*Math.cos(l),o*Math.sin(c),o*Math.cos(c),r*Math.sin(l))}equals(s){return s._x===this._x&&s._y===this._y&&s._z===this._z&&s._w===this._w}fromArray(s,r=0){return this._x=s[r],this._y=s[r+1],this._z=s[r+2],this._w=s[r+3],this._onChangeCallback(),this}toArray(s=[],r=0){return s[r]=this._x,s[r+1]=this._y,s[r+2]=this._z,s[r+3]=this._w,s}fromBufferAttribute(s,r){return this._x=s.getX(r),this._y=s.getY(r),this._z=s.getZ(r),this._w=s.getW(r),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(s){return this._onChangeCallback=s,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(s=0,r=0,o=0){D.prototype.isVector3=!0,this.x=s,this.y=r,this.z=o}set(s,r,o){if(o===void 0)o=this.z;return this.x=s,this.y=r,this.z=o,this}setScalar(s){return this.x=s,this.y=s,this.z=s,this}setX(s){return this.x=s,this}setY(s){return this.y=s,this}setZ(s){return this.z=s,this}setComponent(s,r){switch(s){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw Error("index is out of range: "+s)}return this}getComponent(s){switch(s){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+s)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(s){return this.x=s.x,this.y=s.y,this.z=s.z,this}add(s){return this.x+=s.x,this.y+=s.y,this.z+=s.z,this}addScalar(s){return this.x+=s,this.y+=s,this.z+=s,this}addVectors(s,r){return this.x=s.x+r.x,this.y=s.y+r.y,this.z=s.z+r.z,this}addScaledVector(s,r){return this.x+=s.x*r,this.y+=s.y*r,this.z+=s.z*r,this}sub(s){return this.x-=s.x,this.y-=s.y,this.z-=s.z,this}subScalar(s){return this.x-=s,this.y-=s,this.z-=s,this}subVectors(s,r){return this.x=s.x-r.x,this.y=s.y-r.y,this.z=s.z-r.z,this}multiply(s){return this.x*=s.x,this.y*=s.y,this.z*=s.z,this}multiplyScalar(s){return this.x*=s,this.y*=s,this.z*=s,this}multiplyVectors(s,r){return this.x=s.x*r.x,this.y=s.y*r.y,this.z=s.z*r.z,this}applyEuler(s){return this.applyQuaternion(mr.setFromEuler(s))}applyAxisAngle(s,r){return this.applyQuaternion(mr.setFromAxisAngle(s,r))}applyMatrix3(s){let r=this.x,o=this.y,l=this.z,c=s.elements;return this.x=c[0]*r+c[3]*o+c[6]*l,this.y=c[1]*r+c[4]*o+c[7]*l,this.z=c[2]*r+c[5]*o+c[8]*l,this}applyNormalMatrix(s){return this.applyMatrix3(s).normalize()}applyMatrix4(s){let r=this.x,o=this.y,l=this.z,c=s.elements,h=1/(c[3]*r+c[7]*o+c[11]*l+c[15]);return this.x=(c[0]*r+c[4]*o+c[8]*l+c[12])*h,this.y=(c[1]*r+c[5]*o+c[9]*l+c[13])*h,this.z=(c[2]*r+c[6]*o+c[10]*l+c[14])*h,this}applyQuaternion(s){let r=this.x,o=this.y,l=this.z,{x:c,y:h,z:d,w:u}=s,f=2*(h*l-d*o),p=2*(d*r-c*l),m=2*(c*o-h*r);return this.x=r+u*f+h*m-d*p,this.y=o+u*p+d*f-c*m,this.z=l+u*m+c*p-h*f,this}project(s){return this.applyMatrix4(s.matrixWorldInverse).applyMatrix4(s.projectionMatrix)}unproject(s){return this.applyMatrix4(s.projectionMatrixInverse).applyMatrix4(s.matrixWorld)}transformDirection(s){let r=this.x,o=this.y,l=this.z,c=s.elements;return this.x=c[0]*r+c[4]*o+c[8]*l,this.y=c[1]*r+c[5]*o+c[9]*l,this.z=c[2]*r+c[6]*o+c[10]*l,this.normalize()}divide(s){return this.x/=s.x,this.y/=s.y,this.z/=s.z,this}divideScalar(s){return this.multiplyScalar(1/s)}min(s){return this.x=Math.min(this.x,s.x),this.y=Math.min(this.y,s.y),this.z=Math.min(this.z,s.z),this}max(s){return this.x=Math.max(this.x,s.x),this.y=Math.max(this.y,s.y),this.z=Math.max(this.z,s.z),this}clamp(s,r){return this.x=Math.max(s.x,Math.min(r.x,this.x)),this.y=Math.max(s.y,Math.min(r.y,this.y)),this.z=Math.max(s.z,Math.min(r.z,this.z)),this}clampScalar(s,r){return this.x=Math.max(s,Math.min(r,this.x)),this.y=Math.max(s,Math.min(r,this.y)),this.z=Math.max(s,Math.min(r,this.z)),this}clampLength(s,r){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(s,Math.min(r,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(s){return this.x*s.x+this.y*s.y+this.z*s.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(s){return this.normalize().multiplyScalar(s)}lerp(s,r){return this.x+=(s.x-this.x)*r,this.y+=(s.y-this.y)*r,this.z+=(s.z-this.z)*r,this}lerpVectors(s,r,o){return this.x=s.x+(r.x-s.x)*o,this.y=s.y+(r.y-s.y)*o,this.z=s.z+(r.z-s.z)*o,this}cross(s){return this.crossVectors(this,s)}crossVectors(s,r){let{x:o,y:l,z:c}=s,{x:h,y:d,z:u}=r;return this.x=l*u-c*d,this.y=c*h-o*u,this.z=o*d-l*h,this}projectOnVector(s){let r=s.lengthSq();if(r===0)return this.set(0,0,0);let o=s.dot(this)/r;return this.copy(s).multiplyScalar(o)}projectOnPlane(s){return cs.copy(this).projectOnVector(s),this.sub(cs)}reflect(s){return this.sub(cs.copy(s).multiplyScalar(2*this.dot(s)))}angleTo(s){let r=Math.sqrt(this.lengthSq()*s.lengthSq());if(r===0)return Math.PI/2;let o=this.dot(s)/r;return Math.acos(ge(o,-1,1))}distanceTo(s){return Math.sqrt(this.distanceToSquared(s))}distanceToSquared(s){let r=this.x-s.x,o=this.y-s.y,l=this.z-s.z;return r*r+o*o+l*l}manhattanDistanceTo(s){return Math.abs(this.x-s.x)+Math.abs(this.y-s.y)+Math.abs(this.z-s.z)}setFromSpherical(s){return this.setFromSphericalCoords(s.radius,s.phi,s.theta)}setFromSphericalCoords(s,r,o){let l=Math.sin(r)*s;return this.x=l*Math.sin(o),this.y=Math.cos(r)*s,this.z=l*Math.cos(o),this}setFromCylindrical(s){return this.setFromCylindricalCoords(s.radius,s.theta,s.y)}setFromCylindricalCoords(s,r,o){return this.x=s*Math.sin(r),this.y=o,this.z=s*Math.cos(r),this}setFromMatrixPosition(s){let r=s.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(s){let r=this.setFromMatrixColumn(s,0).length(),o=this.setFromMatrixColumn(s,1).length(),l=this.setFromMatrixColumn(s,2).length();return this.x=r,this.y=o,this.z=l,this}setFromMatrixColumn(s,r){return this.fromArray(s.elements,r*4)}setFromMatrix3Column(s,r){return this.fromArray(s.elements,r*3)}setFromEuler(s){return this.x=s._x,this.y=s._y,this.z=s._z,this}setFromColor(s){return this.x=s.r,this.y=s.g,this.z=s.b,this}equals(s){return s.x===this.x&&s.y===this.y&&s.z===this.z}fromArray(s,r=0){return this.x=s[r],this.y=s[r+1],this.z=s[r+2],this}toArray(s=[],r=0){return s[r]=this.x,s[r+1]=this.y,s[r+2]=this.z,s}fromBufferAttribute(s,r){return this.x=s.getX(r),this.y=s.getY(r),this.z=s.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let s=(Math.random()-0.5)*2,r=Math.random()*Math.PI*2,o=Math.sqrt(1-s**2);return this.x=o*Math.cos(r),this.y=o*Math.sin(r),this.z=s,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var cs=new D,mr=new Mn;class Vn{constructor(s=new D(1/0,1/0,1/0),r=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=s,this.max=r}set(s,r){return this.min.copy(s),this.max.copy(r),this}setFromArray(s){this.makeEmpty();for(let r=0,o=s.length;r<o;r+=3)this.expandByPoint(De.fromArray(s,r));return this}setFromBufferAttribute(s){this.makeEmpty();for(let r=0,o=s.count;r<o;r++)this.expandByPoint(De.fromBufferAttribute(s,r));return this}setFromPoints(s){this.makeEmpty();for(let r=0,o=s.length;r<o;r++)this.expandByPoint(s[r]);return this}setFromCenterAndSize(s,r){let o=De.copy(r).multiplyScalar(0.5);return this.min.copy(s).sub(o),this.max.copy(s).add(o),this}setFromObject(s,r=!1){return this.makeEmpty(),this.expandByObject(s,r)}clone(){return new this.constructor().copy(this)}copy(s){return this.min.copy(s.min),this.max.copy(s.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(s){return this.isEmpty()?s.set(0,0,0):s.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(s){return this.isEmpty()?s.set(0,0,0):s.subVectors(this.max,this.min)}expandByPoint(s){return this.min.min(s),this.max.max(s),this}expandByVector(s){return this.min.sub(s),this.max.add(s),this}expandByScalar(s){return this.min.addScalar(-s),this.max.addScalar(s),this}expandByObject(s,r=!1){s.updateWorldMatrix(!1,!1);let o=s.geometry;if(o!==void 0){let c=o.getAttribute("position");if(r===!0&&c!==void 0&&s.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++){if(s.isMesh===!0)s.getVertexPosition(h,De);else De.fromBufferAttribute(c,h);De.applyMatrix4(s.matrixWorld),this.expandByPoint(De)}else{if(s.boundingBox!==void 0){if(s.boundingBox===null)s.computeBoundingBox();xi.copy(s.boundingBox)}else{if(o.boundingBox===null)o.computeBoundingBox();xi.copy(o.boundingBox)}xi.applyMatrix4(s.matrixWorld),this.union(xi)}}let l=s.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],r);return this}containsPoint(s){return s.x<this.min.x||s.x>this.max.x||s.y<this.min.y||s.y>this.max.y||s.z<this.min.z||s.z>this.max.z?!1:!0}containsBox(s){return this.min.x<=s.min.x&&s.max.x<=this.max.x&&this.min.y<=s.min.y&&s.max.y<=this.max.y&&this.min.z<=s.min.z&&s.max.z<=this.max.z}getParameter(s,r){return r.set((s.x-this.min.x)/(this.max.x-this.min.x),(s.y-this.min.y)/(this.max.y-this.min.y),(s.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(s){return s.max.x<this.min.x||s.min.x>this.max.x||s.max.y<this.min.y||s.min.y>this.max.y||s.max.z<this.min.z||s.min.z>this.max.z?!1:!0}intersectsSphere(s){return this.clampPoint(s.center,De),De.distanceToSquared(s.center)<=s.radius*s.radius}intersectsPlane(s){let r,o;if(s.normal.x>0)r=s.normal.x*this.min.x,o=s.normal.x*this.max.x;else r=s.normal.x*this.max.x,o=s.normal.x*this.min.x;if(s.normal.y>0)r+=s.normal.y*this.min.y,o+=s.normal.y*this.max.y;else r+=s.normal.y*this.max.y,o+=s.normal.y*this.min.y;if(s.normal.z>0)r+=s.normal.z*this.min.z,o+=s.normal.z*this.max.z;else r+=s.normal.z*this.max.z,o+=s.normal.z*this.min.z;return r<=-s.constant&&o>=-s.constant}intersectsTriangle(s){if(this.isEmpty())return!1;this.getCenter(Qn),vi.subVectors(this.max,Qn),Tn.subVectors(s.a,Qn),wn.subVectors(s.b,Qn),An.subVectors(s.c,Qn),tn.subVectors(wn,Tn),en.subVectors(An,wn),pn.subVectors(Tn,An);let r=[0,-tn.z,tn.y,0,-en.z,en.y,0,-pn.z,pn.y,tn.z,0,-tn.x,en.z,0,-en.x,pn.z,0,-pn.x,-tn.y,tn.x,0,-en.y,en.x,0,-pn.y,pn.x,0];if(!hs(r,Tn,wn,An,vi))return!1;if(r=[1,0,0,0,1,0,0,0,1],!hs(r,Tn,wn,An,vi))return!1;return yi.crossVectors(tn,en),r=[yi.x,yi.y,yi.z],hs(r,Tn,wn,An,vi)}clampPoint(s,r){return r.copy(s).clamp(this.min,this.max)}distanceToPoint(s){return this.clampPoint(s,De).distanceTo(s)}getBoundingSphere(s){if(this.isEmpty())s.makeEmpty();else this.getCenter(s.center),s.radius=this.getSize(De).length()*0.5;return s}intersect(s){if(this.min.max(s.min),this.max.min(s.max),this.isEmpty())this.makeEmpty();return this}union(s){return this.min.min(s.min),this.max.max(s.max),this}applyMatrix4(s){if(this.isEmpty())return this;return Ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(s),Ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(s),Ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(s),Ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(s),Ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(s),Ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(s),Ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(s),Ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(s),this.setFromPoints(Ye),this}translate(s){return this.min.add(s),this.max.add(s),this}equals(s){return s.min.equals(this.min)&&s.max.equals(this.max)}}var Ye=[new D,new D,new D,new D,new D,new D,new D,new D],De=new D,xi=new Vn,Tn=new D,wn=new D,An=new D,tn=new D,en=new D,pn=new D,Qn=new D,vi=new D,yi=new D,mn=new D;function hs(s,r,o,l,c){for(let h=0,d=s.length-3;h<=d;h+=3){mn.fromArray(s,h);let u=c.x*Math.abs(mn.x)+c.y*Math.abs(mn.y)+c.z*Math.abs(mn.z),f=r.dot(mn),p=o.dot(mn),m=l.dot(mn);if(Math.max(-Math.max(f,p,m),Math.min(f,p,m))>u)return!1}return!0}var lo=new Vn,jn=new D,us=new D;class ki{constructor(s=new D,r=-1){this.isSphere=!0,this.center=s,this.radius=r}set(s,r){return this.center.copy(s),this.radius=r,this}setFromPoints(s,r){let o=this.center;if(r!==void 0)o.copy(r);else lo.setFromPoints(s).getCenter(o);let l=0;for(let c=0,h=s.length;c<h;c++)l=Math.max(l,o.distanceToSquared(s[c]));return this.radius=Math.sqrt(l),this}copy(s){return this.center.copy(s.center),this.radius=s.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(s){return s.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(s){return s.distanceTo(this.center)-this.radius}intersectsSphere(s){let r=this.radius+s.radius;return s.center.distanceToSquared(this.center)<=r*r}intersectsBox(s){return s.intersectsSphere(this)}intersectsPlane(s){return Math.abs(s.distanceToPoint(this.center))<=this.radius}clampPoint(s,r){let o=this.center.distanceToSquared(s);if(r.copy(s),o>this.radius*this.radius)r.sub(this.center).normalize(),r.multiplyScalar(this.radius).add(this.center);return r}getBoundingBox(s){if(this.isEmpty())return s.makeEmpty(),s;return s.set(this.center,this.center),s.expandByScalar(this.radius),s}applyMatrix4(s){return this.center.applyMatrix4(s),this.radius=this.radius*s.getMaxScaleOnAxis(),this}translate(s){return this.center.add(s),this}expandByPoint(s){if(this.isEmpty())return this.center.copy(s),this.radius=0,this;jn.subVectors(s,this.center);let r=jn.lengthSq();if(r>this.radius*this.radius){let o=Math.sqrt(r),l=(o-this.radius)*0.5;this.center.addScaledVector(jn,l/o),this.radius+=l}return this}union(s){if(s.isEmpty())return this;if(this.isEmpty())return this.copy(s),this;if(this.center.equals(s.center)===!0)this.radius=Math.max(this.radius,s.radius);else us.subVectors(s.center,this.center).setLength(s.radius),this.expandByPoint(jn.copy(s.center).add(us)),this.expandByPoint(jn.copy(s.center).sub(us));return this}equals(s){return s.center.equals(this.center)&&s.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Ze=new D,ds=new D,Mi=new D,nn=new D,fs=new D,Si=new D,ps=new D;class la{constructor(s=new D,r=new D(0,0,-1)){this.origin=s,this.direction=r}set(s,r){return this.origin.copy(s),this.direction.copy(r),this}copy(s){return this.origin.copy(s.origin),this.direction.copy(s.direction),this}at(s,r){return r.copy(this.origin).addScaledVector(this.direction,s)}lookAt(s){return this.direction.copy(s).sub(this.origin).normalize(),this}recast(s){return this.origin.copy(this.at(s,Ze)),this}closestPointToPoint(s,r){r.subVectors(s,this.origin);let o=r.dot(this.direction);if(o<0)return r.copy(this.origin);return r.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(s){return Math.sqrt(this.distanceSqToPoint(s))}distanceSqToPoint(s){let r=Ze.subVectors(s,this.origin).dot(this.direction);if(r<0)return this.origin.distanceToSquared(s);return Ze.copy(this.origin).addScaledVector(this.direction,r),Ze.distanceToSquared(s)}distanceSqToSegment(s,r,o,l){ds.copy(s).add(r).multiplyScalar(0.5),Mi.copy(r).sub(s).normalize(),nn.copy(this.origin).sub(ds);let c=s.distanceTo(r)*0.5,h=-this.direction.dot(Mi),d=nn.dot(this.direction),u=-nn.dot(Mi),f=nn.lengthSq(),p=Math.abs(1-h*h),m,g,_,y;if(p>0)if(m=h*u-d,g=h*d-u,y=c*p,m>=0)if(g>=-y)if(g<=y){let S=1/p;m*=S,g*=S,_=m*(m+h*g+2*d)+g*(h*m+g+2*u)+f}else g=c,m=Math.max(0,-(h*g+d)),_=-m*m+g*(g+2*u)+f;else g=-c,m=Math.max(0,-(h*g+d)),_=-m*m+g*(g+2*u)+f;else if(g<=-y)m=Math.max(0,-(-h*c+d)),g=m>0?-c:Math.min(Math.max(-c,-u),c),_=-m*m+g*(g+2*u)+f;else if(g<=y)m=0,g=Math.min(Math.max(-c,-u),c),_=g*(g+2*u)+f;else m=Math.max(0,-(h*c+d)),g=m>0?c:Math.min(Math.max(-c,-u),c),_=-m*m+g*(g+2*u)+f;else g=h>0?-c:c,m=Math.max(0,-(h*g+d)),_=-m*m+g*(g+2*u)+f;if(o)o.copy(this.origin).addScaledVector(this.direction,m);if(l)l.copy(ds).addScaledVector(Mi,g);return _}intersectSphere(s,r){Ze.subVectors(s.center,this.origin);let o=Ze.dot(this.direction),l=Ze.dot(Ze)-o*o,c=s.radius*s.radius;if(l>c)return null;let h=Math.sqrt(c-l),d=o-h,u=o+h;if(u<0)return null;if(d<0)return this.at(u,r);return this.at(d,r)}intersectsSphere(s){return this.distanceSqToPoint(s.center)<=s.radius*s.radius}distanceToPlane(s){let r=s.normal.dot(this.direction);if(r===0){if(s.distanceToPoint(this.origin)===0)return 0;return null}let o=-(this.origin.dot(s.normal)+s.constant)/r;return o>=0?o:null}intersectPlane(s,r){let o=this.distanceToPlane(s);if(o===null)return null;return this.at(o,r)}intersectsPlane(s){let r=s.distanceToPoint(this.origin);if(r===0)return!0;if(s.normal.dot(this.direction)*r<0)return!0;return!1}intersectBox(s,r){let o,l,c,h,d,u,f=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,g=this.origin;if(f>=0)o=(s.min.x-g.x)*f,l=(s.max.x-g.x)*f;else o=(s.max.x-g.x)*f,l=(s.min.x-g.x)*f;if(p>=0)c=(s.min.y-g.y)*p,h=(s.max.y-g.y)*p;else c=(s.max.y-g.y)*p,h=(s.min.y-g.y)*p;if(o>h||c>l)return null;if(c>o||isNaN(o))o=c;if(h<l||isNaN(l))l=h;if(m>=0)d=(s.min.z-g.z)*m,u=(s.max.z-g.z)*m;else d=(s.max.z-g.z)*m,u=(s.min.z-g.z)*m;if(o>u||d>l)return null;if(d>o||o!==o)o=d;if(u<l||l!==l)l=u;if(l<0)return null;return this.at(o>=0?o:l,r)}intersectsBox(s){return this.intersectBox(s,Ze)!==null}intersectTriangle(s,r,o,l,c){fs.subVectors(r,s),Si.subVectors(o,s),ps.crossVectors(fs,Si);let h=this.direction.dot(ps),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;nn.subVectors(this.origin,s);let u=d*this.direction.dot(Si.crossVectors(nn,Si));if(u<0)return null;let f=d*this.direction.dot(fs.cross(nn));if(f<0)return null;if(u+f>h)return null;let p=-d*nn.dot(ps);if(p<0)return null;return this.at(p/h,c)}applyMatrix4(s){return this.origin.applyMatrix4(s),this.direction.transformDirection(s),this}equals(s){return s.origin.equals(this.origin)&&s.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(s,r,o,l,c,h,d,u,f,p,m,g,_,y,S,E){if(le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],s!==void 0)this.set(s,r,o,l,c,h,d,u,f,p,m,g,_,y,S,E)}set(s,r,o,l,c,h,d,u,f,p,m,g,_,y,S,E){let x=this.elements;return x[0]=s,x[4]=r,x[8]=o,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=u,x[2]=f,x[6]=p,x[10]=m,x[14]=g,x[3]=_,x[7]=y,x[11]=S,x[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(s){let r=this.elements,o=s.elements;return r[0]=o[0],r[1]=o[1],r[2]=o[2],r[3]=o[3],r[4]=o[4],r[5]=o[5],r[6]=o[6],r[7]=o[7],r[8]=o[8],r[9]=o[9],r[10]=o[10],r[11]=o[11],r[12]=o[12],r[13]=o[13],r[14]=o[14],r[15]=o[15],this}copyPosition(s){let r=this.elements,o=s.elements;return r[12]=o[12],r[13]=o[13],r[14]=o[14],this}setFromMatrix3(s){let r=s.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(s,r,o){return s.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this}makeBasis(s,r,o){return this.set(s.x,r.x,o.x,0,s.y,r.y,o.y,0,s.z,r.z,o.z,0,0,0,0,1),this}extractRotation(s){let r=this.elements,o=s.elements,l=1/Rn.setFromMatrixColumn(s,0).length(),c=1/Rn.setFromMatrixColumn(s,1).length(),h=1/Rn.setFromMatrixColumn(s,2).length();return r[0]=o[0]*l,r[1]=o[1]*l,r[2]=o[2]*l,r[3]=0,r[4]=o[4]*c,r[5]=o[5]*c,r[6]=o[6]*c,r[7]=0,r[8]=o[8]*h,r[9]=o[9]*h,r[10]=o[10]*h,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(s){let r=this.elements,{x:o,y:l,z:c}=s,h=Math.cos(o),d=Math.sin(o),u=Math.cos(l),f=Math.sin(l),p=Math.cos(c),m=Math.sin(c);if(s.order==="XYZ"){let g=h*p,_=h*m,y=d*p,S=d*m;r[0]=u*p,r[4]=-u*m,r[8]=f,r[1]=_+y*f,r[5]=g-S*f,r[9]=-d*u,r[2]=S-g*f,r[6]=y+_*f,r[10]=h*u}else if(s.order==="YXZ"){let g=u*p,_=u*m,y=f*p,S=f*m;r[0]=g+S*d,r[4]=y*d-_,r[8]=h*f,r[1]=h*m,r[5]=h*p,r[9]=-d,r[2]=_*d-y,r[6]=S+g*d,r[10]=h*u}else if(s.order==="ZXY"){let g=u*p,_=u*m,y=f*p,S=f*m;r[0]=g-S*d,r[4]=-h*m,r[8]=y+_*d,r[1]=_+y*d,r[5]=h*p,r[9]=S-g*d,r[2]=-h*f,r[6]=d,r[10]=h*u}else if(s.order==="ZYX"){let g=h*p,_=h*m,y=d*p,S=d*m;r[0]=u*p,r[4]=y*f-_,r[8]=g*f+S,r[1]=u*m,r[5]=S*f+g,r[9]=_*f-y,r[2]=-f,r[6]=d*u,r[10]=h*u}else if(s.order==="YZX"){let g=h*u,_=h*f,y=d*u,S=d*f;r[0]=u*p,r[4]=S-g*m,r[8]=y*m+_,r[1]=m,r[5]=h*p,r[9]=-d*p,r[2]=-f*p,r[6]=_*m+y,r[10]=g-S*m}else if(s.order==="XZY"){let g=h*u,_=h*f,y=d*u,S=d*f;r[0]=u*p,r[4]=-m,r[8]=f*p,r[1]=g*m+S,r[5]=h*p,r[9]=_*m-y,r[2]=y*m-_,r[6]=d*p,r[10]=S*m+g}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(s){return this.compose(co,s,ho)}lookAt(s,r,o){let l=this.elements;if(Re.subVectors(s,r),Re.lengthSq()===0)Re.z=1;if(Re.normalize(),sn.crossVectors(o,Re),sn.lengthSq()===0){if(Math.abs(o.z)===1)Re.x+=0.0001;else Re.z+=0.0001;Re.normalize(),sn.crossVectors(o,Re)}return sn.normalize(),bi.crossVectors(Re,sn),l[0]=sn.x,l[4]=bi.x,l[8]=Re.x,l[1]=sn.y,l[5]=bi.y,l[9]=Re.y,l[2]=sn.z,l[6]=bi.z,l[10]=Re.z,this}multiply(s){return this.multiplyMatrices(this,s)}premultiply(s){return this.multiplyMatrices(s,this)}multiplyMatrices(s,r){let o=s.elements,l=r.elements,c=this.elements,h=o[0],d=o[4],u=o[8],f=o[12],p=o[1],m=o[5],g=o[9],_=o[13],y=o[2],S=o[6],E=o[10],x=o[14],v=o[3],A=o[7],w=o[11],I=o[15],O=l[0],L=l[4],F=l[8],K=l[12],W=l[1],b=l[5],R=l[9],Y=l[13],st=l[2],U=l[6],q=l[10],V=l[14],rt=l[3],Z=l[7],J=l[11],nt=l[15];return c[0]=h*O+d*W+u*st+f*rt,c[4]=h*L+d*b+u*U+f*Z,c[8]=h*F+d*R+u*q+f*J,c[12]=h*K+d*Y+u*V+f*nt,c[1]=p*O+m*W+g*st+_*rt,c[5]=p*L+m*b+g*U+_*Z,c[9]=p*F+m*R+g*q+_*J,c[13]=p*K+m*Y+g*V+_*nt,c[2]=y*O+S*W+E*st+x*rt,c[6]=y*L+S*b+E*U+x*Z,c[10]=y*F+S*R+E*q+x*J,c[14]=y*K+S*Y+E*V+x*nt,c[3]=v*O+A*W+w*st+I*rt,c[7]=v*L+A*b+w*U+I*Z,c[11]=v*F+A*R+w*q+I*J,c[15]=v*K+A*Y+w*V+I*nt,this}multiplyScalar(s){let r=this.elements;return r[0]*=s,r[4]*=s,r[8]*=s,r[12]*=s,r[1]*=s,r[5]*=s,r[9]*=s,r[13]*=s,r[2]*=s,r[6]*=s,r[10]*=s,r[14]*=s,r[3]*=s,r[7]*=s,r[11]*=s,r[15]*=s,this}determinant(){let s=this.elements,r=s[0],o=s[4],l=s[8],c=s[12],h=s[1],d=s[5],u=s[9],f=s[13],p=s[2],m=s[6],g=s[10],_=s[14],y=s[3],S=s[7],E=s[11],x=s[15];return y*(+c*u*m-l*f*m-c*d*g+o*f*g+l*d*_-o*u*_)+S*(+r*u*_-r*f*g+c*h*g-l*h*_+l*f*p-c*u*p)+E*(+r*f*m-r*d*_-c*h*m+o*h*_+c*d*p-o*f*p)+x*(-l*d*p-r*u*m+r*d*g+l*h*m-o*h*g+o*u*p)}transpose(){let s=this.elements,r;return r=s[1],s[1]=s[4],s[4]=r,r=s[2],s[2]=s[8],s[8]=r,r=s[6],s[6]=s[9],s[9]=r,r=s[3],s[3]=s[12],s[12]=r,r=s[7],s[7]=s[13],s[13]=r,r=s[11],s[11]=s[14],s[14]=r,this}setPosition(s,r,o){let l=this.elements;if(s.isVector3)l[12]=s.x,l[13]=s.y,l[14]=s.z;else l[12]=s,l[13]=r,l[14]=o;return this}invert(){let s=this.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],m=s[9],g=s[10],_=s[11],y=s[12],S=s[13],E=s[14],x=s[15],v=m*E*f-S*g*f+S*u*_-d*E*_-m*u*x+d*g*x,A=y*g*f-p*E*f-y*u*_+h*E*_+p*u*x-h*g*x,w=p*S*f-y*m*f+y*d*_-h*S*_-p*d*x+h*m*x,I=y*m*u-p*S*u-y*d*g+h*S*g+p*d*E-h*m*E,O=r*v+o*A+l*w+c*I;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/O;return s[0]=v*L,s[1]=(S*g*c-m*E*c-S*l*_+o*E*_+m*l*x-o*g*x)*L,s[2]=(d*E*c-S*u*c+S*l*f-o*E*f-d*l*x+o*u*x)*L,s[3]=(m*u*c-d*g*c-m*l*f+o*g*f+d*l*_-o*u*_)*L,s[4]=A*L,s[5]=(p*E*c-y*g*c+y*l*_-r*E*_-p*l*x+r*g*x)*L,s[6]=(y*u*c-h*E*c-y*l*f+r*E*f+h*l*x-r*u*x)*L,s[7]=(h*g*c-p*u*c+p*l*f-r*g*f-h*l*_+r*u*_)*L,s[8]=w*L,s[9]=(y*m*c-p*S*c-y*o*_+r*S*_+p*o*x-r*m*x)*L,s[10]=(h*S*c-y*d*c+y*o*f-r*S*f-h*o*x+r*d*x)*L,s[11]=(p*d*c-h*m*c-p*o*f+r*m*f+h*o*_-r*d*_)*L,s[12]=I*L,s[13]=(p*S*l-y*m*l+y*o*g-r*S*g-p*o*E+r*m*E)*L,s[14]=(y*d*l-h*S*l-y*o*u+r*S*u+h*o*E-r*d*E)*L,s[15]=(h*m*l-p*d*l+p*o*u-r*m*u-h*o*g+r*d*g)*L,this}scale(s){let r=this.elements,{x:o,y:l,z:c}=s;return r[0]*=o,r[4]*=l,r[8]*=c,r[1]*=o,r[5]*=l,r[9]*=c,r[2]*=o,r[6]*=l,r[10]*=c,r[3]*=o,r[7]*=l,r[11]*=c,this}getMaxScaleOnAxis(){let s=this.elements,r=s[0]*s[0]+s[1]*s[1]+s[2]*s[2],o=s[4]*s[4]+s[5]*s[5]+s[6]*s[6],l=s[8]*s[8]+s[9]*s[9]+s[10]*s[10];return Math.sqrt(Math.max(r,o,l))}makeTranslation(s,r,o){if(s.isVector3)this.set(1,0,0,s.x,0,1,0,s.y,0,0,1,s.z,0,0,0,1);else this.set(1,0,0,s,0,1,0,r,0,0,1,o,0,0,0,1);return this}makeRotationX(s){let r=Math.cos(s),o=Math.sin(s);return this.set(1,0,0,0,0,r,-o,0,0,o,r,0,0,0,0,1),this}makeRotationY(s){let r=Math.cos(s),o=Math.sin(s);return this.set(r,0,o,0,0,1,0,0,-o,0,r,0,0,0,0,1),this}makeRotationZ(s){let r=Math.cos(s),o=Math.sin(s);return this.set(r,-o,0,0,o,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(s,r){let o=Math.cos(r),l=Math.sin(r),c=1-o,{x:h,y:d,z:u}=s,f=c*h,p=c*d;return this.set(f*h+o,f*d-l*u,f*u+l*d,0,f*d+l*u,p*d+o,p*u-l*h,0,f*u-l*d,p*u+l*h,c*u*u+o,0,0,0,0,1),this}makeScale(s,r,o){return this.set(s,0,0,0,0,r,0,0,0,0,o,0,0,0,0,1),this}makeShear(s,r,o,l,c,h){return this.set(1,o,c,0,s,1,h,0,r,l,1,0,0,0,0,1),this}compose(s,r,o){let l=this.elements,{_x:c,_y:h,_z:d,_w:u}=r,f=c+c,p=h+h,m=d+d,g=c*f,_=c*p,y=c*m,S=h*p,E=h*m,x=d*m,v=u*f,A=u*p,w=u*m,{x:I,y:O,z:L}=o;return l[0]=(1-(S+x))*I,l[1]=(_+w)*I,l[2]=(y-A)*I,l[3]=0,l[4]=(_-w)*O,l[5]=(1-(g+x))*O,l[6]=(E+v)*O,l[7]=0,l[8]=(y+A)*L,l[9]=(E-v)*L,l[10]=(1-(g+S))*L,l[11]=0,l[12]=s.x,l[13]=s.y,l[14]=s.z,l[15]=1,this}decompose(s,r,o){let l=this.elements,c=Rn.set(l[0],l[1],l[2]).length(),h=Rn.set(l[4],l[5],l[6]).length(),d=Rn.set(l[8],l[9],l[10]).length();if(this.determinant()<0)c=-c;s.x=l[12],s.y=l[13],s.z=l[14],Ne.copy(this);let f=1/c,p=1/h,m=1/d;return Ne.elements[0]*=f,Ne.elements[1]*=f,Ne.elements[2]*=f,Ne.elements[4]*=p,Ne.elements[5]*=p,Ne.elements[6]*=p,Ne.elements[8]*=m,Ne.elements[9]*=m,Ne.elements[10]*=m,r.setFromRotationMatrix(Ne),o.x=c,o.y=h,o.z=d,this}makePerspective(s,r,o,l,c,h,d=2000){let u=this.elements,f=2*c/(r-s),p=2*c/(o-l),m=(r+s)/(r-s),g=(o+l)/(o-l),_,y;if(d===2000)_=-(h+c)/(h-c),y=-2*h*c/(h-c);else if(d===2001)_=-h/(h-c),y=-h*c/(h-c);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return u[0]=f,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(s,r,o,l,c,h,d=2000){let u=this.elements,f=1/(r-s),p=1/(o-l),m=1/(h-c),g=(r+s)*f,_=(o+l)*p,y,S;if(d===2000)y=(h+c)*m,S=-2*m;else if(d===2001)y=c*m,S=-1*m;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return u[0]=2*f,u[4]=0,u[8]=0,u[12]=-g,u[1]=0,u[5]=2*p,u[9]=0,u[13]=-_,u[2]=0,u[6]=0,u[10]=S,u[14]=-y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(s){let r=this.elements,o=s.elements;for(let l=0;l<16;l++)if(r[l]!==o[l])return!1;return!0}fromArray(s,r=0){for(let o=0;o<16;o++)this.elements[o]=s[o+r];return this}toArray(s=[],r=0){let o=this.elements;return s[r]=o[0],s[r+1]=o[1],s[r+2]=o[2],s[r+3]=o[3],s[r+4]=o[4],s[r+5]=o[5],s[r+6]=o[6],s[r+7]=o[7],s[r+8]=o[8],s[r+9]=o[9],s[r+10]=o[10],s[r+11]=o[11],s[r+12]=o[12],s[r+13]=o[13],s[r+14]=o[14],s[r+15]=o[15],s}}var Rn=new D,Ne=new le,co=new D(0,0,0),ho=new D(1,1,1),sn=new D,bi=new D,Re=new D,gr=new le,_r=new Mn;class Wi{constructor(s=0,r=0,o=0,l=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=s,this._y=r,this._z=o,this._order=l}get x(){return this._x}set x(s){this._x=s,this._onChangeCallback()}get y(){return this._y}set y(s){this._y=s,this._onChangeCallback()}get z(){return this._z}set z(s){this._z=s,this._onChangeCallback()}get order(){return this._order}set order(s){this._order=s,this._onChangeCallback()}set(s,r,o,l=this._order){return this._x=s,this._y=r,this._z=o,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(s){return this._x=s._x,this._y=s._y,this._z=s._z,this._order=s._order,this._onChangeCallback(),this}setFromRotationMatrix(s,r=this._order,o=!0){let l=s.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],m=l[2],g=l[6],_=l[10];switch(r){case"XYZ":if(this._y=Math.asin(ge(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(-p,_),this._z=Math.atan2(-h,c);else this._x=Math.atan2(g,f),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ge(p,-1,1)),Math.abs(p)<0.9999999)this._y=Math.atan2(d,_),this._z=Math.atan2(u,f);else this._y=Math.atan2(-m,c),this._z=0;break;case"ZXY":if(this._x=Math.asin(ge(g,-1,1)),Math.abs(g)<0.9999999)this._y=Math.atan2(-m,_),this._z=Math.atan2(-h,f);else this._y=0,this._z=Math.atan2(u,c);break;case"ZYX":if(this._y=Math.asin(-ge(m,-1,1)),Math.abs(m)<0.9999999)this._x=Math.atan2(g,_),this._z=Math.atan2(u,c);else this._x=0,this._z=Math.atan2(-h,f);break;case"YZX":if(this._z=Math.asin(ge(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(-p,f),this._y=Math.atan2(-m,c);else this._x=0,this._y=Math.atan2(d,_);break;case"XZY":if(this._z=Math.asin(-ge(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(g,f),this._y=Math.atan2(d,c);else this._x=Math.atan2(-p,_),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}if(this._order=r,o===!0)this._onChangeCallback();return this}setFromQuaternion(s,r,o){return gr.makeRotationFromQuaternion(s),this.setFromRotationMatrix(gr,r,o)}setFromVector3(s,r=this._order){return this.set(s.x,s.y,s.z,r)}reorder(s){return _r.setFromEuler(this),this.setFromQuaternion(_r,s)}equals(s){return s._x===this._x&&s._y===this._y&&s._z===this._z&&s._order===this._order}fromArray(s){if(this._x=s[0],this._y=s[1],this._z=s[2],s[3]!==void 0)this._order=s[3];return this._onChangeCallback(),this}toArray(s=[],r=0){return s[r]=this._x,s[r+1]=this._y,s[r+2]=this._z,s[r+3]=this._order,s}_onChange(s){return this._onChangeCallback=s,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Gs{constructor(){this.mask=1}set(s){this.mask=(1<<s|0)>>>0}enable(s){this.mask|=1<<s|0}enableAll(){this.mask=-1}toggle(s){this.mask^=1<<s|0}disable(s){this.mask&=~(1<<s|0)}disableAll(){this.mask=0}test(s){return(this.mask&s.mask)!==0}isEnabled(s){return(this.mask&(1<<s|0))!==0}}var uo=0,xr=new D,Cn=new Mn,Je=new le,Ei=new D,ti=new D,fo=new D,po=new Mn,vr=new D(1,0,0),yr=new D(0,1,0),Mr=new D(0,0,1),mo={type:"added"},go={type:"removed"};class _e extends yn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();let s=new D,r=new Wi,o=new Mn,l=new D(1,1,1);function c(){o.setFromEuler(r,!1)}function h(){r.setFromQuaternion(o,void 0,!1)}r._onChange(c),o._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:s},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new le},normalMatrix:{value:new Gt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(s){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(s),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(s){return this.quaternion.premultiply(s),this}setRotationFromAxisAngle(s,r){this.quaternion.setFromAxisAngle(s,r)}setRotationFromEuler(s){this.quaternion.setFromEuler(s,!0)}setRotationFromMatrix(s){this.quaternion.setFromRotationMatrix(s)}setRotationFromQuaternion(s){this.quaternion.copy(s)}rotateOnAxis(s,r){return Cn.setFromAxisAngle(s,r),this.quaternion.multiply(Cn),this}rotateOnWorldAxis(s,r){return Cn.setFromAxisAngle(s,r),this.quaternion.premultiply(Cn),this}rotateX(s){return this.rotateOnAxis(vr,s)}rotateY(s){return this.rotateOnAxis(yr,s)}rotateZ(s){return this.rotateOnAxis(Mr,s)}translateOnAxis(s,r){return xr.copy(s).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(r)),this}translateX(s){return this.translateOnAxis(vr,s)}translateY(s){return this.translateOnAxis(yr,s)}translateZ(s){return this.translateOnAxis(Mr,s)}localToWorld(s){return this.updateWorldMatrix(!0,!1),s.applyMatrix4(this.matrixWorld)}worldToLocal(s){return this.updateWorldMatrix(!0,!1),s.applyMatrix4(Je.copy(this.matrixWorld).invert())}lookAt(s,r,o){if(s.isVector3)Ei.copy(s);else Ei.set(s,r,o);let l=this.parent;if(this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Je.lookAt(ti,Ei,this.up);else Je.lookAt(Ei,ti,this.up);if(this.quaternion.setFromRotationMatrix(Je),l)Je.extractRotation(l.matrixWorld),Cn.setFromRotationMatrix(Je),this.quaternion.premultiply(Cn.invert())}add(s){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}if(s===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",s),this;if(s&&s.isObject3D){if(s.parent!==null)s.parent.remove(s);s.parent=this,this.children.push(s),s.dispatchEvent(mo)}else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",s);return this}remove(s){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let r=this.children.indexOf(s);if(r!==-1)s.parent=null,this.children.splice(r,1),s.dispatchEvent(go);return this}removeFromParent(){let s=this.parent;if(s!==null)s.remove(this);return this}clear(){return this.remove(...this.children)}attach(s){if(this.updateWorldMatrix(!0,!1),Je.copy(this.matrixWorld).invert(),s.parent!==null)s.parent.updateWorldMatrix(!0,!1),Je.multiply(s.parent.matrixWorld);return s.applyMatrix4(Je),this.add(s),s.updateWorldMatrix(!1,!0),this}getObjectById(s){return this.getObjectByProperty("id",s)}getObjectByName(s){return this.getObjectByProperty("name",s)}getObjectByProperty(s,r){if(this[s]===r)return this;for(let o=0,l=this.children.length;o<l;o++){let h=this.children[o].getObjectByProperty(s,r);if(h!==void 0)return h}return}getObjectsByProperty(s,r,o=[]){if(this[s]===r)o.push(this);let l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(s,r,o);return o}getWorldPosition(s){return this.updateWorldMatrix(!0,!1),s.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(s){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,s,fo),s}getWorldScale(s){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,po,s),s}getWorldDirection(s){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return s.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(s){s(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].traverse(s)}traverseVisible(s){if(this.visible===!1)return;s(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].traverseVisible(s)}traverseAncestors(s){let r=this.parent;if(r!==null)s(r),r.traverseAncestors(s)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(s){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||s){if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,s=!0}let r=this.children;for(let o=0,l=r.length;o<l;o++){let c=r[o];if(c.matrixWorldAutoUpdate===!0||s===!0)c.updateMatrixWorld(s)}}updateWorldMatrix(s,r){let o=this.parent;if(s===!0&&o!==null&&o.matrixWorldAutoUpdate===!0)o.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(r===!0){let l=this.children;for(let c=0,h=l.length;c<h;c++){let d=l[c];if(d.matrixWorldAutoUpdate===!0)d.updateWorldMatrix(!1,!0)}}}toJSON(s){let r=s===void 0||typeof s==="string",o={};if(r)s={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let l={};if(l.uuid=this.uuid,l.type=this.type,this.name!=="")l.name=this.name;if(this.castShadow===!0)l.castShadow=!0;if(this.receiveShadow===!0)l.receiveShadow=!0;if(this.visible===!1)l.visible=!1;if(this.frustumCulled===!1)l.frustumCulled=!1;if(this.renderOrder!==0)l.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)l.userData=this.userData;if(l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1)l.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)l.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map((d)=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxGeometryCount=this._maxGeometryCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(s),this.boundingSphere!==null)l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius};if(this.boundingBox!==null)l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}}function c(d,u){if(d[u.uuid]===void 0)d[u.uuid]=u.toJSON(s);return u.uuid}if(this.isScene){if(this.background){if(this.background.isColor)l.background=this.background.toJSON();else if(this.background.isTexture)l.background=this.background.toJSON(s).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)l.environment=this.environment.toJSON(s).uuid}else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(s.geometries,this.geometry);let d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){let u=d.shapes;if(Array.isArray(u))for(let f=0,p=u.length;f<p;f++){let m=u[f];c(s.shapes,m)}else c(s.shapes,u)}}if(this.isSkinnedMesh){if(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)c(s.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let d=[];for(let u=0,f=this.material.length;u<f;u++)d.push(c(s.materials,this.material[u]));l.material=d}else l.material=c(s.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(s).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){let u=this.animations[d];l.animations.push(c(s.animations,u))}}if(r){let d=h(s.geometries),u=h(s.materials),f=h(s.textures),p=h(s.images),m=h(s.shapes),g=h(s.skeletons),_=h(s.animations),y=h(s.nodes);if(d.length>0)o.geometries=d;if(u.length>0)o.materials=u;if(f.length>0)o.textures=f;if(p.length>0)o.images=p;if(m.length>0)o.shapes=m;if(g.length>0)o.skeletons=g;if(_.length>0)o.animations=_;if(y.length>0)o.nodes=y}return o.object=l,o;function h(d){let u=[];for(let f in d){let p=d[f];delete p.metadata,u.push(p)}return u}}clone(s){return new this.constructor().copy(this,s)}copy(s,r=!0){if(this.name=s.name,this.up.copy(s.up),this.position.copy(s.position),this.rotation.order=s.rotation.order,this.quaternion.copy(s.quaternion),this.scale.copy(s.scale),this.matrix.copy(s.matrix),this.matrixWorld.copy(s.matrixWorld),this.matrixAutoUpdate=s.matrixAutoUpdate,this.matrixWorldAutoUpdate=s.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=s.matrixWorldNeedsUpdate,this.layers.mask=s.layers.mask,this.visible=s.visible,this.castShadow=s.castShadow,this.receiveShadow=s.receiveShadow,this.frustumCulled=s.frustumCulled,this.renderOrder=s.renderOrder,this.animations=s.animations.slice(),this.userData=JSON.parse(JSON.stringify(s.userData)),r===!0)for(let o=0;o<s.children.length;o++){let l=s.children[o];this.add(l.clone())}return this}}_e.DEFAULT_UP=new D(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fe=new D,$e=new D,ms=new D,Ke=new D,Pn=new D,Ln=new D,Sr=new D,gs=new D,_s=new D,xs=new D;class We{constructor(s=new D,r=new D,o=new D){this.a=s,this.b=r,this.c=o}static getNormal(s,r,o,l){l.subVectors(o,r),Fe.subVectors(s,r),l.cross(Fe);let c=l.lengthSq();if(c>0)return l.multiplyScalar(1/Math.sqrt(c));return l.set(0,0,0)}static getBarycoord(s,r,o,l,c){Fe.subVectors(l,r),$e.subVectors(o,r),ms.subVectors(s,r);let h=Fe.dot(Fe),d=Fe.dot($e),u=Fe.dot(ms),f=$e.dot($e),p=$e.dot(ms),m=h*f-d*d;if(m===0)return c.set(0,0,0),null;let g=1/m,_=(f*u-d*p)*g,y=(h*p-d*u)*g;return c.set(1-_-y,y,_)}static containsPoint(s,r,o,l){if(this.getBarycoord(s,r,o,l,Ke)===null)return!1;return Ke.x>=0&&Ke.y>=0&&Ke.x+Ke.y<=1}static getInterpolation(s,r,o,l,c,h,d,u){if(this.getBarycoord(s,r,o,l,Ke)===null){if(u.x=0,u.y=0,"z"in u)u.z=0;if("w"in u)u.w=0;return null}return u.setScalar(0),u.addScaledVector(c,Ke.x),u.addScaledVector(h,Ke.y),u.addScaledVector(d,Ke.z),u}static isFrontFacing(s,r,o,l){return Fe.subVectors(o,r),$e.subVectors(s,r),Fe.cross($e).dot(l)<0?!0:!1}set(s,r,o){return this.a.copy(s),this.b.copy(r),this.c.copy(o),this}setFromPointsAndIndices(s,r,o,l){return this.a.copy(s[r]),this.b.copy(s[o]),this.c.copy(s[l]),this}setFromAttributeAndIndices(s,r,o,l){return this.a.fromBufferAttribute(s,r),this.b.fromBufferAttribute(s,o),this.c.fromBufferAttribute(s,l),this}clone(){return new this.constructor().copy(this)}copy(s){return this.a.copy(s.a),this.b.copy(s.b),this.c.copy(s.c),this}getArea(){return Fe.subVectors(this.c,this.b),$e.subVectors(this.a,this.b),Fe.cross($e).length()*0.5}getMidpoint(s){return s.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(s){return We.getNormal(this.a,this.b,this.c,s)}getPlane(s){return s.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(s,r){return We.getBarycoord(s,this.a,this.b,this.c,r)}getInterpolation(s,r,o,l,c){return We.getInterpolation(s,this.a,this.b,this.c,r,o,l,c)}containsPoint(s){return We.containsPoint(s,this.a,this.b,this.c)}isFrontFacing(s){return We.isFrontFacing(this.a,this.b,this.c,s)}intersectsBox(s){return s.intersectsTriangle(this)}closestPointToPoint(s,r){let o=this.a,l=this.b,c=this.c,h,d;Pn.subVectors(l,o),Ln.subVectors(c,o),gs.subVectors(s,o);let u=Pn.dot(gs),f=Ln.dot(gs);if(u<=0&&f<=0)return r.copy(o);_s.subVectors(s,l);let p=Pn.dot(_s),m=Ln.dot(_s);if(p>=0&&m<=p)return r.copy(l);let g=u*m-p*f;if(g<=0&&u>=0&&p<=0)return h=u/(u-p),r.copy(o).addScaledVector(Pn,h);xs.subVectors(s,c);let _=Pn.dot(xs),y=Ln.dot(xs);if(y>=0&&_<=y)return r.copy(c);let S=_*f-u*y;if(S<=0&&f>=0&&y<=0)return d=f/(f-y),r.copy(o).addScaledVector(Ln,d);let E=p*y-_*m;if(E<=0&&m-p>=0&&_-y>=0)return Sr.subVectors(c,l),d=(m-p)/(m-p+(_-y)),r.copy(l).addScaledVector(Sr,d);let x=1/(E+S+g);return h=S*x,d=g*x,r.copy(o).addScaledVector(Pn,h).addScaledVector(Ln,d)}equals(s){return s.a.equals(this.a)&&s.b.equals(this.b)&&s.c.equals(this.c)}}var ca={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function vs(s,r,o){if(o<0)o+=1;if(o>1)o-=1;if(o<0.16666666666666666)return s+(r-s)*6*o;if(o<0.5)return r;if(o<0.6666666666666666)return s+(r-s)*6*(0.6666666666666666-o);return s}class qt{constructor(s,r,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(s,r,o)}set(s,r,o){if(r===void 0&&o===void 0){let l=s;if(l&&l.isColor)this.copy(l);else if(typeof l==="number")this.setHex(l);else if(typeof l==="string")this.setStyle(l)}else this.setRGB(s,r,o);return this}setScalar(s){return this.r=s,this.g=s,this.b=s,this}setHex(s,r="srgb"){return s=Math.floor(s),this.r=(s>>16&255)/255,this.g=(s>>8&255)/255,this.b=(s&255)/255,Qt.toWorkingColorSpace(this,r),this}setRGB(s,r,o,l=Qt.workingColorSpace){return this.r=s,this.g=r,this.b=o,Qt.toWorkingColorSpace(this,l),this}setHSL(s,r,o,l=Qt.workingColorSpace){if(s=io(s,1),r=ge(r,0,1),o=ge(o,0,1),r===0)this.r=this.g=this.b=o;else{let c=o<=0.5?o*(1+r):o+r-o*r,h=2*o-c;this.r=vs(h,c,s+0.3333333333333333),this.g=vs(h,c,s),this.b=vs(h,c,s-0.3333333333333333)}return Qt.toWorkingColorSpace(this,l),this}setStyle(s,r="srgb"){function o(c){if(c===void 0)return;if(parseFloat(c)<1)console.warn("THREE.Color: Alpha component of "+s+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(s)){let c,h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return o(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,r);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return o(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,r);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return o(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,r);break;default:console.warn("THREE.Color: Unknown color model "+s)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(s)){let c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,r);else if(h===6)return this.setHex(parseInt(c,16),r);else console.warn("THREE.Color: Invalid hex color "+s)}else if(s&&s.length>0)return this.setColorName(s,r);return this}setColorName(s,r="srgb"){let o=ca[s.toLowerCase()];if(o!==void 0)this.setHex(o,r);else console.warn("THREE.Color: Unknown color "+s);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(s){return this.r=s.r,this.g=s.g,this.b=s.b,this}copySRGBToLinear(s){return this.r=kn(s.r),this.g=kn(s.g),this.b=kn(s.b),this}copyLinearToSRGB(s){return this.r=os(s.r),this.g=os(s.g),this.b=os(s.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(s="srgb"){return Qt.fromWorkingColorSpace(Se.copy(this),s),Math.round(ge(Se.r*255,0,255))*65536+Math.round(ge(Se.g*255,0,255))*256+Math.round(ge(Se.b*255,0,255))}getHexString(s="srgb"){return("000000"+this.getHex(s).toString(16)).slice(-6)}getHSL(s,r=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Se.copy(this),r);let{r:o,g:l,b:c}=Se,h=Math.max(o,l,c),d=Math.min(o,l,c),u,f,p=(d+h)/2;if(d===h)u=0,f=0;else{let m=h-d;switch(f=p<=0.5?m/(h+d):m/(2-h-d),h){case o:u=(l-c)/m+(l<c?6:0);break;case l:u=(c-o)/m+2;break;case c:u=(o-l)/m+4;break}u/=6}return s.h=u,s.s=f,s.l=p,s}getRGB(s,r=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Se.copy(this),r),s.r=Se.r,s.g=Se.g,s.b=Se.b,s}getStyle(s="srgb"){Qt.fromWorkingColorSpace(Se.copy(this),s);let{r,g:o,b:l}=Se;if(s!=="srgb")return`color(${s} ${r.toFixed(3)} ${o.toFixed(3)} ${l.toFixed(3)})`;return`rgb(${Math.round(r*255)},${Math.round(o*255)},${Math.round(l*255)})`}offsetHSL(s,r,o){return this.getHSL(rn),this.setHSL(rn.h+s,rn.s+r,rn.l+o)}add(s){return this.r+=s.r,this.g+=s.g,this.b+=s.b,this}addColors(s,r){return this.r=s.r+r.r,this.g=s.g+r.g,this.b=s.b+r.b,this}addScalar(s){return this.r+=s,this.g+=s,this.b+=s,this}sub(s){return this.r=Math.max(0,this.r-s.r),this.g=Math.max(0,this.g-s.g),this.b=Math.max(0,this.b-s.b),this}multiply(s){return this.r*=s.r,this.g*=s.g,this.b*=s.b,this}multiplyScalar(s){return this.r*=s,this.g*=s,this.b*=s,this}lerp(s,r){return this.r+=(s.r-this.r)*r,this.g+=(s.g-this.g)*r,this.b+=(s.b-this.b)*r,this}lerpColors(s,r,o){return this.r=s.r+(r.r-s.r)*o,this.g=s.g+(r.g-s.g)*o,this.b=s.b+(r.b-s.b)*o,this}lerpHSL(s,r){this.getHSL(rn),s.getHSL(Ti);let o=rs(rn.h,Ti.h,r),l=rs(rn.s,Ti.s,r),c=rs(rn.l,Ti.l,r);return this.setHSL(o,l,c),this}setFromVector3(s){return this.r=s.x,this.g=s.y,this.b=s.z,this}applyMatrix3(s){let r=this.r,o=this.g,l=this.b,c=s.elements;return this.r=c[0]*r+c[3]*o+c[6]*l,this.g=c[1]*r+c[4]*o+c[7]*l,this.b=c[2]*r+c[5]*o+c[8]*l,this}equals(s){return s.r===this.r&&s.g===this.g&&s.b===this.b}fromArray(s,r=0){return this.r=s[r],this.g=s[r+1],this.b=s[r+2],this}toArray(s=[],r=0){return s[r]=this.r,s[r+1]=this.g,s[r+2]=this.b,s}fromBufferAttribute(s,r){return this.r=s.getX(r),this.g=s.getY(r),this.b=s.getZ(r),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Se=new qt;qt.NAMES=ca;var _o=0;class Xn extends yn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:_o++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(s){if(this._alphaTest>0!==s>0)this.version++;this._alphaTest=s}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(s){if(s===void 0)return;for(let r in s){let o=s[r];if(o===void 0){console.warn(`THREE.Material: parameter '${r}' has value of undefined.`);continue}let l=this[r];if(l===void 0){console.warn(`THREE.Material: '${r}' is not a property of THREE.${this.type}.`);continue}if(l&&l.isColor)l.set(o);else if(l&&l.isVector3&&(o&&o.isVector3))l.copy(o);else this[r]=o}}toJSON(s){let r=s===void 0||typeof s==="string";if(r)s={textures:{},images:{}};let o={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.color&&this.color.isColor)o.color=this.color.getHex();if(this.roughness!==void 0)o.roughness=this.roughness;if(this.metalness!==void 0)o.metalness=this.metalness;if(this.sheen!==void 0)o.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)o.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)o.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)o.emissive=this.emissive.getHex();if(this.emissiveIntensity&&this.emissiveIntensity!==1)o.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)o.specular=this.specular.getHex();if(this.specularIntensity!==void 0)o.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)o.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)o.shininess=this.shininess;if(this.clearcoat!==void 0)o.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)o.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)o.clearcoatMap=this.clearcoatMap.toJSON(s).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(s).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(s).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.iridescence!==void 0)o.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)o.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)o.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)o.iridescenceMap=this.iridescenceMap.toJSON(s).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(s).uuid;if(this.anisotropy!==void 0)o.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)o.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)o.anisotropyMap=this.anisotropyMap.toJSON(s).uuid;if(this.map&&this.map.isTexture)o.map=this.map.toJSON(s).uuid;if(this.matcap&&this.matcap.isTexture)o.matcap=this.matcap.toJSON(s).uuid;if(this.alphaMap&&this.alphaMap.isTexture)o.alphaMap=this.alphaMap.toJSON(s).uuid;if(this.lightMap&&this.lightMap.isTexture)o.lightMap=this.lightMap.toJSON(s).uuid,o.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)o.aoMap=this.aoMap.toJSON(s).uuid,o.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)o.bumpMap=this.bumpMap.toJSON(s).uuid,o.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)o.normalMap=this.normalMap.toJSON(s).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)o.displacementMap=this.displacementMap.toJSON(s).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)o.roughnessMap=this.roughnessMap.toJSON(s).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)o.metalnessMap=this.metalnessMap.toJSON(s).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)o.emissiveMap=this.emissiveMap.toJSON(s).uuid;if(this.specularMap&&this.specularMap.isTexture)o.specularMap=this.specularMap.toJSON(s).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)o.specularIntensityMap=this.specularIntensityMap.toJSON(s).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)o.specularColorMap=this.specularColorMap.toJSON(s).uuid;if(this.envMap&&this.envMap.isTexture){if(o.envMap=this.envMap.toJSON(s).uuid,this.combine!==void 0)o.combine=this.combine}if(this.envMapIntensity!==void 0)o.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)o.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)o.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)o.gradientMap=this.gradientMap.toJSON(s).uuid;if(this.transmission!==void 0)o.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)o.transmissionMap=this.transmissionMap.toJSON(s).uuid;if(this.thickness!==void 0)o.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)o.thicknessMap=this.thicknessMap.toJSON(s).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)o.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)o.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)o.size=this.size;if(this.shadowSide!==null)o.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)o.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)o.blending=this.blending;if(this.side!==0)o.side=this.side;if(this.vertexColors===!0)o.vertexColors=!0;if(this.opacity<1)o.opacity=this.opacity;if(this.transparent===!0)o.transparent=!0;if(this.blendSrc!==204)o.blendSrc=this.blendSrc;if(this.blendDst!==205)o.blendDst=this.blendDst;if(this.blendEquation!==100)o.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)o.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)o.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)o.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)o.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)o.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)o.depthFunc=this.depthFunc;if(this.depthTest===!1)o.depthTest=this.depthTest;if(this.depthWrite===!1)o.depthWrite=this.depthWrite;if(this.colorWrite===!1)o.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)o.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)o.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)o.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)o.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)o.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)o.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)o.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)o.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)o.rotation=this.rotation;if(this.polygonOffset===!0)o.polygonOffset=!0;if(this.polygonOffsetFactor!==0)o.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)o.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)o.linewidth=this.linewidth;if(this.dashSize!==void 0)o.dashSize=this.dashSize;if(this.gapSize!==void 0)o.gapSize=this.gapSize;if(this.scale!==void 0)o.scale=this.scale;if(this.dithering===!0)o.dithering=!0;if(this.alphaTest>0)o.alphaTest=this.alphaTest;if(this.alphaHash===!0)o.alphaHash=!0;if(this.alphaToCoverage===!0)o.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)o.premultipliedAlpha=!0;if(this.forceSinglePass===!0)o.forceSinglePass=!0;if(this.wireframe===!0)o.wireframe=!0;if(this.wireframeLinewidth>1)o.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")o.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")o.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)o.flatShading=!0;if(this.visible===!1)o.visible=!1;if(this.toneMapped===!1)o.toneMapped=!1;if(this.fog===!1)o.fog=!1;if(Object.keys(this.userData).length>0)o.userData=this.userData;function l(c){let h=[];for(let d in c){let u=c[d];delete u.metadata,h.push(u)}return h}if(r){let c=l(s.textures),h=l(s.images);if(c.length>0)o.textures=c;if(h.length>0)o.images=h}return o}clone(){return new this.constructor().copy(this)}copy(s){this.name=s.name,this.blending=s.blending,this.side=s.side,this.vertexColors=s.vertexColors,this.opacity=s.opacity,this.transparent=s.transparent,this.blendSrc=s.blendSrc,this.blendDst=s.blendDst,this.blendEquation=s.blendEquation,this.blendSrcAlpha=s.blendSrcAlpha,this.blendDstAlpha=s.blendDstAlpha,this.blendEquationAlpha=s.blendEquationAlpha,this.blendColor.copy(s.blendColor),this.blendAlpha=s.blendAlpha,this.depthFunc=s.depthFunc,this.depthTest=s.depthTest,this.depthWrite=s.depthWrite,this.stencilWriteMask=s.stencilWriteMask,this.stencilFunc=s.stencilFunc,this.stencilRef=s.stencilRef,this.stencilFuncMask=s.stencilFuncMask,this.stencilFail=s.stencilFail,this.stencilZFail=s.stencilZFail,this.stencilZPass=s.stencilZPass,this.stencilWrite=s.stencilWrite;let r=s.clippingPlanes,o=null;if(r!==null){let l=r.length;o=Array(l);for(let c=0;c!==l;++c)o[c]=r[c].clone()}return this.clippingPlanes=o,this.clipIntersection=s.clipIntersection,this.clipShadows=s.clipShadows,this.shadowSide=s.shadowSide,this.colorWrite=s.colorWrite,this.precision=s.precision,this.polygonOffset=s.polygonOffset,this.polygonOffsetFactor=s.polygonOffsetFactor,this.polygonOffsetUnits=s.polygonOffsetUnits,this.dithering=s.dithering,this.alphaTest=s.alphaTest,this.alphaHash=s.alphaHash,this.alphaToCoverage=s.alphaToCoverage,this.premultipliedAlpha=s.premultipliedAlpha,this.forceSinglePass=s.forceSinglePass,this.visible=s.visible,this.toneMapped=s.toneMapped,this.userData=JSON.parse(JSON.stringify(s.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(s){if(s===!0)this.version++}}class cn extends Xn{constructor(s){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(s)}copy(s){return super.copy(s),this.color.copy(s.color),this.map=s.map,this.lightMap=s.lightMap,this.lightMapIntensity=s.lightMapIntensity,this.aoMap=s.aoMap,this.aoMapIntensity=s.aoMapIntensity,this.specularMap=s.specularMap,this.alphaMap=s.alphaMap,this.envMap=s.envMap,this.combine=s.combine,this.reflectivity=s.reflectivity,this.refractionRatio=s.refractionRatio,this.wireframe=s.wireframe,this.wireframeLinewidth=s.wireframeLinewidth,this.wireframeLinecap=s.wireframeLinecap,this.wireframeLinejoin=s.wireframeLinejoin,this.fog=s.fog,this}}var he=new D,wi=new ft;class Be{constructor(s,r,o=!1){if(Array.isArray(s))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=s,this.itemSize=r,this.count=s!==void 0?s.length/r:0,this.normalized=o,this.usage=35044,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(s){if(s===!0)this.version++}get updateRange(){return Hn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(s){return this.usage=s,this}addUpdateRange(s,r){this.updateRanges.push({start:s,count:r})}clearUpdateRanges(){this.updateRanges.length=0}copy(s){return this.name=s.name,this.array=new s.array.constructor(s.array),this.itemSize=s.itemSize,this.count=s.count,this.normalized=s.normalized,this.usage=s.usage,this.gpuType=s.gpuType,this}copyAt(s,r,o){s*=this.itemSize,o*=r.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[s+l]=r.array[o+l];return this}copyArray(s){return this.array.set(s),this}applyMatrix3(s){if(this.itemSize===2)for(let r=0,o=this.count;r<o;r++)wi.fromBufferAttribute(this,r),wi.applyMatrix3(s),this.setXY(r,wi.x,wi.y);else if(this.itemSize===3)for(let r=0,o=this.count;r<o;r++)he.fromBufferAttribute(this,r),he.applyMatrix3(s),this.setXYZ(r,he.x,he.y,he.z);return this}applyMatrix4(s){for(let r=0,o=this.count;r<o;r++)he.fromBufferAttribute(this,r),he.applyMatrix4(s),this.setXYZ(r,he.x,he.y,he.z);return this}applyNormalMatrix(s){for(let r=0,o=this.count;r<o;r++)he.fromBufferAttribute(this,r),he.applyNormalMatrix(s),this.setXYZ(r,he.x,he.y,he.z);return this}transformDirection(s){for(let r=0,o=this.count;r<o;r++)he.fromBufferAttribute(this,r),he.transformDirection(s),this.setXYZ(r,he.x,he.y,he.z);return this}set(s,r=0){return this.array.set(s,r),this}getComponent(s,r){let o=this.array[s*this.itemSize+r];if(this.normalized)o=Kn(o,this.array);return o}setComponent(s,r,o){if(this.normalized)o=Te(o,this.array);return this.array[s*this.itemSize+r]=o,this}getX(s){let r=this.array[s*this.itemSize];if(this.normalized)r=Kn(r,this.array);return r}setX(s,r){if(this.normalized)r=Te(r,this.array);return this.array[s*this.itemSize]=r,this}getY(s){let r=this.array[s*this.itemSize+1];if(this.normalized)r=Kn(r,this.array);return r}setY(s,r){if(this.normalized)r=Te(r,this.array);return this.array[s*this.itemSize+1]=r,this}getZ(s){let r=this.array[s*this.itemSize+2];if(this.normalized)r=Kn(r,this.array);return r}setZ(s,r){if(this.normalized)r=Te(r,this.array);return this.array[s*this.itemSize+2]=r,this}getW(s){let r=this.array[s*this.itemSize+3];if(this.normalized)r=Kn(r,this.array);return r}setW(s,r){if(this.normalized)r=Te(r,this.array);return this.array[s*this.itemSize+3]=r,this}setXY(s,r,o){if(s*=this.itemSize,this.normalized)r=Te(r,this.array),o=Te(o,this.array);return this.array[s+0]=r,this.array[s+1]=o,this}setXYZ(s,r,o,l){if(s*=this.itemSize,this.normalized)r=Te(r,this.array),o=Te(o,this.array),l=Te(l,this.array);return this.array[s+0]=r,this.array[s+1]=o,this.array[s+2]=l,this}setXYZW(s,r,o,l,c){if(s*=this.itemSize,this.normalized)r=Te(r,this.array),o=Te(o,this.array),l=Te(l,this.array),c=Te(c,this.array);return this.array[s+0]=r,this.array[s+1]=o,this.array[s+2]=l,this.array[s+3]=c,this}onUpload(s){return this.onUploadCallback=s,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let s={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")s.name=this.name;if(this.usage!==35044)s.usage=this.usage;return s}}class Hs extends Be{constructor(s,r,o){super(new Uint16Array(s),r,o)}}class ks extends Be{constructor(s,r,o){super(new Uint32Array(s),r,o)}}class xe extends Be{constructor(s,r,o){super(new Float32Array(s),r,o)}}var xo=0,Ie=new le,ys=new _e,In=new D,Ce=new Vn,ei=new Vn,me=new D;class Ve extends yn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(s){if(Array.isArray(s))this.index=new((ra(s))?ks:Hs)(s,1);else this.index=s;return this}getAttribute(s){return this.attributes[s]}setAttribute(s,r){return this.attributes[s]=r,this}deleteAttribute(s){return delete this.attributes[s],this}hasAttribute(s){return this.attributes[s]!==void 0}addGroup(s,r,o=0){this.groups.push({start:s,count:r,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(s,r){this.drawRange.start=s,this.drawRange.count=r}applyMatrix4(s){let r=this.attributes.position;if(r!==void 0)r.applyMatrix4(s),r.needsUpdate=!0;let o=this.attributes.normal;if(o!==void 0){let c=new Gt().getNormalMatrix(s);o.applyNormalMatrix(c),o.needsUpdate=!0}let l=this.attributes.tangent;if(l!==void 0)l.transformDirection(s),l.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(s){return Ie.makeRotationFromQuaternion(s),this.applyMatrix4(Ie),this}rotateX(s){return Ie.makeRotationX(s),this.applyMatrix4(Ie),this}rotateY(s){return Ie.makeRotationY(s),this.applyMatrix4(Ie),this}rotateZ(s){return Ie.makeRotationZ(s),this.applyMatrix4(Ie),this}translate(s,r,o){return Ie.makeTranslation(s,r,o),this.applyMatrix4(Ie),this}scale(s,r,o){return Ie.makeScale(s,r,o),this.applyMatrix4(Ie),this}lookAt(s){return ys.lookAt(s),ys.updateMatrix(),this.applyMatrix4(ys.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(In).negate(),this.translate(In.x,In.y,In.z),this}setFromPoints(s){let r=[];for(let o=0,l=s.length;o<l;o++){let c=s[o];r.push(c.x,c.y,c.z||0)}return this.setAttribute("position",new xe(r,3)),this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Vn;let s=this.attributes.position,r=this.morphAttributes.position;if(s&&s.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(s!==void 0){if(this.boundingBox.setFromBufferAttribute(s),r)for(let o=0,l=r.length;o<l;o++){let c=r[o];if(Ce.setFromBufferAttribute(c),this.morphTargetsRelative)me.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(me);else this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ki;let s=this.attributes.position,r=this.morphAttributes.position;if(s&&s.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(s){let o=this.boundingSphere.center;if(Ce.setFromBufferAttribute(s),r)for(let c=0,h=r.length;c<h;c++){let d=r[c];if(ei.setFromBufferAttribute(d),this.morphTargetsRelative)me.addVectors(Ce.min,ei.min),Ce.expandByPoint(me),me.addVectors(Ce.max,ei.max),Ce.expandByPoint(me);else Ce.expandByPoint(ei.min),Ce.expandByPoint(ei.max)}Ce.getCenter(o);let l=0;for(let c=0,h=s.count;c<h;c++)me.fromBufferAttribute(s,c),l=Math.max(l,o.distanceToSquared(me));if(r)for(let c=0,h=r.length;c<h;c++){let d=r[c],u=this.morphTargetsRelative;for(let f=0,p=d.count;f<p;f++){if(me.fromBufferAttribute(d,f),u)In.fromBufferAttribute(s,f),me.add(In);l=Math.max(l,o.distanceToSquared(me))}}if(this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let s=this.index,r=this.attributes;if(s===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let o=s.array,l=r.position.array,c=r.normal.array,h=r.uv.array,d=l.length/3;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Be(new Float32Array(4*d),4));let u=this.getAttribute("tangent").array,f=[],p=[];for(let W=0;W<d;W++)f[W]=new D,p[W]=new D;let m=new D,g=new D,_=new D,y=new ft,S=new ft,E=new ft,x=new D,v=new D;function A(W,b,R){m.fromArray(l,W*3),g.fromArray(l,b*3),_.fromArray(l,R*3),y.fromArray(h,W*2),S.fromArray(h,b*2),E.fromArray(h,R*2),g.sub(m),_.sub(m),S.sub(y),E.sub(y);let Y=1/(S.x*E.y-E.x*S.y);if(!isFinite(Y))return;x.copy(g).multiplyScalar(E.y).addScaledVector(_,-S.y).multiplyScalar(Y),v.copy(_).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(Y),f[W].add(x),f[b].add(x),f[R].add(x),p[W].add(v),p[b].add(v),p[R].add(v)}let w=this.groups;if(w.length===0)w=[{start:0,count:o.length}];for(let W=0,b=w.length;W<b;++W){let R=w[W],{start:Y,count:st}=R;for(let U=Y,q=Y+st;U<q;U+=3)A(o[U+0],o[U+1],o[U+2])}let I=new D,O=new D,L=new D,F=new D;function K(W){L.fromArray(c,W*3),F.copy(L);let b=f[W];I.copy(b),I.sub(L.multiplyScalar(L.dot(b))).normalize(),O.crossVectors(F,b);let Y=O.dot(p[W])<0?-1:1;u[W*4]=I.x,u[W*4+1]=I.y,u[W*4+2]=I.z,u[W*4+3]=Y}for(let W=0,b=w.length;W<b;++W){let R=w[W],{start:Y,count:st}=R;for(let U=Y,q=Y+st;U<q;U+=3)K(o[U+0]),K(o[U+1]),K(o[U+2])}}computeVertexNormals(){let s=this.index,r=this.getAttribute("position");if(r!==void 0){let o=this.getAttribute("normal");if(o===void 0)o=new Be(new Float32Array(r.count*3),3),this.setAttribute("normal",o);else for(let g=0,_=o.count;g<_;g++)o.setXYZ(g,0,0,0);let l=new D,c=new D,h=new D,d=new D,u=new D,f=new D,p=new D,m=new D;if(s)for(let g=0,_=s.count;g<_;g+=3){let y=s.getX(g+0),S=s.getX(g+1),E=s.getX(g+2);l.fromBufferAttribute(r,y),c.fromBufferAttribute(r,S),h.fromBufferAttribute(r,E),p.subVectors(h,c),m.subVectors(l,c),p.cross(m),d.fromBufferAttribute(o,y),u.fromBufferAttribute(o,S),f.fromBufferAttribute(o,E),d.add(p),u.add(p),f.add(p),o.setXYZ(y,d.x,d.y,d.z),o.setXYZ(S,u.x,u.y,u.z),o.setXYZ(E,f.x,f.y,f.z)}else for(let g=0,_=r.count;g<_;g+=3)l.fromBufferAttribute(r,g+0),c.fromBufferAttribute(r,g+1),h.fromBufferAttribute(r,g+2),p.subVectors(h,c),m.subVectors(l,c),p.cross(m),o.setXYZ(g+0,p.x,p.y,p.z),o.setXYZ(g+1,p.x,p.y,p.z),o.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let s=this.attributes.normal;for(let r=0,o=s.count;r<o;r++)me.fromBufferAttribute(s,r),me.normalize(),s.setXYZ(r,me.x,me.y,me.z)}toNonIndexed(){function s(d,u){let{array:f,itemSize:p,normalized:m}=d,g=new f.constructor(u.length*p),_=0,y=0;for(let S=0,E=u.length;S<E;S++){if(d.isInterleavedBufferAttribute)_=u[S]*d.data.stride+d.offset;else _=u[S]*p;for(let x=0;x<p;x++)g[y++]=f[_++]}return new Be(g,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Ve,o=this.index.array,l=this.attributes;for(let d in l){let u=l[d],f=s(u,o);r.setAttribute(d,f)}let c=this.morphAttributes;for(let d in c){let u=[],f=c[d];for(let p=0,m=f.length;p<m;p++){let g=f[p],_=s(g,o);u.push(_)}r.morphAttributes[d]=u}r.morphTargetsRelative=this.morphTargetsRelative;let h=this.groups;for(let d=0,u=h.length;d<u;d++){let f=h[d];r.addGroup(f.start,f.count,f.materialIndex)}return r}toJSON(){let s={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(Object.keys(this.userData).length>0)s.userData=this.userData;if(this.parameters!==void 0){let u=this.parameters;for(let f in u)if(u[f]!==void 0)s[f]=u[f];return s}s.data={attributes:{}};let r=this.index;if(r!==null)s.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)};let o=this.attributes;for(let u in o){let f=o[u];s.data.attributes[u]=f.toJSON(s.data)}let l={},c=!1;for(let u in this.morphAttributes){let f=this.morphAttributes[u],p=[];for(let m=0,g=f.length;m<g;m++){let _=f[m];p.push(_.toJSON(s.data))}if(p.length>0)l[u]=p,c=!0}if(c)s.data.morphAttributes=l,s.data.morphTargetsRelative=this.morphTargetsRelative;let h=this.groups;if(h.length>0)s.data.groups=JSON.parse(JSON.stringify(h));let d=this.boundingSphere;if(d!==null)s.data.boundingSphere={center:d.center.toArray(),radius:d.radius};return s}clone(){return new this.constructor().copy(this)}copy(s){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=s.name;let o=s.index;if(o!==null)this.setIndex(o.clone(r));let l=s.attributes;for(let f in l){let p=l[f];this.setAttribute(f,p.clone(r))}let c=s.morphAttributes;for(let f in c){let p=[],m=c[f];for(let g=0,_=m.length;g<_;g++)p.push(m[g].clone(r));this.morphAttributes[f]=p}this.morphTargetsRelative=s.morphTargetsRelative;let h=s.groups;for(let f=0,p=h.length;f<p;f++){let m=h[f];this.addGroup(m.start,m.count,m.materialIndex)}let d=s.boundingBox;if(d!==null)this.boundingBox=d.clone();let u=s.boundingSphere;if(u!==null)this.boundingSphere=u.clone();return this.drawRange.start=s.drawRange.start,this.drawRange.count=s.drawRange.count,this.userData=s.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var br=new le,gn=new la,Ai=new ki,Er=new D,Un=new D,Dn=new D,Nn=new D,Ms=new D,Ri=new D,Ci=new ft,Pi=new ft,Li=new ft,Tr=new D,wr=new D,Ar=new D,Ii=new D,Ui=new D;class Zt extends _e{constructor(s=new Ve,r=new cn){super();this.isMesh=!0,this.type="Mesh",this.geometry=s,this.material=r,this.updateMorphTargets()}copy(s,r){if(super.copy(s,r),s.morphTargetInfluences!==void 0)this.morphTargetInfluences=s.morphTargetInfluences.slice();if(s.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},s.morphTargetDictionary);return this.material=Array.isArray(s.material)?s.material.slice():s.material,this.geometry=s.geometry,this}updateMorphTargets(){let r=this.geometry.morphAttributes,o=Object.keys(r);if(o.length>0){let l=r[o[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){let d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(s,r){let o=this.geometry,l=o.attributes.position,c=o.morphAttributes.position,h=o.morphTargetsRelative;r.fromBufferAttribute(l,s);let d=this.morphTargetInfluences;if(c&&d){Ri.set(0,0,0);for(let u=0,f=c.length;u<f;u++){let p=d[u],m=c[u];if(p===0)continue;if(Ms.fromBufferAttribute(m,s),h)Ri.addScaledVector(Ms,p);else Ri.addScaledVector(Ms.sub(r),p)}r.add(Ri)}return r}raycast(s,r){let o=this.geometry,l=this.material,c=this.matrixWorld;if(l===void 0)return;if(o.boundingSphere===null)o.computeBoundingSphere();if(Ai.copy(o.boundingSphere),Ai.applyMatrix4(c),gn.copy(s.ray).recast(s.near),Ai.containsPoint(gn.origin)===!1){if(gn.intersectSphere(Ai,Er)===null)return;if(gn.origin.distanceToSquared(Er)>(s.far-s.near)**2)return}if(br.copy(c).invert(),gn.copy(s.ray).applyMatrix4(br),o.boundingBox!==null){if(gn.intersectsBox(o.boundingBox)===!1)return}this._computeIntersections(s,r,gn)}_computeIntersections(s,r,o){let l,c=this.geometry,h=this.material,d=c.index,u=c.attributes.position,f=c.attributes.uv,p=c.attributes.uv1,m=c.attributes.normal,{groups:g,drawRange:_}=c;if(d!==null)if(Array.isArray(h))for(let y=0,S=g.length;y<S;y++){let E=g[y],x=h[E.materialIndex],v=Math.max(E.start,_.start),A=Math.min(d.count,Math.min(E.start+E.count,_.start+_.count));for(let w=v,I=A;w<I;w+=3){let O=d.getX(w),L=d.getX(w+1),F=d.getX(w+2);if(l=Di(this,x,s,o,f,p,m,O,L,F),l)l.faceIndex=Math.floor(w/3),l.face.materialIndex=E.materialIndex,r.push(l)}}else{let y=Math.max(0,_.start),S=Math.min(d.count,_.start+_.count);for(let E=y,x=S;E<x;E+=3){let v=d.getX(E),A=d.getX(E+1),w=d.getX(E+2);if(l=Di(this,h,s,o,f,p,m,v,A,w),l)l.faceIndex=Math.floor(E/3),r.push(l)}}else if(u!==void 0)if(Array.isArray(h))for(let y=0,S=g.length;y<S;y++){let E=g[y],x=h[E.materialIndex],v=Math.max(E.start,_.start),A=Math.min(u.count,Math.min(E.start+E.count,_.start+_.count));for(let w=v,I=A;w<I;w+=3){let O=w,L=w+1,F=w+2;if(l=Di(this,x,s,o,f,p,m,O,L,F),l)l.faceIndex=Math.floor(w/3),l.face.materialIndex=E.materialIndex,r.push(l)}}else{let y=Math.max(0,_.start),S=Math.min(u.count,_.start+_.count);for(let E=y,x=S;E<x;E+=3){let v=E,A=E+1,w=E+2;if(l=Di(this,h,s,o,f,p,m,v,A,w),l)l.faceIndex=Math.floor(E/3),r.push(l)}}}}function vo(s,r,o,l,c,h,d,u){let f;if(r.side===1)f=l.intersectTriangle(d,h,c,!0,u);else f=l.intersectTriangle(c,h,d,r.side===0,u);if(f===null)return null;Ui.copy(u),Ui.applyMatrix4(s.matrixWorld);let p=o.ray.origin.distanceTo(Ui);if(p<o.near||p>o.far)return null;return{distance:p,point:Ui.clone(),object:s}}function Di(s,r,o,l,c,h,d,u,f,p){s.getVertexPosition(u,Un),s.getVertexPosition(f,Dn),s.getVertexPosition(p,Nn);let m=vo(s,r,o,l,Un,Dn,Nn,Ii);if(m){if(c)Ci.fromBufferAttribute(c,u),Pi.fromBufferAttribute(c,f),Li.fromBufferAttribute(c,p),m.uv=We.getInterpolation(Ii,Un,Dn,Nn,Ci,Pi,Li,new ft);if(h)Ci.fromBufferAttribute(h,u),Pi.fromBufferAttribute(h,f),Li.fromBufferAttribute(h,p),m.uv1=We.getInterpolation(Ii,Un,Dn,Nn,Ci,Pi,Li,new ft),m.uv2=m.uv1;if(d){if(Tr.fromBufferAttribute(d,u),wr.fromBufferAttribute(d,f),Ar.fromBufferAttribute(d,p),m.normal=We.getInterpolation(Ii,Un,Dn,Nn,Tr,wr,Ar,new D),m.normal.dot(l.direction)>0)m.normal.multiplyScalar(-1)}let g={a:u,b:f,c:p,normal:new D,materialIndex:0};We.getNormal(Un,Dn,Nn,g.normal),m.face=g}return m}class je extends Ve{constructor(s=1,r=1,o=1,l=1,c=1,h=1){super();this.type="BoxGeometry",this.parameters={width:s,height:r,depth:o,widthSegments:l,heightSegments:c,depthSegments:h};let d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);let u=[],f=[],p=[],m=[],g=0,_=0;y("z","y","x",-1,-1,o,r,s,h,c,0),y("z","y","x",1,-1,o,r,-s,h,c,1),y("x","z","y",1,1,s,o,r,l,h,2),y("x","z","y",1,-1,s,o,-r,l,h,3),y("x","y","z",1,-1,s,r,o,l,c,4),y("x","y","z",-1,-1,s,r,-o,l,c,5),this.setIndex(u),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(m,2));function y(S,E,x,v,A,w,I,O,L,F,K){let W=w/L,b=I/F,R=w/2,Y=I/2,st=O/2,U=L+1,q=F+1,V=0,rt=0,Z=new D;for(let J=0;J<q;J++){let nt=J*b-Y;for(let lt=0;lt<U;lt++){let pt=lt*W-R;Z[S]=pt*v,Z[E]=nt*A,Z[x]=st,f.push(Z.x,Z.y,Z.z),Z[S]=0,Z[E]=0,Z[x]=O>0?1:-1,p.push(Z.x,Z.y,Z.z),m.push(lt/L),m.push(1-J/F),V+=1}}for(let J=0;J<F;J++)for(let nt=0;nt<L;nt++){let lt=g+nt+U*J,pt=g+nt+U*(J+1),X=g+(nt+1)+U*(J+1),j=g+(nt+1)+U*J;u.push(lt,pt,j),u.push(pt,X,j),rt+=6}d.addGroup(_,rt,K),_+=rt,g+=V}}copy(s){return super.copy(s),this.parameters=Object.assign({},s.parameters),this}static fromJSON(s){return new je(s.width,s.height,s.depth,s.widthSegments,s.heightSegments,s.depthSegments)}}function Wn(s){let r={};for(let o in s){r[o]={};for(let l in s[o]){let c=s[o][l];if(c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion))if(c.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),r[o][l]=null;else r[o][l]=c.clone();else if(Array.isArray(c))r[o][l]=c.slice();else r[o][l]=c}}return r}function be(s){let r={};for(let o=0;o<s.length;o++){let l=Wn(s[o]);for(let c in l)r[c]=l[c]}return r}function yo(s){let r=[];for(let o=0;o<s.length;o++)r.push(s[o].clone());return r}function ha(s){if(s.getRenderTarget()===null)return s.outputColorSpace;return Qt.workingColorSpace}var Mo={clone:Wn,merge:be},So=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qe extends Xn{constructor(s){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=So,this.fragmentShader=bo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,s!==void 0)this.setValues(s)}copy(s){return super.copy(s),this.fragmentShader=s.fragmentShader,this.vertexShader=s.vertexShader,this.uniforms=Wn(s.uniforms),this.uniformsGroups=yo(s.uniformsGroups),this.defines=Object.assign({},s.defines),this.wireframe=s.wireframe,this.wireframeLinewidth=s.wireframeLinewidth,this.fog=s.fog,this.lights=s.lights,this.clipping=s.clipping,this.extensions=Object.assign({},s.extensions),this.glslVersion=s.glslVersion,this}toJSON(s){let r=super.toJSON(s);r.glslVersion=this.glslVersion,r.uniforms={};for(let l in this.uniforms){let h=this.uniforms[l].value;if(h&&h.isTexture)r.uniforms[l]={type:"t",value:h.toJSON(s).uuid};else if(h&&h.isColor)r.uniforms[l]={type:"c",value:h.getHex()};else if(h&&h.isVector2)r.uniforms[l]={type:"v2",value:h.toArray()};else if(h&&h.isVector3)r.uniforms[l]={type:"v3",value:h.toArray()};else if(h&&h.isVector4)r.uniforms[l]={type:"v4",value:h.toArray()};else if(h&&h.isMatrix3)r.uniforms[l]={type:"m3",value:h.toArray()};else if(h&&h.isMatrix4)r.uniforms[l]={type:"m4",value:h.toArray()};else r.uniforms[l]={value:h}}if(Object.keys(this.defines).length>0)r.defines=this.defines;r.vertexShader=this.vertexShader,r.fragmentShader=this.fragmentShader,r.lights=this.lights,r.clipping=this.clipping;let o={};for(let l in this.extensions)if(this.extensions[l]===!0)o[l]=!0;if(Object.keys(o).length>0)r.extensions=o;return r}}class Ws extends _e{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=2000}copy(s,r){return super.copy(s,r),this.matrixWorldInverse.copy(s.matrixWorldInverse),this.projectionMatrix.copy(s.projectionMatrix),this.projectionMatrixInverse.copy(s.projectionMatrixInverse),this.coordinateSystem=s.coordinateSystem,this}getWorldDirection(s){return super.getWorldDirection(s).negate()}updateMatrixWorld(s){super.updateMatrixWorld(s),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(s,r){super.updateWorldMatrix(s,r),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var an=new D,Rr=new ft,Cr=new ft;class Ee extends Ws{constructor(s=50,r=1,o=0.1,l=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=s,this.zoom=1,this.near=o,this.far=l,this.focus=10,this.aspect=r,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(s,r){return super.copy(s,r),this.fov=s.fov,this.zoom=s.zoom,this.near=s.near,this.far=s.far,this.focus=s.focus,this.aspect=s.aspect,this.view=s.view===null?null:Object.assign({},s.view),this.filmGauge=s.filmGauge,this.filmOffset=s.filmOffset,this}setFocalLength(s){let r=0.5*this.getFilmHeight()/s;this.fov=Us*2*Math.atan(r),this.updateProjectionMatrix()}getFocalLength(){let s=Math.tan(ss*0.5*this.fov);return 0.5*this.getFilmHeight()/s}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(ss*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(s,r,o){an.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),r.set(an.x,an.y).multiplyScalar(-s/an.z),an.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),o.set(an.x,an.y).multiplyScalar(-s/an.z)}getViewSize(s,r){return this.getViewBounds(s,Rr,Cr),r.subVectors(Cr,Rr)}setViewOffset(s,r,o,l,c,h){if(this.aspect=s/r,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=s,this.view.fullHeight=r,this.view.offsetX=o,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let s=this.near,r=s*Math.tan(ss*0.5*this.fov)/this.zoom,o=2*r,l=this.aspect*o,c=-0.5*l,h=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:u,fullHeight:f}=h;c+=h.offsetX*l/u,r-=h.offsetY*o/f,l*=h.width/u,o*=h.height/f}let d=this.filmOffset;if(d!==0)c+=s*d/this.getFilmWidth();this.projectionMatrix.makePerspective(c,c+l,r,r-o,s,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(s){let r=super.toJSON(s);if(r.object.fov=this.fov,r.object.zoom=this.zoom,r.object.near=this.near,r.object.far=this.far,r.object.focus=this.focus,r.object.aspect=this.aspect,this.view!==null)r.object.view=Object.assign({},this.view);return r.object.filmGauge=this.filmGauge,r.object.filmOffset=this.filmOffset,r}}var Fn=-90,On=1;class ua extends _e{constructor(s,r,o){super();this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let l=new Ee(Fn,On,s,r);l.layers=this.layers,this.add(l);let c=new Ee(Fn,On,s,r);c.layers=this.layers,this.add(c);let h=new Ee(Fn,On,s,r);h.layers=this.layers,this.add(h);let d=new Ee(Fn,On,s,r);d.layers=this.layers,this.add(d);let u=new Ee(Fn,On,s,r);u.layers=this.layers,this.add(u);let f=new Ee(Fn,On,s,r);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let s=this.coordinateSystem,r=this.children.concat(),[o,l,c,h,d,u]=r;for(let f of r)this.remove(f);if(s===2000)o.up.set(0,1,0),o.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(s===2001)o.up.set(0,-1,0),o.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+s);for(let f of r)this.add(f),f.updateMatrixWorld()}update(s,r){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:l}=this;if(this.coordinateSystem!==s.coordinateSystem)this.coordinateSystem=s.coordinateSystem,this.updateCoordinateSystem();let[c,h,d,u,f,p]=this.children,m=s.getRenderTarget(),g=s.getActiveCubeFace(),_=s.getActiveMipmapLevel(),y=s.xr.enabled;s.xr.enabled=!1;let S=o.texture.generateMipmaps;o.texture.generateMipmaps=!1,s.setRenderTarget(o,0,l),s.render(r,c),s.setRenderTarget(o,1,l),s.render(r,h),s.setRenderTarget(o,2,l),s.render(r,d),s.setRenderTarget(o,3,l),s.render(r,u),s.setRenderTarget(o,4,l),s.render(r,f),o.texture.generateMipmaps=S,s.setRenderTarget(o,5,l),s.render(r,p),s.setRenderTarget(m,g,_),s.xr.enabled=y,o.texture.needsPMREMUpdate=!0}}class Vs extends we{constructor(s,r,o,l,c,h,d,u,f,p){s=s!==void 0?s:[],r=r!==void 0?r:301;super(s,r,o,l,c,h,d,u,f,p);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(s){this.image=s}}class da extends ln{constructor(s=1,r={}){super(s,s,r);this.isWebGLCubeRenderTarget=!0;let o={width:s,height:s,depth:1},l=[o,o,o,o,o,o];if(r.encoding!==void 0)Hn("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===3001?"srgb":"";this.texture=new Vs(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=r.generateMipmaps!==void 0?r.generateMipmaps:!1,this.texture.minFilter=r.minFilter!==void 0?r.minFilter:1006}fromEquirectangularTexture(s,r){this.texture.type=r.type,this.texture.colorSpace=r.colorSpace,this.texture.generateMipmaps=r.generateMipmaps,this.texture.minFilter=r.minFilter,this.texture.magFilter=r.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new je(5,5,5),c=new Qe({name:"CubemapFromEquirect",uniforms:Wn(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:1,blending:0});c.uniforms.tEquirect.value=r;let h=new Zt(l,c),d=r.minFilter;if(r.minFilter===1008)r.minFilter=1006;return new ua(1,10,this).update(s,h),r.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(s,r,o,l){let c=s.getRenderTarget();for(let h=0;h<6;h++)s.setRenderTarget(this,h),s.clear(r,o,l);s.setRenderTarget(c)}}var Ss=new D,Eo=new D,To=new Gt;class on{constructor(s=new D(1,0,0),r=0){this.isPlane=!0,this.normal=s,this.constant=r}set(s,r){return this.normal.copy(s),this.constant=r,this}setComponents(s,r,o,l){return this.normal.set(s,r,o),this.constant=l,this}setFromNormalAndCoplanarPoint(s,r){return this.normal.copy(s),this.constant=-r.dot(this.normal),this}setFromCoplanarPoints(s,r,o){let l=Ss.subVectors(o,r).cross(Eo.subVectors(s,r)).normalize();return this.setFromNormalAndCoplanarPoint(l,s),this}copy(s){return this.normal.copy(s.normal),this.constant=s.constant,this}normalize(){let s=1/this.normal.length();return this.normal.multiplyScalar(s),this.constant*=s,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(s){return this.normal.dot(s)+this.constant}distanceToSphere(s){return this.distanceToPoint(s.center)-s.radius}projectPoint(s,r){return r.copy(s).addScaledVector(this.normal,-this.distanceToPoint(s))}intersectLine(s,r){let o=s.delta(Ss),l=this.normal.dot(o);if(l===0){if(this.distanceToPoint(s.start)===0)return r.copy(s.start);return null}let c=-(s.start.dot(this.normal)+this.constant)/l;if(c<0||c>1)return null;return r.copy(s.start).addScaledVector(o,c)}intersectsLine(s){let r=this.distanceToPoint(s.start),o=this.distanceToPoint(s.end);return r<0&&o>0||o<0&&r>0}intersectsBox(s){return s.intersectsPlane(this)}intersectsSphere(s){return s.intersectsPlane(this)}coplanarPoint(s){return s.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(s,r){let o=r||To.getNormalMatrix(s),l=this.coplanarPoint(Ss).applyMatrix4(s),c=this.normal.applyMatrix3(o).normalize();return this.constant=-l.dot(c),this}translate(s){return this.constant-=s.dot(this.normal),this}equals(s){return s.normal.equals(this.normal)&&s.constant===this.constant}clone(){return new this.constructor().copy(this)}}var _n=new ki,Ni=new D;class Vi{constructor(s=new on,r=new on,o=new on,l=new on,c=new on,h=new on){this.planes=[s,r,o,l,c,h]}set(s,r,o,l,c,h){let d=this.planes;return d[0].copy(s),d[1].copy(r),d[2].copy(o),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(s){let r=this.planes;for(let o=0;o<6;o++)r[o].copy(s.planes[o]);return this}setFromProjectionMatrix(s,r=2000){let o=this.planes,l=s.elements,c=l[0],h=l[1],d=l[2],u=l[3],f=l[4],p=l[5],m=l[6],g=l[7],_=l[8],y=l[9],S=l[10],E=l[11],x=l[12],v=l[13],A=l[14],w=l[15];if(o[0].setComponents(u-c,g-f,E-_,w-x).normalize(),o[1].setComponents(u+c,g+f,E+_,w+x).normalize(),o[2].setComponents(u+h,g+p,E+y,w+v).normalize(),o[3].setComponents(u-h,g-p,E-y,w-v).normalize(),o[4].setComponents(u-d,g-m,E-S,w-A).normalize(),r===2000)o[5].setComponents(u+d,g+m,E+S,w+A).normalize();else if(r===2001)o[5].setComponents(d,m,S,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+r);return this}intersectsObject(s){if(s.boundingSphere!==void 0){if(s.boundingSphere===null)s.computeBoundingSphere();_n.copy(s.boundingSphere).applyMatrix4(s.matrixWorld)}else{let r=s.geometry;if(r.boundingSphere===null)r.computeBoundingSphere();_n.copy(r.boundingSphere).applyMatrix4(s.matrixWorld)}return this.intersectsSphere(_n)}intersectsSprite(s){return _n.center.set(0,0,0),_n.radius=0.7071067811865476,_n.applyMatrix4(s.matrixWorld),this.intersectsSphere(_n)}intersectsSphere(s){let r=this.planes,o=s.center,l=-s.radius;for(let c=0;c<6;c++)if(r[c].distanceToPoint(o)<l)return!1;return!0}intersectsBox(s){let r=this.planes;for(let o=0;o<6;o++){let l=r[o];if(Ni.x=l.normal.x>0?s.max.x:s.min.x,Ni.y=l.normal.y>0?s.max.y:s.min.y,Ni.z=l.normal.z>0?s.max.z:s.min.z,l.distanceToPoint(Ni)<0)return!1}return!0}containsPoint(s){let r=this.planes;for(let o=0;o<6;o++)if(r[o].distanceToPoint(s)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fa(){let s=null,r=!1,o=null,l=null;function c(h,d){o(h,d),l=s.requestAnimationFrame(c)}return{start:function(){if(r===!0)return;if(o===null)return;l=s.requestAnimationFrame(c),r=!0},stop:function(){s.cancelAnimationFrame(l),r=!1},setAnimationLoop:function(h){o=h},setContext:function(h){s=h}}}function wo(s,r){let o=r.isWebGL2,l=new WeakMap;function c(p,m){let{array:g,usage:_}=p,y=g.byteLength,S=s.createBuffer();s.bindBuffer(m,S),s.bufferData(m,g,_),p.onUploadCallback();let E;if(g instanceof Float32Array)E=s.FLOAT;else if(g instanceof Uint16Array)if(p.isFloat16BufferAttribute)if(o)E=s.HALF_FLOAT;else throw Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else E=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=s.SHORT;else if(g instanceof Uint32Array)E=s.UNSIGNED_INT;else if(g instanceof Int32Array)E=s.INT;else if(g instanceof Int8Array)E=s.BYTE;else if(g instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:p.version,size:y}}function h(p,m,g){let{array:_,_updateRange:y,updateRanges:S}=m;if(s.bindBuffer(g,p),y.count===-1&&S.length===0)s.bufferSubData(g,0,_);if(S.length!==0){for(let E=0,x=S.length;E<x;E++){let v=S[E];if(o)s.bufferSubData(g,v.start*_.BYTES_PER_ELEMENT,_,v.start,v.count);else s.bufferSubData(g,v.start*_.BYTES_PER_ELEMENT,_.subarray(v.start,v.start+v.count))}m.clearUpdateRanges()}if(y.count!==-1){if(o)s.bufferSubData(g,y.offset*_.BYTES_PER_ELEMENT,_,y.offset,y.count);else s.bufferSubData(g,y.offset*_.BYTES_PER_ELEMENT,_.subarray(y.offset,y.offset+y.count));y.count=-1}m.onUploadCallback()}function d(p){if(p.isInterleavedBufferAttribute)p=p.data;return l.get(p)}function u(p){if(p.isInterleavedBufferAttribute)p=p.data;let m=l.get(p);if(m)s.deleteBuffer(m.buffer),l.delete(p)}function f(p,m){if(p.isGLBufferAttribute){let _=l.get(p);if(!_||_.version<p.version)l.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}if(p.isInterleavedBufferAttribute)p=p.data;let g=l.get(p);if(g===void 0)l.set(p,c(p,m));else if(g.version<p.version){if(g.size!==p.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");h(g.buffer,p,m),g.version=p.version}}return{get:d,remove:u,update:f}}class Xi extends Ve{constructor(s=1,r=1,o=1,l=1){super();this.type="PlaneGeometry",this.parameters={width:s,height:r,widthSegments:o,heightSegments:l};let c=s/2,h=r/2,d=Math.floor(o),u=Math.floor(l),f=d+1,p=u+1,m=s/d,g=r/u,_=[],y=[],S=[],E=[];for(let x=0;x<p;x++){let v=x*g-h;for(let A=0;A<f;A++){let w=A*m-c;y.push(w,-v,0),S.push(0,0,1),E.push(A/d),E.push(1-x/u)}}for(let x=0;x<u;x++)for(let v=0;v<d;v++){let A=v+f*x,w=v+f*(x+1),I=v+1+f*(x+1),O=v+1+f*x;_.push(A,w,O),_.push(w,I,O)}this.setIndex(_),this.setAttribute("position",new xe(y,3)),this.setAttribute("normal",new xe(S,3)),this.setAttribute("uv",new xe(E,2))}copy(s){return super.copy(s),this.parameters=Object.assign({},s.parameters),this}static fromJSON(s){return new Xi(s.width,s.height,s.widthSegments,s.heightSegments)}}var Ao=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ro=`#ifdef USE_ALPHAHASH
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
#endif`,Co=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Po=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Io=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uo=`#ifdef USE_AOMAP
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
#endif`,Do=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,No=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Fo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Oo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Go=`#ifdef USE_IRIDESCENCE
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
#endif`,Ho=`#ifdef USE_BUMPMAP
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
#endif`,ko=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Jo=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$o=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ko=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qo=`vec3 transformedNormal = objectNormal;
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
#endif`,jo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,el=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,il="gl_FragColor = linearToOutputTexel( gl_FragColor );",sl=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,rl=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,al=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ol=`#ifdef USE_ENVMAP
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
#endif`,ll=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cl=`#ifdef USE_ENVMAP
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
#endif`,hl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ul=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pl=`#ifdef USE_GRADIENTMAP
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
}`,ml=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,gl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_l=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vl=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,yl=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Ml=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,El=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tl=`PhysicalMaterial material;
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
#endif`,wl=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Al=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Rl=`#if defined( RE_IndirectDiffuse )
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
#endif`;var Cl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pl=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ll=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Il=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ul=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Dl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ol=`#if defined( USE_POINTS_UV )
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
#endif`,Bl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gl=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,kl=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Wl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Vl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ql=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jl=`#ifdef USE_NORMALMAP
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
#endif`,$l=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ql=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ec=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,nc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ic=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ac=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,cc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fc=`#ifdef USE_SKINNING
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
#endif`,pc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mc=`#ifdef USE_SKINNING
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
#endif`,gc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_c=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vc=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yc=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mc=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ec=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ac=`uniform sampler2D t2D;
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
}`,Rc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cc=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ic=`#include <common>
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
}`,Uc=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Dc=`#define DISTANCE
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
}`,Nc=`#define DISTANCE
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
}`,Fc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bc=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zc=`uniform vec3 diffuse;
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
}`,Gc=`#include <common>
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
}`,Hc=`uniform vec3 diffuse;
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
}`,kc=`#define LAMBERT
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
}`,Wc=`#define LAMBERT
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
}`,Vc=`#define MATCAP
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
}`,Xc=`#define MATCAP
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
}`,qc=`#define NORMAL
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
}`,Yc=`#define NORMAL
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
}`,Zc=`#define PHONG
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
}`,Jc=`#define PHONG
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
}`,$c=`#define STANDARD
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
}`,Kc=`#define STANDARD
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
}`,Qc=`#define TOON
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
}`,jc=`#define TOON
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
}`,th=`uniform float size;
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
}`,eh=`uniform vec3 diffuse;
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
}`,nh=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,ih=`uniform vec3 color;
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
}`,sh=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,rh=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:Ao,alphahash_pars_fragment:Ro,alphamap_fragment:Co,alphamap_pars_fragment:Po,alphatest_fragment:Lo,alphatest_pars_fragment:Io,aomap_fragment:Uo,aomap_pars_fragment:Do,batching_pars_vertex:No,batching_vertex:Fo,begin_vertex:Oo,beginnormal_vertex:Bo,bsdfs:zo,iridescence_fragment:Go,bumpmap_pars_fragment:Ho,clipping_planes_fragment:ko,clipping_planes_pars_fragment:Wo,clipping_planes_pars_vertex:Vo,clipping_planes_vertex:Xo,color_fragment:qo,color_pars_fragment:Yo,color_pars_vertex:Zo,color_vertex:Jo,common:$o,cube_uv_reflection_fragment:Ko,defaultnormal_vertex:Qo,displacementmap_pars_vertex:jo,displacementmap_vertex:tl,emissivemap_fragment:el,emissivemap_pars_fragment:nl,colorspace_fragment:il,colorspace_pars_fragment:sl,envmap_fragment:rl,envmap_common_pars_fragment:al,envmap_pars_fragment:ol,envmap_pars_vertex:ll,envmap_physical_pars_fragment:yl,envmap_vertex:cl,fog_vertex:hl,fog_pars_vertex:ul,fog_fragment:dl,fog_pars_fragment:fl,gradientmap_pars_fragment:pl,lightmap_fragment:ml,lightmap_pars_fragment:gl,lights_lambert_fragment:_l,lights_lambert_pars_fragment:xl,lights_pars_begin:vl,lights_toon_fragment:Ml,lights_toon_pars_fragment:Sl,lights_phong_fragment:bl,lights_phong_pars_fragment:El,lights_physical_fragment:Tl,lights_physical_pars_fragment:wl,lights_fragment_begin:Al,lights_fragment_maps:Rl,lights_fragment_end:Cl,logdepthbuf_fragment:Pl,logdepthbuf_pars_fragment:Ll,logdepthbuf_pars_vertex:Il,logdepthbuf_vertex:Ul,map_fragment:Dl,map_pars_fragment:Nl,map_particle_fragment:Fl,map_particle_pars_fragment:Ol,metalnessmap_fragment:Bl,metalnessmap_pars_fragment:zl,morphcolor_vertex:Gl,morphnormal_vertex:Hl,morphtarget_pars_vertex:kl,morphtarget_vertex:Wl,normal_fragment_begin:Vl,normal_fragment_maps:Xl,normal_pars_fragment:ql,normal_pars_vertex:Yl,normal_vertex:Zl,normalmap_pars_fragment:Jl,clearcoat_normal_fragment_begin:$l,clearcoat_normal_fragment_maps:Kl,clearcoat_pars_fragment:Ql,iridescence_pars_fragment:jl,opaque_fragment:tc,packing:ec,premultiplied_alpha_fragment:nc,project_vertex:ic,dithering_fragment:sc,dithering_pars_fragment:rc,roughnessmap_fragment:ac,roughnessmap_pars_fragment:oc,shadowmap_pars_fragment:lc,shadowmap_pars_vertex:cc,shadowmap_vertex:hc,shadowmask_pars_fragment:uc,skinbase_vertex:dc,skinning_pars_vertex:fc,skinning_vertex:pc,skinnormal_vertex:mc,specularmap_fragment:gc,specularmap_pars_fragment:_c,tonemapping_fragment:xc,tonemapping_pars_fragment:vc,transmission_fragment:yc,transmission_pars_fragment:Mc,uv_pars_fragment:Sc,uv_pars_vertex:bc,uv_vertex:Ec,worldpos_vertex:Tc,background_vert:wc,background_frag:Ac,backgroundCube_vert:Rc,backgroundCube_frag:Cc,cube_vert:Pc,cube_frag:Lc,depth_vert:Ic,depth_frag:Uc,distanceRGBA_vert:Dc,distanceRGBA_frag:Nc,equirect_vert:Fc,equirect_frag:Oc,linedashed_vert:Bc,linedashed_frag:zc,meshbasic_vert:Gc,meshbasic_frag:Hc,meshlambert_vert:kc,meshlambert_frag:Wc,meshmatcap_vert:Vc,meshmatcap_frag:Xc,meshnormal_vert:qc,meshnormal_frag:Yc,meshphong_vert:Zc,meshphong_frag:Jc,meshphysical_vert:$c,meshphysical_frag:Kc,meshtoon_vert:Qc,meshtoon_frag:jc,points_vert:th,points_frag:eh,shadow_vert:nh,shadow_frag:ih,sprite_vert:sh,sprite_frag:rh},ct={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ft(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ke={basic:{uniforms:be([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:be([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new qt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:be([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:be([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:be([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new qt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:be([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:be([ct.points,ct.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:be([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:be([ct.common,ct.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:be([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:be([ct.sprite,ct.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:be([ct.common,ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:be([ct.lights,ct.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};ke.physical={uniforms:be([ke.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Fi={r:0,b:0,g:0};function ah(s,r,o,l,c,h,d){let u=new qt(0),f=h===!0?0:1,p,m,g=null,_=0,y=null;function S(x,v){let A=!1,w=v.isScene===!0?v.background:null;if(w&&w.isTexture)w=(v.backgroundBlurriness>0?o:r).get(w);if(w===null)E(u,f);else if(w&&w.isColor)E(w,1),A=!0;let I=s.xr.getEnvironmentBlendMode();if(I==="additive")l.buffers.color.setClear(0,0,0,1,d);else if(I==="alpha-blend")l.buffers.color.setClear(0,0,0,0,d);if(s.autoClear||A)s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil);if(w&&(w.isCubeTexture||w.mapping===306)){if(m===void 0)m=new Zt(new je(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Wn(ke.backgroundCube.uniforms),vertexShader:ke.backgroundCube.vertexShader,fragmentShader:ke.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(O,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(m);if(m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,m.material.toneMapped=Qt.getTransfer(w.colorSpace)!=="srgb",g!==w||_!==w.version||y!==s.toneMapping)m.material.needsUpdate=!0,g=w,_=w.version,y=s.toneMapping;m.layers.enableAll(),x.unshift(m,m.geometry,m.material,0,0,null)}else if(w&&w.isTexture){if(p===void 0)p=new Zt(new Xi(2,2),new Qe({name:"BackgroundMaterial",uniforms:Wn(ke.background.uniforms),vertexShader:ke.background.vertexShader,fragmentShader:ke.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(p);if(p.material.uniforms.t2D.value=w,p.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,p.material.toneMapped=Qt.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(p.material.uniforms.uvTransform.value.copy(w.matrix),g!==w||_!==w.version||y!==s.toneMapping)p.material.needsUpdate=!0,g=w,_=w.version,y=s.toneMapping;p.layers.enableAll(),x.unshift(p,p.geometry,p.material,0,0,null)}}function E(x,v){x.getRGB(Fi,ha(s)),l.buffers.color.setClear(Fi.r,Fi.g,Fi.b,v,d)}return{getClearColor:function(){return u},setClearColor:function(x,v=1){u.set(x),f=v,E(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(x){f=x,E(u,f)},render:S}}function oh(s,r,o,l){let c=s.getParameter(s.MAX_VERTEX_ATTRIBS),h=l.isWebGL2?null:r.get("OES_vertex_array_object"),d=l.isWebGL2||h!==null,u={},f=x(null),p=f,m=!1;function g(U,q,V,rt,Z){let J=!1;if(d){let nt=E(rt,V,q);if(p!==nt)p=nt,y(p.object);if(J=v(U,rt,V,Z),J)A(U,rt,V,Z)}else{let nt=q.wireframe===!0;if(p.geometry!==rt.id||p.program!==V.id||p.wireframe!==nt)p.geometry=rt.id,p.program=V.id,p.wireframe=nt,J=!0}if(Z!==null)o.update(Z,s.ELEMENT_ARRAY_BUFFER);if(J||m){if(m=!1,K(U,q,V,rt),Z!==null)s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,o.get(Z).buffer)}}function _(){if(l.isWebGL2)return s.createVertexArray();return h.createVertexArrayOES()}function y(U){if(l.isWebGL2)return s.bindVertexArray(U);return h.bindVertexArrayOES(U)}function S(U){if(l.isWebGL2)return s.deleteVertexArray(U);return h.deleteVertexArrayOES(U)}function E(U,q,V){let rt=V.wireframe===!0,Z=u[U.id];if(Z===void 0)Z={},u[U.id]=Z;let J=Z[q.id];if(J===void 0)J={},Z[q.id]=J;let nt=J[rt];if(nt===void 0)nt=x(_()),J[rt]=nt;return nt}function x(U){let q=[],V=[],rt=[];for(let Z=0;Z<c;Z++)q[Z]=0,V[Z]=0,rt[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:V,attributeDivisors:rt,object:U,attributes:{},index:null}}function v(U,q,V,rt){let Z=p.attributes,J=q.attributes,nt=0,lt=V.getAttributes();for(let pt in lt)if(lt[pt].location>=0){let j=Z[pt],ht=J[pt];if(ht===void 0){if(pt==="instanceMatrix"&&U.instanceMatrix)ht=U.instanceMatrix;if(pt==="instanceColor"&&U.instanceColor)ht=U.instanceColor}if(j===void 0)return!0;if(j.attribute!==ht)return!0;if(ht&&j.data!==ht.data)return!0;nt++}if(p.attributesNum!==nt)return!0;if(p.index!==rt)return!0;return!1}function A(U,q,V,rt){let Z={},J=q.attributes,nt=0,lt=V.getAttributes();for(let pt in lt)if(lt[pt].location>=0){let j=J[pt];if(j===void 0){if(pt==="instanceMatrix"&&U.instanceMatrix)j=U.instanceMatrix;if(pt==="instanceColor"&&U.instanceColor)j=U.instanceColor}let ht={};if(ht.attribute=j,j&&j.data)ht.data=j.data;Z[pt]=ht,nt++}p.attributes=Z,p.attributesNum=nt,p.index=rt}function w(){let U=p.newAttributes;for(let q=0,V=U.length;q<V;q++)U[q]=0}function I(U){O(U,0)}function O(U,q){let V=p.newAttributes,rt=p.enabledAttributes,Z=p.attributeDivisors;if(V[U]=1,rt[U]===0)s.enableVertexAttribArray(U),rt[U]=1;if(Z[U]!==q)(l.isWebGL2?s:r.get("ANGLE_instanced_arrays"))[l.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,q),Z[U]=q}function L(){let U=p.newAttributes,q=p.enabledAttributes;for(let V=0,rt=q.length;V<rt;V++)if(q[V]!==U[V])s.disableVertexAttribArray(V),q[V]=0}function F(U,q,V,rt,Z,J,nt){if(nt===!0)s.vertexAttribIPointer(U,q,V,Z,J);else s.vertexAttribPointer(U,q,V,rt,Z,J)}function K(U,q,V,rt){if(l.isWebGL2===!1&&(U.isInstancedMesh||rt.isInstancedBufferGeometry)){if(r.get("ANGLE_instanced_arrays")===null)return}w();let Z=rt.attributes,J=V.getAttributes(),nt=q.defaultAttributeValues;for(let lt in J){let pt=J[lt];if(pt.location>=0){let X=Z[lt];if(X===void 0){if(lt==="instanceMatrix"&&U.instanceMatrix)X=U.instanceMatrix;if(lt==="instanceColor"&&U.instanceColor)X=U.instanceColor}if(X!==void 0){let j=X.normalized,ht=X.itemSize,Ct=o.get(X);if(Ct===void 0)continue;let{buffer:At,type:vt,bytesPerElement:Wt}=Ct,Yt=l.isWebGL2===!0&&(vt===s.INT||vt===s.UNSIGNED_INT||X.gpuType===1013);if(X.isInterleavedBufferAttribute){let N=X.data,ve=N.stride,Vt=X.offset;if(N.isInstancedInterleavedBuffer){for(let Mt=0;Mt<pt.locationSize;Mt++)O(pt.location+Mt,N.meshPerAttribute);if(U.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0)rt._maxInstanceCount=N.meshPerAttribute*N.count}else for(let Mt=0;Mt<pt.locationSize;Mt++)I(pt.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,At);for(let Mt=0;Mt<pt.locationSize;Mt++)F(pt.location+Mt,ht/pt.locationSize,vt,j,ve*Wt,(Vt+ht/pt.locationSize*Mt)*Wt,Yt)}else{if(X.isInstancedBufferAttribute){for(let N=0;N<pt.locationSize;N++)O(pt.location+N,X.meshPerAttribute);if(U.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0)rt._maxInstanceCount=X.meshPerAttribute*X.count}else for(let N=0;N<pt.locationSize;N++)I(pt.location+N);s.bindBuffer(s.ARRAY_BUFFER,At);for(let N=0;N<pt.locationSize;N++)F(pt.location+N,ht/pt.locationSize,vt,j,ht*Wt,ht/pt.locationSize*N*Wt,Yt)}}else if(nt!==void 0){let j=nt[lt];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(pt.location,j);break;case 3:s.vertexAttrib3fv(pt.location,j);break;case 4:s.vertexAttrib4fv(pt.location,j);break;default:s.vertexAttrib1fv(pt.location,j)}}}}L()}function W(){Y();for(let U in u){let q=u[U];for(let V in q){let rt=q[V];for(let Z in rt)S(rt[Z].object),delete rt[Z];delete q[V]}delete u[U]}}function b(U){if(u[U.id]===void 0)return;let q=u[U.id];for(let V in q){let rt=q[V];for(let Z in rt)S(rt[Z].object),delete rt[Z];delete q[V]}delete u[U.id]}function R(U){for(let q in u){let V=u[q];if(V[U.id]===void 0)continue;let rt=V[U.id];for(let Z in rt)S(rt[Z].object),delete rt[Z];delete V[U.id]}}function Y(){if(st(),m=!0,p===f)return;p=f,y(p.object)}function st(){f.geometry=null,f.program=null,f.wireframe=!1}return{setup:g,reset:Y,resetDefaultState:st,dispose:W,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:w,enableAttribute:I,disableUnusedAttributes:L}}function lh(s,r,o,l){let c=l.isWebGL2,h;function d(m){h=m}function u(m,g){s.drawArrays(h,m,g),o.update(g,h,1)}function f(m,g,_){if(_===0)return;let y,S;if(c)y=s,S="drawArraysInstanced";else if(y=r.get("ANGLE_instanced_arrays"),S="drawArraysInstancedANGLE",y===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[S](h,m,g,_),o.update(g,h,_)}function p(m,g,_){if(_===0)return;let y=r.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<_;S++)this.render(m[S],g[S]);else{y.multiDrawArraysWEBGL(h,m,0,g,0,_);let S=0;for(let E=0;E<_;E++)S+=g[E];o.update(S,h,1)}}this.setMode=d,this.render=u,this.renderInstances=f,this.renderMultiDraw=p}function ch(s,r,o){let l;function c(){if(l!==void 0)return l;if(r.has("EXT_texture_filter_anisotropic")===!0){let F=r.get("EXT_texture_filter_anisotropic");l=s.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(F){if(F==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";F="mediump"}if(F==="mediump"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",u=o.precision!==void 0?o.precision:"highp",f=h(u);if(f!==u)console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f;let p=d||r.has("WEBGL_draw_buffers"),m=o.logarithmicDepthBuffer===!0,g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),E=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,I=d||r.has("OES_texture_float"),O=w&&I,L=d?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:d,drawBuffers:p,getMaxAnisotropy:c,getMaxPrecision:h,precision:u,logarithmicDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:S,maxAttributes:E,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:A,vertexTextures:w,floatFragmentTextures:I,floatVertexTextures:O,maxSamples:L}}function hh(s){let r=this,o=null,l=0,c=!1,h=!1,d=new on,u=new Gt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let y=g.length!==0||_||l!==0||c;return c=_,l=g.length,y},this.beginShadows=function(){h=!0,m(null)},this.endShadows=function(){h=!1},this.setGlobalState=function(g,_){o=m(g,_,0)},this.setState=function(g,_,y){let{clippingPlanes:S,clipIntersection:E,clipShadows:x}=g,v=s.get(g);if(!c||S===null||S.length===0||h&&!x)if(h)m(null);else p();else{let A=h?0:l,w=A*4,I=v.clippingState||null;f.value=I,I=m(S,_,w,y);for(let O=0;O!==w;++O)I[O]=o[O];v.clippingState=I,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=A}};function p(){if(f.value!==o)f.value=o,f.needsUpdate=l>0;r.numPlanes=l,r.numIntersection=0}function m(g,_,y,S){let E=g!==null?g.length:0,x=null;if(E!==0){if(x=f.value,S!==!0||x===null){let v=y+E*4,A=_.matrixWorldInverse;if(u.getNormalMatrix(A),x===null||x.length<v)x=new Float32Array(v);for(let w=0,I=y;w!==E;++w,I+=4)d.copy(g[w]).applyMatrix4(A,u),d.normal.toArray(x,I),x[I+3]=d.constant}f.value=x,f.needsUpdate=!0}return r.numPlanes=E,r.numIntersection=0,x}}function uh(s){let r=new WeakMap;function o(d,u){if(u===303)d.mapping=301;else if(u===304)d.mapping=302;return d}function l(d){if(d&&d.isTexture){let u=d.mapping;if(u===303||u===304)if(r.has(d)){let f=r.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let p=new da(f.height);return p.fromEquirectangularTexture(s,d),r.set(d,p),d.addEventListener("dispose",c),o(p.texture,d.mapping)}else return null}}return d}function c(d){let u=d.target;u.removeEventListener("dispose",c);let f=r.get(u);if(f!==void 0)r.delete(u),f.dispose()}function h(){r=new WeakMap}return{get:l,dispose:h}}class Xs extends Ws{constructor(s=-1,r=1,o=1,l=-1,c=0.1,h=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=s,this.right=r,this.top=o,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(s,r){return super.copy(s,r),this.left=s.left,this.right=s.right,this.top=s.top,this.bottom=s.bottom,this.near=s.near,this.far=s.far,this.zoom=s.zoom,this.view=s.view===null?null:Object.assign({},s.view),this}setViewOffset(s,r,o,l,c,h){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=s,this.view.fullHeight=r,this.view.offsetX=o,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let s=(this.right-this.left)/(2*this.zoom),r=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,l=(this.top+this.bottom)/2,c=o-s,h=o+s,d=l+r,u=l-r;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=f*this.view.offsetX,h=c+f*this.view.width,d-=p*this.view.offsetY,u=d-p*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(s){let r=super.toJSON(s);if(r.object.zoom=this.zoom,r.object.left=this.left,r.object.right=this.right,r.object.top=this.top,r.object.bottom=this.bottom,r.object.near=this.near,r.object.far=this.far,this.view!==null)r.object.view=Object.assign({},this.view);return r}}var zn=4;var Pr=[0.125,0.215,0.35,0.446,0.526,0.582],vn=20,bs=new Xs,Lr=new qt,Es=null,Ts=0,ws=0,xn=(1+Math.sqrt(5))/2,Bn=1/xn,Ir=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,xn,Bn),new D(0,xn,-Bn),new D(Bn,0,xn),new D(-Bn,0,xn),new D(xn,Bn,0),new D(-xn,Bn,0)];class ai{constructor(s){this._renderer=s,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(s,r=0,o=0.1,l=100){Es=this._renderer.getRenderTarget(),Ts=this._renderer.getActiveCubeFace(),ws=this._renderer.getActiveMipmapLevel(),this._setSize(256);let c=this._allocateTargets();if(c.depthBuffer=!0,this._sceneToCubeUV(s,o,l,c),r>0)this._blur(c,0,0,r);return this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(s,r=null){return this._fromTexture(s,r)}fromCubemap(s,r=null){return this._fromTexture(s,r)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Nr(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Dr(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(s){this._lodMax=Math.floor(Math.log2(s)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let s=0;s<this._lodPlanes.length;s++)this._lodPlanes[s].dispose()}_cleanup(s){this._renderer.setRenderTarget(Es,Ts,ws),s.scissorTest=!1,Oi(s,0,0,s.width,s.height)}_fromTexture(s,r){if(s.mapping===301||s.mapping===302)this._setSize(s.image.length===0?16:s.image[0].width||s.image[0].image.width);else this._setSize(s.image.width/4);Es=this._renderer.getRenderTarget(),Ts=this._renderer.getActiveCubeFace(),ws=this._renderer.getActiveMipmapLevel();let o=r||this._allocateTargets();return this._textureToCubeUV(s,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){let s=3*Math.max(this._cubeSize,112),r=4*this._cubeSize,o={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},l=Ur(s,r,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==s||this._pingPongRenderTarget.height!==r){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Ur(s,r,o);let{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dh(c)),this._blurMaterial=fh(c,s,r)}return l}_compileMaterial(s){let r=new Zt(this._lodPlanes[0],s);this._renderer.compile(r,bs)}_sceneToCubeUV(s,r,o,l){let d=new Ee(90,1,r,o),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,{autoClear:m,toneMapping:g}=p;p.getClearColor(Lr),p.toneMapping=0,p.autoClear=!1;let _=new cn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),y=new Zt(new je,_),S=!1,E=s.background;if(E){if(E.isColor)_.color.copy(E),s.background=null,S=!0}else _.color.copy(Lr),S=!0;for(let x=0;x<6;x++){let v=x%3;if(v===0)d.up.set(0,u[x],0),d.lookAt(f[x],0,0);else if(v===1)d.up.set(0,0,u[x]),d.lookAt(0,f[x],0);else d.up.set(0,u[x],0),d.lookAt(0,0,f[x]);let A=this._cubeSize;if(Oi(l,v*A,x>2?A:0,A,A),p.setRenderTarget(l),S)p.render(y,d);p.render(s,d)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=g,p.autoClear=m,s.background=E}_textureToCubeUV(s,r){let o=this._renderer,l=s.mapping===301||s.mapping===302;if(l){if(this._cubemapMaterial===null)this._cubemapMaterial=Nr();this._cubemapMaterial.uniforms.flipEnvMap.value=s.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Dr();let c=l?this._cubemapMaterial:this._equirectMaterial,h=new Zt(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=s;let u=this._cubeSize;Oi(r,0,0,3*u,2*u),o.setRenderTarget(r),o.render(h,bs)}_applyPMREM(s){let r=this._renderer,o=r.autoClear;r.autoClear=!1;for(let l=1;l<this._lodPlanes.length;l++){let c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=Ir[(l-1)%Ir.length];this._blur(s,l-1,l,c,h)}r.autoClear=o}_blur(s,r,o,l,c){let h=this._pingPongRenderTarget;this._halfBlur(s,h,r,o,l,"latitudinal",c),this._halfBlur(h,s,o,o,l,"longitudinal",c)}_halfBlur(s,r,o,l,c,h,d){let u=this._renderer,f=this._blurMaterial;if(h!=="latitudinal"&&h!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new Zt(this._lodPlanes[l],f),g=f.uniforms,_=this._sizeLods[o]-1,y=isFinite(c)?Math.PI/(2*_):2*Math.PI/(2*vn-1),S=c/y,E=isFinite(c)?1+Math.floor(p*S):vn;if(E>vn)console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${vn}`);let x=[],v=0;for(let L=0;L<vn;++L){let F=L/S,K=Math.exp(-F*F/2);if(x.push(K),L===0)v+=K;else if(L<E)v+=2*K}for(let L=0;L<x.length;L++)x[L]=x[L]/v;if(g.envMap.value=s.texture,g.samples.value=E,g.weights.value=x,g.latitudinal.value=h==="latitudinal",d)g.poleAxis.value=d;let{_lodMax:A}=this;g.dTheta.value=y,g.mipInt.value=A-o;let w=this._sizeLods[l],I=3*w*(l>A-zn?l-A+zn:0),O=4*(this._cubeSize-w);Oi(r,I,O,3*w,2*w),u.setRenderTarget(r),u.render(m,bs)}}function dh(s){let r=[],o=[],l=[],c=s,h=s-zn+1+Pr.length;for(let d=0;d<h;d++){let u=Math.pow(2,c);o.push(u);let f=1/u;if(d>s-zn)f=Pr[d-s+zn-1];else if(d===0)f=0;l.push(f);let p=1/(u-2),m=-p,g=1+p,_=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,S=6,E=3,x=2,v=1,A=new Float32Array(E*S*y),w=new Float32Array(x*S*y),I=new Float32Array(v*S*y);for(let L=0;L<y;L++){let F=L%3*2/3-1,K=L>2?0:-1,W=[F,K,0,F+0.6666666666666666,K,0,F+0.6666666666666666,K+1,0,F,K,0,F+0.6666666666666666,K+1,0,F,K+1,0];A.set(W,E*S*L),w.set(_,x*S*L);let b=[L,L,L,L,L,L];I.set(b,v*S*L)}let O=new Ve;if(O.setAttribute("position",new Be(A,E)),O.setAttribute("uv",new Be(w,x)),O.setAttribute("faceIndex",new Be(I,v)),r.push(O),c>zn)c--}return{lodPlanes:r,sizeLods:o,sigmas:l}}function Ur(s,r,o){let l=new ln(s,r,o);return l.texture.mapping=306,l.texture.name="PMREM.cubeUv",l.scissorTest=!0,l}function Oi(s,r,o,l,c){s.viewport.set(r,o,l,c),s.scissor.set(r,o,l,c)}function fh(s,r,o){let l=new Float32Array(vn),c=new D(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:vn,CUBEUV_TEXEL_WIDTH:1/r,CUBEUV_TEXEL_HEIGHT:1/o,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:qs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Dr(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Nr(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function qs(){return`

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
	`}function ph(s){let r=new WeakMap,o=null;function l(u){if(u&&u.isTexture){let f=u.mapping,p=f===303||f===304,m=f===301||f===302;if(p||m)if(u.isRenderTargetTexture&&u.needsPMREMUpdate===!0){u.needsPMREMUpdate=!1;let g=r.get(u);if(o===null)o=new ai(s);return g=p?o.fromEquirectangular(u,g):o.fromCubemap(u,g),r.set(u,g),g.texture}else if(r.has(u))return r.get(u).texture;else{let g=u.image;if(p&&g&&g.height>0||m&&g&&c(g)){if(o===null)o=new ai(s);let _=p?o.fromEquirectangular(u):o.fromCubemap(u);return r.set(u,_),u.addEventListener("dispose",h),_.texture}else return null}}return u}function c(u){let f=0,p=6;for(let m=0;m<p;m++)if(u[m]!==void 0)f++;return f===p}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=r.get(f);if(p!==void 0)r.delete(f),p.dispose()}function d(){if(r=new WeakMap,o!==null)o.dispose(),o=null}return{get:l,dispose:d}}function mh(s){let r={};function o(l){if(r[l]!==void 0)return r[l];let c;switch(l){case"WEBGL_depth_texture":c=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=s.getExtension(l)}return r[l]=c,c}return{has:function(l){return o(l)!==null},init:function(l){if(l.isWebGL2)o("EXT_color_buffer_float"),o("WEBGL_clip_cull_distance");else o("WEBGL_depth_texture"),o("OES_texture_float"),o("OES_texture_half_float"),o("OES_texture_half_float_linear"),o("OES_standard_derivatives"),o("OES_element_index_uint"),o("OES_vertex_array_object"),o("ANGLE_instanced_arrays");o("OES_texture_float_linear"),o("EXT_color_buffer_half_float"),o("WEBGL_multisampled_render_to_texture")},get:function(l){let c=o(l);if(c===null)console.warn("THREE.WebGLRenderer: "+l+" extension not supported.");return c}}}function gh(s,r,o,l){let c={},h=new WeakMap;function d(g){let _=g.target;if(_.index!==null)r.remove(_.index);for(let S in _.attributes)r.remove(_.attributes[S]);for(let S in _.morphAttributes){let E=_.morphAttributes[S];for(let x=0,v=E.length;x<v;x++)r.remove(E[x])}_.removeEventListener("dispose",d),delete c[_.id];let y=h.get(_);if(y)r.remove(y),h.delete(_);if(l.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;o.memory.geometries--}function u(g,_){if(c[_.id]===!0)return _;return _.addEventListener("dispose",d),c[_.id]=!0,o.memory.geometries++,_}function f(g){let _=g.attributes;for(let S in _)r.update(_[S],s.ARRAY_BUFFER);let y=g.morphAttributes;for(let S in y){let E=y[S];for(let x=0,v=E.length;x<v;x++)r.update(E[x],s.ARRAY_BUFFER)}}function p(g){let _=[],y=g.index,S=g.attributes.position,E=0;if(y!==null){let A=y.array;E=y.version;for(let w=0,I=A.length;w<I;w+=3){let O=A[w+0],L=A[w+1],F=A[w+2];_.push(O,L,L,F,F,O)}}else if(S!==void 0){let A=S.array;E=S.version;for(let w=0,I=A.length/3-1;w<I;w+=3){let O=w+0,L=w+1,F=w+2;_.push(O,L,L,F,F,O)}}else return;let x=new((ra(_))?ks:Hs)(_,1);x.version=E;let v=h.get(g);if(v)r.remove(v);h.set(g,x)}function m(g){let _=h.get(g);if(_){let y=g.index;if(y!==null){if(_.version<y.version)p(g)}}else p(g);return h.get(g)}return{get:u,update:f,getWireframeAttribute:m}}function _h(s,r,o,l){let c=l.isWebGL2,h;function d(y){h=y}let u,f;function p(y){u=y.type,f=y.bytesPerElement}function m(y,S){s.drawElements(h,S,u,y*f),o.update(S,h,1)}function g(y,S,E){if(E===0)return;let x,v;if(c)x=s,v="drawElementsInstanced";else if(x=r.get("ANGLE_instanced_arrays"),v="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[v](h,S,u,y*f,E),o.update(S,h,E)}function _(y,S,E){if(E===0)return;let x=r.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<E;v++)this.render(y[v]/f,S[v]);else{x.multiDrawElementsWEBGL(h,S,0,u,y,0,E);let v=0;for(let A=0;A<E;A++)v+=S[A];o.update(v,h,1)}}this.setMode=d,this.setIndex=p,this.render=m,this.renderInstances=g,this.renderMultiDraw=_}function xh(s){let r={geometries:0,textures:0},o={frame:0,calls:0,triangles:0,points:0,lines:0};function l(h,d,u){switch(o.calls++,d){case s.TRIANGLES:o.triangles+=u*(h/3);break;case s.LINES:o.lines+=u*(h/2);break;case s.LINE_STRIP:o.lines+=u*(h-1);break;case s.LINE_LOOP:o.lines+=u*h;break;case s.POINTS:o.points+=u*h;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function c(){o.calls=0,o.triangles=0,o.points=0,o.lines=0}return{memory:r,render:o,programs:null,autoReset:!0,reset:c,update:l}}function vh(s,r){return s[0]-r[0]}function yh(s,r){return Math.abs(r[1])-Math.abs(s[1])}function Mh(s,r,o){let l={},c=new Float32Array(8),h=new WeakMap,d=new ie,u=[];for(let p=0;p<8;p++)u[p]=[p,0];function f(p,m,g){let _=p.morphTargetInfluences;if(r.isWebGL2===!0){let y=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,S=y!==void 0?y.length:0,E=h.get(m);if(E===void 0||E.count!==S){let U=function(){Y.dispose(),h.delete(m),m.removeEventListener("dispose",U)};if(E!==void 0)E.texture.dispose();let A=m.morphAttributes.position!==void 0,w=m.morphAttributes.normal!==void 0,I=m.morphAttributes.color!==void 0,O=m.morphAttributes.position||[],L=m.morphAttributes.normal||[],F=m.morphAttributes.color||[],K=0;if(A===!0)K=1;if(w===!0)K=2;if(I===!0)K=3;let W=m.attributes.position.count*K,b=1;if(W>r.maxTextureSize)b=Math.ceil(W/r.maxTextureSize),W=r.maxTextureSize;let R=new Float32Array(W*b*4*S),Y=new zs(R,W,b,S);Y.type=1015,Y.needsUpdate=!0;let st=K*4;for(let q=0;q<S;q++){let V=O[q],rt=L[q],Z=F[q],J=W*b*4*q;for(let nt=0;nt<V.count;nt++){let lt=nt*st;if(A===!0)d.fromBufferAttribute(V,nt),R[J+lt+0]=d.x,R[J+lt+1]=d.y,R[J+lt+2]=d.z,R[J+lt+3]=0;if(w===!0)d.fromBufferAttribute(rt,nt),R[J+lt+4]=d.x,R[J+lt+5]=d.y,R[J+lt+6]=d.z,R[J+lt+7]=0;if(I===!0)d.fromBufferAttribute(Z,nt),R[J+lt+8]=d.x,R[J+lt+9]=d.y,R[J+lt+10]=d.z,R[J+lt+11]=Z.itemSize===4?d.w:1}}E={count:S,texture:Y,size:new ft(W,b)},h.set(m,E),m.addEventListener("dispose",U)}let x=0;for(let A=0;A<_.length;A++)x+=_[A];let v=m.morphTargetsRelative?1:1-x;g.getUniforms().setValue(s,"morphTargetBaseInfluence",v),g.getUniforms().setValue(s,"morphTargetInfluences",_),g.getUniforms().setValue(s,"morphTargetsTexture",E.texture,o),g.getUniforms().setValue(s,"morphTargetsTextureSize",E.size)}else{let y=_===void 0?0:_.length,S=l[m.id];if(S===void 0||S.length!==y){S=[];for(let w=0;w<y;w++)S[w]=[w,0];l[m.id]=S}for(let w=0;w<y;w++){let I=S[w];I[0]=w,I[1]=_[w]}S.sort(yh);for(let w=0;w<8;w++)if(w<y&&S[w][1])u[w][0]=S[w][0],u[w][1]=S[w][1];else u[w][0]=Number.MAX_SAFE_INTEGER,u[w][1]=0;u.sort(vh);let E=m.morphAttributes.position,x=m.morphAttributes.normal,v=0;for(let w=0;w<8;w++){let I=u[w],O=I[0],L=I[1];if(O!==Number.MAX_SAFE_INTEGER&&L){if(E&&m.getAttribute("morphTarget"+w)!==E[O])m.setAttribute("morphTarget"+w,E[O]);if(x&&m.getAttribute("morphNormal"+w)!==x[O])m.setAttribute("morphNormal"+w,x[O]);c[w]=L,v+=L}else{if(E&&m.hasAttribute("morphTarget"+w)===!0)m.deleteAttribute("morphTarget"+w);if(x&&m.hasAttribute("morphNormal"+w)===!0)m.deleteAttribute("morphNormal"+w);c[w]=0}}let A=m.morphTargetsRelative?1:1-v;g.getUniforms().setValue(s,"morphTargetBaseInfluence",A),g.getUniforms().setValue(s,"morphTargetInfluences",c)}}return{update:f}}function Sh(s,r,o,l){let c=new WeakMap;function h(f){let p=l.render.frame,m=f.geometry,g=r.get(f,m);if(c.get(g)!==p)r.update(g),c.set(g,p);if(f.isInstancedMesh){if(f.hasEventListener("dispose",u)===!1)f.addEventListener("dispose",u);if(c.get(f)!==p){if(o.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null)o.update(f.instanceColor,s.ARRAY_BUFFER);c.set(f,p)}}if(f.isSkinnedMesh){let _=f.skeleton;if(c.get(_)!==p)_.update(),c.set(_,p)}return g}function d(){c=new WeakMap}function u(f){let p=f.target;if(p.removeEventListener("dispose",u),o.remove(p.instanceMatrix),p.instanceColor!==null)o.remove(p.instanceColor)}return{update:h,dispose:d}}class Ys extends we{constructor(s,r,o,l,c,h,d,u,f,p){if(p=p!==void 0?p:1026,p!==1026&&p!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(o===void 0&&p===1026)o=1014;if(o===void 0&&p===1027)o=1020;super(null,l,c,h,d,u,p,o,f);this.isDepthTexture=!0,this.image={width:s,height:r},this.magFilter=d!==void 0?d:1003,this.minFilter=u!==void 0?u:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(s){return super.copy(s),this.compareFunction=s.compareFunction,this}toJSON(s){let r=super.toJSON(s);if(this.compareFunction!==null)r.compareFunction=this.compareFunction;return r}}var pa=new we,ma=new Ys(1,1);ma.compareFunction=515;var ga=new zs,_a=new oa,xa=new Vs,Fr=[],Or=[],Br=new Float32Array(16),zr=new Float32Array(9),Gr=new Float32Array(4);function qn(s,r,o){let l=s[0];if(l<=0||l>0)return s;let c=r*o,h=Fr[c];if(h===void 0)h=new Float32Array(c),Fr[c]=h;if(r!==0){l.toArray(h,0);for(let d=1,u=0;d!==r;++d)u+=o,s[d].toArray(h,u)}return h}function ue(s,r){if(s.length!==r.length)return!1;for(let o=0,l=s.length;o<l;o++)if(s[o]!==r[o])return!1;return!0}function de(s,r){for(let o=0,l=r.length;o<l;o++)s[o]=r[o]}function qi(s,r){let o=Or[r];if(o===void 0)o=new Int32Array(r),Or[r]=o;for(let l=0;l!==r;++l)o[l]=s.allocateTextureUnit();return o}function bh(s,r){let o=this.cache;if(o[0]===r)return;s.uniform1f(this.addr,r),o[0]=r}function Eh(s,r){let o=this.cache;if(r.x!==void 0){if(o[0]!==r.x||o[1]!==r.y)s.uniform2f(this.addr,r.x,r.y),o[0]=r.x,o[1]=r.y}else{if(ue(o,r))return;s.uniform2fv(this.addr,r),de(o,r)}}function Th(s,r){let o=this.cache;if(r.x!==void 0){if(o[0]!==r.x||o[1]!==r.y||o[2]!==r.z)s.uniform3f(this.addr,r.x,r.y,r.z),o[0]=r.x,o[1]=r.y,o[2]=r.z}else if(r.r!==void 0){if(o[0]!==r.r||o[1]!==r.g||o[2]!==r.b)s.uniform3f(this.addr,r.r,r.g,r.b),o[0]=r.r,o[1]=r.g,o[2]=r.b}else{if(ue(o,r))return;s.uniform3fv(this.addr,r),de(o,r)}}function wh(s,r){let o=this.cache;if(r.x!==void 0){if(o[0]!==r.x||o[1]!==r.y||o[2]!==r.z||o[3]!==r.w)s.uniform4f(this.addr,r.x,r.y,r.z,r.w),o[0]=r.x,o[1]=r.y,o[2]=r.z,o[3]=r.w}else{if(ue(o,r))return;s.uniform4fv(this.addr,r),de(o,r)}}function Ah(s,r){let o=this.cache,l=r.elements;if(l===void 0){if(ue(o,r))return;s.uniformMatrix2fv(this.addr,!1,r),de(o,r)}else{if(ue(o,l))return;Gr.set(l),s.uniformMatrix2fv(this.addr,!1,Gr),de(o,l)}}function Rh(s,r){let o=this.cache,l=r.elements;if(l===void 0){if(ue(o,r))return;s.uniformMatrix3fv(this.addr,!1,r),de(o,r)}else{if(ue(o,l))return;zr.set(l),s.uniformMatrix3fv(this.addr,!1,zr),de(o,l)}}function Ch(s,r){let o=this.cache,l=r.elements;if(l===void 0){if(ue(o,r))return;s.uniformMatrix4fv(this.addr,!1,r),de(o,r)}else{if(ue(o,l))return;Br.set(l),s.uniformMatrix4fv(this.addr,!1,Br),de(o,l)}}function Ph(s,r){let o=this.cache;if(o[0]===r)return;s.uniform1i(this.addr,r),o[0]=r}function Lh(s,r){let o=this.cache;if(r.x!==void 0){if(o[0]!==r.x||o[1]!==r.y)s.uniform2i(this.addr,r.x,r.y),o[0]=r.x,o[1]=r.y}else{if(ue(o,r))return;s.uniform2iv(this.addr,r),de(o,r)}}function Ih(s,r){let o=this.cache;if(r.x!==void 0){if(o[0]!==r.x||o[1]!==r.y||o[2]!==r.z)s.uniform3i(this.addr,r.x,r.y,r.z),o[0]=r.x,o[1]=r.y,o[2]=r.z}else{if(ue(o,r))return;s.uniform3iv(this.addr,r),de(o,r)}}function Uh(s,r){let o=this.cache;if(r.x!==void 0){if(o[0]!==r.x||o[1]!==r.y||o[2]!==r.z||o[3]!==r.w)s.uniform4i(this.addr,r.x,r.y,r.z,r.w),o[0]=r.x,o[1]=r.y,o[2]=r.z,o[3]=r.w}else{if(ue(o,r))return;s.uniform4iv(this.addr,r),de(o,r)}}function Dh(s,r){let o=this.cache;if(o[0]===r)return;s.uniform1ui(this.addr,r),o[0]=r}function Nh(s,r){let o=this.cache;if(r.x!==void 0){if(o[0]!==r.x||o[1]!==r.y)s.uniform2ui(this.addr,r.x,r.y),o[0]=r.x,o[1]=r.y}else{if(ue(o,r))return;s.uniform2uiv(this.addr,r),de(o,r)}}function Fh(s,r){let o=this.cache;if(r.x!==void 0){if(o[0]!==r.x||o[1]!==r.y||o[2]!==r.z)s.uniform3ui(this.addr,r.x,r.y,r.z),o[0]=r.x,o[1]=r.y,o[2]=r.z}else{if(ue(o,r))return;s.uniform3uiv(this.addr,r),de(o,r)}}function Oh(s,r){let o=this.cache;if(r.x!==void 0){if(o[0]!==r.x||o[1]!==r.y||o[2]!==r.z||o[3]!==r.w)s.uniform4ui(this.addr,r.x,r.y,r.z,r.w),o[0]=r.x,o[1]=r.y,o[2]=r.z,o[3]=r.w}else{if(ue(o,r))return;s.uniform4uiv(this.addr,r),de(o,r)}}function Bh(s,r,o){let l=this.cache,c=o.allocateTextureUnit();if(l[0]!==c)s.uniform1i(this.addr,c),l[0]=c;let h=this.type===s.SAMPLER_2D_SHADOW?ma:pa;o.setTexture2D(r||h,c)}function zh(s,r,o){let l=this.cache,c=o.allocateTextureUnit();if(l[0]!==c)s.uniform1i(this.addr,c),l[0]=c;o.setTexture3D(r||_a,c)}function Gh(s,r,o){let l=this.cache,c=o.allocateTextureUnit();if(l[0]!==c)s.uniform1i(this.addr,c),l[0]=c;o.setTextureCube(r||xa,c)}function Hh(s,r,o){let l=this.cache,c=o.allocateTextureUnit();if(l[0]!==c)s.uniform1i(this.addr,c),l[0]=c;o.setTexture2DArray(r||ga,c)}function kh(s){switch(s){case 5126:return bh;case 35664:return Eh;case 35665:return Th;case 35666:return wh;case 35674:return Ah;case 35675:return Rh;case 35676:return Ch;case 5124:case 35670:return Ph;case 35667:case 35671:return Lh;case 35668:case 35672:return Ih;case 35669:case 35673:return Uh;case 5125:return Dh;case 36294:return Nh;case 36295:return Fh;case 36296:return Oh;case 35678:case 36198:case 36298:case 36306:case 35682:return Bh;case 35679:case 36299:case 36307:return zh;case 35680:case 36300:case 36308:case 36293:return Gh;case 36289:case 36303:case 36311:case 36292:return Hh}}function Wh(s,r){s.uniform1fv(this.addr,r)}function Vh(s,r){let o=qn(r,this.size,2);s.uniform2fv(this.addr,o)}function Xh(s,r){let o=qn(r,this.size,3);s.uniform3fv(this.addr,o)}function qh(s,r){let o=qn(r,this.size,4);s.uniform4fv(this.addr,o)}function Yh(s,r){let o=qn(r,this.size,4);s.uniformMatrix2fv(this.addr,!1,o)}function Zh(s,r){let o=qn(r,this.size,9);s.uniformMatrix3fv(this.addr,!1,o)}function Jh(s,r){let o=qn(r,this.size,16);s.uniformMatrix4fv(this.addr,!1,o)}function $h(s,r){s.uniform1iv(this.addr,r)}function Kh(s,r){s.uniform2iv(this.addr,r)}function Qh(s,r){s.uniform3iv(this.addr,r)}function jh(s,r){s.uniform4iv(this.addr,r)}function tu(s,r){s.uniform1uiv(this.addr,r)}function eu(s,r){s.uniform2uiv(this.addr,r)}function nu(s,r){s.uniform3uiv(this.addr,r)}function iu(s,r){s.uniform4uiv(this.addr,r)}function su(s,r,o){let l=this.cache,c=r.length,h=qi(o,c);if(!ue(l,h))s.uniform1iv(this.addr,h),de(l,h);for(let d=0;d!==c;++d)o.setTexture2D(r[d]||pa,h[d])}function ru(s,r,o){let l=this.cache,c=r.length,h=qi(o,c);if(!ue(l,h))s.uniform1iv(this.addr,h),de(l,h);for(let d=0;d!==c;++d)o.setTexture3D(r[d]||_a,h[d])}function au(s,r,o){let l=this.cache,c=r.length,h=qi(o,c);if(!ue(l,h))s.uniform1iv(this.addr,h),de(l,h);for(let d=0;d!==c;++d)o.setTextureCube(r[d]||xa,h[d])}function ou(s,r,o){let l=this.cache,c=r.length,h=qi(o,c);if(!ue(l,h))s.uniform1iv(this.addr,h),de(l,h);for(let d=0;d!==c;++d)o.setTexture2DArray(r[d]||ga,h[d])}function lu(s){switch(s){case 5126:return Wh;case 35664:return Vh;case 35665:return Xh;case 35666:return qh;case 35674:return Yh;case 35675:return Zh;case 35676:return Jh;case 5124:case 35670:return $h;case 35667:case 35671:return Kh;case 35668:case 35672:return Qh;case 35669:case 35673:return jh;case 5125:return tu;case 36294:return eu;case 36295:return nu;case 36296:return iu;case 35678:case 36198:case 36298:case 36306:case 35682:return su;case 35679:case 36299:case 36307:return ru;case 35680:case 36300:case 36308:case 36293:return au;case 36289:case 36303:case 36311:case 36292:return ou}}class va{constructor(s,r,o){this.id=s,this.addr=o,this.cache=[],this.type=r.type,this.setValue=kh(r.type)}}class ya{constructor(s,r,o){this.id=s,this.addr=o,this.cache=[],this.type=r.type,this.size=r.size,this.setValue=lu(r.type)}}class Ma{constructor(s){this.id=s,this.seq=[],this.map={}}setValue(s,r,o){let l=this.seq;for(let c=0,h=l.length;c!==h;++c){let d=l[c];d.setValue(s,r[d.id],o)}}}var As=/(\w+)(\])?(\[|\.)?/g;function Hr(s,r){s.seq.push(r),s.map[r.id]=r}function cu(s,r,o){let l=s.name,c=l.length;As.lastIndex=0;while(!0){let h=As.exec(l),d=As.lastIndex,u=h[1],f=h[2]==="]",p=h[3];if(f)u=u|0;if(p===void 0||p==="["&&d+2===c){Hr(o,p===void 0?new va(u,s,r):new ya(u,s,r));break}else{let g=o.map[u];if(g===void 0)g=new Ma(u),Hr(o,g);o=g}}}class ii{constructor(s,r){this.seq=[],this.map={};let o=s.getProgramParameter(r,s.ACTIVE_UNIFORMS);for(let l=0;l<o;++l){let c=s.getActiveUniform(r,l),h=s.getUniformLocation(r,c.name);cu(c,h,this)}}setValue(s,r,o,l){let c=this.map[r];if(c!==void 0)c.setValue(s,o,l)}setOptional(s,r,o){let l=r[o];if(l!==void 0)this.setValue(s,o,l)}static upload(s,r,o,l){for(let c=0,h=r.length;c!==h;++c){let d=r[c],u=o[d.id];if(u.needsUpdate!==!1)d.setValue(s,u.value,l)}}static seqWithValue(s,r){let o=[];for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(h.id in r)o.push(h)}return o}}function kr(s,r,o){let l=s.createShader(r);return s.shaderSource(l,o),s.compileShader(l),l}var hu=37297,uu=0;function du(s,r){let o=s.split(`
`),l=[],c=Math.max(r-6,0),h=Math.min(r+6,o.length);for(let d=c;d<h;d++){let u=d+1;l.push(`${u===r?">":" "} ${u}: ${o[d]}`)}return l.join(`
`)}function fu(s){let r=Qt.getPrimaries(Qt.workingColorSpace),o=Qt.getPrimaries(s),l;if(r===o)l="";else if(r==="p3"&&o==="rec709")l="LinearDisplayP3ToLinearSRGB";else if(r==="rec709"&&o==="p3")l="LinearSRGBToLinearDisplayP3";switch(s){case"srgb-linear":case"display-p3-linear":return[l,"LinearTransferOETF"];case"srgb":case"display-p3":return[l,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[l,"LinearTransferOETF"]}}function Wr(s,r,o){let l=s.getShaderParameter(r,s.COMPILE_STATUS),c=s.getShaderInfoLog(r).trim();if(l&&c==="")return"";let h=/ERROR: 0:(\d+)/.exec(c);if(h){let d=parseInt(h[1]);return o.toUpperCase()+`

`+c+`

`+du(s.getShaderSource(r),d)}else return c}function pu(s,r){let o=fu(r);return`vec4 ${s}( vec4 value ) { return ${o[0]}( ${o[1]}( value ) ); }`}function mu(s,r){let o;switch(r){case 1:o="Linear";break;case 2:o="Reinhard";break;case 3:o="OptimizedCineon";break;case 4:o="ACESFilmic";break;case 6:o="AgX";break;case 5:o="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",r),o="Linear"}return"vec3 "+s+"( vec3 color ) { return "+o+"ToneMapping( color ); }"}function gu(s){return[s.extensionDerivatives||!!s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Gn).join(`
`)}function _u(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gn).join(`
`)}function xu(s){let r=[];for(let o in s){let l=s[o];if(l===!1)continue;r.push("#define "+o+" "+l)}return r.join(`
`)}function vu(s,r){let o={},l=s.getProgramParameter(r,s.ACTIVE_ATTRIBUTES);for(let c=0;c<l;c++){let h=s.getActiveAttrib(r,c),d=h.name,u=1;if(h.type===s.FLOAT_MAT2)u=2;if(h.type===s.FLOAT_MAT3)u=3;if(h.type===s.FLOAT_MAT4)u=4;o[d]={type:h.type,location:s.getAttribLocation(r,d),locationSize:u}}return o}function Gn(s){return s!==""}function Vr(s,r){let o=r.numSpotLightShadows+r.numSpotLightMaps-r.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,r.numDirLights).replace(/NUM_SPOT_LIGHTS/g,r.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,r.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,o).replace(/NUM_RECT_AREA_LIGHTS/g,r.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,r.numPointLights).replace(/NUM_HEMI_LIGHTS/g,r.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,r.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,r.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,r.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,r.numPointLightShadows)}function Xr(s,r){return s.replace(/NUM_CLIPPING_PLANES/g,r.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,r.numClippingPlanes-r.numClipIntersection)}var yu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ns(s){return s.replace(yu,Su)}var Mu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Su(s,r){let o=Nt[r];if(o===void 0){let l=Mu.get(r);if(l!==void 0)o=Nt[l],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',r,l);else throw Error("Can not resolve #include <"+r+">")}return Ns(o)}var bu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qr(s){return s.replace(bu,Eu)}function Eu(s,r,o,l){let c="";for(let h=parseInt(r);h<parseInt(o);h++)c+=l.replace(/\[\s*i\s*\]/g,"[ "+h+" ]").replace(/UNROLLED_LOOP_INDEX/g,h);return c}function Yr(s){let r=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	`;if(s.isWebGL2)r+=`precision ${s.precision} sampler3D;
		precision ${s.precision} sampler2DArray;
		precision ${s.precision} sampler2DShadow;
		precision ${s.precision} samplerCubeShadow;
		precision ${s.precision} sampler2DArrayShadow;
		precision ${s.precision} isampler2D;
		precision ${s.precision} isampler3D;
		precision ${s.precision} isamplerCube;
		precision ${s.precision} isampler2DArray;
		precision ${s.precision} usampler2D;
		precision ${s.precision} usampler3D;
		precision ${s.precision} usamplerCube;
		precision ${s.precision} usampler2DArray;
		`;if(s.precision==="highp")r+=`
#define HIGH_PRECISION`;else if(s.precision==="mediump")r+=`
#define MEDIUM_PRECISION`;else if(s.precision==="lowp")r+=`
#define LOW_PRECISION`;return r}function Tu(s){let r="SHADOWMAP_TYPE_BASIC";if(s.shadowMapType===1)r="SHADOWMAP_TYPE_PCF";else if(s.shadowMapType===2)r="SHADOWMAP_TYPE_PCF_SOFT";else if(s.shadowMapType===3)r="SHADOWMAP_TYPE_VSM";return r}function wu(s){let r="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case 301:case 302:r="ENVMAP_TYPE_CUBE";break;case 306:r="ENVMAP_TYPE_CUBE_UV";break}return r}function Au(s){let r="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case 302:r="ENVMAP_MODE_REFRACTION";break}return r}function Ru(s){let r="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case 0:r="ENVMAP_BLENDING_MULTIPLY";break;case 1:r="ENVMAP_BLENDING_MIX";break;case 2:r="ENVMAP_BLENDING_ADD";break}return r}function Cu(s){let r=s.envMapCubeUVHeight;if(r===null)return null;let o=Math.log2(r)-2,l=1/r;return{texelWidth:1/(3*Math.max(Math.pow(2,o),112)),texelHeight:l,maxMip:o}}function Pu(s,r,o,l){let c=s.getContext(),{defines:h,vertexShader:d,fragmentShader:u}=o,f=Tu(o),p=wu(o),m=Au(o),g=Ru(o),_=Cu(o),y=o.isWebGL2?"":gu(o),S=_u(o),E=xu(h),x=c.createProgram(),v,A,w=o.glslVersion?"#version "+o.glslVersion+`
`:"";if(o.isRawShaderMaterial){if(v=["#define SHADER_TYPE "+o.shaderType,"#define SHADER_NAME "+o.shaderName,E].filter(Gn).join(`
`),v.length>0)v+=`
`;if(A=[y,"#define SHADER_TYPE "+o.shaderType,"#define SHADER_NAME "+o.shaderName,E].filter(Gn).join(`
`),A.length>0)A+=`
`}else v=[Yr(o),"#define SHADER_TYPE "+o.shaderType,"#define SHADER_NAME "+o.shaderName,E,o.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",o.batching?"#define USE_BATCHING":"",o.instancing?"#define USE_INSTANCING":"",o.instancingColor?"#define USE_INSTANCING_COLOR":"",o.useFog&&o.fog?"#define USE_FOG":"",o.useFog&&o.fogExp2?"#define FOG_EXP2":"",o.map?"#define USE_MAP":"",o.envMap?"#define USE_ENVMAP":"",o.envMap?"#define "+m:"",o.lightMap?"#define USE_LIGHTMAP":"",o.aoMap?"#define USE_AOMAP":"",o.bumpMap?"#define USE_BUMPMAP":"",o.normalMap?"#define USE_NORMALMAP":"",o.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",o.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",o.displacementMap?"#define USE_DISPLACEMENTMAP":"",o.emissiveMap?"#define USE_EMISSIVEMAP":"",o.anisotropy?"#define USE_ANISOTROPY":"",o.anisotropyMap?"#define USE_ANISOTROPYMAP":"",o.clearcoatMap?"#define USE_CLEARCOATMAP":"",o.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",o.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",o.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",o.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",o.specularMap?"#define USE_SPECULARMAP":"",o.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",o.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",o.roughnessMap?"#define USE_ROUGHNESSMAP":"",o.metalnessMap?"#define USE_METALNESSMAP":"",o.alphaMap?"#define USE_ALPHAMAP":"",o.alphaHash?"#define USE_ALPHAHASH":"",o.transmission?"#define USE_TRANSMISSION":"",o.transmissionMap?"#define USE_TRANSMISSIONMAP":"",o.thicknessMap?"#define USE_THICKNESSMAP":"",o.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",o.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",o.mapUv?"#define MAP_UV "+o.mapUv:"",o.alphaMapUv?"#define ALPHAMAP_UV "+o.alphaMapUv:"",o.lightMapUv?"#define LIGHTMAP_UV "+o.lightMapUv:"",o.aoMapUv?"#define AOMAP_UV "+o.aoMapUv:"",o.emissiveMapUv?"#define EMISSIVEMAP_UV "+o.emissiveMapUv:"",o.bumpMapUv?"#define BUMPMAP_UV "+o.bumpMapUv:"",o.normalMapUv?"#define NORMALMAP_UV "+o.normalMapUv:"",o.displacementMapUv?"#define DISPLACEMENTMAP_UV "+o.displacementMapUv:"",o.metalnessMapUv?"#define METALNESSMAP_UV "+o.metalnessMapUv:"",o.roughnessMapUv?"#define ROUGHNESSMAP_UV "+o.roughnessMapUv:"",o.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+o.anisotropyMapUv:"",o.clearcoatMapUv?"#define CLEARCOATMAP_UV "+o.clearcoatMapUv:"",o.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+o.clearcoatNormalMapUv:"",o.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+o.clearcoatRoughnessMapUv:"",o.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+o.iridescenceMapUv:"",o.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+o.iridescenceThicknessMapUv:"",o.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+o.sheenColorMapUv:"",o.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+o.sheenRoughnessMapUv:"",o.specularMapUv?"#define SPECULARMAP_UV "+o.specularMapUv:"",o.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+o.specularColorMapUv:"",o.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+o.specularIntensityMapUv:"",o.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+o.transmissionMapUv:"",o.thicknessMapUv?"#define THICKNESSMAP_UV "+o.thicknessMapUv:"",o.vertexTangents&&o.flatShading===!1?"#define USE_TANGENT":"",o.vertexColors?"#define USE_COLOR":"",o.vertexAlphas?"#define USE_COLOR_ALPHA":"",o.vertexUv1s?"#define USE_UV1":"",o.vertexUv2s?"#define USE_UV2":"",o.vertexUv3s?"#define USE_UV3":"",o.pointsUvs?"#define USE_POINTS_UV":"",o.flatShading?"#define FLAT_SHADED":"",o.skinning?"#define USE_SKINNING":"",o.morphTargets?"#define USE_MORPHTARGETS":"",o.morphNormals&&o.flatShading===!1?"#define USE_MORPHNORMALS":"",o.morphColors&&o.isWebGL2?"#define USE_MORPHCOLORS":"",o.morphTargetsCount>0&&o.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",o.morphTargetsCount>0&&o.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+o.morphTextureStride:"",o.morphTargetsCount>0&&o.isWebGL2?"#define MORPHTARGETS_COUNT "+o.morphTargetsCount:"",o.doubleSided?"#define DOUBLE_SIDED":"",o.flipSided?"#define FLIP_SIDED":"",o.shadowMapEnabled?"#define USE_SHADOWMAP":"",o.shadowMapEnabled?"#define "+f:"",o.sizeAttenuation?"#define USE_SIZEATTENUATION":"",o.numLightProbes>0?"#define USE_LIGHT_PROBES":"",o.useLegacyLights?"#define LEGACY_LIGHTS":"",o.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",o.logarithmicDepthBuffer&&o.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Gn).join(`
`),A=[y,Yr(o),"#define SHADER_TYPE "+o.shaderType,"#define SHADER_NAME "+o.shaderName,E,o.useFog&&o.fog?"#define USE_FOG":"",o.useFog&&o.fogExp2?"#define FOG_EXP2":"",o.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",o.map?"#define USE_MAP":"",o.matcap?"#define USE_MATCAP":"",o.envMap?"#define USE_ENVMAP":"",o.envMap?"#define "+p:"",o.envMap?"#define "+m:"",o.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",o.lightMap?"#define USE_LIGHTMAP":"",o.aoMap?"#define USE_AOMAP":"",o.bumpMap?"#define USE_BUMPMAP":"",o.normalMap?"#define USE_NORMALMAP":"",o.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",o.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",o.emissiveMap?"#define USE_EMISSIVEMAP":"",o.anisotropy?"#define USE_ANISOTROPY":"",o.anisotropyMap?"#define USE_ANISOTROPYMAP":"",o.clearcoat?"#define USE_CLEARCOAT":"",o.clearcoatMap?"#define USE_CLEARCOATMAP":"",o.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",o.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",o.iridescence?"#define USE_IRIDESCENCE":"",o.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",o.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",o.specularMap?"#define USE_SPECULARMAP":"",o.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",o.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",o.roughnessMap?"#define USE_ROUGHNESSMAP":"",o.metalnessMap?"#define USE_METALNESSMAP":"",o.alphaMap?"#define USE_ALPHAMAP":"",o.alphaTest?"#define USE_ALPHATEST":"",o.alphaHash?"#define USE_ALPHAHASH":"",o.sheen?"#define USE_SHEEN":"",o.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",o.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",o.transmission?"#define USE_TRANSMISSION":"",o.transmissionMap?"#define USE_TRANSMISSIONMAP":"",o.thicknessMap?"#define USE_THICKNESSMAP":"",o.vertexTangents&&o.flatShading===!1?"#define USE_TANGENT":"",o.vertexColors||o.instancingColor?"#define USE_COLOR":"",o.vertexAlphas?"#define USE_COLOR_ALPHA":"",o.vertexUv1s?"#define USE_UV1":"",o.vertexUv2s?"#define USE_UV2":"",o.vertexUv3s?"#define USE_UV3":"",o.pointsUvs?"#define USE_POINTS_UV":"",o.gradientMap?"#define USE_GRADIENTMAP":"",o.flatShading?"#define FLAT_SHADED":"",o.doubleSided?"#define DOUBLE_SIDED":"",o.flipSided?"#define FLIP_SIDED":"",o.shadowMapEnabled?"#define USE_SHADOWMAP":"",o.shadowMapEnabled?"#define "+f:"",o.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",o.numLightProbes>0?"#define USE_LIGHT_PROBES":"",o.useLegacyLights?"#define LEGACY_LIGHTS":"",o.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",o.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",o.logarithmicDepthBuffer&&o.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",o.toneMapping!==0?"#define TONE_MAPPING":"",o.toneMapping!==0?Nt.tonemapping_pars_fragment:"",o.toneMapping!==0?mu("toneMapping",o.toneMapping):"",o.dithering?"#define DITHERING":"",o.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,pu("linearToOutputTexel",o.outputColorSpace),o.useDepthPacking?"#define DEPTH_PACKING "+o.depthPacking:"",`
`].filter(Gn).join(`
`);if(d=Ns(d),d=Vr(d,o),d=Xr(d,o),u=Ns(u),u=Vr(u,o),u=Xr(u,o),d=qr(d),u=qr(u),o.isWebGL2&&o.isRawShaderMaterial!==!0)w=`#version 300 es
`,v=[S,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,A=["precision mediump sampler2DArray;","#define varying in",o.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",o.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A;let I=w+v+d,O=w+A+u,L=kr(c,c.VERTEX_SHADER,I),F=kr(c,c.FRAGMENT_SHADER,O);if(c.attachShader(x,L),c.attachShader(x,F),o.index0AttributeName!==void 0)c.bindAttribLocation(x,0,o.index0AttributeName);else if(o.morphTargets===!0)c.bindAttribLocation(x,0,"position");c.linkProgram(x);function K(Y){if(s.debug.checkShaderErrors){let st=c.getProgramInfoLog(x).trim(),U=c.getShaderInfoLog(L).trim(),q=c.getShaderInfoLog(F).trim(),V=!0,rt=!0;if(c.getProgramParameter(x,c.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError==="function")s.debug.onShaderError(c,x,L,F);else{let Z=Wr(c,L,"vertex"),J=Wr(c,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(x,c.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+st+`
`+Z+`
`+J)}else if(st!=="")console.warn("THREE.WebGLProgram: Program Info Log:",st);else if(U===""||q==="")rt=!1;if(rt)Y.diagnostics={runnable:V,programLog:st,vertexShader:{log:U,prefix:v},fragmentShader:{log:q,prefix:A}}}c.deleteShader(L),c.deleteShader(F),W=new ii(c,x),b=vu(c,x)}let W;this.getUniforms=function(){if(W===void 0)K(this);return W};let b;this.getAttributes=function(){if(b===void 0)K(this);return b};let R=o.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=c.getProgramParameter(x,hu);return R},this.destroy=function(){l.releaseStatesOfProgram(this),c.deleteProgram(x),this.program=void 0},this.type=o.shaderType,this.name=o.shaderName,this.id=uu++,this.cacheKey=r,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=F,this}var Lu=0;class Sa{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(s){let{vertexShader:r,fragmentShader:o}=s,l=this._getShaderStage(r),c=this._getShaderStage(o),h=this._getShaderCacheForMaterial(s);if(h.has(l)===!1)h.add(l),l.usedTimes++;if(h.has(c)===!1)h.add(c),c.usedTimes++;return this}remove(s){let r=this.materialCache.get(s);for(let o of r)if(o.usedTimes--,o.usedTimes===0)this.shaderCache.delete(o.code);return this.materialCache.delete(s),this}getVertexShaderID(s){return this._getShaderStage(s.vertexShader).id}getFragmentShaderID(s){return this._getShaderStage(s.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(s){let r=this.materialCache,o=r.get(s);if(o===void 0)o=new Set,r.set(s,o);return o}_getShaderStage(s){let r=this.shaderCache,o=r.get(s);if(o===void 0)o=new ba(s),r.set(s,o);return o}}class ba{constructor(s){this.id=Lu++,this.code=s,this.usedTimes=0}}function Iu(s,r,o,l,c,h,d){let u=new Gs,f=new Sa,p=new Set,m=[],{isWebGL2:g,logarithmicDepthBuffer:_,vertexTextures:y,precision:S}=c,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){if(p.add(b),b===0)return"uv";return`uv${b}`}function v(b,R,Y,st,U){let q=st.fog,V=U.geometry,rt=b.isMeshStandardMaterial?st.environment:null,Z=(b.isMeshStandardMaterial?o:r).get(b.envMap||rt),J=!!Z&&Z.mapping===306?Z.image.height:null,nt=E[b.type];if(b.precision!==null){if(S=c.getMaxPrecision(b.precision),S!==b.precision)console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",S,"instead.")}let lt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pt=lt!==void 0?lt.length:0,X=0;if(V.morphAttributes.position!==void 0)X=1;if(V.morphAttributes.normal!==void 0)X=2;if(V.morphAttributes.color!==void 0)X=3;let j,ht,Ct,At;if(nt){let ne=ke[nt];j=ne.vertexShader,ht=ne.fragmentShader}else j=b.vertexShader,ht=b.fragmentShader,f.update(b),Ct=f.getVertexShaderID(b),At=f.getFragmentShaderID(b);let vt=s.getRenderTarget(),Wt=U.isInstancedMesh===!0,Yt=U.isBatchedMesh===!0,N=!!b.map,ve=!!b.matcap,Vt=!!Z,Mt=!!b.aoMap,wt=!!b.lightMap,Xt=!!b.bumpMap,Ut=!!b.normalMap,Bt=!!b.displacementMap,C=!!b.emissiveMap,M=!!b.metalnessMap,H=!!b.roughnessMap,it=b.anisotropy>0,Q=b.clearcoat>0,tt=b.iridescence>0,Et=b.sheen>0,ut=b.transmission>0,mt=it&&!!b.anisotropyMap,St=Q&&!!b.clearcoatMap,Dt=Q&&!!b.clearcoatNormalMap,et=Q&&!!b.clearcoatRoughnessMap,ce=tt&&!!b.iridescenceMap,Ht=tt&&!!b.iridescenceThicknessMap,Pt=Et&&!!b.sheenColorMap,gt=Et&&!!b.sheenRoughnessMap,_t=!!b.specularMap,kt=!!b.specularColorMap,jt=!!b.specularIntensityMap,Ft=ut&&!!b.transmissionMap,re=ut&&!!b.thicknessMap,te=!!b.gradientMap,P=!!b.alphaMap,at=b.alphaTest>0,ot=!!b.alphaHash,xt=!!b.extensions,bt=0;if(b.toneMapped){if(vt===null||vt.isXRRenderTarget===!0)bt=s.toneMapping}let $t={isWebGL2:g,shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:ht,defines:b.defines,customVertexShaderID:Ct,customFragmentShaderID:At,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:S,batching:Yt,instancing:Wt,instancingColor:Wt&&U.instanceColor!==null,supportsVertexTextures:y,outputColorSpace:vt===null?s.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:"srgb-linear",alphaToCoverage:!!b.alphaToCoverage,map:N,matcap:ve,envMap:Vt,envMapMode:Vt&&Z.mapping,envMapCubeUVHeight:J,aoMap:Mt,lightMap:wt,bumpMap:Xt,normalMap:Ut,displacementMap:y&&Bt,emissiveMap:C,normalMapObjectSpace:Ut&&b.normalMapType===1,normalMapTangentSpace:Ut&&b.normalMapType===0,metalnessMap:M,roughnessMap:H,anisotropy:it,anisotropyMap:mt,clearcoat:Q,clearcoatMap:St,clearcoatNormalMap:Dt,clearcoatRoughnessMap:et,iridescence:tt,iridescenceMap:ce,iridescenceThicknessMap:Ht,sheen:Et,sheenColorMap:Pt,sheenRoughnessMap:gt,specularMap:_t,specularColorMap:kt,specularIntensityMap:jt,transmission:ut,transmissionMap:Ft,thicknessMap:re,gradientMap:te,opaque:b.transparent===!1&&b.blending===1&&b.alphaToCoverage===!1,alphaMap:P,alphaTest:at,alphaHash:ot,combine:b.combine,mapUv:N&&x(b.map.channel),aoMapUv:Mt&&x(b.aoMap.channel),lightMapUv:wt&&x(b.lightMap.channel),bumpMapUv:Xt&&x(b.bumpMap.channel),normalMapUv:Ut&&x(b.normalMap.channel),displacementMapUv:Bt&&x(b.displacementMap.channel),emissiveMapUv:C&&x(b.emissiveMap.channel),metalnessMapUv:M&&x(b.metalnessMap.channel),roughnessMapUv:H&&x(b.roughnessMap.channel),anisotropyMapUv:mt&&x(b.anisotropyMap.channel),clearcoatMapUv:St&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:gt&&x(b.sheenRoughnessMap.channel),specularMapUv:_t&&x(b.specularMap.channel),specularColorMapUv:kt&&x(b.specularColorMap.channel),specularIntensityMapUv:jt&&x(b.specularIntensityMap.channel),transmissionMapUv:Ft&&x(b.transmissionMap.channel),thicknessMapUv:re&&x(b.thicknessMap.channel),alphaMapUv:P&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ut||it),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(N||P),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:X,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:N&&b.map.isVideoTexture===!0&&Qt.getTransfer(b.map.colorSpace)==="srgb",premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===2,flipSided:b.side===1,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:xt&&b.extensions.derivatives===!0,extensionFragDepth:xt&&b.extensions.fragDepth===!0,extensionDrawBuffers:xt&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&b.extensions.clipCullDistance===!0&&l.has("WEBGL_clip_cull_distance"),extensionMultiDraw:xt&&b.extensions.multiDraw===!0&&l.has("WEBGL_multi_draw"),rendererExtensionFragDepth:g||l.has("EXT_frag_depth"),rendererExtensionDrawBuffers:g||l.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:g||l.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:l.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $t.vertexUv1s=p.has(1),$t.vertexUv2s=p.has(2),$t.vertexUv3s=p.has(3),p.clear(),$t}function A(b){let R=[];if(b.shaderID)R.push(b.shaderID);else R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let Y in b.defines)R.push(Y),R.push(b.defines[Y]);if(b.isRawShaderMaterial===!1)w(R,b),I(R,b),R.push(s.outputColorSpace);return R.push(b.customProgramCacheKey),R.join()}function w(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapCubeUVHeight),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.morphAttributeCount),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbes),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function I(b,R){if(u.disableAll(),R.isWebGL2)u.enable(0);if(R.supportsVertexTextures)u.enable(1);if(R.instancing)u.enable(2);if(R.instancingColor)u.enable(3);if(R.matcap)u.enable(4);if(R.envMap)u.enable(5);if(R.normalMapObjectSpace)u.enable(6);if(R.normalMapTangentSpace)u.enable(7);if(R.clearcoat)u.enable(8);if(R.iridescence)u.enable(9);if(R.alphaTest)u.enable(10);if(R.vertexColors)u.enable(11);if(R.vertexAlphas)u.enable(12);if(R.vertexUv1s)u.enable(13);if(R.vertexUv2s)u.enable(14);if(R.vertexUv3s)u.enable(15);if(R.vertexTangents)u.enable(16);if(R.anisotropy)u.enable(17);if(R.alphaHash)u.enable(18);if(R.batching)u.enable(19);if(b.push(u.mask),u.disableAll(),R.fog)u.enable(0);if(R.useFog)u.enable(1);if(R.flatShading)u.enable(2);if(R.logarithmicDepthBuffer)u.enable(3);if(R.skinning)u.enable(4);if(R.morphTargets)u.enable(5);if(R.morphNormals)u.enable(6);if(R.morphColors)u.enable(7);if(R.premultipliedAlpha)u.enable(8);if(R.shadowMapEnabled)u.enable(9);if(R.useLegacyLights)u.enable(10);if(R.doubleSided)u.enable(11);if(R.flipSided)u.enable(12);if(R.useDepthPacking)u.enable(13);if(R.dithering)u.enable(14);if(R.transmission)u.enable(15);if(R.sheen)u.enable(16);if(R.opaque)u.enable(17);if(R.pointsUvs)u.enable(18);if(R.decodeVideoTexture)u.enable(19);if(R.alphaToCoverage)u.enable(20);b.push(u.mask)}function O(b){let R=E[b.type],Y;if(R){let st=ke[R];Y=Mo.clone(st.uniforms)}else Y=b.uniforms;return Y}function L(b,R){let Y;for(let st=0,U=m.length;st<U;st++){let q=m[st];if(q.cacheKey===R){Y=q,++Y.usedTimes;break}}if(Y===void 0)Y=new Pu(s,R,b,h),m.push(Y);return Y}function F(b){if(--b.usedTimes===0){let R=m.indexOf(b);m[R]=m[m.length-1],m.pop(),b.destroy()}}function K(b){f.remove(b)}function W(){f.dispose()}return{getParameters:v,getProgramCacheKey:A,getUniforms:O,acquireProgram:L,releaseProgram:F,releaseShaderCache:K,programs:m,dispose:W}}function Uu(){let s=new WeakMap;function r(h){let d=s.get(h);if(d===void 0)d={},s.set(h,d);return d}function o(h){s.delete(h)}function l(h,d,u){s.get(h)[d]=u}function c(){s=new WeakMap}return{get:r,remove:o,update:l,dispose:c}}function Du(s,r){if(s.groupOrder!==r.groupOrder)return s.groupOrder-r.groupOrder;else if(s.renderOrder!==r.renderOrder)return s.renderOrder-r.renderOrder;else if(s.material.id!==r.material.id)return s.material.id-r.material.id;else if(s.z!==r.z)return s.z-r.z;else return s.id-r.id}function Zr(s,r){if(s.groupOrder!==r.groupOrder)return s.groupOrder-r.groupOrder;else if(s.renderOrder!==r.renderOrder)return s.renderOrder-r.renderOrder;else if(s.z!==r.z)return r.z-s.z;else return s.id-r.id}function Jr(){let s=[],r=0,o=[],l=[],c=[];function h(){r=0,o.length=0,l.length=0,c.length=0}function d(g,_,y,S,E,x){let v=s[r];if(v===void 0)v={id:g.id,object:g,geometry:_,material:y,groupOrder:S,renderOrder:g.renderOrder,z:E,group:x},s[r]=v;else v.id=g.id,v.object=g,v.geometry=_,v.material=y,v.groupOrder=S,v.renderOrder=g.renderOrder,v.z=E,v.group=x;return r++,v}function u(g,_,y,S,E,x){let v=d(g,_,y,S,E,x);if(y.transmission>0)l.push(v);else if(y.transparent===!0)c.push(v);else o.push(v)}function f(g,_,y,S,E,x){let v=d(g,_,y,S,E,x);if(y.transmission>0)l.unshift(v);else if(y.transparent===!0)c.unshift(v);else o.unshift(v)}function p(g,_){if(o.length>1)o.sort(g||Du);if(l.length>1)l.sort(_||Zr);if(c.length>1)c.sort(_||Zr)}function m(){for(let g=r,_=s.length;g<_;g++){let y=s[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:o,transmissive:l,transparent:c,init:h,push:u,unshift:f,finish:m,sort:p}}function Nu(){let s=new WeakMap;function r(l,c){let h=s.get(l),d;if(h===void 0)d=new Jr,s.set(l,[d]);else if(c>=h.length)d=new Jr,h.push(d);else d=h[c];return d}function o(){s=new WeakMap}return{get:r,dispose:o}}function Fu(){let s={};return{get:function(r){if(s[r.id]!==void 0)return s[r.id];let o;switch(r.type){case"DirectionalLight":o={direction:new D,color:new qt};break;case"SpotLight":o={position:new D,direction:new D,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":o={position:new D,color:new qt,distance:0,decay:0};break;case"HemisphereLight":o={direction:new D,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":o={color:new qt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[r.id]=o,o}}}function Ou(){let s={};return{get:function(r){if(s[r.id]!==void 0)return s[r.id];let o;switch(r.type){case"DirectionalLight":o={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":o={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":o={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1000};break}return s[r.id]=o,o}}}var Bu=0;function zu(s,r){return(r.castShadow?2:0)-(s.castShadow?2:0)+(r.map?1:0)-(s.map?1:0)}function Gu(s,r){let o=new Fu,l=Ou(),c={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)c.probe.push(new D);let h=new D,d=new le,u=new le;function f(m,g){let _=0,y=0,S=0;for(let Y=0;Y<9;Y++)c.probe[Y].set(0,0,0);let E=0,x=0,v=0,A=0,w=0,I=0,O=0,L=0,F=0,K=0,W=0;m.sort(zu);let b=g===!0?Math.PI:1;for(let Y=0,st=m.length;Y<st;Y++){let U=m[Y],{color:q,intensity:V,distance:rt}=U,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)_+=q.r*V*b,y+=q.g*V*b,S+=q.b*V*b;else if(U.isLightProbe){for(let J=0;J<9;J++)c.probe[J].addScaledVector(U.sh.coefficients[J],V);W++}else if(U.isDirectionalLight){let J=o.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*b),U.castShadow){let nt=U.shadow,lt=l.get(U);lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,c.directionalShadow[E]=lt,c.directionalShadowMap[E]=Z,c.directionalShadowMatrix[E]=U.shadow.matrix,I++}c.directional[E]=J,E++}else if(U.isSpotLight){let J=o.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(q).multiplyScalar(V*b),J.distance=rt,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,c.spot[v]=J;let nt=U.shadow;if(U.map){if(c.spotLightMap[F]=U.map,F++,nt.updateMatrices(U),U.castShadow)K++}if(c.spotLightMatrix[v]=nt.matrix,U.castShadow){let lt=l.get(U);lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,c.spotShadow[v]=lt,c.spotShadowMap[v]=Z,L++}v++}else if(U.isRectAreaLight){let J=o.get(U);J.color.copy(q).multiplyScalar(V),J.halfWidth.set(U.width*0.5,0,0),J.halfHeight.set(0,U.height*0.5,0),c.rectArea[A]=J,A++}else if(U.isPointLight){let J=o.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*b),J.distance=U.distance,J.decay=U.decay,U.castShadow){let nt=U.shadow,lt=l.get(U);lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,lt.shadowCameraNear=nt.camera.near,lt.shadowCameraFar=nt.camera.far,c.pointShadow[x]=lt,c.pointShadowMap[x]=Z,c.pointShadowMatrix[x]=U.shadow.matrix,O++}c.point[x]=J,x++}else if(U.isHemisphereLight){let J=o.get(U);J.skyColor.copy(U.color).multiplyScalar(V*b),J.groundColor.copy(U.groundColor).multiplyScalar(V*b),c.hemi[w]=J,w++}}if(A>0)if(r.isWebGL2)if(s.has("OES_texture_float_linear")===!0)c.rectAreaLTC1=ct.LTC_FLOAT_1,c.rectAreaLTC2=ct.LTC_FLOAT_2;else c.rectAreaLTC1=ct.LTC_HALF_1,c.rectAreaLTC2=ct.LTC_HALF_2;else if(s.has("OES_texture_float_linear")===!0)c.rectAreaLTC1=ct.LTC_FLOAT_1,c.rectAreaLTC2=ct.LTC_FLOAT_2;else if(s.has("OES_texture_half_float_linear")===!0)c.rectAreaLTC1=ct.LTC_HALF_1,c.rectAreaLTC2=ct.LTC_HALF_2;else console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.");c.ambient[0]=_,c.ambient[1]=y,c.ambient[2]=S;let R=c.hash;if(R.directionalLength!==E||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==A||R.hemiLength!==w||R.numDirectionalShadows!==I||R.numPointShadows!==O||R.numSpotShadows!==L||R.numSpotMaps!==F||R.numLightProbes!==W)c.directional.length=E,c.spot.length=v,c.rectArea.length=A,c.point.length=x,c.hemi.length=w,c.directionalShadow.length=I,c.directionalShadowMap.length=I,c.pointShadow.length=O,c.pointShadowMap.length=O,c.spotShadow.length=L,c.spotShadowMap.length=L,c.directionalShadowMatrix.length=I,c.pointShadowMatrix.length=O,c.spotLightMatrix.length=L+F-K,c.spotLightMap.length=F,c.numSpotLightShadowsWithMaps=K,c.numLightProbes=W,R.directionalLength=E,R.pointLength=x,R.spotLength=v,R.rectAreaLength=A,R.hemiLength=w,R.numDirectionalShadows=I,R.numPointShadows=O,R.numSpotShadows=L,R.numSpotMaps=F,R.numLightProbes=W,c.version=Bu++}function p(m,g){let _=0,y=0,S=0,E=0,x=0,v=g.matrixWorldInverse;for(let A=0,w=m.length;A<w;A++){let I=m[A];if(I.isDirectionalLight){let O=c.directional[_];O.direction.setFromMatrixPosition(I.matrixWorld),h.setFromMatrixPosition(I.target.matrixWorld),O.direction.sub(h),O.direction.transformDirection(v),_++}else if(I.isSpotLight){let O=c.spot[S];O.position.setFromMatrixPosition(I.matrixWorld),O.position.applyMatrix4(v),O.direction.setFromMatrixPosition(I.matrixWorld),h.setFromMatrixPosition(I.target.matrixWorld),O.direction.sub(h),O.direction.transformDirection(v),S++}else if(I.isRectAreaLight){let O=c.rectArea[E];O.position.setFromMatrixPosition(I.matrixWorld),O.position.applyMatrix4(v),u.identity(),d.copy(I.matrixWorld),d.premultiply(v),u.extractRotation(d),O.halfWidth.set(I.width*0.5,0,0),O.halfHeight.set(0,I.height*0.5,0),O.halfWidth.applyMatrix4(u),O.halfHeight.applyMatrix4(u),E++}else if(I.isPointLight){let O=c.point[y];O.position.setFromMatrixPosition(I.matrixWorld),O.position.applyMatrix4(v),y++}else if(I.isHemisphereLight){let O=c.hemi[x];O.direction.setFromMatrixPosition(I.matrixWorld),O.direction.transformDirection(v),x++}}}return{setup:f,setupView:p,state:c}}function $r(s,r){let o=new Gu(s,r),l=[],c=[];function h(){l.length=0,c.length=0}function d(g){l.push(g)}function u(g){c.push(g)}function f(g){o.setup(l,g)}function p(g){o.setupView(l,g)}return{init:h,state:{lightsArray:l,shadowsArray:c,lights:o},setupLights:f,setupLightsView:p,pushLight:d,pushShadow:u}}function Hu(s,r){let o=new WeakMap;function l(h,d=0){let u=o.get(h),f;if(u===void 0)f=new $r(s,r),o.set(h,[f]);else if(d>=u.length)f=new $r(s,r),u.push(f);else f=u[d];return f}function c(){o=new WeakMap}return{get:l,dispose:c}}class Ea extends Xn{constructor(s){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(s)}copy(s){return super.copy(s),this.depthPacking=s.depthPacking,this.map=s.map,this.alphaMap=s.alphaMap,this.displacementMap=s.displacementMap,this.displacementScale=s.displacementScale,this.displacementBias=s.displacementBias,this.wireframe=s.wireframe,this.wireframeLinewidth=s.wireframeLinewidth,this}}class Ta extends Xn{constructor(s){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(s)}copy(s){return super.copy(s),this.map=s.map,this.alphaMap=s.alphaMap,this.displacementMap=s.displacementMap,this.displacementScale=s.displacementScale,this.displacementBias=s.displacementBias,this}}var ku=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wu=`uniform sampler2D shadow_pass;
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
}`;function Vu(s,r,o){let l=new Vi,c=new ft,h=new ft,d=new ie,u=new Ea({depthPacking:3201}),f=new Ta,p={},m=o.maxTextureSize,g={[0]:1,[1]:0,[2]:2},_=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:ku,fragmentShader:Wu}),y=_.clone();y.defines.HORIZONTAL_PASS=1;let S=new Ve;S.setAttribute("position",new Be(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let E=new Zt(S,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(L,F,K){if(x.enabled===!1)return;if(x.autoUpdate===!1&&x.needsUpdate===!1)return;if(L.length===0)return;let W=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(0),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let st=v!==3&&this.type===3,U=v===3&&this.type!==3;for(let q=0,V=L.length;q<V;q++){let rt=L[q],Z=rt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;c.copy(Z.mapSize);let J=Z.getFrameExtents();if(c.multiply(J),h.copy(Z.mapSize),c.x>m||c.y>m){if(c.x>m)h.x=Math.floor(m/J.x),c.x=h.x*J.x,Z.mapSize.x=h.x;if(c.y>m)h.y=Math.floor(m/J.y),c.y=h.y*J.y,Z.mapSize.y=h.y}if(Z.map===null||st===!0||U===!0){let lt=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(Z.map!==null)Z.map.dispose();Z.map=new ln(c.x,c.y,lt),Z.map.texture.name=rt.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();let nt=Z.getViewportCount();for(let lt=0;lt<nt;lt++){let pt=Z.getViewport(lt);d.set(h.x*pt.x,h.y*pt.y,h.x*pt.z,h.y*pt.w),Y.viewport(d),Z.updateMatrices(rt,lt),l=Z.getFrustum(),I(F,K,Z.camera,rt,this.type)}if(Z.isPointLightShadow!==!0&&this.type===3)A(Z,K);Z.needsUpdate=!1}v=this.type,x.needsUpdate=!1,s.setRenderTarget(W,b,R)};function A(L,F){let K=r.update(E);if(_.defines.VSM_SAMPLES!==L.blurSamples)_.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0;if(L.mapPass===null)L.mapPass=new ln(c.x,c.y);_.uniforms.shadow_pass.value=L.map.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(F,null,K,_,E,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value=L.mapSize,y.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(F,null,K,y,E,null)}function w(L,F,K,W){let b=null,R=K.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(R!==void 0)b=R;else if(b=K.isPointLight===!0?f:u,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let Y=b.uuid,st=F.uuid,U=p[Y];if(U===void 0)U={},p[Y]=U;let q=U[st];if(q===void 0)q=b.clone(),U[st]=q,F.addEventListener("dispose",O);b=q}if(b.visible=F.visible,b.wireframe=F.wireframe,W===3)b.side=F.shadowSide!==null?F.shadowSide:F.side;else b.side=F.shadowSide!==null?F.shadowSide:g[F.side];if(b.alphaMap=F.alphaMap,b.alphaTest=F.alphaTest,b.map=F.map,b.clipShadows=F.clipShadows,b.clippingPlanes=F.clippingPlanes,b.clipIntersection=F.clipIntersection,b.displacementMap=F.displacementMap,b.displacementScale=F.displacementScale,b.displacementBias=F.displacementBias,b.wireframeLinewidth=F.wireframeLinewidth,b.linewidth=F.linewidth,K.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=s.properties.get(b);Y.light=K}return b}function I(L,F,K,W,b){if(L.visible===!1)return;if(L.layers.test(F.layers)&&(L.isMesh||L.isLine||L.isPoints)){if((L.castShadow||L.receiveShadow&&b===3)&&(!L.frustumCulled||l.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld);let st=r.update(L),U=L.material;if(Array.isArray(U)){let q=st.groups;for(let V=0,rt=q.length;V<rt;V++){let Z=q[V],J=U[Z.materialIndex];if(J&&J.visible){let nt=w(L,J,W,b);L.onBeforeShadow(s,L,F,K,st,nt,Z),s.renderBufferDirect(K,null,st,nt,L,Z),L.onAfterShadow(s,L,F,K,st,nt,Z)}}}else if(U.visible){let q=w(L,U,W,b);L.onBeforeShadow(s,L,F,K,st,q,null),s.renderBufferDirect(K,null,st,q,L,null),L.onAfterShadow(s,L,F,K,st,q,null)}}}let Y=L.children;for(let st=0,U=Y.length;st<U;st++)I(Y[st],F,K,W,b)}function O(L){L.target.removeEventListener("dispose",O);for(let K in p){let W=p[K],b=L.target.uuid;if(b in W)W[b].dispose(),delete W[b]}}}function Xu(s,r,o){let l=o.isWebGL2;function c(){let P=!1,at=new ie,ot=null,xt=new ie(0,0,0,0);return{setMask:function(bt){if(ot!==bt&&!P)s.colorMask(bt,bt,bt,bt),ot=bt},setLocked:function(bt){P=bt},setClear:function(bt,$t,ne,fe,Pe){if(Pe===!0)bt*=fe,$t*=fe,ne*=fe;if(at.set(bt,$t,ne,fe),xt.equals(at)===!1)s.clearColor(bt,$t,ne,fe),xt.copy(at)},reset:function(){P=!1,ot=null,xt.set(-1,0,0,0)}}}function h(){let P=!1,at=null,ot=null,xt=null;return{setTest:function(bt){if(bt)Wt(s.DEPTH_TEST);else Yt(s.DEPTH_TEST)},setMask:function(bt){if(at!==bt&&!P)s.depthMask(bt),at=bt},setFunc:function(bt){if(ot!==bt){switch(bt){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=bt}},setLocked:function(bt){P=bt},setClear:function(bt){if(xt!==bt)s.clearDepth(bt),xt=bt},reset:function(){P=!1,at=null,ot=null,xt=null}}}function d(){let P=!1,at=null,ot=null,xt=null,bt=null,$t=null,ne=null,fe=null,Pe=null;return{setTest:function(Jt){if(!P)if(Jt)Wt(s.STENCIL_TEST);else Yt(s.STENCIL_TEST)},setMask:function(Jt){if(at!==Jt&&!P)s.stencilMask(Jt),at=Jt},setFunc:function(Jt,Ge,He){if(ot!==Jt||xt!==Ge||bt!==He)s.stencilFunc(Jt,Ge,He),ot=Jt,xt=Ge,bt=He},setOp:function(Jt,Ge,He){if($t!==Jt||ne!==Ge||fe!==He)s.stencilOp(Jt,Ge,He),$t=Jt,ne=Ge,fe=He},setLocked:function(Jt){P=Jt},setClear:function(Jt){if(Pe!==Jt)s.clearStencil(Jt),Pe=Jt},reset:function(){P=!1,at=null,ot=null,xt=null,bt=null,$t=null,ne=null,fe=null,Pe=null}}}let u=new c,f=new h,p=new d,m=new WeakMap,g=new WeakMap,_={},y={},S=new WeakMap,E=[],x=null,v=!1,A=null,w=null,I=null,O=null,L=null,F=null,K=null,W=new qt(0,0,0),b=0,R=!1,Y=null,st=null,U=null,q=null,V=null,rt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,J=0,nt=s.getParameter(s.VERSION);if(nt.indexOf("WebGL")!==-1)J=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Z=J>=1;else if(nt.indexOf("OpenGL ES")!==-1)J=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Z=J>=2;let lt=null,pt={},X=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),ht=new ie().fromArray(X),Ct=new ie().fromArray(j);function At(P,at,ot,xt){let bt=new Uint8Array(4),$t=s.createTexture();s.bindTexture(P,$t),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<ot;ne++)if(l&&(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY))s.texImage3D(at,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,bt);else s.texImage2D(at+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return $t}let vt={};if(vt[s.TEXTURE_2D]=At(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=At(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),l)vt[s.TEXTURE_2D_ARRAY]=At(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=At(s.TEXTURE_3D,s.TEXTURE_3D,1,1);u.setClear(0,0,0,1),f.setClear(1),p.setClear(0),Wt(s.DEPTH_TEST),f.setFunc(3),Bt(!1),C(1),Wt(s.CULL_FACE),Xt(0);function Wt(P){if(_[P]!==!0)s.enable(P),_[P]=!0}function Yt(P){if(_[P]!==!1)s.disable(P),_[P]=!1}function N(P,at){if(y[P]!==at){if(s.bindFramebuffer(P,at),y[P]=at,l){if(P===s.DRAW_FRAMEBUFFER)y[s.FRAMEBUFFER]=at;if(P===s.FRAMEBUFFER)y[s.DRAW_FRAMEBUFFER]=at}return!0}return!1}function ve(P,at){let ot=E,xt=!1;if(P){if(ot=S.get(at),ot===void 0)ot=[],S.set(at,ot);if(P.isWebGLMultipleRenderTargets){let bt=P.texture;if(ot.length!==bt.length||ot[0]!==s.COLOR_ATTACHMENT0){for(let $t=0,ne=bt.length;$t<ne;$t++)ot[$t]=s.COLOR_ATTACHMENT0+$t;ot.length=bt.length,xt=!0}}else if(ot[0]!==s.COLOR_ATTACHMENT0)ot[0]=s.COLOR_ATTACHMENT0,xt=!0}else if(ot[0]!==s.BACK)ot[0]=s.BACK,xt=!0;if(xt)if(o.isWebGL2)s.drawBuffers(ot);else r.get("WEBGL_draw_buffers").drawBuffersWEBGL(ot)}function Vt(P){if(x!==P)return s.useProgram(P),x=P,!0;return!1}let Mt={[100]:s.FUNC_ADD,[101]:s.FUNC_SUBTRACT,[102]:s.FUNC_REVERSE_SUBTRACT};if(l)Mt[103]=s.MIN,Mt[104]=s.MAX;else{let P=r.get("EXT_blend_minmax");if(P!==null)Mt[103]=P.MIN_EXT,Mt[104]=P.MAX_EXT}let wt={[200]:s.ZERO,[201]:s.ONE,[202]:s.SRC_COLOR,[204]:s.SRC_ALPHA,[210]:s.SRC_ALPHA_SATURATE,[208]:s.DST_COLOR,[206]:s.DST_ALPHA,[203]:s.ONE_MINUS_SRC_COLOR,[205]:s.ONE_MINUS_SRC_ALPHA,[209]:s.ONE_MINUS_DST_COLOR,[207]:s.ONE_MINUS_DST_ALPHA,[211]:s.CONSTANT_COLOR,[212]:s.ONE_MINUS_CONSTANT_COLOR,[213]:s.CONSTANT_ALPHA,[214]:s.ONE_MINUS_CONSTANT_ALPHA};function Xt(P,at,ot,xt,bt,$t,ne,fe,Pe,Jt){if(P===0){if(v===!0)Yt(s.BLEND),v=!1;return}if(v===!1)Wt(s.BLEND),v=!0;if(P!==5){if(P!==A||Jt!==R){if(w!==100||L!==100)s.blendEquation(s.FUNC_ADD),w=100,L=100;if(Jt)switch(P){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}I=null,O=null,F=null,K=null,W.set(0,0,0),b=0,A=P,R=Jt}return}if(bt=bt||at,$t=$t||ot,ne=ne||xt,at!==w||bt!==L)s.blendEquationSeparate(Mt[at],Mt[bt]),w=at,L=bt;if(ot!==I||xt!==O||$t!==F||ne!==K)s.blendFuncSeparate(wt[ot],wt[xt],wt[$t],wt[ne]),I=ot,O=xt,F=$t,K=ne;if(fe.equals(W)===!1||Pe!==b)s.blendColor(fe.r,fe.g,fe.b,Pe),W.copy(fe),b=Pe;A=P,R=!1}function Ut(P,at){P.side===2?Yt(s.CULL_FACE):Wt(s.CULL_FACE);let ot=P.side===1;if(at)ot=!ot;Bt(ot),P.blending===1&&P.transparent===!1?Xt(0):Xt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),f.setFunc(P.depthFunc),f.setTest(P.depthTest),f.setMask(P.depthWrite),u.setMask(P.colorWrite);let xt=P.stencilWrite;if(p.setTest(xt),xt)p.setMask(P.stencilWriteMask),p.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),p.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);H(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Wt(s.SAMPLE_ALPHA_TO_COVERAGE):Yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(P){if(Y!==P){if(P)s.frontFace(s.CW);else s.frontFace(s.CCW);Y=P}}function C(P){if(P!==0){if(Wt(s.CULL_FACE),P!==st)if(P===1)s.cullFace(s.BACK);else if(P===2)s.cullFace(s.FRONT);else s.cullFace(s.FRONT_AND_BACK)}else Yt(s.CULL_FACE);st=P}function M(P){if(P!==U){if(Z)s.lineWidth(P);U=P}}function H(P,at,ot){if(P){if(Wt(s.POLYGON_OFFSET_FILL),q!==at||V!==ot)s.polygonOffset(at,ot),q=at,V=ot}else Yt(s.POLYGON_OFFSET_FILL)}function it(P){if(P)Wt(s.SCISSOR_TEST);else Yt(s.SCISSOR_TEST)}function Q(P){if(P===void 0)P=s.TEXTURE0+rt-1;if(lt!==P)s.activeTexture(P),lt=P}function tt(P,at,ot){if(ot===void 0)if(lt===null)ot=s.TEXTURE0+rt-1;else ot=lt;let xt=pt[ot];if(xt===void 0)xt={type:void 0,texture:void 0},pt[ot]=xt;if(xt.type!==P||xt.texture!==at){if(lt!==ot)s.activeTexture(ot),lt=ot;s.bindTexture(P,at||vt[P]),xt.type=P,xt.texture=at}}function Et(){let P=pt[lt];if(P!==void 0&&P.type!==void 0)s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function ut(){try{s.compressedTexImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function mt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function St(){try{s.texSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function et(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ce(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ht(){try{s.texStorage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pt(){try{s.texStorage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _t(){try{s.texImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function kt(P){if(ht.equals(P)===!1)s.scissor(P.x,P.y,P.z,P.w),ht.copy(P)}function jt(P){if(Ct.equals(P)===!1)s.viewport(P.x,P.y,P.z,P.w),Ct.copy(P)}function Ft(P,at){let ot=g.get(at);if(ot===void 0)ot=new WeakMap,g.set(at,ot);let xt=ot.get(P);if(xt===void 0)xt=s.getUniformBlockIndex(at,P.name),ot.set(P,xt)}function re(P,at){let xt=g.get(at).get(P);if(m.get(at)!==xt)s.uniformBlockBinding(at,xt,P.__bindingPointIndex),m.set(at,xt)}function te(){if(s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),l===!0)s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null);s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},lt=null,pt={},y={},S=new WeakMap,E=[],x=null,v=!1,A=null,w=null,I=null,O=null,L=null,F=null,K=null,W=new qt(0,0,0),b=0,R=!1,Y=null,st=null,U=null,q=null,V=null,ht.set(0,0,s.canvas.width,s.canvas.height),Ct.set(0,0,s.canvas.width,s.canvas.height),u.reset(),f.reset(),p.reset()}return{buffers:{color:u,depth:f,stencil:p},enable:Wt,disable:Yt,bindFramebuffer:N,drawBuffers:ve,useProgram:Vt,setBlending:Xt,setMaterial:Ut,setFlipSided:Bt,setCullFace:C,setLineWidth:M,setPolygonOffset:H,setScissorTest:it,activeTexture:Q,bindTexture:tt,unbindTexture:Et,compressedTexImage2D:ut,compressedTexImage3D:mt,texImage2D:gt,texImage3D:_t,updateUBOMapping:Ft,uniformBlockBinding:re,texStorage2D:Ht,texStorage3D:Pt,texSubImage2D:St,texSubImage3D:Dt,compressedTexSubImage2D:et,compressedTexSubImage3D:ce,scissor:kt,viewport:jt,reset:te}}function qu(s,r,o,l,c,h,d){let u=c.isWebGL2,f=r.has("WEBGL_multisampled_render_to_texture")?r.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap,g,_=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function S(C,M){return y?new OffscreenCanvas(C,M):Hi("canvas")}function E(C,M,H,it){let Q=1;if(C.width>it||C.height>it)Q=it/Math.max(C.width,C.height);if(Q<1||M===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let tt=M?Ds:Math.floor,Et=tt(Q*C.width),ut=tt(Q*C.height);if(g===void 0)g=S(Et,ut);let mt=H?S(Et,ut):g;return mt.width=Et,mt.height=ut,mt.getContext("2d").drawImage(C,0,0,Et,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Et+"x"+ut+")."),mt}else{if("data"in C)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+").");return C}return C}function x(C){return ur(C.width)&&ur(C.height)}function v(C){if(u)return!1;return C.wrapS!==1001||C.wrapT!==1001||C.minFilter!==1003&&C.minFilter!==1006}function A(C,M){return C.generateMipmaps&&M&&C.minFilter!==1003&&C.minFilter!==1006}function w(C){s.generateMipmap(C)}function I(C,M,H,it,Q=!1){if(u===!1)return M;if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=M;if(M===s.RED){if(H===s.FLOAT)tt=s.R32F;if(H===s.HALF_FLOAT)tt=s.R16F;if(H===s.UNSIGNED_BYTE)tt=s.R8}if(M===s.RED_INTEGER){if(H===s.UNSIGNED_BYTE)tt=s.R8UI;if(H===s.UNSIGNED_SHORT)tt=s.R16UI;if(H===s.UNSIGNED_INT)tt=s.R32UI;if(H===s.BYTE)tt=s.R8I;if(H===s.SHORT)tt=s.R16I;if(H===s.INT)tt=s.R32I}if(M===s.RG){if(H===s.FLOAT)tt=s.RG32F;if(H===s.HALF_FLOAT)tt=s.RG16F;if(H===s.UNSIGNED_BYTE)tt=s.RG8}if(M===s.RGBA){let Et=Q?"linear":Qt.getTransfer(it);if(H===s.FLOAT)tt=s.RGBA32F;if(H===s.HALF_FLOAT)tt=s.RGBA16F;if(H===s.UNSIGNED_BYTE)tt=Et==="srgb"?s.SRGB8_ALPHA8:s.RGBA8;if(H===s.UNSIGNED_SHORT_4_4_4_4)tt=s.RGBA4;if(H===s.UNSIGNED_SHORT_5_5_5_1)tt=s.RGB5_A1}if(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)r.get("EXT_color_buffer_float");return tt}function O(C,M,H){if(A(C,H)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006)return Math.log2(Math.max(M.width,M.height))+1;else if(C.mipmaps!==void 0&&C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return M.mipmaps.length;else return 1}function L(C){if(C===1003||C===1004||C===1005)return s.NEAREST;return s.LINEAR}function F(C){let M=C.target;if(M.removeEventListener("dispose",F),W(M),M.isVideoTexture)m.delete(M)}function K(C){let M=C.target;M.removeEventListener("dispose",K),R(M)}function W(C){let M=l.get(C);if(M.__webglInit===void 0)return;let H=C.source,it=_.get(H);if(it){let Q=it[M.__cacheKey];if(Q.usedTimes--,Q.usedTimes===0)b(C);if(Object.keys(it).length===0)_.delete(H)}l.remove(C)}function b(C){let M=l.get(C);s.deleteTexture(M.__webglTexture);let H=C.source,it=_.get(H);delete it[M.__cacheKey],d.memory.textures--}function R(C){let M=C.texture,H=l.get(C),it=l.get(M);if(it.__webglTexture!==void 0)s.deleteTexture(it.__webglTexture),d.memory.textures--;if(C.depthTexture)C.depthTexture.dispose();if(C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(H.__webglFramebuffer[Q]))for(let tt=0;tt<H.__webglFramebuffer[Q].length;tt++)s.deleteFramebuffer(H.__webglFramebuffer[Q][tt]);else s.deleteFramebuffer(H.__webglFramebuffer[Q]);if(H.__webglDepthbuffer)s.deleteRenderbuffer(H.__webglDepthbuffer[Q])}else{if(Array.isArray(H.__webglFramebuffer))for(let Q=0;Q<H.__webglFramebuffer.length;Q++)s.deleteFramebuffer(H.__webglFramebuffer[Q]);else s.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer)s.deleteRenderbuffer(H.__webglDepthbuffer);if(H.__webglMultisampledFramebuffer)s.deleteFramebuffer(H.__webglMultisampledFramebuffer);if(H.__webglColorRenderbuffer){for(let Q=0;Q<H.__webglColorRenderbuffer.length;Q++)if(H.__webglColorRenderbuffer[Q])s.deleteRenderbuffer(H.__webglColorRenderbuffer[Q])}if(H.__webglDepthRenderbuffer)s.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let Q=0,tt=M.length;Q<tt;Q++){let Et=l.get(M[Q]);if(Et.__webglTexture)s.deleteTexture(Et.__webglTexture),d.memory.textures--;l.remove(M[Q])}l.remove(M),l.remove(C)}let Y=0;function st(){Y=0}function U(){let C=Y;if(C>=c.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+c.maxTextures);return Y+=1,C}function q(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function V(C,M){let H=l.get(C);if(C.isVideoTexture)Ut(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){let it=C.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(H,C,M);return}}o.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function rt(C,M){let H=l.get(C);if(C.version>0&&H.__version!==C.version){ht(H,C,M);return}o.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function Z(C,M){let H=l.get(C);if(C.version>0&&H.__version!==C.version){ht(H,C,M);return}o.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function J(C,M){let H=l.get(C);if(C.version>0&&H.__version!==C.version){Ct(H,C,M);return}o.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let nt={[1000]:s.REPEAT,[1001]:s.CLAMP_TO_EDGE,[1002]:s.MIRRORED_REPEAT},lt={[1003]:s.NEAREST,[1004]:s.NEAREST_MIPMAP_NEAREST,[1005]:s.NEAREST_MIPMAP_LINEAR,[1006]:s.LINEAR,[1007]:s.LINEAR_MIPMAP_NEAREST,[1008]:s.LINEAR_MIPMAP_LINEAR},pt={[512]:s.NEVER,[519]:s.ALWAYS,[513]:s.LESS,[515]:s.LEQUAL,[514]:s.EQUAL,[518]:s.GEQUAL,[516]:s.GREATER,[517]:s.NOTEQUAL};function X(C,M,H){if(M.type===1015&&r.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(H){if(s.texParameteri(C,s.TEXTURE_WRAP_S,nt[M.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,nt[M.wrapT]),C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)s.texParameteri(C,s.TEXTURE_WRAP_R,nt[M.wrapR]);s.texParameteri(C,s.TEXTURE_MAG_FILTER,lt[M.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,lt[M.minFilter])}else{if(s.texParameteri(C,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(C,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)s.texParameteri(C,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE);if(M.wrapS!==1001||M.wrapT!==1001)console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.");if(s.texParameteri(C,s.TEXTURE_MAG_FILTER,L(M.magFilter)),s.texParameteri(C,s.TEXTURE_MIN_FILTER,L(M.minFilter)),M.minFilter!==1003&&M.minFilter!==1006)console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")}if(M.compareFunction)s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,pt[M.compareFunction]);if(r.has("EXT_texture_filter_anisotropic")===!0){let it=r.get("EXT_texture_filter_anisotropic");if(M.magFilter===1003)return;if(M.minFilter!==1005&&M.minFilter!==1008)return;if(M.type===1015&&r.has("OES_texture_float_linear")===!1)return;if(u===!1&&(M.type===1016&&r.has("OES_texture_half_float_linear")===!1))return;if(M.anisotropy>1||l.get(M).__currentAnisotropy)s.texParameterf(C,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,c.getMaxAnisotropy())),l.get(M).__currentAnisotropy=M.anisotropy}}function j(C,M){let H=!1;if(C.__webglInit===void 0)C.__webglInit=!0,M.addEventListener("dispose",F);let it=M.source,Q=_.get(it);if(Q===void 0)Q={},_.set(it,Q);let tt=q(M);if(tt!==C.__cacheKey){if(Q[tt]===void 0)Q[tt]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,H=!0;Q[tt].usedTimes++;let Et=Q[C.__cacheKey];if(Et!==void 0){if(Q[C.__cacheKey].usedTimes--,Et.usedTimes===0)b(M)}C.__cacheKey=tt,C.__webglTexture=Q[tt].texture}return H}function ht(C,M,H){let it=s.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)it=s.TEXTURE_2D_ARRAY;if(M.isData3DTexture)it=s.TEXTURE_3D;let Q=j(C,M),tt=M.source;o.bindTexture(it,C.__webglTexture,s.TEXTURE0+H);let Et=l.get(tt);if(tt.version!==Et.__version||Q===!0){o.activeTexture(s.TEXTURE0+H);let ut=Qt.getPrimaries(Qt.workingColorSpace),mt=M.colorSpace===""?null:Qt.getPrimaries(M.colorSpace),St=M.colorSpace===""||ut===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Dt=v(M)&&x(M.image)===!1,et=E(M.image,Dt,!1,c.maxTextureSize);et=Bt(M,et);let ce=x(et)||u,Ht=h.convert(M.format,M.colorSpace),Pt=h.convert(M.type),gt=I(M.internalFormat,Ht,Pt,M.colorSpace,M.isVideoTexture);X(it,M,ce);let _t,kt=M.mipmaps,jt=u&&M.isVideoTexture!==!0&&gt!==36196,Ft=Et.__version===void 0||Q===!0,re=tt.dataReady,te=O(M,et,ce);if(M.isDepthTexture){if(gt=s.DEPTH_COMPONENT,u)if(M.type===1015)gt=s.DEPTH_COMPONENT32F;else if(M.type===1014)gt=s.DEPTH_COMPONENT24;else if(M.type===1020)gt=s.DEPTH24_STENCIL8;else gt=s.DEPTH_COMPONENT16;else if(M.type===1015)console.error("WebGLRenderer: Floating point depth texture requires WebGL2.");if(M.format===1026&&gt===s.DEPTH_COMPONENT){if(M.type!==1012&&M.type!==1014)console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=1014,Pt=h.convert(M.type)}if(M.format===1027&&gt===s.DEPTH_COMPONENT){if(gt=s.DEPTH_STENCIL,M.type!==1020)console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=1020,Pt=h.convert(M.type)}if(Ft)if(jt)o.texStorage2D(s.TEXTURE_2D,1,gt,et.width,et.height);else o.texImage2D(s.TEXTURE_2D,0,gt,et.width,et.height,0,Ht,Pt,null)}else if(M.isDataTexture)if(kt.length>0&&ce){if(jt&&Ft)o.texStorage2D(s.TEXTURE_2D,te,gt,kt[0].width,kt[0].height);for(let P=0,at=kt.length;P<at;P++)if(_t=kt[P],jt){if(re)o.texSubImage2D(s.TEXTURE_2D,P,0,0,_t.width,_t.height,Ht,Pt,_t.data)}else o.texImage2D(s.TEXTURE_2D,P,gt,_t.width,_t.height,0,Ht,Pt,_t.data);M.generateMipmaps=!1}else if(jt){if(Ft)o.texStorage2D(s.TEXTURE_2D,te,gt,et.width,et.height);if(re)o.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,Ht,Pt,et.data)}else o.texImage2D(s.TEXTURE_2D,0,gt,et.width,et.height,0,Ht,Pt,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(jt&&Ft)o.texStorage3D(s.TEXTURE_2D_ARRAY,te,gt,kt[0].width,kt[0].height,et.depth);for(let P=0,at=kt.length;P<at;P++)if(_t=kt[P],M.format!==1023)if(Ht!==null)if(jt){if(re)o.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,P,0,0,0,_t.width,_t.height,et.depth,Ht,_t.data,0,0)}else o.compressedTexImage3D(s.TEXTURE_2D_ARRAY,P,gt,_t.width,_t.height,et.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(jt){if(re)o.texSubImage3D(s.TEXTURE_2D_ARRAY,P,0,0,0,_t.width,_t.height,et.depth,Ht,Pt,_t.data)}else o.texImage3D(s.TEXTURE_2D_ARRAY,P,gt,_t.width,_t.height,et.depth,0,Ht,Pt,_t.data)}else{if(jt&&Ft)o.texStorage2D(s.TEXTURE_2D,te,gt,kt[0].width,kt[0].height);for(let P=0,at=kt.length;P<at;P++)if(_t=kt[P],M.format!==1023)if(Ht!==null)if(jt){if(re)o.compressedTexSubImage2D(s.TEXTURE_2D,P,0,0,_t.width,_t.height,Ht,_t.data)}else o.compressedTexImage2D(s.TEXTURE_2D,P,gt,_t.width,_t.height,0,_t.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(jt){if(re)o.texSubImage2D(s.TEXTURE_2D,P,0,0,_t.width,_t.height,Ht,Pt,_t.data)}else o.texImage2D(s.TEXTURE_2D,P,gt,_t.width,_t.height,0,Ht,Pt,_t.data)}else if(M.isDataArrayTexture)if(jt){if(Ft)o.texStorage3D(s.TEXTURE_2D_ARRAY,te,gt,et.width,et.height,et.depth);if(re)o.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Ht,Pt,et.data)}else o.texImage3D(s.TEXTURE_2D_ARRAY,0,gt,et.width,et.height,et.depth,0,Ht,Pt,et.data);else if(M.isData3DTexture)if(jt){if(Ft)o.texStorage3D(s.TEXTURE_3D,te,gt,et.width,et.height,et.depth);if(re)o.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Ht,Pt,et.data)}else o.texImage3D(s.TEXTURE_3D,0,gt,et.width,et.height,et.depth,0,Ht,Pt,et.data);else if(M.isFramebufferTexture){if(Ft)if(jt)o.texStorage2D(s.TEXTURE_2D,te,gt,et.width,et.height);else{let P=et.width,at=et.height;for(let ot=0;ot<te;ot++)o.texImage2D(s.TEXTURE_2D,ot,gt,P,at,0,Ht,Pt,null),P>>=1,at>>=1}}else if(kt.length>0&&ce){if(jt&&Ft)o.texStorage2D(s.TEXTURE_2D,te,gt,kt[0].width,kt[0].height);for(let P=0,at=kt.length;P<at;P++)if(_t=kt[P],jt){if(re)o.texSubImage2D(s.TEXTURE_2D,P,0,0,Ht,Pt,_t)}else o.texImage2D(s.TEXTURE_2D,P,gt,Ht,Pt,_t);M.generateMipmaps=!1}else if(jt){if(Ft)o.texStorage2D(s.TEXTURE_2D,te,gt,et.width,et.height);if(re)o.texSubImage2D(s.TEXTURE_2D,0,0,0,Ht,Pt,et)}else o.texImage2D(s.TEXTURE_2D,0,gt,Ht,Pt,et);if(A(M,ce))w(it);if(Et.__version=tt.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function Ct(C,M,H){if(M.image.length!==6)return;let it=j(C,M),Q=M.source;o.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let tt=l.get(Q);if(Q.version!==tt.__version||it===!0){o.activeTexture(s.TEXTURE0+H);let Et=Qt.getPrimaries(Qt.workingColorSpace),ut=M.colorSpace===""?null:Qt.getPrimaries(M.colorSpace),mt=M.colorSpace===""||Et===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let St=M.isCompressedTexture||M.image[0].isCompressedTexture,Dt=M.image[0]&&M.image[0].isDataTexture,et=[];for(let P=0;P<6;P++){if(!St&&!Dt)et[P]=E(M.image[P],!1,!0,c.maxCubemapSize);else et[P]=Dt?M.image[P].image:M.image[P];et[P]=Bt(M,et[P])}let ce=et[0],Ht=x(ce)||u,Pt=h.convert(M.format,M.colorSpace),gt=h.convert(M.type),_t=I(M.internalFormat,Pt,gt,M.colorSpace),kt=u&&M.isVideoTexture!==!0,jt=tt.__version===void 0||it===!0,Ft=Q.dataReady,re=O(M,ce,Ht);X(s.TEXTURE_CUBE_MAP,M,Ht);let te;if(St){if(kt&&jt)o.texStorage2D(s.TEXTURE_CUBE_MAP,re,_t,ce.width,ce.height);for(let P=0;P<6;P++){te=et[P].mipmaps;for(let at=0;at<te.length;at++){let ot=te[at];if(M.format!==1023)if(Pt!==null)if(kt){if(Ft)o.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,at,0,0,ot.width,ot.height,Pt,ot.data)}else o.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,at,_t,ot.width,ot.height,0,ot.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(kt){if(Ft)o.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,at,0,0,ot.width,ot.height,Pt,gt,ot.data)}else o.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,at,_t,ot.width,ot.height,0,Pt,gt,ot.data)}}}else{if(te=M.mipmaps,kt&&jt){if(te.length>0)re++;o.texStorage2D(s.TEXTURE_CUBE_MAP,re,_t,et[0].width,et[0].height)}for(let P=0;P<6;P++)if(Dt){if(kt){if(Ft)o.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,et[P].width,et[P].height,Pt,gt,et[P].data)}else o.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,_t,et[P].width,et[P].height,0,Pt,gt,et[P].data);for(let at=0;at<te.length;at++){let xt=te[at].image[P].image;if(kt){if(Ft)o.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,at+1,0,0,xt.width,xt.height,Pt,gt,xt.data)}else o.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,at+1,_t,xt.width,xt.height,0,Pt,gt,xt.data)}}else{if(kt){if(Ft)o.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Pt,gt,et[P])}else o.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,_t,Pt,gt,et[P]);for(let at=0;at<te.length;at++){let ot=te[at];if(kt){if(Ft)o.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,at+1,0,0,Pt,gt,ot.image[P])}else o.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,at+1,_t,Pt,gt,ot.image[P])}}}if(A(M,Ht))w(s.TEXTURE_CUBE_MAP);if(tt.__version=Q.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function At(C,M,H,it,Q,tt){let Et=h.convert(H.format,H.colorSpace),ut=h.convert(H.type),mt=I(H.internalFormat,Et,ut,H.colorSpace);if(!l.get(M).__hasExternalTextures){let Dt=Math.max(1,M.width>>tt),et=Math.max(1,M.height>>tt);if(Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY)o.texImage3D(Q,tt,mt,Dt,et,M.depth,0,Et,ut,null);else o.texImage2D(Q,tt,mt,Dt,et,0,Et,ut,null)}if(o.bindFramebuffer(s.FRAMEBUFFER,C),Xt(M))f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,l.get(H).__webglTexture,0,wt(M));else if(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,l.get(H).__webglTexture,tt);o.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(C,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),M.depthBuffer&&!M.stencilBuffer){let it=u===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(H||Xt(M)){let Q=M.depthTexture;if(Q&&Q.isDepthTexture){if(Q.type===1015)it=s.DEPTH_COMPONENT32F;else if(Q.type===1014)it=s.DEPTH_COMPONENT24}let tt=wt(M);if(Xt(M))f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt,it,M.width,M.height);else s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,it,M.width,M.height)}else s.renderbufferStorage(s.RENDERBUFFER,it,M.width,M.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,C)}else if(M.depthBuffer&&M.stencilBuffer){let it=wt(M);if(H&&Xt(M)===!1)s.renderbufferStorageMultisample(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,M.width,M.height);else if(Xt(M))f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,M.width,M.height);else s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,M.width,M.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,C)}else{let it=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let Q=0;Q<it.length;Q++){let tt=it[Q],Et=h.convert(tt.format,tt.colorSpace),ut=h.convert(tt.type),mt=I(tt.internalFormat,Et,ut,tt.colorSpace),St=wt(M);if(H&&Xt(M)===!1)s.renderbufferStorageMultisample(s.RENDERBUFFER,St,mt,M.width,M.height);else if(Xt(M))f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,mt,M.width,M.height);else s.renderbufferStorage(s.RENDERBUFFER,mt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Wt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(o.bindFramebuffer(s.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");if(!l.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0;V(M.depthTexture,0);let it=l.get(M.depthTexture).__webglTexture,Q=wt(M);if(M.depthTexture.format===1026)if(Xt(M))f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,Q);else s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(M.depthTexture.format===1027)if(Xt(M))f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,Q);else s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw Error("Unknown depthTexture format")}function Yt(C){let M=l.get(C),H=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw Error("target.depthTexture not supported in Cube render targets");Wt(M.__webglFramebuffer,C)}else if(H){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)o.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]=s.createRenderbuffer(),vt(M.__webglDepthbuffer[it],C,!1)}else o.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=s.createRenderbuffer(),vt(M.__webglDepthbuffer,C,!1);o.bindFramebuffer(s.FRAMEBUFFER,null)}function N(C,M,H){let it=l.get(C);if(M!==void 0)At(it.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0);if(H!==void 0)Yt(C)}function ve(C){let M=C.texture,H=l.get(C),it=l.get(M);if(C.addEventListener("dispose",K),C.isWebGLMultipleRenderTargets!==!0){if(it.__webglTexture===void 0)it.__webglTexture=s.createTexture();it.__version=M.version,d.memory.textures++}let Q=C.isWebGLCubeRenderTarget===!0,tt=C.isWebGLMultipleRenderTargets===!0,Et=x(C)||u;if(Q){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(u&&M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let mt=0;mt<M.mipmaps.length;mt++)H.__webglFramebuffer[ut][mt]=s.createFramebuffer()}else H.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(u&&M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)H.__webglFramebuffer[ut]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(tt)if(c.drawBuffers){let ut=C.texture;for(let mt=0,St=ut.length;mt<St;mt++){let Dt=l.get(ut[mt]);if(Dt.__webglTexture===void 0)Dt.__webglTexture=s.createTexture(),d.memory.textures++}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(u&&C.samples>0&&Xt(C)===!1){let ut=tt?M:[M];H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],o.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<ut.length;mt++){let St=ut[mt];H.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);let Dt=h.convert(St.format,St.colorSpace),et=h.convert(St.type),ce=I(St.internalFormat,Dt,et,St.colorSpace,C.isXRRenderTarget===!0),Ht=wt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,ce,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}if(s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer)H.__webglDepthRenderbuffer=s.createRenderbuffer(),vt(H.__webglDepthRenderbuffer,C,!0);o.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){o.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),X(s.TEXTURE_CUBE_MAP,M,Et);for(let ut=0;ut<6;ut++)if(u&&M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)At(H.__webglFramebuffer[ut][mt],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,mt);else At(H.__webglFramebuffer[ut],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);if(A(M,Et))w(s.TEXTURE_CUBE_MAP);o.unbindTexture()}else if(tt){let ut=C.texture;for(let mt=0,St=ut.length;mt<St;mt++){let Dt=ut[mt],et=l.get(Dt);if(o.bindTexture(s.TEXTURE_2D,et.__webglTexture),X(s.TEXTURE_2D,Dt,Et),At(H.__webglFramebuffer,C,Dt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),A(Dt,Et))w(s.TEXTURE_2D)}o.unbindTexture()}else{let ut=s.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)if(u)ut=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY;else console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.");if(o.bindTexture(ut,it.__webglTexture),X(ut,M,Et),u&&M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)At(H.__webglFramebuffer[mt],C,M,s.COLOR_ATTACHMENT0,ut,mt);else At(H.__webglFramebuffer,C,M,s.COLOR_ATTACHMENT0,ut,0);if(A(M,Et))w(ut);o.unbindTexture()}if(C.depthBuffer)Yt(C)}function Vt(C){let M=x(C)||u,H=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let it=0,Q=H.length;it<Q;it++){let tt=H[it];if(A(tt,M)){let Et=C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ut=l.get(tt).__webglTexture;o.bindTexture(Et,ut),w(Et),o.unbindTexture()}}}function Mt(C){if(u&&C.samples>0&&Xt(C)===!1){let M=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],{width:H,height:it}=C,Q=s.COLOR_BUFFER_BIT,tt=[],Et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=l.get(C),mt=C.isWebGLMultipleRenderTargets===!0;if(mt)for(let St=0;St<M.length;St++)o.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),o.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);o.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),o.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let St=0;St<M.length;St++){if(tt.push(s.COLOR_ATTACHMENT0+St),C.depthBuffer)tt.push(Et);let Dt=ut.__ignoreDepthValues!==void 0?ut.__ignoreDepthValues:!1;if(Dt===!1){if(C.depthBuffer)Q|=s.DEPTH_BUFFER_BIT;if(C.stencilBuffer)Q|=s.STENCIL_BUFFER_BIT}if(mt)s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[St]);if(Dt===!0)s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Et]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Et]);if(mt){let et=l.get(M[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}if(s.blitFramebuffer(0,0,H,it,0,0,H,it,Q,s.NEAREST),p)s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt)}if(o.bindFramebuffer(s.READ_FRAMEBUFFER,null),o.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<M.length;St++){o.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,ut.__webglColorRenderbuffer[St]);let Dt=l.get(M[St]).__webglTexture;o.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,Dt,0)}o.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}}function wt(C){return Math.min(c.maxSamples,C.samples)}function Xt(C){let M=l.get(C);return u&&C.samples>0&&r.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ut(C){let M=d.render.frame;if(m.get(C)!==M)m.set(C,M),C.update()}function Bt(C,M){let{colorSpace:H,format:it,type:Q}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===1035)return M;if(H!=="srgb-linear"&&H!=="")if(Qt.getTransfer(H)==="srgb"){if(u===!1)if(r.has("EXT_sRGB")===!0&&it===1023)C.format=1035,C.minFilter=1006,C.generateMipmaps=!1;else M=Os.sRGBToLinear(M);else if(it!==1023||Q!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",H);return M}this.allocateTextureUnit=U,this.resetTextureUnits=st,this.setTexture2D=V,this.setTexture2DArray=rt,this.setTexture3D=Z,this.setTextureCube=J,this.rebindTextures=N,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Xt}function Yu(s,r,o){let l=o.isWebGL2;function c(h,d=""){let u,f=Qt.getTransfer(d);if(h===1009)return s.UNSIGNED_BYTE;if(h===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(h===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(h===1010)return s.BYTE;if(h===1011)return s.SHORT;if(h===1012)return s.UNSIGNED_SHORT;if(h===1013)return s.INT;if(h===1014)return s.UNSIGNED_INT;if(h===1015)return s.FLOAT;if(h===1016){if(l)return s.HALF_FLOAT;if(u=r.get("OES_texture_half_float"),u!==null)return u.HALF_FLOAT_OES;else return null}if(h===1021)return s.ALPHA;if(h===1023)return s.RGBA;if(h===1024)return s.LUMINANCE;if(h===1025)return s.LUMINANCE_ALPHA;if(h===1026)return s.DEPTH_COMPONENT;if(h===1027)return s.DEPTH_STENCIL;if(h===1035)if(u=r.get("EXT_sRGB"),u!==null)return u.SRGB_ALPHA_EXT;else return null;if(h===1028)return s.RED;if(h===1029)return s.RED_INTEGER;if(h===1030)return s.RG;if(h===1031)return s.RG_INTEGER;if(h===1033)return s.RGBA_INTEGER;if(h===33776||h===33777||h===33778||h===33779)if(f==="srgb")if(u=r.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(h===33776)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(h===33777)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(h===33778)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(h===33779)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=r.get("WEBGL_compressed_texture_s3tc"),u!==null){if(h===33776)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(h===33777)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(h===33778)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(h===33779)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(h===35840||h===35841||h===35842||h===35843)if(u=r.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(h===35840)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(h===35841)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(h===35842)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(h===35843)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(h===36196)if(u=r.get("WEBGL_compressed_texture_etc1"),u!==null)return u.COMPRESSED_RGB_ETC1_WEBGL;else return null;if(h===37492||h===37496)if(u=r.get("WEBGL_compressed_texture_etc"),u!==null){if(h===37492)return f==="srgb"?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(h===37496)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(h===37808||h===37809||h===37810||h===37811||h===37812||h===37813||h===37814||h===37815||h===37816||h===37817||h===37818||h===37819||h===37820||h===37821)if(u=r.get("WEBGL_compressed_texture_astc"),u!==null){if(h===37808)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(h===37809)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(h===37810)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(h===37811)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(h===37812)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(h===37813)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(h===37814)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(h===37815)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(h===37816)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(h===37817)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(h===37818)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(h===37819)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(h===37820)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(h===37821)return f==="srgb"?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(h===36492||h===36494||h===36495)if(u=r.get("EXT_texture_compression_bptc"),u!==null){if(h===36492)return f==="srgb"?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(h===36494)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(h===36495)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(h===36283||h===36284||h===36285||h===36286)if(u=r.get("EXT_texture_compression_rgtc"),u!==null){if(h===36492)return u.COMPRESSED_RED_RGTC1_EXT;if(h===36284)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(h===36285)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(h===36286)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(h===1020){if(l)return s.UNSIGNED_INT_24_8;if(u=r.get("WEBGL_depth_texture"),u!==null)return u.UNSIGNED_INT_24_8_WEBGL;else return null}return s[h]!==void 0?s[h]:null}return{convert:c}}class wa extends Ee{constructor(s=[]){super();this.isArrayCamera=!0,this.cameras=s}}class Oe extends _e{constructor(){super();this.isGroup=!0,this.type="Group"}}var Zu={type:"move"};class Gi{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D;return this._grip}dispatchEvent(s){if(this._targetRay!==null)this._targetRay.dispatchEvent(s);if(this._grip!==null)this._grip.dispatchEvent(s);if(this._hand!==null)this._hand.dispatchEvent(s);return this}connect(s){if(s&&s.hand){let r=this._hand;if(r)for(let o of s.hand.values())this._getHandJoint(r,o)}return this.dispatchEvent({type:"connected",data:s}),this}disconnect(s){if(this.dispatchEvent({type:"disconnected",data:s}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(s,r,o){let l=null,c=null,h=null,d=this._targetRay,u=this._grip,f=this._hand;if(s&&r.session.visibilityState!=="visible-blurred"){if(f&&s.hand){h=!0;for(let S of s.hand.values()){let E=r.getJointPose(S,o),x=this._getHandJoint(f,S);if(E!==null)x.matrix.fromArray(E.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=E.radius;x.visible=E!==null}let p=f.joints["index-finger-tip"],m=f.joints["thumb-tip"],g=p.position.distanceTo(m.position),_=0.02,y=0.005;if(f.inputState.pinching&&g>_+y)f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:s.handedness,target:this});else if(!f.inputState.pinching&&g<=_-y)f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:s.handedness,target:this})}else if(u!==null&&s.gripSpace){if(c=r.getPose(s.gripSpace,o),c!==null){if(u.matrix.fromArray(c.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,c.linearVelocity)u.hasLinearVelocity=!0,u.linearVelocity.copy(c.linearVelocity);else u.hasLinearVelocity=!1;if(c.angularVelocity)u.hasAngularVelocity=!0,u.angularVelocity.copy(c.angularVelocity);else u.hasAngularVelocity=!1}}if(d!==null){if(l=r.getPose(s.targetRaySpace,o),l===null&&c!==null)l=c;if(l!==null){if(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity)d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity);else d.hasLinearVelocity=!1;if(l.angularVelocity)d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity);else d.hasAngularVelocity=!1;this.dispatchEvent(Zu)}}}if(d!==null)d.visible=l!==null;if(u!==null)u.visible=c!==null;if(f!==null)f.visible=h!==null;return this}_getHandJoint(s,r){if(s.joints[r.jointName]===void 0){let o=new Oe;o.matrixAutoUpdate=!1,o.visible=!1,s.joints[r.jointName]=o,s.add(o)}return s.joints[r.jointName]}}var Ju=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$u=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Aa{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(s,r,o){if(this.texture===null){let l=new we,c=s.properties.get(l);if(c.__webglTexture=r.texture,r.depthNear!=o.depthNear||r.depthFar!=o.depthFar)this.depthNear=r.depthNear,this.depthFar=r.depthFar;this.texture=l}}render(s,r){if(this.texture!==null){if(this.mesh===null){let o=r.cameras[0].viewport,l=new Qe({extensions:{fragDepth:!0},vertexShader:Ju,fragmentShader:$u,uniforms:{depthColor:{value:this.texture},depthWidth:{value:o.z},depthHeight:{value:o.w}}});this.mesh=new Zt(new Xi(20,20),l)}s.render(this.mesh,r)}}reset(){this.texture=null,this.mesh=null}}class Ra extends yn{constructor(s,r){super();let o=this,l=null,c=1,h=null,d="local-floor",u=1,f=null,p=null,m=null,g=null,_=null,y=null,S=new Aa,E=r.getContextAttributes(),x=null,v=null,A=[],w=[],I=new ft,O=null,L=new Ee;L.layers.enable(1),L.viewport=new ie;let F=new Ee;F.layers.enable(2),F.viewport=new ie;let K=[L,F],W=new wa;W.layers.enable(1),W.layers.enable(2);let b=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=A[X];if(j===void 0)j=new Gi,A[X]=j;return j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=A[X];if(j===void 0)j=new Gi,A[X]=j;return j.getGripSpace()},this.getHand=function(X){let j=A[X];if(j===void 0)j=new Gi,A[X]=j;return j.getHandSpace()};function Y(X){let j=w.indexOf(X.inputSource);if(j===-1)return;let ht=A[j];if(ht!==void 0)ht.update(X.inputSource,X.frame,f||h),ht.dispatchEvent({type:X.type,data:X.inputSource})}function st(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",st),l.removeEventListener("inputsourceschange",U);for(let X=0;X<A.length;X++){let j=w[X];if(j===null)continue;w[X]=null,A[X].disconnect(j)}b=null,R=null,S.reset(),s.setRenderTarget(x),_=null,g=null,m=null,l=null,v=null,pt.stop(),o.isPresenting=!1,s.setPixelRatio(O),s.setSize(I.width,I.height,!1),o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){if(c=X,o.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){if(d=X,o.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||h},this.setReferenceSpace=function(X){f=X},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return m},this.getFrame=function(){return y},this.getSession=function(){return l},this.setSession=async function(X){if(l=X,l!==null){if(x=s.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",st),l.addEventListener("inputsourceschange",U),E.xrCompatible!==!0)await r.makeXRCompatible();if(O=s.getPixelRatio(),s.getSize(I),l.renderState.layers===void 0||s.capabilities.isWebGL2===!1){let j={antialias:l.renderState.layers===void 0?E.antialias:!0,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:c};_=new XRWebGLLayer(l,r,j),l.updateRenderState({baseLayer:_}),s.setPixelRatio(1),s.setSize(_.framebufferWidth,_.framebufferHeight,!1),v=new ln(_.framebufferWidth,_.framebufferHeight,{format:1023,type:1009,colorSpace:s.outputColorSpace,stencilBuffer:E.stencil})}else{let j=null,ht=null,Ct=null;if(E.depth)Ct=E.stencil?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT24,j=E.stencil?1027:1026,ht=E.stencil?1020:1014;let At={colorFormat:r.RGBA8,depthFormat:Ct,scaleFactor:c};m=new XRWebGLBinding(l,r),g=m.createProjectionLayer(At),l.updateRenderState({layers:[g]}),s.setPixelRatio(1),s.setSize(g.textureWidth,g.textureHeight,!1),v=new ln(g.textureWidth,g.textureHeight,{format:1023,type:1009,depthTexture:new Ys(g.textureWidth,g.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:E.stencil,colorSpace:s.outputColorSpace,samples:E.antialias?4:0});let vt=s.properties.get(v);vt.__ignoreDepthValues=g.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(u),f=null,h=await l.requestReferenceSpace(d),pt.setContext(l),pt.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode};function U(X){for(let j=0;j<X.removed.length;j++){let ht=X.removed[j],Ct=w.indexOf(ht);if(Ct>=0)w[Ct]=null,A[Ct].disconnect(ht)}for(let j=0;j<X.added.length;j++){let ht=X.added[j],Ct=w.indexOf(ht);if(Ct===-1){for(let vt=0;vt<A.length;vt++)if(vt>=w.length){w.push(ht),Ct=vt;break}else if(w[vt]===null){w[vt]=ht,Ct=vt;break}if(Ct===-1)break}let At=A[Ct];if(At)At.connect(ht)}}let q=new D,V=new D;function rt(X,j,ht){q.setFromMatrixPosition(j.matrixWorld),V.setFromMatrixPosition(ht.matrixWorld);let Ct=q.distanceTo(V),At=j.projectionMatrix.elements,vt=ht.projectionMatrix.elements,Wt=At[14]/(At[10]-1),Yt=At[14]/(At[10]+1),N=(At[9]+1)/At[5],ve=(At[9]-1)/At[5],Vt=(At[8]-1)/At[0],Mt=(vt[8]+1)/vt[0],wt=Wt*Vt,Xt=Wt*Mt,Ut=Ct/(-Vt+Mt),Bt=Ut*-Vt;j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Bt),X.translateZ(Ut),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let C=Wt+Ut,M=Yt+Ut,H=wt-Bt,it=Xt+(Ct-Bt),Q=N*Yt/M*C,tt=ve*Yt/M*C;X.projectionMatrix.makePerspective(H,it,Q,tt,C,M),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function Z(X,j){if(j===null)X.matrixWorld.copy(X.matrix);else X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix);X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(l===null)return;if(S.texture!==null)X.near=S.depthNear,X.far=S.depthFar;if(W.near=F.near=L.near=X.near,W.far=F.far=L.far=X.far,b!==W.near||R!==W.far)l.updateRenderState({depthNear:W.near,depthFar:W.far}),b=W.near,R=W.far,L.near=b,L.far=R,F.near=b,F.far=R,L.updateProjectionMatrix(),F.updateProjectionMatrix(),X.updateProjectionMatrix();let j=X.parent,ht=W.cameras;Z(W,j);for(let Ct=0;Ct<ht.length;Ct++)Z(ht[Ct],j);if(ht.length===2)rt(W,L,F);else W.projectionMatrix.copy(L.projectionMatrix);J(X,W,j)};function J(X,j,ht){if(ht===null)X.matrix.copy(j.matrixWorld);else X.matrix.copy(ht.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld);if(X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera)X.fov=Us*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1}this.getCamera=function(){return W},this.getFoveation=function(){if(g===null&&_===null)return;return u},this.setFoveation=function(X){if(u=X,g!==null)g.fixedFoveation=X;if(_!==null&&_.fixedFoveation!==void 0)_.fixedFoveation=X},this.hasDepthSensing=function(){return S.texture!==null};let nt=null;function lt(X,j){if(p=j.getViewerPose(f||h),y=j,p!==null){let ht=p.views;if(_!==null)s.setRenderTargetFramebuffer(v,_.framebuffer),s.setRenderTarget(v);let Ct=!1;if(ht.length!==W.cameras.length)W.cameras.length=0,Ct=!0;for(let vt=0;vt<ht.length;vt++){let Wt=ht[vt],Yt=null;if(_!==null)Yt=_.getViewport(Wt);else{let ve=m.getViewSubImage(g,Wt);if(Yt=ve.viewport,vt===0)s.setRenderTargetTextures(v,ve.colorTexture,g.ignoreDepthValues?void 0:ve.depthStencilTexture),s.setRenderTarget(v)}let N=K[vt];if(N===void 0)N=new Ee,N.layers.enable(vt),N.viewport=new ie,K[vt]=N;if(N.matrix.fromArray(Wt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(Wt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),vt===0)W.matrix.copy(N.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale);if(Ct===!0)W.cameras.push(N)}let At=l.enabledFeatures;if(At&&At.includes("depth-sensing")){let vt=m.getDepthInformation(ht[0]);if(vt&&vt.isValid&&vt.texture)S.init(s,vt,l.renderState)}}for(let ht=0;ht<A.length;ht++){let Ct=w[ht],At=A[ht];if(Ct!==null&&At!==void 0)At.update(Ct,j,f||h)}if(S.render(s,W),nt)nt(X,j);if(j.detectedPlanes)o.dispatchEvent({type:"planesdetected",data:j});y=null}let pt=new fa;pt.setAnimationLoop(lt),this.setAnimationLoop=function(X){nt=X},this.dispose=function(){}}}function Ku(s,r){function o(x,v){if(x.matrixAutoUpdate===!0)x.updateMatrix();v.value.copy(x.matrix)}function l(x,v){if(v.color.getRGB(x.fogColor.value,ha(s)),v.isFog)x.fogNear.value=v.near,x.fogFar.value=v.far;else if(v.isFogExp2)x.fogDensity.value=v.density}function c(x,v,A,w,I){if(v.isMeshBasicMaterial)h(x,v);else if(v.isMeshLambertMaterial)h(x,v);else if(v.isMeshToonMaterial)h(x,v),g(x,v);else if(v.isMeshPhongMaterial)h(x,v),m(x,v);else if(v.isMeshStandardMaterial){if(h(x,v),_(x,v),v.isMeshPhysicalMaterial)y(x,v,I)}else if(v.isMeshMatcapMaterial)h(x,v),S(x,v);else if(v.isMeshDepthMaterial)h(x,v);else if(v.isMeshDistanceMaterial)h(x,v),E(x,v);else if(v.isMeshNormalMaterial)h(x,v);else if(v.isLineBasicMaterial){if(d(x,v),v.isLineDashedMaterial)u(x,v)}else if(v.isPointsMaterial)f(x,v,A,w);else if(v.isSpriteMaterial)p(x,v);else if(v.isShadowMaterial)x.color.value.copy(v.color),x.opacity.value=v.opacity;else if(v.isShaderMaterial)v.uniformsNeedUpdate=!1}function h(x,v){if(x.opacity.value=v.opacity,v.color)x.diffuse.value.copy(v.color);if(v.emissive)x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity);if(v.map)x.map.value=v.map,o(v.map,x.mapTransform);if(v.alphaMap)x.alphaMap.value=v.alphaMap,o(v.alphaMap,x.alphaMapTransform);if(v.bumpMap){if(x.bumpMap.value=v.bumpMap,o(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===1)x.bumpScale.value*=-1}if(v.normalMap){if(x.normalMap.value=v.normalMap,o(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===1)x.normalScale.value.negate()}if(v.displacementMap)x.displacementMap.value=v.displacementMap,o(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias;if(v.emissiveMap)x.emissiveMap.value=v.emissiveMap,o(v.emissiveMap,x.emissiveMapTransform);if(v.specularMap)x.specularMap.value=v.specularMap,o(v.specularMap,x.specularMapTransform);if(v.alphaTest>0)x.alphaTest.value=v.alphaTest;let A=r.get(v).envMap;if(A)x.envMap.value=A,x.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio;if(v.lightMap){x.lightMap.value=v.lightMap;let w=s._useLegacyLights===!0?Math.PI:1;x.lightMapIntensity.value=v.lightMapIntensity*w,o(v.lightMap,x.lightMapTransform)}if(v.aoMap)x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,o(v.aoMap,x.aoMapTransform)}function d(x,v){if(x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map)x.map.value=v.map,o(v.map,x.mapTransform)}function u(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function f(x,v,A,w){if(x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*A,x.scale.value=w*0.5,v.map)x.map.value=v.map,o(v.map,x.uvTransform);if(v.alphaMap)x.alphaMap.value=v.alphaMap,o(v.alphaMap,x.alphaMapTransform);if(v.alphaTest>0)x.alphaTest.value=v.alphaTest}function p(x,v){if(x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map)x.map.value=v.map,o(v.map,x.mapTransform);if(v.alphaMap)x.alphaMap.value=v.alphaMap,o(v.alphaMap,x.alphaMapTransform);if(v.alphaTest>0)x.alphaTest.value=v.alphaTest}function m(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,0.0001)}function g(x,v){if(v.gradientMap)x.gradientMap.value=v.gradientMap}function _(x,v){if(x.metalness.value=v.metalness,v.metalnessMap)x.metalnessMap.value=v.metalnessMap,o(v.metalnessMap,x.metalnessMapTransform);if(x.roughness.value=v.roughness,v.roughnessMap)x.roughnessMap.value=v.roughnessMap,o(v.roughnessMap,x.roughnessMapTransform);if(r.get(v).envMap)x.envMapIntensity.value=v.envMapIntensity}function y(x,v,A){if(x.ior.value=v.ior,v.sheen>0){if(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap)x.sheenColorMap.value=v.sheenColorMap,o(v.sheenColorMap,x.sheenColorMapTransform);if(v.sheenRoughnessMap)x.sheenRoughnessMap.value=v.sheenRoughnessMap,o(v.sheenRoughnessMap,x.sheenRoughnessMapTransform)}if(v.clearcoat>0){if(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap)x.clearcoatMap.value=v.clearcoatMap,o(v.clearcoatMap,x.clearcoatMapTransform);if(v.clearcoatRoughnessMap)x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,o(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform);if(v.clearcoatNormalMap){if(x.clearcoatNormalMap.value=v.clearcoatNormalMap,o(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===1)x.clearcoatNormalScale.value.negate()}}if(v.iridescence>0){if(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap)x.iridescenceMap.value=v.iridescenceMap,o(v.iridescenceMap,x.iridescenceMapTransform);if(v.iridescenceThicknessMap)x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,o(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform)}if(v.transmission>0){if(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap)x.transmissionMap.value=v.transmissionMap,o(v.transmissionMap,x.transmissionMapTransform);if(x.thickness.value=v.thickness,v.thicknessMap)x.thicknessMap.value=v.thicknessMap,o(v.thicknessMap,x.thicknessMapTransform);x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)}if(v.anisotropy>0){if(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap)x.anisotropyMap.value=v.anisotropyMap,o(v.anisotropyMap,x.anisotropyMapTransform)}if(x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap)x.specularColorMap.value=v.specularColorMap,o(v.specularColorMap,x.specularColorMapTransform);if(v.specularIntensityMap)x.specularIntensityMap.value=v.specularIntensityMap,o(v.specularIntensityMap,x.specularIntensityMapTransform)}function S(x,v){if(v.matcap)x.matcap.value=v.matcap}function E(x,v){let A=r.get(v).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:l,refreshMaterialUniforms:c}}function Qu(s,r,o,l){let c={},h={},d=[],u=o.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function f(A,w){let I=w.program;l.uniformBlockBinding(A,I)}function p(A,w){let I=c[A.id];if(I===void 0)S(A),I=m(A),c[A.id]=I,A.addEventListener("dispose",x);let O=w.program;l.updateUBOMapping(A,O);let L=r.render.frame;if(h[A.id]!==L)_(A),h[A.id]=L}function m(A){let w=g();A.__bindingPointIndex=w;let I=s.createBuffer(),{__size:O,usage:L}=A;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,O,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,I),I}function g(){for(let A=0;A<u;A++)if(d.indexOf(A)===-1)return d.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(A){let w=c[A.id],{uniforms:I,__cache:O}=A;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let L=0,F=I.length;L<F;L++){let K=Array.isArray(I[L])?I[L]:[I[L]];for(let W=0,b=K.length;W<b;W++){let R=K[W];if(y(R,L,W,O)===!0){let Y=R.__offset,st=Array.isArray(R.value)?R.value:[R.value],U=0;for(let q=0;q<st.length;q++){let V=st[q],rt=E(V);if(typeof V==="number"||typeof V==="boolean")R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,Y+U,R.__data);else if(V.isMatrix3)R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0;else V.toArray(R.__data,U),U+=rt.storage/Float32Array.BYTES_PER_ELEMENT}s.bufferSubData(s.UNIFORM_BUFFER,Y,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(A,w,I,O){let L=A.value,F=w+"_"+I;if(O[F]===void 0){if(typeof L==="number"||typeof L==="boolean")O[F]=L;else O[F]=L.clone();return!0}else{let K=O[F];if(typeof L==="number"||typeof L==="boolean"){if(K!==L)return O[F]=L,!0}else if(K.equals(L)===!1)return K.copy(L),!0}return!1}function S(A){let w=A.uniforms,I=0,O=16;for(let F=0,K=w.length;F<K;F++){let W=Array.isArray(w[F])?w[F]:[w[F]];for(let b=0,R=W.length;b<R;b++){let Y=W[b],st=Array.isArray(Y.value)?Y.value:[Y.value];for(let U=0,q=st.length;U<q;U++){let V=st[U],rt=E(V),Z=I%O;if(Z!==0&&O-Z<rt.boundary)I+=O-Z;Y.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=I,I+=rt.storage}}}let L=I%O;if(L>0)I+=O-L;return A.__size=I,A.__cache={},this}function E(A){let w={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")w.boundary=4,w.storage=4;else if(A.isVector2)w.boundary=8,w.storage=8;else if(A.isVector3||A.isColor)w.boundary=16,w.storage=12;else if(A.isVector4)w.boundary=16,w.storage=16;else if(A.isMatrix3)w.boundary=48,w.storage=48;else if(A.isMatrix4)w.boundary=64,w.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return w}function x(A){let w=A.target;w.removeEventListener("dispose",x);let I=d.indexOf(w.__bindingPointIndex);d.splice(I,1),s.deleteBuffer(c[w.id]),delete c[w.id],delete h[w.id]}function v(){for(let A in c)s.deleteBuffer(c[A]);d=[],c={},h={}}return{bind:f,update:p,dispose:v}}class Yi{constructor(s={}){let{canvas:r=so(),context:o=null,depth:l=!0,stencil:c=!0,alpha:h=!1,antialias:d=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1}=s;this.isWebGLRenderer=!0;let g;if(o!==null)g=o.getContextAttributes().alpha;else g=h;let _=new Uint32Array(4),y=new Int32Array(4),S=null,E=null,x=[],v=[];this.domElement=r,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let A=this,w=!1,I=0,O=0,L=null,F=-1,K=null,W=new ie,b=new ie,R=null,Y=new qt(0),st=0,{width:U,height:q}=r,V=1,rt=null,Z=null,J=new ie(0,0,U,q),nt=new ie(0,0,U,q),lt=!1,pt=new Vi,X=!1,j=!1,ht=null,Ct=new le,At=new ft,vt=new D,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Yt(){return L===null?V:1}let N=o;function ve(T,B){for(let G=0;G<T.length;G++){let k=T[G],z=r.getContext(k,B);if(z!==null)return z}return null}try{let T={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in r)r.setAttribute("data-engine","three.js r161");if(r.addEventListener("webglcontextlost",re,!1),r.addEventListener("webglcontextrestored",te,!1),r.addEventListener("webglcontextcreationerror",P,!1),N===null){let B=["webgl2","webgl","experimental-webgl"];if(A.isWebGL1Renderer===!0)B.shift();if(N=ve(B,T),N===null)if(ve(B))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}if(typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext)console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.");if(N.getShaderPrecisionFormat===void 0)N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Vt,Mt,wt,Xt,Ut,Bt,C,M,H,it,Q,tt,Et,ut,mt,St,Dt,et,ce,Ht,Pt,gt,_t,kt;function jt(){Vt=new mh(N),Mt=new ch(N,Vt,s),Vt.init(Mt),gt=new Yu(N,Vt,Mt),wt=new Xu(N,Vt,Mt),Xt=new xh(N),Ut=new Uu,Bt=new qu(N,Vt,wt,Ut,Mt,gt,Xt),C=new uh(A),M=new ph(A),H=new wo(N,Mt),_t=new oh(N,Vt,H,Mt),it=new gh(N,H,Xt,_t),Q=new Sh(N,it,H,Xt),ce=new Mh(N,Mt,Bt),St=new hh(Ut),tt=new Iu(A,C,M,Vt,Mt,_t,St),Et=new Ku(A,Ut),ut=new Nu,mt=new Hu(Vt,Mt),et=new ah(A,C,M,wt,Q,g,u),Dt=new Vu(A,Q,Mt),kt=new Qu(N,Xt,Mt,wt),Ht=new lh(N,Vt,Xt,Mt),Pt=new _h(N,Vt,Xt,Mt),Xt.programs=tt.programs,A.capabilities=Mt,A.extensions=Vt,A.properties=Ut,A.renderLists=ut,A.shadowMap=Dt,A.state=wt,A.info=Xt}jt();let Ft=new Ra(A,N);this.xr=Ft,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=Vt.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=Vt.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){if(T===void 0)return;V=T,this.setSize(U,q,!1)},this.getSize=function(T){return T.set(U,q)},this.setSize=function(T,B,G=!0){if(Ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(U=T,q=B,r.width=Math.floor(T*V),r.height=Math.floor(B*V),G===!0)r.style.width=T+"px",r.style.height=B+"px";this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(U*V,q*V).floor()},this.setDrawingBufferSize=function(T,B,G){U=T,q=B,V=G,r.width=Math.floor(T*G),r.height=Math.floor(B*G),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(W)},this.getViewport=function(T){return T.copy(J)},this.setViewport=function(T,B,G,k){if(T.isVector4)J.set(T.x,T.y,T.z,T.w);else J.set(T,B,G,k);wt.viewport(W.copy(J).multiplyScalar(V).floor())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,B,G,k){if(T.isVector4)nt.set(T.x,T.y,T.z,T.w);else nt.set(T,B,G,k);wt.scissor(b.copy(nt).multiplyScalar(V).floor())},this.getScissorTest=function(){return lt},this.setScissorTest=function(T){wt.setScissorTest(lt=T)},this.setOpaqueSort=function(T){rt=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(T=!0,B=!0,G=!0){let k=0;if(T){let z=!1;if(L!==null){let dt=L.texture.format;z=dt===1033||dt===1031||dt===1029}if(z){let dt=L.texture.type,yt=dt===1009||dt===1014||dt===1012||dt===1020||dt===1017||dt===1018,Tt=et.getClearColor(),Rt=et.getClearAlpha(),{r:Ot,g:Lt,b:It}=Tt;if(yt)_[0]=Ot,_[1]=Lt,_[2]=It,_[3]=Rt,N.clearBufferuiv(N.COLOR,0,_);else y[0]=Ot,y[1]=Lt,y[2]=It,y[3]=Rt,N.clearBufferiv(N.COLOR,0,y)}else k|=N.COLOR_BUFFER_BIT}if(B)k|=N.DEPTH_BUFFER_BIT;if(G)k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){if(r.removeEventListener("webglcontextlost",re,!1),r.removeEventListener("webglcontextrestored",te,!1),r.removeEventListener("webglcontextcreationerror",P,!1),ut.dispose(),mt.dispose(),Ut.dispose(),C.dispose(),M.dispose(),Q.dispose(),_t.dispose(),kt.dispose(),tt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",fe),Ft.removeEventListener("sessionend",Pe),ht)ht.dispose(),ht=null;Jt.stop()};function re(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function te(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=Xt.autoReset,B=Dt.enabled,G=Dt.autoUpdate,k=Dt.needsUpdate,z=Dt.type;jt(),Xt.autoReset=T,Dt.enabled=B,Dt.autoUpdate=G,Dt.needsUpdate=k,Dt.type=z}function P(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function at(T){let B=T.target;B.removeEventListener("dispose",at),ot(B)}function ot(T){xt(T),Ut.remove(T)}function xt(T){let B=Ut.get(T).programs;if(B!==void 0){if(B.forEach(function(G){tt.releaseProgram(G)}),T.isShaderMaterial)tt.releaseShaderCache(T)}}this.renderBufferDirect=function(T,B,G,k,z,dt){if(B===null)B=Wt;let yt=z.isMesh&&z.matrixWorld.determinant()<0,Tt=ja(T,B,G,k,z);wt.setMaterial(k,yt);let Rt=G.index,Ot=1;if(k.wireframe===!0){if(Rt=it.getWireframeAttribute(G),Rt===void 0)return;Ot=2}let Lt=G.drawRange,It=G.attributes.position,oe=Lt.start*Ot,Ae=(Lt.start+Lt.count)*Ot;if(dt!==null)oe=Math.max(oe,dt.start*Ot),Ae=Math.min(Ae,(dt.start+dt.count)*Ot);if(Rt!==null)oe=Math.max(oe,0),Ae=Math.min(Ae,Rt.count);else if(It!==void 0&&It!==null)oe=Math.max(oe,0),Ae=Math.min(Ae,It.count);let pe=Ae-oe;if(pe<0||pe===1/0)return;_t.setup(z,k,Tt,G,Rt);let qe,se=Ht;if(Rt!==null)qe=H.get(Rt),se=Pt,se.setIndex(qe);if(z.isMesh)if(k.wireframe===!0)wt.setLineWidth(k.wireframeLinewidth*Yt()),se.setMode(N.LINES);else se.setMode(N.TRIANGLES);else if(z.isLine){let zt=k.linewidth;if(zt===void 0)zt=1;if(wt.setLineWidth(zt*Yt()),z.isLineSegments)se.setMode(N.LINES);else if(z.isLineLoop)se.setMode(N.LINE_LOOP);else se.setMode(N.LINE_STRIP)}else if(z.isPoints)se.setMode(N.POINTS);else if(z.isSprite)se.setMode(N.TRIANGLES);if(z.isBatchedMesh)se.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)se.renderInstances(oe,pe,z.count);else if(G.isInstancedBufferGeometry){let zt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ts=Math.min(G.instanceCount,zt);se.renderInstances(oe,pe,ts)}else se.render(oe,pe)};function bt(T,B,G){if(T.transparent===!0&&T.side===2&&T.forceSinglePass===!1)T.side=1,T.needsUpdate=!0,gi(T,B,G),T.side=0,T.needsUpdate=!0,gi(T,B,G),T.side=2;else gi(T,B,G)}this.compile=function(T,B,G=null){if(G===null)G=T;if(E=mt.get(G),E.init(),v.push(E),G.traverseVisible(function(z){if(z.isLight&&z.layers.test(B.layers)){if(E.pushLight(z),z.castShadow)E.pushShadow(z)}}),T!==G)T.traverseVisible(function(z){if(z.isLight&&z.layers.test(B.layers)){if(E.pushLight(z),z.castShadow)E.pushShadow(z)}});E.setupLights(A._useLegacyLights);let k=new Set;return T.traverse(function(z){let dt=z.material;if(dt)if(Array.isArray(dt))for(let yt=0;yt<dt.length;yt++){let Tt=dt[yt];bt(Tt,G,z),k.add(Tt)}else bt(dt,G,z),k.add(dt)}),v.pop(),E=null,k},this.compileAsync=function(T,B,G=null){let k=this.compile(T,B,G);return new Promise((z)=>{function dt(){if(k.forEach(function(yt){if(Ut.get(yt).currentProgram.isReady())k.delete(yt)}),k.size===0){z(T);return}setTimeout(dt,10)}if(Vt.get("KHR_parallel_shader_compile")!==null)dt();else setTimeout(dt,10)})};let $t=null;function ne(T){if($t)$t(T)}function fe(){Jt.stop()}function Pe(){Jt.start()}let Jt=new fa;if(Jt.setAnimationLoop(ne),typeof self<"u")Jt.setContext(self);this.setAnimationLoop=function(T){$t=T,Ft.setAnimationLoop(T),T===null?Jt.stop():Jt.start()},Ft.addEventListener("sessionstart",fe),Ft.addEventListener("sessionend",Pe),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(Ft.enabled===!0&&Ft.isPresenting===!0){if(Ft.cameraAutoUpdate===!0)Ft.updateCamera(B);B=Ft.getCamera()}if(T.isScene===!0)T.onBeforeRender(A,T,B,L);if(E=mt.get(T,v.length),E.init(),v.push(E),Ct.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),pt.setFromProjectionMatrix(Ct),j=this.localClippingEnabled,X=St.init(this.clippingPlanes,j),S=ut.get(T,x.length),S.init(),x.push(S),Ge(T,B,0,A.sortObjects),S.finish(),A.sortObjects===!0)S.sort(rt,Z);if(this.info.render.frame++,X===!0)St.beginShadows();let G=E.state.shadowsArray;if(Dt.render(G,T,B),X===!0)St.endShadows();if(this.info.autoReset===!0)this.info.reset();if(Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1)et.render(S,T);if(E.setupLights(A._useLegacyLights),B.isArrayCamera){let k=B.cameras;for(let z=0,dt=k.length;z<dt;z++){let yt=k[z];He(S,T,yt,yt.viewport)}}else He(S,T,B);if(L!==null)Bt.updateMultisampleRenderTarget(L),Bt.updateRenderTargetMipmap(L);if(T.isScene===!0)T.onAfterRender(A,T,B);if(_t.resetDefaultState(),F=-1,K=null,v.pop(),v.length>0)E=v[v.length-1];else E=null;if(x.pop(),x.length>0)S=x[x.length-1];else S=null};function Ge(T,B,G,k){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(B)}else if(T.isLight){if(E.pushLight(T),T.castShadow)E.pushShadow(T)}else if(T.isSprite){if(!T.frustumCulled||pt.intersectsSprite(T)){if(k)vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ct);let yt=Q.update(T),Tt=T.material;if(Tt.visible)S.push(T,yt,Tt,G,vt.z,null)}}else if(T.isMesh||T.isLine||T.isPoints){if(!T.frustumCulled||pt.intersectsObject(T)){let yt=Q.update(T),Tt=T.material;if(k){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();vt.copy(T.boundingSphere.center)}else{if(yt.boundingSphere===null)yt.computeBoundingSphere();vt.copy(yt.boundingSphere.center)}vt.applyMatrix4(T.matrixWorld).applyMatrix4(Ct)}if(Array.isArray(Tt)){let Rt=yt.groups;for(let Ot=0,Lt=Rt.length;Ot<Lt;Ot++){let It=Rt[Ot],oe=Tt[It.materialIndex];if(oe&&oe.visible)S.push(T,yt,oe,G,vt.z,It)}}else if(Tt.visible)S.push(T,yt,Tt,G,vt.z,null)}}}let dt=T.children;for(let yt=0,Tt=dt.length;yt<Tt;yt++)Ge(dt[yt],B,G,k)}function He(T,B,G,k){let{opaque:z,transmissive:dt,transparent:yt}=T;if(E.setupLightsView(G),X===!0)St.setGlobalState(A.clippingPlanes,G);if(dt.length>0)Qa(z,dt,B,G);if(k)wt.viewport(W.copy(k));if(z.length>0)mi(z,B,G);if(dt.length>0)mi(dt,B,G);if(yt.length>0)mi(yt,B,G);wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Qa(T,B,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let dt=Mt.isWebGL2;if(ht===null)ht=new ln(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")?1016:1009,minFilter:1008,samples:dt?4:0});if(A.getDrawingBufferSize(At),dt)ht.setSize(At.x,At.y);else ht.setSize(Ds(At.x),Ds(At.y));let yt=A.getRenderTarget();if(A.setRenderTarget(ht),A.getClearColor(Y),st=A.getClearAlpha(),st<1)A.setClearColor(16777215,0.5);A.clear();let Tt=A.toneMapping;A.toneMapping=0,mi(T,G,k),Bt.updateMultisampleRenderTarget(ht),Bt.updateRenderTargetMipmap(ht);let Rt=!1;for(let Ot=0,Lt=B.length;Ot<Lt;Ot++){let It=B[Ot],{object:oe,geometry:Ae,material:pe,group:qe}=It;if(pe.side===2&&oe.layers.test(k.layers)){let se=pe.side;pe.side=1,pe.needsUpdate=!0,ar(oe,G,k,Ae,pe,qe),pe.side=se,pe.needsUpdate=!0,Rt=!0}}if(Rt===!0)Bt.updateMultisampleRenderTarget(ht),Bt.updateRenderTargetMipmap(ht);A.setRenderTarget(yt),A.setClearColor(Y,st),A.toneMapping=Tt}function mi(T,B,G){let k=B.isScene===!0?B.overrideMaterial:null;for(let z=0,dt=T.length;z<dt;z++){let yt=T[z],{object:Tt,geometry:Rt}=yt,Ot=k===null?yt.material:k,Lt=yt.group;if(Tt.layers.test(G.layers))ar(Tt,B,G,Rt,Ot,Lt)}}function ar(T,B,G,k,z,dt){if(T.onBeforeRender(A,B,G,k,z,dt),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(A,B,G,k,T,dt),z.transparent===!0&&z.side===2&&z.forceSinglePass===!1)z.side=1,z.needsUpdate=!0,A.renderBufferDirect(G,B,k,z,T,dt),z.side=0,z.needsUpdate=!0,A.renderBufferDirect(G,B,k,z,T,dt),z.side=2;else A.renderBufferDirect(G,B,k,z,T,dt);T.onAfterRender(A,B,G,k,z,dt)}function gi(T,B,G){if(B.isScene!==!0)B=Wt;let k=Ut.get(T),z=E.state.lights,dt=E.state.shadowsArray,yt=z.state.version,Tt=tt.getParameters(T,z.state,dt,B,G),Rt=tt.getProgramCacheKey(Tt),Ot=k.programs;if(k.environment=T.isMeshStandardMaterial?B.environment:null,k.fog=B.fog,k.envMap=(T.isMeshStandardMaterial?M:C).get(T.envMap||k.environment),Ot===void 0)T.addEventListener("dispose",at),Ot=new Map,k.programs=Ot;let Lt=Ot.get(Rt);if(Lt!==void 0){if(k.currentProgram===Lt&&k.lightsStateVersion===yt)return lr(T,Tt),Lt}else Tt.uniforms=tt.getUniforms(T),T.onBuild(G,Tt,A),T.onBeforeCompile(Tt,A),Lt=tt.acquireProgram(Tt,Rt),Ot.set(Rt,Lt),k.uniforms=Tt.uniforms;let It=k.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)It.clippingPlanes=St.uniform;if(lr(T,Tt),k.needsLights=eo(T),k.lightsStateVersion=yt,k.needsLights)It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix;return k.currentProgram=Lt,k.uniformsList=null,Lt}function or(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=ii.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function lr(T,B){let G=Ut.get(T);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function ja(T,B,G,k,z){if(B.isScene!==!0)B=Wt;Bt.resetTextureUnits();let dt=B.fog,yt=k.isMeshStandardMaterial?B.environment:null,Tt=L===null?A.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:"srgb-linear",Rt=(k.isMeshStandardMaterial?M:C).get(k.envMap||yt),Ot=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Lt=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),It=!!G.morphAttributes.position,oe=!!G.morphAttributes.normal,Ae=!!G.morphAttributes.color,pe=0;if(k.toneMapped){if(L===null||L.isXRRenderTarget===!0)pe=A.toneMapping}let qe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,se=qe!==void 0?qe.length:0,zt=Ut.get(k),ts=E.state.lights;if(X===!0){if(j===!0||T!==K){let Le=T===K&&k.id===F;St.setState(k,T,Le)}}let ae=!1;if(k.version===zt.__version){if(zt.needsLights&&zt.lightsStateVersion!==ts.state.version)ae=!0;else if(zt.outputColorSpace!==Tt)ae=!0;else if(z.isBatchedMesh&&zt.batching===!1)ae=!0;else if(!z.isBatchedMesh&&zt.batching===!0)ae=!0;else if(z.isInstancedMesh&&zt.instancing===!1)ae=!0;else if(!z.isInstancedMesh&&zt.instancing===!0)ae=!0;else if(z.isSkinnedMesh&&zt.skinning===!1)ae=!0;else if(!z.isSkinnedMesh&&zt.skinning===!0)ae=!0;else if(z.isInstancedMesh&&zt.instancingColor===!0&&z.instanceColor===null)ae=!0;else if(z.isInstancedMesh&&zt.instancingColor===!1&&z.instanceColor!==null)ae=!0;else if(zt.envMap!==Rt)ae=!0;else if(k.fog===!0&&zt.fog!==dt)ae=!0;else if(zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==St.numPlanes||zt.numIntersection!==St.numIntersection))ae=!0;else if(zt.vertexAlphas!==Ot)ae=!0;else if(zt.vertexTangents!==Lt)ae=!0;else if(zt.morphTargets!==It)ae=!0;else if(zt.morphNormals!==oe)ae=!0;else if(zt.morphColors!==Ae)ae=!0;else if(zt.toneMapping!==pe)ae=!0;else if(Mt.isWebGL2===!0&&zt.morphTargetsCount!==se)ae=!0}else ae=!0,zt.__version=k.version;let dn=zt.currentProgram;if(ae===!0)dn=gi(k,B,z);let cr=!1,$n=!1,es=!1,ye=dn.getUniforms(),fn=zt.uniforms;if(wt.useProgram(dn.program))cr=!0,$n=!0,es=!0;if(k.id!==F)F=k.id,$n=!0;if(cr||K!==T){ye.setValue(N,"projectionMatrix",T.projectionMatrix),ye.setValue(N,"viewMatrix",T.matrixWorldInverse);let Le=ye.map.cameraPosition;if(Le!==void 0)Le.setValue(N,vt.setFromMatrixPosition(T.matrixWorld));if(Mt.logarithmicDepthBuffer)ye.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)ye.setValue(N,"isOrthographic",T.isOrthographicCamera===!0);if(K!==T)K=T,$n=!0,es=!0}if(z.isSkinnedMesh){ye.setOptional(N,z,"bindMatrix"),ye.setOptional(N,z,"bindMatrixInverse");let Le=z.skeleton;if(Le)if(Mt.floatVertexTextures){if(Le.boneTexture===null)Le.computeBoneTexture();ye.setValue(N,"boneTexture",Le.boneTexture,Bt)}else console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.")}if(z.isBatchedMesh)ye.setOptional(N,z,"batchingTexture"),ye.setValue(N,"batchingTexture",z._matricesTexture,Bt);let ns=G.morphAttributes;if(ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0&&Mt.isWebGL2===!0)ce.update(z,G,dn);if($n||zt.receiveShadow!==z.receiveShadow)zt.receiveShadow=z.receiveShadow,ye.setValue(N,"receiveShadow",z.receiveShadow);if(k.isMeshGouraudMaterial&&k.envMap!==null)fn.envMap.value=Rt,fn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1;if($n){if(ye.setValue(N,"toneMappingExposure",A.toneMappingExposure),zt.needsLights)to(fn,es);if(dt&&k.fog===!0)Et.refreshFogUniforms(fn,dt);Et.refreshMaterialUniforms(fn,k,V,q,ht),ii.upload(N,or(zt),fn,Bt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0)ii.upload(N,or(zt),fn,Bt),k.uniformsNeedUpdate=!1;if(k.isSpriteMaterial)ye.setValue(N,"center",z.center);if(ye.setValue(N,"modelViewMatrix",z.modelViewMatrix),ye.setValue(N,"normalMatrix",z.normalMatrix),ye.setValue(N,"modelMatrix",z.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Le=k.uniformsGroups;for(let is=0,no=Le.length;is<no;is++)if(Mt.isWebGL2){let hr=Le[is];kt.update(hr,dn),kt.bind(hr,dn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return dn}function to(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function eo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}if(this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,B,G){Ut.get(T.texture).__webglTexture=B,Ut.get(T.depthTexture).__webglTexture=G;let k=Ut.get(T);if(k.__hasExternalTextures=!0,k.__hasExternalTextures){if(k.__autoAllocateDepthBuffer=G===void 0,!k.__autoAllocateDepthBuffer){if(Vt.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1}}},this.setRenderTargetFramebuffer=function(T,B){let G=Ut.get(T);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,G=0){L=T,I=B,O=G;let k=!0,z=null,dt=!1,yt=!1;if(T){let Rt=Ut.get(T);if(Rt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(N.FRAMEBUFFER,null),k=!1;else if(Rt.__webglFramebuffer===void 0)Bt.setupRenderTarget(T);else if(Rt.__hasExternalTextures)Bt.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);let Ot=T.texture;if(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)yt=!0;let Lt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(Lt[B]))z=Lt[B][G];else z=Lt[B];dt=!0}else if(Mt.isWebGL2&&T.samples>0&&Bt.useMultisampledRTT(T)===!1)z=Ut.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(Lt))z=Lt[G];else z=Lt;W.copy(T.viewport),b.copy(T.scissor),R=T.scissorTest}else W.copy(J).multiplyScalar(V).floor(),b.copy(nt).multiplyScalar(V).floor(),R=lt;if(wt.bindFramebuffer(N.FRAMEBUFFER,z)&&Mt.drawBuffers&&k)wt.drawBuffers(T,z);if(wt.viewport(W),wt.scissor(b),wt.setScissorTest(R),dt){let Rt=Ut.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,G)}else if(yt){let Rt=Ut.get(T.texture),Ot=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.__webglTexture,G||0,Ot)}F=-1},this.readRenderTargetPixels=function(T,B,G,k,z,dt,yt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0)Tt=Tt[yt];if(Tt){wt.bindFramebuffer(N.FRAMEBUFFER,Tt);try{let Rt=T.texture,{format:Ot,type:Lt}=Rt;if(Ot!==1023&&gt.convert(Ot)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let It=Lt===1016&&(Vt.has("EXT_color_buffer_half_float")||Mt.isWebGL2&&Vt.has("EXT_color_buffer_float"));if(Lt!==1009&&gt.convert(Lt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Lt===1015&&(Mt.isWebGL2||Vt.has("OES_texture_float")||Vt.has("WEBGL_color_buffer_float")))&&!It){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=T.width-k&&(G>=0&&G<=T.height-z))N.readPixels(B,G,k,z,gt.convert(Ot),gt.convert(Lt),dt)}finally{let Rt=L!==null?Ut.get(L).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,Rt)}}},this.copyFramebufferToTexture=function(T,B,G=0){let k=Math.pow(2,-G),z=Math.floor(B.image.width*k),dt=Math.floor(B.image.height*k);Bt.setTexture2D(B,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,T.x,T.y,z,dt),wt.unbindTexture()},this.copyTextureToTexture=function(T,B,G,k=0){let z=B.image.width,dt=B.image.height,yt=gt.convert(G.format),Tt=gt.convert(G.type);if(Bt.setTexture2D(G,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment),B.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,k,T.x,T.y,z,dt,yt,Tt,B.image.data);else if(B.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,k,T.x,T.y,B.mipmaps[0].width,B.mipmaps[0].height,yt,B.mipmaps[0].data);else N.texSubImage2D(N.TEXTURE_2D,k,T.x,T.y,yt,Tt,B.image);if(k===0&&G.generateMipmaps)N.generateMipmap(N.TEXTURE_2D);wt.unbindTexture()},this.copyTextureToTexture3D=function(T,B,G,k,z=0){if(A.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let dt=T.max.x-T.min.x+1,yt=T.max.y-T.min.y+1,Tt=T.max.z-T.min.z+1,Rt=gt.convert(k.format),Ot=gt.convert(k.type),Lt;if(k.isData3DTexture)Bt.setTexture3D(k,0),Lt=N.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)Bt.setTexture2DArray(k,0),Lt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let It=N.getParameter(N.UNPACK_ROW_LENGTH),oe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ae=N.getParameter(N.UNPACK_SKIP_PIXELS),pe=N.getParameter(N.UNPACK_SKIP_ROWS),qe=N.getParameter(N.UNPACK_SKIP_IMAGES),se=G.isCompressedTexture?G.mipmaps[z]:G.image;if(N.pixelStorei(N.UNPACK_ROW_LENGTH,se.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,se.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,T.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,T.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,T.min.z),G.isDataTexture||G.isData3DTexture)N.texSubImage3D(Lt,z,B.x,B.y,B.z,dt,yt,Tt,Rt,Ot,se.data);else if(G.isCompressedArrayTexture)console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(Lt,z,B.x,B.y,B.z,dt,yt,Tt,Rt,se.data);else N.texSubImage3D(Lt,z,B.x,B.y,B.z,dt,yt,Tt,Rt,Ot,se);if(N.pixelStorei(N.UNPACK_ROW_LENGTH,It),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ae),N.pixelStorei(N.UNPACK_SKIP_ROWS,pe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe),z===0&&k.generateMipmaps)N.generateMipmap(Lt);wt.unbindTexture()},this.initTexture=function(T){if(T.isCubeTexture)Bt.setTextureCube(T,0);else if(T.isData3DTexture)Bt.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)Bt.setTexture2DArray(T,0);else Bt.setTexture2D(T,0);wt.unbindTexture()},this.resetState=function(){I=0,O=0,L=null,wt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(s){this._outputColorSpace=s;let r=this.getContext();r.drawingBufferColorSpace=s==="display-p3"?"display-p3":"srgb",r.unpackColorSpace=Qt.workingColorSpace==="display-p3-linear"?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace==="srgb"?3001:3000}set outputEncoding(s){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=s===3001?"srgb":"srgb-linear"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(s){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=s}}class Ca extends Yi{}Ca.prototype.isWebGL1Renderer=!0;class li extends _e{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(s,r){if(super.copy(s,r),s.background!==null)this.background=s.background.clone();if(s.environment!==null)this.environment=s.environment.clone();if(s.fog!==null)this.fog=s.fog.clone();if(this.backgroundBlurriness=s.backgroundBlurriness,this.backgroundIntensity=s.backgroundIntensity,s.overrideMaterial!==null)this.overrideMaterial=s.overrideMaterial.clone();return this.matrixAutoUpdate=s.matrixAutoUpdate,this}toJSON(s){let r=super.toJSON(s);if(this.fog!==null)r.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)r.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)r.object.backgroundIntensity=this.backgroundIntensity;return r}}class ze{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(s,r){let o=this.getUtoTmapping(s);return this.getPoint(o,r)}getPoints(s=5){let r=[];for(let o=0;o<=s;o++)r.push(this.getPoint(o/s));return r}getSpacedPoints(s=5){let r=[];for(let o=0;o<=s;o++)r.push(this.getPointAt(o/s));return r}getLength(){let s=this.getLengths();return s[s.length-1]}getLengths(s=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===s+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let r=[],o,l=this.getPoint(0),c=0;r.push(0);for(let h=1;h<=s;h++)o=this.getPoint(h/s),c+=o.distanceTo(l),r.push(c),l=o;return this.cacheArcLengths=r,r}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(s,r){let o=this.getLengths(),l=0,c=o.length,h;if(r)h=r;else h=s*o[c-1];let d=0,u=c-1,f;while(d<=u)if(l=Math.floor(d+(u-d)/2),f=o[l]-h,f<0)d=l+1;else if(f>0)u=l-1;else{u=l;break}if(l=u,o[l]===h)return l/(c-1);let p=o[l],g=o[l+1]-p,_=(h-p)/g;return(l+_)/(c-1)}getTangent(s,r){let l=s-0.0001,c=s+0.0001;if(l<0)l=0;if(c>1)c=1;let h=this.getPoint(l),d=this.getPoint(c),u=r||(h.isVector2?new ft:new D);return u.copy(d).sub(h).normalize(),u}getTangentAt(s,r){let o=this.getUtoTmapping(s);return this.getTangent(o,r)}computeFrenetFrames(s,r){let o=new D,l=[],c=[],h=[],d=new D,u=new le;for(let _=0;_<=s;_++){let y=_/s;l[_]=this.getTangentAt(y,new D)}c[0]=new D,h[0]=new D;let f=Number.MAX_VALUE,p=Math.abs(l[0].x),m=Math.abs(l[0].y),g=Math.abs(l[0].z);if(p<=f)f=p,o.set(1,0,0);if(m<=f)f=m,o.set(0,1,0);if(g<=f)o.set(0,0,1);d.crossVectors(l[0],o).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let _=1;_<=s;_++){if(c[_]=c[_-1].clone(),h[_]=h[_-1].clone(),d.crossVectors(l[_-1],l[_]),d.length()>Number.EPSILON){d.normalize();let y=Math.acos(ge(l[_-1].dot(l[_]),-1,1));c[_].applyMatrix4(u.makeRotationAxis(d,y))}h[_].crossVectors(l[_],c[_])}if(r===!0){let _=Math.acos(ge(c[0].dot(c[s]),-1,1));if(_/=s,l[0].dot(d.crossVectors(c[0],c[s]))>0)_=-_;for(let y=1;y<=s;y++)c[y].applyMatrix4(u.makeRotationAxis(l[y],_*y)),h[y].crossVectors(l[y],c[y])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(s){return this.arcLengthDivisions=s.arcLengthDivisions,this}toJSON(){let s={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return s.arcLengthDivisions=this.arcLengthDivisions,s.type=this.type,s}fromJSON(s){return this.arcLengthDivisions=s.arcLengthDivisions,this}}class Zi extends ze{constructor(s=0,r=0,o=1,l=1,c=0,h=Math.PI*2,d=!1,u=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=s,this.aY=r,this.xRadius=o,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=u}getPoint(s,r){let o=r||new ft,l=Math.PI*2,c=this.aEndAngle-this.aStartAngle,h=Math.abs(c)<Number.EPSILON;while(c<0)c+=l;while(c>l)c-=l;if(c<Number.EPSILON)if(h)c=0;else c=l;if(this.aClockwise===!0&&!h)if(c===l)c=-l;else c=c-l;let d=this.aStartAngle+s*c,u=this.aX+this.xRadius*Math.cos(d),f=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){let p=Math.cos(this.aRotation),m=Math.sin(this.aRotation),g=u-this.aX,_=f-this.aY;u=g*p-_*m+this.aX,f=g*m+_*p+this.aY}return o.set(u,f)}copy(s){return super.copy(s),this.aX=s.aX,this.aY=s.aY,this.xRadius=s.xRadius,this.yRadius=s.yRadius,this.aStartAngle=s.aStartAngle,this.aEndAngle=s.aEndAngle,this.aClockwise=s.aClockwise,this.aRotation=s.aRotation,this}toJSON(){let s=super.toJSON();return s.aX=this.aX,s.aY=this.aY,s.xRadius=this.xRadius,s.yRadius=this.yRadius,s.aStartAngle=this.aStartAngle,s.aEndAngle=this.aEndAngle,s.aClockwise=this.aClockwise,s.aRotation=this.aRotation,s}fromJSON(s){return super.fromJSON(s),this.aX=s.aX,this.aY=s.aY,this.xRadius=s.xRadius,this.yRadius=s.yRadius,this.aStartAngle=s.aStartAngle,this.aEndAngle=s.aEndAngle,this.aClockwise=s.aClockwise,this.aRotation=s.aRotation,this}}class Pa extends Zi{constructor(s,r,o,l,c,h){super(s,r,o,o,l,c,h);this.isArcCurve=!0,this.type="ArcCurve"}}function Zs(){let s=0,r=0,o=0,l=0;function c(h,d,u,f){s=h,r=u,o=-3*h+3*d-2*u-f,l=2*h-2*d+u+f}return{initCatmullRom:function(h,d,u,f,p){c(d,u,p*(u-h),p*(f-d))},initNonuniformCatmullRom:function(h,d,u,f,p,m,g){let _=(d-h)/p-(u-h)/(p+m)+(u-d)/m,y=(u-d)/m-(f-d)/(m+g)+(f-u)/g;_*=m,y*=m,c(d,u,_,y)},calc:function(h){let d=h*h,u=d*h;return s+r*h+o*d+l*u}}}var Bi=new D,Rs=new Zs,Cs=new Zs,Ps=new Zs;class La extends ze{constructor(s=[],r=!1,o="centripetal",l=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=s,this.closed=r,this.curveType=o,this.tension=l}getPoint(s,r=new D){let o=r,l=this.points,c=l.length,h=(c-(this.closed?0:1))*s,d=Math.floor(h),u=h-d;if(this.closed)d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c;else if(u===0&&d===c-1)d=c-2,u=1;let f,p;if(this.closed||d>0)f=l[(d-1)%c];else Bi.subVectors(l[0],l[1]).add(l[0]),f=Bi;let m=l[d%c],g=l[(d+1)%c];if(this.closed||d+2<c)p=l[(d+2)%c];else Bi.subVectors(l[c-1],l[c-2]).add(l[c-1]),p=Bi;if(this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?0.5:0.25,y=Math.pow(f.distanceToSquared(m),_),S=Math.pow(m.distanceToSquared(g),_),E=Math.pow(g.distanceToSquared(p),_);if(S<0.0001)S=1;if(y<0.0001)y=S;if(E<0.0001)E=S;Rs.initNonuniformCatmullRom(f.x,m.x,g.x,p.x,y,S,E),Cs.initNonuniformCatmullRom(f.y,m.y,g.y,p.y,y,S,E),Ps.initNonuniformCatmullRom(f.z,m.z,g.z,p.z,y,S,E)}else if(this.curveType==="catmullrom")Rs.initCatmullRom(f.x,m.x,g.x,p.x,this.tension),Cs.initCatmullRom(f.y,m.y,g.y,p.y,this.tension),Ps.initCatmullRom(f.z,m.z,g.z,p.z,this.tension);return o.set(Rs.calc(u),Cs.calc(u),Ps.calc(u)),o}copy(s){super.copy(s),this.points=[];for(let r=0,o=s.points.length;r<o;r++){let l=s.points[r];this.points.push(l.clone())}return this.closed=s.closed,this.curveType=s.curveType,this.tension=s.tension,this}toJSON(){let s=super.toJSON();s.points=[];for(let r=0,o=this.points.length;r<o;r++){let l=this.points[r];s.points.push(l.toArray())}return s.closed=this.closed,s.curveType=this.curveType,s.tension=this.tension,s}fromJSON(s){super.fromJSON(s),this.points=[];for(let r=0,o=s.points.length;r<o;r++){let l=s.points[r];this.points.push(new D().fromArray(l))}return this.closed=s.closed,this.curveType=s.curveType,this.tension=s.tension,this}}function Kr(s,r,o,l,c){let h=(l-r)*0.5,d=(c-o)*0.5,u=s*s,f=s*u;return(2*o-2*l+h+d)*f+(-3*o+3*l-2*h-d)*u+h*s+o}function ju(s,r){let o=1-s;return o*o*r}function td(s,r){return 2*(1-s)*s*r}function ed(s,r){return s*s*r}function si(s,r,o,l){return ju(s,r)+td(s,o)+ed(s,l)}function nd(s,r){let o=1-s;return o*o*o*r}function id(s,r){let o=1-s;return 3*o*o*s*r}function sd(s,r){return 3*(1-s)*s*s*r}function rd(s,r){return s*s*s*r}function ri(s,r,o,l,c){return nd(s,r)+id(s,o)+sd(s,l)+rd(s,c)}class Js extends ze{constructor(s=new ft,r=new ft,o=new ft,l=new ft){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=s,this.v1=r,this.v2=o,this.v3=l}getPoint(s,r=new ft){let o=r,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return o.set(ri(s,l.x,c.x,h.x,d.x),ri(s,l.y,c.y,h.y,d.y)),o}copy(s){return super.copy(s),this.v0.copy(s.v0),this.v1.copy(s.v1),this.v2.copy(s.v2),this.v3.copy(s.v3),this}toJSON(){let s=super.toJSON();return s.v0=this.v0.toArray(),s.v1=this.v1.toArray(),s.v2=this.v2.toArray(),s.v3=this.v3.toArray(),s}fromJSON(s){return super.fromJSON(s),this.v0.fromArray(s.v0),this.v1.fromArray(s.v1),this.v2.fromArray(s.v2),this.v3.fromArray(s.v3),this}}class Ia extends ze{constructor(s=new D,r=new D,o=new D,l=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=s,this.v1=r,this.v2=o,this.v3=l}getPoint(s,r=new D){let o=r,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return o.set(ri(s,l.x,c.x,h.x,d.x),ri(s,l.y,c.y,h.y,d.y),ri(s,l.z,c.z,h.z,d.z)),o}copy(s){return super.copy(s),this.v0.copy(s.v0),this.v1.copy(s.v1),this.v2.copy(s.v2),this.v3.copy(s.v3),this}toJSON(){let s=super.toJSON();return s.v0=this.v0.toArray(),s.v1=this.v1.toArray(),s.v2=this.v2.toArray(),s.v3=this.v3.toArray(),s}fromJSON(s){return super.fromJSON(s),this.v0.fromArray(s.v0),this.v1.fromArray(s.v1),this.v2.fromArray(s.v2),this.v3.fromArray(s.v3),this}}class $s extends ze{constructor(s=new ft,r=new ft){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=s,this.v2=r}getPoint(s,r=new ft){let o=r;if(s===1)o.copy(this.v2);else o.copy(this.v2).sub(this.v1),o.multiplyScalar(s).add(this.v1);return o}getPointAt(s,r){return this.getPoint(s,r)}getTangent(s,r=new ft){return r.subVectors(this.v2,this.v1).normalize()}getTangentAt(s,r){return this.getTangent(s,r)}copy(s){return super.copy(s),this.v1.copy(s.v1),this.v2.copy(s.v2),this}toJSON(){let s=super.toJSON();return s.v1=this.v1.toArray(),s.v2=this.v2.toArray(),s}fromJSON(s){return super.fromJSON(s),this.v1.fromArray(s.v1),this.v2.fromArray(s.v2),this}}class Ua extends ze{constructor(s=new D,r=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=s,this.v2=r}getPoint(s,r=new D){let o=r;if(s===1)o.copy(this.v2);else o.copy(this.v2).sub(this.v1),o.multiplyScalar(s).add(this.v1);return o}getPointAt(s,r){return this.getPoint(s,r)}getTangent(s,r=new D){return r.subVectors(this.v2,this.v1).normalize()}getTangentAt(s,r){return this.getTangent(s,r)}copy(s){return super.copy(s),this.v1.copy(s.v1),this.v2.copy(s.v2),this}toJSON(){let s=super.toJSON();return s.v1=this.v1.toArray(),s.v2=this.v2.toArray(),s}fromJSON(s){return super.fromJSON(s),this.v1.fromArray(s.v1),this.v2.fromArray(s.v2),this}}class Ks extends ze{constructor(s=new ft,r=new ft,o=new ft){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=s,this.v1=r,this.v2=o}getPoint(s,r=new ft){let o=r,l=this.v0,c=this.v1,h=this.v2;return o.set(si(s,l.x,c.x,h.x),si(s,l.y,c.y,h.y)),o}copy(s){return super.copy(s),this.v0.copy(s.v0),this.v1.copy(s.v1),this.v2.copy(s.v2),this}toJSON(){let s=super.toJSON();return s.v0=this.v0.toArray(),s.v1=this.v1.toArray(),s.v2=this.v2.toArray(),s}fromJSON(s){return super.fromJSON(s),this.v0.fromArray(s.v0),this.v1.fromArray(s.v1),this.v2.fromArray(s.v2),this}}class Da extends ze{constructor(s=new D,r=new D,o=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=s,this.v1=r,this.v2=o}getPoint(s,r=new D){let o=r,l=this.v0,c=this.v1,h=this.v2;return o.set(si(s,l.x,c.x,h.x),si(s,l.y,c.y,h.y),si(s,l.z,c.z,h.z)),o}copy(s){return super.copy(s),this.v0.copy(s.v0),this.v1.copy(s.v1),this.v2.copy(s.v2),this}toJSON(){let s=super.toJSON();return s.v0=this.v0.toArray(),s.v1=this.v1.toArray(),s.v2=this.v2.toArray(),s}fromJSON(s){return super.fromJSON(s),this.v0.fromArray(s.v0),this.v1.fromArray(s.v1),this.v2.fromArray(s.v2),this}}class Qs extends ze{constructor(s=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=s}getPoint(s,r=new ft){let o=r,l=this.points,c=(l.length-1)*s,h=Math.floor(c),d=c-h,u=l[h===0?h:h-1],f=l[h],p=l[h>l.length-2?l.length-1:h+1],m=l[h>l.length-3?l.length-1:h+2];return o.set(Kr(d,u.x,f.x,p.x,m.x),Kr(d,u.y,f.y,p.y,m.y)),o}copy(s){super.copy(s),this.points=[];for(let r=0,o=s.points.length;r<o;r++){let l=s.points[r];this.points.push(l.clone())}return this}toJSON(){let s=super.toJSON();s.points=[];for(let r=0,o=this.points.length;r<o;r++){let l=this.points[r];s.points.push(l.toArray())}return s}fromJSON(s){super.fromJSON(s),this.points=[];for(let r=0,o=s.points.length;r<o;r++){let l=s.points[r];this.points.push(new ft().fromArray(l))}return this}}var Qr=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:La,CubicBezierCurve:Js,CubicBezierCurve3:Ia,EllipseCurve:Zi,LineCurve:$s,LineCurve3:Ua,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:Da,SplineCurve:Qs});class Na extends ze{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(s){this.curves.push(s)}closePath(){let s=this.curves[0].getPoint(0),r=this.curves[this.curves.length-1].getPoint(1);if(!s.equals(r)){let o=s.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qr[o](r,s))}return this}getPoint(s,r){let o=s*this.getLength(),l=this.getCurveLengths(),c=0;while(c<l.length){if(l[c]>=o){let h=l[c]-o,d=this.curves[c],u=d.getLength(),f=u===0?0:1-h/u;return d.getPointAt(f,r)}c++}return null}getLength(){let s=this.getCurveLengths();return s[s.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let s=[],r=0;for(let o=0,l=this.curves.length;o<l;o++)r+=this.curves[o].getLength(),s.push(r);return this.cacheLengths=s,s}getSpacedPoints(s=40){let r=[];for(let o=0;o<=s;o++)r.push(this.getPoint(o/s));if(this.autoClose)r.push(r[0]);return r}getPoints(s=12){let r=[],o;for(let l=0,c=this.curves;l<c.length;l++){let h=c[l],d=h.isEllipseCurve?s*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?s*h.points.length:s,u=h.getPoints(d);for(let f=0;f<u.length;f++){let p=u[f];if(o&&o.equals(p))continue;r.push(p),o=p}}if(this.autoClose&&r.length>1&&!r[r.length-1].equals(r[0]))r.push(r[0]);return r}copy(s){super.copy(s),this.curves=[];for(let r=0,o=s.curves.length;r<o;r++){let l=s.curves[r];this.curves.push(l.clone())}return this.autoClose=s.autoClose,this}toJSON(){let s=super.toJSON();s.autoClose=this.autoClose,s.curves=[];for(let r=0,o=this.curves.length;r<o;r++){let l=this.curves[r];s.curves.push(l.toJSON())}return s}fromJSON(s){super.fromJSON(s),this.autoClose=s.autoClose,this.curves=[];for(let r=0,o=s.curves.length;r<o;r++){let l=s.curves[r];this.curves.push(new Qr[l.type]().fromJSON(l))}return this}}class Fa extends Na{constructor(s){super();if(this.type="Path",this.currentPoint=new ft,s)this.setFromPoints(s)}setFromPoints(s){this.moveTo(s[0].x,s[0].y);for(let r=1,o=s.length;r<o;r++)this.lineTo(s[r].x,s[r].y);return this}moveTo(s,r){return this.currentPoint.set(s,r),this}lineTo(s,r){let o=new $s(this.currentPoint.clone(),new ft(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}quadraticCurveTo(s,r,o,l){let c=new Ks(this.currentPoint.clone(),new ft(s,r),new ft(o,l));return this.curves.push(c),this.currentPoint.set(o,l),this}bezierCurveTo(s,r,o,l,c,h){let d=new Js(this.currentPoint.clone(),new ft(s,r),new ft(o,l),new ft(c,h));return this.curves.push(d),this.currentPoint.set(c,h),this}splineThru(s){let r=[this.currentPoint.clone()].concat(s),o=new Qs(r);return this.curves.push(o),this.currentPoint.copy(s[s.length-1]),this}arc(s,r,o,l,c,h){let d=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(s+d,r+u,o,l,c,h),this}absarc(s,r,o,l,c,h){return this.absellipse(s,r,o,o,l,c,h),this}ellipse(s,r,o,l,c,h,d,u){let f=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(s+f,r+p,o,l,c,h,d,u),this}absellipse(s,r,o,l,c,h,d,u){let f=new Zi(s,r,o,l,c,h,d,u);if(this.curves.length>0){let m=f.getPoint(0);if(!m.equals(this.currentPoint))this.lineTo(m.x,m.y)}this.curves.push(f);let p=f.getPoint(1);return this.currentPoint.copy(p),this}copy(s){return super.copy(s),this.currentPoint.copy(s.currentPoint),this}toJSON(){let s=super.toJSON();return s.currentPoint=this.currentPoint.toArray(),s}fromJSON(s){return super.fromJSON(s),this.currentPoint.fromArray(s.currentPoint),this}}class js extends Ve{constructor(s=[new ft(0,-0.5),new ft(0.5,0),new ft(0,0.5)],r=12,o=0,l=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:s,segments:r,phiStart:o,phiLength:l},r=Math.floor(r),l=ge(l,0,Math.PI*2);let c=[],h=[],d=[],u=[],f=[],p=1/r,m=new D,g=new ft,_=new D,y=new D,S=new D,E=0,x=0;for(let v=0;v<=s.length-1;v++)switch(v){case 0:E=s[v+1].x-s[v].x,x=s[v+1].y-s[v].y,_.x=x*1,_.y=-E,_.z=x*0,S.copy(_),_.normalize(),u.push(_.x,_.y,_.z);break;case s.length-1:u.push(S.x,S.y,S.z);break;default:E=s[v+1].x-s[v].x,x=s[v+1].y-s[v].y,_.x=x*1,_.y=-E,_.z=x*0,y.copy(_),_.x+=S.x,_.y+=S.y,_.z+=S.z,_.normalize(),u.push(_.x,_.y,_.z),S.copy(y)}for(let v=0;v<=r;v++){let A=o+v*p*l,w=Math.sin(A),I=Math.cos(A);for(let O=0;O<=s.length-1;O++){m.x=s[O].x*w,m.y=s[O].y,m.z=s[O].x*I,h.push(m.x,m.y,m.z),g.x=v/r,g.y=O/(s.length-1),d.push(g.x,g.y);let L=u[3*O+0]*w,F=u[3*O+1],K=u[3*O+0]*I;f.push(L,F,K)}}for(let v=0;v<r;v++)for(let A=0;A<s.length-1;A++){let w=A+v*s.length,I=w,O=w+s.length,L=w+s.length+1,F=w+1;c.push(I,O,F),c.push(L,F,O)}this.setIndex(c),this.setAttribute("position",new xe(h,3)),this.setAttribute("uv",new xe(d,2)),this.setAttribute("normal",new xe(f,3))}copy(s){return super.copy(s),this.parameters=Object.assign({},s.parameters),this}static fromJSON(s){return new js(s.points,s.segments,s.phiStart,s.phiLength)}}class Ji extends js{constructor(s=1,r=1,o=4,l=8){let c=new Fa;c.absarc(0,-r/2,s,Math.PI*1.5,0),c.absarc(0,r/2,s,0,Math.PI*0.5);super(c.getPoints(o),l);this.type="CapsuleGeometry",this.parameters={radius:s,length:r,capSegments:o,radialSegments:l}}static fromJSON(s){return new Ji(s.radius,s.length,s.capSegments,s.radialSegments)}}class $i extends Ve{constructor(s=1,r=32,o=0,l=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:s,segments:r,thetaStart:o,thetaLength:l},r=Math.max(3,r);let c=[],h=[],d=[],u=[],f=new D,p=new ft;h.push(0,0,0),d.push(0,0,1),u.push(0.5,0.5);for(let m=0,g=3;m<=r;m++,g+=3){let _=o+m/r*l;f.x=s*Math.cos(_),f.y=s*Math.sin(_),h.push(f.x,f.y,f.z),d.push(0,0,1),p.x=(h[g]/s+1)/2,p.y=(h[g+1]/s+1)/2,u.push(p.x,p.y)}for(let m=1;m<=r;m++)c.push(m,m+1,0);this.setIndex(c),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(u,2))}copy(s){return super.copy(s),this.parameters=Object.assign({},s.parameters),this}static fromJSON(s){return new $i(s.radius,s.segments,s.thetaStart,s.thetaLength)}}class ci extends Ve{constructor(s=1,r=1,o=1,l=32,c=1,h=!1,d=0,u=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:s,radiusBottom:r,height:o,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:u};let f=this;l=Math.floor(l),c=Math.floor(c);let p=[],m=[],g=[],_=[],y=0,S=[],E=o/2,x=0;if(v(),h===!1){if(s>0)A(!0);if(r>0)A(!1)}this.setIndex(p),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(_,2));function v(){let w=new D,I=new D,O=0,L=(r-s)/o;for(let F=0;F<=c;F++){let K=[],W=F/c,b=W*(r-s)+s;for(let R=0;R<=l;R++){let Y=R/l,st=Y*u+d,U=Math.sin(st),q=Math.cos(st);I.x=b*U,I.y=-W*o+E,I.z=b*q,m.push(I.x,I.y,I.z),w.set(U,L,q).normalize(),g.push(w.x,w.y,w.z),_.push(Y,1-W),K.push(y++)}S.push(K)}for(let F=0;F<l;F++)for(let K=0;K<c;K++){let W=S[K][F],b=S[K+1][F],R=S[K+1][F+1],Y=S[K][F+1];p.push(W,b,Y),p.push(b,R,Y),O+=6}f.addGroup(x,O,0),x+=O}function A(w){let I=y,O=new ft,L=new D,F=0,K=w===!0?s:r,W=w===!0?1:-1;for(let R=1;R<=l;R++)m.push(0,E*W,0),g.push(0,W,0),_.push(0.5,0.5),y++;let b=y;for(let R=0;R<=l;R++){let st=R/l*u+d,U=Math.cos(st),q=Math.sin(st);L.x=K*q,L.y=E*W,L.z=K*U,m.push(L.x,L.y,L.z),g.push(0,W,0),O.x=U*0.5+0.5,O.y=q*0.5*W+0.5,_.push(O.x,O.y),y++}for(let R=0;R<l;R++){let Y=I+R,st=b+R;if(w===!0)p.push(st,st+1,Y);else p.push(st+1,st,Y);F+=3}f.addGroup(x,F,w===!0?1:2),x+=F}}copy(s){return super.copy(s),this.parameters=Object.assign({},s.parameters),this}static fromJSON(s){return new ci(s.radiusTop,s.radiusBottom,s.height,s.radialSegments,s.heightSegments,s.openEnded,s.thetaStart,s.thetaLength)}}class hi extends ci{constructor(s=1,r=1,o=32,l=1,c=!1,h=0,d=Math.PI*2){super(0,s,r,o,l,c,h,d);this.type="ConeGeometry",this.parameters={radius:s,height:r,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:h,thetaLength:d}}static fromJSON(s){return new hi(s.radius,s.height,s.radialSegments,s.heightSegments,s.openEnded,s.thetaStart,s.thetaLength)}}class Sn extends Xn{constructor(s){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(s)}copy(s){return super.copy(s),this.defines={STANDARD:""},this.color.copy(s.color),this.roughness=s.roughness,this.metalness=s.metalness,this.map=s.map,this.lightMap=s.lightMap,this.lightMapIntensity=s.lightMapIntensity,this.aoMap=s.aoMap,this.aoMapIntensity=s.aoMapIntensity,this.emissive.copy(s.emissive),this.emissiveMap=s.emissiveMap,this.emissiveIntensity=s.emissiveIntensity,this.bumpMap=s.bumpMap,this.bumpScale=s.bumpScale,this.normalMap=s.normalMap,this.normalMapType=s.normalMapType,this.normalScale.copy(s.normalScale),this.displacementMap=s.displacementMap,this.displacementScale=s.displacementScale,this.displacementBias=s.displacementBias,this.roughnessMap=s.roughnessMap,this.metalnessMap=s.metalnessMap,this.alphaMap=s.alphaMap,this.envMap=s.envMap,this.envMapIntensity=s.envMapIntensity,this.wireframe=s.wireframe,this.wireframeLinewidth=s.wireframeLinewidth,this.wireframeLinecap=s.wireframeLinecap,this.wireframeLinejoin=s.wireframeLinejoin,this.flatShading=s.flatShading,this.fog=s.fog,this}}function zi(s,r,o){if(!s||!o&&s.constructor===r)return s;if(typeof r.BYTES_PER_ELEMENT==="number")return new r(s);return Array.prototype.slice.call(s)}function ad(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}class ui{constructor(s,r,o,l){this.parameterPositions=s,this._cachedIndex=0,this.resultBuffer=l!==void 0?l:new r.constructor(o),this.sampleValues=r,this.valueSize=o,this.settings=null,this.DefaultSettings_={}}evaluate(s){let r=this.parameterPositions,o=this._cachedIndex,l=r[o],c=r[o-1];n:{t:{let h;e:{i:if(!(s<l)){for(let d=o+2;;){if(l===void 0){if(s<c)break i;return o=r.length,this._cachedIndex=o,this.copySampleValue_(o-1)}if(o===d)break;if(c=l,l=r[++o],s<l)break t}h=r.length;break e}if(!(s>=c)){let d=r[1];if(s<d)o=2,c=d;for(let u=o-2;;){if(c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===u)break;if(l=c,c=r[--o-1],s>=c)break t}h=o,o=0;break e}break n}while(o<h){let d=o+h>>>1;if(s<r[d])h=d;else o=d+1}if(l=r[o],c=r[o-1],c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(l===void 0)return o=r.length,this._cachedIndex=o,this.copySampleValue_(o-1)}this._cachedIndex=o,this.intervalChanged_(o,c,l)}return this.interpolate_(o,c,s,l)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=s*l;for(let h=0;h!==l;++h)r[h]=o[c+h];return r}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Oa extends ui{constructor(s,r,o,l){super(s,r,o,l);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(s,r,o){let l=this.parameterPositions,c=s-2,h=s+1,d=l[c],u=l[h];if(d===void 0)switch(this.getSettings_().endingStart){case 2401:c=s,d=2*r-o;break;case 2402:c=l.length-2,d=r+l[c]-l[c+1];break;default:c=s,d=o}if(u===void 0)switch(this.getSettings_().endingEnd){case 2401:h=s,u=2*o-r;break;case 2402:h=1,u=o+l[1]-l[0];break;default:h=s-1,u=r}let f=(o-r)*0.5,p=this.valueSize;this._weightPrev=f/(r-d),this._weightNext=f/(u-o),this._offsetPrev=c*p,this._offsetNext=h*p}interpolate_(s,r,o,l){let c=this.resultBuffer,h=this.sampleValues,d=this.valueSize,u=s*d,f=u-d,p=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,_=this._weightNext,y=(o-r)/(l-r),S=y*y,E=S*y,x=-g*E+2*g*S-g*y,v=(1+g)*E+(-1.5-2*g)*S+(-0.5+g)*y+1,A=(-1-_)*E+(1.5+_)*S+0.5*y,w=_*E-_*S;for(let I=0;I!==d;++I)c[I]=x*h[p+I]+v*h[f+I]+A*h[u+I]+w*h[m+I];return c}}class Ba extends ui{constructor(s,r,o,l){super(s,r,o,l)}interpolate_(s,r,o,l){let c=this.resultBuffer,h=this.sampleValues,d=this.valueSize,u=s*d,f=u-d,p=(o-r)/(l-r),m=1-p;for(let g=0;g!==d;++g)c[g]=h[f+g]*m+h[u+g]*p;return c}}class za extends ui{constructor(s,r,o,l){super(s,r,o,l)}interpolate_(s){return this.copySampleValue_(s-1)}}class Xe{constructor(s,r,o,l){if(s===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(r===void 0||r.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+s);this.name=s,this.times=zi(r,this.TimeBufferType),this.values=zi(o,this.ValueBufferType),this.setInterpolation(l||this.DefaultInterpolation)}static toJSON(s){let r=s.constructor,o;if(r.toJSON!==this.toJSON)o=r.toJSON(s);else{o={name:s.name,times:zi(s.times,Array),values:zi(s.values,Array)};let l=s.getInterpolation();if(l!==s.DefaultInterpolation)o.interpolation=l}return o.type=s.ValueTypeName,o}InterpolantFactoryMethodDiscrete(s){return new za(this.times,this.values,this.getValueSize(),s)}InterpolantFactoryMethodLinear(s){return new Ba(this.times,this.values,this.getValueSize(),s)}InterpolantFactoryMethodSmooth(s){return new Oa(this.times,this.values,this.getValueSize(),s)}setInterpolation(s){let r;switch(s){case 2300:r=this.InterpolantFactoryMethodDiscrete;break;case 2301:r=this.InterpolantFactoryMethodLinear;break;case 2302:r=this.InterpolantFactoryMethodSmooth;break}if(r===void 0){let o="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(s!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(o);return console.warn("THREE.KeyframeTrack:",o),this}return this.createInterpolant=r,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(s){if(s!==0){let r=this.times;for(let o=0,l=r.length;o!==l;++o)r[o]+=s}return this}scale(s){if(s!==1){let r=this.times;for(let o=0,l=r.length;o!==l;++o)r[o]*=s}return this}trim(s,r){let o=this.times,l=o.length,c=0,h=l-1;while(c!==l&&o[c]<s)++c;while(h!==-1&&o[h]>r)--h;if(++h,c!==0||h!==l){if(c>=h)h=Math.max(h,1),c=h-1;let d=this.getValueSize();this.times=o.slice(c,h),this.values=this.values.slice(c*d,h*d)}return this}validate(){let s=!0,r=this.getValueSize();if(r-Math.floor(r)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),s=!1;let o=this.times,l=this.values,c=o.length;if(c===0)console.error("THREE.KeyframeTrack: Track is empty.",this),s=!1;let h=null;for(let d=0;d!==c;d++){let u=o[d];if(typeof u==="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,d,u),s=!1;break}if(h!==null&&h>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,d,u,h),s=!1;break}h=u}if(l!==void 0){if(ad(l))for(let d=0,u=l.length;d!==u;++d){let f=l[d];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,d,f),s=!1;break}}}return s}optimize(){let s=this.times.slice(),r=this.values.slice(),o=this.getValueSize(),l=this.getInterpolation()===2302,c=s.length-1,h=1;for(let d=1;d<c;++d){let u=!1,f=s[d],p=s[d+1];if(f!==p&&(d!==1||f!==s[0]))if(!l){let m=d*o,g=m-o,_=m+o;for(let y=0;y!==o;++y){let S=r[m+y];if(S!==r[g+y]||S!==r[_+y]){u=!0;break}}}else u=!0;if(u){if(d!==h){s[h]=s[d];let m=d*o,g=h*o;for(let _=0;_!==o;++_)r[g+_]=r[m+_]}++h}}if(c>0){s[h]=s[c];for(let d=c*o,u=h*o,f=0;f!==o;++f)r[u+f]=r[d+f];++h}if(h!==s.length)this.times=s.slice(0,h),this.values=r.slice(0,h*o);else this.times=s,this.values=r;return this}clone(){let s=this.times.slice(),r=this.values.slice(),l=new this.constructor(this.name,s,r);return l.createInterpolant=this.createInterpolant,l}}Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=2301;class Yn extends Xe{}Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=2300;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;class Ga extends Xe{}Ga.prototype.ValueTypeName="color";class Ha extends Xe{}Ha.prototype.ValueTypeName="number";class ka extends ui{constructor(s,r,o,l){super(s,r,o,l)}interpolate_(s,r,o,l){let c=this.resultBuffer,h=this.sampleValues,d=this.valueSize,u=(o-r)/(l-r),f=s*d;for(let p=f+d;f!==p;f+=4)Mn.slerpFlat(c,0,h,f-d,h,f,u);return c}}class Ki extends Xe{InterpolantFactoryMethodLinear(s){return new ka(this.times,this.values,this.getValueSize(),s)}}Ki.prototype.ValueTypeName="quaternion";Ki.prototype.DefaultInterpolation=2301;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;class Zn extends Xe{}Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=2300;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;class Wa extends Xe{}Wa.prototype.ValueTypeName="vector";class Va{constructor(s,r,o){let l=this,c=!1,h=0,d=0,u=void 0,f=[];this.onStart=void 0,this.onLoad=s,this.onProgress=r,this.onError=o,this.itemStart=function(p){if(d++,c===!1){if(l.onStart!==void 0)l.onStart(p,h,d)}c=!0},this.itemEnd=function(p){if(h++,l.onProgress!==void 0)l.onProgress(p,h,d);if(h===d){if(c=!1,l.onLoad!==void 0)l.onLoad()}},this.itemError=function(p){if(l.onError!==void 0)l.onError(p)},this.resolveURL=function(p){if(u)return u(p);return p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,m){return f.push(p,m),this},this.removeHandler=function(p){let m=f.indexOf(p);if(m!==-1)f.splice(m,2);return this},this.getHandler=function(p){for(let m=0,g=f.length;m<g;m+=2){let _=f[m],y=f[m+1];if(_.global)_.lastIndex=0;if(_.test(p))return y}return null}}}var od=new Va;class Xa{constructor(s){this.manager=s!==void 0?s:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(s,r){let o=this;return new Promise(function(l,c){o.load(s,l,r,c)})}parse(){}setCrossOrigin(s){return this.crossOrigin=s,this}setWithCredentials(s){return this.withCredentials=s,this}setPath(s){return this.path=s,this}setResourcePath(s){return this.resourcePath=s,this}setRequestHeader(s){return this.requestHeader=s,this}}Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";class Qi extends _e{constructor(s,r=1){super();this.isLight=!0,this.type="Light",this.color=new qt(s),this.intensity=r}dispose(){}copy(s,r){return super.copy(s,r),this.color.copy(s.color),this.intensity=s.intensity,this}toJSON(s){let r=super.toJSON(s);if(r.object.color=this.color.getHex(),r.object.intensity=this.intensity,this.groundColor!==void 0)r.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)r.object.distance=this.distance;if(this.angle!==void 0)r.object.angle=this.angle;if(this.decay!==void 0)r.object.decay=this.decay;if(this.penumbra!==void 0)r.object.penumbra=this.penumbra;if(this.shadow!==void 0)r.object.shadow=this.shadow.toJSON();return r}}class tr extends Qi{constructor(s,r,o){super(s,o);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(r)}copy(s,r){return super.copy(s,r),this.groundColor.copy(s.groundColor),this}}var Ls=new le,jr=new D,ta=new D;class er{constructor(s){this.camera=s,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(s){let r=this.camera,o=this.matrix;jr.setFromMatrixPosition(s.matrixWorld),r.position.copy(jr),ta.setFromMatrixPosition(s.target.matrixWorld),r.lookAt(ta),r.updateMatrixWorld(),Ls.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ls),o.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),o.multiply(Ls)}getViewport(s){return this._viewports[s]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(s){return this.camera=s.camera.clone(),this.bias=s.bias,this.radius=s.radius,this.mapSize.copy(s.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let s={};if(this.bias!==0)s.bias=this.bias;if(this.normalBias!==0)s.normalBias=this.normalBias;if(this.radius!==1)s.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)s.mapSize=this.mapSize.toArray();return s.camera=this.camera.toJSON(!1).object,delete s.camera.matrix,s}}var ea=new le,ni=new D,Is=new D;class qa extends er{constructor(){super(new Ee(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(s,r=0){let o=this.camera,l=this.matrix,c=s.distance||o.far;if(c!==o.far)o.far=c,o.updateProjectionMatrix();ni.setFromMatrixPosition(s.matrixWorld),o.position.copy(ni),Is.copy(o.position),Is.add(this._cubeDirections[r]),o.up.copy(this._cubeUps[r]),o.lookAt(Is),o.updateMatrixWorld(),l.makeTranslation(-ni.x,-ni.y,-ni.z),ea.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ea)}}class di extends Qi{constructor(s,r,o=0,l=2){super(s,r);this.isPointLight=!0,this.type="PointLight",this.distance=o,this.decay=l,this.shadow=new qa}get power(){return this.intensity*4*Math.PI}set power(s){this.intensity=s/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(s,r){return super.copy(s,r),this.distance=s.distance,this.decay=s.decay,this.shadow=s.shadow.clone(),this}}class Ya extends er{constructor(){super(new Xs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ji extends Qi{constructor(s,r){super(s,r);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Ya}dispose(){this.shadow.dispose()}copy(s){return super.copy(s),this.target=s.target.clone(),this.shadow=s.shadow.clone(),this}}var nr="\\[\\]\\.:\\/",ld=new RegExp("["+nr+"]","g"),ir="[^"+nr+"]",cd="[^"+nr.replace("\\.","")+"]",hd=/((?:WC+[\/:])*)/.source.replace("WC",ir),ud=/(WCOD+)?/.source.replace("WCOD",cd),dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ir),fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ir),pd=new RegExp("^"+hd+ud+dd+fd+"$"),md=["material","materials","bones","map"];class Za{constructor(s,r,o){let l=o||Kt.parseTrackName(r);this._targetGroup=s,this._bindings=s.subscribe_(r,l)}getValue(s,r){this.bind();let o=this._targetGroup.nCachedObjects_,l=this._bindings[o];if(l!==void 0)l.getValue(s,r)}setValue(s,r){let o=this._bindings;for(let l=this._targetGroup.nCachedObjects_,c=o.length;l!==c;++l)o[l].setValue(s,r)}bind(){let s=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=s.length;r!==o;++r)s[r].bind()}unbind(){let s=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=s.length;r!==o;++r)s[r].unbind()}}class Kt{constructor(s,r,o){this.path=r,this.parsedPath=o||Kt.parseTrackName(r),this.node=Kt.findNode(s,this.parsedPath.nodeName),this.rootNode=s,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(s,r,o){if(!(s&&s.isAnimationObjectGroup))return new Kt(s,r,o);else return new Kt.Composite(s,r,o)}static sanitizeNodeName(s){return s.replace(/\s/g,"_").replace(ld,"")}static parseTrackName(s){let r=pd.exec(s);if(r===null)throw Error("PropertyBinding: Cannot parse trackName: "+s);let o={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},l=o.nodeName&&o.nodeName.lastIndexOf(".");if(l!==void 0&&l!==-1){let c=o.nodeName.substring(l+1);if(md.indexOf(c)!==-1)o.nodeName=o.nodeName.substring(0,l),o.objectName=c}if(o.propertyName===null||o.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+s);return o}static findNode(s,r){if(r===void 0||r===""||r==="."||r===-1||r===s.name||r===s.uuid)return s;if(s.skeleton){let o=s.skeleton.getBoneByName(r);if(o!==void 0)return o}if(s.children){let o=function(c){for(let h=0;h<c.length;h++){let d=c[h];if(d.name===r||d.uuid===r)return d;let u=o(d.children);if(u)return u}return null},l=o(s.children);if(l)return l}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(s,r){s[r]=this.targetObject[this.propertyName]}_getValue_array(s,r){let o=this.resolvedProperty;for(let l=0,c=o.length;l!==c;++l)s[r++]=o[l]}_getValue_arrayElement(s,r){s[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(s,r){this.resolvedProperty.toArray(s,r)}_setValue_direct(s,r){this.targetObject[this.propertyName]=s[r]}_setValue_direct_setNeedsUpdate(s,r){this.targetObject[this.propertyName]=s[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(s,r){this.targetObject[this.propertyName]=s[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(s,r){let o=this.resolvedProperty;for(let l=0,c=o.length;l!==c;++l)o[l]=s[r++]}_setValue_array_setNeedsUpdate(s,r){let o=this.resolvedProperty;for(let l=0,c=o.length;l!==c;++l)o[l]=s[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(s,r){let o=this.resolvedProperty;for(let l=0,c=o.length;l!==c;++l)o[l]=s[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(s,r){this.resolvedProperty[this.propertyIndex]=s[r]}_setValue_arrayElement_setNeedsUpdate(s,r){this.resolvedProperty[this.propertyIndex]=s[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(s,r){this.resolvedProperty[this.propertyIndex]=s[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(s,r){this.resolvedProperty.fromArray(s,r)}_setValue_fromArray_setNeedsUpdate(s,r){this.resolvedProperty.fromArray(s,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(s,r){this.resolvedProperty.fromArray(s,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(s,r){this.bind(),this.getValue(s,r)}_setValue_unbound(s,r){this.bind(),this.setValue(s,r)}bind(){let s=this.node,r=this.parsedPath,{objectName:o,propertyName:l,propertyIndex:c}=r;if(!s)s=Kt.findNode(this.rootNode,r.nodeName),this.node=s;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!s){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(o){let f=r.objectIndex;switch(o){case"materials":if(!s.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!s.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}s=s.material.materials;break;case"bones":if(!s.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}s=s.skeleton.bones;for(let p=0;p<s.length;p++)if(s[p].name===f){f=p;break}break;case"map":if("map"in s){s=s.map;break}if(!s.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!s.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}s=s.material.map;break;default:if(s[o]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}s=s[o]}if(f!==void 0){if(s[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,s);return}s=s[f]}}let h=s[l];if(h===void 0){let f=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+l+" but it wasn't found.",s);return}let d=this.Versioning.None;if(this.targetObject=s,s.needsUpdate!==void 0)d=this.Versioning.NeedsUpdate;else if(s.matrixWorldNeedsUpdate!==void 0)d=this.Versioning.MatrixWorldNeedsUpdate;let u=this.BindingType.Direct;if(c!==void 0){if(l==="morphTargetInfluences"){if(!s.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!s.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(s.morphTargetDictionary[c]!==void 0)c=s.morphTargetDictionary[c]}u=this.BindingType.ArrayElement,this.resolvedProperty=h,this.propertyIndex=c}else if(h.fromArray!==void 0&&h.toArray!==void 0)u=this.BindingType.HasFromToArray,this.resolvedProperty=h;else if(Array.isArray(h))u=this.BindingType.EntireArray,this.resolvedProperty=h;else this.propertyName=l;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Kt.Composite=Za;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ed=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"161"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="161";var fi=new D;function Ue(s,r,o,l,c,h){let d=2*Math.PI*c/4,u=Math.max(h-2*c,0),f=Math.PI/4;fi.copy(r),fi[l]=0,fi.normalize();let p=0.5*d/(d+u),m=1-fi.angleTo(s)/f;if(Math.sign(fi[o])===1)return m*p;else return u/(d+u)+p+p*(1-m)}class sr extends je{constructor(s=1,r=1,o=1,l=2,c=0.1){l=l*2+1,c=Math.min(s/2,r/2,o/2,c);super(1,1,1,l,l,l);if(l===1)return;let h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;let d=new D,u=new D,f=new D(s,r,o).divideScalar(2).subScalar(c),p=this.attributes.position.array,m=this.attributes.normal.array,g=this.attributes.uv.array,_=p.length/6,y=new D,S=0.5/l;for(let E=0,x=0;E<p.length;E+=3,x+=2)switch(d.fromArray(p,E),u.copy(d),u.x-=Math.sign(u.x)*S,u.y-=Math.sign(u.y)*S,u.z-=Math.sign(u.z)*S,u.normalize(),p[E+0]=f.x*Math.sign(d.x)+u.x*c,p[E+1]=f.y*Math.sign(d.y)+u.y*c,p[E+2]=f.z*Math.sign(d.z)+u.z*c,m[E+0]=u.x,m[E+1]=u.y,m[E+2]=u.z,Math.floor(E/_)){case 0:y.set(1,0,0),g[x+0]=Ue(y,u,"z","y",c,o),g[x+1]=1-Ue(y,u,"y","z",c,r);break;case 1:y.set(-1,0,0),g[x+0]=1-Ue(y,u,"z","y",c,o),g[x+1]=1-Ue(y,u,"y","z",c,r);break;case 2:y.set(0,1,0),g[x+0]=1-Ue(y,u,"x","z",c,s),g[x+1]=Ue(y,u,"z","x",c,o);break;case 3:y.set(0,-1,0),g[x+0]=1-Ue(y,u,"x","z",c,s),g[x+1]=1-Ue(y,u,"z","x",c,o);break;case 4:y.set(0,0,1),g[x+0]=1-Ue(y,u,"x","y",c,s),g[x+1]=1-Ue(y,u,"y","x",c,r);break;case 5:y.set(0,0,-1),g[x+0]=Ue(y,u,"x","y",c,s),g[x+1]=1-Ue(y,u,"y","x",c,r);break}}}class rr extends li{constructor(s=null){super();let r=new je;r.deleteAttribute("uv");let o=new Sn({side:na}),l=new Sn,c=5;if(s!==null&&s._useLegacyLights===!1)c=900;let h=new di(16777215,c,28,2);h.position.set(0.418,16.199,0.3),this.add(h);let d=new Zt(r,o);d.position.set(-0.757,13.219,0.717),d.scale.set(31.713,28.305,28.591),this.add(d);let u=new Zt(r,l);u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-0.195,0),u.scale.set(2.328,7.905,4.651),this.add(u);let f=new Zt(r,l);f.position.set(-5.607,-0.754,-0.758),f.rotation.set(0,0.994,0),f.scale.set(1.97,1.534,3.955),this.add(f);let p=new Zt(r,l);p.position.set(6.167,0.857,7.803),p.rotation.set(0,0.561,0),p.scale.set(3.927,6.285,3.687),this.add(p);let m=new Zt(r,l);m.position.set(-2.017,0.018,6.124),m.rotation.set(0,0.333,0),m.scale.set(2.002,4.566,2.064),this.add(m);let g=new Zt(r,l);g.position.set(2.291,-0.756,-2.621),g.rotation.set(0,-0.286,0),g.scale.set(1.546,1.552,1.496),this.add(g);let _=new Zt(r,l);_.position.set(-2.193,-0.369,-5.547),_.rotation.set(0,0.516,0),_.scale.set(3.875,3.487,2.986),this.add(_);let y=new Zt(r,Jn(50));y.position.set(-16.116,14.37,8.208),y.scale.set(0.1,2.428,2.739),this.add(y);let S=new Zt(r,Jn(50));S.position.set(-16.109,18.021,-8.207),S.scale.set(0.1,2.425,2.751),this.add(S);let E=new Zt(r,Jn(17));E.position.set(14.904,12.198,-1.832),E.scale.set(0.15,4.265,6.331),this.add(E);let x=new Zt(r,Jn(43));x.position.set(-0.462,8.89,14.52),x.scale.set(4.38,5.441,0.088),this.add(x);let v=new Zt(r,Jn(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,0.1),this.add(v);let A=new Zt(r,Jn(100));A.position.set(0,20,0),A.scale.set(1,0.1,1),this.add(A)}dispose(){let s=new Set;this.traverse((r)=>{if(r.isMesh)s.add(r.geometry),s.add(r.material)});for(let r of s)r.dispose()}}function Jn(s){let r=new cn;return r.color.setScalar(s),r}var _d={glock18:{body:1843494,accent:2896699,barrel:0.9},usps:{body:2304046,accent:1382428,barrel:0.9,suppressor:!0},p250:{body:10134445,accent:2237995,barrel:0.85},fiveseven:{body:9072461,accent:2761756,barrel:1},deagle:{body:13094100,accent:3817287,barrel:1.25},galil:{body:3027752,accent:1908761,barrel:1,curvedMag:!0},famas:{body:4015424,accent:2238239,barrel:0.9,carryHandle:!0},ak47:{body:2369066,accent:8014374,barrel:1,wood:!0,curvedMag:!0},m4a1:{body:2500910,accent:1513757,barrel:0.95,suppressor:!0,scope:!0},awp:{body:3818036,accent:1974812,barrel:1.45,scope:!0,bipod:!0},m249:{body:2764081,accent:1776928,barrel:1,carryHandle:!0,ammoBox:!0,bipod:!0},negev:{body:7232576,accent:2893083,barrel:0.95,ammoBox:!0,bipod:!0},rpk:{body:2369066,accent:8014374,barrel:1.2,wood:!0,curvedMag:!0,bipod:!0},pkm:{body:2829875,accent:7226661,barrel:1.25,wood:!0,ammoBox:!0,bipod:!0},mg42:{body:3356477,accent:1908515,barrel:1.15,shroud:!0,bipod:!0}},xd=13011043,vd=3359061,yd=1976635;function hn(s,r=0.55,o=0.35){return new Sn({color:s,roughness:r,metalness:o})}function ee(s,r,o,l,c=[0,0,0]){let h=Math.min(...r)*0.22,d=new Zt(new sr(r[0],r[1],r[2],2,h),l);return d.position.set(...o),d.rotation.set(...c),s.add(d),d}function un(s,r,o,l,c){let h=new Zt(new ci(r,r,o,20),c);return h.rotation.x=Math.PI/2,h.position.set(...l),s.add(h),h}function bn(s,r,o,l,c){let h=new D(...r),d=new D(...o),u=d.clone().sub(h),f=Math.max(0.001,u.length()),p=new Zt(new Ji(l,f,5,12),c);return p.position.copy(h.clone().add(d).multiplyScalar(0.5)),p.quaternion.setFromUnitVectors(new D(0,1,0),u.normalize()),s.add(p),p}function pi(s,r,o,l){for(let c=0;c<r.length-1;c++){let h=r[c],d=r[c+1];if(h&&d)bn(s,h,d,o,l)}}function Ja(s,r,o,l){let c=new Oe;c.position.x=0.028,s.add(c),s=c,ee(s,[0.085,0.11,0.05],[0.028,r-0.01,o+0.055],l,[0.25,0,-0.15]);for(let h=0;h<4;h++){let d=r+0.035-h*0.033;pi(s,[[0.062,d,o+0.045],[0.052,d-0.004,o-0.01],[0.005,d-0.008,o-0.038],[-0.038,d-0.01,o-0.012]],0.0135,l)}pi(s,[[-0.015,r+0.05,o+0.05],[-0.052,r+0.005,o+0.005],[-0.048,r-0.045,o-0.01]],0.015,l)}function Md(s,r,o,l){let c=new Oe;c.position.x=-0.048,s.add(c),s=c,ee(s,[0.09,0.045,0.13],[-0.012,r-0.055,o],l,[0,0,0.18]);for(let h=0;h<4;h++){let d=o-0.055+h*0.037;pi(s,[[-0.015,r-0.07,d],[-0.062,r-0.035,d],[-0.058,r+0.025,d]],0.0135,l)}pi(s,[[0.02,r-0.06,o+0.05],[0.062,r-0.02,o+0.035],[0.058,r+0.03,o+0.02]],0.015,l)}function $a(s,r,o,l,c){bn(s,[0.36,-0.66,0.36],r,0.056,l),bn(s,[0.16,-0.42,0.26],r,0.062,c),bn(s,[-0.4,-0.66,0.04],o,0.056,l);let h=[o[0]-0.13,o[1]-0.17,o[2]+0.1];bn(s,h,o,0.062,c)}function Sd(s){let r=i(s),o=_d[s]??{body:2500910,accent:1513757,barrel:1},l=new Oe,c=hn(o.body,0.42,0.65),h=hn(o.accent,0.6,0.3),d=hn(1316635,0.32,0.9),u=hn(8014374,0.75,0.05),f=hn(xd,0.65,0),p=hn(vd,0.85,0),m=hn(yd,0.85,0),g=new D(0,0.03,-0.5);if(r.cls==="pistol"){let _=0.3*o.barrel;if(ee(l,[0.056,0.062,_],[0,0.035,-0.04],c),ee(l,[0.05,0.05,0.26],[0,-0.018,-0.02],h),ee(l,[0.052,0.18,0.078],[0,-0.135,0.085],h,[0.27,0,0]),ee(l,[0.014,0.05,0.1],[0,-0.075,-0.045],d),ee(l,[0.012,0.028,0.014],[0,0.08,-0.04-_/2+0.02],d),ee(l,[0.04,0.026,0.016],[0,0.078,0.1],d),g=new D(0,0.035,-0.04-_/2-0.02),o.suppressor)un(l,0.027,0.17,[0,0.035,g.z-0.075],d),g.z-=0.17;Ja(l,-0.13,0.085,f),ee(l,[0.08,0.1,0.045],[-0.045,-0.16,0.1],f,[0.25,0.3,0.2]);for(let y=0;y<4;y++){let S=-0.115-y*0.032;pi(l,[[-0.075,S,0.09],[-0.045,S-0.005,0.045],[0.005,S-0.008,0.038]],0.013,f)}$a(l,[0.07,-0.26,0.17],[-0.09,-0.27,0.15],p,m)}else{let _=r.cls==="mg",y=_?0.135:0.105,S=_?0.175:0.14,E=_?0.56:0.44;ee(l,[y,S,E],[0,0,0.02],c);let x=(_?0.4:0.36)*o.barrel,v=0.02-E/2-x/2+0.04;ee(l,[y*0.82,S*0.72,x],[0,-0.008,v],o.wood?u:h);let A=0.3*o.barrel,w=v-x/2-A/2+0.03;if(o.shroud)un(l,0.042,A+0.12,[0,0.01,w+0.03],c);else un(l,_?0.022:0.017,A,[0,0.012,w],d);if(g=new D(0,0.012,w-A/2-0.02),un(l,0.03,0.075,[0,0.012,g.z+0.02],d),o.suppressor)un(l,0.032,0.19,[0,0.012,g.z-0.07],h),g.z-=0.18;if(ee(l,[0.056,0.11,0.25],[0,-0.04,0.02+E/2+0.1],o.wood?u:h,[0.16,0,0]),ee(l,[0.052,0.17,0.075],[0,-0.15,0.14],h,[0.32,0,0]),ee(l,[0.014,0.045,0.09],[0,-0.1,0.045],d),o.ammoBox){ee(l,[0.17,0.19,0.23],[-0.015,-0.21,-0.06],h),ee(l,[0.15,0.03,0.21],[-0.015,-0.105,-0.06],d);for(let I=0;I<5;I++)ee(l,[0.026,0.055,0.026],[0.045-I*0.004,-0.1-I*0.012,-0.14+I*0.035],hn(11569726,0.35,0.85),[0.5,0,0])}else if(o.curvedMag)for(let I=0;I<3;I++)ee(l,[0.055,0.13,0.085],[0,-0.15-I*0.1,-0.03-I*0.045],d,[0.18+I*0.22,0,0]);else ee(l,[0.055,0.24,0.09],[0,-0.2,-0.04],d,[0.14,0,0]);if(o.scope){un(l,0.03,0.24,[0,0.135,-0.02],d),un(l,0.038,0.05,[0,0.135,-0.15],h),un(l,0.036,0.045,[0,0.135,0.1],h),ee(l,[0.03,0.05,0.04],[0,0.085,-0.08],d),ee(l,[0.03,0.05,0.04],[0,0.085,0.05],d);let I=new Zt(new $i(0.026,20),new Sn({color:3718648,roughness:0.1,metalness:0.2,emissive:805486}));I.position.set(0,0.135,0.124),l.add(I)}else if(o.carryHandle)ee(l,[0.035,0.025,0.34],[0,0.135,-0.02],h),ee(l,[0.03,0.06,0.035],[0,0.1,-0.17],h),ee(l,[0.03,0.06,0.035],[0,0.1,0.13],h);else ee(l,[0.05,0.03,0.4],[0,0.085,-0.02],d),ee(l,[0.014,0.05,0.014],[0,0.11,v-x/2+0.05],d);if(o.bipod){let I=v-x/2+0.08;bn(l,[0,-0.06,I],[-0.14,-0.34,I-0.1],0.011,d),bn(l,[0,-0.06,I],[0.14,-0.34,I-0.1],0.011,d)}Ja(l,-0.145,0.14,f),Md(l,-0.045,v+0.02,f),$a(l,[0.07,-0.27,0.22],[-0.04,-0.19,v+0.1],p,m)}return{group:l,muzzle:g}}function bd(){let s=new Oe,r=new Zt(new hi(0.075,0.3,10),new cn({color:16096779,transparent:!0,opacity:0.85,blending:Fs,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.z=-0.13;let o=new Zt(new hi(0.04,0.2,10),new cn({color:16775149,transparent:!0,opacity:0.95,blending:Fs,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.z=-0.08,s.add(r,o),s.visible=!1,s}function Ka(s){s.traverse((r)=>{if(r instanceof Zt){r.geometry.dispose();let o=r.material;if(Array.isArray(o))o.forEach((l)=>l.dispose());else o.dispose()}})}var Ud=a(function({weaponId:r,flash:o,recoil:l}){let c=e(null),h=e(null);return n(()=>{let d=c.current;if(!d)return;let u;try{u=new Yi({alpha:!0,antialias:!0})}catch{return}u.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),u.toneMapping=ia,u.toneMappingExposure=1.12,u.outputColorSpace=sa,u.domElement.style.width="100%",u.domElement.style.height="100%",u.domElement.style.display="block",d.appendChild(u.domElement);let f=new li,p=new ai(u);f.environment=p.fromScene(new rr,0.04).texture;let m=new Ee(42,1,0.05,10);m.position.set(0,0,0),m.lookAt(0,-0.02,-1),f.add(new tr(14412542,1841431,0.85));let g=new ji(16777215,2.4);g.position.set(0.7,1.1,0.4),f.add(g);let _=new ji(8246268,1.1);_.position.set(-0.9,0.5,-0.8),f.add(_);let y=new Oe;f.add(y);let S=bd();y.add(S);let E=new di(16498468,0,2.4);y.add(E),h.current={scene:f,gunRoot:y,flashGroup:S,flashLight:E,kick:0,flashUntil:0,baseY:-0.08,baseZ:-1.05};let x=()=>{let b=d.clientWidth||1,R=d.clientHeight||1;u.setSize(b,R,!1),m.aspect=b/R,m.updateProjectionMatrix();let Y=b/R,st=h.current;if(st)st.baseY=Y<1?-0.1:-0.08,st.baseZ=Y<1?-1.15:-1.05;y.position.set(0,Y<1?-0.1:-0.08,Y<1?-1.15:-1.05);let U=Y<0.75?0.9:1;y.scale.setScalar(U)};x();let v=new ResizeObserver(x);v.observe(d);let A=!1,w=(b)=>{b.preventDefault(),A=!0},I=()=>{A=!1,x()};u.domElement.addEventListener("webglcontextlost",w),u.domElement.addEventListener("webglcontextrestored",I);let O=window.matchMedia("(prefers-reduced-motion: reduce)").matches,L=0,F=0,K=performance.now(),W=()=>{L=requestAnimationFrame(W);let b=h.current;if(!b||A||document.hidden)return;let R=performance.now();if(R-F<32)return;F=R;let Y=(R-K)/1000;if(b.kick*=0.68,b.kick<0.001)b.kick=0;let st=O?0:1;y.rotation.x=0.05+b.kick*0.17+Math.sin(Y*1.6)*0.006*st,y.rotation.y=-0.12,y.rotation.z=Math.sin(Y*1.1)*0.008*st,y.position.y+=(b.baseY+b.kick*0.035+Math.sin(Y*2.1)*0.006*st-y.position.y)*0.5,y.position.z+=(b.baseZ+b.kick*0.085-y.position.z)*0.5;let U=performance.now()<b.flashUntil;if(b.flashGroup.visible=U,U){let q=0.85+Math.random()*0.5;b.flashGroup.scale.set(q,q,0.9+Math.random()*0.7),b.flashGroup.rotation.z=Math.random()*Math.PI}b.flashLight.intensity=U?3.2:0,u.render(f,m)};return W(),()=>{cancelAnimationFrame(L),v.disconnect(),u.domElement.removeEventListener("webglcontextlost",w),u.domElement.removeEventListener("webglcontextrestored",I),Ka(f),f.environment?.dispose(),p.dispose(),u.dispose();try{u.forceContextLoss()}catch{}if(u.domElement.parentNode===d)d.removeChild(u.domElement);h.current=null}},[]),n(()=>{let d=h.current;if(!d)return;d.gunRoot.children.filter((m)=>m!==d.flashGroup&&m!==d.flashLight).forEach((m)=>{d.gunRoot.remove(m),Ka(m)});let{group:f,muzzle:p}=Sd(r);d.gunRoot.add(f),d.flashGroup.position.copy(p),d.flashLight.position.copy(p)},[r]),n(()=>{let d=h.current;if(!d||!o&&l<=0)return;d.kick=1,d.flashUntil=performance.now()+85},[o,l]),t("div",{ref:c,"aria-hidden":"true",className:"battle-gun pointer-events-none absolute bottom-0 left-1/2 h-[46vh] w-[min(84vw,560px)] -translate-x-1/2"})});export{Ud as Gun3D};
