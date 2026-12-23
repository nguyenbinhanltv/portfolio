import{$ as e,At as t,B as n,C as r,Ct as i,D as a,Dt as o,E as s,Et as c,F as l,Ft as u,G as d,H as f,I as p,It as m,J as h,K as g,L as _,Lt as v,Mt as y,N as b,Nt as x,O as S,Ot as C,P as w,Pt as T,Q as E,Rt as D,S as ee,St as O,Tt as te,U as k,V as A,W as ne,X as j,Y as M,Z as N,_t as re,a as P,b as ie,bt as ae,c as oe,ct as F,d as se,dt as I,et as ce,f as L,ft as R,g as le,gt as ue,h as de,ht as fe,i as z,it as pe,jt as me,k as he,kt as ge,l as _e,lt as ve,m as ye,mt as be,nt as xe,ot as Se,p as Ce,q as we,r as B,rt as Te,s as Ee,st as et,t as tt,tt as V,u as nt,ut as rt,v as it,vt as at,w as ot,wt as st,x as H,y as U,yt as ct,z as W,zt as G}from"./awaited.CCuIn7OE.js";import{A as lt,C as ut,D as dt,E as ft,O as pt,S as mt,T as ht,_ as gt,a as K,b as _t,c as vt,d as yt,f as bt,g as xt,h as St,j as Ct,k as wt,l as Tt,m as q,o as Et,p as en,s as tn,u as nn,v as rn,w as an,x as on,y as sn}from"./Page.astro_astro_type_script_index_0_lang.BErMLZa7.js";function cn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ln(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var un={alphahash_fragment:``,alphahash_pars_fragment:``,alphamap_fragment:``,alphamap_pars_fragment:``,alphatest_fragment:``,alphatest_pars_fragment:``,aomap_fragment:``,aomap_pars_fragment:``,batching_pars_vertex:``,batching_vertex:``,begin_vertex:``,beginnormal_vertex:``,bsdfs:``,iridescence_fragment:``,bumpmap_pars_fragment:``,clipping_planes_fragment:``,clipping_planes_pars_fragment:``,clipping_planes_pars_vertex:``,clipping_planes_vertex:``,color_fragment:``,color_pars_fragment:``,color_pars_vertex:``,color_vertex:``,common:``,defaultnormal_vertex:``,displacementmap_pars_vertex:``,displacementmap_vertex:``,emissivemap_fragment:``,emissivemap_pars_fragment:``,colorspace_fragment:``,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:``,envmap_common_pars_fragment:``,envmap_pars_fragment:``,envmap_pars_vertex:``,envmap_physical_pars_fragment:``,envmap_vertex:``,fog_vertex:``,fog_pars_vertex:``,fog_fragment:``,fog_pars_fragment:``,gradientmap_pars_fragment:``,lightmap_pars_fragment:``,lights_lambert_fragment:``,lights_lambert_pars_fragment:``,lights_pars_begin:``,lights_toon_fragment:``,lights_toon_pars_fragment:``,lights_phong_fragment:``,lights_phong_pars_fragment:``,lights_physical_fragment:``,lights_physical_pars_fragment:``,lights_fragment_begin:``,lights_fragment_maps:``,lights_fragment_end:``,lightprobes_pars_fragment:``,logdepthbuf_fragment:``,logdepthbuf_pars_fragment:``,logdepthbuf_pars_vertex:``,logdepthbuf_vertex:``,map_fragment:``,map_pars_fragment:``,map_particle_fragment:``,map_particle_pars_fragment:``,metalnessmap_fragment:``,metalnessmap_pars_fragment:``,morphinstance_vertex:``,morphcolor_vertex:``,morphnormal_vertex:``,morphtarget_pars_vertex:``,morphtarget_vertex:``,normal_fragment_begin:``,normal_fragment_maps:``,normal_pars_fragment:``,normal_pars_vertex:``,normal_vertex:``,normalmap_pars_fragment:``,clearcoat_normal_fragment_begin:``,clearcoat_normal_fragment_maps:``,clearcoat_pars_fragment:``,iridescence_pars_fragment:``,opaque_fragment:``,packing:``,premultiplied_alpha_fragment:``,project_vertex:``,dithering_fragment:``,dithering_pars_fragment:``,roughnessmap_fragment:``,roughnessmap_pars_fragment:``,shadowmap_pars_fragment:``,shadowmap_pars_vertex:``,shadowmap_vertex:``,shadowmask_pars_fragment:``,skinbase_vertex:``,skinning_pars_vertex:``,skinning_vertex:``,skinnormal_vertex:``,specularmap_fragment:``,specularmap_pars_fragment:``,tonemapping_fragment:``,tonemapping_pars_fragment:``,transmission_fragment:``,transmission_pars_fragment:``,uv_pars_fragment:``,uv_pars_vertex:``,uv_vertex:``,worldpos_vertex:``,background_vert:``,background_frag:``,backgroundCube_vert:``,backgroundCube_frag:``,cube_vert:``,cube_frag:``,depth_vert:``,depth_frag:``,distance_vert:``,distance_frag:``,equirect_vert:``,equirect_frag:``,linedashed_vert:``,linedashed_frag:``,meshbasic_vert:``,meshbasic_frag:``,meshlambert_vert:``,meshlambert_frag:``,meshmatcap_vert:``,meshmatcap_frag:``,meshnormal_vert:``,meshnormal_frag:``,meshphong_vert:``,meshphong_frag:``,meshphysical_vert:``,meshphysical_frag:``,meshtoon_vert:``,meshtoon_frag:``,points_vert:``,points_frag:``,shadow_vert:``,shadow_frag:``,sprite_vert:``,sprite_frag:``},dn={};new A().set(-1,0,0,0,1,0,0,0,1);function fn(e,t,n,r,i,a){let o=new _e(0),s={},c=n.buffers,l=i===!0?0:1,d=()=>{o.getRGB(s,u(e)),c.color.setClear(s.r,s.g,s.b,l,a)};return{getClearColor:()=>o,getClearAlpha:()=>l,setClearColor(e,t=1){o.set(e),l=t,d()},setClearAlpha(e){l=e,d()},render(){d(),e.autoClear&&(c.depth.setTest(!0),c.depth.setMask(!0),c.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList(){},dispose(){}}}function pn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function mn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hn(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(D(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&D(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&D(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function gn(){this.uniform={value:null,needsUpdate:!1},this.numPlanes=this.numIntersection=0,this.init=()=>!1,this.beginShadows=this.endShadows=this.setGlobalState=this.setState=()=>{}}function _n(){return{get:()=>null,dispose(){}}}function vn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&G(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ue:fe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:x(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sn(){return{update(){}}}function Cn(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}function wn(){}var Tn=new be,En=new U(1,1),er=new se(1),tr=new de,nr=new ye,rr=new L,ir=[],ar=[],or=new Float32Array(16),sr=new Float32Array(9),cr=new Float32Array(4);function lr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ir[i];if(a===void 0&&(a=new Float32Array(i),ir[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function J(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Y(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ur(e,t){let n=ar[t];n===void 0&&(n=new Int32Array(t),ar[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(J(n,t))return;e.uniform2fv(this.addr,t),Y(n,t)}}function pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(J(n,t))return;e.uniform3fv(this.addr,t),Y(n,t)}}function mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(J(n,t))return;e.uniform4fv(this.addr,t),Y(n,t)}}function hr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(J(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Y(n,t)}else{if(J(n,r))return;cr.set(r),e.uniformMatrix2fv(this.addr,!1,cr),Y(n,r)}}function gr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(J(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Y(n,t)}else{if(J(n,r))return;sr.set(r),e.uniformMatrix3fv(this.addr,!1,sr),Y(n,r)}}function _r(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(J(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Y(n,t)}else{if(J(n,r))return;or.set(r),e.uniformMatrix4fv(this.addr,!1,or),Y(n,r)}}function vr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(J(n,t))return;e.uniform2iv(this.addr,t),Y(n,t)}}function br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(J(n,t))return;e.uniform3iv(this.addr,t),Y(n,t)}}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(J(n,t))return;e.uniform4iv(this.addr,t),Y(n,t)}}function Sr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(J(n,t))return;e.uniform2uiv(this.addr,t),Y(n,t)}}function wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(J(n,t))return;e.uniform3uiv(this.addr,t),Y(n,t)}}function Tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(J(n,t))return;e.uniform4uiv(this.addr,t),Y(n,t)}}function Er(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ei(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Er(En):Tn,n.setTexture2D(t||a,i)}function ti(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||nr,i)}function ni(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Er(er):rr,n.setTextureCube(t||a,i)}function ri(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tr,i)}function ii(e){switch(e){case 5126:return dr;case 35664:return fr;case 35665:return pr;case 35666:return mr;case 35674:return hr;case 35675:return gr;case 35676:return _r;case 5124:case 35670:return vr;case 35667:case 35671:return yr;case 35668:case 35672:return br;case 35669:case 35673:return xr;case 5125:return Sr;case 36294:return Cr;case 36295:return wr;case 36296:return Tr;case 35678:case 36198:case 36298:case 36306:case 35682:return ei;case 35679:case 36299:case 36307:return ti;case 35680:case 36300:case 36308:case 36293:return ni;case 36289:case 36303:case 36311:case 36292:return ri}}function ai(e,t){e.uniform1fv(this.addr,t)}function oi(e,t){let n=lr(t,this.size,2);e.uniform2fv(this.addr,n)}function si(e,t){let n=lr(t,this.size,3);e.uniform3fv(this.addr,n)}function ci(e,t){let n=lr(t,this.size,4);e.uniform4fv(this.addr,n)}function li(e,t){let n=lr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ui(e,t){let n=lr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function di(e,t){let n=lr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fi(e,t){e.uniform1iv(this.addr,t)}function pi(e,t){e.uniform2iv(this.addr,t)}function mi(e,t){e.uniform3iv(this.addr,t)}function hi(e,t){e.uniform4iv(this.addr,t)}function gi(e,t){e.uniform1uiv(this.addr,t)}function _i(e,t){e.uniform2uiv(this.addr,t)}function vi(e,t){e.uniform3uiv(this.addr,t)}function yi(e,t){e.uniform4uiv(this.addr,t)}function bi(e,t,n){let r=this.cache,i=t.length,a=ur(n,i),o;J(r,a)||(e.uniform1iv(this.addr,a),Y(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Er(En):Tn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xi(e,t,n){let r=this.cache,i=t.length,a=ur(n,i);J(r,a)||(e.uniform1iv(this.addr,a),Y(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||nr,a[e])}function Si(e,t,n){let r=this.cache,i=t.length,a=ur(n,i),o;J(r,a)||(e.uniform1iv(this.addr,a),Y(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Er(er):rr;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ci(e,t,n){let r=this.cache,i=t.length,a=ur(n,i);J(r,a)||(e.uniform1iv(this.addr,a),Y(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tr,a[e])}function wi(e){switch(e){case 5126:return ai;case 35664:return oi;case 35665:return si;case 35666:return ci;case 35674:return li;case 35675:return ui;case 35676:return di;case 5124:case 35670:return fi;case 35667:case 35671:return pi;case 35668:case 35672:return mi;case 35669:case 35673:return hi;case 5125:return gi;case 36294:return _i;case 36295:return vi;case 36296:return yi;case 35678:case 36198:case 36298:case 36306:case 35682:return bi;case 35679:case 36299:case 36307:return xi;case 35680:case 36300:case 36308:case 36293:return Si;case 36289:case 36303:case 36311:case 36292:return Ci}}var Ti=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ii(t.type)}},Ei=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wi(t.type)}},ea=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ta=/(\w+)(\])?(\[|\.)?/g;function na(e,t){e.seq.push(t),e.map[t.id]=t}function ra(e,t,n){let r=e.name,i=r.length;for(ta.lastIndex=0;;){let a=ta.exec(r),o=ta.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){na(n,l===void 0?new Ti(s,e,t):new Ei(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ea(s),na(n,e)),n=e}}}var ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ra(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function aa(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var oa=37297,sa=0;function ca(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var la=new A;function ua(e){nt._getMatrix(la,nt.workingColorSpace,e);let t=`mat3( ${la.elements.map(e=>e.toFixed(4))} )`;switch(nt.getTransfer(e)){case W:return[t,`LinearTransferOETF`];case rt:return[t,`sRGBTransferOETF`];default:return D(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function da(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ca(e.getShaderSource(t),r)}return i}var fa={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},pa=new o;function ma(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ha(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ga(e){return e!==``}function _a(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function va(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ya=/^[ \t]*#include +<([\w\d./]+)>/gm;function ba(e){return e.replace(ya,xa)}function xa(e,t){let n=un[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ba(n)}var Sa=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ca(e){return e.replace(Sa,wa)}function wa(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ta(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ea={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},eo={302:`ENVMAP_MODE_REFRACTION`},to={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function no(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Ea[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:eo[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:to[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ga).join(`
`)}(n),p=ma(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ga).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ga).join(`
`)).length>0&&(g+=`
`)):(h=[Ta(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.envMap?`#define `+u:``,n.shadowMapEnabled?`#define `+c:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`
`].filter(ga).join(`
`),g=[Ta(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.shadowMapEnabled?`#define `+c:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:un.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=fa[t];return n===void 0?(D(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),un.colorspace_pars_fragment,function(e,t){let n=ua(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nt.getLuminanceCoefficients(pa),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pa.x.toFixed(4)}, ${pa.y.toFixed(4)}, ${pa.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),`
`].filter(ga).join(`
`)),o=ba(o),o=_a(o,n),o=va(o,n),s=ba(s),s=_a(s,n),s=va(s,n),o=Ca(o),s=Ca(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=aa(i,i.VERTEX_SHADER,v),S=aa(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,S);else{let e=da(i,b,`vertex`),n=da(i,S,`fragment`);x(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):D(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(S),w=new ia(i,m),T=ha(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,oa)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sa++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var ro=0,io=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ao(e),t.set(e,n)),n}},ao=class{constructor(e){this.id=ro++,this.code=e,this.usedTimes=0}};function oo(e,t,n,r,i,a){let o=new b,s=new io,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.combine),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection)}function m(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.envMap&&o.enable(4),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.batching&&o.enable(18),t.batchingColor&&o.enable(20),e.push(o.mask),o.disableAll(),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.shadowMapEnabled&&o.enable(10),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,p,m){u.fog;let h=p.geometry,g=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,_=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,v=t.get(i.envMap||g,_),y=f[i.type],b=r.precision;i.precision!==null&&(b=r.getMaxPrecision(i.precision))!==i.precision&&D(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,b,`instead.`);let x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,S=x===void 0?0:x.length,C,w,T,E;if(h.morphAttributes.position,h.morphAttributes.normal,h.morphAttributes.color,y){let e=dn[y];C=e.vertexShader,w=e.fragmentShader}else{C=i.vertexShader,w=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),T=e.id,E=t.id}let ee=e.getRenderTarget(),O=e.state.buffers.depth.getReversed(),te=p.isInstancedMesh===!0,k=p.isBatchedMesh===!0,A=!!v,ne=A&&v.isPMREMTexture===!0,j=!!i.normalMap,M=i.anisotropy>0,N=!!i.extensions,re=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(re=e.toneMapping),ne&&(v.isCompressedCubeTexture?v.image[0].mipmaps:v.mipmaps);let P={shaderID:y,shaderType:i.type,shaderName:i.name,vertexShader:C,fragmentShader:w,defines:i.defines,customVertexShaderID:T,customFragmentShaderID:E,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:b,batching:k,batchingColor:k&&p._colorsTexture!==null,instancing:te,instancingColor:te&&p.instanceColor!==null,instancingMorph:te&&p.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:nt.workingColorSpace,envMap:A,envMapMode:A&&v.mapping,envMapPMREM:ne,combine:i.combine,vertexTangents:!!h.attributes.tangent&&(j||M),vertexAlphas:i.vertexColors===!0&&!!h.attributes.color&&h.attributes.color.itemSize===4,flatShading:i.wireframe===!1&&(i.flatShading===!0||h.attributes.normal===void 0&&j===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:p.isSkinnedMesh===!0,hasPositionAttribute:h.attributes.position!==void 0,morphTargets:h.morphAttributes.position!==void 0,morphNormals:h.morphAttributes.normal!==void 0,morphColors:h.morphAttributes.color!==void 0,morphTargetsCount:S,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:m.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:re,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:N&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(N&&i.extensions.multiDraw===!0||k)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return P.vertexUv1s=c.has(1),P.vertexUv2s=c.has(2),P.vertexUv3s=c.has(3),c.clear(),P},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(p(n,t),m(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dn[t];n=re.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new no(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function so(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function co(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uo(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||co),r.length>1&&r.sort(t||lo),i.length>1&&i.sort(t||lo)}}}function fo(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new uo,e.set(t,[i])):n>=r.length?(i=new uo,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function po(){let e={version:0,numSpotLightShadowsWithMaps:0,numLightProbes:0,rectAreaLTC1:null,rectAreaLTC2:null};for(let t of`ambient probe sun sunShadow sunShadowMap sunShadowMatrix sunShadowCascade directional directionalShadow directionalShadowMap directionalShadowMatrix spot spotLightMap spotShadow spotShadowMap spotLightMatrix rectArea point pointShadow pointShadowMap pointShadowMatrix hemi`.split(` `))e[t]=[];return{setup(){},setupView(){},state:e}}function mo(e){let t=new po(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ho(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mo(e),t.set(n,[a])):r>=i.length?(a=new mo(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function go(){this.enabled=this.needsUpdate=!1,this.autoUpdate=!0,this.type=1,this.render=()=>{}}function _o(e,t){let n=new function(){let t=!1,n=new C,r=null,i=new C(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=F[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,S=new _e(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,te=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ne=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ne>=1);let M=null,N={},re=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ie=new C().fromArray(re),ae=new C().fromArray(P);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),I(e.CULL_FACE),le(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let R={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==T){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:x(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:x(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:x(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:x(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,S.set(0,0,0),w=0,m=t,T=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(R[r],R[i],R[o],R[s]),g=r,_=i,y=o,b=s),(c.equals(S)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),w=l),m=t,T=!1}function ue(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function de(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function fe(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(O!==n||te!==i)&&(O=n,te=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==ee&&(A&&e.lineWidth(t),ee=t)},setPolygonOffset:fe,setScissorTest:function(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){x(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){x(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){x(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){x(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){x(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){x(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){x(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){x(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){x(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){x(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,S=new _e(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,te=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function vo(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new c,m=new WeakMap,h=new Set,v,b=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return w?new OffscreenCanvas(e,t):y(`canvas`)}function ee(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=E(n,a));let o=t?E(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),D(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&D(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function te(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];D(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||D(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?W:nt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,D(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,S.add(t),C.register(e,t,t)}function re(e){let t=r.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function P(e){ae(e.target)}function ie(e){F(e.target)}function ae(e){e.removeEventListener(`dispose`,P),re(e),se(e),e.isVideoTexture&&m.delete(e),e.isHTMLTexture&&h.delete(e)}function F(e){e.removeEventListener(`dispose`,ie),re(e),ce(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;m.get(e)!==t&&(m.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)D(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)D(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version||n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[et]:e.REPEAT,[oe]:e.CLAMP_TO_EDGE,[ne]:e.MIRRORED_REPEAT},fe={[d]:e.NEAREST,[we]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[_]:e.LINEAR_MIPMAP_NEAREST,[p]:e.LINEAR_MIPMAP_LINEAR},z={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&D(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,z[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P),N(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let s=R(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=nt.getPrimaries(nt.workingColorSpace),r=o.colorSpace===``?null:nt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=ee(o.image,!1,i.maxTextureSize);t=Te(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let m,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,b=M(o,t);if(o.isDepthTexture)p=j(o.format===it,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)m=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&ge(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(m=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=T(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else D(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)m=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?D(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=T(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),h.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)m=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(_){if(v){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&te(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),B(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;B(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=A(o.internalFormat,c,l,o.normalized,o.colorSpace);B(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):le(i.depthTexture,0);let u=c.__webglTexture,d=Ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)B(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)B(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(i.maxSamples,e.samples)}function B(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&D(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):x(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=L;return e>=i.maxTextures&&D(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),N(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&B(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?te(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&te(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?te(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),te(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(B(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=B,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?F(t):ae(t))}S.clear(),h.clear()}}function yo(e,t){return{convert:function(t,n=``){return nt.getTransfer(n),t===1009?e.UNSIGNED_BYTE:t===1017?e.UNSIGNED_SHORT_4_4_4_4:t===1018?e.UNSIGNED_SHORT_5_5_5_1:t===35902?e.UNSIGNED_INT_5_9_9_9_REV:t===35899?e.UNSIGNED_INT_10F_11F_11F_REV:t===1010?e.BYTE:t===1011?e.SHORT:t===1012?e.UNSIGNED_SHORT:t===1013?e.INT:t===1014?e.UNSIGNED_INT:t===1015?e.FLOAT:t===1016?e.HALF_FLOAT:t===1021?e.ALPHA:t===1022?e.RGB:t===1023?e.RGBA:t===1026?e.DEPTH_COMPONENT:t===1027?e.DEPTH_STENCIL:t===1028?e.RED:t===1029?e.RED_INTEGER:t===1030?e.RG:t===1031?e.RG_INTEGER:t===1033?e.RGBA_INTEGER:t===1020?e.UNSIGNED_INT_24_8:e[t]===void 0?null:e[t]}}}var bo=class extends ie{constructor(){super(),this.enabled=this.isPresenting=!1,this.cameraAutoUpdate=!0}getCamera(){}updateCamera(){}getDepthSensingMesh(){return null}hasDepthSensing(){return!1}getEnvironmentBlendMode(){}setAnimationLoop(){}dispose(){}};new A().set(-1,0,0,0,1,0,0,0,1);function xo(){return{refreshFogUniforms(){},refreshMaterialUniforms(e,t){t.uniformsNeedUpdate=!1}}}function So(){return{bind(){},update(){},dispose(){}}}function Co(){return null}var wo=class{constructor(e={}){let{canvas:t=me(),context:n=null,depth:a=!0,stencil:s=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=at}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=n.getContextAttributes().alpha}else y=c;let b=_,S=new Set([ce,Te,Se]),w=new Set([at,O,te,ae,i,st]),T=new Uint32Array(4),E=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[]},k=null,A=null,ne=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,P=null;this._outputColorSpace=ve;let ie=0,oe=0,F=null,se=-1,I=null,L=new C,R=new C,le=null;new _e(0);let ue=t.width,de=t.height,fe=new C(0,0,ue,de),z=new C(0,0,ue,de),pe=!1,he=new r,ye=new ot,be=!1,xe=!1,Ce=new f,we=new o,B=new C,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return 1}let V=n;function rt(e,n){return t.getContext(e,n)}let it,H,U,ct,W,G,lt,ut,dt,ft,pt,mt,ht,gt,K,_t,vt,yt,bt,xt,St,Ct,wt;try{let e={alpha:!0,depth:a,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Et,!1),t.addEventListener(`webglcontextrestored`,en,!1),t.addEventListener(`webglcontextcreationerror`,tn,!1),V===null){let t=`webgl2`;if((V=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),x(`WebGLRenderer: `+e.message),e}function Tt(){it=new vn(V),it.init(),St=new yo(V,it),H=new hn(V,it,e,St),U=new _o(V,it),H.reversedDepthBuffer&&g&&U.buffers.depth.setReversed(!0),P=V.createFramebuffer(),V.createFramebuffer(),V.createFramebuffer(),ct=new xn(V),W=new so,G=new vo(V,it,U,W,H,St,ct),lt=new _n(N),ut=new ln(V),Ct=new pn(V,ut),dt=new yn(V,ut,ct,Ct),ft=new Cn(V,dt,ut,Ct,ct),yt=new Sn(V,H,G),K=new gn(W),pt=new oo(N,lt,it,H,Ct,K),mt=new xo(N,W),ht=new fo,gt=new ho(it),vt=new fn(N,lt,U,ft,y,u),_t=new go(N,ft,H),wt=new So(V,ct,H,U),bt=new mn(V,it,ct),xt=new bn(V,it,ct),ct.programs=pt.programs,N.capabilities=H,N.extensions=it,N.properties=W,N.renderLists=ht,N.shadowMap=_t,N.state=U,N.info=ct}b!==1009&&(M=new wn(b,t.width,t.height,l,a,s));let q=new bo(N,V);this.xr=q,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){q.isPresenting?D(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(+e),t.height=Math.floor(+n),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.setEffects=function(e){if(b===1009)x(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){D(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),U.viewport(L.copy(fe).multiplyScalar(tt()).round())},this.setScissorTest=function(e){U.setScissorTest(pe=e)},this.getClearColor=function(e){return e.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=S.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=vt.getClearColor(),r=vt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,V.clearBufferuiv(V.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,V.clearBufferiv(V.COLOR,0,E))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),vt.dispose(),ht.dispose(),gt.dispose(),G.dispose(),W.dispose(),lt.dispose(),ft.dispose(),dt.dispose(),Ct.dispose(),wt.dispose(),pt.dispose(),q.dispose(),q.removeEventListener(`sessionstart`,on),q.removeEventListener(`sessionend`,sn),un.stop()};function Et(e){e.preventDefault(),m(`WebGLRenderer: Context Lost.`),re=!0}function en(){m(`WebGLRenderer: Context Restored.`),re=!1;let e=ct.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;Tt(),ct.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function tn(e){x(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nn(e){let t=e.target;t.removeEventListener(`dispose`,nn),function(e){(function(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){pt.releaseProgram(e)}),e.isShaderMaterial&&pt.releaseShaderCache(e))})(e),W.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=or(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=dt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ct.setup(i,r,s,n,c);let h,g=bt;if(c!==null&&(h=ut.get(c),(g=xt).setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*tt()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ut.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function rn(e,t,n,r){be===!0&&K.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A=gt.get(n),A.init(t),j.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),xe=this.localClippingEnabled,(be=K.init(this.clippingPlanes,xe))===!0&&K.setGlobalState(this.clippingPlanes,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];rn(o,n,t,e),r.add(o)}else rn(i,n,t,e),r.add(i)}}),A=j.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let an=null;function on(){un.stop()}function sn(){un.start()}let un=new cn;un.setAnimationLoop(function(e){an&&an(e)}),typeof self<`u`&&un.setContext(self),this.setAnimationLoop=function(e){an=e,q.setAnimationLoop(e),e===null?un.stop():un.start()},q.addEventListener(`sessionstart`,on),q.addEventListener(`sessionend`,sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){x(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;let n=q.enabled===!0&&q.isPresenting===!0,r=M!==null&&(F===null||n)&&M.begin(N,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(t),t=q.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,F),A=gt.get(e,j.length),A.init(t),A.state.textureUnits=G.getTextureUnits(),j.push(A),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):he.setFromProjectionMatrix(Ce,ge,t.reversedDepth),xe=this.localClippingEnabled,be=K.init(this.clippingPlanes,xe),k=ht.get(e,ne.length),k.init(),ne.push(k),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&dn(e,t,-1/0,N.sortObjects)}dn(e,t,0,N.sortObjects),k.finish(),N.sortObjects===!0&&k.sort(null,null),(et=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1)&&vt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&K.beginShadows();let i=A.state.shadowsArray;if(_t.render(i,e,t),be===!0&&K.endShadows(),(r&&M.hasRenderPass())===!1){k.opaque;let n=k.transmissive;if(A.setupLights(),t.isArrayCamera){let r=t.cameras;if(n.length>0)for(let e=0,t=r.length;e<t;e++)r[e];et&&vt.render(e);for(let t=0,n=r.length;t<n;t++){let n=r[t];Tn(k,e,n,n.viewport)}}else n.length,et&&vt.render(e),Tn(k,e,t)}F!==null&&oe===0&&(G.updateMultisampleRenderTarget(F),G.updateRenderTargetMipmap(F)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),Ct.resetDefaultState(),se=-1,I=null,j.pop(),j.length>0?(A=j[j.length-1],G.setTextureUnits(A.state.textureUnits),be===!0&&K.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,ne.pop(),k=ne.length>0?ne[ne.length-1]:null};function dn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&B.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=ft.update(e),a=e.material;a.visible&&k.push(e,i,a,n,B.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ft.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),B.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),B.copy(e.boundingSphere.center)),B.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,B.z,s,t)}}else a.visible&&k.push(e,i,a,n,B.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dn(i[e],t,n,r)}function Tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),be===!0&&K.setGlobalState(N.clippingPlanes,n),r&&U.viewport(L.copy(r)),i.length>0&&En(i,t,n),a.length>0&&En(a,t,n),o.length>0&&En(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function En(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=Ee);let r=W.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=pt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=pt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=lt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=pt.getUniforms(e),e.onBeforeCompile(s,N),d=pt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=K.uniform),ar(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ia.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e,t,n,r,i){t.isScene!==!0&&(t=Ee),G.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?N.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:nt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=lt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=A.state.lights;if(be===!0&&(xe===!0||e!==I)){let t=e===I&&r.id===se;K.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==K.numPlanes||v.numIntersection!==K.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tr(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?rr(r,t,i,s,h):nr(r,t,i));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(U.useProgram(S.program)&&(T=w=C=!0),r.id!==se&&(se=r.id,w=!0),C||I!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(V,`projectionMatrix`,e.projectionMatrix),E.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(V,we.setFromMatrixPosition(e.matrixWorld)),H.logarithmicDepthBuffer&&E.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),I!==e&&(I=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(V,`sunShadowMap`,y.state.sunShadowMap,G),y.state.directionalShadowMap.length>0&&E.setValue(V,`directionalShadowMap`,y.state.directionalShadowMap,G),y.state.spotShadowMap.length>0&&E.setValue(V,`spotShadowMap`,y.state.spotShadowMap,G),y.state.pointShadowMap.length>0&&E.setValue(V,`pointShadowMap`,y.state.pointShadowMap,G)),i.isSkinnedMesh){E.setOptional(V,i,`bindMatrix`),E.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(V,`boneTexture`,e.boneTexture,G))}i.isBatchedMesh&&(E.setOptional(V,i,`batchingTexture`),E.setValue(V,`batchingTexture`,i._matricesTexture,G),E.setOptional(V,i,`batchingIdTexture`),E.setValue(V,`batchingIdTexture`,i._indirectTexture,G),E.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(V,`batchingColorTexture`,i._colorsTexture,G));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&yt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Co()),w){if(E.setValue(V,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&sr(D,T),a&&r.fog===!0&&mt.refreshFogUniforms(D,a),mt.refreshMaterialUniforms(D,r,1,de,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ee,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}ia.upload(V,ir(v),D,G)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ia.upload(V,ir(v),D,G),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(V,`center`,i.center),E.setValue(V,`modelViewMatrix`,i.modelViewMatrix),E.setValue(V,`normalMatrix`,i.normalMatrix),E.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];wt.update(n,S),wt.bind(n,S)}}return S}function sr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return F},this.setRenderTarget=function(e,t=0,n=0){F=e,ie=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),L.copy(e.viewport),R.copy(e.scissor),le=e.scissorTest,U.viewport(L),U.scissor(R),U.setScissorTest(le),se=-1;return}if(o.__webglFramebuffer===void 0)G.setupRenderTarget(e);else if(o.__hasExternalTextures)G.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);G.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&G.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,L.copy(e.viewport),R.copy(e.scissor),le=e.scissorTest}else L.copy(fe).multiplyScalar(1).floor(),R.copy(z).multiplyScalar(1).floor(),le=pe;if(n!==0&&(r=P),U.bindFramebuffer(V.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(L),U.scissor(R),U.setScissorTest(le),i){let r=W.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}se=-1};function cr(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=H.textureFormatReadable(e.format),t.__typeReadable=H.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){x(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=cr(o);if(u.__formatReadable===!1){x(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){x(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,St.convert(c),St.convert(l),a)}finally{let e=F===null?null:W.get(F).__webglFramebuffer;U.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=cr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,St.convert(l),St.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=F===null?null:W.get(F).__webglFramebuffer;U.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await v(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.initTexture=function(e){e.isCubeTexture?G.setTextureCube(e,0):e.isData3DTexture?G.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?G.setTexture2DArray(e,0):G.setTexture2D(e,0),U.unbindTexture()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}},To=64,Eo=36,es=12,ts=6.75,ns=3,rs=es/To,is=25,as=4e-4,os=`
uniform sampler2D tAir;
vec2 airCell(vec2 c){return texelFetch(tAir,ivec2(clamp(c,vec2(0.),vec2(63.,35.))),0).xy;}
vec2 airAt(vec3 p){
vec2 u=vec2(p.x/${es.toFixed(2)} +.5,(p.y- ${ns.toFixed(2)})/${ts.toFixed(2)} +.5);
if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec2(0.);
vec2 g=u*vec2(${To}.,${Eo}.)-.5,i=floor(g),f=g-i;
return mix(mix(airCell(i),airCell(i+vec2(1,0)),f.x),mix(airCell(i+vec2(0,1)),airCell(i+vec2(1,1)),f.x),f.y);
}
`,ss=()=>new Float32Array(2304),cs=class{texture;vx=ss();vy=ss();nextX=ss();nextY=ss();pressure=ss();divergence=ss();offset=new Float32Array(9216);pointer=null;last={x:0,y:0};atRest=!0;constructor(){this.texture=new le(this.offset,To,Eo,e,ee),this.texture.minFilter=this.texture.magFilter=d,this.texture.needsUpdate=!0}point(e,t){this.pointer||(this.last={x:e,y:t}),(this.pointer?.x!==e||this.pointer.y!==t)&&(this.pointer={x:e,y:t},this.atRest=!1)}release(){this.pointer=null}step(e){if(this.atRest)return;this.stir(e),this.carry(e),this.project();let t=Math.exp(-e*2.6),n=0;this.each(r=>{let i=this.offset[r*4]=(this.offset[r*4]+this.vx[r]*e)*t,a=this.offset[r*4+1]=(this.offset[r*4+1]+this.vy[r]*e)*t;n=Math.max(n,Math.abs(i),Math.abs(a),Math.abs(this.vx[r]),Math.abs(this.vy[r]))}),n<as&&this.settle(),this.texture.needsUpdate=!0}settle(){for(let e of[this.vx,this.vy,this.pressure,this.offset])e.fill(0);this.atRest=!0}each(e){for(let t=1;t<35;t++)for(let n=1;n<63;n++)e(t*To+n,n,t)}stir(e){if(!this.pointer)return;let t=(this.pointer.x-this.last.x)/e,n=(this.pointer.y-this.last.y)/e;this.last={...this.pointer};let r=Math.hypot(t,n);if(r<.05)return;let i=Math.min(1,is/r);t*=i,n*=i;let a=(this.pointer.x/es+.5)*To,o=((this.pointer.y-ns)/ts+.5)*Eo;this.each((e,r,i)=>{let s=(r-a)**2+(i-o)**2;if(s>49)return;let c=Math.exp(-s/6)*.5;this.vx[e]+=(t-this.vx[e])*c,this.vy[e]+=(n-this.vy[e])*c})}carry(e){let{vx:t,vy:n}=this,r=Math.exp(-e*1.4);this.each((i,a,o)=>{let s=Math.min(62.99,Math.max(0,a-t[i]*e/rs)),c=Math.min(34.99,Math.max(0,o-n[i]*e/rs)),l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=u*To+l,m=e=>(e[p]*(1-d)+e[p+1]*d)*(1-f)+(e[p+To]*(1-d)+e[p+To+1]*d)*f;this.nextX[i]=m(t)*r,this.nextY[i]=m(n)*r}),[this.vx,this.nextX]=[this.nextX,this.vx],[this.vy,this.nextY]=[this.nextY,this.vy]}project(){let{vx:e,vy:t,pressure:n,divergence:r}=this;this.each(i=>{r[i]=(e[i+1]-e[i-1]+t[i+To]-t[i-To])*.5,n[i]*=.6});for(let e=0;e<6;e++)this.each(e=>n[e]=(n[e-1]+n[e+1]+n[e-To]+n[e+To]-r[e])*.25);this.each(r=>{e[r]-=(n[r+1]-n[r-1])*.5,t[r]-=(n[r+To]-n[r-To])*.5})}},ls=1.75,us=.7,ds=3.4,fs=2.2,ps=.9,ms=.45,hs=1.15,gs=[`turn`,`height`,`back`,`look`,`fov`,`shift`,`lift`,`pan`],_s=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function vs(e,t,n){let r=_s((n-us)/ds),i={...e};for(let n of gs)i[n]+=(t[n]-e[n])*r;let a=Math.min(hs,e.look*ms);return i.look-=a*_s(n/ps)*(1-r),i}var ys=e=>e>4.1,bs=2.35,xs=.25,Ss=1.5,Cs=1.3;function ws(e,t){return e.def.nodes.find(n=>n.id!==t&&e.nodes[n.id].strain>xs)?.id}function Ts(e,t,n){e.seconds+=n;let{strain:r,down:i}=t.nodes[e.id];(e.over>0||i>0||r===0)&&(e.over+=n)}function Es(e,t,n){return!n||n.seconds<Ss/3?t<fs?e:void 0:n.over<3.5?n.id:void 0}function ec(e,t,n){return n&&n.seconds>Ss/3?n.over<Cs?n.id:void 0:n||t<us?e:void 0}function tc(e,t,n,r){let i=_s(r.seconds/Ss),a=_s((r.over-Cs)/ds),o={...e};for(let r of gs){let s=e[r]+(t[r]-e[r])*i;o[r]=s+(n[r]-s)*a}return o}var nc=e=>e.over>4.7,rc=[`turn`,`sway`,`walk`,`assemble`,`climb`],ic=2.7,ac=.3,oc=.25,sc=e=>(e*ic).toFixed(3),cc=`
void swing(inout vec3 p,inout vec3 n,vec3 joint,float angle){
float s=sin(angle),c=cos(angle);
p-=joint;
p=vec3(p.x,p.y*c+p.z*s,p.z*c-p.y*s)+joint;
n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s);
}
void walk(inout vec3 p,inout vec3 n,float bone,float at){
float side=p.x<0.?-1.:1.;
at+=side>0.?0.:3.14159;
float hip=.44*sin(at),lift=max(cos(at),0.);
if(bone>2.5&&bone<4.5)swing(p,n,vec3(0.,${sc(.5)},0.),-.12-.95*lift*lift);
if(bone>.5&&bone<4.5)swing(p,n,vec3(0.,${sc(.92)},0.),hip+.04);
if(bone>6.5)swing(p,n,vec3(0.,${sc(1.13)},0.),.42-.22*sin(at));
if(bone>4.5)swing(p,n,vec3(0.,${sc(1.41)},0.),-.40*sin(at));
p.y+=.12+ ${sc(.018)}*cos(2.*at);
}
`,lc={copies:5,apart:.62,step:.7},uc=`
vec3 pixelled(vec3 p,float part,float bone,float size){
float edge=${ac}*size;
vec2 q=vec2(p.x,p.y- ${oc});
if(part<.5){
vec2 line=floor((q+.02)/${ac})*${ac},kept=floor((q+.02)/edge)*edge;
if(bone<1.5)p.x+=kept.x-line.x;
else p.y+=kept.y-line.y;
return p;
}
vec2 cell=floor(q/edge);
p.xy=(cell+.5)*edge+(q-(floor(q/${ac})+.5)*${ac})*size+vec2(0.,${oc});
p.z*=sqrt(size);
float h=h1(cell+3.5),g=h1(cell.yx+9.5);
float late=(8.-cell.x*size)/16.*.75+h*.35;
float loose=smoothstep(0.,.25,late-.84-.34*sin(uT*.32));
return p+loose*vec3(-.3-1.1*h,(g-.5*smoothstep(0.,1.6,cell.y*edge))*1.9+.12*sin(uT*.9+h*20.),(h-.5)*2.);
}
`,dc=e=>`abs(motion - ${rc.indexOf(e)}.) < .5`,fc=`
void yaw(inout vec3 p,inout vec3 n,float angle){
float s=sin(angle),c=cos(angle);
p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);
n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);
}
${cc}
${uc}
vec3 posed(vec3 p,vec4 facing,float motion,float knob,float pick,out vec3 n,out float part,out float faint){
part=floor((facing.w+.5)/16.);
float bone=facing.w-part*16.;
n=facing.xyz/127.;
faint=1.;
if(${dc(`turn`)}){
yaw(p,n,bone>1.5?uT*-.05:.5+uT*.16);
}else if(${dc(`sway`)}){
yaw(p,n,.42+.2*sin(uT*.35));
}else if(${dc(`walk`)}){
if(part>2.5){
yaw(p,n,uT*-.06);
}else{
float copy=part>1.5?1.+floor(pick*${lc.copies}.*.9999):0.;
walk(p,n,bone,knob*6.28319-copy*${lc.step});
p.z+=1.-copy*${lc.apart};
if(copy>.5)faint=.8*pow(.68,copy-1.);
yaw(p,n,-1.+.2*sin(uT*.22));
if(dot(n,n)<.01)p+=(cameraPosition-p)*.04;
}
}else if(${dc(`assemble`)}){
float fine=knob*2.,from=min(floor(fine),1.);
vec3 a=pixelled(p,part,bone,exp2(2.-from)),b=pixelled(p,part,bone,exp2(1.-from));
p=mix(a,b,fine-from);
yaw(p,n,.24+.12*sin(uT*.3));
}else{
p.y+=part>.5?.13*sin(uT*1.7):.09*sin(uT*.9-bone*.6);
yaw(p,n,.6+uT*.12);
}
return p;
}
`,pc=()=>Array.from({length:8},()=>1),mc=`
uniform vec2 uIris;
float spread(float away){
return min(uIris.y*max(abs(away-uIris.x)-.5,0.)/uIris.x,.16);
}
`,hc=.1,gc=2.4,_c=4.2,vc=12,yc=class{uniforms;open=0;aim=new C(.5,.5,1,1);near=1/vc;speed=0;at=new o;held=new C;seen=new o;constructor(e){this.uniforms=e}step(e,t,n,r=.5){if(this.open+=(Number(n!==void 0)-this.open)*(1-Math.exp(-e*gc)),!n&&this.open<.004&&(this.open=0),n){this.at.copy(n);let t=this.open<.05?1:1-Math.exp(-e*_c),{held:i}=this;i.x+=(n.x-i.x)*t,i.y+=(n.y-i.y)*t,i.z+=(n.z-i.z)*t,i.w+=(r-i.w)*t}let{value:i}=this.uniforms.uIris;if(this.open>0){let{seen:n,aim:r}=this;n.copy(this.at).applyMatrix4(t.matrixWorldInverse);let i=Math.max(-n.z,t.near*2),a=this.near-1/i,o=(this.speed+_c*a)*e,s=Math.exp(-4.2*e);this.near=1/i+(a+o)*s,this.speed=(this.speed-_c*o)*s;let{x:c,y:l,z:u,w:d}=this.held;n.set(c,l,u).project(t);let f=d/(i*2*Math.tan(t.fov*Math.PI/360));r.set(n.x/2+.5,n.y/2+.5,f/t.aspect,f)}else this.near=1/vc,this.speed=0;i.set(1/this.near,hc*this.open)}};function bc(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var xc=e=>e*18-117,Sc=12.6,Cc=12,wc=.02,Tc=.011,Ec=.44,el=.84,tl=.5,nl=20,rl=.12,il=3,al=.17,ol=.9,sl=[.1,.2],cl=99,ll=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function ul(e,t){let[n,r]=[e.x-t.x,e.z-t.z],i=n*n+r*r;if(i<1e-6)return 0;let a=t.x*n+t.z*r,o=t.x*t.x+t.z*t.z-Sc*Sc,s=(Math.sqrt(Math.max(0,a*a-i*o))-a)/i;return Math.atan2(t.x+n*s,-(t.z+r*s))*180/Math.PI}var dl=class{light;calm;supplies=[];dark=1/0;constructor(e,t){this.light=e,this.calm=t}cut(e=0){this.dark=e}get powered(){return this.dark<rl?14:Math.min(14,Math.max(0,(this.dark-il)/al))}get darkness(){let e=0;for(let{x:t}of this.light)e+=t;return Math.max(0,1-e/14/el)}step(e,t,n,r,i){this.supplies.length!==i.length&&(this.supplies=i.map((e,r)=>({angle:ul(n[r],t),down:e,since:cl}))),this.supplies.forEach((r,a)=>{i[a]!==r.down&&Object.assign(r,{down:i[a],since:0}),r.since+=e,r.since>(r.down?cl:2)&&(r.angle=ul(n[a],t))}),this.dark+=e,this.light.forEach((t,n)=>{let i=1,a=0,o=0,s=0;for(let e=0;e<this.supplies.length;e++){let t=this.supplies[e],c=Math.abs(xc(n)-t.angle);i*=1-this.outage(t,c)*(1-ll((c-Cc)/44));let l=1/(1+(c/nl)**4),u=r[e];a+=u.x*l,o+=Math.min(1,Math.max(0,u.z,(u.x-.75)*4))*l,s+=l}let c=this.supplyOf(n),l=wc+(el+tl*a/s-wc)*i*c;t.x+=(l-t.x)*(1-Math.exp(-e*18));let u=this.dark-il-n*al,d=u>0&&u<ol?1-u/ol:0,f=Math.max(o/s,d)*i;t.y+=(f-t.y)*(1-Math.exp(-e*(d?18:2.5)))})}supplyOf(e){if(this.dark<rl)return 1.8;let t=this.dark-il-e*al;return t<0||t>sl[0]&&t<sl[1]?0:1}outage({down:e,since:t},n){let r=t-n*Tc,i=r>0?e:!e;return!this.calm&&r>0&&r<Ec&&Math.sin(r*29)<-.2&&(i=!i),+i}},fl=32767,pl=e=>Math.round(e/8*fl),ml=e=>e/fl*8;function hl(e,t){return e/t<.85?`tall`:t<480?`side`:`wide`}function gl({at:[e,t,n]},r){return r===`tall`?new o(t*2.35,3.6-e*1.95,n*.8):r===`side`?new o(e*2.5,3.35-t*2.5,n*.5):new o(e*2.7,3.35-t*1.95,n*1.7)}var _l=Math.PI*2,vl=(e,t)=>Math.floor(e()*t)/(t-1)-.5,yl=e=>e()-.5,bl={service(e){let t=()=>yl(e)*.92,n=()=>e()<.5?-.46:.46,r=e()<.16?[n(),n(),t()]:[n(),t(),t()],i=Math.floor(e()*3);return[r[i],r[(i+1)%3],r[(i+2)%3]]},store(e){let t=e()*_l;if(e()<.62){let n=e()<.6?.5:Math.sqrt(e())*.5;return[Math.cos(t)*n,vl(e,4)*.92,Math.sin(t)*n]}return[Math.cos(t)*.5,yl(e)*.92,Math.sin(t)*.5]},queue(e){let t=e()*_l;return[(e()<.7?vl(e,7):yl(e))*1.5,Math.cos(t)*.27,Math.sin(t)*.27]},client(e){let t=yl(e)*.04;return e()<.42?e()<.5?[e()<.5?-.4:.4,yl(e)*1.05,t]:[yl(e)*.8,e()<.5?-.525:.525,t]:[yl(e)*.64,e()<.75?vl(e,7)*.8:yl(e)*1.05,t]},device(e){let t=Math.floor(e()*3)-1,n=e()<.5?vl(e,6):yl(e);return[t*.36+yl(e)*.26,n,e()<.5?.14:-.14]},external(e){let t=e()*_l,n=Math.cos(t)*.48,r=Math.sin(t)*.48;return[[n,r,0],[0,n,r],[n,0,r]][Math.floor(e()*3)]}},X=.5,xl=Math.cos(X),Sl=Math.sin(X),Cl={service:.92,store:.92,queue:.54,client:1.05,device:1,external:0},wl={wide:1.22,tall:.9,side:.95},Tl=e=>wl[e];function El(e,t,n,r){let i=e.nodes.map(e=>gl(e,t)),a=Tl(t),o=e.nodes.map(e=>bl[e.kind]);for(let e=0;e<r.length/4;e++){let t=e%o.length,[s,c,l]=o[t](n),u=i[t];r[e*4]=pl(u.x+(s*xl+l*Sl)*a),r[e*4+1]=pl(u.y+c*a),r[e*4+2]=pl(u.z+(l*xl-s*Sl)*a)}}var[eu,tu]=[Math.cos(X).toFixed(4),Math.sin(X).toFixed(4)],Z=`
uniform float uT,uLines,uWave,uPulse,uHolo,uBeamSteps,uStir,uRain,uFlash,uMains;
uniform vec4 uStrike,uBlaze,uTorch;
uniform vec3 uBlazeTint,uTorchAt;
uniform vec3 uGlow,uCool,uBeam,uWarm,uLightScale;
uniform vec4 uN[8];
uniform vec2 uLamps[14];
float h1(vec2 p){
p=fract(p*vec2(123.34,456.21));
p+=dot(p,p+45.32);
return fract(p.x*p.y);
}
float ns(vec2 p){
vec2 i=floor(p),f=fract(p);
f=f*f*(3.-2.*f);
return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){
return ns(p)*.5+ns(p*2.03)*.25+ns(p*4.1)*.125+ns(p*8.3)*.0625;
}
const vec3 CENTRE=vec3(0.,2.,0.);
const vec3 OCULUS=vec3(0.,12.9,-1.5);
const float OCULUS_R=5.6;
const vec3 MOONWARD=vec3(9.3,8.2,8.6);
vec3 amounts(vec3 stored){
stored=clamp(stored,0.,1.);
return stored*stored*stored*uLightScale;
}
float mains(vec3 p){
return smoothstep(0.,1.,uMains-clamp(atan(p.x,-p.z)/.314159+6.5,0.,13.));
}
vec3 lampLight(vec3 p){
float a=clamp(atan(p.x,-p.z)/.314159+6.5,0.,13.);
int i=int(min(a,12.));
vec2 near=mix(uLamps[i],uLamps[i+1],smoothstep(.25,.75,a-float(i)));
vec2 all=(uLamps[3]+uLamps[5]+uLamps[8]+uLamps[10])*.25;
vec2 l=mix(all,near,smoothstep(3.,9.,length(p.xz)));
return uWarm*l.x*mix(vec3(1.),vec3(1.3,.66,.30),l.y);
}
vec3 skyLight(float a){return mix(uCool,uBeam,smoothstep(.10,.45,a/uLightScale.x))*a;}
vec3 lightFrom(vec3 a,vec3 p){return skyLight(a.x)+lampLight(p)*a.y+uGlow*uHolo*a.z;}
const vec3 TORCH=vec3(1.,.93,.80);
float cone(vec3 way){
float c=dot(way,uTorch.xyz);
return uTorch.w*(.56*smoothstep(.9915,.9985,c)+.40*smoothstep(.9745,.9815,c)+.04*smoothstep(.76,.975,c));
}
`,nu=`
uniform vec3 uMid[8],uBulk[8];
uniform int uStand;
vec3 facing(vec3 v){return vec3(v.x*${eu} -v.z*${tu},v.y,v.x*${tu} +v.z*${eu});}
vec3 unfacing(vec3 v){return vec3(v.x*${eu} +v.z*${tu},v.y,v.z*${eu} -v.x*${tu});}
`,ru=`
${nu}
float past(vec3 p,vec3 to,float d2){
float a=1.,per=1./d2;
for(int k=0;k<8;k++){
if(k>=uStand)break;
vec3 off=uMid[k]-p;
float t=clamp(dot(off,to)*per,0.,.98);
vec3 q=(off-to*t)*uBulk[k];
q*=q;
float soft=.05+.42*t;
a*=smoothstep(1.-soft,1.+soft,sqrt(sqrt(dot(q,q))));
}
return a;
}
`,iu=`
${Z}
vec3 fog(vec3 c,vec3 p,vec3 eye){
float far=max(length(p-eye)-9.,0.);
float air=1.-exp(-far*mix(.075,.035,smoothstep(0.,9.,p.y)));
return mix(c,uCool*.022,air);
}
${ru}
vec3 blaze(vec3 p,vec3 n){
if(uBlaze.w<.004)return vec3(0.);
vec3 to=uBlaze.xyz-p;
float d2=dot(to,to),a=max(dot(n,to)/sqrt(d2),0.)*uBlaze.w*74./(d2+26.);
return a<.003?vec3(0.):uBlazeTint*a*mix(.12,1.,past(facing(p),facing(to),d2));
}
vec3 torch(vec3 p,vec3 n){
if(uTorch.w<.004)return vec3(0.);
vec3 to=uTorchAt-p;
float d2=dot(to,to),d=sqrt(d2),a=max(dot(n,to)/d,0.)*cone(-to/d)*4300./(d2+290.);
return a<.003?vec3(0.):TORCH*a*mix(.05,1.,past(facing(p),facing(to),d2));
}
uniform vec4 uPlan;
float drawing(vec3 p){
if(uPlan.w<.01)return-1.;
float d=length(p-uPlan.xyz),rim=min(uPlan.w*.11,.7);
if(d>uPlan.w+rim)return-1.;
vec3 tile=floor(vec3(length(p.xz)*4.,p.y*4.,atan(p.x,-p.z)/${(Math.PI/100).toFixed(5)}));
return uPlan.w-d+(h1(tile.xy+tile.z*7.)*2.-1.)*rim;
}
float ruled(float x,float bold){
float w=fwidth(x)*.75,near=abs(fract(x+.5)-.5),far=abs(fract(x/bold+.5)-.5)*bold;
return(1.-smoothstep(w*.4,w*1.6,near))*smoothstep(.5,.12,w)*.35+(1.-smoothstep(w*.6,w*2.,far));
}
vec4 paper(vec3 p,vec3 n,float inside){
float r=length(p.xz),a=atan(p.x,-p.z);
vec3 out_=vec3(p.x,0.,p.z)/max(r,.01);
float ring=smoothstep(.25,.6,1.-pow(dot(n,out_),2.)),storey=smoothstep(.25,.6,1.-n.y*n.y);
float spoke=smoothstep(.25,.6,1.-pow(dot(n,vec3(-out_.z,0.,out_.x)),2.))*smoothstep(.8,2.4,r);
float grid=max(max(ruled(r*2.,4.)*ring,ruled(p.y*2.,4.)*storey),ruled(a/${(Math.PI/100).toFixed(5)},5.)*spoke);
float hand=atan(uPlan.x,-uPlan.z),turn=abs(a-hand);
turn=min(turn,6.28319-turn)*r;
float w=max(fwidth(p.x)+fwidth(p.y)+fwidth(p.z),.004)*.7;
float level=abs(n.y)>.7?abs(r-length(uPlan.xz)):abs(p.y-uPlan.y);
float along=abs(n.y)>.7?r:p.y;
float dash=step(.12,abs(fract(along*.8)-.5)),dash2=step(.12,abs(fract(a*r*.8)-.5));
float centre=max(smoothstep(w*1.6,w*.6,turn)*dash,smoothstep(w*1.6,w*.6,level)*dash2);
float facing=abs(dot(n,normalize(cameraPosition-p)));
vec3 c=vec3(.006,.016,.042)*(.55+.75*facing)+vec3(.05,.12,.30)*grid*.55+vec3(.55,.80,1.)*centre*.7;
c+=vec3(.10,.22,.52)*smoothstep(min(uPlan.w*.10,.6),0.,inside)*.55;
return vec4(c,1.2);
}
float band(float d){
float a=smoothstep(uWave-1.6,uWave,d)*step(d,uWave)*step(uWave,50.);
float b=smoothstep(uPulse-1.1,uPulse,d)*step(d,uPulse)*smoothstep(34.,4.,uPulse);
return a*1.2+b*.35;
}
`,au=`
float moonAt(vec3 p){
vec2 q=p.xz-OCULUS.xz+MOONWARD.xz/MOONWARD.y*(OCULUS.y-p.y);
float edge=smoothstep(OCULUS_R,OCULUS_R-.5,length(q));
vec2 g=abs(vec2(mod(q.x,2.2),mod(q.y+1.5,3.))-vec2(1.1,1.5));
return edge*smoothstep(.16,.42,g.x)*smoothstep(.16,.42,g.y);
}
`,ou=`
${Z}
${ru}
${au}
float beam(vec3 eye,vec3 ray,float far){
vec2 k=MOONWARD.xz/MOONWARD.y;
vec2 o=eye.xz-OCULUS.xz+k*(OCULUS.y-eye.y),d=ray.xz-k*ray.y;
float a=dot(d,d),b=dot(o,d),c=dot(o,o)-OCULUS_R*OCULUS_R,h=b*b-a*c;
if(h<=0.)return 0.;
h=sqrt(h);
float from=max((-b-h)/a,0.),to=min((-b+h)/a,far);
if(to<=from)return 0.;
if(uBeamSteps<1.)return(to-from)*.5;
float dt=(to-from)/uBeamSteps,sum=0.;
float t=from+dt*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+floor(uT*24.))*43758.5);
for(float i=0.;i<uBeamSteps;i++,t+=dt)sum+=moonAt(eye+ray*t);
return sum*dt;
}
vec3 blazing(vec3 eye,vec3 r,float l){
if(uBlaze.w<.004)return vec3(0.);
float at=dot(uBlaze.xyz-eye,r),off=max(length(uBlaze.xyz-eye-r*at),.22);
float from=atan(-at/off),to=atan((l-at)/off),seen=.66;
if(uBeamSteps>=1.){
float step_=1./uBeamSteps;
float x=step_*fract(sin(dot(gl_FragCoord.xy,vec2(39.346,11.135))+floor(uT*24.))*43758.5);
seen=0.;
vec3 here=facing(eye+r*at),along=facing(r)*off,light=facing(uBlaze.xyz);
for(float i=0.;i<uBeamSteps;i++,x+=step_){
vec3 p=here+along*tan(mix(from,to,x)),way=light-p;
seen+=past(p,way,max(dot(way,way),.01))*step_;
}
}
return uBlazeTint*uBlaze.w*(to-from)*pow(off,-.55)*seen*seen*(.076+.028*uRain);
}
vec3 torchlight(vec3 eye,vec3 r,float l){
if(uTorch.w<.004)return vec3(0.);
float steps=max(uBeamSteps,5.),sum=0.;
float x=fract(sin(dot(gl_FragCoord.xy,vec2(21.317,47.853))+floor(uT*24.))*43758.5);
for(float i=0.;i<steps;i++){
float t=(i+x)/steps,far=l*t*t;
vec3 p=eye+r*far,to=uTorchAt-p;
float d2=max(dot(to,to),.01),light=cone(-to/sqrt(d2));
if(light>.01)sum+=light*past(facing(p),facing(to),d2)*2.*t/(d2+9.);
}
return TORCH*sum*l/steps*.42;
}
vec3 airLight(vec3 eye,vec3 r,float l){
vec3 c=uBeam*beam(eye,r,l)*.018;
vec3 m=vec3(clamp(eye.x+r.x*12.,-3.,3.),3.3,0.)-eye;
float along=dot(m,r),away=max(length(m-r*along),.5);
c+=uGlow*uHolo*(atan((l-along)/away)+atan(along/away))/away*.017;
c+=blazing(eye,r,l)+torchlight(eye,r,l);
vec3 p=eye+r*l;
float mist=exp(-max(p.y,0.)*1.1)*smoothstep(9.,3.,length(p.xz))*fbm(p.xz*.5+vec2(uT*.05,uT*.03));
return c+(uCool*.012+uGlow*uHolo*.010)*mist*(1.+1.6*uRain);
}
`,su=(e=``,t=``)=>`
${e}
attribute vec2 aLight;
varying vec3 vP,vN;
varying vec2 vL;
void main(){
vP=position;
vN=normal;
vL=aLight;
${t}
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`,cu=`
uniform sampler2D tCool,tWarm,tHolo;
uniform sampler2D tConcrete;
varying vec3 vP,vN;
varying vec2 vL;
vec3 bakedAt(vec2 uv){return amounts(vec3(texture2D(tCool,uv).r,texture2D(tWarm,uv).r,texture2D(tHolo,uv).r));}
float tilt(vec3 flat_,vec3 bumped,vec3 to){
to=normalize(to);
return clamp((max(dot(bumped,to),0.)+.22)/(max(dot(flat_,to),0.)+.22),.3,2.2);
}
vec3 lampNear(vec3 p){
float a=atan(p.x,-p.z),s=.314159;
a=(floor(a/s)+.5)*s;
return vec3(12.1*sin(a),.4,-12.1*cos(a));
}
vec2 across(vec3 p,vec3 n,out vec3 u,out vec3 v){
if(abs(n.y)>.7){u=vec3(1.,0.,0.);v=vec3(0.,0.,1.);return p.xz;}
u=normalize(cross(vec3(0.,1.,0.),n));
v=cross(n,u);
return vec2(dot(p,u),p.y/max(v.y,.3));
}
const float CAUSTICS=.9;
vec3 caustics(vec3 p,vec3 n){
if(uBeamSteps<1.)return vec3(0.);
vec3 to=vec3(p.x,0.,p.z);
to=to*min(3.5/max(length(to),.01),1.)-p;
float far=length(to);
float reach=max(dot(n,to/far),0.)*smoothstep(9.,1.5,p.y)*smoothstep(17.,6.,far);
if(reach<.01)return vec3(0.);
vec2 q=vec2(atan(p.x,-p.z)*11.,p.y*.8)*mix(1.5,.8,smoothstep(0.,8.,p.y));
if(n.y<-.7)q=p.xz*1.3;
q+=(vec2(ns(q*.7+uT*.11),ns(q*.7-uT*.13))-.5)*1.4;
float a=abs(ns(q+uT*vec2(.16,.22))-ns(q*1.07+7.3-uT*vec2(.19,.12)));
float net=pow(1.-a,14.)+.5*pow(1.-a,4.);
return(uGlow*uHolo+uCool*.25)*net*reach*(1.+uStir*1.5);
}
vec3 struck(vec3 p,vec3 n){
if(uFlash<.01)return vec3(0.);
vec3 to=vec3(uStrike.x,8.9,uStrike.z)-p;
float d=length(to),a=max(dot(n,to/d),0.)*260./(d*d+12.);
if(p.y<7.6)a*=smoothstep(.12,.5,abs(length(p.xz+to.xz*(7.6-p.y)/to.y)-3.6));
return vec3(.72,.85,1.)*uFlash*a;
}
vec3 relit(vec3 stored,vec3 n,vec3 bumped){
stored.x*=tilt(n,bumped,OCULUS-vP);
stored.y*=tilt(n,bumped,lampNear(vP)-vP);
stored.z*=tilt(n,bumped,vec3(clamp(vP.x,-3.,3.),3.,0.)-vP);
return lightFrom(stored,vP)+struck(vP,bumped);
}
`,lu=`
uniform float uRise[8];
float sunk(int k,float homeY,float tall){
return(homeY+tall*.5+.1)*(1.-smoothstep(.22,1.,uRise[k]));
}
`,uu=`
vec3 working(float busy){
return mix(vec3(.62,.76,1.),vec3(1.,.74,.44),smoothstep(.6,.98,busy));
}
`,du=`
varying vec4 vC;
void main(){
float a=smoothstep(.5,.12,length(gl_PointCoord-.5));
gl_FragColor=vec4(vC.rgb,1.)*vC.a*a;
}
`,fu=`
varying vec4 vC;
void main(){
vec2 q=gl_PointCoord-.5;
float r=length(q);
if(r>.5)discard;
float shade=mix(.55+.45*smoothstep(.30,.46,r),1.1-r*.9-q.y*.35,vC.a);
gl_FragColor=vec4(vC.rgb*shade,smoothstep(.5,.38,r)*mix(.62,1.,vC.a));
}
`,pu=5.25,mu=pu*2,hu=192,gu=mu/hu,_u=1/60,vu=3,yu=1.9,bu=(yu*_u/gu)**2,xu=.24,Su=5,Cu=.016,wu=.07,Tu=130,Eu=.9,ed=Math.PI*pu**2/Eu**2,td=[5,9],nd=`
varying vec2 vU;
void main(){
vU=uv;
gl_Position=vec4(position.xy,0.,1.);
}
`,rd=`
varying vec2 vU;
uniform sampler2D tWater;
uniform vec4 uHand;
uniform vec3 uDrop;
uniform float uPush;
uniform vec3 uShower;
const float SIZE=${mu.toFixed(3)},E=1./${hu}.;
float at(vec2 p,vec2 way,float here){
return length(p+way*SIZE)>${pu.toFixed(3)}?here:texture2D(tWater,vU+way).r;
}
float dent(float d,float r){d=d*d/(r*r);return(1.-d)*exp(-d);}
float luck(vec2 p){return fract(sin(dot(p+uShower.yz,vec2(12.9898,78.233)))*43758.5453);}
void main(){
vec2 p=(vU-.5)*SIZE,s=texture2D(tWater,vU).rg;
float around=at(p,vec2(E,0.),s.r)+at(p,vec2(-E,0.),s.r)+at(p,vec2(0.,E),s.r)+at(p,vec2(0.,-E),s.r);
float v=(s.g+(around-4.*s.r)*${bu.toFixed(5)})*.991;
float h=(s.r+v)*.9985;
vec2 a=p-uHand.xy,b=uHand.zw-uHand.xy;
float along=clamp(dot(a,b)/max(dot(b,b),1e-6),0.,1.);
h-=uPush*dent(length(a-b*along),${.17.toFixed(3)});
h-=uDrop.z*dent(length(p-uDrop.xy),${xu.toFixed(3)});
vec2 field=floor(p/${Eu.toFixed(2)});
if(luck(field)<uShower.x){
vec2 hit=(field+.25+.5*vec2(luck(field+31.),luck(field+57.)))*${Eu.toFixed(2)};
h-=${.011.toFixed(4)}*dent(length(p-hit),.09);
}
gl_FragColor=vec4(h,v,0.,1.);
}
`,id=`
uniform sampler2D tWater;
float heightAt(vec2 p){
return texture2D(tWater,p/${mu.toFixed(3)} +.5).r*step(length(p),${5.1953125.toFixed(3)});
}
vec2 slopeAt(vec2 p){
const vec2 e=vec2(1./${hu}.,0.);
vec2 u=p/${mu.toFixed(3)} +.5;
vec2 rise=vec2(
texture2D(tWater,u+e.xy).r-texture2D(tWater,u-e.xy).r,
texture2D(tWater,u+e.yx).r-texture2D(tWater,u-e.yx).r
)/${(2*gu).toFixed(5)};
return rise*smoothstep(${pu.toFixed(3)},${5.13.toFixed(3)},length(p));
}
`;function ad(e,t){let n=Math.min(1,(pu-xu*2)/Math.max(Math.hypot(e,t),1e-6));return[e*n,t*n]}var od=class{random;surface;unrest=0;rain=0;targets=[0,1].map(()=>new t(hu,hu,{type:a,format:xe,depthBuffer:!1}));quad;camera=new h(-1,1,1,-1,0,1);uniforms={tWater:{value:null},uHand:{value:new C},uDrop:{value:new o},uPush:{value:0},uShower:{value:new o}};drops=[];hand;last;owed=0;nextDrip=0;constructor(e){this.random=e,this.surface={value:this.targets[0].texture},this.quad=new k(new N(2,2),new R({uniforms:this.uniforms,vertexShader:nd,fragmentShader:rd,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1}compile(e){return e.setRenderTarget(this.targets[1]),e.compileAsync(this.quad,this.camera)}drop(e,t,n,r){let[i,a]=ad(e,t);this.drops.push({x:i,z:a,at:n,strength:r})}touch(e,t){this.hand=e===void 0||t===void 0||Math.hypot(e,t)>5.25?void 0:{x:e,z:t}}step(e,t,n){if(this.owed=Math.min(this.owed+n/_u,vu),this.unrest=Math.max(this.unrest*Math.exp(-n*.9),this.rain*.6),t>this.nextDrip){let[e,n]=td;if(this.nextDrip){let e=this.random()*Math.PI*2,n=Math.sqrt(this.random())*4.25;this.drop(Math.cos(e)*n,Math.sin(e)*n,t,.35)}this.nextDrip=t+e+this.random()*(n-e)}for(;this.owed>=1;this.owed--)this.advance(e,t,n)}advance(e,t,n){let{uniforms:r,hand:i,targets:a}=this,o=this.last??i;if(r.uPush.value=0,i&&o){let e=Math.min(1,Math.hypot(i.x-o.x,i.z-o.z)/n/Su);r.uHand.value.set(o.x,o.z,i.x,i.z),r.uPush.value=Cu*e,this.unrest+=(1-this.unrest)*e*.05}this.last=i;let s=this.drops.findIndex(e=>e.at<=t),[c]=s<0?[]:this.drops.splice(s,1);r.uDrop.value.set(c?.x??0,c?.z??0,wu*(c?.strength??0)),c&&(this.unrest+=(1-this.unrest)*Math.min(1,c.strength*.4));let l=this.rain*Tu*_u/ed;r.uShower.value.set(l,this.random()*50,this.random()*50),r.tWater.value=a[0].texture,e.setRenderTarget(a[1]),e.render(this.quad,this.camera),a.reverse(),this.surface.value=a[0].texture}},sd=.35,cd=pu*2/yu+5,ld=4.9,ud=`
uniform vec4 uShock[2];
uniform int uLying[2];
vec4 thrown(vec2 at,int k,float luck){
vec4 sum=vec4(0.);
for(int i=0;i<2;i++){
vec4 hit=uShock[i];
vec2 way=at-hit.xy;
float far=max(length(way),.01),t=hit.z-far/${yu.toFixed(2)} -luck*.14;
if(hit.w<=0.||t<=0.||(uLying[i]>>k&1)==0)continue;
float leap=hit.w*${3.3.toFixed(2)}*mix(.18,1.,luck*luck*luck)*pow(max(far,1.),-.3);
float whole=leap*${(2/ld).toFixed(4)},u=min(t,whole);
sum.y+=u*(leap- ${(ld/2).toFixed(3)}*u);
sum.xz+=way/far*leap*.16*(u/whole)*exp(-.8*(t-u));
sum.w=max(sum.w,hit.w*smoothstep(0.,.08,t)*exp(-2.4*t)*(.35+.65*luck));
}
return sum*smoothstep(${pu.toFixed(2)},${(pu-.3).toFixed(2)},length(at));
}
`,dd=class{rings;lying;constructor({uShock:e,uLying:t}){this.rings=e.value,this.lying=t.value}fall(e,t,n,r=1){let[i,a]=this.rings;this.set(i.w===0||a.w>0&&i.z>a.z?0:1,{x:e,z:t,since:0,lying:n},r)}step(e){for(let t of this.rings)t.z+=e,t.z>cd&&(t.w=0)}recall(e){this.rings.forEach((t,n)=>{let r=e[e.length-1-n];r&&r.since<cd?this.set(n,r,1):t.w=0})}set(e,{x:t,z:n,since:r,lying:i},a){this.rings[e].set(t,n,r-sd,a),this.lying[e]=i.reduce((e,t)=>e|1<<t,0)}},fd=e=>sd+e/yu,Q=(e,t)=>Array.from({length:e},(e,n)=>t(n));function pd(){return{uT:{value:0},uLines:{value:0},uWave:{value:0},uPulse:{value:99},uCool:{value:new o},uBeam:{value:new o},uWarm:{value:new o},uHolo:{value:0},uGlow:{value:new o(.75,.88,1)},uLightScale:{value:new o(1,1,1)},uBeamSteps:{value:10},uStir:{value:0},uRain:{value:0},uSoaked:{value:0},uStill:{value:0},uFlash:{value:0},uStrike:{value:new C},uShock:{value:Q(2,()=>new C(0,0,0,0))},uLying:{value:Q(2,()=>0)},uBlaze:{value:new C(0,0,0,0)},uBlazeTint:{value:new o(1,.58,.24)},uTorch:{value:new C(0,0,-1,0)},uTorchAt:{value:new o},uPlan:{value:new C(0,0,0,0)},uMid:{value:Q(8,()=>new o)},uStand:{value:0},uBulk:{value:Q(8,()=>new o)},uN:{value:Q(8,()=>new C)},uC:{value:Q(8,()=>new o)},uRise:{value:Q(8,()=>1)},uKept:{value:Q(8,()=>new o(0,0,1))},uWhirl:{value:0},uBeat:{value:new o},uReach:{value:Q(8,()=>new C(0,1,0,0))},uEnds:{value:Q(10,()=>new o(99,99,0))},uF:{value:Q(10,()=>new o(0,0,1))},uOther:{value:new o},uMend:{value:Q(8,()=>0)},uAside:{value:Q(8,()=>new C)},uCopy:{value:Q(8,()=>new C)},uLost:{value:Q(8,()=>new c)},uCable:{value:Q(8,()=>0)},uBefore:{value:Q(8,()=>new o)},uAfter:{value:Q(8,()=>new o)},uBreak:{value:Q(8,()=>new C)},uPause:{value:Q(8,()=>new c(0,-1))},uIris:{value:new c(12,0)},uSear:{value:new c(-1,0)},uCharge:{value:Q(8,()=>0)},uTall:{value:Q(8,()=>0)},uLit:{value:Q(8,()=>1)},uOpen:{value:Q(8,()=>0)},uMains:{value:14},uLamps:{value:Q(14,()=>new c(1,0))},uAway:{value:0},uShade:{value:Q(8,()=>0)},uHandAt:{value:new o},uHandWay:{value:new o(0,0,-1)},uShown:{value:0},uMotion:{value:new c},uEmber:{value:new c(-1,-1)},uKnob:{value:new c},uSwap:{value:0},uParts:{value:pc()},uTower:{value:0},uCount:{value:1},uMix:{value:1},uForm:{value:0},uPx:{value:1}}}var md={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100},hd=[.16,.52,.32],gd=`
${Z}
${au}
${os}
${mc}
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
`;function _d(e){let t=bc(11),n=new Float32Array(e*3),r=new Float32Array(e*2);for(let i=0;i<e;i++){let a=(i+.5)/e,o=a<hd[0]?0:a<hd[0]+hd[1]?1:2,s=t()*Math.PI*2,c=o===1?Math.sqrt(t())*5.5:.35+t()*.95,l=o===0?[(t()-.5)*20,t()*10,11-t()*22]:[Math.cos(s)*c,o===1?t()*10.5:(t()-.5)*1.7,Math.sin(s)*c];n.set(l,i*3),r.set([o,t()],i*2)}return{position:n,kind:r}}function vd(e,t,n){let{position:r,kind:i}=_d(n),a=new P;a.setAttribute(`position`,new z(r,3)),a.setAttribute(`aKind`,new z(i,2));let o=new R({...md,uniforms:{...e,tAir:{value:t.texture}},vertexShader:gd,fragmentShader:du}),s=new E(a,o);return s.frustumCulled=!1,s}var yd=.28,bd=13,xd=40;function Sd(e,t,n,r=1){let i=Math.max(e.tall*1.55,e.wide*1.25/n)*r/(2*Math.tan(xd*Math.PI/360))+e.wide/2,a=X+bd*Math.PI/180,[o,s]=[e.x+Math.sin(a)*i,e.z+Math.cos(a)*i],c=e.y+e.tall*.22,l=s/(s-e.z);return{turn:Math.atan2(o,s)*180/Math.PI,height:c,back:Math.hypot(o,s),look:c+(e.y-c)*l,fov:xd,shift:t===`side`?.08:0,lift:.08,pan:o+(e.x-o)*l}}var Cd=`
const vec2 OWN=vec2(${Math.cos(X).toFixed(5)},${Math.sin(X).toFixed(5)});
vec3 own(vec3 p){return vec3(p.x*OWN.x-p.z*OWN.y,p.y,p.x*OWN.y+p.z*OWN.x);}
`,wd=.1,Td=.05,Ed=.3,ef=1.1,tf=e=>1+wd*Math.max(e-1,0);function nf(e,t,n){let r=t-e,i=n/ef*Math.max(1,Math.abs(r));return Math.abs(r)<=i?t:e+Math.sign(r)*i}function rf(e,t){let n=Math.floor(t),r=t-n,i=r*r*(3-2*r),a=n+i,o=tf(a)/a,s=e<n?1:i,c=e<n?0:Ed*Math.sin(Math.PI*r),l=Td*Math.min(a-1,1);return[-.5+o*(e+s/2)+c,Math.max(o*s-l,0)]}function af(e,t){let n=0;for(let r=2;r<=t;r++)e*(61+37*r)%1<1/r&&(n=r-1);return n}var of=`
vec2 storey(float i,float w){
float whole=floor(w),t=w-whole;
float grown=t*t*(3.-2.*t);
float all=whole+grown;
float tall=1.+ ${wd}*(all-1.);
float each=tall/all;
float own=i<whole?1.:grown;
float lift=i<whole?0.:${Ed}*sin(3.14159*t);
float gap=${Td}*min(all-1.,1.);
return vec2(-.5+each*(i+own*.5)+lift,max(each*own-gap,0.));
}
float instanceOf(float seed,float n){
float mine=0.;
for(float m=2.;m<=n;m++)if(fract(seed*(61.+37.*m))<1./m)mine=m-1.;
return mine;
}
`,sf=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},cf=.7;function lf({down:e,standby:t},n,r,i){if(!Number.isFinite(e))return 0;let a=r<1&&e<=0?1-sf((r-cf)/.30000000000000004):sf((n-.15)/.45);return t>0?a*(1-sf(i*2)):a}function uf(e){return e.down>0?Math.max(0,1-e.down/rn(e)):1}function df(e,t){let n=rn(e)-e.down;return e.instances+(t-e.instances)*sf(n/ef)}var ff=`
${Z}
${of}
attribute float aOwner,aLevel,aInstance;
attribute vec4 aPatch,aBody;
uniform vec3 uC[8],uKept[8];
uniform float uMix,uForm,uAway,uTall[8],uCable[8];
varying vec3 vP,vN,vAt;
varying vec4 vPatch,vSeen;
${Cd}
void main(){
int k=int(aOwner+.5);
vec3 kept=uKept[k];
vec2 place=storey(aInstance,kept.z);
float later=aInstance-floor(kept.z),seen=later<0.?1.:later<1.?fract(kept.z):0.;
seen*=kept.x*smoothstep(.25,0.,uCable[k])*smoothstep(.8,1.,uForm)*smoothstep(.8,1.,uMix)*smoothstep(.2,0.,uAway);
vP=uC[k]+vec3(position.x,place.x*uTall[k]+position.y*place.y,position.z);
vN=normal;
vAt=own(vec3(position.x,position.y*place.y,position.z));
vPatch=aPatch*vec4(1.,abs(normal.y)<.5?place.y:1.,1.,abs(normal.y)<.5?place.y:1.);
float tall=1.+.1*max(kept.z-1.,0.);
vSeen=vec4(seen,kept.y,(place.x+.5+(aLevel-.5)*place.y)/tall,aBody.w);
gl_Position=seen>.004?projectionMatrix*viewMatrix*vec4(vP,1.):vec4(2.,2.,2.,1.);
}
`,pf=`
${Z}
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
`,mf=class{mesh;constructor(e){this.mesh=new k(tt(`position`,`normal`),new R({...md,uniforms:e,vertexShader:ff,fragmentShader:pf})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2}},hf=[{out:1.87,y:7.68},{out:3.6,y:7.58}],gf=(hf[0].out+hf[1].out)/2,_f=.62,vf=.24,yf=.07,bf=.3,xf=26,Sf=[.84,.94];function Cf(e,t,n){let r=hf[Math.hypot(e.x,e.z)<gf?0:1],i=Math.atan2(e.x,e.z)+t*_f/r.out;return n.set(Math.sin(i)*r.out,r.y,Math.cos(i)*r.out)}var wf=`

vec3 lampOver(vec3 aim,float side){
float outer=step(${gf.toFixed(3)},length(aim.xz));
float r=mix(${hf[0].out.toFixed(2)},${hf[1].out.toFixed(2)},outer);
float a=atan(aim.x,aim.z)+side*${_f.toFixed(2)}/r;
return vec3(sin(a)*r,mix(${hf[0].y.toFixed(2)},${hf[1].y.toFixed(2)},outer),cos(a)*r);
}

const float HAND=${vf.toFixed(2)};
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
`,Tf=new o,Ef=new o;function ep(e,t,r,i){Tf.subVectors(r,t),Ef.subVectors(t,e.origin);let a=Tf.lengthSq(),o=Tf.dot(e.direction),s=Tf.dot(Ef),c=e.direction.dot(Ef),l=n.clamp((o*c-s)/Math.max(a-o*o,1e-6),0,1);return e.at(Math.max(0,o*l+c),i),{along:l,gap:i.distanceTo(Ef.copy(t).addScaledVector(Tf,l))}}var tp=class{uniforms;lamp=new o;end=new o;at=new o;constructor(e){this.uniforms=e}step(e,t,r){let{uShade:i,uHandAt:a,uHandWay:o}=this.uniforms,{lamp:s,end:c,at:l}=this;if(r){let t=i.value.some(e=>e>0)?1-Math.exp(-e*xf):1;a.value.copy(r.origin),o.value.lerp(r.direction,t).normalize()}i.value.forEach((i,a,o)=>{let u=t[a],d=0;if(r&&u.w>0){Cf(u,0,s);let{along:e,gap:t}=ep(r,s,c.set(u.x,u.y,u.z),l);t<1.1&&(d=1-n.smoothstep(e,...Sf))}let f=d>i?e/yf:e/bf;o[a]=i+n.clamp(d-i,-f,f)})}},np={service:0,store:1,queue:2},rp=9;function ip(e,t,n,r=0){return{geometry:new B(e,t,n),patch:(r,i)=>Math.abs(i.x)>.5?[r.z,r.y,n/2,t/2]:Math.abs(i.y)>.5?[r.x,r.z,e/2,n/2]:[r.x,r.y,e/2,t/2],level:e=>e.y/t+.5,offset:r,half:[e/2,t/2,n/2]}}function ap(e,t,n=!1){return{geometry:new Ce(e,e,t,48),patch:(n,r)=>Math.abs(r.y)>.5?[Math.hypot(n.x,n.z),0,e,rp]:[0,n.y,rp,t/2],level:r=>(n?-r.x/(2*e):r.y/t)+.5,half:n?[t/2,e,e]:[e,t/2,e]}}var op={service:()=>[ip(.9,.9,.9)],store:()=>[ap(.485,.9)],queue:()=>[ap(.255,1.5,!0)],client:()=>[ip(.79,1.04,.03)],device:()=>[-.36,0,.36].map(e=>ip(.25,.98,.26,e)),external:()=>[]},sp=`
${Z}
${lu}
${of}
attribute float aOwner,aLevel,aInstance;
attribute vec4 aPatch,aBody;
uniform vec3 uC[8];
uniform vec4 uAside[8],uCopy[8];
uniform float uMix,uForm,uAway,uLit[8],uTall[8],uCable[8],uOpen[8],uCharge[8];
varying vec3 vP,vN,vAt,vEye;
varying vec4 vPatch,vState,vBody;
varying float vLevel,vShow,vOpen,vId,vKept,vCharge;
${Cd}
void main(){
int k=int(aOwner+.5);
vec4 s=uN[k];
vec2 place=storey(aInstance,s.w);
float later=aInstance-floor(s.w);
float there=later<0.?1.:later<1.?smoothstep(.8,1.,fract(s.w)):0.;
there*=smoothstep(.25,0.,uCable[k]);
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
`,cp=`
${Z}
${mc}
${uu}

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

${wf}
uniform float uPx,uSoaked;
uniform vec3 uC[8];
uniform vec2 uSear;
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
`,lp=class{mesh;constructor(e){this.mesh=new k(tt(`position`,`normal`),new R({uniforms:e,vertexShader:sp,fragmentShader:cp,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:201})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}};function up(e,t){let n=[],r=[],i=[],a=[],s=[],c=[],l=[],u=new o,d=new o,f=new o(0,1,0),p=new o(0,0,1),m=e.nodes.map((e,n)=>({node:e,k:n,z:gl(e,t).z})).sort((e,t)=>e.z-t.z);for(let{node:e,k:o}of m)for(let m of op[e.kind]()){let h=m.geometry.toNonIndexed(),g=h.getAttribute(`position`),_=h.getAttribute(`normal`);for(let h=0;h<g.count*e.max;h++){let v=h%g.count;c.push(Math.floor(h/g.count)),u.fromBufferAttribute(g,v),d.fromBufferAttribute(_,v),i.push(...m.patch(u,d)),a.push(m.level(u)),s.push(o),u.x+=m.offset??0,e.kind===`queue`&&(u.applyAxisAngle(p,-Math.PI/2),d.applyAxisAngle(p,-Math.PI/2)),u.applyAxisAngle(f,X).multiplyScalar(Tl(t)),d.applyAxisAngle(f,X),l.push(...m.half.map(e=>e*Tl(t)),np[e.kind]??-1),n.push(u.x,u.y,u.z),r.push(d.x,d.y,d.z)}m.geometry.dispose(),h.dispose()}let h=new P,g=(e,t,n)=>h.setAttribute(e,new H(t,n));return g(`position`,n,3),g(`normal`,r,3),g(`aPatch`,i,4),g(`aBody`,l,4),g(`aLevel`,a,1),g(`aOwner`,s,1),g(`aInstance`,c,1),h.setIndex(function(e){let t=Array.from({length:e},(e,t)=>t);return[...t.map(e=>e-e%3+2-e%3),...t]}(n.length/3)),h}var dp=()=>({at:new o,tint:new o(1,.58,.24),power:0}),fp={service:[.47,.46,.47],store:[.48,.46,.48],queue:[.76,.28,.28],client:[.42,.54,.11],device:[.5,.5,.2],external:[0,0,0]},pp=.95,mp={wide:1,side:.85,tall:.62},hp=.045,gp=.07,_p=.05,[vp,yp]=[Math.cos(X),Math.sin(X)],bp=class{uniforms;still;power=0;at=new o;constructor(e,t){this.uniforms=e,this.still=t}step(e,t,n,r){let{uBlaze:i,uBlazeTint:a,uT:o}=this.uniforms,s=t.reduce((e,t)=>t.power>e.power?t:e),c=t=>1-Math.exp(-e*t);if(s.power>0){let e=this.power<.03?1:c(s.pace??5);this.at.lerp(s.at,e),a.value.lerp(s.tint,e)}this.power+=(s.power*mp[r]-this.power)*c(s.pace??4),this.power<.004&&s.power===0&&(this.power=0);let{x:l,y:u,z:d}=this.at,f=this.still?0:o.value,p=(e,t)=>hp*Math.sin(f*e)*Math.sin(f*t+e),m=1+gp*Math.sin(f*9.1)*Math.sin(f*5.3);i.value.set(l+p(6.7,10.9),u+p(8.3,4.1),d-pp+p(5.9,9.7),0),i.value.w=this.power*m;let{uTorch:h,uSoaked:g}=this.uniforms;(this.power>0||h.value.w>0||g.value>0)&&this.arrange(n,r)}arrange({def:e,nodes:t},n){let{uBulk:r,uMid:i,uStand:a,uC:o,uN:s,uRise:c,uCable:l}=this.uniforms,u=Tl(n),d=0;e.nodes.forEach((e,n)=>{let{y:a,w:f}=s.value[n],p=t[e.id].down>0?1-a:c.value[n],m=u*p*(1-l.value[n]),h=tf(f),[g,_,v]=fp[e.kind];if(_*m*h<_p)return;r.value[d].set(1/(g*m),1/(_*m*h),1/(v*m));let{x:y,y:b,z:x}=o.value[n],S=b+_*u*(h-1);i.value[d++].set(y*vp-x*yp,S,y*yp+x*vp)}),a.value=d}},xp=3,Sp=2.8,Cp=1.5,wp=pu-.55,Tp=.24,Ep=1.35,em=`
uniform float uWhirl;
vec3 whirl(vec4 seed,out float core){
float u=fract(seed.x*53.+uT*${(1/26).toFixed(4)}*mix(.75,1.25,seed.y));
float r=mix(${wp.toFixed(2)},.10,pow(u,.85));
float off=fract(seed.z*71.)+fract(seed.w*97.)-1.;
core=1.-abs(off);
off*=fract(seed.y*13.)<.17?2.1:mix(.62,.85,u);
float a=floor(fract(seed.y*29.)*3.)*2.0944+off- ${Ep.toFixed(2)}*log(r/${wp.toFixed(2)})+uT*${Tp.toFixed(2)};
return vec3(cos(a)*r,sin(a)*r,u);
}
vec2 whirlSlope(vec2 p){
float r=max(length(p),.02),a=atan(p.y,p.x);
vec2 out1=p/r,around=vec2(-out1.y,out1.x);
float ridge=-sin(3.*(a+ ${Ep.toFixed(2)}*log(r/${wp.toFixed(2)})-uT*${Tp.toFixed(2)}));
float hollow=r*exp(-r*r*1.1);
return uWhirl*smoothstep(${pu.toFixed(2)},${(pu-.9).toFixed(2)},r)
*((around+out1*${Ep.toFixed(2)})*ridge*.085/max(r,.7)+out1*hollow*.55);
}
`,tm=e=>e.nodes.filter(e=>e.kind===`service`||e.kind===`store`),nm=e=>Math.max(xp,Math.ceil(tm(e).length/2)),rm=e=>e*e*(3-2*e),im=(e,t,n)=>t?Math.min(1,e+n/Sp):Math.max(-.5/Sp,e-n/Cp);function am(e,t,n){let r=new Set(tm(e).map(e=>e.id)),i=[...t.falls.map(e=>({...e,by:1})),...t.returns.map(e=>({...e,by:-1}))].filter(e=>r.has(e.id)&&e.at<n).sort((e,t)=>e.at-t.at),[a,o,s]=[-.5/Sp,0,0];for(let{at:t,by:r}of[...i,{at:n,by:0}])a=im(a,o>=nm(e),t-s),o+=r,s=t;return a}var om=class{uniforms;way=-1;there=!1;fire=dp();constructor(e){this.uniforms=e,this.fire.at.set(0,.55,0),this.fire.tint.set(1,.4,.13)}get level(){return this.uniforms.uWhirl.value}clear(){this.way=-1,this.there=!1,this.uniforms.uWhirl.value=this.fire.power=0}step(e,{def:t,nodes:n},r){let i=tm(t).filter(({id:e})=>n[e].down>0&&n[e].standby<=0).length>=nm(t);this.way=r?am(t,r.incident,r.at):im(this.way,i,e);let a=this.there&&!i&&this.way>.5;this.there=i;let o=rm(Math.max(0,this.way));return this.uniforms.uWhirl.value=o,this.fire.power=o*.85,a}},sm=5.6,cm=1.04,lm=.34,um=1.35,dm=1,fm=.55,pm=.55,mm=.5,hm=`
uniform vec3 uBeat;
float beatAt(float t){
float first=uBeat.x-t;
if(uBeat.z>0.)first=mod(first,uBeat.z);
vec2 since=vec2(first,first- ${lm.toFixed(2)});
vec2 glow=smoothstep(vec2(0.),vec2(.06),since)*exp(-5.5*max(since,0.));
return uBeat.y*(glow.x+.6*glow.y);
}
`,gm=`
float wakes(vec4 reach,float far){return reach.y*beatAt(reach.x+far*${(1/2.6).toFixed(3)});}
float passing(vec4 reach,float s){
float way=reach.z<0.?-s:s;
return(way>0.?reach.y:1.)*beatAt(reach.x+way*${(cm/sm).toFixed(4)} +(way>0.?abs(reach.z):0.));
}
vec2 stuck(vec4 reach){
if(reach.w<=0.)return vec2(0.);
float hold=max(abs(reach.z),.01),since=uBeat.x-reach.x;
if(uBeat.z>0.)since=mod(since,uBeat.z);
float dies=step(reach.y,0.),rise=clamp(since/hold,0.,1.);
return vec2(step(0.,since)*rise*rise*exp(-mix(9.,3.5,dies)*max(since-hold,0.))*reach.w,dies);
}
`,_m=`
float along(vec3 ends,vec3 a,vec3 b,float t){
float whole=distance(a,b)*${(cm/sm).toFixed(4)};
return ends.z*beatAt(min(ends.x+t*whole,ends.y+(1.-t)*whole));
}
`,vm=e=>!e.bypassed||e.breaker?0:e.backoff?.5:1;function ym(e,t,n,r=[]){let i=new Map(e.nodes.map((e,t)=>[e.id,t])),a=e.nodes.map((e,t)=>t===n?0:1/0),o=e.nodes.map(()=>-1),s=e.links.map(e=>{let[n,r]=[i.get(e.from),i.get(e.to)],[a,o]=[t[n],t[r]];return[n,r,Math.hypot(a.x-o.x,a.y-o.y,a.z-o.z)*cm/sm]});for(let t of[!1,!0]){let n=a.map(e=>t&&e<1/0);for(let i=1;i<e.nodes.length;i++)for(let[e,i,c]of s)for(let[s,l]of t?[[e,i],[i,e]]:[[e,i]]){let e=a[s]+(r[s]??0)+c;n[l]||e>=a[l]||(a[l]=e,o[l]=s)}}return{reach:a,from:o}}function bm({uReach:e,uEnds:t,uC:n},{def:r,nodes:i},a){let o=r.nodes.map(({id:e})=>vm(i[e])),s=o.map(e=>e*pm),{reach:c,from:l}=ym(r,n.value,a,s),u=c.map((e,t)=>e+s[t]),d=r.nodes.map((e,t)=>{let n=[];for(let e=t;e>=0;e=l[e])o[e]>0&&n.push(e);return n}),f=d.map(e=>e.reduce((e,t)=>e*(1-mm*o[t]),1)),p=new Map(r.nodes.map((e,t)=>[e.id,t]));r.nodes.forEach(({id:t},n)=>{let i=l[n]>=0&&!r.links.some(e=>e.to===t&&p.get(e.from)===l[n]);e.value[n].set(c[n],f[n],i?-s[n]:s[n],o[n])});let m=[];return t.value.forEach((e,t)=>{let n=r.links[t];if(!n)return void e.set(99,99,0);let[i,a]=[p.get(n.from),p.get(n.to)],o=m[t]=l[i]===a?a:i;e.set(o===i?u[i]:99,o===a?u[a]:99,f[o])}),{reach:c,leaves:u,from:l,force:f,behind:d,enters:m}}function xm(e,t,n){let r=[...e.map(e=>({...e,up:!1})),...t.map(e=>({...e,up:!0}))].filter(e=>e.at<=n).sort((e,t)=>e.at-t.at||+e.up-t.up),[i,a]=[new Set,new Set],o=[],s=0;for(let{id:e,at:t,up:n}of r)n?(i.delete(e),o.push(e),s=t):(i.size===0&&(a.clear(),o=[]),i.add(e),a.add(e),o=o.filter(t=>t!==e));if(a.size!==0)return{fallen:a,...i.size===0&&{whole:{first:o[0],at:s}}}}var Sm=class{uniforms;fire={...dp(),pace:16};beating=!1;falls=[];returns=[];down=new Set;clock=0;now;since=-1/0;reach=new Map;way=[];lasts=0;shown;constructor(e){this.uniforms=e,this.fire.tint.set(.36,.57,.84)}clear(){this.rest(),this.down.clear(),this.reach.clear(),this.shown=void 0}rest(){this.falls.length=this.returns.length=0,this.now=void 0,this.since=-1/0,this.quiet()}quiet(){this.beating&&this.uniforms.uBeat.value.set(0,0,0),this.beating=!1,this.fire.power=0}leave({incident:e,at:t}){if(!(this.falls.length>0)){if(!this.beating)return this.rest();this.falls.push(...e.falls),this.returns.push(...e.returns),this.clock=t}}get busy(){return this.falls.length>0||this.shown!==void 0}asleep(e){return this.now?.fallen.has(e)?!(this.since>=(this.reach.get(e)??1/0)):!1}step(e,t,n,r){let{def:i}=t;if(n||(this.shown&&this.leave(this.shown),this.watch(e,t)),this.shown=n,!n&&this.falls.length===0)return!1;let a=n?n.at:this.clock,[o,s]=n?[n.incident.falls,n.incident.returns]:[this.falls,this.returns];this.now=xm(o,s,a);let{uBeat:c}=this.uniforms,l=this.since,u=this.now?.whole;if(this.since=u?a-u.at-um:-1/0,!u||this.since<0)return this.quiet(),!1;if((l<0||n)&&this.plan(t,i.nodes.findIndex(e=>e.id===u.first)),this.since>this.lasts+lm+dm)return n?this.quiet():this.rest(),!1;let d=this.now.fallen.size>=nm(i),f=d?1:fm;c.value.set(this.since,f,0),this.beating=!0,this.carry(f);let p=Math.max(l,-1e-6);return i.nodes.forEach(({id:e},t)=>{let n=this.reach.get(e);p<n&&n<=this.since&&r(t,f)}),d&&p<this.lasts&&this.lasts<=this.since}watch(e,{def:t,nodes:n}){this.clock+=e;for(let{id:e}of t.nodes){let t=n[e].down>0;t!==this.down.has(e)&&(t?this.down.add(e):this.down.delete(e),(t?this.falls:this.returns).push({id:e,at:this.clock}))}}plan(e,t){let{reach:n,from:r}=bm(this.uniforms,e,t);e.def.nodes.forEach(({id:e},t)=>this.reach.set(e,n[t])),this.lasts=Math.max(...n),this.way=[];for(let e=n.indexOf(this.lasts);e>=0;e=r[e])this.way.unshift(e)}carry(e){let{way:t,since:n,lasts:r,fire:i}=this,{uReach:a,uC:o}=this.uniforms,[s,c]=[a.value,o.value],l=t.findIndex(e=>s[e].x>n),u=t.at(l),d=t[Math.max(0,(l<0?t.length:l)-1)],[f,p]=[s[d].x+Math.abs(s[d].z),s[u].x],m=l<0?1:Math.max(0,(n-f)/(p-f));i.at.lerpVectors(c[d],c[u],m),i.power=e*Math.min(1,n/.08)*Math.exp(-3*Math.max(0,n-r))}},Cm=.8,wm=.55,Tm=[1.1,.85,1.35,.6],Em=[0,.25,-.25,.5],eh=.62,th=.6,nh=1.5,rh=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function ih({down:e,standby:t}){if(t===0)return{beside:0,lying:0};if(t<0)return{beside:rh(1-(9-e)/Cm),lying:1};let n=rh(t/Tt),r=1-Math.exp(-3*(9-t));return{beside:Math.min(n,rh(1-e/tn)),lying:Math.min(n,r)}}var ah=e=>th*(1-Math.exp(-Math.max(0,e-yt)/nh)),oh=.4;function sh({lag:e,lost:t}){let n=ah(t);if(n===0)return{gone:n,way:0,missing:0};let r=1-(e-yt)/(t-yt);return{gone:n,way:r,missing:n*Math.min(1,(1-r)/.6)}}function ch(e,t,n){let r=Tl(n)*Cl.store,i=gl(e.nodes.find(e=>e.id===t),n),a=e.nodes.filter(e=>e.id!==t).map(e=>gl(e,n)),o=Math.max(Math.abs(i.x),...a.map(e=>Math.abs(e.x))),s=Math.max(i.y,...a.map(e=>e.y)),c=(e,t)=>{let n=0;for(let o of a){let a=2*eh*r-Math.abs(i.x+e-o.x),s=1.6*r-Math.abs(i.y+t-o.y);n+=Math.max(0,a)*Math.max(0,s)}return n+Math.max(0,Math.abs(i.x+e)-o)+Math.max(0,i.y+t-s)*.3},l={x:0,y:0,cost:1/0};for(let e of Tm)for(let t of Em)for(let n of[1,-1]){let[i,a]=[n*e*r,t*r],o=c(i,a);o<l.cost-.01&&(l={x:i,y:a,cost:o})}return{x:l.x,y:l.y}}var lh=`
${Z}
${os}
${uu}
${lu}
${wf}
${of}
${mc}
const float REACH=${8 .toFixed(1)};
attribute vec3 aFrom,aRest0,aRest1;
attribute vec4 aFacing0,aFacing1;
attribute vec4 aSeed;
uniform vec3 uC[8],uBefore[8],uAfter[8];
uniform vec4 uAside[8],uCopy[8],uBreak[8];
uniform vec2 uSear,uPause[8];
uniform float uTall[8],uLit[8],uCable[8],uOpen[8],uCharge[8];
uniform vec2 uLost[8];
uniform float uMend[8];
uniform float uMix,uPx,uForm,uSize,uAway,uCount,uShown,uTower,uStill;
uniform float uSwap,uParts[8];
uniform vec2 uMotion,uEmber,uKnob;
varying vec4 vC;
${fc}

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

${id}
${em}
${ud}
${hm}
${gm}
uniform vec4 uReach[8];
vec3 arc(vec3 a,vec3 b,float t){return mix(a,b,t)+vec3(0.,.22,.5)*sin(t*3.1416);}
void main(){
vec3 spot=position*REACH,start=aFrom*REACH,rest0=aRest0*REACH,rest1=aRest1*REACH;
int k=gl_VertexID % int(uCount);
vec4 s=uN[k],aside=uAside[k];
vec3 c=uC[k],first=c-vec3(aside.xy,${wm.toFixed(2)}*aside.w);
vec3 rd=aSeed.xyz-.5;
vec3 l=spot-first;
bool wreck=aside.z>0.&&fract(aSeed.z*31.)<.3;
float gone=uLost[k].x,newest=l.y/max(uTall[k],.01)+.5+(aSeed.x-.5)*.22-1.+gone;
bool lost=!wreck&&aside.z>0.&&gone>.02&&newest>0.;
float home=lost?clamp((uLost[k].y-(newest/(gone+.11)*.88+aSeed.w*.12)*${(1-oh).toFixed(2)})/${oh.toFixed(2)},0.,1.):0.;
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
if(s.w>1.){
float whole=floor(s.w),grow=s.w-whole,size=uTall[k];
vec2 mine=storey(instanceOf(aSeed.y,whole),s.w);
vec3 there=vec3(l.x,mine.x*size+l.y*mine.y,l.z);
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
}
l=there;
}
float mend=0.;
if(uMend[k]>0.&&!wreck){
float up=(l.y/(uTall[k]>0.?uTall[k]:1.2)+.5)/(1.+.1*max(s.w-1.,0.));
mend=clamp((uMend[k]*1.4-up-aSeed.x*.1)/.3,0.,1.);
s.y*=1.-smoothstep(0.,.3,mend);
}
float cable=0.,contact=0.,behind=0.,jump=0.,ring=-1.,past=0.;
vec3 side=vec3(0.);
vec4 breaker=uBreak[k];
if(uCable[k]>0.){
vec3 axis=vec3(${Math.cos(X).toFixed(4)},0.,${(-Math.sin(X)).toFixed(4)});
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
flight=4.*swap*(1.-swap);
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
}else if(wreck||uRise[k]>=1.){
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
float ghost=0.,late=0.;
if(uCopy[k].z>0.){
float own=fract(aSeed.z*17.)*7.;
if(own<1.){
ghost=clamp(uCopy[k].z*1.6-own*.6,0.,1.);
ghost=ghost*ghost*(3.-2.*ghost)*(1.-away);
vec3 beside=vec3(uCopy[k].xy,${wm.toFixed(2)}),at;
float from=(aSeed.x-.5)*2.;
if(abs(from)>(1.-uCopy[k].w)*.94){
late=1.-s.y;
ghost*=late;
float t=fract(aSeed.y+uT*.32);
at=first+beside*t+vec3(0.,tall*(.52+.42*sin(t*3.1416)),0.)+rd*.05;
}else{
float a=from*3.1416+ ${(Math.PI+X).toFixed(4)};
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
if(left<.02)gl_Position=vec4(2.,2.,2.,1.);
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
`,uh=`
${os}
${mc}
${hm}
${_m}
uniform vec3 uEnds[10];
attribute float aLink;
uniform vec3 uA[10],uB[10];
uniform vec3 uF[10];
uniform float uT,uMix,uPx,uForm,uAway;
varying vec4 vC;
void main(){
int k=int(aLink+.5);
vec3 a=uA[k],b=uB[k];
bool rail=position.x<.42;
float stale=step(1.5,uF[k].y),old=clamp(uF[k].y-2.,0.,1.);
float t=rail?position.y:fract(position.y+uT*mix(.42,.24,min(uF[k].y,1.))*(.8+.4*position.z));
vec3 p=mix(a,b,t);
float arc=sin(t*3.1416);
p.y+=arc*mix(.22,.5,stale);
p.z+=arc*mix(.5,.9,stale);
float beat=uBeat.y>0.?along(uEnds[k],a,b,t):0.;
p+=vec3(position.z-.5,fract(position.z*7.3)-.5,fract(position.z*13.7)-.5)*((rail?.012:.075)+.16*beat);
p.xy+=airAt(p)*.8;
vec4 mv=viewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*mv;
float own=(rail?.014:.034)+.02*min(beat,1.),disc=spread(-mv.z)*.7,thin=own/(own+disc);
gl_PointSize=max(1.2,(own+disc)*uPx/-mv.z);
float vis=rail?mix(.13,.5,stale):step((position.x-.42)/.58,clamp(uF[k].x*.22,0.,1.))*1.15;
vis+=2.2*beat;
vis*=smoothstep(0.,.08,t)*smoothstep(1.,.92,t)*step(.01,length(a-b))*mix(thin,thin*thin,.6);
vec3 tint=mix(vec3(.75,.9,1.),vec3(.95,.98,1.),position.z);
tint=mix(tint,mix(vec3(.30,.66,1.),vec3(.05,.24,1.),old)*mix(1.6,2.2,old),stale);
vC=vec4(tint,vis*smoothstep(.6,1.,uMix)*smoothstep(.7,1.,uForm)*smoothstep(.25,0.,uAway)*mix(.12,1.,uF[k].z)*smoothstep(0.,.05,uF[k].z));
}
`,dh=(e,t,n)=>Float32Array.from({length:t*n},e);function fh(e,t,n,r=!1){let i=new P;for(let[t,n]of Object.entries(e))i.setAttribute(t,n);let a=new R({...r?{alphaToCoverage:!0}:md,uniforms:n,vertexShader:t,fragmentShader:r?fu:du}),o=new E(i,a);return o.frustumCulled=!1,o}var ph=e=>new z(e,4,!0),mh=class{uniforms;group=new s;dust;shells;outline;random=bc(7);seeds;bodies=new Map;dots;to;knobs=[];starts=Q(10,()=>new o);ends=Q(10,()=>new o);def;homes=[];berths=[];constructor(e,t,n,r,i){this.uniforms=e;let{random:a}=this,o=n.particles;this.seeds=new Uint16Array(o*4);for(let e=0;e<o*4;e++)this.seeds[e]=a()*65535;this.to=ph(new Int16Array(o*4));let s={...e,tAir:{value:t.texture}},c=fh({position:this.to,aFrom:this.to,aRest0:this.to,aFacing0:this.to,aRest1:this.to,aFacing1:this.to,aSeed:new z(this.seeds,4,!0)},lh,{...s,uSize:{value:r},tWater:i},!0);this.dots=c.geometry;let l=fh({position:new z(dh(a,n.packets,3),3),aLink:new z(Float32Array.from({length:n.packets},(e,t)=>t%10),1)},uh,{...s,uA:{value:this.starts},uB:{value:this.ends}});this.dust=vd(e,t,n.dust),this.shells=new lp(e),this.outline=new mf(e),l.renderOrder=this.dust.renderOrder=2,this.group.add(c,this.shells.mesh,this.outline.mesh,l,this.dust)}place(e,{info:t,rest:n,facing:r}){this.fill(`aRest${e}`,n,ph),this.fill(`aFacing${e}`,r,e=>new z(e,4)),this.knobs[e]=t.knob,this.uniforms.uKnob.value.setComponent(e,K(t.knob)),this.uniforms.uMotion.value.setComponent(e,rc.indexOf(t.motion)),this.uniforms.uEmber.value.setComponent(e,t.warm?t.parts.indexOf(t.warm):-1)}fill(e,t,n){let r=this.dots.getAttribute(e);r===this.to?this.dots.setAttribute(e,n(t)):(r.array=t,r.needsUpdate=!0)}turn(e,t){let{value:n}=this.uniforms.uKnob;n.set(Et(n.x,this.knobs[0],t,e),Et(n.y,this.knobs[1],t,e))}leave(){let e=this.to.array,t=this.dots.getAttribute(`aFrom`).array,n=t===e?e.slice():t;n.set(e);let r=this.def.nodes.length,{uN:i,uC:a,uTall:o}=this.uniforms,s=i.value.map(({w:e},t)=>{let n=Math.round(e);return{whole:n,layers:Array.from({length:n},(e,t)=>rf(t,n)),y:a.value[t].y,tall:o.value[t]}});for(let t=0;t<e.length/4;t++){let{whole:i,layers:a,y:o,tall:c}=s[t%r];if(i<2)continue;let[l,u]=a[af(this.seeds[t*4+1]/65535,i)];n[t*4+1]=pl(o+l*c+(ml(e[t*4+1])-o)*u)}this.fill(`aFrom`,n,ph)}get flow(){return this.uniforms.uF.value}get empty(){return!this.def}prepare(e,t){let n=this.bodies.get(e.slug);if(n?.layout===t)return n;n?.glass.dispose();let r=this.seeds.length/4,i=new Int16Array(r*4);El(e,t,this.random,i);let a={layout:t,to:i,glass:up(e,t)};return this.bodies.set(e.slug,a),a}stand(e){let t=this.uniforms.uAside.value[e],n=this.homes[e],r=this.berths[e],i=r.x*t.w,a=r.y*t.w;if(i===t.x&&a===t.y)return;t.x=i,t.y=a;let o=this.uniforms.uC.value[e];o.set(n.x+i,n.y+a,n.z+wm*t.w);let{id:s}=this.def.nodes[e];this.def.links.forEach(({from:e,to:t},n)=>{e===s&&this.starts[n].copy(o),t===s&&this.ends[n].copy(o)})}detour(e,t,n){return this.starts[9].copy(e),this.ends[9].copy(t),this.flow[9].y=2+n,this.flow[9]}set keeping(e){this.outline.mesh.visible=e}show(e,t,n){if(e.nodes.length>8||e.links.length>=10)throw Error(`${e.slug} is too big for the hall`);let{to:r,glass:i}=this.prepare(e,t);n&&this.leave(),this.to.array=r,this.to.needsUpdate=!0,this.shells.mesh.geometry=this.outline.mesh.geometry=i;let a=new Map(e.nodes.map(e=>[e.id,gl(e,t)]));this.def=e,this.homes=[...a.values()],this.berths=e.nodes.map(n=>ch(e,n.id,t)),this.uniforms.uCount.value=e.nodes.length,e.nodes.forEach((n,r)=>{this.uniforms.uC.value[r].copy(a.get(n.id)),this.uniforms.uN.value[r].set(0,0,0,n.min),this.uniforms.uRise.value[r]=1,this.uniforms.uKept.value[r].set(0,0,n.min),this.uniforms.uAside.value[r].set(0,0,0,0),this.uniforms.uCopy.value[r].set(this.berths[r].x,this.berths[r].y,0,0),this.uniforms.uTall.value[r]=Cl[n.kind]*Tl(t),this.uniforms.uCable.value[r]=0,this.uniforms.uBreak.value[r].set(0,0,0,0),this.uniforms.uPause.value[r].set(0,-1),n.kind===`queue`&&(this.uniforms.uBefore.value[r].copy(a.get(e.links.find(e=>e.to===n.id).from)),this.uniforms.uAfter.value[r].copy(a.get(e.links.find(e=>e.from===n.id).to)))});for(let t=0;t<10;t++){let n=e.links[t];this.starts[t].copy(n?a.get(n.from):this.ends[t].set(0,0,0)),n&&this.ends[t].copy(a.get(n.to)),this.flow[t].set(0,+!!n?.async,this.flow[t].z)}}},hh=.35,gh=.17,_h=3,vh=1.2,yh=.12;function bh(e){if(e<0||e>vh)return 0;let t=e>gh?.7*Math.exp((gh-e)/.09):0;return Math.exp(-e/.06)+t+.16*Math.exp(-e/.35)}var xh=new o(1.5,1.85,2.5),Sh=6,Ch=`
vec2 jag(float t,float n){
float i=floor(t),f=t-i;
return mix(vec2(h1(vec2(i,n)),h1(vec2(i,n+5.3))),vec2(h1(vec2(i+1.,n)),h1(vec2(i+1.,n+5.3))),f)-.5;
}
`,wh=`
${Z}
${Ch}
uniform float uPx;
varying float vAcross,vThin;
vec3 trunk(float t){
float n=uStrike.w;
vec2 top=OCULUS.xz+(vec2(h1(vec2(n,1.)),h1(vec2(n,2.)))-.5)*5.;
vec3 p=mix(vec3(top.x,14.2,top.y),uStrike.xyz,t);
p.xz+=(jag(t*7.,n)*1.5+jag(t*17.,n+1.)*.6+jag(t*41.,n+2.)*.22)*min(1.,(1.-t)*5.);
return p;
}
vec3 way(float t,float branch){
if(branch<.5)return trunk(t);
if(branch>${Sh}.-.5){
vec3 p=mix(uStrike.xyz,vec3(uStrike.x,.03,uStrike.z),t);
p.xz+=(jag(t*5.,uStrike.w+9.)*.8+jag(t*13.,uStrike.w+8.)*.3)*min(1.,min(t,1.-t)*5.);
return p;
}
float n=uStrike.w+branch*3.1;
vec3 out_=vec3(h1(vec2(n,3.))-.5,-.35-.4*h1(vec2(n,4.)),h1(vec2(n,6.))-.5);
vec3 p=trunk(.08+.14*branch)+normalize(out_)*t*(1.2+2.2*h1(vec2(n,7.)));
p.xz+=(jag(t*6.,n)-jag(0.,n))*.7+(jag(t*19.,n+1.)-jag(0.,n+1.))*.2;
return p;
}
void main(){
float t=position.x,branch=position.z;
vec3 p=way(t,branch),ahead=way(t+.01,branch)-p,eye=cameraPosition-p;
float pixel=length(eye)/uPx,thin=branch<.5?1.:branch>${Sh}.-.5?.7:.55*(1.-t);
vec3 side=normalize(cross(ahead,eye)+1e-5);
p+=side*position.y*max(.16*thin,pixel*2.5);
vAcross=position.y;
vThin=thin;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Th=`
uniform float uBolt;
varying float vAcross,vThin;
void main(){
float r=abs(vAcross),core=smoothstep(.22,.04,r)*9.+pow(1.-r,3.)*.9;
gl_FragColor=vec4(vec3(.74,.86,1.)*core*vThin,core)*uBolt;
}
`,Eh=class{uniforms;mesh;since=1/0;bolt={value:0};faint=!1;constructor(e){this.uniforms=e;let t=[],n=[];for(let e=0;e<=Sh;e++){let r=e?18:72;for(let i=0;i<=r;i++){let a=t.length/3;t.push(i/r,-1,e,i/r,1,e),i<r&&n.push(a,a+1,a+2,a+1,a+3,a+2)}}let r=new P;r.setAttribute(`position`,new H(t,3)),r.setIndex(n),this.mesh=new k(r,new R({...md,uniforms:{...e,uBolt:this.bolt},vertexShader:wh,fragmentShader:Th,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1}strike({x:e,y:t,z:n}){let{uRain:r,uStrike:i,uT:a}=this.uniforms;return r.value<.35||this.since<_h?!1:(i.value.set(e,t,n,a.value*7.3%97),this.since=0,this.faint=!1,!0)}hold(e,t){let{uRain:n,uStrike:r}=this.uniforms,i=e!==void 0&&n.value>=.35;if(this.since=i?t:1/0,this.faint=!0,!i)return!1;let{x:a,y:o,z:s}=e;return(r.value.x!==a||r.value.z!==s)&&r.value.set(a,o,s,7.3),!0}step(e){let t=bh(this.since);this.bolt.value=t,this.uniforms.uFlash.value=this.faint?t*yh:t,this.mesh.visible=t>.03,this.since+=e}},eg=14,tg=.62,ng=.5,rg=.9,ig=4,ag=30,og=1.6,sg=2.1,cg=new Set([`service`,`store`,`queue`]),[lg,ug]=[Math.cos(X),Math.sin(X)],dg=(e,t,r)=>{let i=n.clamp((e-t)/(r-t),0,1);return i*i*(3-2*i)},fg=(e,t,n)=>dg(e,hh*.8,.85)*Math.min(1,ng*dg(t,tg,1)+.5*dg(n,0,.55)),pg=`
${Z}
${Ch}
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
`,mg=`
varying float vAcross,vLight;
void main(){
float r=abs(vAcross),core=smoothstep(.45,.1,r)*2.6+pow(1.-r,2.)*.55;
gl_FragColor=vec4(mix(vec3(.34,.44,1.),vec3(.80,.87,1.),smoothstep(.6,.1,r))*core*vLight,core*vLight);
}
`,hg=`
vec3 facing(vec3 v){return vec3(v.x*${lg.toFixed(4)} -v.z*${ug.toFixed(4)},v.y,v.x*${ug.toFixed(4)} +v.z*${lg.toFixed(4)});}
vec3 back(vec3 v){return vec3(v.x*${lg.toFixed(4)} +v.z*${ug.toFixed(4)},v.y,v.z*${lg.toFixed(4)} -v.x*${ug.toFixed(4)});}
`,gg=class{uniforms;mesh;fire=dp();slots=Q(3,()=>-1);bodies=Q(3,()=>new C);halves=Q(3,()=>new C(1,1,1,0));hand=new C;held={value:0};plane=new j;middle=new o;spot=new o;constructor(e){this.uniforms=e;let t=[],n=[];for(let e=0;e<33;e++)for(let r=0;r<=eg;r++){let i=t.length/3;t.push(r/eg,-1,e,r/eg,1,e),r<eg&&n.push(i,i+1,i+2,i+1,i+3,i+2)}let r=new P;r.setAttribute(`position`,new H(t,3)),r.setIndex(n),this.mesh=new k(r,new R({...md,uniforms:{...e,uBody:{value:this.bodies},uHalf:{value:this.halves},uHand:{value:this.hand},uHeld:this.held},vertexShader:hg+pg,fragmentShader:mg,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1,this.fire.tint.set(.46,.6,1)}clear(){this.slots.fill(-1),this.uniforms.uCharge.value.fill(0),this.fire.power=0,this.mesh.visible=!1}step(e,{def:t},n,r,i){let{uCharge:a,uN:o,uRain:s,uForm:c,uAway:l,uRise:u,uCable:d}=this.uniforms,f=a.value,p=c.value*(1-l.value),m=!1;t.nodes.forEach((t,n)=>{let{x:i,y:a,z:c}=o.value[n],l=cg.has(t.kind)&&r>og&&u.value[n]===1?fg(s.value,i,c)*p*Math.max(0,1-4*a)*(1-d.value[n]):0,h=r<=og?ag:l>f[n]?rg:ig;f[n]+=(l-f[n])*(1-Math.exp(-e*h)),l===0&&f[n]<.004&&(f[n]=0),m||=f[n]>0}),this.mesh.visible=m,this.fire.power=0,this.hand.w=0,m&&this.arrange(t.nodes,n,i)}arrange(e,t,n){let{slots:r,bodies:i,halves:a,hand:o,middle:s,fire:c}=this,{uCharge:l,uC:u,uN:d}=this.uniforms,f=l.value;r.forEach((e,t)=>{(e<0||!f[e])&&(r[t]=-1)});for(let e=r.indexOf(-1);e>=0;e=r.indexOf(-1)){let t=-1;if(f.forEach((e,n)=>{e>(f[t]??0)&&!r.includes(n)&&(t=n)}),t<0)break;r[e]=t}let p=Tl(t);r.forEach((t,r)=>{let l=i[r];if(l.w=0,t<0)return;let{kind:m}=e[t],[h,g,_]=fp[m],v=tf(d.value[t].w),{x:y,y:b,z:x}=u.value[t];s.set(y,b+g*p*(v-1),x),l.set(s.x,s.y,s.z,f[t]);let S=a[r];if(S.set(h*p,g*p*v,_*p,Number(m===`store`)),l.w*l.w*.4>c.power&&(c.power=l.w*l.w*.4,c.at.copy(s)),!n)return;let C=S.x*1.15;if(this.plane.setFromNormalAndCoplanarPoint(n.direction,s),this.plane.constant+=C,!n.intersectPlane(this.plane,this.spot))return;let w=Math.sqrt(this.spot.distanceToSquared(s)-C*C)-S.x,T=Math.sqrt(l.w)*(1-dg(w,sg*.55,sg));T<=o.w||(o.set(this.spot.x,this.spot.y,this.spot.z,T),this.held.value=r)})}},_g=12,vg=`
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
`,yg=`
varying vec4 vC;
varying float vAcross;
void main(){
float a=1.-vAcross*vAcross;
gl_FragColor=vC*a*a;
}
`;function bg(e,t,n,r){let i=new he,a=[],o=[];for(let e=0;e<=_g;e++){a.push(e/_g,-1,0,e/_g,1,0);let t=e*2;e<_g&&o.push(t,t+1,t+2,t+1,t+3,t+2)}i.setAttribute(`position`,new H(a,3)),i.setIndex(o),i.setAttribute(`aOwn`,t),i.instanceCount=e;let s=new k(i,new R({...md,uniforms:r,vertexShader:n,fragmentShader:yg,side:2}));return s.frustumCulled=!1,s.renderOrder=2,s.visible=!1,s}var xg=`
${vg}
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
`,Sg=class{mesh;much={value:0};gate=new o;constructor(e,t){let n=bc(67),r=Float32Array.from({length:t*2},(e,t)=>t%2?n():t/2);this.mesh=bg(t,new S(r,2),xg,{uPx:e.uPx,uT:e.uT,uMuch:this.much,uGate:{value:this.gate}})}step(e,t){let{much:n}=this;return t&&this.gate.copy(t),n.value+=(Number(!!t)-n.value)*(1-Math.exp(-e*(t?.7:3))),!t&&n.value<.01&&(n.value=0),this.mesh.visible=n.value>0,n.value}},Cg=`
${iu}
${cu}
${id}
${em}
uniform sampler2D tReflection;
uniform vec2 uRes;
uniform vec3 uOther;
void main(){
float d=length(vP-CENTRE);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,vec3(0.,1.,0.),inside);return;}
vec3 up=vec3(0.,1.,0.),v=normalize(cameraPosition-vP);
vec2 p=vP.xz;
float r=length(p),water=step(r,${(pu+.05).toFixed(2)});
vec3 concrete=texture2D(tConcrete,p*.21).rgb-.5;
float tone=concrete.g;
vec2 relief=concrete.rb;
float wet=1.;
if(water<.5)wet=smoothstep(.40,.56,fbm(p*.38+3.)+.16*fbm(p*2.6)+tone*.25);
wet=mix(wet,1.,uOther.y);
float rough=mix(.60,.06-.05*uOther.y,wet),window=uOther.x*max(water,uOther.y);
vec2 n=relief*.030*(1.-wet);
n+=(vec2(ns(p*2.+uT*.25),ns(p*2.-uT*.2))-.5)*mix(.0025,.006,water);
vec2 slope=water>0.?slopeAt(p):vec2(0.);
if(uWhirl>0.&&water>0.)slope+=whirlSlope(p);
slope*=1.-.6*uOther.y;
n+=slope*mix(.14,.42,clamp(v.y,0.,1.));
vec3 seen=textureLod(tReflection,gl_FragCoord.xy/uRes+n,rough*7.).rgb;
seen=mix(seen,(seen+dot(seen,vec3(.35))*.5)*vec3(1.35,.52,.40),window*uOther.z*.75);
vec3 leaning=normalize(vec3(-slope.x,1.,-slope.y));
float facing=dot(leaning,v);
float fresnel=.04+.96*pow(1.-clamp(facing,0.,1.),5.);
float k=mix(.16,1.,wet)*(.10+.90*fresnel);
k=mix(k,max(k,.34+.5*uOther.y),window);
vec3 bumped=normalize(vec3(relief.x*1.4*(1.-wet),1.,relief.y*1.4*(1.-wet)));
vec3 albedo=vec3(.155,.15,.145)*clamp(1.+tone*2.4,.2,1.8)*(1.-wet*.62)*(1.-water*.75);
vec3 lit=water>.5?lightFrom(bakedAt(vL),vP)+struck(vP,up):relit(bakedAt(vL),up,bumped);
vec3 c=albedo*(lit+blaze(vP,bumped)+torch(vP,bumped))+seen*k;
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
`,wg=15.2,Tg=.07;function Eg(e,t){let n=-1;for(let r=0;r<24;r++){let i=r/24*Math.PI*2,a=wg/Math.cos(Math.PI/24);t.set(Math.sin(i)*a,0,Math.cos(i)*a).applyMatrix4(e.matrixWorldInverse),t.z>-e.near||(n=Math.max(n,t.applyMatrix4(e.projectionMatrix).y))}return Math.min(1,Math.max(0,n*.5+.5+Tg))}var e_=2.1,t_=new f().makeScale(1,-1,1),n_=class{uniforms;mesh;water=new od(bc(5));target=new t(4,4,{type:a,generateMipmaps:!0,minFilter:p});mirror=new M;resolution=new c(1,1);scratch=new o;scale=1;finer=1;constructor(e,t){this.uniforms=e,this.mirror.matrixAutoUpdate=!1,this.mirror.matrixWorldAutoUpdate=!1,this.mesh=new k(t.parts.floor,new R({uniforms:{...e,...t.textures,tReflection:{value:this.target.texture},uRes:{value:this.resolution},tWater:this.water.surface},side:2,vertexShader:su(),fragmentShader:Cg}))}resize(e,t,n){this.scale=n,this.resolution.set(e,t),this.fit()}set close(e){let t=e?e_:1;t!==this.finer&&(this.finer=t,this.fit())}fit(){let{x:e,y:t}=this.resolution,n=this.scale*this.finer;this.target.setSize(Math.max(2,Math.floor(e*n)),Math.max(2,Math.floor(t*n)))}prime(e,t,n){t!==this.mesh&&(e.setRenderTarget(this.target),e.render(t,n))}reflect(e,t,n,r){let{mirror:i,uniforms:a}=this;i.matrixWorld.multiplyMatrices(t_,n.matrixWorld),i.matrixWorldInverse.multiplyMatrices(n.matrixWorldInverse,t_),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrixInverse.copy(n.projectionMatrixInverse);let o=a.uPx.value;a.uPx.value=o*this.scale*this.finer;let s=[this.mesh,...r].filter(e=>e.visible);for(let e of s)e.visible=!1;let{target:c}=this;c.scissorTest=!0,c.scissor.set(0,0,c.width,Math.ceil(c.height*Eg(n,this.scratch))),e.setRenderTarget(c),e.render(t,i);for(let e of s)e.visible=!0;a.uPx.value=o}},r_={wide:[.52,.37],tall:[.7,.27],side:[.64,.3]},i_=1.6,a_=5.2,o_=.17,s_=.45,c_=e=>1-Math.exp(-e/i_),l_=`
uniform vec3 uFrom[3],uTo[3];
uniform vec3 uGate[3];
uniform vec2 uPlace;
uniform float uT,uPx;
vec3 arc(vec3 a,vec3 b,float t){return mix(a,b,t)+vec3(0.,.22,.5)*sin(t*3.1416);}
`,u_=`
attribute float aDoor;
${l_}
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
`,d_=`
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
`,f_=`
${vg}
${l_}
attribute vec2 aOwn;
const float COMES=.32,LIFE=2.9;
vec3 start,speed,a,b;
vec3 way(float t){
if(t<COMES)return arc(a,b,uPlace.x*max(t,0.)/COMES);
t-=COMES;
vec3 p=start+speed*t-vec3(0.,${(a_/2).toFixed(2)}*t*t,0.);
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
float lands=(speed.y+sqrt(speed.y*speed.y+ ${(a_*2).toFixed(1)}*(start.y-.03)))/${a_.toFixed(1)};
float on=band(p,ahead,.016*(1.-.7*tail),uPx,away);
on*=step(h(i+9.7),uGate[k].z)*uGate[k].x*smoothstep(0.,.1,at)*smoothstep(lands+.12,lands-.02,falls);
float young=exp(-falls*1.5),head=pow(1.-tail,1.8);
vec3 tint=t<COMES?vec3(.6,.82,1.):mix(vec3(1.,.2,.05),vec3(1.,.8,.5),young);
vC=vec4(tint,1.)*on*head*(t<COMES?.9:1.7+2.8*young);
}
`,p_=class{uniforms;still;iris;sparks;from=Q(3,()=>new o);to=Q(3,()=>new o);state=Q(3,()=>new o(0,1,0));place=new c;random=bc(29);sincePatter=0;fire=dp();constructor(e,t,n){this.uniforms=e,this.still=n;let r={uFrom:{value:this.from},uTo:{value:this.to},uGate:{value:this.state},uPlace:{value:this.place},uT:e.uT,uPx:e.uPx},i=bc(53),a=Float32Array.from({length:t*2},(e,t)=>t%2?i():t/2);this.sparks=bg(t,new S(a,2),f_,r);let o=new he;o.setAttribute(`position`,new H([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),o.setIndex([0,1,2,1,3,2]);let s=Float32Array.from({length:3},(e,t)=>t);o.setAttribute(`aDoor`,new S(s,1)),o.instanceCount=3,this.iris=new k(o,new R({...md,uniforms:r,vertexShader:u_,fragmentShader:d_,side:2})),this.iris.frustumCulled=!1,this.iris.renderOrder=2,this.iris.visible=!1}clear(){for(let e of this.state)e.set(0,1,0)}step(e,t,r,i){let{state:a,from:o,to:s,uniforms:c,still:l}=this,{uMix:u,uForm:d,uAway:f,uLit:p,uC:m}=c,{def:h,doors:g,refused:_,share:v}=t,y=u.value>.85&&d.value>.85?Math.max(0,1-f.value*4):0,b=t=>l?1:1-Math.exp(-e*t);this.place.fromArray(r_[r]);let x=0,S=0,C=0,w=0,{fire:T}=this,E=r_[r][0];for(T.at.setScalar(0),h.links.forEach((t,r)=>{if(!g[r]||x===3)return;let[i,c]=[t.from,t.to].map(e=>h.nodes.findIndex(t=>t.id===e));o[x].copy(m.value[i]),s[x].copy(m.value[c]);let u=a[x],d=Math.min(1,p.value[i],p.value[c]),f=v===void 0?0:y*d;u.x+=l?f-u.x:n.clamp(f-u.x,-e/s_,e/s_),u.y+=((v??1)-u.y)*b(5),u.z+=(c_(_[r])-u.z)*b(6);let D=u.z*u.x;D>C&&([C,S]=[D,x]),w+=D,T.at.addScaledVector(o[x],D*(1-E)).addScaledVector(s[x],D*E),x++});x<3;x++)a[x].set(0,1,0);if(w>0&&T.at.divideScalar(w),T.power=C,this.iris.visible=a.some(e=>e.x>.01),this.sparks.visible=!l&&C>.01,this.sincePatter+=e,!this.sparks.visible||this.sincePatter<o_||(this.sincePatter=0,this.random()>C*1.5))return;let[D,ee]=[o[S],s[S]],O=(Math.sign(D.x-ee.x)||1)*this.random()*2.6;i((D.x+ee.x)/2+O+this.random()-.5,(D.z+ee.z)/2+this.random()*3.2-.6)}},m_=1.5,h_=class{order;place;swap=0;shown;front=0;wanted;next;constructor(e,t){this.order=e,this.place=t}want(e){e!==this.wanted&&(this.wanted=e,this.next=void 0,e!==this.shown?.name&&this.order(e))}deliver(e){e.name===this.wanted&&e.name!==this.shown?.name&&(this.next=e)}step(e,t){let n=this.front;if(this.swap!==n){let r=this.wanted===this.shown?.name?1:2,i=t?1:e/m_*r;this.swap=n?Math.min(1,this.swap+i):Math.max(0,this.swap-i);return}if(!this.next)return;let r=this.shown?1-this.front:this.front;this.place(r,this.next),this.front=r,this.shown=this.next,this.next=void 0,t&&(this.swap=r)}},g_=6e3,__=()=>new Worker(new URL(`/_astro/worker-CYRwUNVJ.js`,``+import.meta.url),{type:`module`}),v_=class{deliver;begin;thread;open=0;rest;constructor(e,t=__){this.deliver=e,this.begin=t}order(e){clearTimeout(this.rest),this.open++,this.thread||(this.thread=this.begin(),this.thread.onmessage=({data:e})=>{--this.open===0&&(this.rest=setTimeout(()=>this.stop(),g_)),this.deliver(e)}),this.thread.postMessage(e)}stop(){this.thread?.terminate(),this.thread=void 0}},y_=80,b_=7,x_=.8,S_=6.2,C_=16,w_=3.4,T_=2.4,E_=1,e1=.7;function t1(e,t){let n=Math.max(0,t)*e1,r=Math.abs(e)-n;if(r<=0)return e;let i=Math.max(0,t)-n;return Math.sign(e)*(n+(i&&i*(1-Math.exp(-r/i))))}var n1=e=>Math.max(0,e)*1.3,r1=(e,t,n)=>Math.min(n,Math.max(t,e)),i1=class{reducedMotion;turn=0;height=0;held=!1;asked={turn:0,height:0};before=0;speed=0;from;constructor(e){this.reducedMotion=e}grab(){this.held=!0,this.speed=0,this.before=this.asked.turn,this.from=void 0}drag(e,t){this.asked.turn-=e*y_,this.asked.height+=t*b_}release(){this.held=!1}nudge(e){this.from=void 0,this.asked.turn+=e}step(e,t){let{asked:n}=this;if(this.from??=t.turn,this.held){let r=(n.turn-this.before)/e;this.speed+=(r-this.speed)*(1-Math.exp(-e*20)),this.before=n.turn,this.from=t.turn}else if(Math.abs(t.turn-this.from)>E_){let t=this.reducedMotion?0:Math.exp(-e*T_);n.turn*=t,n.height*=t,this.speed=0}else this.reducedMotion||(n.turn+=this.speed*e,this.speed*=Math.exp(-e*w_));let[r,i]=[33+t.turn,33-t.turn],[a,o]=[t.height-x_,S_-t.height];n.turn=r1(n.turn,-n1(r),n1(i)),n.height=r1(n.height,-n1(a),n1(o));let s=n.turn<0?r:i,c=n.height<0?a:o,l=this.reducedMotion?1:1-Math.exp(-e*C_);this.turn+=(t1(n.turn,s)-this.turn)*l,this.height+=(t1(n.height,c)-this.height)*l}},a1=1e3/60,o1=1e3/30,s1=3e3,c1=9e4,l1=1,u1=600,d1=class{tick=-1/0;drawn=-1/0;until=-1/0;due(e,t,n=!0){let r=e-this.tick;this.tick=e,t&&(this.until=e+u1);let i=e-this.drawn+r<=(n?a1:o1)+l1;return e>this.until&&i?!1:(this.drawn=e,!0)}},f1=class{last=0;notice(e){this.last=e}on(e,t){return e-this.last<(t?c1:s1)}},p1=1.9,m1=`
uniform vec4 uDrops[14];
uniform int uWet;
uniform float uAspect;
vec2 aroundDrops(vec2 uv){
if(uWet<1)return uv;
vec4 d=uDrops[gl_InstanceID];
vec2 low=vec2(-${p1},-${p1}),high=vec2(${p1},${p1}*(1.+d.w));
return(d.xy+mix(low,high,uv)*d.z)/vec2(uAspect,1.);
}
`,h1=.032,g1=.019,_1=.7,v1=class{uniforms={uDrops:{value:Q(14,()=>new C)},uWet:{value:0},uFine:{value:.2}};drops=[];random=bc(59);owed=0;level=0;step(e,t,n,r){let{drops:i,random:a,uniforms:o}=this;if(this.level+=(Number(t>.02)-this.level)*(1-Math.exp(-e/_1)),t<=.02&&this.level<.03){i.length=o.uWet.value=this.owed=this.level=0;return}let s=Math.round(4+10*t);for(this.owed+=t>.02?e*(.7+3*t):0;this.owed>=1;){if(this.owed--,i.length>=s)continue;let e=a()*n,t=.12+a()*.86;Math.hypot((e/n-r.x)/r.z,(t-r.y)/r.w)>1&&this.add(e,t,.009+.021*a()**1.6)}for(let n of i){if(n.age+=e,n.speed===0){n.r+=e*t*.0016*(.5+n.own),n.r>h1&&(n.speed=.01);continue}let r=(.09+13*(n.r-g1))*(1+.8*Math.sin(n.y*34+n.own*40));n.speed+=(r-n.speed)*(1-Math.exp(-e*5));let o=n.speed*e;n.y-=o,n.x+=Math.sin(n.y*21+n.own*50)*o*.28,n.r-=o*.011,n.sheds-=o,n.sheds<0&&i.length<14&&(n.sheds=.07+.08*a(),this.add(n.x,n.y+n.r*3.4,.004+.003*a())),n.r<g1&&(n.speed=0)}this.join();for(let e=i.length-1;e>=0;e--)(i[e].r<=0||i[e].y<-.06)&&i.splice(e,1);o.uWet.value=i.length,i.forEach(({x:e,y:t,r:n,speed:r,age:i},a)=>{let s=1-Math.exp(-i*16)+.35*Math.exp(-i*9)*Math.sin(i*26),c=n*Math.max(.05,s)*Math.sqrt(this.level);o.uDrops.value[a].set(e,t,c,.15+Math.min(1.1,r*6))})}add(e,t,n){this.drops.push({x:e,y:t,r:n,speed:0,age:0,sheds:.05,own:this.random()})}join(){for(let e of this.drops)if(e.speed!==0)for(let t of this.drops)t===e||t.r<=0||t.y>e.y||Math.hypot(t.x-e.x,t.y-e.y)>(e.r+t.r)*.9||(e.r=Math.min(.044,Math.hypot(e.r,t.r*.75)),t.r=0)}},y1=5,b1=`
varying vec2 vU;
void main(){
vU=uv;
gl_Position=vec4(position.xy,0.,1.);
}
`,x1=`
${m1}
varying vec2 vU;
void main(){
vU=aroundDrops(uv);
gl_Position=vec4(vU*2.-1.,0.,1.);
}
`,S1=`
${ou}
varying vec2 vU;
uniform sampler2D tDepth;
uniform mat4 uUnproject,uCamera;
void main(){
vec4 q=uUnproject*vec4(vec3(vU,texture2D(tDepth,vU).r)*2.-1.,1.);
vec3 p=q.xyz/q.w;
float l=length(p);
vec3 eye=uCamera[3].xyz,ray=mat3(uCamera)*(p/l);
gl_FragColor=vec4(airLight(eye,ray,min(l,45.))*smoothstep(6.,34.,uWave),1.);
}
`,C1=`
uniform sampler2D tDepth;
uniform float uFocus,uSoft,uWide;
uniform vec2 uClip;
uniform vec4 uAim;
float blurAt(vec2 uv){
float z=uClip.x*uClip.y/(uClip.y-texture2D(tDepth,uv).r*(uClip.y-uClip.x));
float off=z-uFocus;
vec3 deep=mix(vec3(3.,13.,8.),vec3(.9,5.5,3.5),uWide);
return uSoft*smoothstep(deep.x,off>0.?deep.y:deep.z,abs(off));
}
float free(float alpha,vec2 uv){
float marked=clamp((alpha-1.06)*12.,0.,1.);
return 1.-marked*(1.-uWide*smoothstep(1.,1.4,length((uv-uAim.xy)/uAim.zw)));
}
`,w1=`
${C1}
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
`,T1=`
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
`,E1=`
varying vec2 vU;
uniform sampler2D tAirLight;
uniform vec2 uAirSize;
void main(){
vec2 corner=(vU*(uAirSize+1.)-.5)/uAirSize,one=1./uAirSize;
vec3 c=texture2D(tAirLight,corner+one).rgb+texture2D(tAirLight,corner-one).rgb;
c+=texture2D(tAirLight,corner+one*vec2(1,-1)).rgb+texture2D(tAirLight,corner+one*vec2(-1,1)).rgb;
gl_FragColor=vec4(c*.25,1.);
}
`,e0=`
${C1}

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
uniform float uT,uAspect;
vec3 film(vec3 x){
x*=.92;
return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
}
void main(){
vec2 q=vU-.5;
float e=length(q*vec2(min(uAspect,1.6),1.));
vec2 split=q*e*e*.0018;
vec4 here=texture2D(tScene,vU);
vec3 c=vec3(texture2D(tScene,vU+split).r,here.g,texture2D(tScene,vU-split).b);
if(uSoft>0.){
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
c=film(c*1.12);
c=mix(c,c*c*(3.-2.*c),.35);
c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233))+floor(uT*24.)*3.7)*43758.5453)-.5;
gl_FragColor=vec4(c+grain*.045*(1.-c*.6),1.);
}
`,t0=(e={})=>new t(4,4,{type:a,depthBuffer:!1,...e}),n0=e=>t0(e?{format:V,type:ct}:{}),r0=(e,t,n=b1)=>new R({uniforms:e,vertexShader:n,fragmentShader:t,depthTest:!1,depthWrite:!1}),i0=.005,a0=100,o0=192,s0=class{uniforms;main;drops=new v1;refocused=1;downs;ups;airLight;glass;halved=t0();blurred=t0();quad=new k(new N(2,2));camera=new h(-1,1,1,-1,0,1);down=r0({tSource:{value:null},uTexel:{value:new c},uFirst:{value:0}},`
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
`);up=r0({tSource:{value:null},tBase:{value:null},uTexel:{value:new c}},`
varying vec2 vU;
uniform sampler2D tSource,tBase;
uniform vec2 uTexel;
void main(){
vec3 c=vec3(0.);
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)
c+=texture2D(tSource,vU+vec2(x,y)*uTexel).rgb*(x==0?2.:1.)*(y==0?2.:1.);
gl_FragColor=vec4(c/16.*.85+texture2D(tBase,vU).rgb,1.);
}
`);air;halve;soft;gather;lens;wetLens;patches=new k(new he);focus;constructor(e,t,n){this.uniforms=e,this.downs=Q(y1,()=>n0(n)),this.ups=Q(4,()=>n0(n)),this.airLight=n0(n),this.glass=n0(n),this.glass.texture.generateMipmaps=!0,this.glass.texture.minFilter=p,this.main=t0({depthBuffer:!0,samples:t.msaa,depthTexture:new U(4,4,te)}),this.air=r0({...e,tDepth:{value:this.main.depthTexture},uUnproject:{value:new f},uCamera:{value:new f}},S1),this.quad.frustumCulled=!1,this.focus={tDepth:{value:this.main.depthTexture},uFocus:{value:12},uSoft:{value:0},uWide:{value:0},uAim:{value:new C(.5,.5,1,1)},uClip:{value:new c(.1,90)}},this.halve=r0({...this.focus,tScene:{value:this.main.texture},uTexel:{value:new c}},w1),this.soft=r0({tHalf:{value:this.halved.texture},uReach:{value:new c}},T1);let r={uAirSize:{value:new c(1,1)}};this.gather=r0({...r,tAirLight:{value:this.airLight.texture}},E1);let i={...this.focus,...this.drops.uniforms,tGlass:{value:this.glass.texture},tGlow:{value:this.downs[2].texture},tScene:{value:this.main.texture},tSoft:{value:this.blurred.texture},tBloom:{value:this.ups[0].texture},...r,tGathered:{value:this.halved.texture},uHalfSize:{value:new c(1,1)},uT:e.uT,uAspect:{value:1}};this.wetLens=r0(i,e0,x1),this.lens=r0({...i,uWet:{value:0}},e0,x1),this.patches.material=this.wetLens;let{index:a,attributes:o}=this.quad.geometry;this.patches.geometry.setIndex(a),this.patches.geometry.setAttribute(`position`,o.position),this.patches.geometry.setAttribute(`uv`,o.uv),this.patches.frustumCulled=!1}compile(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return Promise.all([t,n,r,i,a,o,s].map(t=>(this.quad.material=t,e.setRenderTarget(t===s?null:this.halved),e.compileAsync(this.quad,this.camera))))}passes(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return[()=>this.pass(e,t,this.halved),()=>this.pass(e,n,this.blurred),()=>this.pass(e,r,this.airLight),()=>this.pass(e,i,this.halved),()=>this.pass(e,a,this.downs[0]),()=>this.pass(e,o,this.ups[0]),()=>{this.pass(e,s,null),e.clear()}].map(t=>()=>{e.setRenderTarget(this.main),t()})}resize(e,t,n){this.main.samples!==n&&(this.main.samples=n,this.main.dispose());let r=(e,t)=>Math.max(2,e>>t);this.main.setSize(e,t),this.downs.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1))),this.ups.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1)));let i=Math.max(2,Math.floor(e/3)),a=Math.max(2,Math.floor(t/3));this.airLight.setSize(i,a),this.glass.setSize(Math.max(2,Math.round(o0*e/t)),o0),this.drops.uniforms.uFine.value=o0/t;for(let n of[this.halved,this.blurred])n.setSize(r(e,1),r(t,1));this.halve.uniforms.uTexel.value.set(1/e,1/t),this.gather.uniforms.uAirSize.value.set(i,a),this.lens.uniforms.uHalfSize.value.set(this.halved.width,this.halved.height),this.lens.uniforms.uAspect.value=e/t}render(e,t,r,i,a,o=null){let{down:s,up:c,air:l,gather:u,lens:d,halved:f,airLight:p}=this;this.focus.uClip.value.set(t.near,t.far);let m=a?.open??0;this.focus.uFocus.value=r+(this.uniforms.uIris.value.x-r)*m,this.focus.uWide.value=m,a&&this.focus.uAim.value.copy(a.aim);let h=i0*(1+.5*m);this.soft.uniforms.uReach.value.set(h*f.height/f.width,h),this.refocused=i?Math.min(1,this.refocused+1/a0):0,this.focus.uSoft.value=this.refocused*n.smoothstep(this.uniforms.uWave.value,20,50),this.focus.uSoft.value>0&&(this.pass(e,this.halve,this.halved),this.pass(e,this.soft,this.blurred)),l.uniforms.uUnproject.value.copy(t.projectionMatrixInverse),l.uniforms.uCamera.value.copy(t.matrixWorld),this.pass(e,l,p),f.viewport.set(0,0,p.width+1,p.height+1),this.pass(e,u,f),f.viewport.set(0,0,f.width,f.height),this.drops.uniforms.uWet.value>0&&(s.uniforms.tSource.value=this.main.texture,s.uniforms.uTexel.value.set(.3/this.glass.width,.3/this.glass.height),s.uniforms.uFirst.value=0,this.pass(e,s,this.glass));let g=this.main;this.downs.forEach((t,n)=>{s.uniforms.tSource.value=g.texture,s.uniforms.uTexel.value.set(1/g.width,1/g.height),s.uniforms.uFirst.value=+!n,this.pass(e,s,t),g=t});for(let t=3;t>=0;t--)c.uniforms.tSource.value=g.texture,c.uniforms.tBase.value=this.downs[t].texture,c.uniforms.uTexel.value.set(1/g.width,1/g.height),g=this.ups[t],this.pass(e,c,g);this.pass(e,d,o);let _=this.drops.uniforms.uWet.value;if(!_)return;this.patches.geometry.instanceCount=_;let v=e.autoClear;e.autoClear=!1,e.render(this.patches,this.camera),e.autoClear=v}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.quad,this.camera)}},c0=467e4,l0={high:{dpr:1.5,pixels:c0,particles:11e4,packets:5200,dust:2600,rain:1400,reflectionScale:.34,reflectionEvery:1,msaa:4,beamSteps:12,softFocus:!0},phone:{dpr:1.4,pixels:c0,particles:36e3,packets:2600,dust:900,rain:420,reflectionScale:.3,reflectionEvery:3,msaa:0,beamSteps:5,softFocus:!1},low:{dpr:.6,pixels:c0,particles:18e3,packets:1600,dust:300,rain:0,reflectionScale:.25,reflectionEvery:6,msaa:0,beamSteps:0,softFocus:!1}};function u0(e,t){return/swiftshader|llvmpipe|softpipe|basic render|software/i.test(e)?`low`:t?`phone`:`high`}function d0(e,t){e.dpr=Math.min(e.dpr,t),e.pixels=c0*(t/1.5)**2}var f0=[e=>e.softFocus=!1,e=>e.beamSteps=0,e=>e.reflectionEvery=Math.max(e.reflectionEvery,4),e=>d0(e,1),e=>d0(e,.75)],p0=f0.length;function m0(e,t=0){let n={...l0[e]};for(let e of f0.slice(0,t))e(n);return n}var h0=({dpr:e,pixels:t},n,r,i)=>Math.min(i,e,Math.sqrt(t/(n*r))),g0=1.4,_0=({msaa:e},t)=>t>=g0?Math.min(e,2):e,v0=45,y0=57,b0=2e3,x0=6,S0=250,C0=class{rung;onChange;frames=[];elapsed=0;slow=0;before=0;useless=0;calm=0;regained=-1;best=0;done=!1;constructor(e,t){this.rung=e,this.onChange=t}go(e){this.calm=this.slow=0,this.rung=e,this.onChange(e)}frame(e){if(this.done)return;if(e>S0){this.frames=[],this.elapsed=0;return}if(this.frames.push(e),this.elapsed+=e,this.elapsed<b0)return;let t=this.frames.sort((e,t)=>e-t).slice(0,Math.max(1,Math.floor(this.frames.length*.95))),n=1e3*t.length/t.reduce((e,t)=>e+t,0);if(this.frames=[],this.elapsed=0,this.before&&(this.useless=n<this.before*1.05?this.useless+1:0,this.before=0,this.useless>=2))this.done=!0,this.go(this.rung-2);else if(n>=v0){if(this.slow=0,this.calm=n>=y0?this.calm+1:0,this.calm<x0||this.rung<=this.best)return;this.regained=this.rung-1,this.useless=0,this.go(this.regained)}else this.calm=0,++this.slow<2||(this.slow=0,this.rung>=p0?this.done=!0:(this.before=n,this.rung===this.regained&&(this.best=this.rung+1),this.go(this.rung+1)))}},w0=`hall.quality`,T0=12096e5;function E0(e){try{let t=JSON.parse(localStorage.getItem(w0)??`null`);return!t||t.gpu!==e||!(Date.now()-t.at<T0)?0:Number.isInteger(t.rung)?Math.min(p0,Math.max(0,t.rung-1)):0}catch{return 0}}function ev(e,t){try{localStorage.setItem(w0,JSON.stringify({gpu:e,rung:t,at:Date.now()}))}catch{}}var tv=9,nv=.72,rv=.84,iv=1.3,av=1.4,ov=new o(.62,.8,1),sv=new o(1,.5,.17),cv={close:0,thrown:0},lv=e=>1-Math.exp(-e/tv),uv=({pause:e,next:t})=>e>0?Math.log2(+e)+Math.min(.999,1-t/e):-1,dv=.4;function fv({pause:e,next:t}){if(e<=0)return{close:0,thrown:0};let n=e-t,r=Math.max(0,1-t/dv)**2;return{close:Math.max(r,Math.exp(-n*9)),thrown:n*2*Math.exp(1-n*2)}}var pv=`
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
`,mv=`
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
`,hv=`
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
`,gv=class{uniforms;still;mesh;ring;size=0;place=new C;state=new C;end=new o;grip=new C;held;fire=dp();queue=-1;inside=0;constructor(e,t,n){this.uniforms=e,this.still=n;let r=bc(41),i=Float32Array.from({length:t*4},()=>r());this.mesh=fh({position:new z(new Float32Array(t*3),3),aSeed:new z(i,4)},pv,{uPx:e.uPx,uT:e.uT,uKnot:{value:this.place},uState:{value:this.state},uGrip:{value:this.grip}}),this.mesh.renderOrder=2,this.mesh.visible=!1;let a=new P;a.setAttribute(`position`,new H([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,1,3,2]),this.ring=new k(a,new R({...md,uniforms:this.mesh.material.uniforms,vertexShader:mv,fragmentShader:hv})),this.ring.frustumCulled=!1,this.ring.renderOrder=3,this.ring.visible=!1}get grasp(){return this.grip.w}get reachable(){return this.mesh.visible&&this.state.y===0&&this.state.w<.5?this.queue:void 0}clear(){this.size=this.inside=this.state.y=this.state.w=this.fire.power=0,this.grip.set(0,0,0,0),this.queue=-1,this.mesh.visible=this.ring.visible=!1}step(e,{def:t,nodes:n}){let{state:r,uniforms:i,place:a,end:o}=this,s=e=>n[t.nodes[e].id].again;this.size<.02&&(this.queue=t.nodes.reduce((e,t,r)=>n[t.id].again>(e<0?.1:s(e))?r:e,-1));let c=this.queue;if(this.fire.power=0,c<0)return void(this.mesh.visible=this.ring.visible=!1);let l=n[t.nodes[c].id],u=n[t.links.find(e=>e.from===t.nodes[c].id).to],d=t=>1-Math.exp(-e*t);if((l.breaker||!l.bypassed)&&!this.still){if(r.y+=e/iv,r.y>=1)return this.clear()}else r.y=0,this.size+=(lv(l.again)-this.size)*d(this.still?60:5);let f=Number(l.backoff&&!l.breaker);r.w+=(f-r.w)*d(this.still?60:4);let p=u.down>0?0:1-.65*r.w;this.inside+=(p-this.inside)*d(this.still?60:4.5);let{close:m,thrown:h}=this.still||u.down<=0?cv:fv(l),g=rv+.16000000000000003*this.inside-r.w*(.1-.12*m+.06*h),_=Math.sin(g*Math.PI);o.copy(i.uC.value[c]).lerp(i.uAfter.value[c],g);let v=1+r.w*(.3*h-.5*m),y=nv*Math.sqrt(this.size)*(1-.45*this.inside)*v;a.set(o.x,o.y+_*.22,o.z+_*.5,y),r.x=this.size,r.z=Math.min(1,this.size*8)*(1+r.w*(.55*m-.25))*i.uCable.value[c]*Math.min(1,i.uLit.value[c])*(1-Math.min(1,i.uAway.value*4)),this.mesh.visible=this.size>.02&&r.z>.01;let{grip:b}=this,x=this.held===t.nodes[c].id;b.x=nv*Math.sqrt(lv(q(t,t.nodes[c].id))),b.w+=(Number(x&&!this.still)-b.w)*d(9);let S=(1-r.w)*(1-this.inside)*(1-r.y);b.y=r.z*S*(.42+.58*Math.max(b.w,Number(x))),this.ring.visible=this.mesh.visible&&b.y>.01,b.z+=(Number(!this.still)*(1-Math.exp(-l.shed/av))-b.z)*d(6),this.fire.at.set(a.x,a.y,a.z),this.fire.tint.copy(ov).lerp(sv,Math.min(1,this.size*1.4)*(1-.9*r.w)),this.fire.power=this.size*r.z*(1-r.y)}},_v=[0,10,20,32,46,62],vv=[0,-9,7,14],yv=2,bv=.6,xv=5,Sv=90,Cv=3,wv=(e,t)=>xv*Math.hypot(e,t*2),Tv=vv.flatMap(e=>_v.flatMap(t=>(t?[t,-t]:[0]).map(t=>({dx:t,dy:e,far:wv(t,e)})))),Ev=(e,t,n,r)=>Math.max(0,Math.min(t,r)-Math.max(e,n));function ey(e,t,n,r,i,a){let{x:o,y:s,wide:c,tall:l}=e[n],u=o+r-c/2-Cv,d=o+r+c/2+Cv,f=s+i,p=s+i+l,m=wv(r,i);m+=40*(Math.max(0,-u)+Math.max(0,d-a));for(let t=0;t<e.length;t++){let r=e[t];if(t===n||!r.wide)continue;let i=r.x+r.dx,a=r.y+r.dy,o=Ev(u,d,i-r.wide/2,i+r.wide/2);o&&(m+=yv*o*Ev(f,p,a,a+r.tall))}for(let e=0;e<t.length;e++){if(e===n)continue;let r=t[e],i=Ev(u,d,r.x-r.halfWidth,r.x+r.halfWidth);i&&(m+=bv*i*Ev(f,p,r.y-r.halfHeight,r.y+r.halfHeight))}return m}function ty(e,t,n){for(let r=0;r<2;r++)e.forEach((r,i)=>{if(!r.wide)return;let a=(r,a)=>ey(e,t,i,r,a,n),o=a(r.dx,r.dy)-(r.dx||r.dy?Sv:0);for(let{dx:e,dy:t,far:n}of Tv){if(n>=o-1)continue;let i=a(e,t);i<o-1&&([o,r.dx,r.dy]=[i,e,t])}})}var ny=1.5,ry=2,iy=2.5,ay=.9,oy=class{level=0;step(e,t,n,r){if(t.down<=0)return this.level>0&&(this.level=Math.min(1,this.level+e*ry)),this.level<1?this.level>0:(r<.02&&(this.level=0),!1);let i=t.standby>0?0:uf(t);return this.level>i?this.level=Math.max(i,this.level-e*iy):n&&r>ay&&(this.level=Math.min(i,this.level+e*ny)),!1}},sy=7.2;function cy(e,t){return e.kind===`queue`?1-Math.exp(-t.queued/sy):Math.min(1,t.throughput/(e.capacity*Math.max(1,t.instances)))}function ly({def:e,nodes:t},n){return e.links.some(({from:e,to:r})=>{let i=t[r];return e===n&&(i.down>0||gt(i))})}function uy(e,t){let n=e.nodes[t];return n.bypassed?Number(n.open===0&&ly(e,t)):gt(n)?Math.min(1,.4+n.wait):0}function dy(e,t){let n=Math.min(1,(1-e)*4);t.set(.75+n*.25,.88-n*.6,1-n*.85)}var fy=1.7,py=[`uN`,`uRise`,`uCable`,`uKept`,`uF`,`uGlow`,`uBlaze`,`uBlazeTint`,`uMid`,`uBulk`,`uStand`],my=e=>typeof e==`number`?e:e.clone(),hy=e=>Array.isArray(e)?e.map(my):my(e),gy=class{uniforms;still;knot;blaze;values=[];twin;piled=!1;level=0;alarm=0;constructor(e,t,n){this.uniforms=e,this.still=n,this.knot=new gv(e,t,n),this.blaze=new bp(e,n)}show(e){e&&!this.shows&&(this.values=py.map(e=>hy(this.uniforms[e].value))),this.twin=e}clear(){this.twin=void 0,this.level=0,this.piled=!1,this.knot.clear()}get shows(){return this.twin!==void 0||this.level>0}draw(e){this.knot.mesh.visible=this.piled,this.during(e),this.knot.mesh.visible=!1}swap(){py.forEach((e,t)=>{let n=this.uniforms[e];[n.value,this.values[t]]=[this.values[t],n.value]})}during(e){if(!this.shows)return e();this.swap(),e(),this.swap()}step(e,t,n){if(!this.shows)return;let r=t=>this.still?1:1-Math.exp(-e*t);if(this.level+=(Number(!!this.twin)-this.level)*r(this.twin?1.6:1.1),!this.twin&&this.level<.01)return this.clear();let i=this.twin?.world??t;this.during(()=>{this.read(e,i,r),this.knot.step(e,i),this.piled=this.knot.mesh.visible,this.knot.mesh.visible=!1,this.blaze.step(e,[this.knot.fire],i,n)})}read(e,t,r){let{def:i,nodes:a}=t,{uN:o,uRise:s,uCable:c,uKept:l,uF:u,uLit:d,uAside:f,uGlow:p}=this.uniforms;i.nodes.forEach((i,u)=>{let d=a[i.id],p=o.value[u],m=this.still?1:e/.5;c.value[u]+=n.clamp(Number(d.bypassed)-c.value[u],-m,m),p.x+=(cy(i,d)-p.x)*r(7),p.z+=(uy(t,i.id)-p.z)*r(3.5);let h=s.value;h[u]=d.down>0?1:p.y>.95&&h[u]===1&&!this.still?0:Math.min(1,h[u]+e/fy),p.y+=(Number(d.down>0)-p.y)*r(3),p.w=d.down>0||h[u]===0||this.still?d.instances:nf(p.w,d.instances,e);let g=d.down>0?df(d,i.min):p.w;l.value[u].set(lf(d,p.y,h[u],f.value[u].w),uf(d),g)}),t.flow.forEach((e,t)=>{let n=u.value[t],{from:o,to:s}=i.links[t],[c,l]=[a[o],a[s]],f=c.down>0&&l.down>0||c.open>0||l.open>0,p=e=>d.value[i.nodes.findIndex(t=>t.id===e)];n.x+=(e-n.x)*r(7),n.z+=((f?0:p(o)*p(s))-n.z)*r(4)}),dy(t.success,p.value),this.alarm=Math.min(1,(1-t.success)*4)}},_y=1.35,vy=.6,yy=3,by=12,xy=.9,Sy=3;function Cy(e,t){let n=t=>{let r={ids:[t],share:1};for(let i of e.links){if(i.from!==t)continue;let e=n(i.to),[a,o]=[[t,...e.ids],i.share*e.share],s=a.length-r.ids.length;(s>0||s===0&&o>r.share)&&(r={ids:a,share:o})}return r};return n(t).ids}var wy=e=>e*e*(3-2*e);function Ty(e,t,n,r){let i=Math.sin(r*Math.PI);return e.x=t.x+(n.x-t.x)*r,e.y=t.y+(n.y-t.y)*r+i*.22,e.z=t.z+(n.z-t.z)*r+i*.5,e}var Ey=class{route;spent=new Map;answers;answered;done;failed;closing=!1;over=!1;back=0;closed=0;leg=0;way=0;stay=0;held=0;constructor(e,t){let{links:n}=e.def;this.route=Cy(e.def,t);let{route:r}=this,i=r.findIndex((t,i)=>n.some((n,a)=>e.later[a]&&n.from===t&&n.to===r[i+1]));this.answers=i<0?r.length-1:i}get here(){return this.route[this.way>.6?this.leg+1:this.leg]}get link(){if(this.replying){let e=this.answers-Math.floor(this.back);return[this.route[e-1],this.route[e]]}return this.way>0?[this.route[this.leg],this.route[this.leg+1]]:void 0}takes(e,t){let n=this.route.indexOf(e);return n>=0&&this.route[n+1]===t&&(this.failed===void 0||n<this.leg)}shines(e){return this.failed===void 0?this.route.includes(e):this.passed(e)}get replying(){return this.back>0&&this.back<this.answers}passed(e){let t=this.route.indexOf(e);return t>=0&&t<=this.leg}step(e,t){if(this.replying){if(this.back=Math.min(this.back+e/xy,this.answers),this.replying)return;this.answered=Math.max(t.latency,this.total(this.answers))}if(this.closing){this.closed+=e,this.over=this.closed>Sy;return}if(this.way>0){if(this.way+=e/_y,this.way<1)return;this.leg++,this.way=this.stay=this.held=0}this.stay+=e;let n=this.route[this.leg],r=this.route[this.leg+1],{wait:i,down:a,bypassed:o}=t.nodes[n];if(o){this.way=1e-6;return}let s=r!==void 0&&t.nodes[r].bypassed,c=s&&t.nodes[r].open>0;s&&(r=this.route[this.leg+2]);let l=a>0||r!==void 0&&t.nodes[r].down>0;if(l&&!c&&(this.held+=e),c?this.stay>=vy:s&&this.held>3){this.spent.set(n,nn+i+Math.min(this.held,3));let e=t.nodes[this.route[this.leg+1]].fallback?St(t.def,this.route[this.leg+1]):void 0;if(e!==void 0&&t.nodes[e].down<=0){this.route=[...this.route.slice(0,this.leg+1),e],this.answers=this.leg+1,this.way=1e-6;return}this.failed=this.total(this.leg),this.closing=!0}else this.stay>by&&(this.over=!0),l||this.stay<vy+Math.min(i,yy)||(this.leg>0&&!this.spent.has(n)&&this.spent.set(n,nn+i+this.held),r||(this.closing=!0,this.done=this.total(this.leg)),this.leg===this.answers&&this.answered===void 0&&this.leg>0?this.back=1e-6:r&&(this.way=1e-6))}total(e){return this.route.slice(0,e+1).reduce((e,t)=>e+(this.spent.get(t)??0),0)}at(e,t){let n=this.route[this.leg],r=this.route[this.leg+1]??n;return Ty(e,t(n),t(r),wy(Math.min(1,this.way)))}answerAt(e,t){if(!this.replying)return;let[n,r]=this.link;return Ty(e,t(n),t(r),1-this.back%1)}},e2={wide:{behind:1.5,above:.45,front:4.7,ahead:.35},side:{behind:1.2,above:.3,front:5,ahead:.3},tall:{behind:0,above:.9,front:5.6,ahead:0}};function t2({x:e,y:t,z:n},r){let{behind:i,above:a,front:o,ahead:s}=e2[r],[c,l]=[e-i,n+o];return{turn:Math.atan2(c,l)*180/Math.PI,height:Math.max(.9,t+a),back:Math.hypot(c,l),look:t,fov:r===`side`?40:46,shift:0,lift:.05,pan:e+s}}var n2=3,r2=.55,i2=.16,a2={wide:1,tall:.5,side:.8},o2=`
${Z}
${lu}
${wf}
${hm}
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
`,s2=`
${Z}
${uu}
varying vec3 vAt;
varying vec4 vState;
varying float vSeed;
varying vec4 vHand;
const float HAND=${vf.toFixed(2)};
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
`,c2=class{uniforms;mesh;aims=Q(8,()=>new C);constructor(e){this.uniforms=e;let t=8*n2,n=new N(2,1,1,6).translate(0,.5,0),r=n.attributes.position.count,i=new Float32Array(t*r*3),a=new Float32Array(t*r*2),o=[];for(let e=0;e<t;e++){i.set(n.attributes.position.array,e*r*3);let t=[Math.floor(e/n2),e%n2-1];for(let n=0;n<r;n++)a.set(t,(e*r+n)*2);o.push(...Array.from(n.index.array,t=>t+e*r))}n.dispose();let s=new P;s.setAttribute(`position`,new z(i,3)),s.setAttribute(`aBeam`,new z(a,2)),s.setIndex(o),this.mesh=new k(s,new R({...md,side:2,uniforms:{...e,uAim:{value:this.aims}},vertexShader:o2,fragmentShader:s2})),this.mesh.frustumCulled=!1}step(e,t,r){let{uC:i,uMix:a,uForm:o}=this.uniforms,s=!1;this.aims.forEach((c,l)=>{let u=i.value[l],d=l<t,f=c.x===u.x&&c.y===u.y&&c.z===u.z;!f&&c.w===0&&c.set(u.x,u.y,u.z,0);let p=l/Math.max(t-1,1),m=d&&f&&a.value>.62&&o.value*2.2>p*.7+.1;c.w=n.clamp(c.w+(m?e/r2:-e/i2),0,a2[r]),s||=c.w>0}),this.mesh.visible=s}},l2=.28,u2=.08,d2=.46,f2=.12,p2=1.6,m2=.18,h2=3,g2=e=>l2+u2*(Math.max(e,1)-1);function _2(e){let t=e.nodes.map(({id:t})=>e.links.filter(({from:e,to:n})=>e===t||n===t).length);return t.indexOf(Math.max(...t))}var v2=({def:e,nodes:t})=>e.nodes.every(({id:e})=>t[e].down<=0&&t[e].open<=0),y2=class{uniforms;heart;phase=0;level=0;count=0;course;dying;died=-1;constructor(e,t){this.uniforms=e,this.heart=t}clear(){this.level=0,this.dying=void 0}step(e,t,n,r,i,a){let{uBeat:o}=this.uniforms,s=Number(r&&!this.heart.busy&&v2(t));if(this.level===0){if(s===0)return 1;this.phase=.5,this.plan(t)}let c=e/(s?p2:m2);if(this.level=Math.min(1,Math.max(0,this.level+(s?c:-c))),this.heart.beating)return this.level=0,1;let l=g2(n),u=this.level*(d2+.32*Math.min(1,(n-1)/9));this.phase+=e*l,this.phase>=1&&(this.phase%=1,this.count++,this.plan(t),s&&i(_2(t.def),u)),o.value.set(this.phase/l,u,u>0?1/l:0);let d=this.phase/l;return this.lose(d,1/l,a),1+f2*u*2*Math.min(1,d/.1)*Math.exp(-3.2*d)}plan(e){this.course=bm(this.uniforms,e,_2(e.def))}lose(e,t,n){let{reach:r,leaves:i,force:a,behind:o,enters:s}=this.course,{uReach:c,uEnds:l}=this.uniforms,u=n=>this.count-Math.ceil((n-e)/t),d=(e,t)=>o[e].some(e=>c.value[e].w>=1)&&u(t)%h2===2?0:a[e];r.forEach((e,t)=>{let n=c.value[t];n.y=d(t,e),n.w<1||n.y>0||u(e)===this.died||(this.died=u(e),this.dying=t)}),s.forEach((e,t)=>l.value[t].z=d(e,i[e]));let f=this.dying;f===void 0||(e-i[f]+t)%t>t/2||(this.dying=void 0,n(f))}},b2=3,x2=1.2;function S2(e){let t=Math.min(1,Math.max(0,(e-b2)/7));return t*t*(3-2*t)}var C2=1.6,w2=7,T2=.13;function E2(e,t,n){let r=Math.min(1,t*2.5),i=r+(e-r)*Math.exp(-Math.max(n,0)/(r>e?C2:w2));return Math.max(i,r)<.01?0:i}var e4=`
${Z}
${au}
${nu}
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
`,t4=`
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
`,n4=class{most;mesh;drips;constructor(e,t){this.most=t,this.drips=Math.round(t*T2);let n=new he;n.setAttribute(`position`,new H([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=bc(23),i=Float32Array.from({length:(this.drips+t)*3},()=>r());n.setAttribute(`aDrop`,new S(i,3)),n.instanceCount=1,this.mesh=new k(n,new R({...md,uniforms:{...e,uDrips:{value:this.drips}},vertexShader:e4,fragmentShader:t4,side:2})),this.mesh.frustumCulled=!1}fall(e,t){let n=t>0?this.drips:0;this.mesh.geometry.instanceCount=n+Math.round(this.most*e)}},r4=Math.cos(24*Math.PI/180),i4=1/512;function a4(e){let t=e.getAttribute(`position`).array,n=e.getIndex().array,r=new Map,i=t.length/3,a=new Uint32Array(i),o=e=>Math.round(e/i4)+32768;for(let e=0;e<i;e++){let[n,i,s]=[t[e*3],t[e*3+1],t[e*3+2]],c=(o(n)*65536+o(i))*65536+o(s),l=r.get(c);l===void 0&&r.set(c,l=r.size),a[e]=l}let s=n.length/3,c=new Float32Array(s*3),l=new Map,u=[],d=(e,n)=>{for(let r of[e,n])u.push(t[r*3],t[r*3+1],t[r*3+2])};for(let e=0;e<s;e++){let[r,o,s]=[n[e*3],n[e*3+1],n[e*3+2]];if(a[r]===a[o]||a[o]===a[s]||a[s]===a[r])continue;let[u,f,p]=[t[r*3],t[r*3+1],t[r*3+2]],[m,h,g]=[t[o*3]-u,t[o*3+1]-f,t[o*3+2]-p],[_,v,y]=[t[s*3]-u,t[s*3+1]-f,t[s*3+2]-p],[b,x,S]=[h*y-g*v,g*_-m*y,m*v-h*_],C=Math.sqrt(b*b+x*x+S*S)||1;c[e*3]=b/C,c[e*3+1]=x/C,c[e*3+2]=S/C;for(let t=0;t<3;t++){let[r,o]=[n[e*3+t],n[e*3+(t+1)%3]],s=a[o]*i+a[r],u=l.get(s);if(u!==void 0&&u>=0){let t=Math.floor(u/3)*3;c[e*3]*c[t]+c[e*3+1]*c[t+1]+c[e*3+2]*c[t+2]<=r4&&d(r,o),l.set(s,-1)}else{let n=a[r]*i+a[o];l.has(n)||l.set(n,e*3+t)}}}for(let e of l.values()){if(e<0)continue;let t=Math.floor(e/3)*3;d(n[e],n[t+(e-t+1)%3])}return u}var o4=`
${iu}
${cu}
uniform vec3 uOther;
void main(){
if(vP.y<uOther.y*.24&&length(vP.xz)<7.)discard;
float d=length(vP-CENTRE);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=paper(vP,normalize(vN),inside);return;}
vec3 n=normalize(vN),u,v;
vec2 q=across(vP,n,u,v);
vec3 concrete=texture2D(tConcrete,q*.25).rgb-.5;
float tone=concrete.g,wide=texture2D(tConcrete,q.yx*.061+.37).g-.5;
vec2 bump=concrete.rb;
vec3 bumped=normalize(n+(u*bump.x+v*bump.y)*1.9);
float damp=smoothstep(1.6,0.,vP.y+wide*3.)*.35+smoothstep(8.5,12.,vP.y+wide*5.)*.3;
vec3 albedo=vec3(.36,.35,.335)*clamp(1.+tone*2.1+wide*1.3,.15,1.8)*(1.-damp);
vec3 c=albedo*(relit(bakedAt(vL),n,bumped)+caustics(vP,bumped)*CAUSTICS+blaze(vP,bumped)+torch(vP,bumped));
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,s4=`
${iu}
${cu}
void main(){
float d=length(vP-CENTRE);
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
`,c4=su(),l4=su(`
attribute vec2 aPanel;
varying vec2 vF;
`,`
vF=aPanel/512.;
`),u4=`
${iu}
${cu}
uniform float uCount;
varying vec2 vF;
void main(){
float d=length(vP-CENTRE);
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
`,d4=`
attribute vec3 aLit;
varying vec3 vP,vA;
void main(){
vP=position;
vA=aLit;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`,f4=`
${iu}
varying vec3 vP,vA;
void main(){
float d=length(vP-CENTRE);
if(d>uWave)discard;
float inside=drawing(vP);
if(inside>0.){gl_FragColor=vec4(.11,.22,.48,1.2);return;}
vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
vec3 c=lightFrom(amounts(vA),vP)*(.10+.22*pow(abs(n.y),2.))+(blaze(vP,n)+torch(vP,n))*.12;
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,p4=`
attribute vec3 aLit;
attribute vec2 aSprite,aLeaf;
uniform float uT;
varying vec3 vP,vA;
varying vec2 vS;
varying float vTone;
void main(){
vP=position;
vP+=vec3(sin(uT*.9+position.z*1.7+position.y),0.,cos(uT*.7+position.x*1.9))*.035*aLeaf.y;
vA=aLit;
vS=aSprite;
vTone=aLeaf.x;
gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,m4=`
${iu}
uniform sampler2D tLeaves;
varying vec3 vP,vA;
varying vec2 vS;
varying float vTone;
void main(){
if(length(vP-CENTRE)>uWave||drawing(vP)>0.)discard;
vec2 uv=vec2(vS.x*.5,vS.y);
float cut=texture2D(tLeaves,uv+vec2(.5,0.),-.7).r;
float a=(cut-.42)/max(fwidth(cut),.06)+.5;
if(a<.35)discard;
float tone=texture2D(tLeaves,uv).r*vTone;
vec3 albedo=mix(vec3(.018,.040,.012),vec3(.30,.40,.075),tone*tone);
vec3 a3=amounts(vA)*vec3(1.3,3.2,1.2);
vec3 c=albedo*(lightFrom(a3,vP)+blaze(vP,normalize(uBlaze.xyz-vP))*.8+torch(vP,normalize(uTorchAt-vP))*.9);
gl_FragColor=vec4(fog(c,vP,cameraPosition),clamp(a,0.,1.));
}
`,h4=`
varying vec3 vP;
void main(){
vP=position;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
gl_Position.z-=.0006*gl_Position.w;
}
`,g4=`
${iu}
varying vec3 vP;
void main(){
float d=length(vP-CENTRE);
float a=step(d,uLines)*smoothstep(uWave-2.,uWave+.5,d)*step(uWave,49.);
a+=smoothstep(uPulse-3.,uPulse,d)*step(d,uPulse)*smoothstep(34.,4.,uPulse)*.5;
float tip=smoothstep(uLines-1.5,uLines,d);
vec3 c=vec3(.22,.36,.72)*(.5+tip*2.)*a*exp(-d*.03);
float inked=step(0.,drawing(vP));
gl_FragColor=vec4(c+vec3(.34,.56,.95)*inked*.75,a+inked);
}
`,_4=`
${iu}
varying vec3 vP;
void main(){
if(uWave<14.||drawing(vP)>0.)discard;
float cloud=fbm(vP.xz*.16+uT*.01);
gl_FragColor=vec4(uCool*(.05+.13*cloud)*(1.+5.*uFlash)*smoothstep(14.,30.,uWave),1.);
}
`;function v4(e,t){let{parts:n,textures:r}=t,i={...e,...r},a=(e,t,n={})=>new R({side:2,uniforms:i,vertexShader:e,fragmentShader:t,...n}),o=new Ee(7,24).rotateX(Math.PI/2).translate(0,14.4,-1.5),c=new s;c.add(new k(n.racks,a(l4,u4)),new k(n.room,a(c4,o4)),new k(n.rig,a(c4,s4)),new k(n.metal,a(d4,f4)),new k(n.plants,a(p4,m4,{alphaToCoverage:!0})),new k(o,a(h4,_4)),new w(function(e){let t=new H(e.flatMap(a4),3);return new P().setAttribute(`position`,t)}([n.room,n.rig,n.racks]),new R({...md,uniforms:e,vertexShader:h4,fragmentShader:g4})));for(let e of c.children)e.frustumCulled=!1;return c.children.at(-1).layers.enable(1),c}var y4={water:13,fire:13,bolt:15},b4=[.35,.85],x4=12,S4=.3,C4=[255,92,60],w4=[222,236,255],T4=[255,243,219],E4=.42,e3=class{uniforms;spot=new o;pool=new o;constructor(e){this.uniforms=e}read(e,t,r,i,a){let{uN:o,uC:s,uAway:c,uBlaze:l,uBlazeTint:u,uFlash:d,uStrike:f,uTorch:p,uTorchAt:m}=this.uniforms,{spot:h,pool:g}=this,_=[],v=(e,t,n,o=0)=>{if(n<.02)return;let s=-h.applyMatrix4(r.matrixWorldInverse).z;if(s<r.near)return;let c=r.projectionMatrix.elements[5]*a/2/s;h.applyMatrix4(r.projectionMatrix),_.push({x:(h.x*.5+.5)*i,y:(.5-h.y*.5)*a,reach:o||e*c,color:t,power:Math.min(1,n)})},y=p.value;h.set(y.x,y.y,y.z).multiplyScalar(x4).add(m.value),v(0,T4,y.w,S4*a);let b=f.value;h.set(b.x,b.y,b.z);let x=Math.min(1,d.value);v(y4.bolt,w4,x);let S=l.value,{x:C,y:w,z:T}=u.value,E=[C,w,T].map(e=>Math.round(255*(.25+.75*Math.min(1,e))));h.set(S.x,S.y,S.z),v(y4.fire,E,S.w);let D=0;g.set(0,0,0);for(let t=0;t<e;t++){let e=o.value[t].y;D+=e,g.addScaledVector(s.value[t],e)}return D>0&&(h.copy(g.divideScalar(D)).setY(0),v(y4.water,C4,Math.min(1,D)*.9*(1-c.value))),{left:(1-.54*n.smoothstep(t,...b4))*(1-E4*x),lights:_}}},t3=56,n3=60,r3=`
attribute float aAge;
uniform float uPx,uT,uOn;
uniform vec3 uTint;
varying vec4 vC;
void main(){
float young=1.-aAge;
vec3 stray=sin(vec3(17.,29.,41.)*aAge*9.+uT*vec3(1.3,1.1,1.7));
vec4 mv=viewMatrix*vec4(position+stray*.11*aAge,1.);
gl_Position=projectionMatrix*mv;
bool head=aAge==0.;
gl_PointSize=max(1.5,(head?.19:.085*young+.02)*uPx/-mv.z);
vC=vec4(mix(uTint,vec3(1.),.55*young*young),uOn*(head?3.2:1.5*young*young));
}
`,i3=class{mesh;place=new z(new Float32Array(168),3);on={value:0};owed=0;constructor(e,t){let n=Float32Array.from({length:t3},(e,t)=>t/t3);this.mesh=fh({position:this.place,aAge:new z(n,1)},r3,{uPx:e.uPx,uT:e.uT,uOn:this.on,uTint:{value:t}}),this.mesh.renderOrder=3,this.mesh.visible=!1}step(e,t){let{mesh:n,place:r,on:i}=this;if(t&&i.value<.01)for(let e=0;e<t3;e++)t.toArray(r.array,e*3);if(i.value+=(+!!t-i.value)*(1-Math.exp(-e*6)),n.visible=i.value>.01,!n.visible)return void(i.value=0);if(t){this.owed+=e*n3;let n=Math.min(55,Math.floor(this.owed));this.owed-=Math.floor(this.owed),r.array.copyWithin(n*3,0,(t3-n)*3);for(let e=0;e<=n;e++)t.toArray(r.array,e*3);r.needsUpdate=!0}}},a3=4.4,o3=10,s3=.1,c3=.16,l3=.075,u3=2.6,d3=.75;function f3(e){let t=[],n=(r,i,a,o,s)=>{let c=[{x:r,z:i}];t.push({points:c,from:s,left:o});let l=a;for(let t=s3;t<o;t+=s3){if(l+=(e()-.5)*1.25+(a-l)*.35,r+=Math.cos(l)*s3,i+=Math.sin(l)*s3,c.push({x:r,z:i}),o-t<s3*3||e()>c3)continue;let u=e()<.5?-1:1;n(r,i,l+u*(.5+e()*.5),(o-t)*.62,s+t)}};for(let t=0;t<o3;t++)n(0,0,(t+e()*.7)/o3*Math.PI*2,a3*(.55+e()*.45),0);return t}function p3(e){let t=[],n=[],r=[];for(let{points:i,from:a,left:o}of e)i.forEach(({x:e,z:s},c)=>{let l=i[Math.max(0,c-1)],u=i[Math.min(i.length-1,c+1)],d=Math.hypot(u.x-l.x,u.z-l.z)||1,[f,p]=[-(u.z-l.z)/d,(u.x-l.x)/d],m=t.length/3,h=Math.max(0,o-c*s3)/a3;for(let r of[-1,1])t.push(e,s,a+c*s3),n.push(f,p,r,h);c<i.length-1&&r.push(m,m+1,m+2,m+1,m+3,m+2)});let i=new P;return i.setAttribute(`position`,new H(t,3)),i.setAttribute(`aAcross`,new H(n,4)),i.setIndex(r),i}var m3=`
${Z}
${id}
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
float front=${a3.toFixed(2)}*1.25*(1.-exp(-uSince/${.11.toFixed(2)}));
float there=smoothstep(front,front-.3,away)*step(length(p),${(pu-.05).toFixed(2)});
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
`,h3=`
varying float vAcross;
varying vec3 vLight;
void main(){
float r=abs(vAcross),light=smoothstep(.5,.15,r)+.16*pow(1.-r,2.);
gl_FragColor=vec4(vLight*light,light*step(.02,vLight.b));
}
`,g3=`
${Z}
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
`,_3=`
${Z}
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
`,v3=class{uniforms;random;current;steam;fire=dp();since={value:0};sinceBubble=0;constructor(e,t,n,r=bc(83)){this.uniforms=e,this.random=r;let i={...e,uSince:this.since,tWater:t};this.current=new k(p3(f3(r)),new R({...md,uniforms:i,vertexShader:m3,fragmentShader:h3,side:2}));let a=new he;a.setAttribute(`position`,new H([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,1,3,2]);let o=Float32Array.from({length:n},(e,t)=>t);a.setAttribute(`aOwn`,new S(o,1)),a.instanceCount=n,this.steam=new k(a,new R({...md,uniforms:i,vertexShader:g3,fragmentShader:_3}));for(let e of[this.current,this.steam])e.frustumCulled=!1,e.visible=!1,e.renderOrder=3;this.fire.tint.set(.34,.62,1)}step(e,t,n,r){this.current.visible=t<7*.7,this.steam.visible=t<7;let{fire:i}=this;if(i.power=t<7?Math.exp(-t/.9)*Math.min(1,t/.1):0,n&&(i.power*=.3),!this.steam.visible)return;this.since.value=t;let{x:a,z:o}=this.uniforms.uStrike.value;if(i.at.set(a,.35,o),this.sinceBubble+=e,t>u3||this.sinceBubble<l3)return;this.sinceBubble=0;let s=this.random()*Math.PI*2,c=Math.sqrt(this.random())*d3;r(a+Math.cos(s)*c,o+Math.sin(s)*c)}},y3=new o(1,.3,.06),b3=new o(1,.5,.19),x3=class{uniforms;still;fire=dp();store=-1;constructor(e,t){this.uniforms=e,this.still=t}clear(){this.store=-1,this.fire.power=0,this.uniforms.uSear.value.set(-1,0)}step(e,{def:t,nodes:n},r=!1){let{fire:i,uniforms:a}=this,o=a.uSear.value,s=t.nodes.reduce((e,r,i)=>n[r.id].strain>(n[t.nodes[e]?.id??``]?.strain??0)?i:e,-1);if(s>=0&&(this.store=s),this.store<0)return;let{strain:c,down:l}=n[t.nodes[this.store].id],u=Math.min(1,c/vt),d=u>o.y?9:l>0?1.6:3;o.set(this.store,this.still||r?u:o.y+(u-o.y)*(1-Math.exp(-e*d))),i.at.copy(a.uC.value[this.store]),i.at.y*=1-a.uN.value[this.store].y*.9,i.tint.copy(y3).lerp(b3,o.y*o.y),i.power=o.y*Math.sqrt(o.y)*.95,u===0&&o.y<.004&&this.clear()}},S3={right:.95,below:.8,ahead:.3},C3=.55,w3=.45,T3=.8,E3=9,e6=.006,t6=[.07,.16],n6=12.2,r6=12;function i6(e,t){let n=t.x*t.x+t.z*t.z,r=e.x*t.x+e.z*t.z,i=e.x*e.x+e.z*e.z-n6*n6,a=r*r-n*i,o=n>1e-6&&a>=0?(Math.sqrt(a)-r)/n:1/0,s=t.y<0?-e.y/t.y:t.y>0?(r6-e.y)/t.y:1/0;return Math.min(Math.min(o>0?o:1/0,s>0?s:1/0),40)}var a6=e=>({x:.62*Math.sin(e*.43)+.14*Math.sin(e*1.1),y:.22+.36*Math.sin(e*.29+.8)}),o6=class{uniforms;calm;power=0;on=0;at=new c;ray=new o;hand=new o;constructor(e,t){this.uniforms=e,this.calm=t}step(e,t,r,i){let{uTorch:a,uTorchAt:o,uT:s}=this.uniforms,c=n.smoothstep(t,w3,T3);if(c===0&&this.power<.004){this.power=this.on=a.value.w=0;return}let l=this.calm?0:s.value,u=r??a6(l),d=this.on===0||this.calm?1:1-Math.exp(-e*(r?E3:2));this.at.x+=(u.x-this.at.x)*d,this.at.y+=(u.y-this.at.y)*d,this.on+=e,this.power+=(c-this.power)*(this.calm?1:1-Math.exp(-e*10));let f=!this.calm&&this.on>t6[0]&&this.on<t6[1],{ray:p,hand:m}=this,h=i.position,[g,_]=[this.at.x+(this.calm?0:e6*Math.sin(l*5.1)*Math.sin(l*2.3)),this.at.y+(this.calm?0:e6*Math.sin(l*4.3+1)*Math.sin(l*1.9))];p.set(g,_,.5).unproject(i).sub(h).normalize();let v=i6(h,p),y=i.aspect<1?C3:1;m.set(S3.right*y,-S3.below*y,-S3.ahead).applyQuaternion(i.quaternion).add(h),o.value.copy(m),p.multiplyScalar(v).add(h).sub(m).normalize(),a.value.set(p.x,p.y,p.z,f?0:this.power)}},s6=.25,c6=.17,l6=5.5,u6=7.5,d6=11,f6=.3,p6=2.3,m6=22;function h6(e){return e<0||e>=p6?0:m6*(1-Math.max(0,e-f6)/1.9999999999999998)**2.6}var g6=.9,_6=1.7,v6=2.9,y6={x:0,y:3.2,z:0};function b6(e){return e<0||e>=v6?0:e>_6?m6*(1-(e-_6)/1.2)**2:m6*Math.min(1,e/g6)**1.8}var x6=class{uniforms;calm;held=!1;open=0;missed=1/0;printing=1/0;at=new c;ray=new o;constructor(e,t){this.uniforms=e,this.calm=t}get shut(){return this.open===0&&this.uniforms.uPlan.value.w===0}print(){return this.calm?Promise.resolve():(this.printing=0,new Promise(e=>setTimeout(e,1020)))}step(e,t,n,r=1/0){let{uPlan:i,uStrike:a}=this.uniforms,o=Number(this.held);this.printing+=e;let s=b6(this.printing);if(s>0&&o===0&&this.open===0){i.value.set(y6.x,y6.y,y6.z,s);return}if(o===0&&this.open===0){let{x:e,y:t,z:n}=a.value;this.missed=r<this.missed||this.missed===1/0?1/0:r;let o=!this.calm&&this.missed===1/0;i.value.set(e,t,n,o?h6(r):0);return}this.missed=r;let c=this.open===0||this.calm?1:1-Math.exp(-e*d6);this.held&&this.at.lerp(t,c);let l=this.calm?1/0:this.held?l6:u6;this.open+=(o-this.open)*(1-Math.exp(-e*l)),o===0&&this.open<.01&&(this.open=0);let{ray:u,at:d}=this,f=n.position;u.set(d.x,d.y,.5).unproject(n).sub(f).normalize();let p=i6(f,u);u.multiplyScalar(p).add(f),i.value.set(u.x,u.y,u.z,this.open*p*(n.aspect<1?c6:s6))}},S6=3.4,C6=2.5,w6=new o(.45,.75,1),T6=new o(1,.62,.22),E6=new o(1.6,.98,.5).multiplyScalar(2.2),eb=.01,tb=600,nb=1.1,rb=20,ib=2.4,ab=.22,ob={wide:1.14,tall:.86,side:.9},sb=6,cb={x:0,y:0,wide:0,tall:0,dx:0,dy:0},lb=3.6,ub=5,db=18,fb=4,pb=7e-4,mb=(e,t,r)=>{let i=n.clamp((e-t)/(r-t),0,1);return i*i*(3-2*i)},hb=[[.3,.25,.68],[-.35,.1,.8],[.1,-.3,.95],[-.15,.35,1.2]],gb=2,_b=.3,vb=.08,yb=.12,bb=new Set([`service`,`store`,`queue`]),xb=4.5,$=(e,t)=>1-Math.exp(-e*t),Sb=()=>new Promise(e=>setTimeout(e));function Cb(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``)}var wb=.8;async function Tb(e,t){let{width:n,height:r}=t,i=new Uint8ClampedArray(n*r*4);try{await e.readRenderTargetPixelsAsync(t,0,0,n,r,i)}finally{t.dispose()}return createImageBitmap(new ImageData(i,n,r),{imageOrientation:`flipY`})}var Eb=class{options;renderer;scene=new I;camera=new M(46,1,.4,90);uniforms=pd();air=new cs;floor;architecture;post;governor;lamps;shock;projectors;shade;rain;storm;scar;sear;charge;knot;other;whirl;heart;pulse;swell=1;crowd;gates;blaze;torch;shines;night=0;outgrown=!1;blueprint;spark;answer;quality;world;view;focus=new Set;traced;near=new Set;riding;inside;pouring;mending;squeezing;comparing=!1;mends=Q(8,()=>new oy);sinceRipple=0;recalled;story;arrival;tempo=1;still;moment=new o;returning={seconds:0,side:1};press=0;sinceDrop=0;sinceLeft=0;width=1;height=1;layout=`wide`;hidden=0;rig;orbit;target=new o;mouse={x:0,y:0,sx:0,sy:0};pointer=new c;pointing=!1;raycaster=new pe;plane=new j(new o(0,0,1),0);ground=new j(new o(0,1,0),0);scratch=new o;labels=[];names=[];packet=new o;reply=new o;gaze=new o;iris;cutter=new v_(e=>this.relay.deliver(e));lit=[];held;relay=new h_(e=>this.cutter.order({name:e,count:this.quality.particles}),(e,t)=>{this.architecture.place(e,t),this.statue=t.info.size});statue;last=0;frames=0;pace=new d1;attention=new f1;sky=sn(0);travel=0;intro=0;drawn=0;dressed=!1;warm=!1;mirrored=!1;overruns=new Map;effort=.35;request=0;lost=!1;ready=!1;wanted=!0;constructor(e){this.options=e;let{canvas:t,coarsePointer:n,reducedMotion:r}=e;this.world=e.world,this.view=e.view,this.orbit=new i1(r),this.renderer=new wo({canvas:t,antialias:!1,powerPreference:`high-performance`}),this.renderer.setClearColor(131844,1);let i=Cb(this.renderer.getContext()),a=u0(i,n),o=E0(i);this.quality=m0(a,o),this.governor=new C0(o,e=>{this.quality=m0(a,e),ev(i,e),this.resize()}),this.lamps=new dl(this.uniforms.uLamps.value,r),this.uniforms.uLightScale.value.copy(e.assets.lightScale),this.floor=new n_(this.uniforms,e.assets),this.architecture=new mh(this.uniforms,this.air,this.quality,n?.03:.0215,this.floor.water.surface),this.shock=new dd(this.uniforms),this.projectors=new c2(this.uniforms),this.shade=new tp(this.uniforms),this.rain=new n4(this.uniforms,this.quality.rain),this.storm=new Eh(this.uniforms);let s=n?9:18;this.sear=new x3(this.uniforms,r),this.charge=new gg(this.uniforms),this.iris=new yc(this.uniforms),this.scar=new v3(this.uniforms,this.floor.water.surface,s),this.whirl=new om(this.uniforms),this.heart=new Sm(this.uniforms),this.pulse=new y2(this.uniforms,this.heart),this.knot=new gv(this.uniforms,Math.round(this.quality.packets*.6),r),this.other=new gy(this.uniforms,Math.round(this.quality.packets*.4),r),this.crowd=new Sg(this.uniforms,Math.round(this.quality.dust*.24)),this.gates=new p_(this.uniforms,Math.round(this.quality.dust*.3),r),this.blaze=new bp(this.uniforms,r),this.torch=new o6(this.uniforms,r),this.shines=new e3(this.uniforms),this.blueprint=new x6(this.uniforms,r),this.spark=new i3(this.uniforms,w6),this.answer=new i3(this.uniforms,T6),this.post=new s0(this.uniforms,this.quality,this.renderer.extensions.has(`EXT_color_buffer_float`)),this.scene.add(v4(this.uniforms,e.assets),this.floor.mesh,this.architecture.group,this.projectors.mesh,this.rain.mesh,this.storm.mesh,this.charge.mesh,this.scar.current,this.scar.steam,this.knot.mesh,this.knot.ring,this.other.knot.mesh,this.crowd.mesh,this.gates.iris,this.gates.sparks,this.spark.mesh,this.answer.mesh),this.resize(),this.rig=new _t(dt(this.view,this)),new ResizeObserver(()=>{this.request?this.outgrown=!0:this.resize()}).observe(t),addEventListener(`pointermove`,e=>this.point(e),{passive:!0});for(let e of[`pointermove`,`pointerdown`,`keydown`,`scroll`,`focus`])addEventListener(e,()=>this.attention.notice(performance.now()),{passive:!0});addEventListener(`pointerup`,e=>e.pointerType===`touch`&&this.rest()),addEventListener(`pointercancel`,()=>this.rest()),document.documentElement.addEventListener(`pointerleave`,()=>this.rest()),t.addEventListener(`webglcontextlost`,()=>{this.lost=!0,this.halt(),e.onLabels(this.labels,!1)}),t.addEventListener(`webglcontextrestored`,async()=>{await e.assets.revive(),this.lost=!1,this.resize(),this.wanted&&this.resume()}),this.build(),this.dress()}get waiting(){return this.warm&&this.dressed?!1:this.options.reducedMotion||this.intro>=wb}async dress(){await this.options.assets.dress(e=>(this.renderer.initTexture(e),Sb())),this.dressed=!0,this.open()}open(){this.options.reducedMotion&&!this.waiting&&(this.intro=this.drawn=9)}async build(){let{renderer:e,scene:t,camera:n,post:r,floor:i}=this;this.warm=!1,n.layers.set(1),await Sb();let a=[];t.traverse(e=>`material`in e&&a.push(e));let o=a.filter(e=>e.layers.test(n.layers));e.setRenderTarget(r.main);let s=o.map(r=>e.compileAsync(r,n,t));s.push(r.compile(e)),await Sb(),e.setRenderTarget(r.main);let[c,l]=[!0,!1].map(e=>a.filter(t=>t.visible===e)),u=c.map(r=>e.compileAsync(r,n,t));u.push(i.water.compile(e));let d=l.map(r=>e.compileAsync(r,n,t));await Sb(),this.architecture.empty&&this.architecture.show(this.world.def,this.layout,!1),await Promise.all(s);for(let t of r.passes(e))t(),await Sb();this.ready=!0,this.wanted&&this.resume();for(let e of this.options.ahead)await Sb(),this.architecture.prepare(e,this.layout);await Promise.all(u);let f=n.clone();f.layers.enableAll();let{late:p,whole:m}=this.options.assets,h=e=>Number(p.has(e.geometry));c.sort((e,t)=>h(e)-h(t));for(let e of c)h(e)&&await m,await this.prime(e,f);n.layers.enableAll(),this.warm=!0,this.open(),await Promise.all(d);for(let e of l)await this.prime(e,f)}async prime(e,t){let{renderer:n,post:r,floor:i}=this,a=t=>{let{visible:n}=e;return e.visible=!0,t(),e.visible=n,this.mirrored=!1,Sb()};await a(()=>{n.setRenderTarget(r.main),n.render(e,t)}),await a(()=>i.prime(n,e,t))}show(e){let t=e.def!==this.world.def&&!this.options.reducedMotion;this.world=e;for(let e of this.mends)e.level=0;this.trace(void 0),this.leave(),this.knot.clear(),this.other.clear(),this.whirl.clear(),this.heart.clear(),this.pulse.clear(),this.sear.clear(),this.charge.clear(),t&&(this.gates.clear(),this.names.length=this.labels.length=0),this.overruns.clear(),this.architecture.show(e.def,this.layout,t),t&&(this.uniforms.uMix.value=this.uniforms.uPulse.value=0)}focusOn(e){this.focus=new Set(e)}trace(e){e!==this.traced&&(this.traced=e,this.near=e?lt(this.world.def,e):new Set)}ride(e){this.comparing=!1,this.riding=new Ey(this.world,e)}enter(e){let t=this.world.def.nodes.find(t=>t.id===e);return!t||!bb.has(t.kind)||this.empty(e)?!1:(this.riding=void 0,this.comparing=!1,this.inside=e,!0)}empty(e){let{down:t,bypassed:n}=this.world.nodes[e];return t>0||n}mend(e){return bt(this.world.nodes[e])?(this.leave(),this.mending=e,!0):!1}squeeze(e){return en(this.world.nodes[e])?(this.leave(),this.squeezing=this.knot.held=e,!0):!1}leave(){this.riding=this.inside=this.pouring=this.recalled=this.story=void 0,this.mending=this.squeezing=this.knot.held=void 0,this.arrival=this.still=void 0,this.comparing=!1,this.tempo=1}mirror(e){this.other.show(e),e||(this.comparing=!1)}compare(){this.leave(),this.trace(void 0),this.comparing=!0}get shore(){let e=this.scratch.set(0,0,this.comparing?0:S6).project(this.camera);return{x:(e.x*.5+.5)*this.width,y:(.5-e.y*.5)*this.height}}stopTime(){let{story:e,riding:t,inside:n,pouring:r,mending:i,squeezing:a,comparing:o}=this;if(e)this.still=(e.incident.lastFall(e.at)??e.incident.falls[0]).id;else if(t||n||r||i||a||o)return!1;else this.still=this.midair;return this.still!==void 0}goOn(){this.still=void 0}get midair(){if(this.options.reducedMotion)return;let{def:e,nodes:t}=this.world,{uN:n,uRise:r}=this.uniforms;return(e.nodes.find(({id:e},r)=>{let{y:i}=n.value[r];return t[e].down>0&&Number.isFinite(t[e].down)&&i>.01&&i<.998})??e.nodes.find((e,t)=>r.value[t]<1))?.id}get standing(){return!this.waiting&&!this.lost&&this.intro>=4.6}develop(){return this.blueprint.print()}print(e,r,i){if(!this.standing)return;let{renderer:a,camera:o,uniforms:s,post:c}=this,{width:l,height:u}=this,d=[l,u,this.ratioFor(l,u)],{hidden:f}=this,{uPlan:p,uOther:m}=s,h=p.value.clone(),g=m.value.y;m.value.y=0,this.fit(e,r,i),this.hidden=0,s.uIris.value.y=0,c.drops.uniforms.uWet.value=0,p.value.set(0,3.2,0,60);let _=pt(this.world.def.slug,this),{turn:v,height:y}=this.orbit;this.stand(_,n.degToRad(_.turn+v),Math.max(.6,_.height+y)),a.setRenderTarget(c.main),a.render(this.scene,o);let{width:b,height:x}=c.main,S=new t(b,x,{depthBuffer:!1}),C=o.position.distanceTo(this.target);c.render(a,o,C,!1,void 0,S);let w=Tb(a,S),T=this.world.def.nodes.map((e,t)=>({...this.nameUnder(t),dx:0,dy:0}));return ty(T,this.outlines(),e),p.value.copy(h),m.value.y=g,this.fit(...d),this.hidden=f,this.moveCamera(1e-4),{picture:w,names:T.map(({x:e,y:t,dx:n,dy:r})=>({x:e+n,y:t+r}))}}draft(e){return this.standing?(this.point(e),this.blueprint.held=!0):!1}get drafting(){return this.blueprint.held}finish(){this.blueprint.held=!1}arrive(e){!this.options.reducedMotion&&this.world.nodes[e]&&(this.arrival={id:e,seconds:0},this.rig.jump(this.goal()))}get subject(){let{arrival:e}=this;return e&&Es(e.id,e.seconds,e.next)}recall(e){this.leave(),this.trace(void 0),this.recalled=e.falls[0].id,this.story={incident:e,at:e.seconds,held:!1},this.returning={seconds:0,side:this.rig.pose.turn+this.orbit.turn>2?-1:1},this.uniforms.uPulse.value=0}follows({at:e,tempo:t,held:n}){this.story&&(Object.assign(this.story,{at:e,held:n}),this.options.reducedMotion||(this.tempo=t))}pour(e){this.leave(),this.pouring=e}nodeAt(e,t){let{uForm:n,uMix:r,uAway:i}=this.uniforms;if(n.value<.85||r.value<.85||i.value>.1)return;let a=this.outlines().map(e=>({...e,halfWidth:e.halfWidth*1.3,halfHeight:e.halfHeight*1.3}));return Ct(a,e,t)}knotAt(e,t){let r=this.knot.reachable;if(r===void 0||this.uniforms.uAway.value>.1)return;let{place:i}=this.knot,a=this.scratch.set(i.x,i.y,i.z),o=this.height/(2*Math.tan(n.degToRad(this.camera.fov/2))),s=Math.max(26,i.w*o/a.distanceTo(this.camera.position));a.project(this.camera);let c={id:``,x:(a.x*.5+.5)*this.width,y:(.5-a.y*.5)*this.height,halfWidth:s,halfHeight:s};return Ct([c,...this.outlines()],e,t)===``?this.world.def.nodes[r].id:void 0}outlines(){let e=this.height/(2*Math.tan(n.degToRad(this.camera.fov/2))),t=Tl(this.layout);return this.world.def.nodes.map((n,r)=>{let i=this.scratch.copy(this.uniforms.uC.value[r]),a=e*t/i.distanceTo(this.camera.position);i.project(this.camera);let o=n.kind===`queue`,s=(o?.32:.52)*a,c=s*tf(this.uniforms.uN.value[r].w);return{id:n.id,x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height-(c-s),halfWidth:(o?.65:.52)*a,halfHeight:c}})}stage(e){this.relay.want(e)}light(e){this.lit=e}turn(e){this.held=e}get knob(){return this.uniforms.uKnob.value.getComponent(Math.round(this.relay.swap))}aim(e){this.view=e}drop(e){let t=this.world.def.nodes.find(t=>t.id===e);if(!t)return;let n=gl(t,this.layout),r=this.world.nodes[e].down>1&&this.storm.strike(n);r&&t.kind===`store`&&this.lamps.cut();let{x:i,z:a}=n,o=this.uniforms.uT.value,{water:s}=this.floor;if(s.drop(i,a,o+sd,1.6),s.drop(i+.4,a+.3,o+sd*2,.8),this.options.reducedMotion)return;let{uN:c,uC:l}=this.uniforms,u=this.world.def.nodes.flatMap((t,n)=>t.id!==e&&c.value[n].y>.8?n:[]);this.shock.fall(i,a,u,r?1.2:1),u.forEach(e=>{let t=l.value[e],n=o+fd(Math.hypot(t.x-i,t.z-a));for(let[e,r,i]of hb)s.drop(t.x+e*1.6,t.z+r*1.6,n+i*.9,.22)})}recallShock(){if(!this.story||this.options.reducedMotion)return;let{incident:e,at:t}=this.story;this.shock.recall(e.falls.filter(e=>e.at<=t).map(n=>{let{nodes:r}=this.world.def,{x:i,z:a}=gl(r.find(e=>e.id===n.id),this.layout),o=r.flatMap(({id:t},r)=>{let i=t===n.id?void 0:e.fateOf(t,n.at);return i&&i.back<0&&i.lay>.5?r:[]});return{x:i,z:a,since:t-n.at,lying:o}}))}holdStorm(){if(!this.story?.held)return;let{incident:e,at:t}=this.story,n=e.lastFall(t),r=n&&this.world.def.nodes.find(e=>e.id===n.id),i=n?t-n.at:1/0,a=this.storm.hold(r&&gl(r,this.layout),i);this.lamps.cut(a&&r?.kind===`store`?i:1/0)}surface(e){this.uniforms.uRise.value[e]=0;let{x:t,z:n}=this.uniforms.uC.value[e],r=this.uniforms.uT.value,{water:i}=this.floor;i.drop(t,n,r+fy*.3,1.1);for(let[e,a,o]of hb)i.drop(t+e,n+a,r+fy*o,.4)}pause(){this.wanted=!1,this.halt()}halt(){cancelAnimationFrame(this.request),this.request=0}resume(){if(this.wanted=!0,this.request||this.lost||!this.ready)return;this.last=performance.now(),this.attention.notice(this.last);let e=t=>{this.request=requestAnimationFrame(e);let n=this.attention.on(t,document.hasFocus());this.pace.due(t,this.moving,n)&&(n&&this.warm&&this.governor.frame(t-this.last),this.outgrown&&this.resize(),this.frame((t-this.last)/1e3),this.last=t)};this.request=requestAnimationFrame(e)}frame(e){let t=n.clamp(e,.001,.05),{uniforms:r,renderer:i,camera:a}=this;this.frames++;let o=Math.min(e,.6);if(this.drawn+=o,this.waiting||(this.intro+=o),this.options.onFrame(t),!this.story){let e=+!this.still;this.tempo+=(e-this.tempo)*$(t,this.still?db:fb),Math.abs(e-this.tempo)<.004&&(this.tempo=e)}r.uStill.value=1-Math.min(1,Math.abs(this.tempo));let s=n.clamp(t*Math.abs(this.tempo),1e-4,.05),c=this.options.reducedMotion?t*.15:t*this.tempo;r.uT.value=Math.max(0,r.uT.value+c),this.holdStorm(),this.story?this.recallShock():this.shock.step(s);let{since:l,faint:u}=this.storm;this.storm.step(s),this.scar.step(s,l,u,(e,t)=>this.floor.water.drop(e,t,r.uT.value,.22)),this.powerOn(t),this.follow(s),this.options.reducedMotion||this.beat(s),this.readWorld(s),this.knot.step(s,this.world),this.other.step(s,this.world,this.layout);let{uOther:d}=r;d.value.x=this.other.level,d.value.z=this.other.alarm,d.value.y+=(Number(this.comparing)-d.value.y)*(this.options.reducedMotion?1:$(s,2.2)),this.sear.step(s,this.world,this.story!==void 0),this.charge.step(s,this.world,this.layout,this.storm.since,this.finger()),!this.options.reducedMotion&&this.whirl.step(s,this.world,this.story)&&this.floor.water.drop(0,0,r.uT.value,1.6),this.gather(s),this.gates.step(s,this.world,this.layout,(e,t)=>this.floor.water.drop(e,t,r.uT.value,.4)),this.blaze.step(s,[this.gates.fire,this.knot.fire,this.sear.fire,this.scar.fire,this.whirl.fire,this.heart.fire,this.charge.fire],this.world,this.layout),this.options.reducedMotion||this.air.step(s);let f=mt(this.view),{uAway:p,uShown:m,uTower:h}=r,g=this.options.reducedMotion?1:$(s,2.6);p.value+=(f-p.value)*g;let _=this.relay.shown?ut(this.view,`lab`):0;m.value+=(_-m.value)*g,this.relay.step(s,this.options.reducedMotion||m.value*p.value<.02),r.uSwap.value=this.relay.swap,this.architecture.turn(this.options.reducedMotion?s*.15:s,this.held);let v=this.relay.shown?.info.parts??[];r.uParts.value.forEach((e,t,n)=>{n[t]=e+((this.lit.length?this.lit.includes(v[t])?1.3:0:1)-e)*(1-Math.exp(-s*5))}),h.value+=(ut(this.view,`about`)-h.value)*g,this.moveCamera(t),this.focusLens(t),this.wetLens(t);let{def:y,nodes:b}=this.world,x=(y.nodes.every(e=>b[e.id].down>0)?1:this.lamps.darkness)*mb(this.intro,3,4.6),S=this.pointing?1:1-.8*this.whirl.level;this.night=x*(1-.8*this.whirl.level),this.torch.step(t,x*S,this.pointing?this.pointer:void 0,a),this.projectors.step(s,y.nodes.length,this.layout);let C=this.traced??this.mending??this.squeezing??this.still,w=this.blueprint.held||this.lamps.darkness>.5;if(this.shade.step(t,this.projectors.aims,C||w?void 0:this.finger()),this.blueprint.step(t,this.pointer,a,this.storm.since),!this.options.reducedMotion){let{uRain:e,uSoaked:t}=r,n=this.intro<4.6,a=this.intro>2.6?S2(this.options.load()):0;e.value+=(a-e.value)*$(s,n?2.5:1/x2),t.value=this.quality.rain?E2(t.value,e.value,s):0,this.rain.fall(e.value,t.value),this.floor.water.rain=e.value,this.warm&&this.floor.water.step(i,r.uT.value,s),r.uStir.value=this.floor.water.unrest}this.draw(),this.placeLabels(t)}draw(){let{renderer:e,camera:t,quality:n}=this,{uOther:r}=this.uniforms;if(this.warm&&(!this.mirrored||this.frames%n.reflectionEvery===0)){this.mirrored=!0;let{other:n,knot:i}=this;this.floor.close=r.value.y>.02;let a=[this.architecture.dust,this.rain.mesh];n.shows&&a.push(i.mesh,i.ring);let{uSoaked:o}=this.uniforms,s=o.value;o.value=0,n.draw(()=>this.floor.reflect(e,this.scene,t,a)),o.value=s}e.setRenderTarget(this.post.main),e.render(this.scene,t);let i=t.position.distanceTo(this.target);this.post.render(e,t,i,n.softFocus,this.iris)}get moving(){return this.intro<5||this.uniforms.uMix.value<1||this.uniforms.uFlash.value>.03||this.riding!==void 0||this.inside!==void 0||this.mending!==void 0||this.squeezing!==void 0||this.recalled!==void 0||this.arrival!==void 0||this.still!==void 0||this.press>0||this.heart.beating||!this.blueprint.shut||this.travel>eb}powerOn(e){let{uniforms:t,intro:r}=this;t.uLines.value=mb(Math.max(r,this.drawn),0,2.4)*52,t.uWave.value=r>4.4?60:mb(r,.8,4.4)*50;let i=.35+.65*mb(r,1.4,4);this.frames%tb===1&&(this.sky=sn(this.options.hour())),t.uCool.value.fromArray(this.sky.shade).multiplyScalar(i),t.uBeam.value.fromArray(this.sky.beam).multiplyScalar(i);for(let e of[t.uCool.value,t.uBeam.value])e.addScaledVector(xh,t.uFlash.value);let a=this.sky.lamps*mb(r,3,4.6)*this.flicker(r);t.uWarm.value.copy(E6).multiplyScalar(a),t.uForm.value=n.clamp((r-2)/2.6,0,1),t.uHolo.value=t.uForm.value*(.8+.8*this.effort)*this.swell,t.uPulse.value<60&&(t.uPulse.value+=e*17),t.uMix.value=Math.min(1,t.uMix.value+e/1.7)}flicker(e){return e>4.2||Math.sin(e*41)>-.35?1:.25}place=e=>this.uniforms.uC.value[this.world.def.nodes.findIndex(t=>t.id===e)];follow(e){this.inside&&this.empty(this.inside)&&this.leave(),this.riding?.step(e,this.world),this.riding?.over&&this.leave();let t=this.options.reducedMotion?void 0:this.riding,n=t?.at(this.packet,this.place),r=t?.closing?void 0:n,i=t?.answerAt(this.reply,this.place);this.spark.step(e,r),this.answer.step(e,i),this.gaze.copy(this.packet),i&&this.gaze.lerp(i,.5)}gather(e){if(this.options.reducedMotion)return;let t=this.pouring?this.place(this.pouring):void 0;if(this.press=this.crowd.step(e,t),this.sinceDrop+=e,!t||this.sinceDrop<.3)return;this.sinceDrop=0;let n=this.uniforms.uT.value,r=n*2.4,{water:i}=this.floor;i.drop(t.x+Math.sin(r)*.7,t.z+Math.cos(r)*.7,n,this.press*.6)}finger(){if(!(!this.pointing||this.riding||this.inside||this.pouring))return this.raycaster.setFromCamera(this.pointer,this.camera),this.raycaster.ray}ripple(e,t){if(this.sinceRipple+=e,this.sinceRipple<.24)return;this.sinceRipple=0;let n=this.uniforms.uT.value,r=n*3.1;this.floor.water.drop(t.x+Math.sin(r)*.6,t.z+Math.cos(r)*.6,n,.5)}beat(e){let{uniforms:t}=this;this.heart.step(e,this.world,this.story,(e,n)=>{if(this.tempo<=0)return;let{x:r,z:i}=t.uC.value[e];this.floor.water.drop(r,i,t.uT.value,.9*n)})&&this.tempo>0&&(t.uPulse.value=0);let n=this.standing&&t.uMix.value===1&&t.uAway.value<.02,r=this.options.load(),i=e=>(n,r)=>{let{x:i,z:a}=t.uC.value[n];this.floor.water.drop(i,a,t.uT.value,e*r)},a=e=>i(.6)(e,1);this.swell=this.pulse.step(e,this.world,r,n,i(.7),a)}readWorld(e){let{world:t,uniforms:r,focus:i,riding:a,pouring:o}=this,{traced:s,near:c,inside:l}=this;this.mending&&t.nodes[this.mending].down<=0&&(this.mending=void 0);let{mending:u,squeezing:d}=this;d&&!en(t.nodes[d])&&this.leave();let f=e=>p(e)*(this.heart.asleep(e)?yb:1),p=e=>u||d?1:o?e===o?gb:1:l?e===l?1:vb:a?.closing?a.shines(e)?gb:_b:a?e===a.here?gb:a.passed(e)?1:_b:e===s?gb:s?c.has(e)?1:_b:i.size===0||i.has(e)?1:0,m=$(e,this.heart.beating?12:s?9:4),h=$(e,7),g=0,_=!1;t.def.nodes.forEach((i,a)=>{let o=t.nodes[i.id],s=r.uN.value[a],c=cy(i,o),d=uy(t,i.id),p=r.uCable.value,v=this.options.reducedMotion?1:e/nb;if(p[a]+=n.clamp(Number(o.bypassed)-p[a],-v,v),i.kind===`queue`){this.switchBreaker(r.uBreak.value[a],o,e);let t=r.uPause.value[a],n=Number(o.backoff&&!o.breaker);t.x+=(n-t.x)*(this.options.reducedMotion?1:$(e,6)),!n&&t.x<.01&&(t.x=0),t.y=uv(o)}s.x+=(c-s.x)*h,g+=c/t.def.nodes.length,!this.recalled&&o.overrun>(this.overruns.get(i.id)??0)&&this.drop(i.id),this.overruns.set(i.id,o.overrun);let y=r.uRise.value,b=this.options.reducedMotion?void 0:this.story?.incident.fateOf(i.id,this.story.at),x=this.mends[a],S=!this.options.reducedMotion&&!b&&x.step(e,o,u===i.id,s.y);if(r.uMend.value[a]=b?0:x.level,b){let e=1-Math.exp(-3*b.lay),t=b.back>=0;t&&this.tempo>0&&s.y>.95&&y[a]===1&&this.surface(a),y[a]=t&&e>.95?Math.min(1,b.back/fy):1,s.y=t?e*Math.exp(-3*b.back):e}else o.down>0||x.level>0?y[a]=1:s.y>.95&&y[a]===1&&!this.options.reducedMotion?this.surface(a):y[a]=Math.min(1,y[a]+e/fy),s.y+=(Number(o.down>0||S)-s.y)*$(e,3);this.options.reducedMotion||this.standBeside(a,o,e),s.z+=(d-s.z)*h*.5;let C=o.down>0||y[a]===0;s.w=x.level>0&&!b?i.min:C||this.options.reducedMotion?o.instances:nf(s.w,o.instances,e);let w=r.uKept.value[a],T=1-.72*this.knot.grasp;w.x=lf(o,s.y,y[a],r.uAside.value[a].w)*T,w.y=uf(o),w.z=o.down>0?df(o,i.min):s.w,_||=w.x>0;let E=r.uLit.value;E[a]+=(f(i.id)-E[a])*m;let D=r.uOpen.value;D[a]+=(Number(i.id===l)-D[a])*$(e,1/yd)}),this.architecture.keeping=_||this.other.shows,u&&!this.options.reducedMotion&&this.ripple(e,this.place(u)),this.effort+=(g-this.effort)*$(e,2);let v=t.def.nodes.map(({id:e})=>t.nodes[e].down>0||this.heart.asleep(e));this.lamps.step(e,this.camera.position,r.uC.value,r.uN.value,v),r.uMains.value=this.lamps.powered,t.flow.forEach((e,n)=>{let r=this.architecture.flow[n],{from:i,to:c}=t.def.links[n],u=a?.closing&&a.takes(i,c);r.x+=((u?Math.max(e,xb):e)-r.x)*h;let p=a?a.closing?a.takes(i,c):a.link?.[0]===i&&a.link[1]===c:i===(l??s)||c===(l??s),[g,_]=[t.nodes[i],t.nodes[c]],v=g.down>0&&_.down>0||g.open>0||_.open>0?0:(l||s||a)&&!o&&!d?p?gb:_b:f(i)*f(c);r.z+=(v-r.z)*m}),this.redirect(f,e),dy(t.success,r.uGlow.value)}redirect(e,t){let{world:n,uniforms:r}=this,{nodes:i}=n.def,a=i.findIndex(e=>n.nodes[e.id].fallback),o=a<0?void 0:St(n.def,i[a].id);if(o===void 0){let e=this.architecture.detour(this.scratch,this.scratch,0);e.x=e.z=0;return}let{id:s}=i[a],c=n.nodes[s],[l,u]=[r.uBefore.value[a],r.uC.value[a]],{x:d,y:f}=r.uBreak.value[a],p=(.045*d+.3*f)/Math.max(l.distanceTo(u),.5),m=Ty(this.scratch,l,u,1-p),h=r.uC.value[i.findIndex(e=>e.id===o)],g=this.architecture.detour(h,m,Math.min(1,c.age/rb));g.x+=(c.served*ib-g.x)*$(t,5),g.z+=(Number(c.served>0)*Math.max(e(s),e(o))-g.z)*$(t,4)}standBeside(e,t,r){let i=this.uniforms.uAside.value[e],{beside:a,lying:o}=ih(t),s=this.story?1:r/Cm;i.w+=n.clamp(a-i.w,-s,s),i.z=o,this.architecture.stand(e);let c=this.uniforms.uCopy.value[e],{id:l,kind:u}=this.world.def.nodes[e];if(u!==`store`)return;let d=l===this.traced&&!this.inside&&!this.riding&&t.down<=0&&t.standby===0,f=t.standby>0&&i.w<1,p=d||f||xt(this.world,l);c.z+=(Number(p)-c.z)*$(r,p?5:3),c.z<.003&&!p&&(c.z=0);let{gone:m,way:h,missing:g}=sh(t);this.uniforms.uLost.value[e].set(m,h);let _=m>0?g:ah(t.lag);if(c.w+=(_-c.w)*(this.story?1:$(r,6)),h<=0||h>.6||this.story||(this.sinceLeft+=r,this.sinceLeft<.3))return;this.sinceLeft=0;let{x:v,z:y}=this.uniforms.uC.value[e],b=this.uniforms.uT.value*5,{water:x}=this.floor,[S,C]=[Math.sin(b)*.7,Math.cos(b*1.3)*.6];x.drop(v-i.x+S,y-wm*i.w+C,this.uniforms.uT.value,.35)}switchBreaker(e,t,n){let r=t.open>0,i=this.options.reducedMotion;e.x+=(Number(t.breaker)-e.x)*(i?1:$(n,6)),e.y+=(Number(r)-e.y)*(i?1:$(n,r?16:7));let a=t.open<ab||t.open>3-ab;e.z+=(Number(r&&a&&!i)-e.z)*$(n,14),e.w+=(Number(t.served>0)-e.w)*(i?1:$(n,5))}goal(){let e=this.shot();if(!this.still||this.options.reducedMotion)return e;let t=this.world.def.nodes.findIndex(e=>e.id===this.still),{y:n}=this.uniforms.uN.value[t];return this.moment.copy(this.uniforms.uC.value[t]).multiply({x:1,y:1-.55*n,z:1}),wt(e,this.moment,this.layout)}shot(){if(this.riding&&!this.riding.closing&&!this.options.reducedMotion)return t2(this.gaze,this.layout);if(this.inside&&!this.options.reducedMotion)return this.closeTo(this.inside);if(this.squeezing&&!this.options.reducedMotion){let{to:e}=this.world.def.links.find(e=>e.from===this.squeezing);return this.closeTo(e,C6)}let e=ft(dt(this.view,this),this.whirl.level,this.layout);if(this.comparing)return on(e,this.layout,this.width/this.height);if(this.recalled&&!this.options.reducedMotion){let{seconds:t,side:n}=this.returning;return ht(e,this.place(this.recalled),n,t,this.layout)}if(this.arrival){let{id:t,seconds:n,next:r}=this.arrival,i=vs(this.closeTo(t,ls),e,n);return r?tc(i,this.closeTo(r.id,bs),e,r):i}if(this.focus.size===0||this.layout!==`wide`)return e;let t=this.scratch.set(0,0,0);return this.world.def.nodes.forEach((e,n)=>{this.focus.has(e.id)&&t.add(this.uniforms.uC.value[n])}),an(e,t.divideScalar(this.focus.size))}wetLens(e){let{iris:t,post:n,uniforms:r}=this,i=this.story||this.still||this.quality.rain===0?0:mb(t.open,.4,.8);n.drops.step(e,r.uRain.value*i,this.width/this.height,t.aim)}focusLens(e){let{iris:t,camera:n,arrival:r,world:i,uniforms:a}=this;if(this.options.reducedMotion)return;if(this.riding&&!this.riding.closing)return t.step(e,n,this.gaze,.6);if(this.still)return t.step(e,n,this.moment,.9);let o=this.inside??(r&&ec(r.id,r.seconds,r.next)),s=i.def.nodes.findIndex(e=>e.id===o);if(s<0)return t.step(e,n,void 0);let c=a.uTall.value[s]*tf(a.uN.value[s].w);t.step(e,n,a.uC.value[s],c/2+.3)}closeTo(e,t){let n=this.world.def.nodes.findIndex(t=>t.id===e),{x:r,y:i,z:a}=this.uniforms.uC.value[n],o=this.uniforms.uTall.value[n],s=o*tf(this.uniforms.uN.value[n].w),c=Tl(this.layout)*(this.world.def.nodes[n].kind===`queue`?1.5:1);return Sd({x:r,y:i+(s-o)/2,z:a,tall:s,wide:c},this.layout,this.width/this.height,t)}moveCamera(e){let{rig:t,mouse:r,camera:i,orbit:a}=this;this.still||(this.returning.seconds+=e);let{arrival:o}=this;if(o&&!this.still&&(o.seconds>0||this.world.nodes[o.id].down>0)){o.seconds+=e;let t=o.next?void 0:ws(this.world,o.id);t&&(o.next={id:t,seconds:0,over:0}),o.next&&Ts(o.next,this.world,e);let n=this.world.nodes[o.id].down>0;(o.next?nc(o.next):ys(o.seconds)&&!n)&&(this.arrival=void 0)}let s=this.goal();a.step(e,s),this.options.reducedMotion?t.jump(s):(t.follow(s,e,this.riding?.closing===!1?ub:lb),r.sx+=(r.x-r.sx)*$(e,3),r.sy+=(r.y-r.sy)*$(e,3));let{pose:c}=t,l=this.scratch.copy(i.position),u=1-mb(this.intro,.2,4.2),d=n.degToRad(c.turn+a.turn)-r.sx*.075,{pan:f,look:p,shift:m,lift:h}=c;this.stand({back:c.back*(1+u*.3),fov:c.fov+u*8+this.press*3,pan:f,look:p,shift:m,lift:h},d,Math.max(.6,c.height+a.height+r.sy*.55+u*2.6),-r.sx*.006-n.clamp(t.turning*pb,-.02,.02)),this.travel=l.distanceTo(i.position)/e}stand(e,t,n,r=0){let{target:i,camera:a}=this;i.set(e.pan,e.look,0),a.position.set(Math.sin(t)*e.back,n,Math.cos(t)*e.back),a.fov=e.fov,a.lookAt(i),a.rotateZ(r),a.setViewOffset(this.width,this.height,-e.shift*this.width,e.lift*this.height,this.width,this.height),a.updateMatrixWorld()}get shining(){let{night:e,camera:t,width:n,height:r}=this;return this.shines.read(this.world.def.nodes.length,e,t,n,r)}nameUnder(e){let{wide:t=0,tall:n=0,above:r=0}=this.options.nameSizes()[e]??{},i=this.scratch.copy(this.uniforms.uC.value[e]);return i.y-=(this.world.def.nodes[e].kind===`queue`?.42:.66)*ob[this.layout],i.project(this.camera),{x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height+r,wide:t,tall:n}}placeLabels(e){let{nodes:t}=this.world.def,{labels:n,names:r}=this,i=this.options.nameSizes();n.length=r.length=t.length,t.forEach((e,t)=>{r[t]=Object.assign(r[t]??={...cb},this.nameUnder(t))}),this.frames%sb===0&&ty(r,this.outlines(),this.width),r.forEach(({x:t,y:r,dx:a,dy:o},s)=>{let c=n[s]??={x:t,y:r,dx:a,dy:o},l=this.options.reducedMotion?1:$(e,7);c.dx+=(a-c.dx)*l,c.dy+=(o-c.dy)*l,c.x=t+c.dx,c.y=r-(i[s]?.above??0)+c.dy});let{uForm:a,uMix:o}=this.uniforms;this.options.onLabels(this.labels,a.value>.85&&o.value>.85)}resize(){this.outgrown=!1;let{canvas:e}=this.options,[t,n]=[Math.max(1,e.clientWidth),Math.max(1,e.clientHeight)];this.measure(t,n,this.ratioFor(t,n)),this.hidden=Math.max(0,this.height-document.documentElement.clientHeight);let r=hl(this.width,this.height);r!==this.layout&&(this.layout=r,this.architecture.empty||this.architecture.show(this.world.def,r,!1))}ratioFor(e,t){return h0(this.quality,e,t,devicePixelRatio||1)}measure(e,t,n){let r=e=>Math.max(2,Math.floor(e*n));this.renderer.setSize(r(e),r(t),!1),this.fit(e,t,n)}fit(e,t,n){this.mirrored=!1,this.width=e,this.height=t;let r=Math.max(2,Math.floor(this.width*n)),i=Math.max(2,Math.floor(this.height*n));this.post.resize(r,i,_0(this.quality,n)),this.floor.resize(r,i,this.quality.reflectionScale),this.uniforms.uPx.value=i,this.uniforms.uBeamSteps.value=this.quality.beamSteps,this.camera.aspect=this.width/this.height}point(e){this.mouse.x=e.clientX/this.width*2-1,this.mouse.y=1-e.clientY/this.height*2,this.pointer.set(this.mouse.x,this.mouse.y),this.pointing=!0,this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.ray.intersectPlane(this.plane,this.scratch);t&&this.air.point(t.x,t.y);let n=this.raycaster.ray.intersectPlane(this.ground,this.scratch);this.floor.water.touch(n?.x,n?.z)}rest(){this.pointing=!1,this.air.release(),this.floor.water.touch(),this.mouse.x=this.mouse.y=0}};export{Eb as Hall};