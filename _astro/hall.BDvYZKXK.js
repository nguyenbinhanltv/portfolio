import{$n as e,$t as t,A as n,An as r,At as i,B as a,Bn as o,Bt as s,C as c,Cn as l,Cr as u,Ct as d,D as f,Dn as p,Dt as m,E as h,En as g,Er as _,Et as v,F as y,Ft as b,Gn as x,Gt as S,H as C,Hn as w,Ht as T,I as E,In as ee,Jn as D,Kt as O,L as k,Ln as A,Lt as te,M as ne,Mn as j,N as M,Nn as re,Nt as N,O as ie,On as ae,Ot as oe,P,Pn as se,Pt as F,Qn as ce,Qt as le,R as ue,Rt as de,S as fe,Sn as pe,Sr as me,St as he,T as ge,Tn as _e,Tr as ve,Tt as ye,Un as I,Ut as be,V as L,Vn as xe,Vt as R,Wn as Se,Wt as z,Xn as B,Xt as Ce,Yn as we,Yt as Te,Zn as Ee,Zt as et,_ as tt,_n as nt,_r as V,_t as rt,an as it,ar as H,at,b as ot,bn as st,br as ct,bt as lt,cr as ut,ct as dt,d as ft,dn as pt,dr as mt,dt as ht,en as U,fn as gt,fr as W,ft as _t,g as vt,gr as yt,gt as bt,h as xt,hn as St,hr as Ct,ht as wt,in as Tt,ir as Et,j as G,jn as en,jt as tn,k as nn,kn as rn,kt as an,lr as on,lt as sn,m as cn,mn as ln,mr as un,mt as dn,nn as fn,nr as pn,on as mn,or as K,ot as hn,p as gn,pn as _n,pr as vn,pt as yn,qn as bn,qt as xn,rr as Sn,sn as Cn,sr as q,tn as wn,tr as Tn,ur as En,ut as J,v as er,vn as Y,vr as tr,vt as nr,wn as rr,wr as ir,wt as ar,x as or,xn as X,xr as sr,xt as cr,y as lr,yn as ur,yr as dr,yt as fr,z as pr,zn as mr,zt as hr}from"./Page.c8XgMgEE.js";import{C as gr,d as _r,f as vr,g as yr,h as br,i as xr,n as Sr,o as Cr,r as wr,s as Tr,t as Er,u as ei,v as ti,x as ni}from"./engine.CmOwktKa.js";import{r as ri,t as ii}from"./knob.DMBV9BOc.js";import{t as ai}from"./awaited.DXgbG5Zv.js";function oi(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function si(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ci={alphahash_fragment:``,alphahash_pars_fragment:``,alphamap_fragment:``,alphamap_pars_fragment:``,alphatest_fragment:``,alphatest_pars_fragment:``,aomap_fragment:``,aomap_pars_fragment:``,batching_pars_vertex:``,batching_vertex:``,begin_vertex:``,beginnormal_vertex:``,bsdfs:``,iridescence_fragment:``,bumpmap_pars_fragment:``,clipping_planes_fragment:``,clipping_planes_pars_fragment:``,clipping_planes_pars_vertex:``,clipping_planes_vertex:``,color_fragment:``,color_pars_fragment:``,color_pars_vertex:``,color_vertex:``,common:``,defaultnormal_vertex:``,displacementmap_pars_vertex:``,displacementmap_vertex:``,emissivemap_fragment:``,emissivemap_pars_fragment:``,colorspace_fragment:``,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:``,envmap_common_pars_fragment:``,envmap_pars_fragment:``,envmap_pars_vertex:``,envmap_physical_pars_fragment:``,envmap_vertex:``,fog_vertex:``,fog_pars_vertex:``,fog_fragment:``,fog_pars_fragment:``,gradientmap_pars_fragment:``,lightmap_pars_fragment:``,lights_lambert_fragment:``,lights_lambert_pars_fragment:``,lights_pars_begin:``,lights_toon_fragment:``,lights_toon_pars_fragment:``,lights_phong_fragment:``,lights_phong_pars_fragment:``,lights_physical_fragment:``,lights_physical_pars_fragment:``,lights_fragment_begin:``,lights_fragment_maps:``,lights_fragment_end:``,lightprobes_pars_fragment:``,logdepthbuf_fragment:``,logdepthbuf_pars_fragment:``,logdepthbuf_pars_vertex:``,logdepthbuf_vertex:``,map_fragment:``,map_pars_fragment:``,map_particle_fragment:``,map_particle_pars_fragment:``,metalnessmap_fragment:``,metalnessmap_pars_fragment:``,morphinstance_vertex:``,morphcolor_vertex:``,morphnormal_vertex:``,morphtarget_pars_vertex:``,morphtarget_vertex:``,normal_fragment_begin:``,normal_fragment_maps:``,normal_pars_fragment:``,normal_pars_vertex:``,normal_vertex:``,normalmap_pars_fragment:``,clearcoat_normal_fragment_begin:``,clearcoat_normal_fragment_maps:``,clearcoat_pars_fragment:``,iridescence_pars_fragment:``,opaque_fragment:``,packing:``,premultiplied_alpha_fragment:``,project_vertex:``,dithering_fragment:``,dithering_pars_fragment:``,roughnessmap_fragment:``,roughnessmap_pars_fragment:``,shadowmap_pars_fragment:``,shadowmap_pars_vertex:``,shadowmap_vertex:``,shadowmask_pars_fragment:``,skinbase_vertex:``,skinning_pars_vertex:``,skinning_vertex:``,skinnormal_vertex:``,specularmap_fragment:``,specularmap_pars_fragment:``,tonemapping_fragment:``,tonemapping_pars_fragment:``,transmission_fragment:``,transmission_pars_fragment:``,uv_pars_fragment:``,uv_pars_vertex:``,uv_vertex:``,worldpos_vertex:``,background_vert:``,background_frag:``,backgroundCube_vert:``,backgroundCube_frag:``,cube_vert:``,cube_frag:``,depth_vert:``,depth_frag:``,distance_vert:``,distance_frag:``,equirect_vert:``,equirect_frag:``,linedashed_vert:``,linedashed_frag:``,meshbasic_vert:``,meshbasic_frag:``,meshlambert_vert:``,meshlambert_frag:``,meshmatcap_vert:``,meshmatcap_frag:``,meshnormal_vert:``,meshnormal_frag:``,meshphong_vert:``,meshphong_frag:``,meshphysical_vert:``,meshphysical_frag:``,meshtoon_vert:``,meshtoon_frag:``,points_vert:``,points_frag:``,shadow_vert:``,shadow_frag:``,sprite_vert:``,sprite_frag:``},li={};new ur().set(-1,0,0,0,1,0,0,0,1);function ui(e,t,n,r,i,a){let o=new hr(0),s={},c=n.buffers,l=i===!0?0:1,u=()=>{o.getRGB(s,un(e)),c.color.setClear(s.r,s.g,s.b,l,a)};return{getClearColor:()=>o,getClearAlpha:()=>l,setClearColor(e,t=1){o.set(e),l=t,u()},setClearAlpha(e){l=e,u()},render(){u(),e.autoClear&&(c.depth.setTest(!0),c.depth.setMask(!0),c.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList(){},dispose(){}}}function di(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function fi(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pi(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mi(){this.uniform={value:null,needsUpdate:!1},this.numPlanes=this.numIntersection=0,this.init=()=>!1,this.beginShadows=this.endShadows=this.setGlobalState=this.setState=()=>{}}function hi(){return{get:()=>null,dispose(){}}}function gi(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _i(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?we:D)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function vi(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function yi(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function bi(){return{update(){}}}function xi(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}function Si(){}var Ci=new bn,wi=new Ce(1,1),Ti=new R(1),Ei=new O,ea=new S,ta=new T,na=[],ra=[],ia=new Float32Array(16),aa=new Float32Array(9),oa=new Float32Array(4);function sa(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=na[i];if(a===void 0&&(a=new Float32Array(i),na[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Z(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Q(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ca(e,t){let n=ra[t];n===void 0&&(n=new Int32Array(t),ra[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function la(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ua(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2fv(this.addr,t),Q(n,t)}}function da(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Z(n,t))return;e.uniform3fv(this.addr,t),Q(n,t)}}function fa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4fv(this.addr,t),Q(n,t)}}function pa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;oa.set(r),e.uniformMatrix2fv(this.addr,!1,oa),Q(n,r)}}function ma(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;aa.set(r),e.uniformMatrix3fv(this.addr,!1,aa),Q(n,r)}}function ha(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;ia.set(r),e.uniformMatrix4fv(this.addr,!1,ia),Q(n,r)}}function ga(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _a(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2iv(this.addr,t),Q(n,t)}}function va(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Z(n,t))return;e.uniform3iv(this.addr,t),Q(n,t)}}function ya(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4iv(this.addr,t),Q(n,t)}}function ba(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2uiv(this.addr,t),Q(n,t)}}function Sa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Z(n,t))return;e.uniform3uiv(this.addr,t),Q(n,t)}}function Ca(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4uiv(this.addr,t),Q(n,t)}}function wa(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ta(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wa(wi):Ci,n.setTexture2D(t||a,i)}function Ea(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ea,i)}function eo(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wa(Ti):ta,n.setTextureCube(t||a,i)}function to(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ei,i)}function no(e){switch(e){case 5126:return la;case 35664:return ua;case 35665:return da;case 35666:return fa;case 35674:return pa;case 35675:return ma;case 35676:return ha;case 5124:case 35670:return ga;case 35667:case 35671:return _a;case 35668:case 35672:return va;case 35669:case 35673:return ya;case 5125:return ba;case 36294:return xa;case 36295:return Sa;case 36296:return Ca;case 35678:case 36198:case 36298:case 36306:case 35682:return Ta;case 35679:case 36299:case 36307:return Ea;case 35680:case 36300:case 36308:case 36293:return eo;case 36289:case 36303:case 36311:case 36292:return to}}function ro(e,t){e.uniform1fv(this.addr,t)}function io(e,t){let n=sa(t,this.size,2);e.uniform2fv(this.addr,n)}function ao(e,t){let n=sa(t,this.size,3);e.uniform3fv(this.addr,n)}function oo(e,t){let n=sa(t,this.size,4);e.uniform4fv(this.addr,n)}function so(e,t){let n=sa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function co(e,t){let n=sa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function lo(e,t){let n=sa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uo(e,t){e.uniform1iv(this.addr,t)}function fo(e,t){e.uniform2iv(this.addr,t)}function po(e,t){e.uniform3iv(this.addr,t)}function mo(e,t){e.uniform4iv(this.addr,t)}function ho(e,t){e.uniform1uiv(this.addr,t)}function go(e,t){e.uniform2uiv(this.addr,t)}function _o(e,t){e.uniform3uiv(this.addr,t)}function vo(e,t){e.uniform4uiv(this.addr,t)}function yo(e,t,n){let r=this.cache,i=t.length,a=ca(n,i),o;Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wa(wi):Ci;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function bo(e,t,n){let r=this.cache,i=t.length,a=ca(n,i);Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ea,a[e])}function xo(e,t,n){let r=this.cache,i=t.length,a=ca(n,i),o;Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wa(Ti):ta;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function So(e,t,n){let r=this.cache,i=t.length,a=ca(n,i);Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ei,a[e])}function Co(e){switch(e){case 5126:return ro;case 35664:return io;case 35665:return ao;case 35666:return oo;case 35674:return so;case 35675:return co;case 35676:return lo;case 5124:case 35670:return uo;case 35667:case 35671:return fo;case 35668:case 35672:return po;case 35669:case 35673:return mo;case 5125:return ho;case 36294:return go;case 36295:return _o;case 36296:return vo;case 35678:case 36198:case 36298:case 36306:case 35682:return yo;case 35679:case 36299:case 36307:return bo;case 35680:case 36300:case 36308:case 36293:return xo;case 36289:case 36303:case 36311:case 36292:return So}}var wo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=no(t.type)}},To=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Co(t.type)}},Eo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},es=/(\w+)(\])?(\[|\.)?/g;function ts(e,t){e.seq.push(t),e.map[t.id]=t}function ns(e,t,n){let r=e.name,i=r.length;for(es.lastIndex=0;;){let a=es.exec(r),o=es.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ts(n,l===void 0?new wo(s,e,t):new To(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Eo(s),ts(n,e)),n=e}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ns(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function is(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var as=37297,os=0;function ss(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cs=new ur;function ls(e){s._getMatrix(cs,s.workingColorSpace,e);let t=`mat3( ${cs.elements.map(e=>e.toFixed(4))} )`;switch(s.getTransfer(e)){case nt:return[t,`LinearTransferOETF`];case I:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function us(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ss(e.getShaderSource(t),r)}return i}var ds={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},fs=new K;function ps(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ms(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function hs(e){return e!==``}function gs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _s(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vs=/^[ \t]*#include +<([\w\d./]+)>/gm;function ys(e){return e.replace(vs,bs)}function bs(e,t){let n=ci[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ys(n)}var xs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ss(e){return e.replace(xs,Cs)}function Cs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ws(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ts={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Es={302:`ENVMAP_MODE_REFRACTION`},ec={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,c=n.fragmentShader,l=function(e){return Ts[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),u=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Es[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),f=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ec[e.combine]||`ENVMAP_BLENDING_NONE`}(n),p=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hs).join(`
`)}(n),m=ps(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(hs).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(hs).join(`
`)).length>0&&(_+=`
`)):(g=[ws(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.envMap?`#define `+d:``,n.shadowMapEnabled?`#define `+l:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`
`].filter(hs).join(`
`),_=[ws(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.shadowMapEnabled?`#define `+l:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:ci.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ds[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),ci.colorspace_pars_fragment,function(e,t){let n=ls(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(s.getLuminanceCoefficients(fs),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fs.x.toFixed(4)}, ${fs.y.toFixed(4)}, ${fs.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),`
`].filter(hs).join(`
`)),o=ys(o),o=gs(o,n),o=_s(o,n),c=ys(c),c=gs(c,n),c=_s(c,n),o=Ss(o),c=Ss(c),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+c,x=is(i,i.VERTEX_SHADER,y),S=is(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=us(i,x,`vertex`),n=us(i,S,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new rs(i,h),T=ms(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,as)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=os++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var nc=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ic(e),t.set(e,n)),n}},ic=class{constructor(e){this.id=nc++,this.code=e,this.usedTimes=0}};function ac(e,t,n,r,i,a){let o=new pt,c=new rc,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.combine),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.envMap&&o.enable(4),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.batching&&o.enable(18),t.batchingColor&&o.enable(20),e.push(o.mask),o.disableAll(),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.shadowMapEnabled&&o.enable(10),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,u,d,m,h){d.fog;let g=m.geometry,_=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?d.environment:null,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,y=t.get(i.envMap||_,v),b=p[i.type],x=r.precision;i.precision!==null&&(x=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,x,`instead.`);let S=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,C=S===void 0?0:S.length,w,T,E,ee;if(g.morphAttributes.position,g.morphAttributes.normal,g.morphAttributes.color,b){let e=li[b];w=e.vertexShader,T=e.fragmentShader}else{w=i.vertexShader,T=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),E=e.id,ee=t.id}let D=e.getRenderTarget(),O=e.state.buffers.depth.getReversed(),k=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,te=!!y,ne=te&&y.isPMREMTexture===!0,j=!!i.normalMap,M=i.anisotropy>0,re=!!i.extensions,N=0;i.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(N=e.toneMapping),ne&&(y.isCompressedCubeTexture?y.image[0].mipmaps:y.mipmaps);let ie={shaderID:b,shaderType:i.type,shaderName:i.name,vertexShader:w,fragmentShader:T,defines:i.defines,customVertexShaderID:E,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:x,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:k,instancingColor:k&&m.instanceColor!==null,instancingMorph:k&&m.morphTexture!==null,outputColorSpace:D===null?e.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:s.workingColorSpace,envMap:te,envMapMode:te&&y.mapping,envMapPMREM:ne,combine:i.combine,vertexTangents:!!g.attributes.tangent&&(j||M),vertexAlphas:i.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,flatShading:i.wireframe===!1&&(i.flatShading===!0||g.attributes.normal===void 0&&j===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),logarithmicDepthBuffer:f,reversedDepthBuffer:O,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:g.attributes.position!==void 0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:C,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:N,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:re&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(re&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=li[t];n=B.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new tc(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function oc(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lc(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sc),r.length>1&&r.sort(t||cc),i.length>1&&i.sort(t||cc)}}}function uc(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new lc,e.set(t,[i])):n>=r.length?(i=new lc,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function dc(){let e={version:0,numSpotLightShadowsWithMaps:0,numLightProbes:0,rectAreaLTC1:null,rectAreaLTC2:null};for(let t of`ambient probe sun sunShadow sunShadowMap sunShadowMatrix sunShadowCascade directional directionalShadow directionalShadowMap directionalShadowMatrix spot spotLightMap spotShadow spotShadowMap spotLightMatrix rectArea point pointShadow pointShadowMap pointShadowMatrix hemi`.split(` `))e[t]=[];return{setup(){},setupView(){},state:e}}function fc(e){let t=new dc(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function pc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fc(e),t.set(n,[a])):r>=i.length?(a=new fc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function mc(){this.enabled=this.needsUpdate=!1,this.autoUpdate=!0,this.type=1,this.render=()=>{}}function hc(e,t){let n=new function(){let t=!1,n=new q,r=null,i=new q(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new hr(0,0,0),S=0,C=!1,w=null,T=null,E=null,ee=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,j={},M=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new q().fromArray(M),ie=new q().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),P(e.CULL_FACE),le(0);function P(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let F={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};F[103]=e.MIN,F[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(P(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(F[n],F[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?se(e.CULL_FACE):(P(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(ee!==n||D!==i)&&(ee=n,D=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:se,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?P(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new hr(0,0,0),S=0,C=!1,w=null,T=null,E=null,ee=null,D=null,N.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gc(e,t,n,r,i,a,c){let u=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new H,p=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):mt(`canvas`)}function x(e,t,n){let r=1,i=R(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=b(n,a));let o=t?b(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;a&&((l=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(i===e.FLOAT&&(u=e.R32F),i===e.HALF_FLOAT&&(u=e.R16F),i===e.UNSIGNED_BYTE&&(u=e.R8),i===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),i===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.R8UI),i===e.UNSIGNED_SHORT&&(u=e.R16UI),i===e.UNSIGNED_INT&&(u=e.R32UI),i===e.BYTE&&(u=e.R8I),i===e.SHORT&&(u=e.R16I),i===e.INT&&(u=e.R32I)),r===e.RG&&(i===e.FLOAT&&(u=e.RG32F),i===e.HALF_FLOAT&&(u=e.RG16F),i===e.UNSIGNED_BYTE&&(u=e.RG8),i===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),i===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RG8UI),i===e.UNSIGNED_SHORT&&(u=e.RG16UI),i===e.UNSIGNED_INT&&(u=e.RG32UI),i===e.BYTE&&(u=e.RG8I),i===e.SHORT&&(u=e.RG16I),i===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGB8UI),i===e.UNSIGNED_SHORT&&(u=e.RGB16UI),i===e.UNSIGNED_INT&&(u=e.RGB32UI),i===e.BYTE&&(u=e.RGB8I),i===e.SHORT&&(u=e.RGB16I),i===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),i===e.UNSIGNED_INT&&(u=e.RGBA32UI),i===e.BYTE&&(u=e.RGBA8I),i===e.SHORT&&(u=e.RGBA16I),i===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),i===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?nt:s.getTransfer(o);i===e.FLOAT&&(u=e.RGBA32F),i===e.HALF_FLOAT&&(u=e.RGBA16F),i===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),i===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);r.get(e).__ref=t,_.add(t),v.register(e,t,t)}function O(e){let t=r.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function k(e){te(e.target)}function A(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,k),O(e),j(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function ne(e){e.removeEventListener(`dispose`,A),O(e),re(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],c.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=c.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version||n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let P={[o]:e.REPEAT,[de]:e.CLAMP_TO_EDGE,[pe]:e.MIRRORED_REPEAT},se={[l]:e.NEAREST,[_e]:e.NEAREST_MIPMAP_NEAREST,[rr]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[St]:e.LINEAR_MIPMAP_NEAREST,[ln]:e.LINEAR_MIPMAP_LINEAR},F={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,F[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),D(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=ie(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,o,c){let l=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(l=e.TEXTURE_3D);let u=le(t,o),d=o.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=s.getPrimaries(s.workingColorSpace),r=o.colorSpace===``?null:s.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=x(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),h=T(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(l,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||u===!0,b=d.dataReady,w=ee(o,t);if(o.isDepthTexture)h=E(o.format===Te,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height),b&&fe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],o.format!==1023){if(r!==null){if(v){if(b){if(o.layerUpdates.size>0){let t=vn(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,p,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,t.width,t.height,t.depth),b){if(o.layerUpdates.size>0){let i=vn(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),m.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=R(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,g):n.texImage2D(e.TEXTURE_2D,t,h,r,p,g);o.generateMipmaps=!1}else if(v){if(y){let r=R(t);n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,p,t);S(o)&&o.mipmapsAutoUpdate===!0&&C(l),f.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,s,c,l){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,l,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),L(i)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,be(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=T(o.internalFormat,s,c,o.normalized,o.colorSpace);L(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)L(i)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(i.depthTexture.format===1027)L(i)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let I=[];function be(e){return Math.min(i.maxSamples,e.samples)}function L(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(s.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function R(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),s=r.get(i);t.addEventListener(`dispose`,A),D(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,c.memory.textures++),u){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&L(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),c=T(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],s=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ce(c,a),he(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(L(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),d===!0&&(I.length=0,I.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&I.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,I))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=he,this.useMultisampledRTT=L,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}_.clear(),m.clear()}}function _c(e,t){return{convert:function(t,n=``){return s.getTransfer(n),t===1009?e.UNSIGNED_BYTE:t===1017?e.UNSIGNED_SHORT_4_4_4_4:t===1018?e.UNSIGNED_SHORT_5_5_5_1:t===35902?e.UNSIGNED_INT_5_9_9_9_REV:t===35899?e.UNSIGNED_INT_10F_11F_11F_REV:t===1010?e.BYTE:t===1011?e.SHORT:t===1012?e.UNSIGNED_SHORT:t===1013?e.INT:t===1014?e.UNSIGNED_INT:t===1015?e.FLOAT:t===1016?e.HALF_FLOAT:t===1021?e.ALPHA:t===1022?e.RGB:t===1023?e.RGBA:t===1026?e.DEPTH_COMPONENT:t===1027?e.DEPTH_STENCIL:t===1028?e.RED:t===1029?e.RED_INTEGER:t===1030?e.RG:t===1031?e.RG_INTEGER:t===1033?e.RGBA_INTEGER:t===1020?e.UNSIGNED_INT_24_8:e[t]===void 0?null:e[t]}}}var vc=class extends le{constructor(){super(),this.enabled=this.isPresenting=!1,this.cameraAutoUpdate=!0}getCamera(){}updateCamera(){}getDepthSensingMesh(){return null}hasDepthSensing(){return!1}getEnvironmentBlendMode(){}setAnimationLoop(){}dispose(){}};new ur().set(-1,0,0,0,1,0,0,0,1);function yc(){return{refreshFogUniforms(){},refreshMaterialUniforms(e,t){t.uniformsNeedUpdate=!1}}}function bc(){return{bind(){},update(){},dispose(){}}}function xc(){return null}var Sc=class{constructor(t={}){let{canvas:n=En(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Ee}=t;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=o;let g=m,_=new Set([re,ee,mr]),v=new Set([Ee,Tn,Et,e,pn,Sn]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,C=null,T=[],E=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null;this._outputColorSpace=w;let te=0,ne=0,j=null,M=-1,N=null,ie=new q,ae=new q,oe=null;new hr(0);let P=n.width,se=n.height,F=new q(0,0,P,se),ce=new q(0,0,P,se),le=!1,ue=new wn,de=new fn,fe=!1,pe=!1,me=new st,he=new K,ge=new q,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return 1}let I=r;function be(e,t){return n.getContext(e,t)}let L,xe,R,Se,z,B,Ce,we,Te,et,tt,nt,rt,it,H,at,ot,ct,lt,dt,ft,pt,mt;try{let e={alpha:!0,depth:i,stencil:a,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,gt,!1),n.addEventListener(`webglcontextrestored`,_t,!1),n.addEventListener(`webglcontextcreationerror`,vt,!1),I===null){let t=`webgl2`;if((I=be(t,e))===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw n.removeEventListener(`webglcontextlost`,gt,!1),n.removeEventListener(`webglcontextrestored`,_t,!1),n.removeEventListener(`webglcontextcreationerror`,vt,!1),W(`WebGLRenderer: `+e.message),e}function ht(){L=new gi(I),L.init(),ft=new _c(I,L),xe=new pi(I,L,t,ft),R=new hc(I,L),xe.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),A=I.createFramebuffer(),I.createFramebuffer(),I.createFramebuffer(),Se=new yi(I),z=new oc,B=new gc(I,L,R,z,xe,ft,Se),Ce=new hi(O),we=new si(I),pt=new di(I,we),Te=new _i(I,we,Se,pt),et=new xi(I,Te,we,pt,Se),ct=new bi(I,xe,B),H=new mi(z),tt=new ac(O,Ce,L,xe,pt,H),nt=new yc(O,z),rt=new uc,it=new pc(L),ot=new ui(O,Ce,R,et,h,l),at=new mc(O,et,xe),mt=new bc(I,Se,xe,R),lt=new fi(I,L,Se),dt=new vi(I,L,Se),Se.programs=tt.programs,O.capabilities=xe,O.extensions=L,O.properties=z,O.renderLists=rt,O.shadowMap=at,O.state=R,O.info=Se}g!==1009&&(D=new Si(g,n.width,n.height,c,i,a));let U=new vc(O,I);this.xr=U,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.getSize=function(e){return e.set(P,se)},this.setSize=function(e,t,r=!0){U.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(P=e,se=t,n.width=Math.floor(+e),n.height=Math.floor(+t),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.setEffects=function(e){if(g===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.setViewport=function(e,t,n,r){e.isVector4?F.set(e.x,e.y,e.z,e.w):F.set(e,t,n,r),R.viewport(ie.copy(F).multiplyScalar(ye()).round())},this.setScissorTest=function(e){R.setScissorTest(le=e)},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=_.has(t)}if(e){let e=j.texture.type,t=v.has(e),n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,I.clearBufferuiv(I.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,I.clearBufferiv(I.COLOR,0,b))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener(`webglcontextlost`,gt,!1),n.removeEventListener(`webglcontextrestored`,_t,!1),n.removeEventListener(`webglcontextcreationerror`,vt,!1),ot.dispose(),rt.dispose(),it.dispose(),B.dispose(),z.dispose(),Ce.dispose(),et.dispose(),Te.dispose(),pt.dispose(),mt.dispose(),tt.dispose(),U.dispose(),U.removeEventListener(`sessionstart`,wt),U.removeEventListener(`sessionend`,Tt),G.stop()};function gt(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),k=!0}function _t(){Ct(`WebGLRenderer: Context Restored.`),k=!1;let e=Se.autoReset,t=at.enabled,n=at.autoUpdate,r=at.needsUpdate,i=at.type;ht(),Se.autoReset=e,at.enabled=t,at.autoUpdate=n,at.needsUpdate=r,at.type=i}function vt(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bt(e){let t=e.target;t.removeEventListener(`dispose`,bt),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial&&tt.releaseShaderCache(e))})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=un(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Te.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=we.get(c),(g=dt).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ye()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(L.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function xt(e,t,n,r){fe===!0&&H.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,on(e,t,r),e.side=0,e.needsUpdate=!0,on(e,t,r),e.side=2):on(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),C=it.get(n),C.init(t),E.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),pe=this.localClippingEnabled,(fe=H.init(this.clippingPlanes,pe))===!0&&H.setGlobalState(this.clippingPlanes,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xt(o,n,t,e),r.add(o)}else xt(i,n,t,e),r.add(i)}}),C=E.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}L.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function wt(){G.stop()}function Tt(){G.start()}let G=new oi;G.setAnimationLoop(function(e){St&&St(e)}),typeof self<`u`&&G.setContext(self),this.setAnimationLoop=function(e){St=e,U.setAnimationLoop(e),e===null?G.stop():G.start()},U.addEventListener(`sessionstart`,wt),U.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;let n=U.enabled===!0&&U.isPresenting===!0,r=D!==null&&(j===null||n)&&D.begin(O,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(t),t=U.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,j),C=it.get(e,E.length),C.init(t),C.state.textureUnits=B.getTextureUnits(),E.push(C),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,ut,t.reversedDepth),pe=this.localClippingEnabled,fe=H.init(this.clippingPlanes,pe),S=rt.get(e,T.length),S.init(),T.push(S),this.info.render.frame++,U.enabled===!0&&U.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&en(e,t,-1/0,O.sortObjects)}en(e,t,0,O.sortObjects),S.finish(),O.sortObjects===!0&&S.sort(null,null),(ve=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1)&&ot.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&H.beginShadows();let i=C.state.shadowsArray;if(at.render(i,e,t),fe===!0&&H.endShadows(),(r&&D.hasRenderPass())===!1){S.opaque;let n=S.transmissive;if(C.setupLights(),t.isArrayCamera){let r=t.cameras;if(n.length>0)for(let e=0,t=r.length;e<t;e++)r[e];ve&&ot.render(e);for(let t=0,n=r.length;t<n;t++){let n=r[t];tn(S,e,n,n.viewport)}}else n.length,ve&&ot.render(e),tn(S,e,t)}j!==null&&ne===0&&(B.updateMultisampleRenderTarget(j),B.updateRenderTargetMipmap(j)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),pt.resetDefaultState(),M=-1,N=null,E.pop(),E.length>0?(C=E[E.length-1],B.setTextureUnits(C.state.textureUnits),fe===!0&&H.setGlobalState(O.clippingPlanes,C.state.camera)):C=null,T.pop(),S=T.length>0?T[T.length-1]:null};function en(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=et.update(e),a=e.material;a.visible&&S.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,ge.z,s,t)}}else a.visible&&S.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)en(i[e],t,n,r)}function tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),fe===!0&&H.setGlobalState(O.clippingPlanes,n),r&&R.viewport(ie.copy(r)),i.length>0&&nn(i,t,n),a.length>0&&nn(a,t,n),o.length>0&&nn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function nn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rn(o,t,n,s,l,c)}}function rn(e,t,n,r,i,a){e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function an(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function on(e,t,n){t.isScene!==!0&&(t=_e);let r=z.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ln(e,s),d}else s.uniforms=tt.getUniforms(e),e.onBeforeCompile(s,O),d=tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=H.uniform),ln(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=an(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=on(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rs.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ln(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function un(e,t,n,r,i){t.isScene!==!0&&(t=_e),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=j===null?O.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:s.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=Ce.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(g=O.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=z.get(r),b=C.state.lights;if(fe===!0&&(pe===!0||e!==N)){let t=e===N&&r.id===M;H.setState(r,e,t)}let S=!1,w=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?S=!0:y.envMap===u?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==H.numPlanes||y.numIntersection!==H.numIntersection)?S=!0:y.vertexAlphas===d&&y.vertexTangents===f&&y.morphTargets===p&&y.morphNormals===m&&y.morphColors===h&&y.morphTargetsCount===v&&y.numLightProbeGrids===an(C.state.lightProbeGridArray)?(y.outputColorSpace!==c||y.toneMapping!==g)&&(w=!0):S=!0:S=!0:(S=!0,y.__version=r.version);let T=y.currentProgram;(S===!0||w===!0)&&(T=w===!0?sn(r,t,i,c,g):on(r,t,i));let E=!1,ee=!1,D=!1,k=T.getUniforms(),A=y.uniforms;if(R.useProgram(T.program)&&(D=ee=E=!0),r.id!==M&&(M=r.id,ee=!0),E||N!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(I,`projectionMatrix`,e.projectionMatrix),k.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(I,he.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&k.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,D=ee=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(I,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&k.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&k.setValue(I,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&k.setValue(I,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){k.setOptional(I,i,`bindMatrix`),k.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(I,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(k.setOptional(I,i,`batchingTexture`),k.setValue(I,`batchingTexture`,i._matricesTexture,B),k.setOptional(I,i,`batchingIdTexture`),k.setValue(I,`batchingIdTexture`,i._indirectTexture,B),k.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(I,`batchingColorTexture`,i._colorsTexture,B));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&ct.update(i,n,T),(ee||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,k.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=xc()),ee){if(k.setValue(I,`toneMappingExposure`,O.toneMappingExposure),y.needsLights&&dn(A,D),a&&r.fog===!0&&nt.refreshFogUniforms(A,a),nt.refreshMaterialUniforms(A,r,1,se,C.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=x,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}rs.upload(I,cn(y),A,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rs.upload(I,cn(y),A,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(I,`center`,i.center),k.setValue(I,`modelViewMatrix`,i.modelViewMatrix),k.setValue(I,`normalMatrix`,i.normalMatrix),k.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,T),mt.bind(n,T)}}return T}function dn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return j},this.setRenderTarget=function(e,t=0,n=0){j=e,te=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,R.viewport(ie),R.scissor(ae),R.setScissorTest(oe),M=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else ie.copy(F).multiplyScalar(1).floor(),ae.copy(ce).multiplyScalar(1).floor(),oe=le;if(n!==0&&(r=A),R.bindFramebuffer(I.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ie),R.scissor(ae),R.setScissorTest(oe),i){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}M=-1};function mn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xe.textureFormatReadable(e.format),t.__typeReadable=xe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=mn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),a)}finally{let e=j===null?null:z.get(j).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=mn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,ft.convert(l),ft.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=j===null?null:z.get(j).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await yt(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ut}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=s._getDrawingBufferColorSpace(e),t.unpackColorSpace=s._getUnpackColorSpace()}},Cc=64,wc=36,Tc=12,Ec=6.75,el=3,tl=Tc/Cc,nl=25,rl=4e-4,il=`
uniform sampler2D tAir;
vec2 airCell(vec2 c){return texelFetch(tAir,ivec2(clamp(c,vec2(0.),vec2(63.,35.))),0).xy;}
vec2 airAt(vec3 p){
vec2 u=vec2(p.x/${Tc.toFixed(2)} +.5,(p.y- ${el.toFixed(2)})/${Ec.toFixed(2)} +.5);
if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec2(0.);
vec2 g=u*vec2(${Cc}.,${wc}.)-.5,i=floor(g),f=g-i;
return mix(mix(airCell(i),airCell(i+vec2(1,0)),f.x),mix(airCell(i+vec2(0,1)),airCell(i+vec2(1,1)),f.x),f.y);
}
`,al=()=>new Float32Array(2304),ol=class{texture;vx=al();vy=al();nextX=al();nextY=al();pressure=al();divergence=al();offset=new Float32Array(9216);pointer=null;last={x:0,y:0};atRest=!0;constructor(){this.texture=new xn(this.offset,Cc,wc,j,U),this.texture.minFilter=this.texture.magFilter=l,this.texture.needsUpdate=!0}point(e,t){this.pointer||(this.last={x:e,y:t}),(this.pointer?.x!==e||this.pointer.y!==t)&&(this.pointer={x:e,y:t},this.atRest=!1)}release(){this.pointer=null}step(e){if(this.atRest)return;this.stir(e),this.carry(e),this.project();let t=Math.exp(-e*2.6),n=0;this.each(r=>{let i=this.offset[r*4]=(this.offset[r*4]+this.vx[r]*e)*t,a=this.offset[r*4+1]=(this.offset[r*4+1]+this.vy[r]*e)*t;n=Math.max(n,Math.abs(i),Math.abs(a),Math.abs(this.vx[r]),Math.abs(this.vy[r]))}),n<rl&&this.settle(),this.texture.needsUpdate=!0}settle(){for(let e of[this.vx,this.vy,this.pressure,this.offset])e.fill(0);this.atRest=!0}each(e){for(let t=1;t<35;t++)for(let n=1;n<63;n++)e(t*Cc+n,n,t)}stir(e){if(!this.pointer)return;let t=(this.pointer.x-this.last.x)/e,n=(this.pointer.y-this.last.y)/e;this.last={...this.pointer};let r=Math.hypot(t,n);if(r<.05)return;let i=Math.min(1,nl/r);t*=i,n*=i;let a=(this.pointer.x/Tc+.5)*Cc,o=((this.pointer.y-el)/Ec+.5)*wc;this.each((e,r,i)=>{let s=(r-a)**2+(i-o)**2;if(s>49)return;let c=Math.exp(-s/6)*.5;this.vx[e]+=(t-this.vx[e])*c,this.vy[e]+=(n-this.vy[e])*c})}carry(e){let{vx:t,vy:n}=this,r=Math.exp(-e*1.4);this.each((i,a,o)=>{let s=Math.min(62.99,Math.max(0,a-t[i]*e/tl)),c=Math.min(34.99,Math.max(0,o-n[i]*e/tl)),l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=u*Cc+l,m=e=>(e[p]*(1-d)+e[p+1]*d)*(1-f)+(e[p+Cc]*(1-d)+e[p+Cc+1]*d)*f;this.nextX[i]=m(t)*r,this.nextY[i]=m(n)*r}),[this.vx,this.nextX]=[this.nextX,this.vx],[this.vy,this.nextY]=[this.nextY,this.vy]}project(){let{vx:e,vy:t,pressure:n,divergence:r}=this;this.each(i=>{r[i]=(e[i+1]-e[i-1]+t[i+Cc]-t[i-Cc])*.5,n[i]*=.6});for(let e=0;e<6;e++)this.each(e=>n[e]=(n[e-1]+n[e+1]+n[e-Cc]+n[e+Cc]-r[e])*.25);this.each(r=>{e[r]-=(n[r+1]-n[r-1])*.5,t[r]-=(n[r+Cc]-n[r-Cc])*.5})}},sl=1.75,cl=.7,ll=3.4,ul=2.2,dl=.9,fl=.45,pl=1.15,ml=[`turn`,`height`,`back`,`look`,`fov`,`shift`,`lift`,`pan`],hl=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function gl(e,t,n){let r=hl((n-cl)/ll),i={...e};for(let n of ml)i[n]+=(t[n]-e[n])*r;let a=Math.min(pl,e.look*fl);return i.look-=a*hl(n/dl)*(1-r),i}var _l=e=>e>4.1,vl=2.35,yl=.25,bl=1.5,xl=1.3;function Sl(e,t){return e.def.nodes.find(n=>n.id!==t&&e.nodes[n.id].strain>yl)?.id}function Cl(e,t,n){e.seconds+=n;let{strain:r,down:i}=t.nodes[e.id];(e.over>0||i>0||r===0)&&(e.over+=n)}function wl(e,t,n){return!n||n.seconds<bl/3?t<ul?e:void 0:n.over<3.5?n.id:void 0}function Tl(e,t,n){return n&&n.seconds>bl/3?n.over<xl?n.id:void 0:n||t<cl?e:void 0}function El(e,t,n,r){let i=hl(r.seconds/bl),a=hl((r.over-xl)/ll),o={...e};for(let r of ml){let s=e[r]+(t[r]-e[r])*i;o[r]=s+(n[r]-s)*a}return o}var eu=e=>e.over>4.7,tu=.1,nu=.05,ru=.3,iu=1.1,au=e=>1+tu*Math.max(e-1,0);function ou(e,t,n){let r=t-e,i=n/iu*Math.max(1,Math.abs(r));return Math.abs(r)<=i?t:e+Math.sign(r)*i}function su(e,t){let n=Math.floor(t),r=t-n,i=r*r*(3-2*r),a=n+i,o=au(a)/a,s=e<n?1:i,c=e<n?0:ru*Math.sin(Math.PI*r),l=nu*Math.min(a-1,1);return[-.5+o*(e+s/2)+c,Math.max(o*s-l,0)]}function cu(e,t){let n=0;for(let r=2;r<=t;r++)e*(61+37*r)%1<1/r&&(n=r-1);return n}var lu=`
vec2 storey(float i,float w){
float whole=floor(w),t=w-whole;
float grown=t*t*(3.-2.*t);
float all=whole+grown;
float tall=1.+ ${tu}*(all-1.);
float each=tall/all;
float own=i<whole?1.:grown;
float lift=i<whole?0.:${ru}*sin(3.14159*t);
float gap=${nu}*min(all-1.,1.);
return vec2(-.5+each*(i+own*.5)+lift,max(each*own-gap,0.));
}
float instanceOf(float seed,float n){
float mine=0.;
for(float m=2.;m<=n;m++)if(fract(seed*(61.+37.*m))<1./m)mine=m-1.;
return mine;
}
`,[uu,du]=[.42,.68],fu=.75,pu=.618034,mu=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},hu=e=>e*pu%1,gu=(e,t,n)=>(t+1+Math.floor(e*97.3%1*(n-1)))%n;function _u(e,t,n=-1,r=0){let i=Math.max(1,Math.floor(t+.001)),a=cu(e,i),o=su(a,t)[0];r>0&&a===n&&i>1&&(o+=(su(gu(e,n,i),t)[0]-o)*r);let s=t-i;return s<=0||cu(e,i+1)!==i?o:o+(su(i,t)[0]-o)*mu(fu,1,s)}var vu=e=>mu(uu,du,e),yu=e=>vu(1-e),bu=`
float berth(float lot,float w,float gone,float shift){
float whole=max(1.,floor(w+1e-3)),grown=w-whole,mine=instanceOf(lot,whole);
float now=storey(mine,w).x;
if(shift>0.&&mine==gone&&whole>1.)
now=mix(now,storey(mod(gone+1.+floor(fract(lot*97.3)*(whole-1.)),whole),w).x,shift);
if(grown<=0.||instanceOf(lot,whole+1.)!=whole)return now;
return mix(now,storey(whole,w).x,smoothstep(${fu},1.,grown));
}
float enters(float t){return smoothstep(${uu.toFixed(2)},${du.toFixed(2)},t);}
`,xu=`
uniform vec2 uIris;
float spread(float away){
return min(uIris.y*max(abs(away-uIris.x)-.5,0.)/uIris.x,.16);
}
`,Su=.1,Cu=2.4,wu=4.2,Tu=12,Eu=class{uniforms;open=0;aim=new q(.5,.5,1,1);near=1/Tu;speed=0;at=new K;held=new q;seen=new K;constructor(e){this.uniforms=e}step(e,t,n,r=.5){if(this.open+=(Number(n!==void 0)-this.open)*(1-Math.exp(-e*Cu)),!n&&this.open<.004&&(this.open=0),n){this.at.copy(n);let t=this.open<.05?1:1-Math.exp(-e*wu),{held:i}=this;i.x+=(n.x-i.x)*t,i.y+=(n.y-i.y)*t,i.z+=(n.z-i.z)*t,i.w+=(r-i.w)*t}let{value:i}=this.uniforms.uIris;if(this.open>0){let{seen:n,aim:r}=this;n.copy(this.at).applyMatrix4(t.matrixWorldInverse);let i=Math.max(-n.z,t.near*2),a=this.near-1/i,o=(this.speed+wu*a)*e,s=Math.exp(-4.2*e);this.near=1/i+(a+o)*s,this.speed=(this.speed-wu*o)*s;let{x:c,y:l,z:u,w:d}=this.held;n.set(c,l,u).project(t);let f=d/(i*2*Math.tan(t.fov*Math.PI/360));r.set(n.x/2+.5,n.y/2+.5,f/t.aspect,f)}else this.near=1/Tu,this.speed=0;i.set(1/this.near,Su*this.open)}},ed=[.16,.52,.32],td=`
${sn}
${_t}
${il}
${xu}
uniform vec3 uC[8];
uniform float uPx,uCount,uMix,uAway;
attribute vec2 aKind;
varying vec4 vC;
void main(){
float s=aKind.y,own=fract(s*71.7),sink=uT*(.03+.04*own);
vec3 p=position,red=vec3(0.);
float there=1.;
if(aKind.x<.5){
p.x+=sin(uT*.13+p.z)*.5;
p.y=mod(p.y-sink,10.);
}else if(aKind.x<1.5){
p.y=2.+mod(p.y-sink,10.5);
p.xz+=OCULUS.xz-MOONWARD.xz/MOONWARD.y*(OCULUS.y-p.y);
p.xz+=vec2(sin(uT*.11+s*40.),cos(uT*.09+s*70.))*.35;
}else{
int k=int(min(s*uCount,uCount-1.));
float turn=uT*.12*(own-.5),down=uN[k].y;
p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
if(own>.66)p=vec3(p.x*.45,.6-mod(uT*.22+own*30.,uC[k].y+.5),p.z*.45);
p+=uC[k];
red=vec3(3.2,.62,.22)*down*(.6+.4*sin(uT*2.3+s*90.));
there=smoothstep(.6,1.,uMix)*smoothstep(.3,0.,uAway);
}
float reach=cameraPosition.z/max(cameraPosition.z-p.z,.5);
vec2 push=airAt(mix(cameraPosition,p,reach))/clamp(reach,.4,3.);
p.xy+=push*1.6;
vec4 mv=viewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*mv;
float size=.020+.050*own*own*own;
size*=1.+.5*step(.1,red.x);
float disc=spread(-mv.z),thin=size/(size+disc);
gl_PointSize=max(1.5,(size+disc)*uPx/-mv.z);
float flash=pow(.5+.5*sin(uT*(.5+1.6*own)+s*200.),5.)+min(length(push)*4.,1.6);
vec3 light=uCool*.06+uBeam*moonAt(p)*(.45+2.2*flash)+uGlow*uHolo*.25*flash*step(1.5,aKind.x)+red;
if(uTorch.w>.004){
vec3 to=uTorchAt-p;
float d2=dot(to,to);
light+=TORCH*cone(-to/sqrt(d2))*(.35+1.8*flash)*60./(d2+30.);
}
vC=vec4(light,there*smoothstep(8.,40.,uWave)*smoothstep(1.,4.,-mv.z)*thin*sqrt(thin));
}
`;function nd(e){let t=i(11),n=new Float32Array(e*3),r=new Float32Array(e*2);for(let i=0;i<e;i++){let a=(i+.5)/e,o=a<ed[0]?0:a<ed[0]+ed[1]?1:2,s=t()*Math.PI*2,c=o===1?Math.sqrt(t())*5.5:.35+t()*.95,l=o===0?[(t()-.5)*20,t()*10,11-t()*22]:[Math.cos(s)*c,o===1?t()*10.5:(t()-.5)*1.7,Math.sin(s)*c];n.set(l,i*3),r.set([o,t()],i*2)}return{position:n,kind:r}}function rd(e,t,n){let{position:i,kind:a}=nd(n),o=new b;o.setAttribute(`position`,new F(i,3)),o.setAttribute(`aKind`,new F(a,2));let s=new x({...G,uniforms:{...e,tAir:{value:t.texture}},vertexShader:td,fragmentShader:dt}),c=new r(o,s);return c.frustumCulled=!1,c}var id=.28,ad=13,od=40;function sd(e,t,n,r=1){let i=Math.max(e.tall*1.55,e.wide*1.25/n)*r/(2*Math.tan(od*Math.PI/360))+e.wide/2,a=fr+ad*Math.PI/180,[o,s]=[e.x+Math.sin(a)*i,e.z+Math.cos(a)*i],c=e.y+e.tall*.22,l=s/(s-e.z);return{turn:Math.atan2(o,s)*180/Math.PI,height:c,back:Math.hypot(o,s),look:c+(e.y-c)*l,fov:od,shift:t===`side`?.08:0,lift:.08,pan:o+(e.x-o)*l}}var cd=`
const vec2 OWN=vec2(${Math.cos(fr).toFixed(5)},${Math.sin(fr).toFixed(5)});
vec3 own(vec3 p){return vec3(p.x*OWN.x-p.z*OWN.y,p.y,p.x*OWN.y+p.z*OWN.x);}
`,ld=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},ud=.7;function dd({down:e,standby:t},n,r,i){if(!Number.isFinite(e))return 0;let a=r<1&&e<=0?1-ld((r-ud)/.30000000000000004):ld((n-.15)/.45);return t>0?a*(1-ld(i*2)):a}function fd(e){return e.down>0?Math.max(0,1-e.down/ni(e)):1}function pd(e,t){let n=ni(e)-e.down;return e.instances+(t-e.instances)*ld(n/iu)}var md=`
${sn}
${lu}
attribute float aOwner,aLevel,aInstance;
attribute vec4 aPatch,aBody;
uniform vec3 uC[8],uKept[8];
uniform vec4 uGone[8];
uniform float uMix,uForm,uAway,uTall[8],uCable[8];
varying vec3 vP,vN,vAt;
varying vec4 vPatch,vSeen;
${cd}
void main(){
int k=int(aOwner+.5);
vec3 kept=uKept[k];
vec2 place=storey(aInstance,kept.z);
float later=aInstance-floor(kept.z),seen=later<0.?1.:later<1.?fract(kept.z):0.;
bool lone=kept.x<0.;
if(lone&&aInstance!=uGone[k].x)seen=0.;
seen*=abs(kept.x)*smoothstep(.25,0.,uCable[k])*smoothstep(.8,1.,uForm)*smoothstep(.8,1.,uMix)*smoothstep(.2,0.,uAway);
vP=uC[k]+vec3(position.x,place.x*uTall[k]+position.y*place.y,position.z);
vN=normal;
vAt=own(vec3(position.x,position.y*place.y,position.z));
vPatch=aPatch*vec4(1.,abs(normal.y)<.5?place.y:1.,1.,abs(normal.y)<.5?place.y:1.);
float tall=1.+.1*max(kept.z-1.,0.);
vSeen=vec4(seen,kept.y,lone?aLevel:(place.x+.5+(aLevel-.5)*place.y)/tall,aBody.w);
gl_Position=seen>.004?projectionMatrix*viewMatrix*vec4(vP,1.):vec4(2.,2.,2.,1.);
}
`,hd=`
${sn}
varying vec3 vP,vN,vAt;
varying vec4 vPatch,vSeen;
void main(){
vec3 n=normalize(vN);
float facing=dot(n,normalize(cameraPosition-vP)),side=abs(facing);
float inside=min(vPatch.z-abs(vPatch.x),vPatch.w-abs(vPatch.y));
float line=smoothstep(1.5,.5,inside/max(fwidth(inside),1e-4));
float turns=smoothstep(1.6,.6,side/max(fwidth(side),1e-4))*step(8.,vPatch.z);
float along=vSeen.w>.5&&vSeen.w<1.5?atan(vAt.z,vAt.x)*.5
:vSeen.w>1.5?atan(vAt.z,vAt.y)*.27:dot(vAt,vec3(1.));
float dash=mix(smoothstep(.40,.60,abs(fract(along/.11)-.5)*2.),1.,turns*.5);
float height=vSeen.z,share=vSeen.y,wide=max(fwidth(height),.002);
float done=smoothstep(-wide,wide,share-height);
line=max(line,turns)*mix(.42*dash,1.25,done);
float wall=1.-pow(abs(n.y),8.);
float now=exp(-pow((height-share)/(wide*1.3),2.))*step(.004,share)*step(share,.996);
float layer=smoothstep(1.4,.4,abs(fract(height*12.)-.5)/(wide*12.))*done;
float light=line+wall*(now*1.7+layer*.10+done*.022);
light*=mix(.45,1.,step(0.,facing))*vSeen.x*step(0.,vP.y);
gl_FragColor=vec4(mix(vec3(.46,.70,1.),vec3(.80,.92,1.),done)*light,light);
}
`,gd=class{mesh;constructor(e){this.mesh=new X(ai(`position`,`normal`),new x({...G,uniforms:e,vertexShader:md,fragmentShader:hd})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2}},_d=[{out:1.87,y:7.68},{out:3.6,y:7.58}],vd=(_d[0].out+_d[1].out)/2,yd=.62,bd=.24,xd=.07,Sd=.3,Cd=26,wd=[.84,.94];function Td(e,t,n){let r=_d[Math.hypot(e.x,e.z)<vd?0:1],i=Math.atan2(e.x,e.z)+t*yd/r.out;return n.set(Math.sin(i)*r.out,r.y,Math.cos(i)*r.out)}var Ed=`

vec3 lampOver(vec3 aim,float side){
float outer=step(${vd.toFixed(3)},length(aim.xz));
float r=mix(${_d[0].out.toFixed(2)},${_d[1].out.toFixed(2)},outer);
float a=atan(aim.x,aim.z)+side*${yd.toFixed(2)}/r;
return vec3(sin(a)*r,mix(${_d[0].y.toFixed(2)},${_d[1].y.toFixed(2)},outer),cos(a)*r);
}

const float HAND=${bd.toFixed(2)};
uniform float uShade[8];
uniform vec3 uHandAt,uHandWay;
float passes(vec3 a,vec3 b,out vec3 beside){
vec3 way=b-a,r=a-uHandAt,over=normalize(cross(way,uHandWay));
beside=-over*dot(r,over);
float q=dot(way,uHandWay);
return(q*dot(uHandWay,r)-dot(way,r))/max(dot(way,way)-q*q,1e-5);
}
float shaded(int k,vec3 c,vec3 p){
if(uShade[k]<=0.)return 0.;
float dark=0.;
for(int j=-1;j<=1;j++){
vec3 beside;
float t=passes(lampOver(c,float(j)),p,beside);
dark+=smoothstep(HAND*1.3,HAND*.7,length(beside))*smoothstep(0.,.02,t)*smoothstep(1.,.97,t);
}
return dark/3.*uShade[k];
}
`,ef=new K,tf=new K;function nf(e,t,n,r){ef.subVectors(n,t),tf.subVectors(t,e.origin);let i=ef.lengthSq(),a=ef.dot(e.direction),o=ef.dot(tf),s=e.direction.dot(tf),c=Y.clamp((a*s-o)/Math.max(i-a*a,1e-6),0,1);return e.at(Math.max(0,a*c+s),r),{along:c,gap:r.distanceTo(tf.copy(t).addScaledVector(ef,c))}}var rf=class{uniforms;lamp=new K;end=new K;at=new K;constructor(e){this.uniforms=e}step(e,t,n){let{uShade:r,uHandAt:i,uHandWay:a}=this.uniforms,{lamp:o,end:s,at:c}=this;if(n){let t=r.value.some(e=>e>0)?1-Math.exp(-e*Cd):1;i.value.copy(n.origin),a.value.lerp(n.direction,t).normalize()}r.value.forEach((r,i,a)=>{let l=t[i],u=0;if(n&&l.w>0){Td(l,0,o);let{along:e,gap:t}=nf(n,o,s.set(l.x,l.y,l.z),c);t<1.1&&(u=1-Y.smoothstep(e,...wd))}let d=u>r?e/xd:e/Sd;a[i]=r+Y.clamp(u-r,-d,d)})}},af={service:0,store:1,queue:2},of=9;function sf(e,t,n,r=0){return{geometry:new N(e,t,n),patch:(r,i)=>Math.abs(i.x)>.5?[r.z,r.y,n/2,t/2]:Math.abs(i.y)>.5?[r.x,r.z,e/2,n/2]:[r.x,r.y,e/2,t/2],level:e=>e.y/t+.5,offset:r,half:[e/2,t/2,n/2]}}function cf(e,t,n=!1){return{geometry:new z(e,e,t,48),patch:(n,r)=>Math.abs(r.y)>.5?[Math.hypot(n.x,n.z),0,e,of]:[0,n.y,of,t/2],level:r=>(n?-r.x/(2*e):r.y/t)+.5,half:n?[t/2,e,e]:[e,t/2,e]}}var lf={service:()=>[sf(.9,.9,.9)],store:()=>[cf(.485,.9)],queue:()=>[cf(.255,1.5,!0)],client:()=>[sf(.79,1.04,.03)],device:()=>[-.36,0,.36].map(e=>sf(.25,.98,.26,e)),external:()=>[]},uf=`
${sn}
${yn}
${lu}
attribute float aOwner,aLevel,aInstance;
attribute vec4 aPatch,aBody;
uniform vec3 uC[8];
uniform vec4 uAside[8],uCopy[8],uGone[8];
uniform float uMix,uForm,uAway,uLit[8],uTall[8],uCable[8],uOpen[8],uCharge[8];
varying vec3 vP,vN,vAt,vEye;
varying vec4 vPatch,vState,vBody;
varying float vLevel,vShow,vOpen,vId,vKept,vCharge;
${cd}
void main(){
int k=int(aOwner+.5);
vec4 s=uN[k];
vec2 place=storey(aInstance,s.w);
float later=aInstance-floor(s.w);
float there=later<0.?1.:later<1.?smoothstep(.8,1.,fract(s.w)):0.;
there*=smoothstep(.25,0.,uCable[k]);
if(aInstance==uGone[k].x)there*=smoothstep(.3,0.,uGone[k].y);
vP=uC[k]+vec3(position.x,place.x*uTall[k]+position.y*place.y,position.z);
vP.y-=sunk(k,uC[k].y,uTall[k]);
vN=normal;
vAt=own(vec3(position.x,position.y*place.y,position.z));
vEye=own(cameraPosition-uC[k]-vec3(0.,place.x*uTall[k]-sunk(k,uC[k].y,uTall[k]),0.));
vBody=aBody*vec4(1.,place.y,1.,1.);
vOpen=aBody.w<0.?0.:uOpen[k];
vId=aOwner*9.+aInstance;
vPatch=aPatch*vec4(1.,abs(normal.y)<.5?place.y:1.,1.,abs(normal.y)<.5?place.y:1.);
vState=vec4(s.xyz,max(uLit[k],max(s.y,s.z)));
vLevel=aLevel;
vCharge=uCharge[k];
vKept=1.-uAside[k].w*uCopy[k].w;
vShow=there*smoothstep(.8,1.,uForm)*smoothstep(.8,1.,uMix)*(1.-smoothstep(0.,.3,s.y))*smoothstep(.2,0.,uAway);
gl_Position=there>0.?projectionMatrix*viewMatrix*vec4(vP,1.):vec4(2.,2.,2.,1.);
}
`,df=`
${sn}
${xu}
${bt}

vec4 insides(vec3 o,vec3 d,vec3 half_,float kind,vec4 state,float id,vec3 tint,float pixel){
vec3 n=max(floor(2.*half_/0.118),1.);
vec3 cell=2.*half_/n;
float most=min(cell.x,min(cell.y,cell.z))*.5;
float line=kind>1.5?uT*.12*(1.-state.x*.7):0.;
vec3 g=(o+half_)/cell;
g.x-=line/cell.x;
d+=step(abs(d),vec3(1e-5))*2e-5;
vec3 dir=d/cell,at=floor(g+dir*1e-3);
vec3 side=step(0.,dir),way=side*2.-1.;
vec3 next=(at+side-g)/dir,each=way/dir;
vec3 sum=vec3(0.);
float left=1.;
for(int i=0;i<30;i++){
vec3 middle=(at+.5)*cell-half_+vec3(line,0.,0.);
if(any(greaterThan(abs(middle.yz),half_.yz))||abs(middle.x)>half_.x+cell.x)break;
float round=kind<.5?0.:kind<1.5?length(middle.xz)/half_.x:length(middle.yz)/half_.y;
if(round<.92&&abs(middle.x)<half_.x){
vec2 key=vec2(at.x*7.13+at.z*3.7+id*11.9,at.y*5.31+at.z*1.9);
float luck=h1(key),other=h1(key+41.7);
float pace=uT*(.35+.5*other)+luck*9.,done=fract(pace);
float works,grown,flash;
if(kind<.5){
works=smoothstep(luck-.03,luck+.03,state.x*1.04-.02);
grown=mix(.34,.82,done);
flash=smoothstep(.86,.97,done)*smoothstep(1.,.97,done);
}else if(kind<1.5){
works=smoothstep(0.,.1,state.x+.06-(middle.y/half_.y*.5+.5));
grown=.62;
flash=step(h1(key+floor(pace)),state.x*.5)*smoothstep(.5,0.,done);
}else{
works=smoothstep(0.,.08,state.x+.02-(.5-middle.x/half_.x*.5)+(luck-.5)*.1);
grown=.74;
flash=0.;
}
float r=most*mix(.13,grown,works);
vec3 to=middle-o;
float t=dot(to,d);
float off=length(to-d*t),over=off/r;
float cover=smoothstep(r+pixel,r-pixel,off)*step(0.,t);
float deep=exp(-t*1.1);
float core=kind<.5?.12+.88*done*done:kind<1.5?.22:.5;
vec3 light=tint*works*core+tint*flash*3.5;
sum+=left*light*deep*.10*pow(max(1.-off/most,0.),2.)*step(0.,t);
if(cover>0.){
float edge=pow(min(over,1.),5.);
vec3 up=normalize(o+d*(t-sqrt(max(r*r-off*off,0.)))-middle);
float shine=pow(max(dot(up,normalize(vec3(-.45,.75,.50))),0.),24.);
vec3 bead=tint*(.03+.42*edge)+uCool*(.10*shine+.05*edge*max(up.y,0.));
bead+=light*exp(-over*over*3.2)*1.25;
bead=mix(tint*.10,bead,works);
float veil=cover*mix(.25,.92,works);
sum+=left*veil*bead*deep;
left*=1.-veil;
if(left<.02)break;
}
}
vec3 pick=step(next,min(next.yzx,next.zxy));
pick=pick.x>0.?vec3(1.,0.,0.):pick.y>0.?vec3(0.,1.,0.):vec3(0.,0.,1.);
at+=pick*way;
next+=pick*each;
}
return vec4(sum,1.-left);
}

${Ed}
uniform float uPx,uSoaked;
uniform vec3 uC[8];
uniform vec2 uSear,uGuest;
varying vec3 vP,vN,vAt,vEye;
varying vec4 vPatch,vState,vBody;
varying float vLevel,vShow,vOpen,vId,vKept,vCharge;
vec2 cracks(vec2 p){
vec2 cell=floor(p),f=p-cell;
float first=9.,second=9.,piece=0.;
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
vec2 o=vec2(float(i),float(j)),c=cell+o;
float n=h1(c),d=length(o+vec2(n,h1(c+17.3))-f);
if(d<first){second=first;first=d;piece=n;}else second=min(second,d);
}
return vec2(second-first,piece);
}
vec2 runs(float u,float y,float seed){
float fine=max(fwidth(u),.0005);
vec2 all=vec2(0.);
for(float j=0.;j<2.;j++){
float wide=mix(.125,.078,j),lane=u/wide+j*.37+seed*3.1,id=floor(lane);
vec2 r=vec2(h1(vec2(id,seed+j*5.)),h1(vec2(id+9.7,seed+j)));
if(r.x>uSoaked*.75)continue;
float t=uT*mix(.16,.30,r.y)+r.x*13.;
t+=.11*sin(t*9.)+.05*sin(t*23.);
float head=1.3-fract(t)*3.2,off=y-head;
float x=(fract(lane)-.5)*wide+.012*sin(y*13.+r.x*40.)+.006*sin(y*31.+r.y*9.);
float body=mix(.011,.008,j),soft=fine*.9;
float beads=ns(vec2(y*34.,id*7.+j)),late=smoothstep(.1,1.2,off);
float trail=step(0.,off)*exp(-off*1.5)*mix(.7,smoothstep(.35,.8,beads)*1.1,late);
body*=1.-.35*late*(1.-beads);
float bead=smoothstep(mix(.0165,.012,j)+soft,mix(.0055,.004,j),length(vec2(x,off*(off>0.?.45:1.))));
float strand=smoothstep(body*.8+soft,body*.1,abs(x))*trail;
float turn=clamp(.55+x/body*.6,0.,1.)*body/(body+soft);
all+=vec2(bead*(.5+turn)*1.5+strand*turn,max(bead,strand));
}
for(float j=0.;j<2.;j++){
float grid=mix(.082,.037,j);
vec2 g=vec2(u,y+j*.017)/grid+seed*5.3,cell=floor(g);
float n=h1(cell+j*31.),size=h1(cell*1.7+7.7);
if(n>.42*uSoaked)continue;
float wide=mix(.07,.24,size*size);
vec2 q=(fract(g)-.5-(vec2(h1(cell+3.1),h1(cell+41.3))-.5)*(1.-2.*wide))/wide;
q.y*=q.y>0.?.78:1.;
float r=length(q),soft=fine/(grid*wide),seen=(1.-all.y)*smoothstep(1.6,.5,soft);
float inside=smoothstep(1.+soft,1.-soft,r);
all+=seen*inside*vec2(.16*r*r*step(q.y,.1)+.9*smoothstep(.5,.1,length(q-vec2(-.3,.38))),.5);
}
return all;
}
vec3 overhead(vec3 p,vec3 r){
if(r.y<.02)return vec3(0.);
float sky=smoothstep(OCULUS_R,OCULUS_R-1.5,length(p.xz+r.xz*(OCULUS.y-p.y)/r.y-OCULUS.xz));
float ring=length(p.xz+r.xz*(7.6-p.y)/r.y);
float lit=smoothstep(.12,0.,abs(ring-3.6)-.22)+smoothstep(.1,0.,abs(ring-1.87)-.1);
return uCool*sky*.30+uGlow*uHolo*lit*1.5;
}
void main(){
if(vShow<.01||vP.y<0.)discard;
vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
float side=dot(n,v),front=step(0.,side);
n*=sign(side);
float fresnel=.05+.95*pow(1.-abs(side),4.);
vec3 skin=mix(vec3(.62,.78,1.),vec3(1.,.55,.16),vState.z);
vec3 fill=mix(working(vState.x),skin,vState.z);
vec3 r=reflect(-v,n);
vec3 c=(overhead(vP,r)+uWarm*pow(1.-abs(r.y),12.)*.12+uCool*.03)*fresnel;
float inside=min(vPatch.z-abs(vPatch.x),vPatch.w-abs(vPatch.y));
float disc=spread(gl_FragCoord.w>0.?1./gl_FragCoord.w:1.),line0=max(fwidth(inside)*1.5,.010);
float faint=line0/(line0+disc);
float edge=(1.-smoothstep(0.,line0+disc,inside))*faint;
c+=skin*edge*mix(.12,.75,front);
if(vCharge>.004)c+=vec3(.36,.50,1.)*edge*vCharge*(.35+3.*pow(ns(vAt.xz*4.+vec2(vAt.y*5.,uT*5.)),3.))*mix(.3,1.,front);
float full=clamp(vState.x,0.,1.);
float depth=clamp(full-vLevel,0.,1.);
float body=step(vLevel,full)*mix(.20,.05,smoothstep(0.,.8,depth));
body*=1.-.8*vOpen;
float line=.45*(vBody.w>.5&&vBody.w<1.5?1.:1.-vOpen);
c+=fill*(body+smoothstep(.018+disc,0.,abs(vLevel-full))*line*step(.01,full)*faint)*mix(.4,1.,front);
if(uGuest.y>.004&&floor(vId/9.)==floor(uGuest.x/9.)){
float mine=step(abs(vId-uGuest.x),.5)*uGuest.y;
c=c*mix(1.,.45,uGuest.y-mine)+(skin*edge*.9+fill*mix(.10,.02,smoothstep(0.,.22,inside)))*mine*mix(.4,1.,front);
}
if(uSear.y>.01&&abs(floor(vId/9.)-uSear.x)<.5){
float sear=uSear.y;
vec2 at=abs(n.y)>.7?vAt.xz*6.:vec2(atan(vAt.z,vAt.x)*2.6,vAt.y*5.5);
vec2 crack=cracks(at+3.);
float broken=smoothstep(0.,.25,sear*1.25-crack.y);
float wide=mix(.02,.10,sear*sear),soft=fwidth(at.y)*1.2+.01;
float slit=smoothstep(wide+soft,wide,crack.x)*broken,glow=exp(-crack.x*7.)*broken;
vec3 heat=mix(vec3(1.,.20,.03),vec3(1.,.47,.17),sear);
c*=1.-.75*sear;
c+=heat*(slit*(1.2+4.5*sear)+glow*.45*sear+.05*sear*sear)*mix(.45,1.,front);
}
int k=int((vId+.1)/9.);
float film=0.;
if(uSoaked>.01){
if(abs(n.y)>.9&&vBody.w<1.5){
c+=overhead(vP,r)*uSoaked*.35*front;
}else{
float u=vBody.w>1.5?(vPatch.w>5.?vAt.z:vAt.x):vBody.w>.5?atan(vAt.z,vAt.x)*vBody.x:vPatch.x+n.x*3.1+n.z*7.7;
vec2 water=runs(u,vP.y-uC[k].y,floor(vId/9.));
film=water.y*uSoaked*front;
c+=(uCool*1.1+uGlow*uHolo*.55+skin*.10)*water.x*uSoaked*mix(.25,1.,front);
}
}
c*=1.-.85*shaded(k,uC[k],vP);
float empty=vKept<.98?smoothstep(-.03,.03,vLevel-vKept):0.;
c*=mix(.14,1.,vState.w)*(1.-.82*empty);
float solid=mix(.25,.5,front)*(1.-.7*empty);
solid=mix(solid,.8,film*.6);
if(vOpen>.01&&front>.5){
vec3 sight=vAt-vEye;
float away=length(sight);
vec4 jobs=insides(vAt,sight/away,vBody.xyz,vBody.w,vState,vId,fill,away*.73/uPx);
c+=jobs.rgb*vOpen;
solid=mix(solid,max(.9,jobs.a),vOpen);
}
gl_FragColor=vec4(c,solid)*vShow;
}
`,ff=class{mesh;constructor(e){this.mesh=new X(ai(`position`,`normal`),new x({uniforms:e,vertexShader:uf,fragmentShader:df,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:201})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}};function pf(e,n){let r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=new K,d=new K,f=new K(0,1,0),p=new K(0,0,1),m=e.nodes.map((e,t)=>({node:e,k:t,z:he(e,n).z})).sort((e,t)=>e.z-t.z);for(let{node:e,k:t}of m)for(let m of lf[e.kind]()){let h=m.geometry.toNonIndexed(),g=h.getAttribute(`position`),_=h.getAttribute(`normal`);for(let h=0;h<g.count*e.max;h++){let v=h%g.count;c.push(Math.floor(h/g.count)),u.fromBufferAttribute(g,v),d.fromBufferAttribute(_,v),a.push(...m.patch(u,d)),o.push(m.level(u)),s.push(t),u.x+=m.offset??0,e.kind===`queue`&&(u.applyAxisAngle(p,-Math.PI/2),d.applyAxisAngle(p,-Math.PI/2)),u.applyAxisAngle(f,fr).multiplyScalar(cr(n)),d.applyAxisAngle(f,fr),l.push(...m.half.map(e=>e*cr(n)),af[e.kind]??-1),r.push(u.x,u.y,u.z),i.push(d.x,d.y,d.z)}m.geometry.dispose(),h.dispose()}let h=new b,g=(e,n,r)=>h.setAttribute(e,new t(n,r));return g(`position`,r,3),g(`normal`,i,3),g(`aPatch`,a,4),g(`aBody`,l,4),g(`aLevel`,o,1),g(`aOwner`,s,1),g(`aInstance`,c,1),h.setIndex(function(e){let t=Array.from({length:e},(e,t)=>t);return[...t.map(e=>e-e%3+2-e%3),...t]}(r.length/3)),h}var mf=()=>({at:new K,tint:new K(1,.58,.24),power:0}),hf={service:[.47,.46,.47],store:[.48,.46,.48],queue:[.76,.28,.28],client:[.42,.54,.11],device:[.5,.5,.2],external:[0,0,0]},gf=.95,_f={wide:1,side:.85,tall:.62},vf=.045,yf=.07,bf=.05,[xf,Sf]=[Math.cos(fr),Math.sin(fr)],Cf=class{uniforms;still;power=0;at=new K;constructor(e,t){this.uniforms=e,this.still=t}step(e,t,n,r){let{uBlaze:i,uBlazeTint:a,uT:o}=this.uniforms,s=t.reduce((e,t)=>t.power>e.power?t:e),c=t=>1-Math.exp(-e*t);if(s.power>0){let e=this.power<.03?1:c(s.pace??5);this.at.lerp(s.at,e),a.value.lerp(s.tint,e)}this.power+=(s.power*_f[r]-this.power)*c(s.pace??4),this.power<.004&&s.power===0&&(this.power=0);let{x:l,y:u,z:d}=this.at,f=this.still?0:o.value,p=(e,t)=>vf*Math.sin(f*e)*Math.sin(f*t+e),m=1+yf*Math.sin(f*9.1)*Math.sin(f*5.3);i.value.set(l+p(6.7,10.9),u+p(8.3,4.1),d-gf+p(5.9,9.7),0),i.value.w=this.power*m;let{uTorch:h,uSoaked:g}=this.uniforms;(this.power>0||h.value.w>0||g.value>0)&&this.arrange(n,r)}arrange({def:e,nodes:t},n){let{uBulk:r,uMid:i,uStand:a,uC:o,uN:s,uRise:c,uCable:l}=this.uniforms,u=cr(n),d=0;e.nodes.forEach((e,n)=>{let{y:a,w:f}=s.value[n],p=t[e.id].down>0?1-a:c.value[n],m=u*p*(1-l.value[n]),h=au(f),[g,_,v]=hf[e.kind];if(_*m*h<bf)return;r.value[d].set(1/(g*m),1/(_*m*h),1/(v*m));let{x:y,y:b,z:x}=o.value[n],S=b+_*u*(h-1);i.value[d++].set(y*xf-x*Sf,S,y*Sf+x*xf)}),a.value=d}},wf=3,Tf=2.8,Ef=1.5,ep=ue-.55,tp=.24,np=1.35,rp=`
uniform float uWhirl;
vec3 whirl(vec4 seed,out float core){
float u=fract(seed.x*53.+uT*${(1/26).toFixed(4)}*mix(.75,1.25,seed.y));
float r=mix(${ep.toFixed(2)},.10,pow(u,.85));
float off=fract(seed.z*71.)+fract(seed.w*97.)-1.;
core=1.-abs(off);
off*=fract(seed.y*13.)<.17?2.1:mix(.62,.85,u);
float a=floor(fract(seed.y*29.)*3.)*2.0944+off- ${np.toFixed(2)}*log(r/${ep.toFixed(2)})+uT*${tp.toFixed(2)};
return vec3(cos(a)*r,sin(a)*r,u);
}
vec2 whirlSlope(vec2 p){
float r=max(length(p),.02),a=atan(p.y,p.x);
vec2 out1=p/r,around=vec2(-out1.y,out1.x);
float ridge=-sin(3.*(a+ ${np.toFixed(2)}*log(r/${ep.toFixed(2)})-uT*${tp.toFixed(2)}));
float hollow=r*exp(-r*r*1.1);
return uWhirl*smoothstep(${ue.toFixed(2)},${(ue-.9).toFixed(2)},r)
*((around+out1*${np.toFixed(2)})*ridge*.085/max(r,.7)+out1*hollow*.55);
}
`,ip=e=>e.nodes.filter(e=>e.kind===`service`||e.kind===`store`),ap=e=>Math.max(wf,Math.ceil(ip(e).length/2)),op=e=>e*e*(3-2*e),sp=(e,t,n)=>t?Math.min(1,e+n/Tf):Math.max(-.5/Tf,e-n/Ef);function cp(e,t,n){let r=new Set(ip(e).map(e=>e.id)),i=[...t.falls.map(e=>({...e,by:1})),...t.returns.map(e=>({...e,by:-1}))].filter(e=>r.has(e.id)&&e.at<n).sort((e,t)=>e.at-t.at),[a,o,s]=[-.5/Tf,0,0];for(let{at:t,by:r}of[...i,{at:n,by:0}])a=sp(a,o>=ap(e),t-s),o+=r,s=t;return a}var lp=class{uniforms;way=-1;there=!1;fire=mf();constructor(e){this.uniforms=e,this.fire.at.set(0,.55,0),this.fire.tint.set(1,.4,.13)}get level(){return this.uniforms.uWhirl.value}clear(){this.way=-1,this.there=!1,this.uniforms.uWhirl.value=this.fire.power=0}step(e,{def:t,nodes:n},r){let i=ip(t).filter(({id:e})=>n[e].down>0&&n[e].standby<=0).length>=ap(t);this.way=r?cp(t,r.incident,r.at):sp(this.way,i,e);let a=this.there&&!i&&this.way>.5;this.there=i;let o=op(Math.max(0,this.way));return this.uniforms.uWhirl.value=o,this.fire.power=o*.85,a}},up=5.6,dp=1.04,fp=.34,pp=1.35,mp=1,hp=.55,gp=.55,_p=.5,vp=`
uniform vec3 uBeat;
float beatAt(float t){
float first=uBeat.x-t;
if(uBeat.z>0.)first=mod(first,uBeat.z);
vec2 since=vec2(first,first- ${fp.toFixed(2)});
vec2 glow=smoothstep(vec2(0.),vec2(.06),since)*exp(-5.5*max(since,0.));
return uBeat.y*(glow.x+.6*glow.y);
}
`,yp=`
float wakes(vec4 reach,float far){return reach.y*beatAt(reach.x+far*${(1/2.6).toFixed(3)});}
float passing(vec4 reach,float s){
float way=reach.z<0.?-s:s;
return(way>0.?reach.y:1.)*beatAt(reach.x+way*${(dp/up).toFixed(4)} +(way>0.?abs(reach.z):0.));
}
vec2 stuck(vec4 reach){
if(reach.w<=0.)return vec2(0.);
float hold=max(abs(reach.z),.01),since=uBeat.x-reach.x;
if(uBeat.z>0.)since=mod(since,uBeat.z);
float dies=step(reach.y,0.),rise=clamp(since/hold,0.,1.);
return vec2(step(0.,since)*rise*rise*exp(-mix(9.,3.5,dies)*max(since-hold,0.))*reach.w,dies);
}
`,bp=`
float along(vec3 ends,vec3 a,vec3 b,float t){
float whole=distance(a,b)*${(dp/up).toFixed(4)};
return ends.z*beatAt(min(ends.x+t*whole,ends.y+(1.-t)*whole));
}
`,xp=e=>!e.bypassed||e.breaker?0:e.backoff?.5:1;function Sp(e,t,n,r=[]){let i=new Map(e.nodes.map((e,t)=>[e.id,t])),a=e.nodes.map((e,t)=>t===n?0:1/0),o=e.nodes.map(()=>-1),s=e.links.map(e=>{let[n,r]=[i.get(e.from),i.get(e.to)],[a,o]=[t[n],t[r]];return[n,r,Math.hypot(a.x-o.x,a.y-o.y,a.z-o.z)*dp/up]});for(let t of[!1,!0]){let n=a.map(e=>t&&e<1/0);for(let i=1;i<e.nodes.length;i++)for(let[e,i,c]of s)for(let[s,l]of t?[[e,i],[i,e]]:[[e,i]]){let e=a[s]+(r[s]??0)+c;n[l]||e>=a[l]||(a[l]=e,o[l]=s)}}return{reach:a,from:o}}function Cp({uReach:e,uEnds:t,uC:n},{def:r,nodes:i},a){let o=r.nodes.map(({id:e})=>xp(i[e])),s=o.map(e=>e*gp),{reach:c,from:l}=Sp(r,n.value,a,s),u=c.map((e,t)=>e+s[t]),d=r.nodes.map((e,t)=>{let n=[];for(let e=t;e>=0;e=l[e])o[e]>0&&n.push(e);return n}),f=d.map(e=>e.reduce((e,t)=>e*(1-_p*o[t]),1)),p=new Map(r.nodes.map((e,t)=>[e.id,t]));r.nodes.forEach(({id:t},n)=>{let i=l[n]>=0&&!r.links.some(e=>e.to===t&&p.get(e.from)===l[n]);e.value[n].set(c[n],f[n],i?-s[n]:s[n],o[n])});let m=[];return t.value.forEach((e,t)=>{let n=r.links[t];if(!n)return void e.set(99,99,0);let[i,a]=[p.get(n.from),p.get(n.to)],o=m[t]=l[i]===a?a:i;e.set(o===i?u[i]:99,o===a?u[a]:99,f[o])}),{reach:c,leaves:u,from:l,force:f,behind:d,enters:m}}function wp(e,t,n){let r=[...e.map(e=>({...e,up:!1})),...t.map(e=>({...e,up:!0}))].filter(e=>e.at<=n).sort((e,t)=>e.at-t.at||+e.up-t.up),[i,a]=[new Set,new Set],o=[],s=0;for(let{id:e,at:t,up:n}of r)n?(i.delete(e),o.push(e),s=t):(i.size===0&&(a.clear(),o=[]),i.add(e),a.add(e),o=o.filter(t=>t!==e));if(a.size!==0)return{fallen:a,...i.size===0&&{whole:{first:o[0],at:s}}}}var Tp=class{uniforms;fire={...mf(),pace:16};beating=!1;falls=[];returns=[];down=new Set;clock=0;now;since=-1/0;reach=new Map;way=[];lasts=0;shown;constructor(e){this.uniforms=e,this.fire.tint.set(.36,.57,.84)}clear(){this.rest(),this.down.clear(),this.reach.clear(),this.shown=void 0}rest(){this.falls.length=this.returns.length=0,this.now=void 0,this.since=-1/0,this.quiet()}quiet(){this.beating&&this.uniforms.uBeat.value.set(0,0,0),this.beating=!1,this.fire.power=0}leave({incident:e,at:t}){if(!(this.falls.length>0)){if(!this.beating)return this.rest();this.falls.push(...e.falls),this.returns.push(...e.returns),this.clock=t}}get busy(){return this.falls.length>0||this.shown!==void 0}asleep(e){return this.now?.fallen.has(e)?!(this.since>=(this.reach.get(e)??1/0)):!1}step(e,t,n,r){let{def:i}=t;if(n||(this.shown&&this.leave(this.shown),this.watch(e,t)),this.shown=n,!n&&this.falls.length===0)return!1;let a=n?n.at:this.clock,[o,s]=n?[n.incident.falls,n.incident.returns]:[this.falls,this.returns];this.now=wp(o,s,a);let{uBeat:c}=this.uniforms,l=this.since,u=this.now?.whole;if(this.since=u?a-u.at-pp:-1/0,!u||this.since<0)return this.quiet(),!1;if((l<0||n)&&this.plan(t,i.nodes.findIndex(e=>e.id===u.first)),this.since>this.lasts+fp+mp)return n?this.quiet():this.rest(),!1;let d=this.now.fallen.size>=ap(i),f=d?1:hp;c.value.set(this.since,f,0),this.beating=!0,this.carry(f);let p=Math.max(l,-1e-6);return i.nodes.forEach(({id:e},t)=>{let n=this.reach.get(e);p<n&&n<=this.since&&r(t,f)}),d&&p<this.lasts&&this.lasts<=this.since}watch(e,{def:t,nodes:n}){this.clock+=e;for(let{id:e}of t.nodes){let t=n[e].down>0;t!==this.down.has(e)&&(t?this.down.add(e):this.down.delete(e),(t?this.falls:this.returns).push({id:e,at:this.clock}))}}plan(e,t){let{reach:n,from:r}=Cp(this.uniforms,e,t);e.def.nodes.forEach(({id:e},t)=>this.reach.set(e,n[t])),this.lasts=Math.max(...n),this.way=[];for(let e=n.indexOf(this.lasts);e>=0;e=r[e])this.way.unshift(e)}carry(e){let{way:t,since:n,lasts:r,fire:i}=this,{uReach:a,uC:o}=this.uniforms,[s,c]=[a.value,o.value],l=t.findIndex(e=>s[e].x>n),u=t.at(l),d=t[Math.max(0,(l<0?t.length:l)-1)],[f,p]=[s[d].x+Math.abs(s[d].z),s[u].x],m=l<0?1:Math.max(0,(n-f)/(p-f));i.at.lerpVectors(c[d],c[u],m),i.power=e*Math.min(1,n/.08)*Math.exp(-3*Math.max(0,n-r))}},Ep=.8,em=.55,tm=[1.1,.85,1.35,.6],nm=[0,.25,-.25,.5],rm=.62,im=.6,am=1.5,om=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function sm({down:e,standby:t}){if(t===0)return{beside:0,lying:0};if(t<0)return{beside:om(1-(9-e)/Ep),lying:1};let n=om(t/wr),r=1-Math.exp(-3*(9-t));return{beside:Math.min(n,om(1-e/Er)),lying:Math.min(n,r)}}var cm=e=>im*(1-Math.exp(-Math.max(0,e-Cr)/am)),lm=.4;function um({lag:e,lost:t}){let n=cm(t);if(n===0)return{gone:n,way:0,missing:0};let r=1-(e-Cr)/(t-Cr);return{gone:n,way:r,missing:n*Math.min(1,(1-r)/.6)}}function dm(e,t,n){let r=cr(n)*nr.store,i=he(e.nodes.find(e=>e.id===t),n),a=e.nodes.filter(e=>e.id!==t).map(e=>he(e,n)),o=Math.max(Math.abs(i.x),...a.map(e=>Math.abs(e.x))),s=Math.max(i.y,...a.map(e=>e.y)),c=(e,t)=>{let n=0;for(let o of a){let a=2*rm*r-Math.abs(i.x+e-o.x),s=1.6*r-Math.abs(i.y+t-o.y);n+=Math.max(0,a)*Math.max(0,s)}return n+Math.max(0,Math.abs(i.x+e)-o)+Math.max(0,i.y+t-s)*.3},l={x:0,y:0,cost:1/0};for(let e of tm)for(let t of nm)for(let n of[1,-1]){let[i,a]=[n*e*r,t*r],o=c(i,a);o<l.cost-.01&&(l={x:i,y:a,cost:o})}return{x:l.x,y:l.y}}var fm=`
${sn}
${il}
${bt}
${yn}
${Ed}
${lu}
${xu}
const float REACH=${8 .toFixed(1)};
attribute vec3 aFrom,aRest0,aRest1;
attribute vec4 aFacing0,aFacing1;
attribute vec4 aSeed;
uniform vec3 uC[8],uBefore[8],uAfter[8];
uniform vec4 uAside[8],uCopy[8],uBreak[8],uGone[8];
uniform vec2 uSear,uGuest,uPause[8];
uniform float uTall[8],uLit[8],uCable[8],uOpen[8],uCharge[8];
uniform vec2 uLost[8];
uniform float uMend[8];
uniform float uMix,uPx,uForm,uSize,uAway,uCount,uShown,uTower,uStill;
uniform float uSwap,uParts[8];
uniform vec2 uMotion,uEmber,uKnob;
varying vec4 vC;
${L}

const float STOREY=.78,FOOT=.16;
vec2 plan(float a,out vec2 n){
vec2 d=vec2(cos(a),sin(a)),q=abs(d);
n=normalize(sign(d)*q*q*q*q+1e-5);
return d/pow(pow(q.x,5.)+pow(q.y,5.),.2);
}
vec3 tower(vec4 seed,float time,out vec3 n,out float level,out float warm){
vec4 r=fract(seed*vec4(61.7,83.1,47.3,71.9)+seed.wxyz*13.7);
float a=r.z*6.28318,reach,up;
vec2 flat_=vec2(0.);
float slab=floor(r.x*7.),storey=floor(r.x*6.);
bool edge=r.y<.46,plate=!edge&&r.y<.66,column=!edge&&!plate&&r.y<.88;
if(edge||plate){
level=slab;
up=slab+(r.w-.5)*.10;
reach=edge?1.:sqrt(r.w);
}else{
level=storey;
up=storey+r.w;
if(column)a=(floor(r.z*14.)+.5+(fract(r.z*14.)-.5)*.12)/14.*6.28318;
reach=column?.84:.30;
}
vec2 at=plan(a,flat_)*reach*mix(1.42,1.0,up/6.);
n=plate?vec3(0.,1.,0.):vec3(flat_.x,0.,flat_.y);
float turn=up*.17+time*.07,s=sin(turn),c=cos(turn);
at=vec2(at.x*c-at.y*s,at.x*s+at.y*c);
n.xz=vec2(n.x*c-n.z*s,n.x*s+n.z*c);
float first=2.;
float lit=step(first,level)*(edge||plate?step(level,6.):1.);
warm=lit*(column?.55:edge?.30:plate?mix(1.1,.25,reach):1.25);
return vec3(at.x,FOOT+up*STOREY,at.y);
}

${pr}
${rp}
${y}
${vp}
${yp}
uniform vec4 uReach[8];
vec3 arc(vec3 a,vec3 b,float t){return mix(a,b,t)+vec3(0.,.22,.5)*sin(t*3.1416);}
void main(){
vec3 spot=position*REACH,start=aFrom*REACH,rest0=aRest0*REACH,rest1=aRest1*REACH;
int k=gl_VertexID % int(uCount);
vec4 s=uN[k],aside=uAside[k];
vec3 c=uC[k],first=c-vec3(aside.xy,${em.toFixed(2)}*aside.w);
vec3 rd=aSeed.xyz-.5;
vec3 l=spot-first;
bool wreck=aside.z>0.&&fract(aSeed.z*31.)<.3;
float gone=uLost[k].x,newest=l.y/max(uTall[k],.01)+.5+(aSeed.x-.5)*.22-1.+gone;
bool lost=!wreck&&aside.z>0.&&gone>.02&&newest>0.;
float home=lost?clamp((uLost[k].y-(newest/(gone+.11)*.88+aSeed.w*.12)*${(1-lm).toFixed(2)})/${lm.toFixed(2)},0.,1.):0.;
vec3 now=c;
wreck=wreck||lost;
if(wreck){
c=first;
s.y=aside.z*(1.-home);
}
float delay=clamp((start.x+5.)/10.,0.,1.)*.45+aSeed.x*.2;
float t=clamp((uMix-delay)/.35,0.,1.);
float e=t*t*(3.-2.*t);
float mid=4.*e*(1.-e);
float drop=0.;
float lone=0.,up=0.,whole0=s.y;
if(s.w>1.){
float whole=floor(s.w),grow=s.w-whole,size=uTall[k];
vec2 mine=storey(instanceOf(aSeed.y,whole),s.w);
vec3 there=vec3(l.x,mine.x*size+l.y*mine.y,l.z);
if(!wreck&&uGone[k].y>0.&&instanceOf(aSeed.y,whole)==uGone[k].x)lone=uGone[k].y;
up=l.y/size+.5;
if(grow>0.&&instanceOf(aSeed.y,whole+1.)==whole){
vec2 next=storey(whole,s.w);
vec3 layer=vec3(l.x,l.y*next.y,l.z);
vec3 round=normalize(l+1e-3)*size*.27*(.8+.2*aSeed.w);
layer=mix(round,layer,smoothstep(.5,.95,grow));
layer.y+=next.x*size;
float over=smoothstep(0.,1.,clamp(grow*2.2-aSeed.x*.8,0.,1.));
drop=smoothstep(0.,.25,grow)*smoothstep(1.,.6,grow)*over;
there=mix(there,layer,over);
there.xz*=1.-.8*sin(3.14159*over);
lone*=1.-over;
}
l=there;
}
s.y=max(s.y,lone);
float mend=0.;
if(lone>0.&&uGone[k].z>0.){
mend=clamp((uGone[k].z*1.4-up-aSeed.x*.1)/.3,0.,1.);
s.y*=1.-smoothstep(0.,.3,mend);
}
if(uMend[k]>0.&&!wreck){
float up=(l.y/(uTall[k]>0.?uTall[k]:1.2)+.5)/(1.+.1*max(s.w-1.,0.));
mend=clamp((uMend[k]*1.4-up-aSeed.x*.1)/.3,0.,1.);
s.y*=1.-smoothstep(0.,.3,mend);
}
float cable=0.,contact=0.,behind=0.,jump=0.,ring=-1.,past=0.;
vec3 side=vec3(0.);
vec4 breaker=uBreak[k];
if(uCable[k]>0.){
vec3 axis=vec3(${Math.cos(fr).toFixed(4)},0.,${(-Math.sin(fr)).toFixed(4)});
float q=dot(l,axis)/(uTall[k]*2.78)+.5,u=clamp(q*.72+aSeed.y*.28,0.,1.);
cable=smoothstep(0.,1.,clamp(uCable[k]*1.7-abs(u-.5)*1.4,0.,1.));
side=normalize(l-axis*dot(l,axis)+1e-3);
contact=step(aSeed.w,.16);
behind=contact>0.?step(.5,aSeed.y):step(.5,u);
vec2 gap=(.045*breaker.x+.30*breaker.y)/max(vec2(distance(uBefore[k],c),distance(c,uAfter[k])),.5);
float t=contact>0.?1.-behind:fract(u*1.9999);
vec3 line=behind<.5?arc(uBefore[k],c,t*(1.-gap.x)):arc(c,uAfter[k],mix(gap.y,1.,t));
past=contact>0.?0.:behind<.5?(t-1.)*distance(uBefore[k],c):t*distance(c,uAfter[k]);
line+=side*mix(.022,uTall[k]*mix(.27,.22*mix(1.,sqrt(aSeed.x),.8),breaker.x),contact);
if(uPause[k].x>0.&&aSeed.w>.19&&aSeed.w<.38){
ring=floor(aSeed.z*3.999);
line=arc(c,uAfter[k],.10+.066*exp2(ring));
vec3 see=normalize(cameraPosition-c),way=normalize(uAfter[k]-c);
vec3 along=normalize(way-see*dot(way,see))*.86+see*.5;
vec3 over=normalize(cross(along,vec3(.3,.9,.1)));
side=over*cos(aSeed.y*6.2832)+cross(along,over)*sin(aSeed.y*6.2832);
line+=side*uTall[k]*mix(.025,.13+.035*ring,uPause[k].x)*mix(1.,sqrt(aSeed.x),.25);
behind=1.;
}
if(breaker.z>.01&&aSeed.w>.16&&aSeed.w<.19){
jump=breaker.z;
vec2 kink=vec2(floor(aSeed.x*7.),floor(uT*22.));
line=mix(arc(uBefore[k],c,1.-gap.x),arc(c,uAfter[k],gap.y),aSeed.x);
line+=(vec3(h1(kink),h1(kink+3.7),h1(kink+8.1))-.5)*.16*sin(aSeed.x*3.1416);
}
l=mix(l,line-c,cable);
}
float sear=abs(float(k)-uSear.x)<.5?uSear.y:0.,ember0=0.;
if(sear>0.){
l+=(vec3(h1(vec2(aSeed.x*71.,floor(uT*24.))),h1(vec2(aSeed.y*71.,floor(uT*24.))),h1(vec2(aSeed.z*71.,floor(uT*24.))))-.5)*.035*sear*sear;
if(aSeed.w>1.-.10*sear&&s.y<.1){
float t=fract(uT*(.35+.4*aSeed.x)+aSeed.y*9.),a=aSeed.z*6.2832+t*3.;
l.xz=l.xz*mix(.8,.28,sqrt(t))+vec2(cos(a),sin(a))*(.05+.20*t*aSeed.x);
l.y+=.2+t*(.9+1.5*aSeed.x);
ember0=1.-t;
}
}
float tall0=uTall[k];
float beat=0.;
vec2 jam=vec2(0.);
if(uBeat.y>0.&&!wreck){
beat=cable>.5?passing(uReach[k],past):wakes(uReach[k],length(l));
jam=cable*stuck(uReach[k])*vec2(contact>0.?1.:exp(-past*past*5.),1.);
l*=1.+.11*beat*(1.-cable);
l+=side*jam.x*mix(.05,.16*(.6+.8*aSeed.x),contact);
}
l+=(cable>0.?vec3(0.):normalize(l+1e-3))*s.z*.10*aSeed.y*(1.+sin(uT*9.+aSeed.x*40.));
float hair=0.;
if(uCharge[k]>0.&&tall0>0.&&!wreck&&aSeed.w>.70&&aSeed.w<.95){
vec2 root=(floor(l.xz/.10)+.5)*.10;
float own=h1(root*7.3+float(k)),up=aSeed.x;
hair=smoothstep(0.,.25,uCharge[k]*1.25-fract(aSeed.z*13.))*step(.42,own);
vec3 thread=vec3(root,0.).xzy;
thread.y=tall0*(.5+.1*max(s.w-1.,0.))+up*uCharge[k]*(.10+.55*own*own);
thread.xz+=(root*.35+vec2(sin(uT*7.+own*40.),cos(uT*6.+own*30.))*.05)*up*up;
l=mix(l,thread,hair);
}
vec3 p=mix(start,c+l,e)+rd*mid*vec3(1.4,2.2,3.);
p.y+=mid*.5*aSeed.w;
float turn=float(k)/max(uCount-1.,1.);
float rise=clamp(uForm*2.2-turn*.7-aSeed.w*.5,0.,1.);
float f=rise*rise*(3.-2.*rise);
float spin=turn*5.4+aSeed.x*.8+f*4.5;
float wide=mix(2.7,.7,smoothstep(0.,.7,f))+(aSeed.y-.5)*mix(.9,.3,f);
vec3 strand=vec3(cos(spin)*wide,.04+f*c.y,sin(spin)*wide);
p=mix(strand,p,smoothstep(.3,1.,f));
float away=clamp(uAway*1.4-aSeed.w*.4,0.,1.);
away=away*away*(3.-2.*away);
vec3 drift=vec3(rd.x*15.,1.+aSeed.y*8.,rd.z*10.)+sin(uT*.2+aSeed.zxy*6.)*.3;
float shown=clamp(uShown*1.5-aSeed.y*.5,0.,1.);
shown=shown*shown*(3.-2.*shown);
vec3 skinward=vec3(0.);
float part=0.,ember=0.,flight=0.,wire=0.,faint=1.;
if(uShown>0.){
float swap=clamp(uSwap*1.6-aSeed.x*.25-clamp((rest0.x+2.5)/5.,0.,1.)*.35,0.,1.);
swap=swap*swap*(3.-2.*swap);
vec3 body=vec3(0.);
if(swap<1.){
body=posed(rest0,aFacing0,uMotion.x,uKnob.x,aSeed.x,skinward,part,faint);
ember=1.-step(.5,abs(part-uEmber.x));
}
if(swap>0.){
vec3 facing;
float other,left;
body=mix(body,posed(rest1,aFacing1,uMotion.y,uKnob.y,aSeed.x,facing,other,left),swap);
skinward=mix(skinward,facing,swap);
ember=mix(ember,1.-step(.5,abs(other-uEmber.y)),swap);
faint=mix(faint,left,swap);
if(swap>.5)part=other;
}
flight=4.*swap*(1.-swap)*min(distance(rest0,rest1),1.);
body+=rd*flight*vec3(1.2,1.5,1.8);
wire=1.-min(length(skinward),1.);
drift=mix(drift,body,shown);
}
float built=0.,warm=0.,level=0.;
if(uTower>0.){
vec3 wall;
vec3 place=tower(aSeed,uT,wall,level,warm);
built=clamp(uTower*2.6-level*.2-aSeed.y*.4,0.,1.);
built=built*built*(3.-2.*built);
drift=mix(drift,place,built);
skinward=mix(skinward,wall,built);
}
p=mix(p,drift,away);
shown*=away;
built*=away;
float stands=max(shown,built);
float tall=uTall[k],height=tall>0.?(spot.y-first.y)/tall+.5:0.;
float depth=tall>0.?clamp(s.x-height,0.,1.):0.;
float idle=tall>0.?smoothstep(-.02,.03,height-s.x)*(1.-s.y)*e*f:.4;
idle*=1.-cable;
depth*=1.-cable;
float down=clamp(s.y*1.5-aSeed.x*.5,0.,1.);
down*=down;
vec3 ground=vec3(c.x+rd.x*2.4*(.4+aSeed.w),.02+aSeed.y*.05,c.z+rd.z*2.4*(.4+aSeed.w));
float wet=0.,shed=1.,stirred=0.,adrift=0.,inward=0.,core=0.;
if(down>0.){
if(uWhirl>0.){
vec3 place=whirl(aSeed,core);
adrift=clamp(uWhirl*1.6-fract(aSeed.w*23.)*.6,0.,1.);
adrift=adrift*adrift*(3.-2.*adrift);
inward=place.z;
ground.xz=mix(ground.xz,place.xy,adrift);
shed=mix(1.,smoothstep(0.,.05,inward)*smoothstep(1.,.97,inward),adrift);
adrift*=down;
}
vec4 toss=thrown(ground.xz,k,fract(aSeed.z*43.));
ground+=toss.xyz;
ground.y+=heightAt(ground.xz)*2.2;
stirred=toss.w*down;
}
if(mend>0.){
float t=mend*mend*(3.-2.*mend),u=1.-t,a=aSeed.y*6.2832+t*5.;
vec3 neck=c+vec3(cos(a)*.24,-.52*c.y,sin(a)*.24);
vec3 under=c+vec3(rd.x*.8,-.62*max(tall,1.),rd.z*.8);
if(lone>0.)under=c+vec3(l.x*3.4,l.y-.35,l.z*3.4);
vec3 way=ground*(u*u*u)+neck*(3.*u*u*t)+under*(3.*u*t*t)+(c+l)*(t*t*t);
p=mix(way,p,max(stands,away));
down=u*u*u;
}else if(home>0.){
float t=home*home*(3.-2.*home),u=1.-t;
vec3 up=vec3(mix(first.x,now.x,.35),now.y*.7,mix(first.z,now.z,.35))+rd*.5;
vec3 rim=now+vec3(0.,tall*1.5,0.)+rd*vec3(.45,.2,.45);
vec3 way=ground*(u*u*u)+up*(3.*u*u*t)+rim*(3.*u*t*t)+(now+l)*(t*t*t);
p=mix(way,p,max(stands,away));
down=u*u*u;
}else if(wreck||lone>0.||uRise[k]>=1.){
p=mix(p,ground,down*(1.-stands));
}else{
float r=uRise[k];
float together=smoothstep(0.,.36,r-aSeed.x*.1);
float under=sunk(k,c.y,tall);
vec3 home=c+l;
home.y=max(home.y-under,.02+aSeed.y*.05);
wet=smoothstep(.5,0.,home.y)*together;
float run=(r-.42-aSeed.y*.34)/.2;
if(aSeed.w>.89&&run>0.){
float fall=min(run,1.);
home.y=mix(max(c.y-tall*.5-under,.02),.02,fall*fall);
shed*=1.-smoothstep(.85,1.,run)+smoothstep(1.2,1.7,run);
if(run>1.2)home=c+l-vec3(0.,under,0.);
}
p=mix(p,mix(ground,home,together),(1.-stands)*(1.-away));
down=1.-together;
}
if(mend>0.&&lone>0.&&whole0>0.){
float rest=clamp(whole0*1.5-aSeed.x*.5,0.,1.);
p=mix(p,ground,rest*rest);
down=max(down,rest*rest);
}
float ghost=0.,late=0.;
if(uCopy[k].z>0.){
float own=fract(aSeed.z*17.)*7.;
if(own<1.){
ghost=clamp(uCopy[k].z*1.6-own*.6,0.,1.);
ghost=ghost*ghost*(3.-2.*ghost)*(1.-away);
vec3 beside=vec3(uCopy[k].xy,${em.toFixed(2)}),at;
float from=(aSeed.x-.5)*2.;
if(abs(from)>(1.-uCopy[k].w)*.94){
late=1.-s.y;
ghost*=late;
float t=fract(aSeed.y+uT*.32);
at=first+beside*t+vec3(0.,tall*(.52+.42*sin(t*3.1416)),0.)+rd*.05;
}else{
float a=from*3.1416+ ${(Math.PI+fr).toFixed(4)};
at=first+beside+vec3(sin(a)*tall*.52,(floor(aSeed.y*3.)-1.)*tall*.46,cos(a)*tall*.52);
}
p=mix(p,at,ghost);
down*=1.-ghost;
}
}
float w=uT*.8;
float fine=wire*shown;
p+=vec3(sin(w+spot.y*4.+aSeed.x*6.),sin(w*1.3+spot.z*4.+aSeed.y*6.),sin(w*.7+spot.x*4.+aSeed.z*6.))*.010*(1.-fine);
float dark=shaded(k,c,p)*(1.-away)*(1.-down)*f;
if(dark>0.)p+=(rd*.36-vec3(0.,.12+.46*aSeed.w*aSeed.w,0.))*dark*dark*(.75+.5*h1(vec2(aSeed.x*51.,floor(uT*18.))));
vec2 push=airAt(p);
p.xy+=push*(.6+.9*aSeed.w)*(1.-down);
float moved=length(push);
vec4 mv=viewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*mv;
float bead=uSize*(.6+aSeed.z*.9)*(1.-.35*idle)*(1.-.28*fine)*(1.-.72*uOpen[k])*(1.-.3*ghost)*(1.-.38*sear)*shed;
float disc=spread(-mv.z),grown=1.+disc/max(bead,.004);
float left=clamp((1.1/(grown*sqrt(grown))-fract(aSeed.x*37.+aSeed.y*11.))*10.,0.,1.);
float soft=min(disc/.05,1.);
gl_PointSize=max(1.2,(bead+disc)*left*uPx/-mv.z);
if(left<.02||faint<.03)gl_Position=vec4(2.,2.,2.,1.);
if(away>.97&&fract(aSeed.z*57.)>mix(.08,.8,smoothstep(0.,.3,stands)))gl_Position=vec4(2.,2.,2.,1.);
vec3 n=normalize(l*l*l*sign(l)*sign(l)+1e-4);
n=normalize(mix(n,skinward,stands)+1e-4);
n=normalize(mix(n,side,cable)+1e-4);
float key=max(n.y,0.)*1.05+pow(max(dot(n,vec3(-.62,.40,.67)),0.),2.)*.60;
float lamps=max(dot(n,vec3(.62,-.62,.48)),0.);
vec3 seen=normalize(cameraPosition-p);
float rim=pow(1.-abs(dot(n,seen)),4.)*(.12+.88*max(dot(n,vec3(-.35,.75,-.55)),0.));
float hurt=wreck?s.y:s.y*(1.-aside.w);
vec3 skin=mix(mix(vec3(.62,.74,.95),working(s.x),1.-idle),vec3(1.,.55,.16),s.z);
skin=mix(skin,vec3(1.,.13,.05),smoothstep(.1,.7,hurt));
vec3 col=skin*(.045+key*.85+s.x*.10)+vec3(1.,.62,.30)*lamps*.30*(1.-s.y);
col+=mix(vec3(.55,.74,1.),skin,s.y)*rim*.95;
col*=mix(mix(1.5,.62,smoothstep(0.,.7,depth)),.45,idle);
float twinkle=.5+.5*step(.9,h1(vec2(aSeed.x*91.,floor(uT*3.+aSeed.y*9.))));
float spark=smoothstep(.955-s.x*.05,1.,aSeed.w)*twinkle;
col+=mix(skin,vec3(1.,.96,.88),.6)*(spark*5.+mid*1.1+(1.-f)*.15);
if(uStill>.01){
vec3 facet=normalize(fract(aSeed.yzx*17.)-.5);
float glint=pow(max(dot(facet,normalize(seen+vec3(-.35,.75,-.55))),0.),90.);
col+=mix(skin,vec3(1.,.96,.90),.7)*glint*12.*uStill*uStill*(1.-.6*idle);
}
if(sear>0.){
vec3 heat=mix(vec3(1.,.17,.025),vec3(1.,.46,.14),clamp(sear*1.2-.5+aSeed.w*.5,0.,1.));
col=mix(col,heat*(.10+1.1*sear*aSeed.x*aSeed.x*aSeed.x+key*.22),min(1.,sear*1.4));
if(ember0>0.)col=heat*(1.+5.*aSeed.x)*ember0;
}
col=mix(col,vec3(1.15),clamp(moved*1.6,0.,.75));
col*=1.-.62*drop;
col*=1.-.8*cable*breaker.y*behind;
col=mix(col,vec3(1.,.30,.06)*(.3+aSeed.x),.85*cable*contact*breaker.y);
if(ring>=0.){
float run=uPause[k].y-ring;
float light=run<0.?.35:run<1.?.6+3.4*(1.-run):.9;
col=mix(col,vec3(.62,.82,1.)*light*(.4+.8*aSeed.x),.9*cable*uPause[k].x);
}
col=mix(col,vec3(.16,.46,1.)*(.5+1.6*aSeed.x),.85*cable*breaker.w*(1.-behind)*(1.-jump));
col=mix(col,vec3(1.6,2.2,3.2),cable*jump);
col=mix(col,mix(vec3(.80,.88,1.),vec3(.30,.42,1.),aSeed.x)*(.35+1.5*aSeed.z*aSeed.z),hair*.9);
col+=vec3(.60,.80,1.)*sin(mend*3.1416)*(.6+2.4*aSeed.w*aSeed.w);
if(adrift>0.){
vec3 heat=mix(vec3(1.,.10,.02),vec3(1.,.50,.16),clamp(inward*1.5-.35+core*.25,0.,1.));
float glow=.10+1.5*core*core*core*fract(aSeed.x*17.)+1.1*smoothstep(.72,1.,inward);
col=mix(col,heat*glow*(.8+.4*twinkle),adrift*.9);
}
col+=vec3(1.,.36,.08)*stirred*(.2+5.*aSeed.y*aSeed.y*aSeed.y);
col+=mix(vec3(.42,.68,1.),vec3(1.),min(beat,1.)*aSeed.w)*beat*(.18+1.7*aSeed.w*aSeed.w)*(1.-away);
col=mix(col,mix(vec3(1.,.52,.13),vec3(1.,.16,.03),jam.y)*(.5+2.6*aSeed.x*aSeed.x),min(jam.x*1.6,1.));
col+=vec3(.62,.82,1.)*wet*(.25+.9*aSeed.z);
col*=1.-.45*away*(1.-stands);
col*=1.-.55*uOpen[k];
col+=vec3(.72,.85,1.)*uFlash*(key*.7+rim*1.8+3.*aSeed.w*smoothstep(1.2,.2,distance(c,uStrike.xyz)));
if(uBlaze.w>.004){
vec3 hot=uBlaze.xyz-p;
float far=dot(hot,hot);
col+=uBlazeTint*uBlaze.w*(max(dot(n,hot/sqrt(far)),0.)*2.4+rim)/(1.+far*.8);
}
if(uTorch.w>.004){
vec3 hot=normalize(uTorchAt-p);
col+=TORCH*cone(-hot)*(skin*.5+.5)*(max(dot(n,hot),0.)*1.5+rim);
}
if(uGuest.y>.004&&k==int(uGuest.x/9.))
col*=mix(1.,.3,uGuest.y*step(.5,abs(float(k)*9.+instanceOf(aSeed.y,floor(s.w+1e-3))-uGuest.x)));
col*=mix(.14,1.,max(uLit[k],max(s.y,s.z)));
col*=1.-.88*dark;
if(lost){
vec3 clean=vec3(.70,.86,1.)*(.5+1.6*aSeed.w);
col=mix(col,clean*(1.+2.4*sin(home*3.1416)),smoothstep(.2,.8,aside.z)*(1.-smoothstep(.8,1.,home)));
}
if(ghost>0.){
vec3 line=mix(vec3(.55,.76,1.)*(.35+.5*aSeed.w),vec3(1.,.74,.40)*(.5+1.4*uCopy[k].w),late);
col=mix(col,line*(late>0.||abs(aSeed.x-.5)*2.<=(1.-uCopy[k].w)*.94?1.:0.),ghost);
}
if(shown>0.){
float scan=exp(-pow((p.y-2.6-2.7*sin(uT*.55))*11.,2.));
vec3 lit=vec3(.62,.76,1.)*(.03+key*.42+rim*2.2)+vec3(1.,.62,.30)*lamps*.34;
lit=mix(lit,vec3(.62,.80,1.)*(.25+.8*aSeed.z),wire);
lit=mix(lit,vec3(1.,.58,.24)*(.35+key*.5+aSeed.z*.7),ember);
lit+=mix(vec3(.62,.78,1.),vec3(1.),.4)*(scan*1.1+spark*1.6+flight*.2);
lit*=mix(.12,1.,uParts[int(part+.5)])*faint;
col=mix(col,lit,shown);
}
if(built>0.){
vec3 lit=vec3(.62,.76,1.)*(.05+key*.30+rim*1.6)+vec3(1.,.66,.34)*(warm+lamps*.22);
lit+=mix(vec3(.62,.78,1.),vec3(1.,.8,.55),min(warm,1.))*spark*1.4;
col=mix(col,lit,built);
}
col/=mix(1.,sqrt(grown),smoothstep(.8,3.,max(col.r,max(col.g,col.b))));
vC=vec4(col*smoothstep(.02,.5,rise)*mix(1.,.55,down),1.-soft);
}
`,pm=`
${il}
${xu}
${vp}
${bp}
${lu}
${bu}
uniform vec4 uN[8];
uniform vec4 uGone[8];
uniform float uTall[8];
uniform vec2 uWho[10];
uniform vec3 uEnds[10];
attribute float aLink;
uniform vec3 uA[10],uB[10];
uniform vec3 uF[10];
uniform float uT,uMix,uPx,uForm,uAway;
varying vec4 vC;
float above(float node,float lot){
int i=int(node+.5);
return berth(lot,uN[i].w,uGone[i].x,uGone[i].w)*uTall[i]*(1.-uN[i].y);
}
void main(){
int k=int(aLink+.5);
vec3 a=uA[k],b=uB[k];
bool rail=position.x<.42;
float stale=step(1.5,uF[k].y),old=clamp(uF[k].y-2.,0.,1.);
float rounds=rail?position.y:position.y+uT*mix(.42,.24,min(uF[k].y,1.))*(.8+.4*position.z),t=fract(rounds);
vec3 p=mix(a,b,t);
float arc=sin(t*3.1416);
p.y+=arc*mix(.22,.5,stale);
p.z+=arc*mix(.5,.9,stale);
float lands=0.,split=0.;
if(uWho[k].x>=0.){
float lot=fract(floor(rounds)*.618034+position.x*37.7);
int into=int(uWho[k].y+.5);
float away=enters(1.-t),comes=enters(t);
p.y+=away*above(uWho[k].x,lot)+comes*above(uWho[k].y,lot);
split=away*(1.-1./uN[int(uWho[k].x+.5)].w)+comes*(1.-1./uN[into].w);
float near=length(p.xz-b.xz)/max(uTall[into]*.62,.01);
lands=rail?0.:smoothstep(.24,0.,abs(near-1.))*step(.5,t)*clamp(uN[into].w-1.,0.,1.);
}
float beat=uBeat.y>0.?along(uEnds[k],a,b,t):0.;
p+=vec3(position.z-.5,fract(position.z*7.3)-.5,fract(position.z*13.7)-.5)*((rail?.012:.075*(1.-.75*split))+.16*beat);
p.xy+=airAt(p)*.8;
vec4 mv=viewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*mv;
float own=(rail?.014:.034)+.02*min(beat,1.)+.05*lands,disc=spread(-mv.z)*.7,thin=own/(own+disc);
gl_PointSize=max(1.2,(own+disc)*uPx/-mv.z);
float vis=rail?mix(.13,.5,stale):step((position.x-.42)/.58,clamp(uF[k].x*.22,0.,1.))*1.15;
vis*=1.+.9*split+1.5*lands;
vis+=2.2*beat;
vis*=smoothstep(0.,.08,t)*smoothstep(1.,.92,t)*step(.01,length(a-b))*mix(thin,thin*thin,.6);
vec3 tint=mix(vec3(.75,.9,1.),vec3(.95,.98,1.),position.z);
tint=mix(tint,mix(vec3(.30,.66,1.),vec3(.05,.24,1.),old)*mix(1.6,2.2,old),stale);
vC=vec4(tint,vis*smoothstep(.6,1.,uMix)*smoothstep(.7,1.,uForm)*smoothstep(.25,0.,uAway)*mix(.12,1.,uF[k].z)*smoothstep(0.,.05,uF[k].z));
}
`,mm=(e,t,n)=>Float32Array.from({length:t*n},e);function hm(e,t,n,i=!1){let a=new b;for(let[t,n]of Object.entries(e))a.setAttribute(t,n);let o=new x({...i?{alphaToCoverage:!0}:G,uniforms:n,vertexShader:t,fragmentShader:i?hn:dt}),s=new r(a,o);return s.frustumCulled=!1,s}var gm=e=>new F(e,4,!0),_m=class{uniforms;group=new Tt;dust;shells;outline;random=i(7);seeds;bodies=new Map;dots;to;knobs=[];starts=M(10,()=>new K);ends=M(10,()=>new K);who=M(10,()=>new H(-1,-1));def;homes=[];berths=[];constructor(e,t,n,r,i){this.uniforms=e;let{random:a}=this,o=n.particles;this.seeds=new Uint16Array(o*4);for(let e=0;e<o*4;e++)this.seeds[e]=a()*65535;this.to=gm(new Int16Array(o*4));let s={...e,tAir:{value:t.texture}},c=hm({position:this.to,aFrom:this.to,aRest0:this.to,aFacing0:this.to,aRest1:this.to,aFacing1:this.to,aSeed:new F(this.seeds,4,!0)},fm,{...s,uSize:{value:r},tWater:i},!0);this.dots=c.geometry;let l=hm({position:new F(mm(a,n.packets,3),3),aLink:new F(Float32Array.from({length:n.packets},(e,t)=>t%10),1)},pm,{...s,uA:{value:this.starts},uB:{value:this.ends},uWho:{value:this.who}});this.dust=rd(e,t,n.dust),this.shells=new ff(e),this.outline=new gd(e),l.renderOrder=this.dust.renderOrder=2,this.group.add(c,this.shells.mesh,this.outline.mesh,l,this.dust)}place(e,{info:t,rest:n,facing:r}){this.fill(`aRest${e}`,n,gm),this.fill(`aFacing${e}`,r,e=>new F(e,4)),this.knobs[e]=t.knob,this.uniforms.uKnob.value.setComponent(e,ii(t.knob)),this.uniforms.uMotion.value.setComponent(e,C.indexOf(t.motion)),this.uniforms.uEmber.value.setComponent(e,t.warm?t.parts.indexOf(t.warm):-1)}fill(e,t,n){let r=this.dots.getAttribute(e);r===this.to?this.dots.setAttribute(e,n(t)):(r.array=t,r.needsUpdate=!0)}turn(e,t){let{value:n}=this.uniforms.uKnob;e*=1+this.uniforms.uGait.value[15],n.set(ri(n.x,this.knobs[0],t,e),ri(n.y,this.knobs[1],t,e))}leave(){let e=this.to.array,t=this.dots.getAttribute(`aFrom`).array,n=t===e?e.slice():t;n.set(e);let r=this.def.nodes.length,{uN:i,uC:a,uTall:o}=this.uniforms,s=i.value.map(({w:e},t)=>{let n=Math.round(e);return{whole:n,layers:Array.from({length:n},(e,t)=>su(t,n)),y:a.value[t].y,tall:o.value[t]}});for(let t=0;t<e.length/4;t++){let{whole:i,layers:a,y:o,tall:c}=s[t%r];if(i<2)continue;let[l,u]=a[cu(this.seeds[t*4+1]/65535,i)];n[t*4+1]=ar(o+l*c+(ye(e[t*4+1])-o)*u)}this.fill(`aFrom`,n,gm)}get flow(){return this.uniforms.uF.value}get empty(){return!this.def}prepare(e,t){let n=this.bodies.get(e.slug);if(n?.layout===t)return n;n?.glass.dispose();let r=this.seeds.length/4,i=new Int16Array(r*4);d(e,t,this.random,i);let a={layout:t,to:i,glass:pf(e,t)};return this.bodies.set(e.slug,a),a}stand(e){let t=this.uniforms.uAside.value[e],n=this.homes[e],r=this.berths[e],i=r.x*t.w,a=r.y*t.w;if(i===t.x&&a===t.y)return;t.x=i,t.y=a;let o=this.uniforms.uC.value[e];o.set(n.x+i,n.y+a,n.z+em*t.w);let{id:s}=this.def.nodes[e];this.def.links.forEach(({from:e,to:t},n)=>{e===s&&this.starts[n].copy(o),t===s&&this.ends[n].copy(o)})}detour(e,t,n){return this.starts[9].copy(e),this.ends[9].copy(t),this.flow[9].y=2+n,this.flow[9]}set keeping(e){this.outline.mesh.visible=e}show(e,t,n){if(e.nodes.length>8||e.links.length>=10)throw Error(`${e.slug} is too big for the hall`);let{to:r,glass:i}=this.prepare(e,t);n&&this.leave(),this.to.array=r,this.to.needsUpdate=!0,this.shells.mesh.geometry=this.outline.mesh.geometry=i;let a=new Map(e.nodes.map(e=>[e.id,he(e,t)]));this.def=e,this.homes=[...a.values()],this.berths=e.nodes.map(n=>dm(e,n.id,t)),this.uniforms.uCount.value=e.nodes.length,e.nodes.forEach((n,r)=>{this.uniforms.uC.value[r].copy(a.get(n.id)),this.uniforms.uN.value[r].set(0,0,0,n.min),this.uniforms.uRise.value[r]=1,this.uniforms.uKept.value[r].set(0,0,n.min),this.uniforms.uAside.value[r].set(0,0,0,0),this.uniforms.uCopy.value[r].set(this.berths[r].x,this.berths[r].y,0,0),this.uniforms.uTall.value[r]=nr[n.kind]*cr(t),this.uniforms.uCable.value[r]=0,this.uniforms.uBreak.value[r].set(0,0,0,0),this.uniforms.uPause.value[r].set(0,-1),n.kind===`queue`&&(this.uniforms.uBefore.value[r].copy(a.get(e.links.find(e=>e.to===n.id).from)),this.uniforms.uAfter.value[r].copy(a.get(e.links.find(e=>e.from===n.id).to)))});for(let t=0;t<10;t++){let n=e.links[t];this.starts[t].copy(n?a.get(n.from):this.ends[t].set(0,0,0)),n&&this.ends[t].copy(a.get(n.to));let r=t=>e.nodes.findIndex(e=>e.id===t);this.who[t].set(r(n?.from),r(n?.to)),this.flow[t].set(0,+!!n?.async,this.flow[t].z)}}},vm=14,ym=.62,bm=.5,xm=.9,Sm=4,Cm=30,wm=1.6,Tm=2.1,Em=new Set([`service`,`store`,`queue`]),[eh,th]=[Math.cos(fr),Math.sin(fr)],nh=(e,t,n)=>{let r=Y.clamp((e-t)/(n-t),0,1);return r*r*(3-2*r)},rh=(e,t,r)=>nh(e,n*.8,.85)*Math.min(1,bm*nh(t,ym,1)+.5*nh(r,0,.55)),ih=`
${sn}
${f}
uniform vec4 uBody[3],uHalf[3],uHand;
uniform float uPx,uHeld;
varying float vAcross,vLight;
vec3 r3(vec2 key){return vec3(h1(key),h1(key+3.7),h1(key+8.1))*2.-1.;}
vec3 skin(vec3 q,vec4 body){
float out_=body.w>.5?max(length(q.xz),abs(q.y)):max(abs(q.x),max(abs(q.y),abs(q.z)));
return q/max(out_,1e-3)*body.xyz;
}
vec3 bent(float t,vec2 key){
vec2 a=jag(t*5.,key.x+key.y*1.3),b=jag(t*11.,key.x+key.y*2.1+4.);
return vec3(a.x+b.x*.5,a.y+b.y*.5,b.x*.7-a.y*.6);
}
vec3 way(float t,float kind,vec2 key,vec4 body,vec3 hand){
float bow=sin(t*3.1416);
if(kind>1.5){
vec3 from=skin(hand/body.xyz+r3(key)*.8,body),to=hand+r3(key+5.)*.05;
return mix(from,to,t)+bent(t,key)*.55*bow*min(1.,length(to-from));
}
if(kind>.5){
vec3 r=r3(key);
return skin(vec3(r.x*.92,1.,r.z*.92),body)+vec3(r.z*.5,1.1,r.x*.5)*t*(.25+.85*h1(key+2.))+bent(t,key)*.30*t;
}
vec3 r=r3(key),q=mix(r,r+r3(key+5.)*.9,t);
return skin(q,body)*1.03+normalize(q)*(.02+.11*h1(key+2.)*bow)+bent(t,key)*.13*bow;
}
void main(){
float t=position.x,arc=mod(position.z,11.);
int k=int(position.z/11.);
vec4 body=uBody[k];
bool handed=uHand.w>.02&&abs(float(k)-uHeld)<.5&&arc<4.;
float kind=handed?2.:step(7.-.5,arc);
float clock=uT*mix(3.2,6.5,h1(vec2(arc,float(k)+.5)))+arc*.37,n=floor(clock),life=clock-n;
vec2 key=vec2(n*.173,arc+float(k)*13.);
float on=handed?step(h1(key+.7),.9)*(.4+.9*uHand.w):step(h1(key+.7),body.w*.85)*(.35+.65*body.w);
key.x+=floor(life*3.)*.031;
vec3 hand=facing(uHand.xyz-body.xyz);
vec3 p=way(t,kind,key,uHalf[k],hand),ahead=back(way(t+.02,kind,key,uHalf[k],hand)-p);
p=body.xyz+back(p);
vec3 eye=cameraPosition-p;
float pixel=length(eye)/uPx,thin=kind>1.5?1.2-.45*t:kind>.5?1.-t:.85*sin(min(t,1.-t)*3.1416)+.15;
p+=normalize(cross(ahead,eye)+1e-5)*position.y*max(.042*thin,pixel*1.7);
vAcross=position.y;
vLight=on*thin*smoothstep(1.,.35,life)*smoothstep(0.,.04,life);
gl_Position=on>0.&&p.y>.02?projectionMatrix*viewMatrix*vec4(p,1.):vec4(2.,2.,2.,1.);
}
`,ah=`
varying float vAcross,vLight;
void main(){
float r=abs(vAcross),core=smoothstep(.45,.1,r)*2.6+pow(1.-r,2.)*.55;
gl_FragColor=vec4(mix(vec3(.34,.44,1.),vec3(.80,.87,1.),smoothstep(.6,.1,r))*core*vLight,core*vLight);
}
`,oh=`
vec3 facing(vec3 v){return vec3(v.x*${eh.toFixed(4)} -v.z*${th.toFixed(4)},v.y,v.x*${th.toFixed(4)} +v.z*${eh.toFixed(4)});}
vec3 back(vec3 v){return vec3(v.x*${eh.toFixed(4)} +v.z*${th.toFixed(4)},v.y,v.z*${eh.toFixed(4)} -v.x*${th.toFixed(4)});}
`,sh=class{uniforms;mesh;fire=mf();slots=M(3,()=>-1);bodies=M(3,()=>new q);halves=M(3,()=>new q(1,1,1,0));hand=new q;held={value:0};plane=new ae;middle=new K;spot=new K;constructor(e){this.uniforms=e;let n=[],r=[];for(let e=0;e<33;e++)for(let t=0;t<=vm;t++){let i=n.length/3;n.push(t/vm,-1,e,t/vm,1,e),t<vm&&r.push(i,i+1,i+2,i+1,i+3,i+2)}let i=new b;i.setAttribute(`position`,new t(n,3)),i.setIndex(r),this.mesh=new X(i,new x({...G,uniforms:{...e,uBody:{value:this.bodies},uHalf:{value:this.halves},uHand:{value:this.hand},uHeld:this.held},vertexShader:oh+ih,fragmentShader:ah,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1,this.fire.tint.set(.46,.6,1)}clear(){this.slots.fill(-1),this.uniforms.uCharge.value.fill(0),this.fire.power=0,this.mesh.visible=!1}step(e,{def:t},n,r,i){let{uCharge:a,uN:o,uRain:s,uForm:c,uAway:l,uRise:u,uCable:d}=this.uniforms,f=a.value,p=c.value*(1-l.value),m=!1;t.nodes.forEach((t,n)=>{let{x:i,y:a,z:c}=o.value[n],l=Em.has(t.kind)&&r>wm&&u.value[n]===1?rh(s.value,i,c)*p*Math.max(0,1-4*a)*(1-d.value[n]):0,h=r<=wm?Cm:l>f[n]?xm:Sm;f[n]+=(l-f[n])*(1-Math.exp(-e*h)),l===0&&f[n]<.004&&(f[n]=0),m||=f[n]>0}),this.mesh.visible=m,this.fire.power=0,this.hand.w=0,m&&this.arrange(t.nodes,n,i)}arrange(e,t,n){let{slots:r,bodies:i,halves:a,hand:o,middle:s,fire:c}=this,{uCharge:l,uC:u,uN:d}=this.uniforms,f=l.value;r.forEach((e,t)=>{(e<0||!f[e])&&(r[t]=-1)});for(let e=r.indexOf(-1);e>=0;e=r.indexOf(-1)){let t=-1;if(f.forEach((e,n)=>{e>(f[t]??0)&&!r.includes(n)&&(t=n)}),t<0)break;r[e]=t}let p=cr(t);r.forEach((t,r)=>{let l=i[r];if(l.w=0,t<0)return;let{kind:m}=e[t],[h,g,_]=hf[m],v=au(d.value[t].w),{x:y,y:b,z:x}=u.value[t];s.set(y,b+g*p*(v-1),x),l.set(s.x,s.y,s.z,f[t]);let S=a[r];if(S.set(h*p,g*p*v,_*p,Number(m===`store`)),l.w*l.w*.4>c.power&&(c.power=l.w*l.w*.4,c.at.copy(s)),!n)return;let C=S.x*1.15;if(this.plane.setFromNormalAndCoplanarPoint(n.direction,s),this.plane.constant+=C,!n.intersectPlane(this.plane,this.spot))return;let w=Math.sqrt(this.spot.distanceToSquared(s)-C*C)-S.x,T=Math.sqrt(l.w)*(1-nh(w,Tm*.55,Tm));T<=o.w||(o.set(this.spot.x,this.spot.y,this.spot.z,T),this.held.value=r)})}},ch=12,lh=`
varying vec4 vC;
varying float vAcross;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
float band(vec3 p,vec3 ahead,float thin,float px,out float away){
away=max(-(viewMatrix*vec4(p,1.)).z,.1);
float wide=max(thin,away/px*1.1);
p+=normalize(cross(ahead,cameraPosition-p)+1e-5)*position.y*wide;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
vAcross=position.y;
return thin/wide;
}
`,uh=`
varying vec4 vC;
varying float vAcross;
void main(){
float a=1.-vAcross*vAcross;
gl_FragColor=vC*a*a;
}
`;function dh(e,n,r,i){let a=new Cn,o=[],s=[];for(let e=0;e<=ch;e++){o.push(e/ch,-1,0,e/ch,1,0);let t=e*2;e<ch&&s.push(t,t+1,t+2,t+1,t+3,t+2)}a.setAttribute(`position`,new t(o,3)),a.setIndex(s),a.setAttribute(`aOwn`,n),a.instanceCount=e;let c=new X(a,new x({...G,uniforms:i,vertexShader:r,fragmentShader:uh,side:2}));return c.frustumCulled=!1,c.renderOrder=2,c.visible=!1,c}var fh=`
${lh}
attribute vec2 aOwn;
uniform float uT,uPx,uMuch;
uniform vec3 uGate;
vec3 from,bend,to;
vec3 way(float t){
t=clamp(t,0.,1.);
float e=mix(t,t*t*t,.66);
vec3 p=mix(mix(from,bend,e),mix(bend,to,e),e);
return vec3(p.x,max(p.y,.06),p.z);
}
void main(){
float i=aOwn.x,rounds=uT*(.19+.13*h(i+.31))+aOwn.y,n=i+57.*floor(rounds),t=fract(rounds);
float turn=6.2832*h(n+1.7),far=8.+3.*h(n+2.9);
from=vec3(sin(turn)*far,.5+7.5*h(n+4.3)*h(n+4.3),cos(turn)*far);
to=uGate+(vec3(h(n+5.1),h(n+6.7),.5)-.5)*vec3(.55,.8,0.);
vec3 across=normalize(vec3(to.z-from.z,.001,from.x-to.x));
bend=mix(from,to,.6)+across*(h(n+7.9)-.5)*6.+vec3(0.,2.2*h(n+8.3)-.5,0.);
float tail=position.x,at=t-tail*.11;
vec3 p=way(at),ahead=way(at+.01)-way(at-.01);
float away,on=band(p,ahead,.021*(1.-.75*tail),uPx,away);
on*=step(h(i+9.7),uMuch)*smoothstep(0.,.14,at)*smoothstep(1.,.985,t);
on*=smoothstep(1.4,3.4,away);
float head=pow(1.-tail,2.5);
vC=vec4(mix(vec3(.42,.68,1.),vec3(1.,.94,.84),head*(.4+.6*h(i+3.3))),1.)*on*head*(.8+2.7*t*t);
}
`,ph=class{mesh;much={value:0};gate=new K;constructor(e,t){let n=i(67),r=Float32Array.from({length:t*2},(e,t)=>t%2?n():t/2);this.mesh=dh(t,new mn(r,2),fh,{uPx:e.uPx,uT:e.uT,uMuch:this.much,uGate:{value:this.gate}})}step(e,t){let{much:n}=this;return t&&this.gate.copy(t),n.value+=(Number(!!t)-n.value)*(1-Math.exp(-e*(t?.7:3))),!t&&n.value<.01&&(n.value=0),this.mesh.visible=n.value>0,n.value}},mh=`
vec3 timber(vec2 q,float wide,float seed,out float seam){
float b=floor(q.x/wide),own=h1(vec2(b,seed)),w=fwidth(q.x)/wide;
vec2 g=vec2(q.x*.8+own*7.3,q.y*.05+own*3.1);
float rings=texture2D(tConcrete,g).g-.5,fine=texture2D(tConcrete,g*vec2(5.1,3.7)).g-.5;
float off=min(fract(q.x/wide),1.-fract(q.x/wide)),gap=.004/wide;
seam=smoothstep(gap+w,gap,off)*clamp(gap*2.2/(w+.001),.12,1.);
float tone=clamp(.42+rings*1.7+fine*1.1+(own-.5)*.55,0.,1.);
return mix(vec3(.158,.096,.054),vec3(.415,.288,.178),tone)*(1.-.8*seam);
}
`,hh=`
${J}
${wt}
${pr}
${rp}
${v}
${mh}
uniform float uBoards;
uniform vec4 uBurnt;
uniform sampler2D tReflection;
uniform vec2 uRes;
uniform vec3 uOther;
void main(){
float d=reached(vP);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,vec3(0.,1.,0.),inside);return;}
vec3 up=vec3(0.,1.,0.),v=normalize(cameraPosition-vP);
vec2 p=vP.xz;
float r=length(p),water=step(r,${(ue+.05).toFixed(2)});
vec3 concrete=texture2D(tConcrete,p*.21).rgb-.5;
float tone=concrete.g;
vec2 relief=concrete.rb;
float wet=1.;
if(water<.5)wet=smoothstep(.40,.56,fbm(p*.38+3.)+.16*fbm(p*2.6)+tone*.25);
vec3 boards=vec3(0.);
if(uBoards>.5&&r>5.7){
float seam,plank=floor(p.x/.26),joint=p.y/3.1+h1(vec2(plank,6.))*5.;
boards=timber(p,.26,floor(joint),seam);
float end=min(fract(joint),1.-fract(joint))*3.1,w=fwidth(p.y);
boards*=(1.-.75*smoothstep(.004+w,.003,end)*smoothstep(.05,.01,w))*.82;
wet=clamp(.34+(boards.r-.2)*.9-seam*.3,0.,1.);
relief*=.3;
}
wet=mix(wet,1.,uOther.y);
float rough=mix(.60,.06-.05*uOther.y,wet),window=uOther.x*max(water,uOther.y);
vec2 n=relief*.030*(1.-wet);
n+=(vec2(ns(p*2.+uT*.25),ns(p*2.-uT*.2))-.5)*mix(.0025,.006,water);
vec2 slope=water>0.?slopeAt(p):vec2(0.);
if(uWhirl>0.&&water>0.)slope+=whirlSlope(p);
slope*=1.-.6*uOther.y;
n+=slope*mix(.14,.42,clamp(v.y,0.,1.));
vec3 seen=textureLod(tReflection,gl_FragCoord.xy/uRes+n,rough*7.).rgb;
seen*=1.-uBurnt.y;
seen=mix(seen,(seen+dot(seen,vec3(.35))*.5)*vec3(1.35,.52,.40),window*uOther.z*.75);
vec3 leaning=normalize(vec3(-slope.x,1.,-slope.y));
float facing=dot(leaning,v);
float fresnel=.04+.96*pow(1.-clamp(facing,0.,1.),5.);
float k=mix(.16,1.,wet)*(.10+.90*fresnel);
k=mix(k,max(k,.34+.5*uOther.y),window);
vec3 bumped=normalize(vec3(relief.x*1.4*(1.-wet),1.,relief.y*1.4*(1.-wet)));
vec3 albedo=vec3(.155,.15,.145)*clamp(1.+tone*2.4,.2,1.8)*(1.-wet*.62)*(1.-water*.75);
if(uBoards>.5&&r>5.7)albedo=boards;
vec3 lit=water>.5?lightFrom(bakedAt(vL),vP)+struck(vP,up):relit(bakedAt(vL),up,bumped);
vec3 c=albedo*(lit+blaze(vP,bumped)+torch(vP,bumped))+seen*k;
if(water>.5&&uDeep>0.&&window<.99&&uWhirl<.99){
float clear=(1.-fresnel)*(1.-window)*(1.-uWhirl);
c+=shaftBelow(p,refract(-v,normalize(leaning+vec3(n.x,0.,n.y)*1.5),.75))*clear;
}
float upward=max(reflect(-v,leaning).y-v.y,0.);
c+=(uCool*.17+uGlow*uHolo*.38)*min(upward,.5)*water;
if(uBlaze.w>.004&&wet>.1&&window<.99){
vec3 to=normalize(uBlaze.xyz-vP);
vec3 crest=normalize(vec3(-slope.x*1.6-n.x*5.,1.,-slope.y*1.6-n.y*5.));
c+=uBlazeTint*uBlaze.w*wet*(1.-window)*pow(max(dot(reflect(-v,crest),to),0.),90.)*1.6;
}
if(uTorch.w>.004&&wet>.1){
vec3 to=uTorchAt-vP;
float far=length(to);
vec3 crest=normalize(vec3(-slope.x*1.8-n.x*9.,1.,-slope.y*1.8-n.y*9.));
c+=TORCH*cone(-to/far)*wet*pow(max(dot(reflect(-v,crest),to/far),0.),24.)*1.2;
}
c+=band(d)*vec3(.18,.30,.60);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,gh=15.2,_h=.07;function vh(e,t){let n=-1;for(let r=0;r<24;r++){let i=r/24*Math.PI*2,a=gh/Math.cos(Math.PI/24);t.set(Math.sin(i)*a,0,Math.cos(i)*a).applyMatrix4(e.matrixWorldInverse),t.z>-e.near||(n=Math.max(n,t.applyMatrix4(e.projectionMatrix).y))}return Math.min(1,Math.max(0,n*.5+.5+_h))}var yh=2.1,bh=new st().makeScale(1,-1,1),xh=class{uniforms;mesh;water=new a(i(5));target=new on(4,4,{type:it,generateMipmaps:!0,minFilter:ln});mirror=new p;resolution=new H(1,1);scratch=new K;scale=1;finer=1;material;constructor(e,t){this.uniforms=e,this.mirror.matrixAutoUpdate=!1,this.mirror.matrixWorldAutoUpdate=!1,this.material=new x({uniforms:{...e,...t.textures,tReflection:{value:this.target.texture},uRes:{value:this.resolution},tWater:this.water.surface},side:2,vertexShader:rt(),fragmentShader:hh}),this.mesh=new X(t.parts.floor,this.material)}wear({parts:e,textures:t}){this.mesh.geometry!==e.floor&&(this.mesh.geometry=e.floor,Object.assign(this.material.uniforms,t),this.material.uniformsNeedUpdate=!0)}resize(e,t,n){this.scale=n,this.resolution.set(e,t),this.fit()}set close(e){let t=e?yh:1;t!==this.finer&&(this.finer=t,this.fit())}fit(){let{x:e,y:t}=this.resolution,n=this.scale*this.finer;this.target.setSize(Math.max(2,Math.floor(e*n)),Math.max(2,Math.floor(t*n)))}prime(e,t,n){t!==this.mesh&&(e.setRenderTarget(this.target),e.render(t,n))}reflect(e,t,n,r){let{mirror:i,uniforms:a}=this;i.matrixWorld.multiplyMatrices(bh,n.matrixWorld),i.matrixWorldInverse.multiplyMatrices(n.matrixWorldInverse,bh),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrixInverse.copy(n.projectionMatrixInverse),i.layers.mask=n.layers.mask;let o=a.uPx.value;a.uPx.value=o*this.scale*this.finer;let s=[this.mesh,...r].filter(e=>e.visible);for(let e of s)e.visible=!1;let{target:c}=this;c.scissorTest=!0,c.scissor.set(0,0,c.width,Math.ceil(c.height*vh(n,this.scratch))),e.setRenderTarget(c),e.render(t,i);for(let e of s)e.visible=!0;a.uPx.value=o}},Sh={wide:[.52,.37],tall:[.7,.27],side:[.64,.3]},Ch=1.6,wh=5.2,Th=.17,Eh=.45,eg=e=>1-Math.exp(-e/Ch),tg=`
uniform vec3 uFrom[3],uTo[3];
uniform vec3 uGate[3];
uniform vec2 uPlace;
uniform float uT,uPx;
vec3 arc(vec3 a,vec3 b,float t){return mix(a,b,t)+vec3(0.,.22,.5)*sin(t*3.1416);}
`,ng=`
attribute float aDoor;
${tg}
varying vec2 vP;
varying vec4 vGate;
void main(){
int k=int(aDoor+.5);
vec3 c=arc(uFrom[k],uTo[k],uPlace.x),way=normalize(uTo[k]-uFrom[k]);
vec3 n=normalize(way+normalize(cameraPosition-c)*1.25);
vec3 u=normalize(cross(vec3(0.,1.,0.),n)),v=cross(n,u);
float size=uPlace.y*mix(1.5,1.,uGate[k].x);
vP=position.xy*1.25;
vec4 mv=viewMatrix*vec4(c+(u*vP.x+v*vP.y)*size,1.);
gl_Position=projectionMatrix*mv;
vGate=vec4(uGate[k],-mv.z/uPx/size);
}
`,rg=`
uniform float uT;
varying vec2 vP;
varying vec4 vGate;
float line(float d,float w){return smoothstep(w+vGate.w*1.3,w,abs(d))*min(1.,(w+vGate.w)/(vGate.w*1.3));}
void main(){
float r=length(vP),hole=mix(.1,.9,vGate.y),blade=0.,edge=0.;
float turned=uT*.06+vGate.y*1.1;
for(int i=0;i<8;i++){
float a=turned+float(i)*.7854;
vec2 d=vec2(cos(a),sin(a));
float off=dot(vP,d)-hole*.924,along=dot(vP,vec2(-d.y,d.x));
blade=max(blade,smoothstep(-.02,.02,off)*(.35+.65*smoothstep(.9,0.,off)));
edge=max(edge,line(off,.008)*smoothstep(-hole*.383-.02,-hole*.383,along));
}
float within=smoothstep(1.+vGate.w,1.-vGate.w,r);
float ring=line(r-1.,.022)+.35*line(r-1.12,.006);
float ticks=line(r-1.12,.035)*step(.86,fract(atan(vP.y,vP.x)*5.7296));
vec3 cool=vec3(.55,.78,1.),hot=mix(vec3(1.,.5,.16),vec3(1.,.86,.66),exp(-r*2.6));
float busy=vGate.z*(.8+.2*sin(uT*31.)*sin(uT*13.7));
vec3 tint=mix(cool,hot,clamp(busy*1.5,0.,1.));
float light=ring*(.8+.7*busy)+ticks*.7+within*(edge*(.5+.9*busy)+blade*(.07+.34*busy));
gl_FragColor=vec4(tint*light,min(light,1.))*vGate.x;
}
`,ig=`
${lh}
${tg}
attribute vec2 aOwn;
const float COMES=.32,LIFE=2.9;
vec3 start,speed,a,b;
vec3 way(float t){
if(t<COMES)return arc(a,b,uPlace.x*max(t,0.)/COMES);
t-=COMES;
vec3 p=start+speed*t-vec3(0.,${(wh/2).toFixed(2)}*t*t,0.);
return vec3(p.x,max(p.y,.03),p.z);
}
void main(){
float i=aOwn.x,rounds=uT/LIFE+aOwn.y,n=i+61.*floor(rounds),t=fract(rounds)*LIFE;
int k=int(mod(i,3.));
a=uFrom[k];
b=uTo[k];
vec3 c=arc(a,b,uPlace.x),back=normalize(a-b);
start=c+(vec3(h(n+1.3),h(n+2.9),h(n+4.1))-.5)*.34;
speed=back*mix(.2,2.1,h(n+5.3))+vec3((h(n+6.1)-.5)*1.5,mix(.3,2.9,h(n+7.7)*h(n+7.7)),mix(-.7,1.7,h(n+8.9)));
float tail=position.x,at=t-tail*mix(.09,.16,h(n+3.7));
vec3 p=way(at),ahead=way(at+.012)-way(at-.012);
float falls=max(t-COMES,0.),away;
float lands=(speed.y+sqrt(speed.y*speed.y+ ${(wh*2).toFixed(1)}*(start.y-.03)))/${wh.toFixed(1)};
float on=band(p,ahead,.016*(1.-.7*tail),uPx,away);
on*=step(h(i+9.7),uGate[k].z)*uGate[k].x*smoothstep(0.,.1,at)*smoothstep(lands+.12,lands-.02,falls);
float young=exp(-falls*1.5),head=pow(1.-tail,1.8);
vec3 tint=t<COMES?vec3(.6,.82,1.):mix(vec3(1.,.2,.05),vec3(1.,.8,.5),young);
vC=vec4(tint,1.)*on*head*(t<COMES?.9:1.7+2.8*young);
}
`,ag=class{uniforms;still;iris;sparks;from=M(3,()=>new K);to=M(3,()=>new K);state=M(3,()=>new K(0,1,0));place=new H;random=i(29);sincePatter=0;fire=mf();constructor(e,n,r){this.uniforms=e,this.still=r;let a={uFrom:{value:this.from},uTo:{value:this.to},uGate:{value:this.state},uPlace:{value:this.place},uT:e.uT,uPx:e.uPx},o=i(53),s=Float32Array.from({length:n*2},(e,t)=>t%2?o():t/2);this.sparks=dh(n,new mn(s,2),ig,a);let c=new Cn;c.setAttribute(`position`,new t([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),c.setIndex([0,1,2,1,3,2]);let l=Float32Array.from({length:3},(e,t)=>t);c.setAttribute(`aDoor`,new mn(l,1)),c.instanceCount=3,this.iris=new X(c,new x({...G,uniforms:a,vertexShader:ng,fragmentShader:rg,side:2})),this.iris.frustumCulled=!1,this.iris.renderOrder=2,this.iris.visible=!1}clear(){for(let e of this.state)e.set(0,1,0)}step(e,t,n,r){let{state:i,from:a,to:o,uniforms:s,still:c}=this,{uMix:l,uForm:u,uAway:d,uLit:f,uC:p}=s,{def:m,doors:h,refused:g,share:_}=t,v=l.value>.85&&u.value>.85?Math.max(0,1-d.value*4):0,y=t=>c?1:1-Math.exp(-e*t);this.place.fromArray(Sh[n]);let b=0,x=0,S=0,C=0,{fire:w}=this,T=Sh[n][0];for(w.at.setScalar(0),m.links.forEach((t,n)=>{if(!h[n]||b===3)return;let[r,s]=[t.from,t.to].map(e=>m.nodes.findIndex(t=>t.id===e));a[b].copy(p.value[r]),o[b].copy(p.value[s]);let l=i[b],u=Math.min(1,f.value[r],f.value[s]),d=_===void 0?0:v*u;l.x+=c?d-l.x:Y.clamp(d-l.x,-e/Eh,e/Eh),l.y+=((_??1)-l.y)*y(5),l.z+=(eg(g[n])-l.z)*y(6);let E=l.z*l.x;E>S&&([S,x]=[E,b]),C+=E,w.at.addScaledVector(a[b],E*(1-T)).addScaledVector(o[b],E*T),b++});b<3;b++)i[b].set(0,1,0);if(C>0&&w.at.divideScalar(C),w.power=S,this.iris.visible=i.some(e=>e.x>.01),this.sparks.visible=!c&&S>.01,this.sincePatter+=e,!this.sparks.visible||this.sincePatter<Th||(this.sincePatter=0,this.random()>S*1.5))return;let[E,ee]=[a[x],o[x]],D=(Math.sign(E.x-ee.x)||1)*this.random()*2.6;r((E.x+ee.x)/2+D+this.random()-.5,(E.z+ee.z)/2+this.random()*3.2-.6)}},og=1.5,sg=.6,cg=(e,t)=>e?.name===t?.name&&e?.art===t?.art,lg=class{order;place;swap=0;shown;front=0;wanted;next;constructor(e,t){this.order=e,this.place=t}want(e,t){let n={name:e,art:t};cg(n,this.wanted)||(this.wanted=n,this.next=void 0,cg(n,this.shown)||this.order(e,t))}deliver(e){cg(e,this.wanted)&&!cg(e,this.shown)&&(this.next=e)}step(e,t){let n=this.front;if(this.swap!==n){let r=cg(this.wanted,this.shown)?1:2,i=this.shown?.art?sg:og,a=t?1:e/i*r;this.swap=n?Math.min(1,this.swap+a):Math.max(0,this.swap-a);return}if(!this.next)return;let r=this.shown?1-this.front:this.front;this.place(r,this.next),this.front=r,this.shown=this.next,this.next=void 0,t&&(this.swap=r)}},ug=6e3,dg=()=>new Worker(new URL(`/_astro/worker-Bom8ImZU.js`,``+import.meta.url),{type:`module`}),fg=class{deliver;begin;thread;open=0;rest;constructor(e,t=dg){this.deliver=e,this.begin=t}order(e){clearTimeout(this.rest),this.open++,this.thread||(this.thread=this.begin(),this.thread.onmessage=({data:e})=>{--this.open===0&&(this.rest=setTimeout(()=>this.stop(),ug)),this.deliver(e)}),this.thread.postMessage(e)}stop(){this.thread?.terminate(),this.thread=void 0}},pg=2.1,mg=.5,hg=.35,gg=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},_g={fall:0,climb:0,shift:0,seen:0,drawn:0};function vg({hurt:e},t=!1){if(e<=0)return _g;let n=7-e,r=gg(e/Tr),i=t?0:Math.min(1,Math.max(0,1-(e-Tr)/pg)),a=1-Math.exp(-3*n);return{fall:Math.min(a,r),climb:i,shift:Math.min(gg((n-hg)/mg),r),seen:gg((a-.15)/.45)*(t?r:1-gg((i-.7)/.3)),drawn:Math.min(1,n/(7-Tr-pg*.35))}}var yg=80,bg=7,xg=[.8,6.2],Sg=16,Cg=3.4,wg=2.4,Tg=1,Eg=.7;function e_(e,t){let n=Math.max(0,t)*Eg,r=Math.abs(e)-n;if(r<=0)return e;let i=Math.max(0,t)-n;return Math.sign(e)*(n+(i&&i*(1-Math.exp(-r/i))))}var t_=e=>Math.max(0,e)*1.3,n_=30,r_={back:10.4,height:2.3,wider:5};function i_(e,t,n){let r=Math.min(1,Math.max(0,(Math.abs(180-((t+180)%360+360)%360)-n_)/32)),i=r*r*(3-2*r),a=Math.max(0,e.back-r_.back)*i,o=Math.min(1,Math.max(0,(e.back-7)/2));return{back:e.back-a,fov:e.fov+(a>0?r_.wider*i:0),height:n+Math.max(0,r_.height-n)*i*o}}var a_=(e,t,n)=>Math.min(n,Math.max(t,e)),o_=class{reducedMotion;turn=0;height=0;held=!1;asked={turn:0,height:0};before=0;speed=0;from;constructor(e){this.reducedMotion=e}grab(){this.held=!0,this.speed=0,this.before=this.asked.turn,this.from=void 0}drag(e,t){this.asked.turn-=e*yg,this.asked.height+=t*bg}release(){this.held=!1}forget(){this.asked={turn:0,height:0},this.turn=this.height=this.speed=this.before=0,this.from=void 0}nudge(e){this.from=void 0,this.asked.turn+=e}step(e,t,n=!1,[r,i]=xg){let{asked:a}=this;if(this.from??=t.turn,this.held){let n=(a.turn-this.before)/e;this.speed+=(n-this.speed)*(1-Math.exp(-e*20)),this.before=a.turn,this.from=t.turn}else if(Math.abs(t.turn-this.from)>Tg){let t=this.reducedMotion?0:Math.exp(-e*wg);a.turn*=t,a.height*=t,this.speed=0}else this.reducedMotion||(a.turn+=this.speed*e,this.speed*=Math.exp(-e*Cg));if(n){let e=Math.round(a.turn/360)*360;a.turn-=e,this.before-=e,this.turn-=e}let[o,s]=[33+t.turn,33-t.turn],[c,l]=[t.height-r,i-t.height];n||(a.turn=a_(a.turn,-t_(o),t_(s))),a.height=a_(a.height,-t_(c),t_(l));let u=a.turn<0?o:s,d=a.height<0?c:l,f=this.reducedMotion?1:1-Math.exp(-e*Sg);this.turn+=((n?a.turn:e_(a.turn,u))-this.turn)*f,this.height+=(e_(a.height,d)-this.height)*f}},s_=1e3/60,c_=1e3/30,l_=3e3,u_=9e4,d_=1,f_=600,p_=class{tick=-1/0;drawn=-1/0;until=-1/0;due(e,t,n=!0){let r=e-this.tick;this.tick=e,t&&(this.until=e+f_);let i=e-this.drawn+r<=(n?s_:c_)+d_;return e>this.until&&i?!1:(this.drawn=e,!0)}},m_=class{last=0;notice(e){this.last=e}on(e,t){return e-this.last<(t?u_:l_)}},h_=1.9,g_=`
uniform vec4 uDrops[14];
uniform int uWet;
uniform float uAspect;
vec2 aroundDrops(vec2 uv){
if(uWet<1)return uv;
vec4 d=uDrops[gl_InstanceID];
vec2 low=vec2(-${h_},-${h_}),high=vec2(${h_},${h_}*(1.+d.w));
return(d.xy+mix(low,high,uv)*d.z)/vec2(uAspect,1.);
}
`,__=.032,v_=.019,y_=.7,b_=class{uniforms={uDrops:{value:M(14,()=>new q)},uWet:{value:0},uFine:{value:.2}};drops=[];random=i(59);owed=0;level=0;step(e,t,n,r){let{drops:i,random:a,uniforms:o}=this;if(this.level+=(Number(t>.02)-this.level)*(1-Math.exp(-e/y_)),t<=.02&&this.level<.03){i.length=o.uWet.value=this.owed=this.level=0;return}let s=Math.round(4+10*t);for(this.owed+=t>.02?e*(.7+3*t):0;this.owed>=1;){if(this.owed--,i.length>=s)continue;let e=a()*n,t=.12+a()*.86;Math.hypot((e/n-r.x)/r.z,(t-r.y)/r.w)>1&&this.add(e,t,.009+.021*a()**1.6)}for(let n of i){if(n.age+=e,n.speed===0){n.r+=e*t*.0016*(.5+n.own),n.r>__&&(n.speed=.01);continue}let r=(.09+13*(n.r-v_))*(1+.8*Math.sin(n.y*34+n.own*40));n.speed+=(r-n.speed)*(1-Math.exp(-e*5));let o=n.speed*e;n.y-=o,n.x+=Math.sin(n.y*21+n.own*50)*o*.28,n.r-=o*.011,n.sheds-=o,n.sheds<0&&i.length<14&&(n.sheds=.07+.08*a(),this.add(n.x,n.y+n.r*3.4,.004+.003*a())),n.r<v_&&(n.speed=0)}this.join();for(let e=i.length-1;e>=0;e--)(i[e].r<=0||i[e].y<-.06)&&i.splice(e,1);o.uWet.value=i.length,i.forEach(({x:e,y:t,r:n,speed:r,age:i},a)=>{let s=1-Math.exp(-i*16)+.35*Math.exp(-i*9)*Math.sin(i*26),c=n*Math.max(.05,s)*Math.sqrt(this.level);o.uDrops.value[a].set(e,t,c,.15+Math.min(1.1,r*6))})}add(e,t,n){this.drops.push({x:e,y:t,r:n,speed:0,age:0,sheds:.05,own:this.random()})}join(){for(let e of this.drops)if(e.speed!==0)for(let t of this.drops)t===e||t.r<=0||t.y>e.y||Math.hypot(t.x-e.x,t.y-e.y)>(e.r+t.r)*.9||(e.r=Math.min(.044,Math.hypot(e.r,t.r*.75)),t.r=0)}},x_=5,S_=`
varying vec2 vU;
void main(){
vU=uv;
gl_Position=vec4(position.xy,0.,1.);
}
`,C_=`
${g_}
varying vec2 vU;
void main(){
vU=aroundDrops(uv);
gl_Position=vec4(vU*2.-1.,0.,1.);
}
`,w_=`
${at}
varying vec2 vU;
uniform sampler2D tDepth;
uniform mat4 uUnproject,uCamera;
void main(){
vec4 q=uUnproject*vec4(vec3(vU,texture2D(tDepth,vU).r)*2.-1.,1.);
vec3 p=q.xyz/q.w;
float l=length(p);
vec3 eye=uCamera[3].xyz,ray=mat3(uCamera)*(p/l);
gl_FragColor=vec4(airLight(eye,ray,min(l,45.))*smoothstep(6.,34.,uWave)+rising(eye,ray,l),1.);
}
`,T_=`
uniform sampler2D tDepth;
uniform float uFocus,uSoft,uWide;
uniform vec2 uClip;
uniform vec2 uSharp;
uniform vec4 uAim;
float blurAt(vec2 uv){
float z=uClip.x*uClip.y/(uClip.y-texture2D(tDepth,uv).r*(uClip.y-uClip.x));
float off=z-uFocus;
vec2 deep=mix(off>0.?uSharp:vec2(3.,8.),vec2(.9,off>0.?5.5:3.5),uWide);
return uSoft*smoothstep(deep.x,deep.y,abs(off));
}
float free(float alpha,vec2 uv){
float marked=clamp((alpha-1.06)*12.,0.,1.);
return 1.-marked*(1.-uWide*smoothstep(1.,1.4,length((uv-uAim.xy)/uAim.zw)));
}
`,E_=`
${T_}
varying vec2 vU;
uniform sampler2D tScene;
uniform vec2 uTexel;
void main(){
float a=min(blurAt(vU+uTexel),blurAt(vU-uTexel));
a=min(a,min(blurAt(vU+uTexel*vec2(1,-1)),blurAt(vU+uTexel*vec2(-1,1))));
vec4 c=texture2D(tScene,vU);
a*=free(c.a,vU);
gl_FragColor=vec4(min(c.rgb,vec3(8.))*a,a);
}
`,e1=`
#define TAPS 16
varying vec2 vU;
uniform sampler2D tHalf;
uniform vec2 uReach;
void main(){
vec4 sum=texture2D(tHalf,vU);
float radius=sum.a>.02?sum.a:1.;
for(int i=0;i<TAPS;i++){
float a=float(i)*2.39996,r=sqrt((float(i)+.5)/float(TAPS));
sum+=texture2D(tHalf,vU+vec2(cos(a),sin(a))*r*radius*uReach);
}
gl_FragColor=vec4(sum.rgb/max(sum.a,1e-4),min(sum.a,1.));
}
`,t1=`
varying vec2 vU;
uniform sampler2D tAirLight;
uniform vec2 uAirSize;
void main(){
vec2 corner=(vU*(uAirSize+1.)-.5)/uAirSize,one=1./uAirSize;
vec3 c=texture2D(tAirLight,corner+one).rgb+texture2D(tAirLight,corner-one).rgb;
c+=texture2D(tAirLight,corner+one*vec2(1,-1)).rgb+texture2D(tAirLight,corner+one*vec2(-1,1)).rgb;
gl_FragColor=vec4(c*.25,1.);
}
`,n1=`
${T_}

uniform vec4 uDrops[14];
uniform int uWet;
uniform sampler2D tGlass,tGlow;
uniform float uFine;
vec4 dropsAt(vec2 uv,float aspect){
vec2 p=uv*vec2(aspect,1.);
float all=0.;
vec3 mean=vec3(0.);
for(int i=0;i<14;i++){
if(i>=uWet)break;
vec4 d=uDrops[i];
vec2 o=p-d.xy;
float up=max(o.y,0.)/d.z;
o.y=o.y>0.?o.y/(1.+d.w):o.y;
o.x=o.x*(1.+.3*d.w*up)+.09*d.z*sin(o.y/d.z*2.3+d.x*60.);
float near=d.z*d.z/(dot(o,o)+1e-7);
near*=near;
all+=near;
mean+=vec3(o,d.z)*near;
}
if(all<.8)return vec4(0.);
vec2 q=mean.xy/mean.z;
float far=dot(q,q);
vec2 seen=.5-q*(.40+.16*far)+(uv-.5)*.2;
float fits=log2(max(uFine*.45*all/mean.z,1.));
vec3 c=texture2DLodEXT(tGlass,seen,fits).rgb*1.7+texture2D(tGlow,seen).rgb*.5;
c*=1.-.8*smoothstep(.5,1.,far)*smoothstep(-.9,.5,q.y);
c+=vec3(.30,.42,.68)*.55*smoothstep(.45,.95,far)*smoothstep(.1,-.9,q.y);
c+=vec3(.6,.76,1.)*.9*smoothstep(.17,.05,length((q-vec2(-.36,.48))*vec2(1.,1.5)));
return vec4(c,smoothstep(.8,1.2,all));
}

varying vec2 vU;
uniform sampler2D tScene,tBloom,tGathered,tSoft;
uniform vec2 uAirSize,uHalfSize;
uniform float uT,uAspect,uVeil;
uniform vec4 uBurnt;
uniform vec2 uBurntAt;
uniform vec3 uRush;
vec3 film(vec3 x){
x*=.92;
return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
}
/**Fire eats the colour of the picture,from one memory outward. Ink on paper is left.*/
vec3 inked(vec3 c){
float ink=dot(c,vec3(.2126,.7152,.0722));
vec3 left=vec3(1.02,1.,.955)*mix(ink,ink*ink*(3.-2.*ink),.5);
if(uBurnt.x>.999)return left;
vec2 q=(vU-uBurntAt)*vec2(uAspect,1.);
float ragged=sin(q.x*23.+2.*sin(q.y*17.))*sin(q.y*29.+2.*sin(q.x*13.))+.5*sin(q.x*71.+q.y*57.);
float ahead=length(q)-uBurnt.x*(uAspect+1.)+.035*ragged;
c=mix(left,c,smoothstep(-.012,.012,ahead));
return c+vec3(1.,.42,.1)*(exp(-abs(ahead)*60.)*.9+exp(-abs(ahead)*14.)*.22)*smoothstep(0.,.04,uBurnt.x);
}
void main(){
vec2 q=vU-.5;
float e=length(q*vec2(min(uAspect,1.6),1.));
vec2 split=q*e*e*.0018;
vec4 here=texture2D(tScene,vU);
vec3 c=vec3(texture2D(tScene,vU+split).r,here.g,texture2D(tScene,vU-split).b);
if(uRush.z>0.){
c=vec3(0.);
float at=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
for(int i=0;i<8;i++)c+=texture2D(tScene,vU+(uRush.xy-vU)*uRush.z*(float(i)+at)/8.).rgb;
c/=8.;
}else if(uSoft>0.){
vec4 soft=texture2D(tSoft,vU);
c=mix(c,soft.rgb,smoothstep(0.,.3,blurAt(vU))*free(here.a,vU)*soft.a);
}
if(uWet>0){
vec4 drop=dropsAt(vU,uAspect);
c=mix(c,drop.rgb,drop.a);
}
c+=texture2D(tBloom,vU).rgb*.15;
c+=texture2D(tGathered,(vU*uAirSize+.5)/uHalfSize).rgb;
c*=1.-smoothstep(.35,1.05,e)*.72;
c=film(c*1.12*(1.-uVeil));
c=mix(c,c*c*(3.-2.*c),.35);
if(uBurnt.x>0.)c=inked(c);
c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233))+floor(uT*24.)*3.7)*43758.5453)-.5;
gl_FragColor=vec4(c+grain*.045*(1.-c*.6),1.);
}
`,r1=(e={})=>new on(4,4,{type:it,depthBuffer:!1,...e}),i1=e=>r1(e?{format:se,type:ce}:{}),a1=(e,t,n=S_)=>new x({uniforms:e,vertexShader:n,fragmentShader:t,depthTest:!1,depthWrite:!1}),o1=.005,s1=100,c1=192,l1=class{uniforms;main;drops=new b_;refocused=1;downs;ups;airLight;glass;halved=r1();blurred=r1();quad=new X(new rn(2,2));camera=new g(-1,1,1,-1,0,1);down=a1({tSource:{value:null},uTexel:{value:new H},uFirst:{value:0}},`
varying vec2 vU;
uniform sampler2D tSource;
uniform vec2 uTexel;
uniform float uFirst;
void main(){
vec3 c=texture2D(tSource,vU).rgb*4.;
c+=texture2D(tSource,vU+uTexel).rgb+texture2D(tSource,vU+uTexel*vec2(-1,1)).rgb;
c+=texture2D(tSource,vU+uTexel*vec2(1,-1)).rgb+texture2D(tSource,vU-uTexel).rgb;
c/=8.;
if(uFirst>.5)c=min(c*smoothstep(.16,1.1,max(c.r,max(c.g,c.b))),vec3(6.));
gl_FragColor=vec4(c,1.);
}
`);up=a1({tSource:{value:null},tBase:{value:null},uTexel:{value:new H}},`
varying vec2 vU;
uniform sampler2D tSource,tBase;
uniform vec2 uTexel;
void main(){
vec3 c=vec3(0.);
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)
c+=texture2D(tSource,vU+vec2(x,y)*uTexel).rgb*(x==0?2.:1.)*(y==0?2.:1.);
gl_FragColor=vec4(c/16.*.85+texture2D(tBase,vU).rgb,1.);
}
`);air;halve;soft;gather;lens;wetLens;patches=new X(new Cn);focus;constructor(e,t,n){this.uniforms=e,this.downs=M(x_,()=>i1(n)),this.ups=M(4,()=>i1(n)),this.airLight=i1(n),this.glass=i1(n),this.glass.texture.generateMipmaps=!0,this.glass.texture.minFilter=ln,this.main=r1({depthBuffer:!0,samples:t.msaa,depthTexture:new Ce(4,4,Et)}),this.air=a1({...e,tDepth:{value:this.main.depthTexture},uUnproject:{value:new st},uCamera:{value:new st}},w_),this.quad.frustumCulled=!1,this.focus={tDepth:{value:this.main.depthTexture},uFocus:{value:12},uSoft:{value:0},uWide:{value:0},uAim:{value:new q(.5,.5,1,1)},uClip:{value:new H(.1,90)},uSharp:this.uniforms.uSharp},this.halve=a1({...this.focus,tScene:{value:this.main.texture},uTexel:{value:new H}},E_),this.soft=a1({tHalf:{value:this.halved.texture},uReach:{value:new H}},e1);let r={uAirSize:{value:new H(1,1)}};this.gather=a1({...r,tAirLight:{value:this.airLight.texture}},t1);let i={...this.focus,...this.drops.uniforms,tGlass:{value:this.glass.texture},tGlow:{value:this.downs[2].texture},tScene:{value:this.main.texture},tSoft:{value:this.blurred.texture},tBloom:{value:this.ups[0].texture},...r,tGathered:{value:this.halved.texture},uHalfSize:{value:new H(1,1)},uT:e.uT,uVeil:e.uVeil,uRush:e.uRush,uBurnt:e.uBurnt,uBurntAt:e.uBurntAt,uAspect:{value:1}};this.wetLens=a1(i,n1,C_),this.lens=a1({...i,uWet:{value:0}},n1,C_),this.patches.material=this.wetLens;let{index:a,attributes:o}=this.quad.geometry;this.patches.geometry.setIndex(a),this.patches.geometry.setAttribute(`position`,o.position),this.patches.geometry.setAttribute(`uv`,o.uv),this.patches.frustumCulled=!1}compile(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return Promise.all([t,n,r,i,a,o,s].map(t=>(this.quad.material=t,e.setRenderTarget(t===s?null:this.halved),e.compileAsync(this.quad,this.camera))))}passes(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return[()=>this.pass(e,t,this.halved),()=>this.pass(e,n,this.blurred),()=>this.pass(e,r,this.airLight),()=>this.pass(e,i,this.halved),()=>this.pass(e,a,this.downs[0]),()=>this.pass(e,o,this.ups[0]),()=>{this.pass(e,s,null),e.clear()}].map(t=>()=>{e.setRenderTarget(this.main),t()})}resize(e,t,n){this.main.samples!==n&&(this.main.samples=n,this.main.dispose());let r=(e,t)=>Math.max(2,e>>t);this.main.setSize(e,t),this.downs.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1))),this.ups.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1)));let i=Math.max(2,Math.floor(e/3)),a=Math.max(2,Math.floor(t/3));this.airLight.setSize(i,a),this.glass.setSize(Math.max(2,Math.round(c1*e/t)),c1),this.drops.uniforms.uFine.value=c1/t;for(let n of[this.halved,this.blurred])n.setSize(r(e,1),r(t,1));this.halve.uniforms.uTexel.value.set(1/e,1/t),this.gather.uniforms.uAirSize.value.set(i,a),this.lens.uniforms.uHalfSize.value.set(this.halved.width,this.halved.height),this.lens.uniforms.uAspect.value=e/t}render(e,t,n,r,i,a=null){let{down:o,up:s,air:c,gather:l,lens:u,halved:d,airLight:f}=this;this.focus.uClip.value.set(t.near,t.far);let p=i?.open??0;this.focus.uFocus.value=n+(this.uniforms.uIris.value.x-n)*p,this.focus.uWide.value=p,i&&this.focus.uAim.value.copy(i.aim);let m=o1*(1+.5*p);this.soft.uniforms.uReach.value.set(m*d.height/d.width,m),this.refocused=r?Math.min(1,this.refocused+1/s1):0,this.focus.uSoft.value=this.refocused*Y.smoothstep(this.uniforms.uWave.value,20,50),this.focus.uSoft.value>0&&(this.pass(e,this.halve,this.halved),this.pass(e,this.soft,this.blurred)),c.uniforms.uUnproject.value.copy(t.projectionMatrixInverse),c.uniforms.uCamera.value.copy(t.matrixWorld),this.pass(e,c,f),d.viewport.set(0,0,f.width+1,f.height+1),this.pass(e,l,d),d.viewport.set(0,0,d.width,d.height),this.drops.uniforms.uWet.value>0&&(o.uniforms.tSource.value=this.main.texture,o.uniforms.uTexel.value.set(.3/this.glass.width,.3/this.glass.height),o.uniforms.uFirst.value=0,this.pass(e,o,this.glass));let h=this.main;this.downs.forEach((t,n)=>{o.uniforms.tSource.value=h.texture,o.uniforms.uTexel.value.set(1/h.width,1/h.height),o.uniforms.uFirst.value=+!n,this.pass(e,o,t),h=t});for(let t=3;t>=0;t--)s.uniforms.tSource.value=h.texture,s.uniforms.tBase.value=this.downs[t].texture,s.uniforms.uTexel.value.set(1/h.width,1/h.height),h=this.ups[t],this.pass(e,s,h);this.pass(e,u,a);let g=this.drops.uniforms.uWet.value;if(!g)return;this.patches.geometry.instanceCount=g;let _=e.autoClear;e.autoClear=!1,e.render(this.patches,this.camera),e.autoClear=_}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.quad,this.camera)}},u1=467e4,d1={high:{dpr:1.5,pixels:u1,particles:11e4,packets:5200,dust:2600,rain:1400,reflectionScale:.34,reflectionEvery:1,msaa:4,beamSteps:12,softFocus:!0},phone:{dpr:1.4,pixels:u1,particles:36e3,packets:2600,dust:900,rain:420,reflectionScale:.3,reflectionEvery:3,msaa:0,beamSteps:5,softFocus:!1},low:{dpr:.6,pixels:u1,particles:18e3,packets:1600,dust:300,rain:0,reflectionScale:.25,reflectionEvery:6,msaa:0,beamSteps:0,softFocus:!1}};function f1(e,t){return/swiftshader|llvmpipe|softpipe|basic render|software/i.test(e)?`low`:t?`phone`:`high`}function p1(e,t){e.dpr=Math.min(e.dpr,t),e.pixels=u1*(t/1.5)**2}var m1=[e=>e.softFocus=!1,e=>e.beamSteps=0,e=>e.reflectionEvery=Math.max(e.reflectionEvery,4),e=>p1(e,1),e=>p1(e,.75)],h1=m1.length;function g1(e,t=0){let n={...d1[e]};for(let e of m1.slice(0,t))e(n);return n}var _1=({dpr:e,pixels:t},n,r,i)=>Math.min(i,e,Math.sqrt(t/(n*r))),v1=1.4,y1=({msaa:e},t)=>t>=v1?Math.min(e,2):e,b1=45,x1=57,S1=2e3,C1=6,w1=250,T1=class{rung;onChange;frames=[];elapsed=0;slow=0;before=0;useless=0;calm=0;regained=-1;best=0;done=!1;constructor(e,t){this.rung=e,this.onChange=t}go(e){this.calm=this.slow=0,this.rung=e,this.onChange(e)}frame(e){if(this.done)return;if(e>w1){this.frames=[],this.elapsed=0;return}if(this.frames.push(e),this.elapsed+=e,this.elapsed<S1)return;let t=this.frames.sort((e,t)=>e-t).slice(0,Math.max(1,Math.floor(this.frames.length*.95))),n=1e3*t.length/t.reduce((e,t)=>e+t,0);if(this.frames=[],this.elapsed=0,this.before&&(this.useless=n<this.before*1.05?this.useless+1:0,this.before=0,this.useless>=2))this.done=!0,this.go(this.rung-2);else if(n>=b1){if(this.slow=0,this.calm=n>=x1?this.calm+1:0,this.calm<C1||this.rung<=this.best)return;this.regained=this.rung-1,this.useless=0,this.go(this.regained)}else this.calm=0,++this.slow<2||(this.slow=0,this.rung>=h1?this.done=!0:(this.before=n,this.rung===this.regained&&(this.best=this.rung+1),this.go(this.rung+1)))}},E1=`hall.quality`,e0=12096e5;function t0(e){try{let t=JSON.parse(localStorage.getItem(E1)??`null`);return!t||t.gpu!==e||!(Date.now()-t.at<e0)?0:Number.isInteger(t.rung)?Math.min(h1,Math.max(0,t.rung-1)):0}catch{return 0}}function n0(e,t){try{localStorage.setItem(E1,JSON.stringify({gpu:e,rung:t,at:Date.now()}))}catch{}}var r0=9,i0=.72,a0=.84,o0=1.3,s0=1.4,c0=new K(.62,.8,1),l0=new K(1,.5,.17),u0={close:0,thrown:0},d0=e=>1-Math.exp(-e/r0),f0=({pause:e,next:t})=>e>0?Math.log2(+e)+Math.min(.999,1-t/e):-1,p0=.4;function m0({pause:e,next:t}){if(e<=0)return{close:0,thrown:0};let n=e-t,r=Math.max(0,1-t/p0)**2;return{close:Math.max(r,Math.exp(-n*9)),thrown:n*2*Math.exp(1-n*2)}}var h0=`
attribute vec4 aSeed;
uniform float uT,uPx;
uniform vec4 uKnot;
uniform vec4 uState;
uniform vec4 uGrip;
varying vec4 vC;
float h(float n){return fract(sin(n*91.345)*47453.5453);}
void spark(){
float life=1.5,rounds=uT/life+aSeed.x,n=floor(rounds)+aSeed.y*311.,t=fract(rounds)*life;
vec3 way=normalize(vec3(h(n),h(n+3.1),h(n+5.9))-.5);
vec3 p=uKnot.xyz+way*uKnot.w*.9+(way*mix(.5,1.7,h(n+7.3))+vec3(0.,1.1,0.))*t;
p.y-=${2.6.toFixed(2)}*t*t;
float on=step(aSeed.z,uGrip.z)*smoothstep(0.,.05,t)*smoothstep(.03,.10,p.y);
vec4 mv=viewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*mv;
gl_PointSize=max(1.2,mix(.05,.022,min(t*1.6,1.))*uPx/-mv.z);
vC=vec4(mix(vec3(1.,.97,.92),vec3(.36,.42,.50),min(t*2.2,1.)),on*(.55+2.*exp(-t*4.))*smoothstep(life,life*.6,t));
}
void main(){
if(aSeed.w>${.84.toFixed(2)}){spark();return;}
float i=floor(aSeed.x*16.),grown=smoothstep(0.,.12,uState.x*1.15-i/16.);
vec3 n=normalize(vec3(h(i+1.),h(i+2.3),h(i+5.7))-.5);
float swing=uT*(h(i+9.1)-.5)*.9;
n.xz=mat2(cos(swing),-sin(swing),sin(swing),cos(swing))*n.xz;
vec3 u=normalize(cross(n,vec3(.31,1.,.17))),v=cross(n,u);
float a=6.2832*(aSeed.y+uT*(.16+.22*h(i+3.9)));
float far=.66+.34*sin(a*2.+6.28*h(i+7.7));
vec3 p=(u*cos(a)+v*sin(a))*far+n*.42*sin(a*3.+6.28*h(i+4.2));
p*=1.+.05*uGrip.w*sin(uT*41.+i*2.4);
p=uKnot.xyz+p*uKnot.w+(fract(aSeed.w*vec3(13.,31.,57.))-.5)*.012;
float t=uState.y;
p+=(p-uKnot.xyz)*t*2.2;
p.y=mix(p.y,.03,t*t*(.55+.45*aSeed.z));
vec4 mv=viewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*mv;
float call=step(.97,aSeed.z);
float size=mix(.021,.062,call)*uPx/-mv.z;
gl_PointSize=max(1.2,size);
vec3 tint=mix(vec3(.66,.82,1.),vec3(1.,.46,.13),clamp(uState.x*1.25-.3+.5*(h(i+6.4)-.5),0.,1.)*(1.-.9*uState.w));
vC=vec4(mix(tint,vec3(1.,.95,.88),call*.55),uState.z*grown*mix(.95,2.4,call)*(1.-t));
vC.a*=min(1.,size*size/1.44);
}
`,g0=`
uniform vec4 uKnot,uGrip;
uniform float uPx;
varying vec3 vP;
void main(){
vP.xy=position.xy*${1.3.toFixed(1)};
vec4 mv=viewMatrix*vec4(uKnot.xyz,1.);
mv.xy+=vP.xy*uGrip.x;
vP.z=-mv.z/uPx/uGrip.x;
gl_Position=projectionMatrix*mv;
}
`,_0=`
uniform vec4 uKnot,uGrip;
uniform float uT;
varying vec3 vP;
float line(float d,float w){return smoothstep(w+vP.z*1.3,w,abs(d))*min(1.,(w+vP.z)/(vP.z*1.3));}
void main(){
float r=length(vP.xy),a=atan(vP.y,vP.x),fits=smoothstep(1.06,1.005,uKnot.w/uGrip.x);
float ring=line(r-1.,.018)+.55*line(r-1.13,.045)*step(.8,fract(a*5.7296));
ring*=1.+2.2*uGrip.w*pow(.5+.5*cos(a-uT*5.),8.);
float within=fits*uGrip.w*.16*smoothstep(.2,1.,r)*step(r,1.);
vec3 tint=mix(vec3(1.,.46,.12),vec3(.42,.78,1.),fits);
float light=(ring*(1.1+.5*fits)+within)*uGrip.y;
gl_FragColor=vec4(tint,1.08)*light;
}
`,v0=class{uniforms;still;mesh;ring;size=0;place=new q;state=new q;end=new K;grip=new q;held;fire=mf();queue=-1;inside=0;constructor(e,n,r){this.uniforms=e,this.still=r;let a=i(41),o=Float32Array.from({length:n*4},()=>a());this.mesh=hm({position:new F(new Float32Array(n*3),3),aSeed:new F(o,4)},h0,{uPx:e.uPx,uT:e.uT,uKnot:{value:this.place},uState:{value:this.state},uGrip:{value:this.grip}}),this.mesh.renderOrder=2,this.mesh.visible=!1;let s=new b;s.setAttribute(`position`,new t([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]),this.ring=new X(s,new x({...G,uniforms:this.mesh.material.uniforms,vertexShader:g0,fragmentShader:_0})),this.ring.frustumCulled=!1,this.ring.renderOrder=3,this.ring.visible=!1}get grasp(){return this.grip.w}get reachable(){return this.mesh.visible&&this.state.y===0&&this.state.w<.5?this.queue:void 0}clear(){this.size=this.inside=this.state.y=this.state.w=this.fire.power=0,this.grip.set(0,0,0,0),this.queue=-1,this.mesh.visible=this.ring.visible=!1}step(e,{def:t,nodes:n}){let{state:r,uniforms:i,place:a,end:o}=this,s=e=>n[t.nodes[e].id].again;this.size<.02&&(this.queue=t.nodes.reduce((e,t,r)=>n[t.id].again>(e<0?.1:s(e))?r:e,-1));let c=this.queue;if(this.fire.power=0,c<0)return void(this.mesh.visible=this.ring.visible=!1);let l=n[t.nodes[c].id],u=n[t.links.find(e=>e.from===t.nodes[c].id).to],d=t=>1-Math.exp(-e*t);if((l.breaker||!l.bypassed)&&!this.still){if(r.y+=e/o0,r.y>=1)return this.clear()}else r.y=0,this.size+=(d0(l.again)-this.size)*d(this.still?60:5);let f=Number(l.backoff&&!l.breaker);r.w+=(f-r.w)*d(this.still?60:4);let p=u.down>0?0:1-.65*r.w;this.inside+=(p-this.inside)*d(this.still?60:4.5);let{close:m,thrown:h}=this.still||u.down<=0?u0:m0(l),g=a0+.16000000000000003*this.inside-r.w*(.1-.12*m+.06*h),_=Math.sin(g*Math.PI);o.copy(i.uC.value[c]).lerp(i.uAfter.value[c],g);let v=1+r.w*(.3*h-.5*m),y=i0*Math.sqrt(this.size)*(1-.45*this.inside)*v;a.set(o.x,o.y+_*.22,o.z+_*.5,y),r.x=this.size,r.z=Math.min(1,this.size*8)*(1+r.w*(.55*m-.25))*i.uCable.value[c]*Math.min(1,i.uLit.value[c])*(1-Math.min(1,i.uAway.value*4)),this.mesh.visible=this.size>.02&&r.z>.01;let{grip:b}=this,x=this.held===t.nodes[c].id;b.x=i0*Math.sqrt(d0(vr(t,t.nodes[c].id))),b.w+=(Number(x&&!this.still)-b.w)*d(9);let S=(1-r.w)*(1-this.inside)*(1-r.y);b.y=r.z*S*(.42+.58*Math.max(b.w,Number(x))),this.ring.visible=this.mesh.visible&&b.y>.01,b.z+=(Number(!this.still)*(1-Math.exp(-l.shed/s0))-b.z)*d(6),this.fire.at.set(a.x,a.y,a.z),this.fire.tint.copy(c0).lerp(l0,Math.min(1,this.size*1.4)*(1-.9*r.w)),this.fire.power=this.size*r.z*(1-r.y)}},y0=[0,10,20,32,46,62],b0=[0,-9,7,14],x0=2,S0=.6,C0=5,w0=90,T0=3,E0=(e,t)=>C0*Math.hypot(e,t*2),ev=b0.flatMap(e=>y0.flatMap(t=>(t?[t,-t]:[0]).map(t=>({dx:t,dy:e,far:E0(t,e)})))),tv=(e,t,n,r)=>Math.max(0,Math.min(t,r)-Math.max(e,n));function nv(e,t,n,r,i,a){let{x:o,y:s,wide:c,tall:l}=e[n],u=o+r-c/2-T0,d=o+r+c/2+T0,f=s+i,p=s+i+l,m=E0(r,i);m+=40*(Math.max(0,-u)+Math.max(0,d-a));for(let t=0;t<e.length;t++){let r=e[t];if(t===n||!r.wide)continue;let i=r.x+r.dx,a=r.y+r.dy,o=tv(u,d,i-r.wide/2,i+r.wide/2);o&&(m+=x0*o*tv(f,p,a,a+r.tall))}for(let e=0;e<t.length;e++){if(e===n)continue;let r=t[e],i=tv(u,d,r.x-r.halfWidth,r.x+r.halfWidth);i&&(m+=S0*i*tv(f,p,r.y-r.halfHeight,r.y+r.halfHeight))}return m}function rv(e,t,n){for(let r=0;r<2;r++)e.forEach((r,i)=>{if(!r.wide)return;let a=(r,a)=>nv(e,t,i,r,a,n),o=a(r.dx,r.dy)-(r.dx||r.dy?w0:0);for(let{dx:e,dy:t,far:n}of ev){if(n>=o-1)continue;let i=a(e,t);i<o-1&&([o,r.dx,r.dy]=[i,e,t])}})}var iv=1.5,av=2,ov=2.5,sv=.9,cv=class{level=0;step(e,t,n,r){if(t.down<=0)return this.level>0&&(this.level=Math.min(1,this.level+e*av)),this.level<1?this.level>0:(r<.02&&(this.level=0),!1);let i=t.standby>0?0:fd(t);return this.level>i?this.level=Math.max(i,this.level-e*ov):n&&r>sv&&(this.level=Math.min(i,this.level+e*iv)),!1}},lv=7.2;function uv(e,t){return e.kind===`queue`?1-Math.exp(-t.queued/lv):Math.min(1,t.throughput/(e.capacity*Math.max(1,gr(t))))}function dv({def:e,nodes:t},n){return e.links.some(({from:e,to:r})=>{let i=t[r];return e===n&&(i.down>0||ti(i))})}function fv(e,t){let n=e.nodes[t];return n.bypassed?Number(n.open===0&&dv(e,t)):ti(n)?Math.min(1,.4+n.wait):0}function pv(e,t){let n=Math.min(1,(1-e)*4);t.set(.75+n*.25,.88-n*.6,1-n*.85)}var mv=1.7,hv=[`uN`,`uRise`,`uCable`,`uKept`,`uF`,`uGlow`,`uBlaze`,`uBlazeTint`,`uMid`,`uBulk`,`uStand`],gv=e=>typeof e==`number`?e:e.clone(),_v=e=>Array.isArray(e)?e.map(gv):gv(e),vv=class{uniforms;still;knot;blaze;values=[];twin;piled=!1;level=0;alarm=0;constructor(e,t,n){this.uniforms=e,this.still=n,this.knot=new v0(e,t,n),this.blaze=new Cf(e,n)}show(e){e&&!this.shows&&(this.values=hv.map(e=>_v(this.uniforms[e].value))),this.twin=e}clear(){this.twin=void 0,this.level=0,this.piled=!1,this.knot.clear()}get shows(){return this.twin!==void 0||this.level>0}draw(e){this.knot.mesh.visible=this.piled,this.during(e),this.knot.mesh.visible=!1}swap(){hv.forEach((e,t)=>{let n=this.uniforms[e];[n.value,this.values[t]]=[this.values[t],n.value]})}during(e){if(!this.shows)return e();this.swap(),e(),this.swap()}step(e,t,n){if(!this.shows)return;let r=t=>this.still?1:1-Math.exp(-e*t);if(this.level+=(Number(!!this.twin)-this.level)*r(this.twin?1.6:1.1),!this.twin&&this.level<.01)return this.clear();let i=this.twin?.world??t;this.during(()=>{this.read(e,i,r),this.knot.step(e,i),this.piled=this.knot.mesh.visible,this.knot.mesh.visible=!1,this.blaze.step(e,[this.knot.fire],i,n)})}read(e,t,n){let{def:r,nodes:i}=t,{uN:a,uRise:o,uCable:s,uKept:c,uF:l,uLit:u,uAside:d,uGlow:f}=this.uniforms;r.nodes.forEach((r,l)=>{let u=i[r.id],f=a.value[l],p=this.still?1:e/.5;s.value[l]+=Y.clamp(Number(u.bypassed)-s.value[l],-p,p),f.x+=(uv(r,u)-f.x)*n(7),f.z+=(fv(t,r.id)-f.z)*n(3.5);let m=o.value;m[l]=u.down>0?1:f.y>.95&&m[l]===1&&!this.still?0:Math.min(1,m[l]+e/mv),f.y+=(Number(u.down>0)-f.y)*n(3),f.w=u.down>0||m[l]===0||this.still?u.instances:ou(f.w,u.instances,e);let h=u.down>0?pd(u,r.min):f.w;c.value[l].set(dd(u,f.y,m[l],d.value[l].w),fd(u),h)}),t.flow.forEach((e,t)=>{let a=l.value[t],{from:o,to:s}=r.links[t],[c,d]=[i[o],i[s]],f=c.down>0&&d.down>0||c.open>0||d.open>0,p=e=>u.value[r.nodes.findIndex(t=>t.id===e)];a.x+=(e-a.x)*n(7),a.z+=((f?0:p(o)*p(s))-a.z)*n(4)}),pv(t.success,f.value),this.alarm=Math.min(1,(1-t.success)*4)}},yv=`
varying vec3 vA;
varying vec3 vQ;
varying vec3 vSize;
varying vec4 vC;
`,bv=(e=``,t=``)=>`
${ht}
attribute vec3 aPlace;
attribute vec4 aShape;
attribute float aRank;
attribute vec4 aLow,aHigh;
uniform float uFiled;
varying vec3 vP,vN;
varying vec2 vL;
${yv}
${t}
void main(){
vec2 way=vec2(sin(aShape.z),-cos(aShape.z)),side=-vec2(way.y,-way.x);
float deep=aLow.w*2.55;
vec3 at=aPlace,low=aLow.rgb,high=aHigh.rgb;
vC=vec4(aShape.w,fract(aRank*.618034),smoothstep(0.,1.,clamp((uFiled-aRank)/3.,0.,1.)),0.);
${e}
vSize=vec3(aShape.x,aShape.y,deep);
vP=at+vec3(side.x,0.,side.y)*position.x*aShape.x+vec3(0.,position.y*aShape.y,0.);
vP.xz+=way*position.z*deep;
vN=vec3(side.x,0.,side.y)*normal.x+vec3(0.,normal.y,0.)+vec3(way.x,0.,way.y)*normal.z;
vA=mix(low,high,position.y);
vL=vec2(0.);
vQ=vec3(position.x*aShape.x,position.y*aShape.y,position.z*deep);
gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
if(leftOut(aPlace,6.3))gl_Position=NOWHERE;
}
`,xv={around:[34,-43,70,-63,-22,88,-83,12,106,-103],out:9,high:.42},[Sv,Cv]=[1.85,1.5],wv=5e3,Tv=1.7,Ev=`
${sn}
attribute vec4 aFacing,aSeed;
uniform vec3 uStandAt;
uniform float uScale,uKind,uGone,uPx,uEmbers,uThere;
varying vec4 vC;
${L}
void main(){
vec3 n;
float part,faint;
float knob=abs(uKind- ${C.indexOf(`walk`)}.)<.5?uT*.24:.5-.5*cos(uT*.22);
vec3 large=posed(position*${ye(32767).toFixed(1)},aFacing,uKind,knob,aSeed.x,n,part,faint);
float t=clamp(uGone*1.5-aSeed.y*.5,0.,1.),e=t*t*(3.-2.*t);
vec3 p=mix(uStandAt+large*uScale,large,e);
float mid=4.*e*(1.-e);
p+=vec3((aSeed.x-.5)*1.6,1.3+aSeed.z*1.4,(aSeed.w-.5)*1.6)*mid;
vec4 mv=viewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*mv;
float wire=1.-min(length(n),1.),size=mix(.017,.022,mid)*uPx/-mv.z;
gl_PointSize=max(size,1.3);
vec3 seen=normalize(cameraPosition-p);
float key=wire>.5?1.:.16+.70*max(n.y,0.)+.55*pow(1.-abs(dot(n,seen)),2.);
float ember=1.-step(.5,abs(part-uEmbers));
vec3 tint=mix(mix(vec3(.62,.76,1.),uGlow,.35),vec3(1.,.62,.26),ember);
float a=min(1.,size*size/1.69)*faint*(1.-smoothstep(.80,1.,e))*uThere*mains(uStandAt);
a*=smoothstep(uWave,uWave-2.,reached(uStandAt));
vC=vec4(tint*key*(1.+mid*1.6),a*.85);
}
`,ey=`
varying vec4 vC;
void main(){
float r=length(gl_PointCoord-.5)*2.;
gl_FragColor=vec4(vC.rgb*vC.a*smoothstep(1.,.55,r),0.);
}
`,ty=`
varying vec2 vQ;
varying vec3 vP;
void main(){
vQ=position.xz;
vP=(modelMatrix*vec4(position,1.)).xyz;
gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,ny=`
varying vec2 vQ;
void main(){
vec2 q=max(abs(vQ)-.55,0.);
gl_FragColor=vec4(0.,0.,0.,.72*smoothstep(.62,.06,length(q)));
}
`,ry=class{points;uniforms;gone=0;constructor(e,t){this.uniforms={...e,uStandAt:{value:t},uScale:{value:.3},uKind:{value:0},uGone:{value:0},uEmbers:{value:-1},uThere:{value:0}};let n=new b;this.points=new r(n,new x({...G,uniforms:this.uniforms,vertexShader:Ev,fragmentShader:ey})),this.points.frustumCulled=this.points.visible=!1}tall=0;wide=0;wear({rest:e,facing:t,info:n},r){let{geometry:i}=this.points;i.setAttribute(`position`,new F(e,4,!0)),i.setAttribute(`aFacing`,new F(t,4)),i.setAttribute(`aSeed`,r);let a=Math.min(Sv/n.size.tall,Cv/n.size.wide);[this.tall,this.wide]=[n.size.tall*a,n.size.wide*a],this.uniforms.uScale.value=a,this.uniforms.uKind.value=C.indexOf(n.motion),this.uniforms.uEmbers.value=n.warm?n.parts.indexOf(n.warm):-1,this.points.visible=!0}},iy=class{uniforms;order;group=new Tt;exhibits;minis;seeds;asked=!1;constructor(e,t,n){this.uniforms=e,this.order=n,this.exhibits=t.slice(0,xv.around.length);let r=i(29);this.seeds=new F(Uint8Array.from({length:wv*4},()=>r()*255),4,!0);let a=new x({transparent:!0,depthWrite:!1,vertexShader:ty,fragmentShader:ny}),o=new rn(2.6,2.6).rotateX(-Math.PI/2);this.minis=this.exhibits.map((t,n)=>{let r=ay(n),i=new ry(e,r),s=new X(o,a);return s.position.set(r.x,.012,r.z),s.rotation.y=-Y.degToRad(xv.around[n]),this.group.add(s,i.points),i}),e.uStands.value.set(this.minis.length,-1,0),this.group.visible=!1}prepare(){if(!this.asked){this.asked=!0;for(let e of new Set(this.exhibits.map(e=>e.form)))this.order({name:e,count:wv})}}deliver(e){this.exhibits.forEach(({form:t},n)=>{t===e.name&&this.minis[n].wear(e,this.seeds)})}step(e,t,n){let{value:r}=this.uniforms.uStands;this.minis.forEach((i,a)=>{let o=Number(this.exhibits[a].slug===t),s=n?1:e/Tv;i.gone+=Y.clamp(o-i.gone,-s,s),i.uniforms.uGone.value=i.gone;let{uThere:c}=i.uniforms;i.points.visible&&(c.value=Math.min(1,c.value+(n?1:e*.9))),o&&(r.y=a),r.y===a&&(r.z=i.gone)})}*places(){for(let[e,{points:t,uniforms:n,tall:r,wide:i}]of this.minis.entries()){if(!t.visible)continue;let a=n.uStandAt.value.clone(),o=r+xv.high;a.y=o/2,yield{slug:this.exhibits[e].slug,at:a,tall:o,wide:Math.max(i,1.3)}}}};function ay(e){let t=Y.degToRad(xv.around[e]);return new K(Math.sin(t)*xv.out,xv.high+.03,-Math.cos(t)*xv.out)}var oy={head:mh,skin:`
float out_=length(vP.xz);
if(out_<15.1&&(out_>7.||vP.y>1.)){
vec3 away=vec3(vP.x,0.,vP.z)/out_;
float a=atan(vP.x,-vP.z),seam=0.,radial=abs(dot(n,away));
bool rail=out_>13.9&&radial>.8&&(abs(vP.y-5.17)<.125||abs(vP.y-7.62)<.125||abs(vP.y-10.07)<.125||abs(vP.y-3.185)<.03);
if(abs(n.y)>.7)albedo=vP.y>11.?timber(vP.xz,.24,3.,seam):timber(vec2(out_,a*14.),.29,5.,seam);
else if(rail)albedo=timber(vec2(vP.y,a*14.),9.,7.,seam)*1.12;
else if(radial>.9&&out_>14.5)albedo=timber(vec2(q.x,vP.y),.19,floor(vP.y/2.45+.94),seam)*.92;
else albedo=timber(vec2(out_+vP.y*.13,vP.y),9.,11.+floor(a*9.5),seam)*1.15;
bumped=normalize(n+(u*bump.x+v*bump.y)*.35);
}
`},sy=`
${J}
${wt}
${mh}
uniform float uKiln;
varying vec2 vF;
float line(float d,float w){return smoothstep(w*1.6,w*.5,abs(d));}
float stroke(vec2 p,vec2 a,vec2 b){
vec2 q=p-a,d=b-a;
return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));
}
float frame(vec2 p){p=abs(p)-vec2(.062,.046);return max(p.x,p.y);}
vec3 bricks(vec2 p,out float joint){
float row=floor(p.y/.075);
vec2 b=vec2(p.x/.22+.5*mod(row,2.),p.y/.075),f=abs(fract(b)-.5),w=fwidth(b);
joint=max(smoothstep(.45-w.x,.47,f.x),smoothstep(.42-w.y,.46,f.y))*smoothstep(.6,.2,max(w.x,w.y));
return mix(vec3(.20,.105,.065),vec3(.29,.17,.11),h1(vec2(floor(b.x),row)))*(1.-.55*joint);
}
void main(){
float d=reached(vP);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,normalize(vN),inside);return;}
vec3 n=normalize(vN),glow=vec3(0.);
float kind=floor(vF.x/8.),number=floor(vF.y/4.);
vec2 p=vec2(vF.x-kind*8.,vF.y-number*4.);
float seam,joint;
vec3 albedo=timber(vec2(vP.y,atan(vP.x,-vP.z)*14.),9.,2.,seam)*.62;
if(vF.x<-.5){
if(vF.y>.5)albedo=vec3(.10,.095,.09);
}else if(kind<.5){
albedo=bricks(p,joint);
vec2 m=vec2(p.x-1.15,p.y-.46);
float arch=m.y<.55?abs(m.x)-.5:length(vec2(m.x,m.y-.55))-.5;
arch=max(arch,-m.y);
float w=fwidth(p.x)+.002,open=smoothstep(w,-w,arch);
float flame=fbm(vec2(m.x*4.5,m.y*2.6-uT*1.5))*.7+fbm(vec2(m.x*11.+3.,m.y*5.-uT*2.7))*.3;
float hot=uKiln*(.62+.10*sin(uT*7.3)*sin(uT*4.1))*smoothstep(1.25,0.,m.y+(.5-flame)*.9);
bricks(vec2(m.x*1.25+.1,m.y*1.25),joint);
vec3 fire=vec3(1.,.25,.04)*(.10*uKiln+.95*hot)*(1.-.55*joint)+vec3(1.,.58,.16)*hot*hot*2.2*smoothstep(.42,.72,flame);
albedo=mix(albedo*(1.-.6*smoothstep(.16,.02,arch)*step(0.,arch)),vec3(.02),open);
glow=fire*open*smoothstep(0.,-.10,arch);
glow+=vec3(1.,.36,.10)*uKiln*.16*exp(-max(arch,0.)*9.)*(1.-open)*(1.-.5*joint);
float band_=smoothstep(.022+w,.022,abs(arch-.055));
albedo=mix(albedo,vec3(.05),band_);
}else if(kind<1.5){
vec2 h=p/.05,wide=fwidth(h);
float holes=smoothstep(.17,.10,length(fract(h)-.5))*smoothstep(.5,.15,max(wide.x,wide.y));
albedo=vec3(.092,.125,.118)*(1.-.8*holes)*(.9+.2*h1(vec2(floor(p.x/1.23),2.)));
}else{
float w=fwidth(p.x)+fwidth(p.y),s=h1(vec2(number,4.)),ink=0.,blue=step(.55,h1(vec2(number,9.)));
vec2 c=p-vec2(.33,.33);
float t=.003+w*.4,what=mod(number,4.);
if(what<.5){
float d=min(abs(length(c-vec2(.01,.20))-.037),stroke(c,vec2(0.,.16),vec2(-.01,.0)));
d=min(d,min(stroke(c,vec2(0.,.14),vec2(-.10,.03)),stroke(c,vec2(0.,.14),vec2(.08,.02))));
d=min(d,min(stroke(c,vec2(-.01,.0),vec2(-.10,-.20)),stroke(c,vec2(-.01,.0),vec2(.09,-.20))));
ink=line(d,t*1.5)+line(c.y+.215,t)*step(abs(c.x),.24);
}else if(what<1.5){
vec2 g=c/.055,cell=floor(g)+.5;
float inside=step(max(abs(g.x),abs(g.y)),4.);
ink=inside*(.45*line(min(abs(fract(g.x+.5)-.5),abs(fract(g.y+.5)-.5))*.055,t*.6)
+.7*step(abs(cell.x),3.1-max(cell.y,0.))*(1.-step(length(cell+vec2(0.,1.5)),1.7)));
}else if(what<2.5){
float d=min(stroke(c,vec2(-.15,.13),vec2(.13,.10)),stroke(c,vec2(.13,.10),vec2(.02,-.14)));
float box=min(frame(c-vec2(-.15,.13)),min(frame(c-vec2(.13,.10)),frame(c-vec2(.02,-.14))));
ink=line(max(d,-box),t)*step(0.,box)+line(box,t*1.3);
}else{
float r=length(c),tooth=smoothstep(-.35,.35,sin(atan(c.y,c.x)*11.));
ink=line(r-.155-.028*tooth,t)+line(r-.055,t)+line(r-.115,t*.6);
}
vec2 e=abs(p-vec2(.80,.36))-vec2(.05,.13+.08*s);
ink+=line(max(e.x,e.y),.002+w*.4)+line(p.y-.06,.0015+w*.3)*step(.5,p.x);
ink=clamp(ink,0.,1.)*smoothstep(.045,.014,w);
albedo=mix(mix(vec3(.27,.255,.22),vec3(.06,.055,.05),ink*.8),mix(vec3(.035,.085,.19),vec3(.42,.52,.62),ink),blue);
}
vec3 stored=bakedAt(vL);
vec3 c=albedo*(lightFrom(stored,vP)+blaze(vP,n)+torch(vP,n)*1.3+caustics(vP,n)*CAUSTICS)+glow;
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,cy=`
${J}
${wt}
${mh}
${yv}
void main(){
float d=reached(vP);
if(d>uWave)discard;
vec3 n=normalize(vN),glow=vec3(0.);
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,n,inside);return;}
float kind=floor(vC.x+.5),own=vC.y,front=step(vQ.z,.001),top=step(.5,n.y),seam;
vec2 q=vQ.xy,w=vec2(fwidth(q.x),fwidth(q.y))+.0004,half_=vec2(vSize.x*.5,vSize.y);
float edge=min(half_.x-abs(q.x),min(q.y,half_.y-q.y));
vec3 albedo;
if(kind<1.5){
albedo=timber(vec2(q.y+own*3.,q.x+own*9.),9.,own*31.,seam)*(.80+.45*fract(own*7.))*(kind<.5?1.:.72);
vec2 g=abs(q-vec2(0.,half_.y*(kind<.5?.34:.62)))-(kind<.5?vec2(.034,.010):vec2(.10,.011));
float grip=front*smoothstep(w.y,-w.y,max(g.x,g.y));
vec2 t=abs(q-vec2(0.,half_.y*.66))-vec2(.040,.021);
float tag=kind<.5?front*smoothstep(w.y,-w.y,max(t.x,t.y)):0.;
albedo=mix(mix(albedo,vec3(.52,.36,.14),grip),vec3(.50,.46,.37),tag);
albedo*=.35+.65*smoothstep(0.,.010,edge+(1.-front));
vec3 dust=uGlow*uHolo;
float in_=top*step(.02,half_.x-abs(q.x))*step(.02,vQ.z);
albedo=mix(albedo,vec3(.03),in_);
glow=dust*vC.w*(in_*2.6+front*(exp(-(half_.y-q.y)*26.)*.9+tag*.5));
}else if(kind<2.5){
albedo=timber(vec2(q.y,q.x+own*5.),.085,own*17.,seam)*1.05;
}else if(kind<3.5)albedo=vec3(.075,.078,.085);
else if(kind<4.5)albedo=vec3(.36,.19,.08)*(.8+.4*own);
else if(kind<5.5)albedo=vec3(.42,.060,.030);
else if(kind<6.5)albedo=vec3(.40,.41,.42);
else if(kind<7.5)albedo=timber(vec2(q.x+own*4.,q.y),9.,own*13.,seam)*1.35;
else if(kind<8.5)albedo=mix(vec3(.30,.27,.21),vec3(.17,.19,.20),step(.5,own));
else{
albedo=timber(vec2(top>.5?q.x:q.y,top>.5?vQ.z:q.x+vQ.z),top>.5?.163:.14,kind,seam)*1.1;
vec2 m=vec2(q.x,vQ.z-vSize.z*.5);
float r=length(m),f=fwidth(r)+.001,shown=vC.w;
float ring=top*smoothstep(.016+f,.006,abs(r-.52))*clamp(.02/f,.3,1.);
float slit=(1.-top)*smoothstep(.012+w.y,.004,abs(q.y-half_.y+.045));
vec3 dust=uGlow*uHolo*mains(vP);
glow=dust*(ring*(1.1+1.2*shown)+slit*(.22+.9*shown)+top*smoothstep(.52,0.,r)*mix(.05,.22,shown));
}
vec3 light=lightFrom(amounts(vA),vP)+struck(vP,n)+blaze(vP,n)+torch(vP,n)*1.2+caustics(vP,n)*CAUSTICS;
vec3 c=albedo*light*(.62+.38*max(front,top))+glow;
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,ly=[bv(`
float kind=aShape.w;
vC.w=0.;
if(kind<1.5){
float own=chance(vec2(aRank*.137,uPull.y))/max(uPull.z,1e-4);
if(own<1.){
vC.w=smoothstep(own*.5,own*.5+.5,uPull.x);
float out_=vC.w*(kind<.5?.15:.26);
at.xz-=way*out_;
deep+=out_;
}
}else if(kind>8.5){
float slot=kind- 9.;
vC.w=abs(slot-uStands.y)<.5?uStands.z:0.;
if(slot>uStands.x-.5)at.y+=900.;
}
`,`
uniform vec3 uPull;
uniform vec3 uStands;
float chance(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
`),cy],[uy,dy,fy]=[1.1,.7,1.3],py=.09,my=.025,hy=e=>e*e*(3-2*e),gy=class{uniforms;reducedMotion;since=1/0;turn=0;constructor(e,t){this.uniforms=e,this.reducedMotion=t}make(e){if(this.reducedMotion)return;let{value:t}=this.uniforms.uPull;this.since<uy+dy+fy?(e&&t.z<py&&(t.z=py),this.since=Math.min(this.since,uy+dy*.5)):(this.since=0,this.turn=(this.turn+1)%97,t.y=this.turn*.731,t.z=e?py:my)}step(e){this.since+=e;let{since:t}=this,{uPull:n,uKiln:r}=this.uniforms,i=(t-uy-dy)/fy;n.value.x=hy(Math.min(1,t/uy))*(1-hy(Math.min(1,Math.max(0,i)))),r.value+=((i<1?1:.62)-r.value)*(1-Math.exp(-e*1.6))}};9+xv.around.length-1;var _y=1.35,vy=.6,yy=3,by=12,xy=.9,Sy=3;function Cy(e,t){let n=t=>{let r={ids:[t],share:1};for(let i of e.links){if(i.from!==t)continue;let e=n(i.to),[a,o]=[[t,...e.ids],i.share*e.share],s=a.length-r.ids.length;(s>0||s===0&&o>r.share)&&(r={ids:a,share:o})}return r};return n(t).ids}var wy=e=>e*e*(3-2*e);function Ty(e,t,n,r){let i=Math.sin(r*Math.PI);return e.x=t.x+(n.x-t.x)*r,e.y=t.y+(n.y-t.y)*r+i*.22,e.z=t.z+(n.z-t.z)*r+i*.5,e}var Ey=class{route;spent=new Map;answers;answered;done;failed;closing=!1;over=!1;back=0;closed=0;leg=0;way=0;stay=0;held=0;constructor(e,t){let{links:n}=e.def;this.route=Cy(e.def,t);let{route:r}=this,i=r.findIndex((t,i)=>n.some((n,a)=>e.later[a]&&n.from===t&&n.to===r[i+1]));this.answers=i<0?r.length-1:i}get here(){return this.route[this.way>.6?this.leg+1:this.leg]}get link(){if(this.replying){let e=this.answers-Math.floor(this.back);return[this.route[e-1],this.route[e]]}return this.way>0?[this.route[this.leg],this.route[this.leg+1]]:void 0}takes(e,t){let n=this.route.indexOf(e);return n>=0&&this.route[n+1]===t&&(this.failed===void 0||n<this.leg)}shines(e){return this.failed===void 0?this.route.includes(e):this.passed(e)}get replying(){return this.back>0&&this.back<this.answers}get stays(){return this.way>0||this.closing?void 0:this.route[this.leg]}passed(e){let t=this.route.indexOf(e);return t>=0&&t<=this.leg}step(e,t){if(this.replying){if(this.back=Math.min(this.back+e/xy,this.answers),this.replying)return;this.answered=Math.max(t.latency,this.total(this.answers))}if(this.closing){this.closed+=e,this.over=this.closed>Sy;return}if(this.way>0){if(this.way+=e/_y,this.way<1)return;this.leg++,this.way=this.stay=this.held=0}this.stay+=e;let n=this.route[this.leg],r=this.route[this.leg+1],{wait:i,down:a,bypassed:o}=t.nodes[n];if(o){this.way=1e-6;return}let s=r!==void 0&&t.nodes[r].bypassed,c=s&&t.nodes[r].open>0;s&&(r=this.route[this.leg+2]);let l=a>0||r!==void 0&&t.nodes[r].down>0;if(l&&!c&&(this.held+=e),c?this.stay>=vy:s&&this.held>3){this.spent.set(n,xr+i+Math.min(this.held,3));let e=t.nodes[this.route[this.leg+1]].fallback?br(t.def,this.route[this.leg+1]):void 0;if(e!==void 0&&t.nodes[e].down<=0){this.route=[...this.route.slice(0,this.leg+1),e],this.answers=this.leg+1,this.way=1e-6;return}this.failed=this.total(this.leg),this.closing=!0}else this.stay>by&&(this.over=!0),l||this.stay<vy+Math.min(i,yy)||(this.leg>0&&!this.spent.has(n)&&this.spent.set(n,xr+i+this.held),r||(this.closing=!0,this.done=this.total(this.leg)),this.leg===this.answers&&this.answered===void 0&&this.leg>0?this.back=1e-6:r&&(this.way=1e-6))}total(e){return this.route.slice(0,e+1).reduce((e,t)=>e+(this.spent.get(t)??0),0)}at(e,t,n){let r=this.route[this.leg],i=this.route[this.leg+1]??r,a=wy(Math.min(1,this.way));return Ty(e,t(r),t(i),a),e.y+=yu(a)*n(r)+vu(a)*n(i),e}answerAt(e,t,n){if(!this.replying)return;let[r,i]=this.link,a=1-this.back%1;return Ty(e,t(r),t(i),a),e.y+=yu(a)*n(r)+vu(a)*n(i),e}},e2=class{way;gone=-.45/_y;constructor(e){this.way=e}step(e){this.gone=Math.min(this.way.length-1,this.gone+e/_y)}at(e,t){let n=Math.max(0,this.gone),r=Math.min(Math.floor(n),Math.max(0,this.way.length-2)),i=this.way[r];return Ty(e,t(i),t(this.way[r+1]??i),wy(n-r))}},t2={wide:{behind:1.5,above:.45,front:4.7,ahead:.35},side:{behind:1.2,above:.3,front:5,ahead:.3},tall:{behind:0,above:.9,front:5.6,ahead:0}};function n2({x:e,y:t,z:n},r){let{behind:i,above:a,front:o,ahead:s}=t2[r],[c,l]=[e-i,n+o];return{turn:Math.atan2(c,l)*180/Math.PI,height:Math.max(.9,t+a),back:Math.hypot(c,l),look:t,fov:r===`side`?40:46,shift:0,lift:.05,pan:e+s}}var r2=class{position=new K;turn=new en;fov=45;shift=0;lift=0;copy(e){return this.position.copy(e.position),this.turn.copy(e.turn),Object.assign(this,{fov:e.fov,shift:e.shift,lift:e.lift})}},i2=25.6,a2=9.5,[o2,s2]=[14.6,1.6],c2=1.55,l2=[7.4,5.5,3],u2=60,d2=3.3,f2=12,p2=.0015,m2=14,h2=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},g2=new K(0,1,0),_2=e=>Math.max(o2,Math.hypot(e.position.x,e.position.z)+s2),v2=class{curve=new be(new K,new K,new K,new K);marks=new Float32Array(15);a=new K;b=new K;length=0;measure(){this.curve.getPoint(0,this.a),this.length=0;for(let e=1;e<=m2;e++)this.curve.getPoint(e/m2,this.b),this.marks[e]=this.length+=this.a.distanceTo(this.b),this.a.copy(this.b)}at(e,t){let{marks:n}=this,r=1;for(;r<m2&&n[r]<e;)r++;let i=(e-n[r-1])/Math.max(n[r]-n[r-1],1e-4);this.curve.getPoint((r-1+Math.min(1,Math.max(0,i)))/m2,t)}},y2=class{from;to;at;speed=0;hurried=!1;out=new v2;way=new v2;constructor(e,t,n=0){this.from=e,this.to=t,this.at=n}hurry(){this.hurried=!0}step(e,t){let n=this.hurried?f2:d2,r=this.at-t,i=(this.speed+n*r)*e,a=Math.exp(-n*e);this.at=Math.min(1,Math.max(0,t+(r+i)*a)),this.speed=(this.speed-n*i)*a,Math.abs(this.at-t)<p2&&Math.abs(this.speed)<.02&&(this.at=t)}get metres(){return this.at*(this.out.length+this.way.length)}get place(){return this.metres<this.out.length?this.from:this.to}get veil(){let e=this.metres-this.out.length,[t,n]=this.dark,r=e<0?this.out.length:this.way.length;return 1-h2(Math.abs(e),t,Math.min(n,r*.7))}get legs(){let{length:e}=this.out;return[Math.min(1,this.metres/e),Math.max(0,(this.metres-e)/this.way.length)]}},b2=class extends y2{door;floor;dark=[.5,5.5];outward=new en;inward=new en;constructor(e,t,n,r=0,i=0){super(e,t,r),this.door=n,this.floor=i,this.outward.setFromAxisAngle(g2,-Y.degToRad(n))}lay(e,t){let n=Y.degToRad(this.door),[r,i]=[Math.sin(n),-Math.cos(n)],{v0:a,v1:o,v2:s,v3:c}=this.out.curve;a.copy(e.position),c.set(r*i2,this.floor+c2,i*i2),this.floor?(s.set(r*6,this.floor+2.8,i*6),o.set(...l2)):(s.set(r*9.5,1.35,i*9.5),o.lerpVectors(a,s,.42).setY(Math.min(a.y,.85))),this.out.measure();let l=_2(t),{v0:u,v1:d,v2:f,v3:p}=this.way.curve;u.set(0,c2,l+a2),d.set(0,c2,l-.5),p.copy(t.position),f.set(p.x*1.12,p.y,p.z*1.12),this.way.measure()}stand(e,t,n){let[r,i]=this.legs;if(i<=0){this.out.at(this.metres,n.position),n.turn.slerpQuaternions(e.turn,this.outward,h2(r,.02,.5));let t=1-h2(r,0,.4);n.shift=e.shift*t,n.lift=e.lift*t,n.fov=Y.lerp(e.fov,u2,h2(r,.1,.8));return}this.way.at(this.metres-this.out.length,n.position);let a=h2(i,.3,1);n.turn.slerpQuaternions(this.inward,t.turn,a),n.shift=t.shift*a,n.lift=t.lift*a,n.fov=Y.lerp(u2,t.fov,h2(i,.1,1))}},x2=3,[S2,C2]=[.12,m-.45],w2=66,T2=80,E2=class extends y2{dark=[.15,2.4];steep=new en;heading=new K;lay(e,t){let n=this.to===`shaft`,r=n?e:t,{heading:i}=this;i.copy(r.position).setY(0).normalize();let[a,o]=[i.x*x2,i.z*x2],s=Math.atan2(i.x,i.z);this.steep.setFromEuler(new et(Y.degToRad(n?-80:T2),s,0,`YXZ`));let{v0:c,v1:l,v2:u,v3:d}=this.out.curve,{v0:f,v1:p,v2:m,v3:h}=this.way.curve;c.copy(e.position),h.copy(t.position),n?(d.set(a,S2,o),u.set(a*1.1,3.4,o*1.1),l.lerpVectors(c,u,.45).setY(Math.max(c.y,3.4)+.5),f.set(a,C2,o)):(d.set(a,C2,o),u.set(a,C2-5,o),l.copy(c).setY(Math.min(c.y+3,C2)),f.set(a,S2,o));let g=(h.y-f.y)*.45;p.set(a,f.y+g,o),m.copy(h).setY(h.y-g*.5),n||(p.set(a,1.6,o),m.lerpVectors(f,h,.6).setY(Math.max(h.y,1.2))),this.out.measure(),this.way.measure()}stand(e,t,n){let[r,i]=this.legs,{lerp:a}=Y;if(i<=0){this.out.at(this.metres,n.position),n.turn.slerpQuaternions(e.turn,this.steep,h2(r,.08,.85));let t=1-h2(r,0,.5);n.shift=e.shift*t,n.lift=e.lift*t,n.fov=a(e.fov,w2,h2(r,.1,.8));return}this.way.at(this.metres-this.out.length,n.position);let o=h2(i,.2,1);n.turn.slerpQuaternions(this.steep,t.turn,o),n.shift=t.shift*o,n.lift=t.lift*o,n.fov=a(w2,t.fov,h2(i,.1,1))}},e4=new K(0,h-.35,2.9),t4=new K(0,7.8,5.1),[n4,r4]=[74,62],i4=class extends y2{dark=[.15,2.4];inside=new v2;steep=new en().setFromEuler(new et(Y.degToRad(n4),0,0,`YXZ`));get deep(){return this.from===`shaft`||this.to===`shaft`}get up(){return this.to===`surface`}get climbed(){return(this.up?this.at:1-this.at)*this.total}get total(){return(this.deep?this.out.length:0)+this.inside.length+this.way.length}get water(){return this.deep?this.out.length:0}lay(e,t){let[n,r]=this.up?[e,t]:[t,e],{v0:i,v1:a,v2:o,v3:s}=this.inside.curve;if(this.deep){let{v0:e,v1:t,v2:r,v3:o}=this.out.curve;e.copy(n.position),o.set(0,C2,x2),t.copy(e).setY(Math.min(e.y+3,C2)),r.set(0,C2-5,x2),this.out.measure(),i.set(0,S2,x2),a.set(0,3,3.6)}else i.copy(n.position),a.copy(i).lerp(t4,.35).setY(i.y+.6);s.copy(e4),o.set(0,t4.y+1.2,t4.z+1.4),this.inside.measure();let{v0:c,v1:l,v2:u,v3:d}=this.way.curve;c.copy(e4),d.copy(r.position),l.set(0,e4.y+3.4,e4.z-.4),u.lerpVectors(l,d,.62).setY(d.y+.7),this.way.measure()}stand(e,t,n){let[r,i]=this.up?[e,t]:[t,e],{lerp:a}=Y,{climbed:o,water:s}=this,c=s+this.inside.length;if(o>=c){let e=(o-c)/this.way.length;this.way.at(o-c,n.position);let t=h2(e,.12,1);n.turn.slerpQuaternions(this.steep,i.turn,t),n.shift=i.shift*t,n.lift=i.lift*t,n.fov=a(r4,i.fov,t);return}let l=o/c;o<s?this.out.at(o,n.position):this.inside.at(o-s,n.position),n.turn.slerpQuaternions(r.turn,this.steep,h2(l,.04,this.deep?.4:.8));let u=1-h2(l,0,.5);n.shift=r.shift*u,n.lift=r.lift*u,n.fov=a(r.fov,r4,h2(l,.1,.9))}get building(){return this.deep?`hall`:this.up?this.from:this.to}get place(){let{climbed:e,water:t}=this;return e<t?`shaft`:e>t+this.inside.length?`surface`:this.building}get veil(){return this.deep?1-h2(Math.abs(this.climbed-this.water),...this.dark):0}get legs(){let e=(this.up?this.total-this.way.length:this.way.length)/this.total;return[Math.min(1,this.at/e),Math.max(0,(this.at-e)/(1-e))]}};function a4(e,t,n=0){if(e===`surface`||t===`surface`)return new i4(e,t,n);if(e===`shaft`||t===`shaft`)return new E2(e,t,n);let{bay:r,floor:i}=dr(e,t);return new b2(e,t,r,n,i)}function o4(e,t,n,r,i){return t!==n&&(e===t||e===n)&&i.has(t)&&i.has(n)?`follow`:r!==e&&i.has(r)?`leave`:void 0}var[s4,c4]=[1.75,3.4],l4=2.4,u4=`
varying vec3 vP,vQ,vN;
void main(){
vQ=position;
vN=normal;
vP=(modelMatrix*vec4(position,1.)).xyz;
gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,d4=`
${J}
uniform sampler2D tConcrete;
uniform vec3 uTint;
varying vec3 vP,vQ,vN;
void main(){
vec2 q=abs(vN.y)>.5?vQ.xz:vQ.zy;
float tone=texture2D(tConcrete,q*.25).g-.5;
float k=(floor(vQ.z/${l4.toFixed(1)})+.5)*${l4.toFixed(1)},off=vQ.z-k;
float strip=smoothstep(.045,.03,abs(off))*step(-.5,vN.y);
float edge=min(${s4.toFixed(2)} -abs(vQ.x)+step(.5,abs(vN.x))*9.,min(vQ.y,${c4.toFixed(1)} -vQ.y)+step(.5,abs(vN.y))*9.);
vec3 c=vec3(.34,.33,.315)*clamp(1.+tone*2.2,.2,1.8)*(.05+.34/(1.+off*off*5.))*(.45+.55*smoothstep(0.,.5,edge));
gl_FragColor=vec4((c+strip*1.5)*uTint,1.);
}
`,f4=`
void main(){gl_FragColor=vec4(.002,.003,.005,1.);}
`,p4=class{group=new Tt;tint=new K(1,1,1);way;door;concrete;constructor(e,t){this.concrete=t;let n=a2+1.5,r=new N(s4*2,c4,n).translate(0,c4/2,n/2);r.setIndex([...r.getIndex().array].slice(0,24)),this.way=new X(r,new x({side:1,uniforms:{...e,tConcrete:this.concrete,uTint:{value:this.tint}},vertexShader:u4,fragmentShader:d4})),this.door=new X(new rn(2.06,2.9).translate(0,1.45,0),new x({side:2,vertexShader:u4,fragmentShader:f4})),this.group.add(this.way,this.door);for(let e of this.group.children)e.frustumCulled=!1;this.hide()}hide(){this.way.visible=this.door.visible=!1}leave(e,t=0){let n=Y.degToRad(e);this.way.visible=!1,this.door.visible=!0,this.door.position.set(Math.sin(n)*(i2+.33),t,-Math.cos(n)*(i2+.33)),this.door.rotation.y=-n}arrive(e,t){this.door.visible=!1,this.way.visible=!0,this.way.position.z=e,this.tint.fromArray(t)}},m4={turn:12,long:1.25,wide:.9,street:.1,main:.17,river:.42,shops:72},h4=e=>m4.shops*(.12+.84*e),g4=e=>e.toFixed(4),_4=m4.turn*Math.PI/180,v4=`
uniform float uRan,uCrowd;
vec2 plan(vec2 p){return vec2(p.x*${g4(Math.cos(_4))} -p.y*${g4(Math.sin(_4))},-p.x*${g4(Math.sin(_4))} -p.y*${g4(Math.cos(_4))});}
float river(float y){return-3.2+1.25*sin(y*.62+.4);}
`,y4=`
${J}
${wt}
${v4}
varying vec2 vF;
vec3 cars(float off,float main_,float line,float along,float seed){
float lane=off>0.?1.:-1.,middle=mix(${g4(m4.street)},${g4(m4.main)},main_)*.48;
float w=fwidth(off),gap=mix(.40,.27,main_);
float x=(along-lane*uRan*mix(.26,.42,main_))/gap+h1(vec2(line+seed,lane))*19.;
float cell=floor(x),f=lane>0.?fract(x):1.-fract(x);
float there=step(h1(vec2(cell,line*3.1+lane+seed)),mix(.10,.92,uCrowd)*mix(.62,1.,main_));
float body=smoothstep(.40,.86,f)*smoothstep(1.,.92,f);
float thin=smoothstep(.030+w,.006,abs(abs(off)-middle));
float seen=smoothstep(.05,.016,w),even=mix(.10,.92,uCrowd)*.30;
vec3 tint=lane>0.?vec3(1.,.84,.58):vec3(1.,.13,.05);
return tint*thin*mix(even,there*body,seen);
}
vec3 sent(vec2 q,float i){
float t=uRan/6.5+i*.29,k=floor(t)*7.+i,f=fract(t);
vec2 from=vec2(floor(h1(vec2(k,1.7))*12.)-5.,floor(h1(vec2(k,5.1))*5.)+8.)*vec2(${g4(m4.long)},${g4(m4.wide)});
vec2 to=vec2(floor(h1(vec2(k,9.3))*12.)-5.,floor(h1(vec2(k,3.9))*5.)+8.)*vec2(${g4(m4.long)},${g4(m4.wide)});
float first=abs(to.y-from.y),all=first+abs(to.x-from.x),w=fwidth(q.x)+fwidth(q.y);
if(all<1.)return vec3(0.);
vec2 a=vec2(abs(q.x-from.x),clamp((q.y-from.y)*sign(to.y-from.y),0.,first));
float offA=length(vec2(a.x,q.y-from.y-a.y*sign(to.y-from.y)));
float b=clamp((q.x-from.x)*sign(to.x-from.x),0.,all-first);
float offB=length(vec2(q.y-to.y,q.x-from.x-b*sign(to.x-from.x)));
float off=min(offA,offB),s=offA<offB?a.y:first+b;
float gone=smoothstep(.04,.72,f)*all,there=smoothstep(0.,.04,f)*smoothstep(1.,.90,f);
float line=smoothstep(.026+w,.010,off)+exp(-off*off*90.)*.22;
float way=line*(.30*step(s,all)+.9*smoothstep(gone-1.1,gone,s)*step(s,gone));
float ring=abs(length(q-to)-(.12+.16*fract(uT*.8)));
return vec3(.42,.90,1.)*1.5*there*(way+smoothstep(.02+w,.004,ring)*(1.-fract(uT*.8))*.8);
}
void main(){
float d=reached(vP);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,normalize(vN),inside);return;}
vec3 n=normalize(vN),stored=bakedAt(vL);
vec3 light=lightFrom(stored,vP)+blaze(vP,n)+torch(vP,n)*1.3+caustics(vP,n)*CAUSTICS;
vec3 c=vec3(.085,.09,.10)*light;
float power=mains(vP);
if(vF.x<-1.5){
vec2 q=plan(vP.xz),grid=vec2(${g4(m4.long)},${g4(m4.wide)});
vec2 line=floor(q/grid+.5),off=q-line*grid,w=fwidth(q);
vec2 main_=vec2(step(abs(mod(line.x+2.,4.)-2.),.1),step(abs(mod(line.y+2.,4.)-2.),.1));
vec2 half_=mix(vec2(${g4(m4.street)}),vec2(${g4(m4.main)}),main_);
vec2 on=smoothstep(half_+w,half_-w,abs(off));
float bank=abs(q.x-river(q.y))- ${g4(m4.river)},wet=smoothstep(w.x,-w.x,bank);
on.y*=1.-wet*(1.-main_.y);
on.x*=1.-wet;
float street=max(on.x,on.y);
vec3 glow=uGlow*uHolo;
vec2 kerb=on*mix(vec2(.45),vec2(.12)+.95*pow(min(abs(off)/half_,1.),vec2(3.)),smoothstep(.10,.03,w));
float road=max(kerb.x*mix(.30,.62,main_.x),kerb.y*mix(.30,.62,main_.y));
c+=glow*road*mix(vec3(1.),vec3(1.25,.92,.62),uCrowd*.8);
c+=glow*.10*smoothstep(w.x*2.+.012,0.,abs(bank));
float shine=pow(ns(q*vec2(9.,4.)+vec2(uT*.25,uT*.4)),3.);
c=mix(c,c*.5+uCool*(.020+.09*shine)+glow*.03*shine,wet*(1.-street));
vec3 lights=cars(off.x,main_.x,line.x,q.y,3.)*on.x*(1.-on.y*.8)+cars(off.y,main_.y,line.y,q.x,41.)*on.y*(1.-on.x*.8);
c+=lights*power*4.2;
c+=(sent(q,0.)+sent(q,1.)+sent(q,2.))*power;
}else if(vF.x>-.5){
float board=floor(atan(vP.x,-vP.z)/.314159+.5);
vec2 cell=floor(vF),f=abs(fract(vF)-.5),w=fwidth(vF);
float h=h1(cell+board*13.),beat=floor(uRan*.7+h*5.);
float full=mix(.42,.99,uCrowd);
float free=step(full,h1(cell*1.7+board*5.)),head=step(10.,cell.y);
float field=smoothstep(.40+w.x,.40-w.x,f.x)*smoothstep(.34+w.y,.34-w.y,f.y);
float taken=step(.985,h1(vec2(beat,h*91.)))*free,since=fract(uRan*.7+h*5.);
vec3 lit=mix(vec3(.030,.036,.046),vec3(.20,.42,.66)*(.75+.25*h),free*(1.-taken));
lit+=vec3(1.,.72,.36)*taken*smoothstep(.5,0.,since)*1.2;
lit=mix(lit,vec3(.16,.20,.26)*step(.45,h),head);
float now=abs(vF.x-16.*fract(uRan*.004+board*.13+.3));
c=c*.4+power*(lit*field*.85+vec3(1.,.42,.14)*smoothstep(.05+w.x,.02,now)*.35*(1.-head));
}
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,b4=`
${J}
${wt}
${v4}
${yv}
void main(){
float d=reached(vP);
if(d>uWave)discard;
vec3 n=normalize(vN);
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,n,inside);return;}
float roof=step(.7,n.y),power=mains(vP);
vec2 half_=roof>.5?vSize.xz*.5:vec2(0.,vSize.y*.5);
vec2 q=roof>.5?vec2(vQ.x,vQ.z-half_.y):vec2(0.,vQ.y-half_.y);
float edge=min(roof>.5?half_.x-abs(q.x):9.,half_.y-abs(q.y));
bool shop=vC.x>.5&&vC.x<1.5,tree=vC.x>1.5;
vec3 albedo=tree?vec3(.030,.065,.032):vec3(.19,.20,.215)*(.7+.6*vC.y);
vec3 light=lightFrom(amounts(vA),vP)*(.7+.45*roof)+struck(vP,n)+blaze(vP,n)+torch(vP,n)*1.3;
vec3 c=albedo*light;
vec3 glow=uGlow*uHolo;
if(!tree){
c+=glow*mix(vec3(1.),vec3(1.25,.92,.62),uCrowd*.8)*.26*exp(-vQ.y*6.)*(1.-roof);
c+=glow*.085*roof*smoothstep(.020+fwidth(edge),.004,edge);
}
if(!tree&&!shop&&roof<.5){
float along=dot(vP.xz,vec2(-n.z,n.x));
vec2 at=vec2(along/.042,vQ.y/.052),cell=floor(at),f=abs(fract(at)-.5),w=fwidth(at);
float h=h1(cell+vC.y*57.),seen=smoothstep(1.4,.5,max(w.x,w.y));
float window=smoothstep(.34,.22,f.x)*smoothstep(.34,.20,f.y);
float on=step(.74,h)*step(.06,vQ.y)*step(vQ.y,vSize.y-.03);
c+=mix(vec3(1.,.74,.42),vec3(.62,.80,1.),step(.92,h))*power*mix(.085,on*window*1.5,seen)*(.6+.4*vC.y);
}
if(shop){
vec3 free=vec3(.34,.92,1.),busy=vec3(1.,.40,.10);
float field=roof*smoothstep(.012,.030,edge),wall=(1.-roof)*smoothstep(.02,.10,vQ.y);
c+=power*mix(free*(field*1.15+wall*.30),busy*(field*.10+wall*.03),vC.z);
}
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,x4=[bv(),b4],S4=`
const vec3 CHARGED=vec3(.20,.80,.72),STUCK=vec3(1.,.46,.09);
uniform float uRan,uCrowd,uAlive;
`,C4=`
${J}
${wt}
${S4}
${yv}
void main(){
float d=reached(vP);
if(d>uWave)discard;
vec3 n=normalize(vN);
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,n,inside);return;}
vec3 light=lightFrom(amounts(vA),vP)+struck(vP,n)+blaze(vP,n)+torch(vP,n)*1.3+caustics(vP,n)*CAUSTICS;
float power=mains(vP),front=step(vQ.z,.001);
vec2 p=vec2(vQ.x,vQ.y-vSize.y*.5),w=vec2(fwidth(vQ.x),fwidth(vQ.y))+.0005;
vec2 cell=smoothstep(vSize.xy*vec2(.42,.38)+w,vSize.xy*vec2(.42,.38)-w,abs(p));
float gone=max(step(.5,vC.x),step(1.5,vC.w)),here=cell.x*cell.y*front;
vec3 albedo=mix(vec3(.075,.085,.092),mix(vec3(.21,.225,.23)*(.8+.4*vC.y),vec3(.012),gone),here);
vec3 c=albedo*light;
float has=here*(1.-gone);
float level=1.+floor(vC.y*3.99),at=(p.x/vSize.x+.30)/.60*4.,i=floor(at);
float bar=smoothstep(.026+w.y,.012,abs(p.y+vSize.y*.20))*step(0.,at)*step(at,4.)*smoothstep(.44+w.x*7.,.44-w.x*7.,abs(fract(at)-.5));
float full=step(i+.5,level)*(i+1.5>level&&level<4.?.45+.55*sin(uT*2.2+vC.y*40.):1.);
float stuck=vC.z,slow=.72+.28*sin(uT*1.7);
vec3 lamp=mix(CHARGED,STUCK,stuck);
float on=mix(full,slow,stuck)*mix(.0,1.,uAlive);
c+=power*lamp*has*(bar*on*1.4+mix(.018,.16*slow,stuck)*uAlive);
float shown=clamp(vC.w,0.,1.)*(1.-step(1.5,vC.w));
c+=power*vec3(.80,.95,1.)*shown*here*.85*uAlive;
float lost=1.-uAlive;
c+=power*vec3(1.,.10,.05)*lost*bar*step(i,.5)*step(3.,i+3.)*(.35+.35*sin(uT*3.1))*front;
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,w4=[bv(`
float r=vC.y,beat=uRan*.16+r*13.,k=floor(beat),f=fract(beat);
float rented=step(1.-mix(.05,.22,uCrowd),chance(vec2(k,r*91.7)))*(1.-vC.z);
float out_=rented*smoothstep(0.,.05,f)*smoothstep(.42,.36,f);
at.xz-=way*.15*out_;
vC.w=rented*(f<.42?out_:2.);
`,`
uniform float uRan,uCrowd;
float chance(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
`),C4],T4=`
${J}
${wt}
${S4}
uniform float uFiled;
varying vec2 vF;
void main(){
float d=reached(vP);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,normalize(vN),inside);return;}
vec3 n=normalize(vN),stored=bakedAt(vL);
vec3 c=vec3(.078,.088,.096)*(lightFrom(stored,vP)+blaze(vP,n)+torch(vP,n)*1.3+caustics(vP,n)*CAUSTICS);
if(vF.x>-.5){
float order=floor(vF.y*2.+.001),y=fract(vF.y*2.+.001),power=mains(vP);
float stuck=smoothstep(0.,24.,uFiled-order*32.);
vec2 w=vec2(fwidth(vF.x),fwidth(vF.y)*2.);
float h=h1(vec2(order,3.)),full=.55+.40*h-.3*uCrowd*h1(vec2(order,8.));
float line=smoothstep(.16+w.y,.10,abs(y-.32));
float bar=line*step(.06,vF.x)*step(vF.x,.06+.56*mix(full,1.,stuck));
float track=line*step(.06,vF.x)*step(vF.x,.62);
vec2 q=vec2(vF.x*26.,y*4.),k=floor(q);
float text=step(.42,h1(k+order*7.))*step(.70,vF.x)*step(vF.x,.93)*step(1.,k.y)*step(k.y,2.)*smoothstep(.12,.03,max(w.x,w.y*.4));
vec3 tint=mix(CHARGED,STUCK,stuck);
c=c*.5+power*mix(.12,1.,uAlive)*(tint*(track*.06+bar*.75)+vec3(.55,.66,.72)*text*.35);
}
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,E4=3,e3=.55,t3=.16,n3={wide:1,tall:.5,side:.8},r3=`
${sn}
${yn}
${Ed}
${vp}
attribute vec2 aBeam;
uniform vec4 uAim[8];
uniform float uTall[8],uLit[8],uAway;
uniform vec4 uPlan,uReach[8];
varying vec3 vAt;
varying vec4 vState;
varying float vSeed;
varying vec4 vHand;
void main(){
int k=int(aBeam.x+.5);
vec4 aim=uAim[k],s=uN[k];
vec3 from=lampOver(aim.xyz,aBeam.y);
float under=sunk(k,aim.y,uTall[k]),pulls=smoothstep(0.,.5,under);
vec3 to=aim.xyz-vec3(0.,under,0.);
float t=position.y;
vec3 p=mix(from,to,t),way=normalize(to-from),see=normalize(cameraPosition-p);
float wide=mix(.045,.46,t);
p+=normalize(cross(way,see))*position.x*wide;
vAt=vec3(position.x*wide,t,wide);
vSeed=aBeam.x*7.3+aBeam.y*2.1;
float lives=1.-smoothstep(.02,.75,s.y);
lives*=s.y>.02&&s.y<.75?step(.45,h1(vec2(floor(uT*26.),aBeam.x+3.))):1.;
float on=aim.w*lives*mains(from)*mix(.12,1.,uLit[k])*smoothstep(.25,0.,uAway);
if(uBeat.y>0.)on*=1.+1.3*uReach[k].y*beatAt(uReach[k].x);
on*=smoothstep(2.2,5.,distance(cameraPosition,aim.xyz))*smoothstep(1.5,0.,uPlan.w);
on*=1.-pow(abs(dot(way,see)),6.);
vState=vec4(s.x,s.z,pulls,on);
vHand=vec4(0.);
if(uShade[k]>0.){
vec3 beside;
float along=passes(from,to,beside);
vHand=vec4(along,dot(beside,normalize(cross(way,see))),uShade[k],distance(from,to));
}
gl_Position=on>.003?projectionMatrix*viewMatrix*vec4(p,1.):vec4(2.,2.,2.,1.);
}
`,i3=`
${sn}
${bt}
varying vec3 vAt;
varying vec4 vState;
varying float vSeed;
varying vec4 vHand;
const float HAND=${bd.toFixed(2)};
void main(){
float u=vAt.x/vAt.z,t=vAt.y,across=1.-u*u;
float light=sqrt(max(across,0.))*smoothstep(0.,.35,across)*pow(.05/(vAt.z+.02),.55);
float rays=ns(vec2(u*15.+vSeed*9.,uT*.5+vSeed))*.6+ns(vec2(u*34.+vSeed*5.,uT*.8))*.4;
float damp=.8+.4*ns(vec2(vAt.x*4.+vSeed*3.,t*5.+uT*.22));
light*=mix(.25,1.75,smoothstep(.2,.8,rays))*damp;
light*=smoothstep(1.,.80,t)*smoothstep(0.,.01,t);
light+=exp(-t*60.)*pow(max(across,0.),2.)*2.;
if(vHand.z>.004){
float wide=mix(.045,.46,vHand.x),size=HAND/wide,past=(t-vHand.x)*vHand.w;
float round=length(vec2(vAt.x-vHand.y,past)),soft=.08+.10*max(past,0.);
float under=(1.-smoothstep(size-soft,size+soft,abs(u-vHand.y/wide)))*smoothstep(-.02,.04,past);
light*=1.-.96*vHand.z*max(under,1.-smoothstep(HAND-.03,HAND+.02,round));
light+=vHand.z*1.3*exp(-pow((round-HAND)*26.,2.))*smoothstep(.02,-HAND,past)*sqrt(max(across,0.));
}
vec3 tint=mix(working(vState.x),vec3(1.,.55,.16),vState.y);
float runs=.5+.5*sin(t*34.+uT*15.);
light*=mix(.30+.75*min(vState.x,1.)+.35*vState.y,1.9+1.5*runs*runs,vState.z);
gl_FragColor=vec4(tint*light*uHolo*vState.w*.34,0.);
}
`,a3=class{uniforms;mesh;aims=M(8,()=>new q);constructor(e){this.uniforms=e;let t=8*E4,n=new rn(2,1,1,6).translate(0,.5,0),r=n.attributes.position.count,i=new Float32Array(t*r*3),a=new Float32Array(t*r*2),o=[];for(let e=0;e<t;e++){i.set(n.attributes.position.array,e*r*3);let t=[Math.floor(e/E4),e%E4-1];for(let n=0;n<r;n++)a.set(t,(e*r+n)*2);o.push(...Array.from(n.index.array,t=>t+e*r))}n.dispose();let s=new b;s.setAttribute(`position`,new F(i,3)),s.setAttribute(`aBeam`,new F(a,2)),s.setIndex(o),this.mesh=new X(s,new x({...G,side:2,uniforms:{...e,uAim:{value:this.aims}},vertexShader:r3,fragmentShader:i3})),this.mesh.frustumCulled=!1}step(e,t,n){let{uC:r,uMix:i,uForm:a}=this.uniforms,o=!1;this.aims.forEach((s,c)=>{let l=r.value[c],u=c<t,d=s.x===l.x&&s.y===l.y&&s.z===l.z;!d&&s.w===0&&s.set(l.x,l.y,l.z,0);let f=c/Math.max(t-1,1),p=u&&d&&i.value>.62&&a.value*2.2>f*.7+.1;s.w=Y.clamp(s.w+(p?e/e3:-e/t3),0,n3[n]),o||=s.w>0}),this.mesh.visible=o}},o3=.28,s3=.08,c3=.46,l3=.12,u3=1.6,d3=.18,f3=3,p3=e=>o3+s3*(Math.max(e,1)-1);function m3(e){let t=e.nodes.map(({id:t})=>e.links.filter(({from:e,to:n})=>e===t||n===t).length);return t.indexOf(Math.max(...t))}var h3=({def:e,nodes:t})=>e.nodes.every(({id:e})=>t[e].down<=0&&t[e].open<=0),g3=class{uniforms;heart;phase=0;level=0;count=0;course;dying;died=-1;constructor(e,t){this.uniforms=e,this.heart=t}clear(){this.level=0,this.dying=void 0}step(e,t,n,r,i,a){let{uBeat:o}=this.uniforms,s=Number(r&&!this.heart.busy&&h3(t));if(this.level===0){if(s===0)return 1;this.phase=.5,this.plan(t)}let c=e/(s?u3:d3);if(this.level=Math.min(1,Math.max(0,this.level+(s?c:-c))),this.heart.beating)return this.level=0,1;let l=p3(n),u=this.level*(c3+.32*Math.min(1,(n-1)/9));this.phase+=e*l,this.phase>=1&&(this.phase%=1,this.count++,this.plan(t),s&&i(m3(t.def),u)),o.value.set(this.phase/l,u,u>0?1/l:0);let d=this.phase/l;return this.lose(d,1/l,a),1+l3*u*2*Math.min(1,d/.1)*Math.exp(-3.2*d)}plan(e){this.course=Cp(this.uniforms,e,m3(e.def))}lose(e,t,n){let{reach:r,leaves:i,force:a,behind:o,enters:s}=this.course,{uReach:c,uEnds:l}=this.uniforms,u=n=>this.count-Math.ceil((n-e)/t),d=(e,t)=>o[e].some(e=>c.value[e].w>=1)&&u(t)%f3===2?0:a[e];r.forEach((e,t)=>{let n=c.value[t];n.y=d(t,e),n.w<1||n.y>0||u(e)===this.died||(this.died=u(e),this.dying=t)}),s.forEach((e,t)=>l.value[t].z=d(e,i[e]));let f=this.dying;f===void 0||(e-i[f]+t)%t>t/2||(this.dying=void 0,n(f))}},_3=3,v3=1.2;function y3(e){let t=Math.min(1,Math.max(0,(e-_3)/7));return t*t*(3-2*t)}var b3=1.6,x3=7,S3=.13;function C3(e,t,n){let r=Math.min(1,t*2.5),i=r+(e-r)*Math.exp(-Math.max(n,0)/(r>e?b3:x3));return Math.max(i,r)<.01?0:i}var w3=`
${sn}
${_t}
${dn}
uniform float uPx,uStill,uSoaked;
uniform int uDrips;
attribute vec3 aDrop;
varying vec2 vU;
varying vec3 vC;
varying float vHit,vBead;
const float FALL=12.6,SPEED=9.5,HIT=2.4;
const float HANGS=.5,PULL=6.5,RING=.3;
void drip(){
float each=1.7+aDrop.y*.9,clock=uT/each+aDrop.z*40.,round=floor(clock),t=(clock-round)*each;
float pick=h1(vec2(round,aDrop.x*91.)),turn=h1(vec2(aDrop.y*77.,round))*6.2832;
int k=int(pick*float(uStand));
gl_Position=vec4(2.,2.,2.,1.);
if(uStand<1||aDrop.x>uSoaked)return;
vec2 way=vec2(cos(turn),sin(turn)),four=way*way;
way*=inversesqrt(sqrt(dot(four,four)));
vec3 p=unfacing(uMid[k]+vec3(way.x,-1.,way.y)/uBulk[k]);
float fall=max(t-HANGS,0.),low=p.y-.5*PULL*fall*fall,lands=sqrt(2.*max(p.y,0.)/PULL);
vHit=clamp((fall-lands)/RING,0.,1.);
if(vHit>=1.)return;
float away=max(-(viewMatrix*vec4(p,1.)).z,.1),pixel=away/uPx;
float full=smoothstep(0.,HANGS,t),wide=max(.011,pixel*1.25)*mix(.4,1.,full);
float tail=max(PULL*fall*.021*(1.-uStill),wide);
vBead=wide/tail;
p.y=max(low,0.);
vec3 side=normalize(vec3(cameraPosition.z-p.z,0.,p.x-cameraPosition.x));
vec3 q=vHit>0.?p+vec3(vU.x,.06,vU.y*2.-1.)*.2:p+side*vU.x*wide+vec3(0.,(vU.y*2.-1.)*tail,0.);
gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
vec3 light=uCool*.22+uBeam*moonAt(p)*.5+uGlow*uHolo*.75*exp(-max(uMid[k].y-p.y-.5,0.)*.55);
vC=light*smoothstep(1.,3.,away)*min(1.,.019/wide)*mix(1.1+1.6*vBead,1.2*(1.-vHit)*(1.-vHit),step(1e-4,vHit));
}
void main(){
vU=position.xy;
vBead=uStill;
if(gl_InstanceID<uDrips){drip();return;}
float way=uT*SPEED*(.9+.2*aDrop.y)+aDrop.z*200.,round=floor(way/(FALL+HIT));
way-=round*(FALL+HIT);
float turn=aDrop.x*6.2832+round*2.39996,far=sqrt(fract(aDrop.y+round*.618034))*(OCULUS_R-.3);
vec3 p=vec3(OCULUS.x+cos(turn)*far,FALL-way,OCULUS.z+sin(turn)*far);
vHit=clamp((way-FALL)/HIT,0.,1.);
p.y=max(p.y,0.);
vec3 at=facing(p);
float roof=0.;
for(int k=0;k<uStand;k++){
vec2 o=(at.xz-uMid[k].xz)*uBulk[k].xz;
o*=o;
if(dot(o,o)<1.)roof=max(roof,uMid[k].y+1./uBulk[k].y);
}
if(roof>p.y){
vHit=-clamp((way-FALL+roof)/HIT,.001,1.);
p.y=roof;
}
float away=max(-(viewMatrix*vec4(p,1.)).z,.1);
float pixel=away/uPx,wide=mix(max(.005,pixel*.8),max(.034,pixel*1.6),uStill);
vec3 side=normalize(vec3(cameraPosition.z-p.z,0.,p.x-cameraPosition.x));
float tail=mix(vU.y*.42,(vU.y*2.-1.)*wide,uStill);
vec3 q=vHit>0.?p+vec3(vU.x,.06,vU.y*2.-1.)*.24:p+side*vU.x*wide+vec3(0.,tail,0.);
if(vHit<0.)q=p+(side*vU.x+vec3(0.,vU.y,0.))*vec3(.17,.2,.17);
gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
float near=length(p-vec3(clamp(p.x,-3.,3.),3.2,0.));
vec3 light=uCool*.14+uBeam*moonAt(p)*.55+uGlow*uHolo*.5*exp(-near*.8);
float shine=pow(max(dot(normalize(fract(aDrop.yzx*7.)-.5),normalize(cameraPosition-p)),0.),24.);
vC=light*smoothstep(1.5,5.,away)*mix(mix(min(1.,.011/wide),2.6+16.*shine,uStill),1.3*(1.-vHit)*(1.-vHit),step(1e-4,vHit));
if(vHit<0.)vC=light*smoothstep(1.5,4.,away)*2.4*(1.+vHit);
}
`,T3=`
varying vec2 vU;
varying vec3 vC;
varying float vHit,vBead;
float hop(float out_,float high){
float t=-vHit;
return smoothstep(.17,.05,length((vU-vec2(out_*t,high*4.*t*(1.-t)))*vec2(1.,1.15)));
}
void main(){
float a;
if(vHit<0.)a=hop(-.8,.5)+hop(.7,.62)+hop(.18,.85)+smoothstep(.12,.0,vU.y)*smoothstep(1.,.0,abs(vU.x)+vHit)*.6;
else if(vHit>0.)a=smoothstep(.22,.0,abs(length(vec2(vU.x,vU.y*2.-1.))-.12-.66*vHit));
else{
a=(1.-vU.x*vU.x)*smoothstep(0.,.15,vU.y)*smoothstep(1.,.3,vU.y);
vec2 q=vec2(vU.x,vU.y*2.-1.);
float r=length(q);
a=mix(a,smoothstep(1.,.75,r)*(.22+.8*r*r*r+2.2*smoothstep(.34,.05,length(q-vec2(-.28,.38)))),vBead);
}
gl_FragColor=vec4(vC,.7)*a;
}
`,E3=class{most;mesh;drips;constructor(e,n){this.most=n,this.drips=Math.round(n*S3);let r=new Cn;r.setAttribute(`position`,new t([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let a=i(23),o=Float32Array.from({length:(this.drips+n)*3},()=>a());r.setAttribute(`aDrop`,new mn(o,3)),r.instanceCount=1,this.mesh=new X(r,new x({...G,uniforms:{...e,uDrips:{value:this.drips}},vertexShader:w3,fragmentShader:T3,side:2})),this.mesh.frustumCulled=!1}fall(e,t){let n=t>0?this.drips:0;this.mesh.geometry.instanceCount=n+Math.round(this.most*e)}},e6={stands:[[-60,10.4],[-22,11],[16,10.4]],spacing:1.1,block:.82,foot:.05,reader:3.55,pace:[.21,.55,.34],slide:.42},t6=e=>e.toFixed(3),n6=`
uniform float uRan;
float grown(float chain){return uRan*(chain<.5?${t6(e6.pace[0])}:chain<1.5?${t6(e6.pace[1])}:${t6(e6.pace[2])})+chain*.37;}
float slid(float g){float t=clamp(fract(g)/${t6(e6.slide)},0.,1.);return t*t*(3.-2.*t);}
`,r6=`
float chain=floor(aShape.w*.5),g=grown(chain),s=slid(g);
float place=floor((at.y- ${t6(e6.foot)})/${t6(e6.spacing)} +.01);
at.y-=s*${t6(e6.spacing)};
vec3 rise=(high-low)*${t6(e6.spacing/e6.block)}*s;
low=max(low-rise,0.);high=max(high-rise,0.);
vC=vec4(aShape.w,mod(place+floor(g),512.),s,place);
`,i6=([e,t])=>{let n=e*Math.PI/180;return`vec2(${t6(Math.sin(n)*t)}, ${t6(-Math.cos(n)*t)})`},a6=`
bool inTheWay(vec3 p){
vec2 c=${i6(e6.stands[0])};
if(distance(p.xz,${i6(e6.stands[1])})<distance(p.xz,c))c=${i6(e6.stands[1])};
if(distance(p.xz,${i6(e6.stands[2])})<distance(p.xz,c))c=${i6(e6.stands[2])};
return distance(p.xz,c)<2.6&&h1(floor(gl_FragCoord.xy))>=smoothstep(3.4,5.,distance(cameraPosition.xz,c));
}
`,o6=`
vec3 tintOf(float chain){return chain<.5?vec3(.40,.60,1.):chain<1.5?vec3(.28,.95,.88):vec3(.70,.48,1.);}
`,s6=`
${J}
${wt}
${o6}
${a6}
${yv}
uniform float uAlive;
void main(){
float d=reached(vP);
if(d>uWave||inTheWay(vP))discard;
vec3 n=normalize(vN);
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,n,inside);return;}
vec3 light=lightFrom(amounts(vA),vP)+struck(vP,n)+blaze(vP,n)+torch(vP,n)*1.3+caustics(vP,n)*CAUSTICS;
float power=mains(vP),chain=floor(vC.x*.5+.01),link=step(.5,mod(vC.x+.01,2.));
vec3 tint=tintOf(chain),c;
float above=vP.y- ${t6(e6.reader)},read=smoothstep(.25,-.25,above)*mix(.25,1.,uAlive),fresh=smoothstep(7.2,10.4,vP.y);
float scan=exp(-above*above*26.)*(.35+.65*uAlive);
if(link>.5){
c=vec3(.26,.27,.29)*light*(.7+.6*abs(n.x));
c+=power*tint*(.10+.75*read)*smoothstep(.4,1.,1.-abs(vQ.x)/vSize.x*2.);
}else{
float top=step(.7,abs(n.y));
bool front=vQ.z<.002||vQ.z>vSize.z-.002;
vec2 q=top>.5?vec2(vQ.x,vQ.z-vSize.z*.5):vec2(front?vQ.x:vQ.z-vSize.z*.5,vQ.y-vSize.y*.5);
vec2 half_=top>.5?vSize.xz*.5:vec2((front?vSize.x:vSize.z)*.5,vSize.y*.5);
vec2 e=half_-abs(q),w=fwidth(q)+.0005;
float edge=min(e.x,e.y);
float frame=smoothstep(.085+w.x,.085-w.x,edge),groove=smoothstep(.018+w.x,.006,abs(edge-.10));
vec2 k=q/.078,cell=floor(k),g=abs(fract(k)-.5);
float h=h1(cell+vC.y*17.3+(front?0.:41.)),far=smoothstep(.55,1.3,max(w.x,w.y)/.078);
float field=smoothstep(.12,.135,edge)*(1.-top);
float dot_=mix(smoothstep(.40,.30,max(g.x,g.y))*step(.56,h),.28,far);
c=vec3(.105,.112,.13)*(.86+.28*h1(vec2(vC.y,chain)))*light*mix(1.,1.55,frame);
c*=1.-field*(.38+.50*dot_);
c=mix(c,c*.2,groove);
float lit=.20+.85*read+.9*fresh*uAlive;
c+=power*tint*field*dot_*lit*mix(.6,1.3,h);
c+=power*tint*groove*(.34+1.5*read+1.3*fresh*uAlive);
c+=power*tint*scan*(.55+field*dot_*2.6)*(1.-top);
}
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,c6=[bv(r6,n6),s6],l6=`
${J}
${wt}
${o6}
${a6}
${n6}
uniform float uAlive;
varying vec2 vF;
void main(){
float d=reached(vP);
if(d>uWave||inTheWay(vP))discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,normalize(vN),inside);return;}
vec3 n=normalize(vN),stored=bakedAt(vL);
vec3 c=vec3(.085,.09,.10)*(lightFrom(stored,vP)+blaze(vP,n)+torch(vP,n)*1.3+caustics(vP,n)*CAUSTICS);
if(vF.x>-.5){
float chain=floor(vF.y*.5+.001),outside=floor(mod(vF.y+.001,2.)),g=grown(chain),at=fract(vF.x+.001);
vec3 tint=tintOf(chain);
float flare=sin(3.14159*slid(g))*uAlive;
float round_=(floor(vF.x+.001)+at)/4.,done=step(round_,fract(g));
float glow=outside<.5?1.2+2.6*flare:.22+1.5*done;
c+=tint*mains(vP)*glow*mix(.05,1.,uAlive);
c+=vec3(1.,.12,.05)*(1.-uAlive)*mains(vP)*step(.92,at)*(.6+.6*sin(uT*3.1));
}
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,u6=90,d6=`
uniform float uT,uPx,uMains;
attribute vec3 aSeed;
varying float vA;
varying float vDrop;
void main(){
vDrop=step(1.,aSeed.z);
float h=fract(aSeed.z);
vec3 p=position;
float t=fract(uT/2.5+h);
p.y=vDrop>.5?${m.toFixed(1)}*(1.-t*t):mod(p.y-uT*(.03+.05*h),${m.toFixed(1)});
if(vDrop<.5)p.xz+=vec2(sin(uT*.21+h*40.),cos(uT*.17+h*70.))*.35;
float turn=step(fract(sin(floor(uT/2.5+h)*12.9898+aSeed.x*78.233)*43758.5),.30);
vec4 at=viewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*at;
float far=-at.z;
float size=uPx*projectionMatrix[1][1]/max(far,.5);
gl_PointSize=clamp(size*(vDrop>.5?.05:.007+.006*aSeed.y),1.2,vDrop>.5?60.:9.);
vA=(vDrop>.5?turn*.55:.10+.30*aSeed.y)*smoothstep(.6,1.8,far)*smoothstep(26.,8.,far);
if(vDrop<.5)vA*=mix(.25,1.,clamp(uMains/14.,0.,1.));
}
`,f6=`
uniform vec3 uCool,uWarm;
varying float vA,vDrop;
void main(){
vec2 q=gl_PointCoord-.5;
float a=vDrop>.5?smoothstep(.035,.0,abs(q.x))*smoothstep(.5,.1,abs(q.y)):smoothstep(.5,.05,length(q));
vec3 c=vDrop>.5?uCool*.5+uWarm*.06:uCool*.22+uWarm*.10;
gl_FragColor=vec4(c*a*vA,0.);
}
`;function p6(e){let t=i(41),n=new Float32Array(2130),a=new Float32Array(2130);for(let e=0;e<710;e++){let r=t()*Math.PI*2,i=Math.sqrt(t())*(e<u6?3.6:oe-.3);n.set([Math.sin(r)*i,t()*m,Math.cos(r)*i],e*3),a.set([t(),t(),t()*.999+Number(e<u6)],e*3)}let o=new b;o.setAttribute(`position`,new F(n,3)),o.setAttribute(`aSeed`,new F(a,3));let s=new x({...G,uniforms:e,vertexShader:d6,fragmentShader:f6});return new r(o,s)}var m6=Math.cos(24*Math.PI/180),h6=1/512;function g6(e){let t=e.getAttribute(`position`).array,n=e.getIndex().array,r=new Map,i=t.length/3,a=new Uint32Array(i),o=e=>Math.round(e/h6)+32768;for(let e=0;e<i;e++){let[n,i,s]=[t[e*3],t[e*3+1],t[e*3+2]],c=(o(n)*65536+o(i))*65536+o(s),l=r.get(c);l===void 0&&r.set(c,l=r.size),a[e]=l}let s=n.length/3,c=new Float32Array(s*3),l=new Map,u=[],d=(e,n)=>{for(let r of[e,n])u.push(t[r*3],t[r*3+1],t[r*3+2])};for(let e=0;e<s;e++){let[r,o,s]=[n[e*3],n[e*3+1],n[e*3+2]];if(a[r]===a[o]||a[o]===a[s]||a[s]===a[r])continue;let[u,f,p]=[t[r*3],t[r*3+1],t[r*3+2]],[m,h,g]=[t[o*3]-u,t[o*3+1]-f,t[o*3+2]-p],[_,v,y]=[t[s*3]-u,t[s*3+1]-f,t[s*3+2]-p],[b,x,S]=[h*y-g*v,g*_-m*y,m*v-h*_],C=Math.sqrt(b*b+x*x+S*S)||1;c[e*3]=b/C,c[e*3+1]=x/C,c[e*3+2]=S/C;for(let t=0;t<3;t++){let[r,o]=[n[e*3+t],n[e*3+(t+1)%3]],s=a[o]*i+a[r],u=l.get(s);if(u!==void 0&&u>=0){let t=Math.floor(u/3)*3;c[e*3]*c[t]+c[e*3+1]*c[t+1]+c[e*3+2]*c[t+2]<=m6&&d(r,o),l.set(s,-1)}else{let n=a[r]*i+a[o];l.has(n)||l.set(n,e*3+t)}}}for(let e of l.values()){if(e<0)continue;let t=Math.floor(e/3)*3;d(n[e],n[t+(e-t+1)%3])}return u}var _6=`front`,v6=`sky`,y6=({head:e,skin:t}={head:``,skin:``})=>`
${J}
${wt}
${e}
uniform vec3 uOther;
void main(){
if(vP.y<uOther.y*.24&&length(vP.xz)<7.)discard;
float d=reached(vP);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,normalize(vN),inside);return;}
vec3 n=normalize(vN),u,v;
vec2 q=across(vP,n,u,v);
vec3 concrete=texture2D(tConcrete,q*.25).rgb-.5;
float tone=concrete.g,wide=texture2D(tConcrete,q.yx*.061+.37).g-.5;
vec2 bump=concrete.rb;
vec3 bumped=normalize(n+(u*bump.x+v*bump.y)*1.9);
float damp=smoothstep(1.6,0.,vP.y+wide*3.)*.35+smoothstep(8.5,12.,vP.y+wide*5.)*.3*(1.-uWell);
if(uWell>.5&&abs(n.y)<.5)damp=.42*smoothstep(.45,.85,ns(vec2(atan(vP.x,vP.z)*9.,vP.y*.13))*.6+ns(vec2(atan(vP.x,vP.z)*31.,vP.y*.21))*.4)+smoothstep(1.4,.1,vP.y)*.35;
vec3 albedo=vec3(.36,.35,.335)*clamp(1.+tone*2.1+wide*1.3,.15,1.8)*(1.-damp);
${t}
vec3 c=albedo*(relit(bakedAt(vL),n,bumped)+caustics(vP,bumped)*CAUSTICS+blaze(vP,bumped)+torch(vP,bumped));
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,b6=`
${J}
${wt}
void main(){
float d=reached(vP);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,normalize(vN),inside);return;}
vec3 n=normalize(vN),u,v;
vec2 q=across(vP,n,u,v);
vec3 c=vec3(.11,.115,.12)*(.7+texture2D(tConcrete,q*.4).g*.6)*lightFrom(bakedAt(vL),vP);
c+=vec3(.11,.115,.12)*(caustics(vP,n)*CAUSTICS+blaze(vP,n)+torch(vP,n));
if(n.y<-.7){
float r=length(vP.xz),a=atan(vP.x,vP.z);
vec2 cell=vec2(r/.115,a*floor(r/.115+.5)*1.2);
float dot_=smoothstep(.30,.12,length(fract(cell+.5)-.5));
float run=.55+.45*sin(uT*1.6-a*3.+r*2.);
c+=uGlow*uHolo*dot_*run*2.4*mains(vP);
}
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,x6=rt(),S6=rt(`
attribute vec2 aPanel;
varying vec2 vF;
${ht}
`,`
vF=aPanel/512.;
`,`
if(leftOut(position,6.3))gl_Position=NOWHERE;
`),C6=`
${J}
${wt}
uniform float uCount;
varying vec2 vF;
void main(){
float d=reached(vP);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,normalize(vN),inside);return;}
vec3 n=normalize(vN);
vec3 stored=bakedAt(vL);
vec3 c=vec3(.10,.105,.11)*(lightFrom(stored,vP)+blaze(vP,n)+torch(vP,n)*1.6);
if(vF.x>-.5){
float unit=.135,slot=min(floor(vF.x),3.),across_=(fract(vF.x)-.5)*.9;
float bay=floor(atan(vP.x,-vP.z)/.314159+.5);
float id=bay*4.+slot+40.;
float row=floor(vF.y/unit),fy=fract(vF.y/unit);
float frame=max(step(.375,abs(across_)),step(3.5,vF.y));
float groove=smoothstep(0.,.2,fy)*smoothstep(1.,.8,fy);
c*=mix(.35+.9*groove*(.6+.8*h1(vec2(row,id))),1.5,frame);
vec3 r=reflect(normalize(vP-cameraPosition),n);
c+=lightFrom(stored*vec3(.2,.8,1.),vP)*pow(max(1.-abs(r.y),0.),6.)*.05*groove;
vec4 s=uN[int(mod(id,uCount))];
if(frame<.5){
vec2 grid=vec2((across_+.375)/.075,vF.y/unit);
vec2 cell=floor(grid),cu=fract(grid)-.5;
float h=h1(cell+id*17.);
float blink=step(.42,h1(vec2(floor(uT*(1.+s.x*7.)+h*31.),h*97.)));
float lamp=smoothstep(.24,.10,length(cu*vec2(1.,unit/.075)));
float near=smoothstep(40.,12.,length(cameraPosition-vP));
vec3 lc=mix(mix(vec3(.45,.75,1.),vec3(1.,.72,.38),step(.7,fract(h*13.))),vec3(1.,.55,.16),s.z);
float place=step(cell.x,2.+floor(h1(vec2(cell.y,id))*3.))*step(.35,h1(vec2(cell.y*3.1,id)));
c+=mains(vP)*lc*step(.45,h)*place*(lamp*near*3.+(1.-near)*.10)*(.12+.88*blink)*(.35+s.x*.8)*(1.-s.y);
float alarm=step(.975,h1(cell*1.7+id))*s.y*(.55+.45*sin(uT*5.));
c+=vec3(1.,.16,.06)*alarm*(lamp*near*5.+(1.-near)*.4);
}
}
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,w6=`
attribute vec3 aLit;
varying vec3 vP,vA;
void main(){
vP=position;
vA=aLit;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`,T6=`
${J}
varying vec3 vP,vA;
void main(){
float d=reached(vP);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=vec4(.11,.22,.48,1.2);return;}
vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
vec3 c=lightFrom(amounts(vA),vP)*(.10+.22*pow(abs(n.y),2.))+(blaze(vP,n)+torch(vP,n))*.12;
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,E6=`
attribute vec3 aLit;
attribute vec2 aSprite,aLeaf;
uniform float uT;
uniform float uNear;
varying vec3 vP,vA;
varying vec2 vS;
varying float vTone,vThere,vShade;
void main(){
vP=position;
vP+=vec3(sin(uT*.9+position.z*1.7+position.y),0.,cos(uT*.7+position.x*1.9))*.035*aLeaf.y;
vA=aLit;
vS=aSprite;
vTone=aLeaf.x;
gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
vThere=vShade=1.;
if(vP.z>4.&&vP.y<8.&&length(vP.xz)<10.6&&length(vP.xz)>7.5){
vec2 at=abs(gl_Position.xy)/max(gl_Position.w,.01);
vThere=uNear*smoothstep(.64,.84,at.x)*smoothstep(2.2,3.,gl_Position.w)*smoothstep(8.,6.5,gl_Position.w);
vec4 middle=projectionMatrix*viewMatrix*vec4(0.,3.2,0.,1.);
vThere*=smoothstep(.6,.76,abs(gl_Position.x/gl_Position.w-middle.x/middle.w));
vThere*=smoothstep(-.15,.4,gl_Position.y/gl_Position.w+(at.x-.64)*1.5);
vShade=.16;
if(uNear<.5)gl_Position=vec4(0.,0.,-2.,1.);
}
}
`,eb=`
${J}
uniform sampler2D tLeaves;
varying vec3 vP,vA;
varying vec2 vS;
varying float vTone,vThere,vShade;
void main(){
if(reached(vP)>uWave||drawing(vP)>0.)discard;
vec2 uv=vec2(vS.x*.5,vS.y);
float cut=texture2D(tLeaves,uv+vec2(.5,0.),-.7).r;
float a=(cut-1.2+.78*vThere)/max(fwidth(cut),.06)+.5;
if(a<.35||vThere<.02)discard;
float tone=texture2D(tLeaves,uv).r*vTone;
vec3 albedo=mix(vec3(.018,.040,.012),vec3(.30,.40,.075),tone*tone);
vec3 a3=amounts(vA)*vec3(1.3,3.2,1.2);
vec3 c=albedo*(lightFrom(a3,vP)+blaze(vP,normalize(uBlaze.xyz-vP))*.8+torch(vP,normalize(uTorchAt-vP))*.9);
gl_FragColor=vec4(fog(c*vShade,vP,cameraPosition),clamp(a,0.,1.));
}
`,tb=`
${ht}
attribute vec3 aLit;
attribute vec4 aPaint;
varying vec3 vP,vA;
varying vec4 vC;
void main(){
vP=position;
vA=aLit;
vC=aPaint;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
if(leftOut(position,13.3))gl_Position=NOWHERE;
}
`,nb=`
${J}
varying vec3 vP,vA;
varying vec4 vC;
void main(){
float d=reached(vP);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=vec4(.11,.22,.48,1.2);return;}
vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
vec3 c=vC.rgb*(lightFrom(amounts(vA),vP)*(.62+.5*max(n.y,0.))+blaze(vP,n)+torch(vP,n));
if(vC.a>0.){
vec3 shine=uWell>.5?vec3(wellPower(vP.y)*(length(vP.xz)>5.1?awake(vP.y):1.))
:length(vP.xz)>13.3&&vP.z<0.?behindDoor(vP)*1.5:vec3(mains(vP));
c=vC.rgb*vC.a*shine*1.7;
}
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,rb=`
${ht}
attribute vec3 aPlace;
attribute vec4 aShape;
attribute float aRank;
attribute vec4 aLow,aHigh;
uniform float uFiled;
varying vec3 vP,vN,vA,vQ;
varying vec2 vL;
varying vec4 vC;
void main(){
float out_=smoothstep(0.,1.,clamp((uFiled-aRank)/14.,0.,1.));
vec2 way=vec2(sin(aShape.z),-cos(aShape.z)),side=-vec2(way.y,-way.x);
vP=aPlace+vec3(side.x,0.,side.y)*position.x*aShape.x+vec3(0.,position.y*aShape.y,0.);
vP.xz+=way*(position.z*.40-out_*.17);
vN=vec3(side.x,0.,side.y)*normal.x+vec3(0.,normal.y,0.)+vec3(way.x,0.,way.y)*normal.z;
vA=mix(aLow.rgb,aHigh.rgb,position.y);
vL=vec2(0.);
vQ=vec3(position.x*aShape.x,position.y*aShape.y,position.z);
vC=vec4(aShape.xy,aShape.w+fract(aRank*.618)*.9,out_);
gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
if(leftOut(aPlace,6.3))gl_Position=NOWHERE;
}
`,ib=`
${J}
${wt}
varying vec3 vA,vQ;
varying vec4 vC;
vec3 cloth(float kind){
if(kind<.5)return vec3(.30,.205,.115);
if(kind<1.5)return vec3(.135,.14,.14);
if(kind<2.5)return vec3(.15,.042,.030);
if(kind<3.5)return vec3(.045,.080,.058);
if(kind<4.5)return vec3(.040,.060,.100);
return vec3(.40,.34,.25);
}
void main(){
float d=reached(vP);
if(d>uWave)discard;
vec3 n=normalize(vN);
float kind=floor(vC.z),h=fract(vC.z)/.9;
vec2 q=vQ.xy,half_=vC.xy*vec2(.5,1.);
float front=step(vQ.z,.001),edge=min(half_.x-abs(q.x),min(q.y,half_.y-q.y));
float inside=drawing(vP);
if(inside>0.){
float inked=front*(1.-smoothstep(0.,fwidth(edge)*1.5,edge));
gl_FragColor=paper(vP,n,inside)+vec4(.30,.48,.80,0.)*inked;
return;
}
vec3 albedo=cloth(kind)*(.72+.5*h);
float narrow=step(vC.x,.215),soft=fwidth(q.y)*.8+.001;
vec2 label=narrow>.5?vec2(vC.x*.32,.062):vec2(min(vC.x*.30,.10),.042);
vec2 at=q-vec2(0.,half_.y*(narrow>.5?.72:.64));
vec2 in_=label-abs(at);
float tag=front*smoothstep(-soft,soft,min(in_.x,in_.y));
float lines=smoothstep(.35,.5,abs(fract(at.y*46.)-.5))*step(abs(at.x)+h*.02,label.x*.76)*smoothstep(.02,.006,fwidth(at.y));
float hole=front*(1.-narrow)*smoothstep(.020+soft,.020-soft,length(q-vec2(0.,half_.y*.27)));
float bands=front*narrow*step(.90,abs(sin(q.y*21.)));
albedo*=1.-.35*bands;
albedo=mix(albedo,vec3(.52,.49,.42)*(1.-.55*lines),tag);
albedo*=1.-.92*hole;
albedo*=.55+.45*smoothstep(0.,.022,edge+(1.-front)*.05);
albedo*=mix(1.,.55,(1.-front)*smoothstep(0.,.5,vQ.z));
vec3 light=lightFrom(amounts(vA),vP)+struck(vP,n)+caustics(vP,n)*CAUSTICS;
vec3 c=albedo*(light*(.80+.20*front)+blaze(vP,n)+torch(vP,n));
vec3 shine=vec3(1.,.62,.20)*vC.w;
c+=shine*(tag*(1.-.6*lines)*2.6+front*exp(-length(at)*9.)*.22);
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,ab=`
${ht}
varying vec3 vP;
void main(){
vP=position;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
gl_Position.z-=.0006*gl_Position.w;
if(leftOut(position,6.3))gl_Position=NOWHERE;
}
`,ob=`
${J}
varying vec3 vP;
void main(){
float d=reached(vP);
float a=step(d,uLines)*smoothstep(uWave-2.,uWave+.5,d)*step(uWave,49.);
a+=smoothstep(uPulse-3.,uPulse,d)*step(d,uPulse)*smoothstep(34.,4.,uPulse)*.5;
float tip=smoothstep(uLines-1.5,uLines,d);
vec3 c=vec3(.22,.36,.72)*(.5+tip*2.)*a*exp(-d*.03);
float inked=step(0.,drawing(vP));
gl_FragColor=vec4(c+vec3(.34,.56,.95)*inked*.75,a+inked);
}
`,sb=`
${J}
${tn}
varying vec3 vP;
void main(){
if(uWell>.5){
if(reached(vP)>uWave)discard;
vec2 q=vP.xz*.85+(vec2(ns(vP.xz*.6+uT*.2),ns(vP.xz*.6-uT*.23))-.5)*1.6;
float a=abs(ns(q+uT*vec2(.21,.30))-ns(q*1.07+7.3-uT*vec2(.25,.16)));
vec3 light=uCool*.10+(uCool*.26+uBeam*.12)*pow(1.-a,12.)+uCool*.55*exp(-dot(vP.xz,vP.xz)*.16);
light+=uWarm*.07*smoothstep(.5,.1,abs(length(vP.xz+(a-.5)*.5)-3.6));
gl_FragColor=vec4(light*mix(.22,1.,smoothstep(2.,20.,vP.y-cameraPosition.y)),1.);
return;
}
if(uWave<14.||drawing(vP)>0.)discard;
vec3 ray=normalize(vP-cameraPosition);
vec3 c=heavens(ray,cloudAt(cameraPosition,ray));
gl_FragColor=vec4(c*(1.+5.*uFlash)*smoothstep(14.,30.,uWave),1.);
}
`,cb={boxes:[rb,ib]},lb={archive:cb,dispatch:{racks:y4,boxes:x4},station:{racks:T4,boxes:w4},vault:{racks:l6,boxes:c6},workshop:{walls:oy,racks:sy,boxes:ly}};function ub(e,{x:t,y:n,z:r}){let i=e.getObjectByName(_6);i&&(i.visible=Math.hypot(t,r)<13.2||r<0||n>12)}function db(e,t){let n=e.getObjectByName(v6);n&&(n.visible=!t)}function fb(e,n,r){let{parts:i,textures:a}=n,o={...e,...a},s=(e,t,n={})=>new x({side:2,uniforms:o,vertexShader:e,fragmentShader:t,...n}),c=lb[r]??cb,l=!i.front,u=l?new te(oe,40).rotateX(Math.PI/2).translate(0,m,0):new te(7,24).rotateX(Math.PI/2).translate(0,14.4,-1.5),d=new X(u,s(ab,sb));d.name=v6;let f=s(x6,y6(c.walls)),p=[new X(i.room,f)];if(i.front){let e=new X(i.front,f);e.name=_6,p.push(e)}let h=new Tt;h.add(new X(i.racks,s(S6,c.racks??C6)),...p,...i.rig?[new X(i.rig,s(x6,b6))]:[],new X(i.metal,s(w6,T6)),new X(i.props,s(tb,nb)),...i.plants?[new X(i.plants,s(E6,eb,{alphaToCoverage:!0}))]:[],...n.filing?[new X(n.filing.geometry,s(...c.boxes))]:[],d,...l?[p6(e)]:[],new gt(function(e){let n=new t(e.flatMap(g6),3);return new b().setAttribute(`position`,n)}([i.room,...i.rig?[i.rig]:[],i.racks]),new x({...G,uniforms:e,vertexShader:ab,fragmentShader:ob})));for(let e of h.children)e.frustumCulled=!1;return h.children.at(-1).layers.enable(1),h}var pb=1.25,mb=2.75,hb=1.12,gb=1.5,_b=3.2,vb=new K(0,h-.3,2.9),yb=84,bb=68,xb={wide:{at:[21.6,18.4],look:[14.9,-5],fov:50,lift:0},tall:{at:[25.5,24.5],look:[15.4,-5],fov:62,lift:.1},side:{at:[21.6,18.4],look:[14.9,-5],fov:46,lift:0}},{lerp:Sb,degToRad:Cb,smoothstep:wb}=Y,Tb=new K(0,1,0),Eb=()=>new be(...[0,1,2,3].map(()=>new K)),e8=class{hovered=0;fallen=0;pace=1;down=Eb();out=Eb();start=new r2;steep=new en;matrix=new st;target=new K;constructor(){this.steep.setFromEuler(new et(-Cb(yb),0,0,`YXZ`))}hurry(){this.pace=_b}get hit(){return this.fallen>=hb}get over(){return this.fallen>=mb}get since(){return this.fallen}step(e,t){let n=e*this.pace,r=this.fallen;return this.hovered+=n,(this.fallen>0||t&&this.hovered>=pb)&&(this.fallen+=n),this.hit?Math.min(this.fallen-hb,this.fallen-r)*gb:0}stand(e,t,n){let{start:r,down:i,out:a,matrix:o,target:s,steep:c}=this,l=xb[t],u=1-Math.exp(-this.hovered*.22);r.position.set(0,l.at[0]-u*.7,l.at[1]-u*1.6),s.set(0,...l.look),r.turn.setFromRotationMatrix(o.lookAt(r.position,s,Tb));let d=Math.min(1,this.fallen/mb),f=d<.45?.5*(d/.45)**2.1:1-.5*((1-d)/.55)**2.35;if(f<.5){let e=f*2;i.v0.copy(r.position),i.v1.lerpVectors(r.position,vb,.35).setY(r.position.y+.8),i.v2.copy(vb).add(s.set(0,5.2,.5)),i.v3.copy(vb),i.getPoint(e,n.position),n.turn.slerpQuaternions(r.turn,c,wb(e,.05,.8)),n.fov=Sb(l.fov,bb,wb(e,.2,1)),n.shift=0,n.lift=l.lift*(1-wb(e,0,.6));return}let p=f*2-1;a.v0.copy(vb),a.v1.copy(vb).add(s.set(0,-5.6,1.2)),a.v2.copy(e.position).multiply(s.set(.5,1,.62)),a.v3.copy(e.position),a.getPoint(p,n.position);let m=wb(p,.12,.96);n.turn.slerpQuaternions(c,e.turn,m),n.fov=Sb(bb,e.fov,m),n.shift=e.shift*m,n.lift=e.lift*m}},t8=`
${lh}
uniform float uDrop,uPx;
const float HITS=${hb.toFixed(3)},FROM=${21 .toFixed(1)};
void main(){
float t=max(uDrop-position.x*.075,0.),y=FROM*(1.-t*t/(HITS*HITS));
float away,thin=band(vec3(0.,max(y,0.),0.),vec3(0.,-1.,0.),mix(.032,.004,position.x),uPx,away);
float there=smoothstep(0.,.12,uDrop)*step(uDrop,HITS+.05);
vC=vec4(vec3(.62,.82,1.15)*2.6*(1.-position.x)*thin*there,1.6*there);
}
`;function n8(e){return dh(1,new mn(new Float32Array(1),1),t8,e)}var r8={water:13,fire:13,bolt:15},i8=[.35,.85],a8=12,o8=.3,s8=[255,92,60],c8=[222,236,255],l8=[255,243,219],u8=.42,d8=class{uniforms;spot=new K;pool=new K;constructor(e){this.uniforms=e}read(e,t,n,r,i){let{uN:a,uC:o,uAway:s,uBlaze:c,uBlazeTint:l,uFlash:u,uStrike:d,uTorch:f,uTorchAt:p}=this.uniforms,{spot:m,pool:h}=this,g=[],_=(e,t,a,o=0)=>{if(a<.02)return;let s=-m.applyMatrix4(n.matrixWorldInverse).z;if(s<n.near)return;let c=n.projectionMatrix.elements[5]*i/2/s;m.applyMatrix4(n.projectionMatrix),g.push({x:(m.x*.5+.5)*r,y:(.5-m.y*.5)*i,reach:o||e*c,color:t,power:Math.min(1,a)})},v=f.value;m.set(v.x,v.y,v.z).multiplyScalar(a8).add(p.value),_(0,l8,v.w,o8*i);let y=d.value;m.set(y.x,y.y,y.z);let b=Math.min(1,u.value);_(r8.bolt,c8,b);let x=c.value,{x:S,y:C,z:w}=l.value,T=[S,C,w].map(e=>Math.round(255*(.25+.75*Math.min(1,e))));m.set(x.x,x.y,x.z),_(r8.fire,T,x.w);let E=0;h.set(0,0,0);for(let t=0;t<e;t++){let e=a.value[t].y;E+=e,h.addScaledVector(o.value[t],e)}return E>0&&(m.copy(h.divideScalar(E)).setY(0),_(r8.water,s8,Math.min(1,E)*.9*(1-s.value))),{left:(1-.54*Y.smoothstep(t,...i8))*(1-u8*b),lights:g}}},f8=56,p8=60,m8=`
attribute float aAge;
uniform float uPx,uT,uOn,uSize;
uniform vec3 uTint;
varying vec4 vC;
void main(){
float young=1.-aAge;
vec3 stray=sin(vec3(17.,29.,41.)*aAge*9.+uT*vec3(1.3,1.1,1.7));
vec4 mv=viewMatrix*vec4(position+stray*.11*aAge,1.);
gl_Position=projectionMatrix*mv;
bool head=aAge==0.;
gl_PointSize=max(1.5,(head?.19:.085*young+.02)*uSize*uPx/-mv.z);
vC=vec4(mix(uTint,vec3(1.),.55*young*young),uOn*(head?3.2:1.5*young*young));
}
`,h8=class{mesh;place=new F(new Float32Array(168),3);on={value:0};scale={value:1};owed=0;constructor(e,t){let n=Float32Array.from({length:f8},(e,t)=>t/f8);this.mesh=hm({position:this.place,aAge:new F(n,1)},m8,{uPx:e.uPx,uT:e.uT,uOn:this.on,uSize:this.scale,uTint:{value:t}}),this.mesh.renderOrder=3,this.mesh.visible=!1}set size(e){this.scale.value=e}step(e,t){let{mesh:n,place:r,on:i}=this;if(t&&i.value<.01)for(let e=0;e<f8;e++)t.toArray(r.array,e*3);if(i.value+=(+!!t-i.value)*(1-Math.exp(-e*6)),n.visible=i.value>.01,!n.visible)return void(i.value=0);if(t){this.owed+=e*p8;let n=Math.min(55,Math.floor(this.owed));this.owed-=Math.floor(this.owed),r.array.copyWithin(n*3,0,(f8-n)*3);for(let e=0;e<=n;e++)t.toArray(r.array,e*3);r.needsUpdate=!0}}},g8=4.4,_8=10,v8=.1,y8=.16,b8=.075,x8=2.6,S8=.75;function C8(e){let t=[],n=(r,i,a,o,s)=>{let c=[{x:r,z:i}];t.push({points:c,from:s,left:o});let l=a;for(let t=v8;t<o;t+=v8){if(l+=(e()-.5)*1.25+(a-l)*.35,r+=Math.cos(l)*v8,i+=Math.sin(l)*v8,c.push({x:r,z:i}),o-t<v8*3||e()>y8)continue;let u=e()<.5?-1:1;n(r,i,l+u*(.5+e()*.5),(o-t)*.62,s+t)}};for(let t=0;t<_8;t++)n(0,0,(t+e()*.7)/_8*Math.PI*2,g8*(.55+e()*.45),0);return t}function w8(e){let n=[],r=[],i=[];for(let{points:t,from:a,left:o}of e)t.forEach(({x:e,z:s},c)=>{let l=t[Math.max(0,c-1)],u=t[Math.min(t.length-1,c+1)],d=Math.hypot(u.x-l.x,u.z-l.z)||1,[f,p]=[-(u.z-l.z)/d,(u.x-l.x)/d],m=n.length/3,h=Math.max(0,o-c*v8)/g8;for(let t of[-1,1])n.push(e,s,a+c*v8),r.push(f,p,t,h);c<t.length-1&&i.push(m,m+1,m+2,m+1,m+3,m+2)});let a=new b;return a.setAttribute(`position`,new t(n,3)),a.setAttribute(`aAcross`,new t(r,4)),a.setIndex(i),a}var T8=`
${sn}
${pr}
uniform float uPx,uSince;
attribute vec4 aAcross;
varying float vAcross;
varying vec3 vLight;
void main(){
float a=uStrike.w*2.7;
mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
vec2 flip=vec2(step(.5,fract(uStrike.w))*2.-1.,1.);
vec2 p=uStrike.xz+turn*(position.xy*flip),side=turn*(aAcross.xy*flip);
float away=position.z,width=aAcross.w;
float front=${g8.toFixed(2)}*1.25*(1.-exp(-uSince/${.11.toFixed(2)}));
float there=smoothstep(front,front-.3,away)*step(length(p),${(ue-.05).toFixed(2)});
p+=slopeAt(p)*.35;
vec3 at=vec3(p.x,.03,p.y);
float pixel=-(viewMatrix*vec4(at,1.)).z/uPx,thin=.010+.030*width,wide=max(thin,pixel*1.3)*2.2;
at.xz+=side*aAcross.z*wide;
vAcross=aAcross.z;
float crest=exp(-pow((away-front)*5.,2.))*step(uSince,.5);
float heat=exp(-uSince/(.22+.5*width)),glow=exp(-uSince/(1.2+2.2*width));
vLight=(vec3(.9,.96,1.)*(heat*5.+crest*3.)+vec3(.20,.50,1.)*glow*5.)*there*min(1.,thin/wide*2.2);
vLight*=mix(1.,step(.35,h1(floor(position.xy*9.)+floor(uSince*6.))),smoothstep(.6,2.,uSince));
gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
}
`,E8=`
varying float vAcross;
varying vec3 vLight;
void main(){
float r=abs(vAcross),light=smoothstep(.5,.15,r)+.16*pow(1.-r,2.);
gl_FragColor=vec4(vLight*light,light*step(.02,vLight.b));
}
`,ex=`
${sn}
uniform float uSince;
attribute float aOwn;
varying vec2 vQ;
varying float vThere,vOwn,vHigh;
void main(){
float n=aOwn+floor(uStrike.w*10.),born=.15+2.6*h1(vec2(n,1.))*h1(vec2(n,9.)),age=uSince-born;
float life=2.6+1.7*h1(vec2(n,2.)),t=clamp(age/life,0.,1.);
float a=6.2832*h1(vec2(n,3.)),r=.85*sqrt(h1(vec2(n,4.)));
float size=mix(.28,1.05,sqrt(t))*(.7+.6*h1(vec2(n,5.)));
vec3 c=vec3(uStrike.x+cos(a)*r,.1+1.9*t*(1.6-.6*t),uStrike.z+sin(a)*r);
c.x+=.5*t*t*(h1(vec2(n,6.))-.3)+.10*sin(age*1.3+a);
vQ=position.xy;
vThere=age>0.?smoothstep(0.,.22,t)*pow(1.-t,1.4):0.;
vOwn=aOwn;
vec4 mv=viewMatrix*vec4(c,1.);
mv.xy+=position.xy*size*vec2(.8,1.25);
vHigh=c.y+position.y*size*1.25;
gl_Position=vThere>0.?projectionMatrix*mv:vec4(2.,2.,2.,1.);
}
`,tx=`
${sn}
uniform float uSince;
varying vec2 vQ;
varying float vThere,vOwn,vHigh;
void main(){
float r=dot(vQ,vQ);
if(r>1.)discard;
vec2 q=vQ*vec2(1.9,1.0)+vec2(vOwn*3.7,vOwn*1.3-uSince*.55);
float bend=fbm(q+5.),ridge=1.-abs(fbm(q*1.4+bend*2.2)*2.-1.);
float thick=pow(smoothstep(.62,1.,ridge),2.)*(1.-r)*(1.-r)*smoothstep(0.,.5,vHigh)*vThere;
vec3 light=uCool*.16+uBeam*.05+uGlow*uHolo*.07;
light+=vec3(.24,.50,1.)*.9*exp(-uSince/1.1)*exp(-vHigh*1.4);
light+=vec3(1.,.22,.08)*.16*exp(-vHigh*1.8);
gl_FragColor=vec4(light*thick,0.);
}
`,nx=class{uniforms;random;current;steam;fire=mf();since={value:0};sinceBubble=0;constructor(e,n,r,a=i(83)){this.uniforms=e,this.random=a;let o={...e,uSince:this.since,tWater:n};this.current=new X(w8(C8(a)),new x({...G,uniforms:o,vertexShader:T8,fragmentShader:E8,side:2}));let s=new Cn;s.setAttribute(`position`,new t([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let c=Float32Array.from({length:r},(e,t)=>t);s.setAttribute(`aOwn`,new mn(c,1)),s.instanceCount=r,this.steam=new X(s,new x({...G,uniforms:o,vertexShader:ex,fragmentShader:tx}));for(let e of[this.current,this.steam])e.frustumCulled=!1,e.visible=!1,e.renderOrder=3;this.fire.tint.set(.34,.62,1)}step(e,t,n,r){this.current.visible=t<7*.7,this.steam.visible=t<7;let{fire:i}=this;if(i.power=t<7?Math.exp(-t/.9)*Math.min(1,t/.1):0,n&&(i.power*=.3),!this.steam.visible)return;this.since.value=t;let{x:a,z:o}=this.uniforms.uStrike.value;if(i.at.set(a,.35,o),this.sinceBubble+=e,t>x8||this.sinceBubble<b8)return;this.sinceBubble=0;let s=this.random()*Math.PI*2,c=Math.sqrt(this.random())*S8;r(a+Math.cos(s)*c,o+Math.sin(s)*c)}},rx=new K(1,.3,.06),ix=new K(1,.5,.19),ax=class{uniforms;still;fire=mf();store=-1;constructor(e,t){this.uniforms=e,this.still=t}clear(){this.store=-1,this.fire.power=0,this.uniforms.uSear.value.set(-1,0)}step(e,{def:t,nodes:n},r=!1){let{fire:i,uniforms:a}=this,o=a.uSear.value,s=t.nodes.reduce((e,r,i)=>n[r.id].strain>(n[t.nodes[e]?.id??``]?.strain??0)?i:e,-1);if(s>=0&&(this.store=s),this.store<0)return;let{strain:c,down:l}=n[t.nodes[this.store].id],u=Math.min(1,c/Sr),d=u>o.y?9:l>0?1.6:3;o.set(this.store,this.still||r?u:o.y+(u-o.y)*(1-Math.exp(-e*d))),i.at.copy(a.uC.value[this.store]),i.at.y*=1-a.uN.value[this.store].y*.9,i.tint.copy(rx).lerp(ix,o.y*o.y),i.power=o.y*Math.sqrt(o.y)*.95,u===0&&o.y<.004&&this.clear()}},ox={right:.95,below:.8,ahead:.3},sx=.55,cx=.45,lx=.8,ux=9,dx=.006,fx=[.07,.16],px=12.2,mx=12;function hx(e,t){let n=t.x*t.x+t.z*t.z,r=e.x*t.x+e.z*t.z,i=e.x*e.x+e.z*e.z-px*px,a=r*r-n*i,o=n>1e-6&&a>=0?(Math.sqrt(a)-r)/n:1/0,s=t.y<0?-e.y/t.y:t.y>0?(mx-e.y)/t.y:1/0;return Math.min(Math.min(o>0?o:1/0,s>0?s:1/0),40)}var gx=e=>({x:.62*Math.sin(e*.43)+.14*Math.sin(e*1.1),y:.22+.36*Math.sin(e*.29+.8)}),_x=class{uniforms;calm;power=0;on=0;at=new H;ray=new K;hand=new K;constructor(e,t){this.uniforms=e,this.calm=t}step(e,t,n,r){let{uTorch:i,uTorchAt:a,uT:o}=this.uniforms,s=Y.smoothstep(t,cx,lx);if(s===0&&this.power<.004){this.power=this.on=i.value.w=0;return}let c=this.calm?0:o.value,l=n??gx(c),u=this.on===0||this.calm?1:1-Math.exp(-e*(n?ux:2));this.at.x+=(l.x-this.at.x)*u,this.at.y+=(l.y-this.at.y)*u,this.on+=e,this.power+=(s-this.power)*(this.calm?1:1-Math.exp(-e*10));let d=!this.calm&&this.on>fx[0]&&this.on<fx[1],{ray:f,hand:p}=this,m=r.position,[h,g]=[this.at.x+(this.calm?0:dx*Math.sin(c*5.1)*Math.sin(c*2.3)),this.at.y+(this.calm?0:dx*Math.sin(c*4.3+1)*Math.sin(c*1.9))];f.set(h,g,.5).unproject(r).sub(m).normalize();let _=hx(m,f),v=r.aspect<1?sx:1;p.set(ox.right*v,-ox.below*v,-ox.ahead).applyQuaternion(r.quaternion).add(m),a.value.copy(p),f.multiplyScalar(_).add(m).sub(p).normalize(),i.value.set(f.x,f.y,f.z,d?0:this.power)}},vx=.25,yx=.17,bx=5.5,xx=7.5,Sx=11,Cx=.3,wx=2.3,Tx=22;function Ex(e){return e<0||e>=wx?0:Tx*(1-Math.max(0,e-Cx)/1.9999999999999998)**2.6}var e5=.9,t5=1.7,n5=2.9,r5={x:0,y:3.2,z:0};function i5(e){return e<0||e>=n5?0:e>t5?Tx*(1-(e-t5)/1.2)**2:Tx*Math.min(1,e/e5)**1.8}var a5=class{uniforms;calm;held=!1;open=0;missed=1/0;printing=1/0;at=new H;ray=new K;constructor(e,t){this.uniforms=e,this.calm=t}get shut(){return this.open===0&&this.uniforms.uPlan.value.w===0}print(){return this.calm?Promise.resolve():(this.printing=0,new Promise(e=>setTimeout(e,1020)))}step(e,t,n,r=1/0){let{uPlan:i,uStrike:a}=this.uniforms,o=Number(this.held);this.printing+=e;let s=i5(this.printing);if(s>0&&o===0&&this.open===0){i.value.set(r5.x,r5.y,r5.z,s);return}if(o===0&&this.open===0){let{x:e,y:t,z:n}=a.value;this.missed=r<this.missed||this.missed===1/0?1/0:r;let o=!this.calm&&this.missed===1/0;i.value.set(e,t,n,o?Ex(r):0);return}this.missed=r;let c=this.open===0||this.calm?1:1-Math.exp(-e*Sx);this.held&&this.at.lerp(t,c);let l=this.calm?1/0:this.held?bx:xx;this.open+=(o-this.open)*(1-Math.exp(-e*l)),o===0&&this.open<.01&&(this.open=0);let{ray:u,at:d}=this,f=n.position;u.set(d.x,d.y,.5).unproject(n).sub(f).normalize();let p=hx(f,u);u.multiplyScalar(p).add(f),i.value.set(u.x,u.y,u.z,this.open*p*(n.aspect<1?yx:vx))}},o5=3,s5=class{uniforms;floor;group=new Tt;buildings=[];outside;up=!1;constructor(e,t){this.uniforms=e,this.floor=t}get place(){return this.up?`surface`:this.building}get building(){return this.buildings.at(-1)?.name}has(e){return e===`surface`?!!this.outside:this.buildings.some(t=>t.name===e)}raise(e,t){this.outside=new ge(this.uniforms,e,t,1);let{group:n}=this.outside;return n.visible=!1,this.group.add(n),n}add(e,t){let n=fb(this.uniforms,t,e);return n.visible=!1,this.group.add(n),this.buildings.splice(Math.max(0,this.buildings.length-1),0,{name:e,assets:t,room:n}),n}enter(e){return e===`surface`?this.outside?(this.up=!0,this.uniforms.uSharp.value.fromArray(ct(e).sharp),!0):!1:(this.up=!1,this.put(e))}under(e){e!==this.building&&this.put(e)&&this.uniforms.uSharp.value.fromArray(ct(`surface`).sharp)}put(e){let t=this.buildings.findIndex(t=>t.name===e);if(t<0)return!1;let[n]=this.buildings.splice(t,1);this.buildings.push(n);for(let{room:e}of this.buildings)e.visible=e===n.room;db(n.room,this.open),this.floor.wear(n.assets),this.uniforms.uLightScale.value.copy(n.assets.lightScale);let{lamps:r,ripples:i,sharp:a,boards:o}=ct(e);return this.uniforms.uBoards.value=Number(!!o),this.uniforms.uLampTint.value.fromArray(r),this.uniforms.uRippled.value=i,this.uniforms.uSharp.value.fromArray(a),!0}seenFrom(e){let t=this.buildings.at(-1);t&&(ub(t.room,e),this.show(e.y>12.2&&t.name!==`shaft`))}show(e){if(this.outside&&this.outside.group.visible!==e){this.outside.group.visible=e;for(let{room:t}of this.buildings)db(t,e)}}get open(){return this.outside?.group.visible??!1}indoors(e){let{open:t}=this;this.show(!1),e(),this.show(t)}async revive(){let e=this.buildings.map(({assets:e})=>e);this.outside&&e.push(this.outside.assets),await Promise.all(e.map(e=>e.revive()))}tidy(e){for(;this.buildings.length>o5;){let t=this.buildings.findIndex(({name:t})=>t!==this.building&&!e.has(t));if(t<0)return;this.forget(...this.buildings.splice(t,1))}}forget({assets:e,room:t}){this.group.remove(t),t.traverse(e=>{let{geometry:t,material:n}=e;t?.dispose(),n?.dispose()}),e.dispose()}},c5=3.4,l5=2.5,u5=new K(.45,.75,1),d5=new K(1,.62,.22),f5=new K(1.6,.98,.5).multiplyScalar(2.2),p5=[1.8,8],m5=new K(.1,.19,.42),h5=1.2,g5=6,_5=.01,v5=600,y5=1.1,b5=20,x5=2.4,S5=.22,C5={wide:1.14,tall:.86,side:.9},w5=6,T5={x:0,y:0,wide:0,tall:0,dx:0,dy:0},E5=3.6,e7=5,t7=18,n7=4,r7=7e-4,i7=(e,t,n)=>{let r=Y.clamp((e-t)/(n-t),0,1);return r*r*(3-2*r)},a7=[[.3,.25,.68],[-.35,.1,.8],[.1,-.3,.95],[-.15,.35,1.2]],o7=2,s7=.3,c7=.08,l7=.12,u7=new Set([`service`,`store`,`queue`]),d7=4.5,$=(e,t)=>1-Math.exp(-e*t),f7=()=>new Promise(e=>setTimeout(e));function p7(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``)}var m7=[`hall`,`hall`],h7=8.4,g7=1.4,_7=1.7,v7=1.5,y7=.6,b7=.3,x7=45,S7=.8;async function C7(e,t){let{width:n,height:r}=t,i=new Uint8ClampedArray(n*r*4);try{await e.readRenderTargetPixelsAsync(t,0,0,n,r,i)}finally{t.dispose()}return createImageBitmap(new ImageData(i,n,r),{imageOrientation:`flipY`})}var w7=class{options;renderer;scene=new Se;camera=new p(46,1,.4,90);uniforms=ne();air=new ol;floor;surroundings;architecture;post;governor;lamps;shock;projectors;shade;rain;storm;scar;sear;charge;knot;other;whirl;heart;pulse;swell=1;crowd;gates;blaze;torch;shines;night=0;outgrown=!1;blueprint;spark;answer;quality;world;view;focus=new Set;traced;near=new Set;riding;carried;rides=0;inside;pouring;mending;squeezing;comparing=!1;mends=M(8,()=>new cv);sinceRipple=0;recalled;story;arrival;tempo=1;halted=!1;still;moment=new K;returning={seconds:0,side:1};press=0;sinceDrop=0;sinceDrip=0;supply=1;sinceLeft=0;width=1;height=1;layout=`wide`;hidden=0;rig;trip;fall;falling;passage;prepared=new Set;nearby=[];wish;blink;leftFrom;stands={start:new r2,end:new r2,now:new r2};orbit;target=new K;before=new K;cut={shift:0,lift:0};mouse={x:0,y:0,sx:0,sy:0};pointer=new H;pointing=!1;raycaster=new A;plane=new ae(new K(0,0,1),0);ground=new ae(new K(0,1,0),0);scratch=new K;labels=[];names=[];packet=new K;reply=new K;gaze=new K;iris;cutter=new fg(e=>(e.facing.length===2e4?this.plinths:this.relay).deliver(e));project;plinths;workshop;lit=[];held;relay=new lg((e,t)=>this.cutter.order({name:e,art:t,count:this.quality.particles}),(e,t)=>{this.architecture.place(e,t),this.statue=t.info.size,this.workshop.make(!0)});statue;words=0;last=0;frames=0;pace=new p_;attention=new m_;sky=ft(0);travel=0;intro=0;drawn=0;dressed=!1;roofLit;warm=!1;mirrored=!1;overruns=new Map;effort=.35;request=0;lost=!1;ready=!1;wanted=!0;constructor(e){this.options=e;let{canvas:t,coarsePointer:n,reducedMotion:r}=e;this.world=e.world,this.view=e.view,this.orbit=new o_(r),this.renderer=new Sc({canvas:t,antialias:!1,powerPreference:`high-performance`}),this.renderer.setClearColor(131844,1);let i=p7(this.renderer.getContext()),a=f1(i,n),o=t0(i);this.quality=g1(a,o),this.governor=new T1(o,e=>{this.quality=g1(a,e),n0(i,e),this.resize()}),this.lamps=new an(this.uniforms.uLamps.value,r),this.floor=new xh(this.uniforms,e.assets),this.surroundings=new s5(this.uniforms,this.floor),this.surroundings.add(e.place,e.assets),this.settle(e.place),this.prepared.add(e.place),this.workshop=new gy(this.uniforms,r),this.plinths=new iy(this.uniforms,e.exhibits,e=>this.cutter.order(e)),this.surroundings.group.add(this.plinths.group),this.wish={place:e.place,seconds:0},this.passage=new p4(this.uniforms,e.assets.textures.tConcrete),this.architecture=new _m(this.uniforms,this.air,this.quality,n?.03:.0215,this.floor.water.surface),this.shock=new E(this.uniforms),this.projectors=new a3(this.uniforms),this.shade=new rf(this.uniforms),this.rain=new E3(this.uniforms,this.quality.rain),this.storm=new nn(this.uniforms);let s=n?9:18;this.sear=new ax(this.uniforms,r),this.charge=new sh(this.uniforms),this.iris=new Eu(this.uniforms),this.scar=new nx(this.uniforms,this.floor.water.surface,s),this.whirl=new lp(this.uniforms),this.heart=new Tp(this.uniforms),this.pulse=new g3(this.uniforms,this.heart),this.knot=new v0(this.uniforms,Math.round(this.quality.packets*.6),r),this.other=new vv(this.uniforms,Math.round(this.quality.packets*.4),r),this.crowd=new ph(this.uniforms,Math.round(this.quality.dust*.24)),this.gates=new ag(this.uniforms,Math.round(this.quality.dust*.3),r),this.blaze=new Cf(this.uniforms,r),this.torch=new _x(this.uniforms,r),this.shines=new d8(this.uniforms),this.blueprint=new a5(this.uniforms,r),this.spark=new h8(this.uniforms,u5),this.answer=new h8(this.uniforms,d5),this.post=new l1(this.uniforms,this.quality,this.renderer.extensions.has(`EXT_color_buffer_float`)),this.scene.add(this.surroundings.group,this.passage.group,this.floor.mesh,this.architecture.group,this.projectors.mesh,this.rain.mesh,this.storm.mesh,this.charge.mesh,this.scar.current,this.scar.steam,this.knot.mesh,this.knot.ring,this.other.knot.mesh,this.crowd.mesh,this.gates.iris,this.gates.sparks,this.spark.mesh,this.answer.mesh),e.roof&&(this.surroundings.raise(e.roof,e.assets.textures.tConcrete),this.prepared.add(`surface`),a!==`low`&&o<h1&&(this.surroundings.enter(`surface`),this.fall=new e8,this.falling=n8(this.uniforms),this.falling.visible=!0,this.scene.add(this.falling)));let c=[this.surroundings.group,this.passage.group,this.floor.mesh];for(let e of this.scene.children)c.includes(e)||e.traverse(e=>e.layers.set(2));this.uniforms.uWell.value=Number(this.below),this.resize(),this.rig=new gn(ot(this.view,this)),new ResizeObserver(()=>{this.request?this.outgrown=!0:this.resize()}).observe(t),addEventListener(`pointermove`,e=>this.point(e),{passive:!0});for(let e of[`pointermove`,`pointerdown`,`keydown`,`scroll`,`focus`])addEventListener(e,()=>this.attention.notice(performance.now()),{passive:!0});addEventListener(`pointerup`,e=>e.pointerType===`touch`&&this.rest());for(let e of[`pointerdown`,`keydown`,`wheel`])addEventListener(e,()=>{this.fall?.hurry(),this.leftFrom&&this.trip?.hurry()},{passive:!0});addEventListener(`pointercancel`,()=>this.rest()),document.documentElement.addEventListener(`pointerleave`,()=>this.rest()),t.addEventListener(`webglcontextlost`,()=>{this.lost=!0,this.halt(),e.onLabels(this.labels,!1)}),t.addEventListener(`webglcontextrestored`,async()=>{await this.surroundings.revive(),this.lost=!1,this.resize(),this.wanted&&this.resume()});let l=e.roof&&this.lightRoof(e.roof);this.roofLit=(this.fall&&l)??Promise.resolve(),this.build(),this.dress()}get waiting(){return this.warm&&this.dressed?!1:this.options.reducedMotion||this.intro>=S7}async dress(){await this.roofLit,await this.options.assets.dress(e=>(this.renderer.initTexture(e),f7())),this.dressed=!0,this.open(),this.options.place===`workshop`&&this.plinths.prepare()}async lightRoof(e){let t=new Promise(e=>setTimeout(e,h5*1e3,!0)),n=e.dress(e=>(this.renderer.initTexture(e),f7()));await Promise.race([n,t])&&this.fall&&this.land()}land(){this.fall=void 0,this.uniforms.uDrop.value=this.uniforms.uVeil.value=0,this.falling&&(this.falling.visible=!1),this.moveTo(this.surroundings.building)}furnish(e){let{uFiled:t,uCrowd:n,uRan:r,uAlive:i}=this.uniforms,{nodes:a,waiting:o}=this.world,s=this.surroundings.building,c=Y.clamp((this.options.load()-1)/7,0,1);n.value+=(c-n.value)*$(e,.9);let l=o*10*(s===`station`?8:1),u=s===`dispatch`?h4(n.value):l;t.value+=(u-t.value)*$(e,3.5);let{runsOn:d,hurry:f=0}=ct(s),p=d.some(e=>(a[e]?.down??0)>0);i.value+=(Number(!p)-i.value)*$(e,2.2),this.options.reducedMotion||(r.value+=e*i.value*(1+f*n.value))}get shared(){return this.options.assets.shared}has(e){return this.surroundings.has(e)}async prepare(e,t){if(this.has(e))return t.dispose();let n=e===`surface`?this.surroundings.raise(t,this.options.assets.textures.tConcrete):this.surroundings.add(e,t);e===`workshop`&&this.plinths.prepare(),this.tidy(e);let r=()=>!n.parent;if(await t.whole,await t.dress(e=>(r()||this.renderer.initTexture(e),f7())),r())return;let i=this.camera.clone();i.layers.enableAll(),this.renderer.setRenderTarget(this.post.main);let a=e===`workshop`?this.plinths.group.children:[],o=[...n.children,...a,...this.passage.group.children];await Promise.all(o.map(e=>this.renderer.compileAsync(e,i,this.scene)));for(let e of o)r()||await this.prime(e,i);r()||this.prepared.add(e)}tidy(e){let{view:t,trip:n,blink:r}=this,i=new Set([`hall`,...this.nearby,...t.places??[]]);for(let t of[n?.from,n?.to,r?.to,e])t&&i.add(t);this.surroundings.tidy(i);for(let e of this.prepared)this.surroundings.has(e)||this.prepared.delete(e)}get below(){return this.here===`shaft`}get aloft(){return this.here===`surface`}get roof(){return this.aloft||this.trip instanceof i4}moveTo(e){this.here!==e&&(this.mirrored=!1,(e===`shaft`||e===`surface`)&&this.leave(),e===`surface`&&this.below&&this.surroundings.under(`hall`),this.settle(e),this.uniforms.uWell.value=Number(this.below),this.warm&&this.showSystem(),this.tidy())}settle(e){this.surroundings.enter(e),this.options.canvas.dataset.in=e}showSystem(){this.camera.layers.enableAll(),this.below&&this.camera.layers.disable(2)}get here(){return this.surroundings.place}open(){this.options.reducedMotion&&!this.waiting&&(this.intro=this.drawn=9)}async build(){let{renderer:e,scene:t,camera:n,post:r,floor:i}=this;this.warm=!1,n.layers.set(1),await f7();let a=[];t.traverse(e=>`material`in e&&a.push(e));let o=a.filter(e=>e.layers.test(n.layers));e.setRenderTarget(r.main);let s=o.map(r=>e.compileAsync(r,n,t));s.push(r.compile(e),this.roofLit),await f7(),e.setRenderTarget(r.main);let[c,l]=[!0,!1].map(e=>a.filter(t=>t.visible===e)),u=c.map(r=>e.compileAsync(r,n,t));u.push(i.water.compile(e));let d=l.map(r=>e.compileAsync(r,n,t));await f7(),this.architecture.empty&&this.architecture.show(this.world.def,this.layout,!1),await Promise.all(s);for(let t of r.passes(e))t(),await f7();this.ready=!0,this.wanted&&this.resume();for(let e of this.options.ahead)await f7(),this.architecture.prepare(e,this.layout);await Promise.all(u);let f=n.clone();f.layers.enableAll();let{late:p,whole:m}=this.options.assets,h=e=>Number(p.has(e.geometry));c.sort((e,t)=>h(e)-h(t));for(let e of c)h(e)&&await m,await this.prime(e,f);this.showSystem(),this.warm=!0,this.open(),await Promise.all(d);for(let e of l)await this.prime(e,f)}async prime(e,t){let{renderer:n,post:r,floor:i}=this,a=t=>{let{visible:n}=e;return e.visible=!0,t(),e.visible=n,this.mirrored=!1,f7()};await a(()=>{n.setRenderTarget(r.main),n.render(e,t)}),await a(()=>i.prime(n,e,t))}show(e){let t=e.def!==this.world.def&&!this.options.reducedMotion;if(this.world=e,!this.architecture.empty){for(let e of this.mends)e.level=0;this.trace(void 0),this.leave(),this.knot.clear(),this.other.clear(),this.whirl.clear(),this.heart.clear(),this.pulse.clear(),this.sear.clear(),this.charge.clear(),t&&(this.gates.clear(),this.names.length=this.labels.length=0),this.overruns.clear(),this.architecture.show(e.def,this.layout,t),t&&(this.uniforms.uMix.value=this.uniforms.uPulse.value=0)}}focusOn(e){this.focus=new Set(e)}trace(e){e!==this.traced&&(this.traced=e,this.near=e?ve(this.world.def,e):new Set)}ride(e){this.comparing=!1,this.riding=new Ey(this.world,e),this.rides++}carry(e){this.carried=e&&new e2(e)}enter(e){let t=this.world.def.nodes.find(t=>t.id===e);return!t||!u7.has(t.kind)||this.empty(e)?!1:(this.riding=void 0,this.comparing=!1,this.inside=e,!0)}empty(e){let{down:t,bypassed:n}=this.world.nodes[e];return t>0||n}mend(e){return ei(this.world.nodes[e])?(this.leave(),this.mending=e,!0):!1}squeeze(e){return _r(this.world.nodes[e])?(this.leave(),this.squeezing=this.knot.held=e,!0):!1}leave(){this.riding=this.inside=this.pouring=this.recalled=this.story=void 0,this.mending=this.squeezing=this.knot.held=void 0,this.arrival=this.still=void 0,this.comparing=!1,this.tempo=1}mirror(e){this.other.show(e),e||(this.comparing=!1)}compare(){this.leave(),this.trace(void 0),this.comparing=!0}get shore(){let e=this.scratch.set(0,0,this.comparing?0:c5).project(this.camera);return{x:(e.x*.5+.5)*this.width,y:(.5-e.y*.5)*this.height}}stopTime(){if(this.below||this.aloft)return!1;let{story:e,riding:t,inside:n,pouring:r,mending:i,squeezing:a,comparing:o}=this;if(e)this.still=(e.incident.lastFall(e.at)??e.incident.falls[0]).id;else if(t||n||r||i||a||o)return!1;else this.still=this.midair;return this.still!==void 0}goOn(){this.still=void 0}get midair(){if(this.options.reducedMotion)return;let{def:e,nodes:t}=this.world,{uN:n,uRise:r}=this.uniforms;return(e.nodes.find(({id:e},r)=>{let{y:i}=n.value[r];return t[e].down>0&&Number.isFinite(t[e].down)&&i>.01&&i<.998})??e.nodes.find((e,t)=>r.value[t]<1))?.id}get standing(){return!this.waiting&&!this.lost&&this.intro>=4.6}develop(){return this.blueprint.print()}print(e,t,n){if(!this.standing)return;let{renderer:r,camera:i,uniforms:a,post:o}=this,{width:s,height:c}=this,l=[s,c,this.ratioFor(s,c)],{hidden:u}=this,{uPlan:d,uOther:f}=a,p=d.value.clone(),m=f.value.y;f.value.y=0,this.fit(e,t,n),this.hidden=0,a.uIris.value.y=a.uVeil.value=a.uRush.value.z=0,o.drops.uniforms.uWet.value=0,d.value.set(0,3.2,0,60);let h=or(this.world.def.slug,this),{turn:g,height:_}=this.orbit;this.stand(h,Y.degToRad(h.turn+g),Math.max(.6,h.height+_)),r.setRenderTarget(o.main),r.render(this.scene,i);let{width:v,height:y}=o.main,b=new on(v,y,{depthBuffer:!1}),x=i.position.distanceTo(this.target);o.render(r,i,x,!1,void 0,b);let S=C7(r,b),C=this.world.def.nodes.map((e,t)=>({...this.nameUnder(t),dx:0,dy:0}));return rv(C,this.outlines(),e),d.value.copy(p),f.value.y=m,this.fit(...l),this.hidden=u,this.moveCamera(1e-4),{picture:S,names:C.map(({x:e,y:t,dx:n,dy:r})=>({x:e+n,y:t+r}))}}draft(e){return this.standing?(this.point(e),this.blueprint.held=!0):!1}get drafting(){return this.blueprint.held}finish(){this.blueprint.held=!1}arrive(e){!this.options.reducedMotion&&this.world.nodes[e]&&(this.arrival={id:e,seconds:0},this.rig.jump(this.goal()))}get subject(){let{arrival:e}=this;return e&&wl(e.id,e.seconds,e.next)}recall(e){this.leave(),this.trace(void 0),this.recalled=e.falls[0].id,this.story={incident:e,at:e.seconds,held:!1},this.returning={seconds:0,side:this.rig.pose.turn+this.orbit.turn>2?-1:1},this.uniforms.uPulse.value=0}follows({at:e,tempo:t,held:n}){this.story&&(Object.assign(this.story,{at:e,held:n}),this.options.reducedMotion||(this.tempo=t))}pour(e){this.leave(),this.pouring=e}nodeAt(e,t){let{uForm:n,uMix:r,uAway:i}=this.uniforms;if(this.trip||this.below||this.aloft||n.value<.85||r.value<.85||i.value>.1)return;let a=this.outlines().map(e=>({...e,halfWidth:e.halfWidth*1.3,halfHeight:e.halfHeight*1.3}));return _(a,e,t)}tend(e){let{plinths:t,surroundings:n,options:r,uniforms:i}=this;if(t.group.visible=n.building===`workshop`,!t.group.visible)return;let a=this.relay.shown&&i.uShown.value>.4;t.step(e,a?this.project:void 0,r.reducedMotion),this.workshop.step(e)}listen(e){let{uniforms:t,world:n,trip:r}=this;return e.place=this.here,e.power=(this.below?this.supply:this.lamps.powered/14)*i7(this.intro,3,4.6),e.rain=t.uRain.value,e.under=r instanceof E2?t.uVeil.value:0,e.pace=Math.abs(this.tempo),e.speed=this.travel,e.above=Math.max(0,this.camera.position.y),e.kiln=t.uKiln.value,e.since=this.storm.since,e.system=this.relay.shown&&t.uShown.value>.5||this.below?void 0:n.def.slug,e.services=n.def.nodes.length,n.def.nodes.forEach(({id:r},i)=>{let a=n.nodes[r];e.up[i]=Number(a.down<=0&&!this.heart.asleep(r)),e.strain[i]=.7*uv(n.def.nodes[i],a)+.6*fv(n,r),e.side[i]=Y.clamp(t.uC.value[i].x/7,-.8,.8)}),e}plinthAt(e,t){if(this.here!==`workshop`||this.trip)return;let n=this.height/(2*Math.tan(Y.degToRad(this.camera.fov/2))),r=[];for(let{slug:e,at:t,tall:i,wide:a}of this.plinths.places()){let o=n/t.distanceTo(this.camera.position);t.project(this.camera),t.z>1||r.push({id:e,x:(t.x*.5+.5)*this.width,y:(.5-t.y*.5)*this.height,halfWidth:a/2*o,halfHeight:i/2*o})}return _(r,e,t)}knotAt(e,t){let n=this.knot.reachable;if(n===void 0||this.trip||this.below||this.aloft||this.uniforms.uAway.value>.1)return;let{place:r}=this.knot,i=this.scratch.set(r.x,r.y,r.z),a=this.height/(2*Math.tan(Y.degToRad(this.camera.fov/2))),o=Math.max(26,r.w*a/i.distanceTo(this.camera.position));i.project(this.camera);let s={id:``,x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height,halfWidth:o,halfHeight:o};return _([s,...this.outlines()],e,t)===``?this.world.def.nodes[n].id:void 0}topOf(e){let{y:t,halfHeight:n}=this.outlines().find(t=>t.id===e);return t-n}outlines(){let e=this.height/(2*Math.tan(Y.degToRad(this.camera.fov/2))),t=cr(this.layout);return this.world.def.nodes.map((n,r)=>{let i=this.scratch.copy(this.uniforms.uC.value[r]),a=e*t/i.distanceTo(this.camera.position);i.project(this.camera);let o=n.kind===`queue`,s=(o?.32:.52)*a,c=s*au(this.uniforms.uN.value[r].w);return{id:n.id,x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height-(c-s),halfWidth:(o?.65:.52)*a,halfHeight:c}})}stage({form:e,project:t,art:n,words:r}){this.project=t,this.words=Number(r??0),this.relay.want(e,n)}light(e){e.join()!==this.lit.join()&&this.workshop.make(!1),this.lit=e}turn(e,t,n){t&&this.uniforms.uGait.value.set(t),n&&this.uniforms.uPose.value.set(n),e!==void 0&&this.held!==void 0&&e!==this.held&&this.workshop.make(!1),this.held=e}swing(e,t){this.uniforms.uLash.value.set(e),t&&this.workshop.make(!1)}ship(e,t){this.uniforms.uShip.value.set(e),t&&this.workshop.make(!1)}forget(e,{x:t,y:n}){this.uniforms.uBurnt.value.fromArray(e),this.uniforms.uBurntAt.value.set(t/this.width,1-n/this.height)}get knob(){return this.uniforms.uKnob.value.getComponent(Math.round(this.relay.swap))}see(...e){let t=this.scratch.set(...e).project(this.camera);return{x:(t.x*.5+.5)*this.width,y:(.5-t.y*.5)*this.height}}aim(e){this.view=e}instanceAt(e,t){let n=this.world.def.nodes.findIndex(t=>t.id===e),[{w:r},i]=[this.uniforms.uN.value[n],this.uniforms.uTall.value[n]],a=Array.from({length:Math.max(1,Math.floor(r+.001))},(e,a)=>{let o=this.scratch.copy(this.uniforms.uC.value[n]);return o.y+=su(a,r)[0]*i,Math.abs((.5-o.project(this.camera).y*.5)*this.height-t)});return a.indexOf(Math.min(...a))}lose(e){let t=this.place(e);this.storm.strike(t),this.floor.water.drop(t.x,t.z,this.uniforms.uT.value+P,.8)}drop(e){let t=this.world.def.nodes.find(t=>t.id===e);if(!t)return;let n=he(t,this.layout),r=this.world.nodes[e].down>1&&this.storm.strike(n);r&&t.kind===`store`&&this.lamps.cut();let{x:i,z:a}=n,o=this.uniforms.uT.value,{water:s}=this.floor;if(s.drop(i,a,o+P,1.6),s.drop(i+.4,a+.3,o+P*2,.8),this.options.reducedMotion)return;let{uN:c,uC:l}=this.uniforms,u=this.world.def.nodes.flatMap((t,n)=>t.id!==e&&c.value[n].y>.8?n:[]);this.shock.fall(i,a,u,r?1.2:1),u.forEach(e=>{let t=l.value[e],n=o+k(Math.hypot(t.x-i,t.z-a));for(let[e,r,i]of a7)s.drop(t.x+e*1.6,t.z+r*1.6,n+i*.9,.22)})}recallShock(){if(!this.story||this.options.reducedMotion)return;let{incident:e,at:t}=this.story;this.shock.recall(e.falls.filter(e=>e.at<=t).map(n=>{let{nodes:r}=this.world.def,{x:i,z:a}=he(r.find(e=>e.id===n.id),this.layout),o=r.flatMap(({id:t},r)=>{let i=t===n.id?void 0:e.fateOf(t,n.at);return i&&i.back<0&&i.lay>.5?r:[]});return{x:i,z:a,since:t-n.at,lying:o}}))}holdStorm(){if(!this.story?.held)return;let{incident:e,at:t}=this.story,n=e.lastFall(t),r=n&&this.world.def.nodes.find(e=>e.id===n.id),i=n?t-n.at:1/0,a=this.storm.hold(r&&he(r,this.layout),i);this.lamps.cut(a&&r?.kind===`store`?i:1/0)}surface(e){this.uniforms.uRise.value[e]=0;let{x:t,z:n}=this.uniforms.uC.value[e],r=this.uniforms.uT.value,{water:i}=this.floor;i.drop(t,n,r+mv*.3,1.1);for(let[e,a,o]of a7)i.drop(t+e,n+a,r+mv*o,.4)}pause(){this.wanted=!1,this.halt()}halt(){cancelAnimationFrame(this.request),this.request=0}resume(){if(this.wanted=!0,this.request||this.lost||!this.ready)return;this.last=performance.now(),this.attention.notice(this.last);let e=t=>{this.request=requestAnimationFrame(e);let n=this.attention.on(t,document.hasFocus());this.pace.due(t,this.moving,n)&&(n&&this.warm&&this.governor.frame(t-this.last),this.outgrown&&this.resize(),this.frame((t-this.last)/1e3),this.last=t)};this.request=requestAnimationFrame(e)}frame(e){let t=Y.clamp(e,.001,.05),{uniforms:n,renderer:r,camera:i}=this;this.frames++;let a=Math.min(e,.6);if(this.drawn+=a,this.fall?this.fallOn(a,this.fall):this.waiting||(this.intro+=a),this.options.onFrame(t),!this.story){let e=this.still||this.halted,n=+!e;this.tempo+=(n-this.tempo)*$(t,e?t7:n7),Math.abs(n-this.tempo)<.004&&(this.tempo=n)}n.uStill.value=1-Math.min(1,Math.abs(this.tempo));let o=Y.clamp(t*Math.abs(this.tempo),1e-4,.05),s=this.options.reducedMotion?t*.15:t*this.tempo;n.uT.value=Math.max(0,n.uT.value+s),this.holdStorm(),this.story?this.recallShock():this.shock.step(o);let{since:c,faint:l}=this.storm;this.storm.step(o),this.scar.step(o,c,l,(e,t)=>this.floor.water.drop(e,t,n.uT.value,.22)),this.powerOn(t),this.lookUp(),this.follow(o),this.options.reducedMotion||this.beat(o),this.readWorld(o),this.knot.step(o,this.world),this.other.step(o,this.world,this.layout);let{uOther:d}=n;d.value.x=this.other.level,d.value.z=this.other.alarm,d.value.y+=(Number(this.comparing)-d.value.y)*(this.options.reducedMotion?1:$(o,2.2)),this.sear.step(o,this.world,this.story!==void 0),this.charge.step(o,this.world,this.layout,this.storm.since,this.finger()),!this.options.reducedMotion&&this.whirl.step(o,this.world,this.story)&&this.floor.water.drop(0,0,n.uT.value,1.6),this.gather(o),this.gates.step(o,this.world,this.layout,(e,t)=>this.floor.water.drop(e,t,n.uT.value,.4)),this.blaze.step(o,[this.gates.fire,this.knot.fire,this.sear.fire,this.scar.fire,this.whirl.fire,this.heart.fire,this.charge.fire],this.world,this.layout),this.below&&this.calm(t),this.options.reducedMotion||this.air.step(o);let f=xt(this.view),{uAway:p,uShown:m,uTower:h}=n,g=this.options.reducedMotion?1:$(o,2.6);p.value+=(f-p.value)*g;let _=this.relay.shown?vt(this.view,`lab`):0;m.value+=(_-m.value)*g,this.relay.step(o,this.options.reducedMotion||m.value*p.value<.02),n.uSwap.value=this.relay.swap,this.architecture.turn(this.options.reducedMotion?o*.15:o,this.held);let v=this.relay.shown?.info.parts??[];n.uParts.value.forEach((e,t,n)=>{n[t]=e+((this.lit.length?this.lit.includes(v[t])?1.3:0:1)-e)*(1-Math.exp(-o*5))}),h.value+=(vt(this.view,`about`)-h.value)*g,this.tend(o);let y=this.trip instanceof b2?u(this.trip.door):me(this.view);ir(n.uDoors.value,y,this.options.reducedMotion?9:o),this.furnish(o),n.uNear.value=Number(this.layout===`wide`&&this.quality.softFocus&&!this.trip),this.moveCamera(t),this.goPlaces(t),this.focusLens(t),this.wetLens(t);let{def:b,nodes:x}=this.world,S=(b.nodes.every(e=>x[e.id].down>0)?1:this.lamps.darkness)*i7(this.intro,3,4.6),C=this.below?0:this.whirl.level,w=this.aloft?0:this.pointing?1:1-.8*C;this.night=S*(1-.8*C),this.torch.step(t,S*w,this.pointing?this.pointer:void 0,i),this.projectors.step(o,b.nodes.length,this.layout);let T=this.traced??this.mending??this.squeezing??this.still,E=this.blueprint.held||this.lamps.darkness>.5;if(this.shade.step(t,this.projectors.aims,T||E?void 0:this.finger()),this.blueprint.step(t,this.pointer,i,this.storm.since),!this.options.reducedMotion){let{uRain:e,uSoaked:t}=n,i=this.intro<4.6,a=this.intro>2.6&&!this.below?y3(this.options.load()):0;e.value+=(a-e.value)*$(o,i?2.5:1/v3),t.value=this.quality.rain?C3(t.value,e.value,o):0,this.rain.fall(e.value,t.value),this.floor.water.rain=e.value,this.warm&&this.floor.water.step(r,n.uT.value,o),n.uStir.value=this.floor.water.unrest}this.draw(),this.placeLabels(t)}draw(){let{renderer:e,camera:t,quality:n}=this,{uOther:r}=this.uniforms,i=this.aloft&&!this.fall?g5:n.reflectionEvery;if(this.warm&&(!this.mirrored||this.frames%i===0)){this.mirrored=!0;let{other:n,knot:i}=this;this.floor.close=r.value.y>.02;let a=[this.architecture.dust,this.rain.mesh];n.shows&&a.push(i.mesh,i.ring);let{uSoaked:o}=this.uniforms,s=o.value;o.value=0,this.surroundings.indoors(()=>n.draw(()=>this.floor.reflect(e,this.scene,t,a))),o.value=s}e.setRenderTarget(this.post.main),e.render(this.scene,t);let a=this.below&&!this.trip?h7:t.position.distanceTo(this.target);this.post.render(e,t,a,n.softFocus,this.iris)}get moving(){return this.intro<5||this.uniforms.uMix.value<1||this.uniforms.uFlash.value>.03||this.riding!==void 0||this.inside!==void 0||this.mending!==void 0||this.squeezing!==void 0||this.recalled!==void 0||this.arrival!==void 0||this.still!==void 0||this.press>0||this.heart.beating||!this.blueprint.shut||this.travel>_5}calm(e){let{uFlash:t,uBlaze:n,uWhirl:r,uHolo:i,uDeep:a,uRain:o,uSoaked:s,uMains:c,uAt:l,uT:u}=this.uniforms;t.value=n.value.w=r.value=i.value=a.value=0,o.value=s.value=0;let{def:d,nodes:f}=this.world,p=d.nodes.every(e=>f[e.id].down>0);if(this.supply=p?0:Math.min(1,this.supply+e/v7),c.value=14*this.supply,l.value+=(this.camera.position.y-l.value)*(this.trip?1:$(e,4)),(this.sinceDrip+=e)<_7)return;this.sinceDrip=0;let m=u.value*2.4,h=1+3*Math.abs(Math.sin(u.value*1.3));this.floor.water.drop(Math.sin(m)*h,Math.cos(m)*h,u.value,.35)}powerOn(e){let{uniforms:t,intro:n}=this;t.uLines.value=i7(Math.max(n,this.drawn),0,2.4)*52,t.uWave.value=n>4.4?60:i7(n,.8,4.4)*50;let r=.35+.65*i7(n,1.4,4);this.frames%v5===1&&(this.sky=ft(this.options.hour())),t.uCool.value.fromArray(this.sky.shade).multiplyScalar(r),t.uBeam.value.fromArray(this.sky.beam).multiplyScalar(r);for(let e of[t.uCool.value,t.uBeam.value])e.addScaledVector(ie,t.uFlash.value);let i=this.below?1:this.sky.lamps,a=this.trip instanceof b2?i7(this.trip.legs[0],.2,.55):0,o=i*(this.here===this.trip?.from?1-.87*a:1)*i7(n,3,4.6)*this.flicker(n);t.uNight.value=i7(this.sky.lamps,.92,1),t.uDeep.value=i7(n,3.4,4.6)*this.lamps.powered/14,t.uWarm.value.copy(f5).multiplyScalar(o),t.uForm.value=Y.clamp((n-2)/2.6,0,1),t.uHolo.value=t.uForm.value*(.8+.8*this.effort)*this.swell,t.uPulse.value<60&&(t.uPulse.value+=e*17),t.uMix.value=Math.min(1,t.uMix.value+e/1.7)}lookUp(){let{outside:e}=this.surroundings;if(!e)return;let{uUp:t,uOver:n,uGlow:r,uHolo:i,uWarm:a}=this.uniforms,o=i7(this.drawn,.3,2.4)*(1-i7(this.intro,1.4,3.4));t.value.copy(m5).multiplyScalar(o),t.value.addScaledVector(r.value,i.value*.42).addScaledVector(a.value,.07);let{y:s}=this.camera.position;n.value=this.surroundings.open?i7(s,h-.6,h+2.4):0,e.light(this.sky,this.lamps.powered/14)}flicker(e){return e>4.2||Math.sin(e*41)>-.35?1:.25}place=e=>this.uniforms.uC.value[this.world.def.nodes.findIndex(t=>t.id===e)];lot=e=>hu(this.rides+e*3);above=e=>{let t=this.world.def.nodes.findIndex(t=>t.id===e),{y:n,w:r}=this.uniforms.uN.value[t],{x:i,w:a}=this.uniforms.uGone.value[t];return _u(this.lot(t),r,i,a)*this.uniforms.uTall.value[t]*(1-n)};host(e){let t=this.uniforms.uGuest.value,n=this.world.def.nodes.findIndex(e=>e.id===this.riding?.stays),r=n<0?1:Math.floor(this.uniforms.uN.value[n].w+.001),i;if(r>1){let e=cu(this.lot(n),r),{x:t,w:a}=this.uniforms.uGone.value[n];i=n*9+(e===t&&a>.5?gu(this.lot(n),t,r):e)}i!==void 0&&t.y<.05&&(t.x=i);let a=Number(i!==void 0&&i===t.x);t.y+=(a-t.y)*$(e,9),a===0&&t.y<.004&&(t.y=0)}follow(e){this.inside&&this.empty(this.inside)&&this.leave(),this.riding?.step(e,this.world),this.riding?.over&&this.leave();let t=this.options.reducedMotion?void 0:this.riding,n=t?.at(this.packet,this.place,this.above),r=t?.closing?void 0:n,i=t?.answerAt(this.reply,this.place,this.above);this.host(e),this.spark.step(e,r);let a=this.riding?void 0:this.carriedTo(e);this.answer.size=a?1.8:1,this.answer.step(e,i??a),this.gaze.copy(this.packet),i&&this.gaze.lerp(i,.5)}carriedTo(e){let{carried:t,world:n}=this;if(t&&!this.options.reducedMotion&&t.way.every(e=>n.nodes[e]))return t.step(e),t.at(this.reply,this.place)}gather(e){if(this.options.reducedMotion)return;let t=this.pouring?this.place(this.pouring):void 0;if(this.press=this.crowd.step(e,t),this.sinceDrop+=e,!t||this.sinceDrop<.3)return;this.sinceDrop=0;let n=this.uniforms.uT.value,r=n*2.4,{water:i}=this.floor;i.drop(t.x+Math.sin(r)*.7,t.z+Math.cos(r)*.7,n,this.press*.6)}finger(){if(!(!this.pointing||this.riding||this.inside||this.pouring||this.aloft))return this.raycaster.setFromCamera(this.pointer,this.camera),this.raycaster.ray}ripple(e,t){if(this.sinceRipple+=e,this.sinceRipple<.24)return;this.sinceRipple=0;let n=this.uniforms.uT.value,r=n*3.1;this.floor.water.drop(t.x+Math.sin(r)*.6,t.z+Math.cos(r)*.6,n,.5)}beat(e){let{uniforms:t}=this;this.heart.step(e,this.world,this.story,(e,n)=>{if(this.tempo<=0)return;let{x:r,z:i}=t.uC.value[e];this.floor.water.drop(r,i,t.uT.value,.9*n)})&&this.tempo>0&&(t.uPulse.value=0);let n=this.standing&&t.uMix.value===1&&t.uAway.value<.02,r=this.options.load(),i=e=>(n,r)=>{let{x:i,z:a}=t.uC.value[n];this.floor.water.drop(i,a,t.uT.value,e*r)},a=e=>i(.6)(e,1);this.swell=this.pulse.step(e,this.world,r,n,i(.7),a)}readWorld(e){let{world:t,uniforms:n,focus:r,riding:i,pouring:a}=this,{traced:o,near:s,inside:c}=this;this.mending&&t.nodes[this.mending].down<=0&&(this.mending=void 0);let{mending:l,squeezing:u}=this;u&&!_r(t.nodes[u])&&this.leave();let d=e=>f(e)*(this.heart.asleep(e)?l7:1),f=e=>l||u?1:a?e===a?o7:1:c?e===c?1:c7:i?.closing?i.shines(e)?o7:s7:i?e===i.here?o7:i.passed(e)?1:s7:e===o?o7:o?s.has(e)?1:s7:r.size===0||r.has(e)?1:0,p=$(e,this.heart.beating?12:o?9:4),m=$(e,7),h=0,g=!1;t.def.nodes.forEach((r,i)=>{let a=t.nodes[r.id],o=n.uN.value[i],s=uv(r,a),u=fv(t,r.id),f=n.uCable.value,_=this.options.reducedMotion?1:e/y5;if(f[i]+=Y.clamp(Number(a.bypassed)-f[i],-_,_),r.kind===`queue`){this.switchBreaker(n.uBreak.value[i],a,e);let t=n.uPause.value[i],r=Number(a.backoff&&!a.breaker);t.x+=(r-t.x)*(this.options.reducedMotion?1:$(e,6)),!r&&t.x<.01&&(t.x=0),t.y=f0(a)}o.x+=(s-o.x)*m,h+=s/t.def.nodes.length,!this.recalled&&a.overrun>(this.overruns.get(r.id)??0)&&this.drop(r.id),this.overruns.set(r.id,a.overrun);let v=n.uRise.value,y=this.options.reducedMotion?void 0:this.story?.incident.fateOf(r.id,this.story.at),b=this.mends[i],x=!this.options.reducedMotion&&!y&&b.step(e,a,l===r.id,o.y);if(n.uMend.value[i]=y?0:b.level,y){let e=1-Math.exp(-3*y.lay),t=y.back>=0;t&&this.tempo>0&&o.y>.95&&v[i]===1&&this.surface(i),v[i]=t&&e>.95?Math.min(1,y.back/mv):1,o.y=t?e*Math.exp(-3*y.back):e}else a.down>0||b.level>0?v[i]=1:o.y>.95&&v[i]===1&&!this.options.reducedMotion?this.surface(i):v[i]=Math.min(1,v[i]+e/mv),o.y+=(Number(a.down>0||x)-o.y)*$(e,3);this.options.reducedMotion||this.standBeside(i,a,e),o.z+=(u-o.z)*m*.5;let S=a.down>0||v[i]===0;o.w=b.level>0&&!y?r.min:S||this.options.reducedMotion?a.instances:ou(o.w,a.instances,e);let C=n.uKept.value[i],w=1-.72*this.knot.grasp;C.x=dd(a,o.y,v[i],n.uAside.value[i].w)*w,C.y=fd(a),C.z=a.down>0?pd(a,r.min):o.w;let T=vg(a,this.options.reducedMotion);n.uGone.value[i].set(a.hurt>0?a.which:-1,T.fall,T.climb,T.shift),T.seen>0&&o.y<.02&&(C.x=-T.seen*w,C.y=T.drawn),g||=C.x!==0;let E=n.uLit.value;E[i]+=(d(r.id)-E[i])*p;let ee=n.uOpen.value;ee[i]+=(Number(r.id===c)-ee[i])*$(e,1/id)}),this.architecture.keeping=g||this.other.shows,l&&!this.options.reducedMotion&&this.ripple(e,this.place(l)),this.effort+=(h-this.effort)*$(e,2);let _=t.def.nodes.map(({id:e})=>t.nodes[e].down>0||this.heart.asleep(e));this.lamps.step(e,this.camera.position,n.uC.value,n.uN.value,_),n.uMains.value=this.lamps.powered,t.flow.forEach((e,n)=>{let r=this.architecture.flow[n],{from:s,to:l}=t.def.links[n],f=i?.closing&&i.takes(s,l);r.x+=((f?Math.max(e,d7):e)-r.x)*m;let h=i?i.closing?i.takes(s,l):i.link?.[0]===s&&i.link[1]===l:s===(c??o)||l===(c??o),[g,_]=[t.nodes[s],t.nodes[l]],v=g.down>0&&_.down>0||g.open>0||_.open>0?0:(c||o||i)&&!a&&!u?h?o7:s7:d(s)*d(l);r.z+=(v-r.z)*p}),this.redirect(d,e),pv(t.success,n.uGlow.value)}redirect(e,t){let{world:n,uniforms:r}=this,{nodes:i}=n.def,a=i.findIndex(e=>n.nodes[e.id].fallback),o=a<0?void 0:br(n.def,i[a].id);if(o===void 0){let e=this.architecture.detour(this.scratch,this.scratch,0);e.x=e.z=0;return}let{id:s}=i[a],c=n.nodes[s],[l,u]=[r.uBefore.value[a],r.uC.value[a]],{x:d,y:f}=r.uBreak.value[a],p=(.045*d+.3*f)/Math.max(l.distanceTo(u),.5),m=Ty(this.scratch,l,u,1-p),h=r.uC.value[i.findIndex(e=>e.id===o)],g=this.architecture.detour(h,m,Math.min(1,c.age/b5));g.x+=(c.served*x5-g.x)*$(t,5),g.z+=(Number(c.served>0)*Math.max(e(s),e(o))-g.z)*$(t,4)}standBeside(e,t,n){let r=this.uniforms.uAside.value[e],{beside:i,lying:a}=sm(t),o=this.story?1:n/Ep;r.w+=Y.clamp(i-r.w,-o,o),r.z=a,this.architecture.stand(e);let s=this.uniforms.uCopy.value[e],{id:c,kind:l}=this.world.def.nodes[e];if(l!==`store`)return;let u=c===this.traced&&!this.inside&&!this.riding&&t.down<=0&&t.standby===0,d=t.standby>0&&r.w<1,f=u||d||yr(this.world,c);s.z+=(Number(f)-s.z)*$(n,f?5:3),s.z<.003&&!f&&(s.z=0);let{gone:p,way:m,missing:h}=um(t);this.uniforms.uLost.value[e].set(p,m);let g=p>0?h:cm(t.lag);if(s.w+=(g-s.w)*(this.story?1:$(n,6)),m<=0||m>.6||this.story||(this.sinceLeft+=n,this.sinceLeft<.3))return;this.sinceLeft=0;let{x:_,z:v}=this.uniforms.uC.value[e],y=this.uniforms.uT.value*5,{water:b}=this.floor,[x,S]=[Math.sin(y)*.7,Math.cos(y*1.3)*.6];b.drop(_-r.x+x,v-em*r.w+S,this.uniforms.uT.value,.35)}switchBreaker(e,t,n){let r=t.open>0,i=this.options.reducedMotion;e.x+=(Number(t.breaker)-e.x)*(i?1:$(n,6)),e.y+=(Number(r)-e.y)*(i?1:$(n,r?16:7));let a=t.open<S5||t.open>3-S5;e.z+=(Number(r&&a&&!i)-e.z)*$(n,14),e.w+=(Number(t.served>0)-e.w)*(i?1:$(n,5))}goal(){let e=this.shot();if(!this.still||this.options.reducedMotion)return e;let t=this.world.def.nodes.findIndex(e=>e.id===this.still),{y:n}=this.uniforms.uN.value[t];return this.moment.copy(this.uniforms.uC.value[t]).multiply({x:1,y:1-.55*n,z:1}),fe(e,this.moment,this.layout)}shot(){if(this.riding&&!this.riding.closing&&!this.options.reducedMotion)return n2(this.gaze,this.layout);if(this.inside&&!this.options.reducedMotion)return this.closeTo(this.inside);if(this.squeezing&&!this.options.reducedMotion){let{to:e}=this.world.def.links.find(e=>e.from===this.squeezing);return this.closeTo(e,l5)}let e=this.below||this.aloft?0:this.whirl.level,t=lr(ot(this.view,this),e,this.layout);if(this.comparing)return cn(t,this.layout,this.width/this.height);if(this.recalled&&!this.options.reducedMotion){let{seconds:e,side:n}=this.returning;return er(t,this.place(this.recalled),n,e,this.layout)}if(this.arrival){let{id:e,seconds:n,next:r}=this.arrival,i=gl(this.closeTo(e,sl),t,n);return r?El(i,this.closeTo(r.id,vl),t,r):i}if(this.focus.size===0||this.layout!==`wide`)return t;let n=this.scratch.set(0,0,0);return this.world.def.nodes.forEach((e,t)=>{this.focus.has(e.id)&&n.add(this.uniforms.uC.value[t])}),tt(t,n.divideScalar(this.focus.size))}wetLens(e){let{iris:t,post:n,uniforms:r}=this,i=this.story||this.still||this.quality.rain===0?0:i7(t.open,.4,.8);n.drops.step(e,r.uRain.value*i,this.width/this.height,t.aim)}focusLens(e){let{iris:t,camera:n,arrival:r,world:i,uniforms:a}=this;if(this.options.reducedMotion)return;if(this.riding&&!this.riding.closing)return t.step(e,n,this.gaze,.6);if(this.still)return t.step(e,n,this.moment,.9);let o=this.inside??(r&&Tl(r.id,r.seconds,r.next)),s=i.def.nodes.findIndex(e=>e.id===o);if(s<0)return t.step(e,n,void 0);let c=a.uTall.value[s]*au(a.uN.value[s].w);t.step(e,n,a.uC.value[s],c/2+.3)}closeTo(e,t){let n=this.world.def.nodes.findIndex(t=>t.id===e),{x:r,y:i,z:a}=this.uniforms.uC.value[n],o=this.uniforms.uTall.value[n],s=o*au(this.uniforms.uN.value[n].w),c=cr(this.layout)*(this.world.def.nodes[n].kind===`queue`?1.5:1);return sd({x:r,y:i+(s-o)/2,z:a,tall:s,wide:c},this.layout,this.width/this.height,t)}moveCamera(e){let{rig:t,mouse:n,camera:r,orbit:i}=this;this.still||(this.returning.seconds+=e);let{arrival:a}=this;if(a&&!this.still&&(a.seconds>0||this.world.nodes[a.id].down>0)){a.seconds+=e;let t=a.next?void 0:Sl(this.world,a.id);t&&(a.next={id:t,seconds:0,over:0}),a.next&&Cl(a.next,this.world,e);let n=this.world.nodes[a.id].down>0;(a.next?eu(a.next):_l(a.seconds)&&!n)&&(this.arrival=void 0)}let o=this.goal(),s=this.layout===`wide`,{height:c}=o,l=this.below?[c-g7,c+g7]:c>13.9?[h+p5[0],h+p5[1]]:void 0;i.step(e,o,s,l),this.options.reducedMotion?t.jump(o):(t.follow(o,e,this.riding?.closing===!1?e7:E5),n.sx+=(n.x-n.sx)*$(e,3),n.sy+=(n.y-n.sy)*$(e,3));let u=this.before.copy(r.position);this.look(t.pose),this.travel=u.distanceTo(r.position)/e}look(e){let{rig:t,mouse:n,orbit:r}=this,i=e.height>h,a=this.layout===`wide`&&!i,o=1-i7(this.intro,.2,4.2),s=Y.degToRad(e.turn+r.turn)-n.sx*.075,{pan:c,look:l,shift:u,lift:d}=e,f=Math.min(Math.max(.6,e.height+r.height+n.sy*.55+o*2.6),this.below?m-.7:1/0),p=a?i_(e,e.turn+r.turn,f):{back:e.back,fov:e.fov,height:f};this.stand({back:p.back*(1+(this.below?0:o*.3)),fov:p.fov+o*8+this.press*3,pan:c,look:l,shift:u,lift:d},s,p.height,-n.sx*.006-Y.clamp(t.turning*r7,-.02,.02)),Object.assign(this.cut,{shift:u,lift:d})}fallOn(e,t){let{hit:n}=t,r=t.step(e,this.warm&&this.dressed);this.uniforms.uDrop.value=t.since,t.hit&&!n&&(this.intro=S7,this.floor.water.drop(0,0,this.uniforms.uT.value,2.6)),this.intro+=r}fallIn(e,t){let{end:n,now:r}=this.stands;(this.view.blend>0||this.view.from!==`opening`)&&t.hurry(),this.captured(n),t.stand(n,this.layout,r),this.aloft&&r.position.y<13.9&&this.moveTo(this.surroundings.building),this.uniforms.uVeil.value=1-i7(this.drawn,0,.7),this.stepInto(r),this.rush(e),!t.over||this.intro<4.6||(this.uniforms.uRush.value.z=0,this.land())}goPlaces(e){if(this.fall)return this.fallIn(e,this.fall);let{view:t,wish:n,prepared:r,uniforms:i}=this,a=t.places??m7,o=a[t.blend<.5?0:1];o===n.place?n.seconds+=e:this.wish={place:o,seconds:0};let s=e=>e===`surface`&&!r.has(e)?`hall`:e,[l,d]=[s(a[0]),s(a[1])],f=s(o);if(this.intro<4.6||this.blink||this.options.reducedMotion){this.blinkTo(f,e,l!==d);return}let p=l!==d,m=c(t.blend);if(!this.trip){let t=o4(this.here,l,d,f,r);if(t===`follow`){let e=+(this.here===d);e!==m&&(this.trip=a4(l,d,e)),this.leftFrom=void 0}else if(t===`leave`){if(this.wish.seconds>y7)return this.blinkTo(f,e,!1);this.leave(),this.trip=a4(this.here,f),this.leftFrom=this.captured(new r2),this.orbit.forget(),this.rig.jump(this.goal())}}let{trip:h}=this;if(!h)return;let g=p&&h.from===l&&h.to===d;if(h.step(e,g?m:+(h.to===f)),(h.at===0||h.at===1)&&(!g||m===h.at)){this.moveTo(h.place),this.trip=this.leftFrom=void 0,this.tidy(),this.passage.hide(),i.uVeil.value=i.uRush.value.z=0,this.rig.jump(this.goal()),this.look(this.rig.pose);return}let{start:_,end:v,now:y}=this.stands;this.leftFrom?_.copy(this.leftFrom):(this.look(ot({...t,to:t.from,blend:0},this)),this.captured(_)),this.look(this.leftFrom?this.rig.pose:ot({...t,from:t.to,blend:1},this)),this.captured(v),h.lay(_,v),h.stand(_,v,y),h instanceof i4&&h.place===`surface`&&this.surroundings.under(h.building),this.moveTo(h.place),h instanceof b2?h.place===h.from?this.passage.leave(h.door,h.floor):this.passage.arrive(_2(v),sr[u(h.door)].tint):this.passage.hide(),i.uVeil.value=h.veil,this.stepInto(y),this.rush(e)}captured(e){let{position:t,quaternion:n,fov:r}=this.camera;return e.position.copy(t),e.turn.copy(n),Object.assign(e,{fov:r,...this.cut})}stepInto({position:e,turn:t,fov:n,shift:r,lift:i}){let{camera:a}=this;a.position.copy(e),a.quaternion.copy(t),a.fov=n,this.offset(r,i),this.surroundings.seenFrom(e),this.target.set(0,0,-11).applyQuaternion(t).add(e)}rush(e){let{camera:t,before:n}=this,{uRush:r}=this.uniforms,i=this.scratch.copy(t.position).sub(n),a=i.length()/e;if(this.travel=a,a<1)return void(r.value.z=0);i.normalize();let o=i.dot(t.getWorldDirection(this.moment)),s=i.multiplyScalar(Math.sign(o)*30).add(t.position).project(t),c=Math.min(1,a/x7)*i7(Math.abs(o),.6,.95);r.value.set(s.x*.5+.5,s.y*.5+.5,c*.05)}blinkTo(e,t,n){let{uVeil:r}=this.uniforms;if(!this.blink){if(e===this.here||!this.prepared.has(e))return;if(n||this.intro<2)return this.moveTo(e);this.blink={to:e,seconds:0}}let{blink:i}=this;i.seconds+=t;let a=i.seconds;r.value=a<b7?i7(a,0,b7):1-i7(a,b7,b7*2.6),a>=b7&&this.here!==i.to&&(this.moveTo(i.to),this.rig.jump(this.goal())),a>=b7*2.6&&(this.blink=void 0)}stand(e,t,n,r=0){let{target:i,camera:a}=this;i.set(e.pan,e.look,0),a.position.set(Math.sin(t)*e.back,n,Math.cos(t)*e.back),a.fov=e.fov,a.lookAt(i),a.rotateZ(r),this.offset(e.shift,e.lift),this.surroundings.seenFrom(a.position)}offset(e,t){let{camera:n,width:r,height:i}=this;n.setViewOffset(r,i,-e*r,t*i,r,i),n.updateMatrixWorld()}get shining(){let{night:e,camera:t,width:n,height:r}=this;return this.aloft?{left:1,lights:[]}:this.shines.read(this.world.def.nodes.length,e,t,n,r)}nameUnder(e){let{wide:t=0,tall:n=0,above:r=0}=this.options.nameSizes()[e]??{},i=this.scratch.copy(this.uniforms.uC.value[e]);return i.y-=(this.world.def.nodes[e].kind===`queue`?.42:.66)*C5[this.layout],i.project(this.camera),{x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height+r,wide:t,tall:n}}placeLabels(e){let{nodes:t}=this.world.def,{labels:n,names:r}=this,i=this.options.nameSizes();n.length=r.length=t.length,t.forEach((e,t)=>{r[t]=Object.assign(r[t]??={...T5},this.nameUnder(t))}),this.frames%w5===0&&rv(r,this.outlines(),this.width),r.forEach(({x:t,y:r,dx:a,dy:o},s)=>{let c=n[s]??={x:t,y:r,dx:a,dy:o},l=this.options.reducedMotion?1:$(e,7);c.dx+=(a-c.dx)*l,c.dy+=(o-c.dy)*l,c.x=t+c.dx,c.y=r-(i[s]?.above??0)+c.dy});let{uForm:a,uMix:o}=this.uniforms,s=!this.trip||this.trip.at===0||this.trip.legs[1]>.94;this.options.onLabels(this.labels,s&&!this.aloft&&a.value>.85&&o.value>.85)}resize(){this.outgrown=!1;let{canvas:e}=this.options,[t,n]=[Math.max(1,e.clientWidth),Math.max(1,e.clientHeight)];this.measure(t,n,this.ratioFor(t,n)),this.hidden=Math.max(0,this.height-document.documentElement.clientHeight);let r=lt(this.width,this.height);r!==this.layout&&(this.layout=r,this.architecture.empty||this.architecture.show(this.world.def,r,!1))}ratioFor(e,t){return _1(this.quality,e,t,devicePixelRatio||1)}measure(e,t,n){let r=e=>Math.max(2,Math.floor(e*n));this.renderer.setSize(r(e),r(t),!1),this.fit(e,t,n)}fit(e,t,n){this.mirrored=!1,this.width=e,this.height=t;let r=Math.max(2,Math.floor(this.width*n)),i=Math.max(2,Math.floor(this.height*n));this.post.resize(r,i,y1(this.quality,n)),this.floor.resize(r,i,this.quality.reflectionScale),this.uniforms.uPx.value=i,this.uniforms.uBeamSteps.value=this.quality.beamSteps,this.camera.aspect=this.width/this.height}point(e){if(e.target.closest?.(`#grips`))return this.air.release();this.mouse.x=e.clientX/this.width*2-1,this.mouse.y=1-e.clientY/this.height*2,this.pointer.set(this.mouse.x,this.mouse.y),this.pointing=!0,this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.ray.intersectPlane(this.plane,this.scratch);t&&this.air.point(t.x,t.y);let n=this.raycaster.ray.intersectPlane(this.ground,this.scratch);this.floor.water.touch(n?.x,n?.z)}rest(){this.pointing=!1,this.air.release(),this.floor.water.touch(),this.mouse.x=this.mouse.y=0}};export{w7 as Hall};